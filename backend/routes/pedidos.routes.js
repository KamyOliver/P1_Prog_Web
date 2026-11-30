
const express = require('express');
const db = require('../database');
const autenticar = require('../middlewares/auth.middleware');

const router = express.Router();

// Proteger todas as rotas de pedidos
router.use(autenticar);

// POST - Finalizar pedido
router.post('/', async (req, res) => {
    const usuarioId = req.usuarioId;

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

            return res.status(400).json({
                mensagem: 'Carrinho vazio'
            });
        }

        const carrinhoId = carrinhos[0].id;

        // Buscar produtos do carrinho
        const [itens] = await conexao.execute(
            `SELECT
                ic.produto_codigo,
                ic.quantidade,
                p.album,
                p.estoque,
                p.valorDesconto AS valor_unitario
             FROM itens_carrinho ic
             INNER JOIN produtos p
                ON p.codigo = ic.produto_codigo
             WHERE ic.carrinho_id = ?
             ORDER BY p.codigo
             FOR UPDATE`,
            [carrinhoId]
        );

        if (itens.length === 0) {
            await conexao.rollback();

            return res.status(400).json({
                mensagem: 'Carrinho vazio'
            });
        }

        // Verificar estoque e preços
        for (const item of itens) {
            if (item.quantidade > item.estoque) {
                await conexao.rollback();

                return res.status(409).json({
                    mensagem: 'Estoque insuficiente',
                    produto: item.album,
                    estoque: item.estoque
                });
            }

            if (
                item.valor_unitario === null ||
                !Number.isFinite(Number(item.valor_unitario)) ||
                Number(item.valor_unitario) < 0
            ) {
                await conexao.rollback();

                return res.status(409).json({
                    mensagem: 'Preço inválido no catálogo'
                });
            }
        }

        // Calcular valor total em centavos
        const totalCentavos = itens.reduce(
            (soma, item) =>
                soma +
                Math.round(
                    Number(item.valor_unitario) * 100
                ) * item.quantidade,
            0
        );

        if (
            !Number.isSafeInteger(totalCentavos) ||
            totalCentavos > 999999999999
        ) {
            await conexao.rollback();

            return res.status(400).json({
                mensagem: 'Valor total excede o limite'
            });
        }

        const valorTotal = totalCentavos / 100;

        // Registrar pedido
        const [pedido] = await conexao.execute(
            `INSERT INTO pedidos
             (usuario_id, valor_total, status)
             VALUES (?, ?, ?)`,
            [usuarioId, valorTotal, 'Pendente']
        );

        const pedidoId = pedido.insertId;

        // Registrar itens e atualizar estoque
        for (const item of itens) {
            await conexao.execute(
                `INSERT INTO itens_pedido
                 (pedido_id, produto_codigo,
                  quantidade, valor_unitario)
                 VALUES (?, ?, ?, ?)`,
                [
                    pedidoId,
                    item.produto_codigo,
                    item.quantidade,
                    item.valor_unitario
                ]
            );

            const [atualizacao] = await conexao.execute(
                `UPDATE produtos
                 SET estoque = estoque - ?
                 WHERE codigo = ?
                 AND estoque >= ?`,
                [
                    item.quantidade,
                    item.produto_codigo,
                    item.quantidade
                ]
            );

            if (atualizacao.affectedRows !== 1) {
                await conexao.rollback();

                return res.status(409).json({
                    mensagem: 'Estoque insuficiente'
                });
            }
        }

        // Esvaziar carrinho após registrar pedido
        await conexao.execute(
            `DELETE FROM itens_carrinho
             WHERE carrinho_id = ?`,
            [carrinhoId]
        );

        // Confirmar todas as operações
        await conexao.commit();

        res.status(201).json({
            mensagem: 'Pedido realizado com sucesso!',
            pedidoId,
            valorTotal,
            status: 'Pendente'
        });

    } catch (erro) {
        if (conexao) {
            try {
                await conexao.rollback();
            } catch (erroRollback) {
                console.error('Erro no rollback');
            }
        }

        console.error(erro.code || 'Erro no pedido');

        res.status(500).json({
            mensagem: 'Erro ao finalizar pedido'
        });

    } finally {
        if (conexao) {
            conexao.release();
        }
    }
});

module.exports = router;
