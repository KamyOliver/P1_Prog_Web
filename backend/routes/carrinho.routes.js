
const express = require('express');
const db = require('../database');
const autenticar = require('../middlewares/auth.middleware');

const router = express.Router();

// Proteger todas as rotas do carrinho
router.use(autenticar);

// GET - Consultar carrinho do cliente
router.get('/', async (req, res) => {
    try {
        const usuarioId = req.usuarioId;

        const [itens] = await db.execute(
            `SELECT
                ic.id,
                p.codigo,
                p.genero,
                p.banda,
                p.album,
                p.valor,
                p.desconto,
                p.valorDesconto,
                p.estado,
                p.estoque,
                ic.quantidade,
                ROUND(
                    p.valorDesconto * ic.quantidade, 2
                ) AS subtotal
             FROM carrinhos c
             INNER JOIN itens_carrinho ic
                ON ic.carrinho_id = c.id
             INNER JOIN produtos p
                ON p.codigo = ic.produto_codigo
             WHERE c.usuario_id = ?
             ORDER BY ic.id`,
            [usuarioId]
        );

        const totalCentavos = itens.reduce(
            (soma, item) =>
                soma + Math.round(Number(item.subtotal) * 100),
            0
        );

        const total = totalCentavos / 100;

        res.status(200).json({
            itens,
            total
        });

    } catch (erro) {
        console.error(erro.code || 'Erro no carrinho');

        res.status(500).json({
            mensagem: 'Erro ao consultar carrinho'
        });
    }
});


// POST - Adicionar produto ao carrinho
router.post('/itens', async (req, res) => {
    const { codigo, quantidade = 1 } = req.body || {};
    const usuarioId = req.usuarioId;

    // Validar os dados recebidos
    if (
        typeof codigo !== 'string' ||
        !codigo.trim() ||
        codigo.length > 20 ||
        !Number.isInteger(quantidade) ||
        quantidade <= 0
    ) {
        return res.status(400).json({
            mensagem: 'Produto ou quantidade inválida'
        });
    }

    let conexao;

    try {
        conexao = await db.getConnection();
        await conexao.beginTransaction();

        // Criar carrinho caso ainda não exista
        await conexao.execute(
            `INSERT INTO carrinhos (usuario_id)
             VALUES (?)
             ON DUPLICATE KEY UPDATE id = id`,
            [usuarioId]
        );

        // Buscar e bloquear o carrinho durante a operação
        const [carrinhos] = await conexao.execute(
            `SELECT id FROM carrinhos
             WHERE usuario_id = ?
             FOR UPDATE`,
            [usuarioId]
        );

        const carrinhoId = carrinhos[0].id;

        // Verificar se o produto existe
        const [produtos] = await conexao.execute(
            `SELECT codigo, estoque FROM produtos
             WHERE codigo = ?
             FOR UPDATE`,
            [codigo]
        );

        if (produtos.length === 0) {
            await conexao.rollback();

            return res.status(404).json({
                mensagem: 'Produto não encontrado'
            });
        }

        // Verificar quantidade existente no carrinho
        const [itens] = await conexao.execute(
            `SELECT quantidade FROM itens_carrinho
             WHERE carrinho_id = ?
             AND produto_codigo = ?
             FOR UPDATE`,
            [carrinhoId, codigo]
        );

        const quantidadeAtual =
            itens.length > 0 ? itens[0].quantidade : 0;

        const novaQuantidade =
            quantidadeAtual + quantidade;

        // Verificar estoque disponível
        if (novaQuantidade > produtos[0].estoque) {
            await conexao.rollback();

            return res.status(409).json({
                mensagem: 'Estoque insuficiente',
                estoque: produtos[0].estoque
            });
        }

        // Adicionar ou atualizar produto no carrinho
        await conexao.execute(
            `INSERT INTO itens_carrinho
             (carrinho_id, produto_codigo, quantidade)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE quantidade = ?`,
            [
                carrinhoId,
                codigo,
                novaQuantidade,
                novaQuantidade
            ]
        );

        await conexao.commit();

        res.status(200).json({
            mensagem: 'Produto adicionado ao carrinho!',
            codigo,
            quantidade: novaQuantidade
        });

    } catch (erro) {
        if (conexao) {
            await conexao.rollback();
        }

        console.error(erro.code || 'Erro no carrinho');

        res.status(500).json({
            mensagem: 'Erro ao adicionar produto'
        });

    } finally {
        if (conexao) {
            conexao.release();
        }
    }
});

// PUT - Alterar quantidade de produto no carrinho
router.put('/itens/:codigo', async (req, res) => {
    const { codigo } = req.params;
    const { quantidade } = req.body || {};
    const usuarioId = req.usuarioId;

    // Validar quantidade
    if (
        !Number.isInteger(quantidade) ||
        quantidade <= 0 ||
        quantidade > 2147483647
    ) {
        return res.status(400).json({
            mensagem: 'Quantidade inválida'
        });
    }

    let conexao;

    try {
        conexao = await db.getConnection();
        await conexao.beginTransaction();

        // Buscar carrinho do cliente
        const [carrinhos] = await conexao.execute(
            `SELECT id FROM carrinhos
             WHERE usuario_id = ?
             FOR UPDATE`,
            [usuarioId]
        );

        if (carrinhos.length === 0) {
            await conexao.rollback();

            return res.status(404).json({
                mensagem: 'Carrinho não encontrado'
            });
        }

        const carrinhoId = carrinhos[0].id;

        // Consultar estoque do produto
        const [produtos] = await conexao.execute(
            `SELECT estoque FROM produtos
             WHERE codigo = ?
             FOR UPDATE`,
            [codigo]
        );

        if (produtos.length === 0) {
            await conexao.rollback();

            return res.status(404).json({
                mensagem: 'Produto não encontrado'
            });
        }

        // Verificar se o produto está no carrinho
        const [itens] = await conexao.execute(
            `SELECT id FROM itens_carrinho
             WHERE carrinho_id = ?
             AND produto_codigo = ?
             FOR UPDATE`,
            [carrinhoId, codigo]
        );

        if (itens.length === 0) {
            await conexao.rollback();

            return res.status(404).json({
                mensagem: 'Produto não está no carrinho'
            });
        }

        // Verificar estoque disponível
        if (quantidade > produtos[0].estoque) {
            await conexao.rollback();

            return res.status(409).json({
                mensagem: 'Estoque insuficiente',
                estoque: produtos[0].estoque
            });
        }

        // Atualizar quantidade
        await conexao.execute(
            `UPDATE itens_carrinho
             SET quantidade = ?
             WHERE carrinho_id = ?
             AND produto_codigo = ?`,
            [quantidade, carrinhoId, codigo]
        );

        await conexao.commit();

        res.status(200).json({
            mensagem: 'Quantidade atualizada com sucesso!',
            codigo,
            quantidade
        });

    } catch (erro) {
        if (conexao) {
            await conexao.rollback();
        }

        console.error(erro.code || 'Erro no carrinho');

        res.status(500).json({
            mensagem: 'Erro ao atualizar quantidade'
        });

    } finally {
        if (conexao) {
            conexao.release();
        }
    }
});

// DELETE - Remover produto do carrinho
router.delete('/itens/:codigo', async (req, res) => {
    const { codigo } = req.params;
    const usuarioId = req.usuarioId;

    try {
        // Remover somente do carrinho do cliente autenticado
        const [resultado] = await db.execute(
            `DELETE ic
             FROM itens_carrinho ic
             INNER JOIN carrinhos c
                ON ic.carrinho_id = c.id
             WHERE c.usuario_id = ?
             AND ic.produto_codigo = ?`,
            [usuarioId, codigo]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado no carrinho'
            });
        }

        res.status(200).json({
            mensagem: 'Produto removido do carrinho!',
            codigo
        });

    } catch (erro) {
        console.error(erro.code || 'Erro no carrinho');

        res.status(500).json({
            mensagem: 'Erro ao remover produto do carrinho'
        });
    }
});

// DELETE - Esvaziar carrinho
router.delete('/', async (req, res) => {
    const usuarioId = req.usuarioId;

    try {
        const [resultado] = await db.execute(
            `DELETE ic
             FROM itens_carrinho ic
             INNER JOIN carrinhos c
                ON ic.carrinho_id = c.id
             WHERE c.usuario_id = ?`,
            [usuarioId]
        );

        res.status(200).json({
            mensagem: 'Carrinho esvaziado com sucesso!',
            itensRemovidos: resultado.affectedRows
        });

    } catch (erro) {
        console.error(erro.code || 'Erro no carrinho');

        res.status(500).json({
            mensagem: 'Erro ao esvaziar carrinho'
        });
    }
});


module.exports = router;
