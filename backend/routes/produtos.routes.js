
const express = require('express');
const db = require('../database');

const router = express.Router();

// GET - Listar todos os produtos
router.get('/', async (req, res) => {
    try {
        const [produtos] = await db.query(
            'SELECT * FROM produtos ORDER BY codigo'
        );

        res.status(200).json(produtos);

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar produtos'
        });
    }
});

// GET - Listar produtos em promoção
router.get('/promocoes', async (req, res) => {
    try {
        const [produtos] = await db.query(
            'SELECT * FROM produtos WHERE desconto > 0 ORDER BY codigo'
        );

        res.status(200).json(produtos);

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar promoções'
        });
    }
});

// GET - Buscar produto pelo código
router.get('/:codigo', async (req, res) => {
    try {
        const { codigo } = req.params;

        const [produtos] = await db.execute(
            'SELECT * FROM produtos WHERE codigo = ?',
            [codigo]
        );

        if (produtos.length === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado'
            });
        }

        res.status(200).json(produtos[0]);

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar produto'
        });
    }
});

// POST - Cadastrar novo produto
router.post('/', async (req, res) => {
    try {
        const {
            codigo,
            genero,
            banda,
            album,
            valor,
            desconto = 0,
            estado,
            estoque = 0
        } = req.body || {};

        if (
            ![codigo, genero, banda, album, estado].every(
                campo => typeof campo === 'string' && campo.trim()
            ) ||
            !Number.isFinite(valor) ||
            valor < 0 ||
            !Number.isFinite(desconto) ||
            desconto < 0 ||
            desconto > 100 ||
            !Number.isInteger(estoque) ||
            estoque < 0
        ) {
            return res.status(400).json({
                mensagem: 'Dados do produto inválidos'
            });
        }

        await db.execute(
            `INSERT INTO produtos
            (codigo, genero, banda, album, valor,
             desconto, estado, estoque)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                codigo,
                genero,
                banda,
                album,
                valor,
                desconto,
                estado,
                estoque
            ]
        );

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso!',
            codigo
        });

    } catch (erro) {
        console.error(erro);

        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'Código de produto já cadastrado'
            });
        }

        res.status(500).json({
            mensagem: 'Erro ao cadastrar produto'
        });
    }
});


// PUT - Atualizar produto
router.put('/:codigo', async (req, res) => {
    try {
        const { codigo } = req.params;

        const {
            genero,
            banda,
            album,
            valor,
            desconto,
            estado,
            estoque
        } = req.body || {};

        if (
            ![genero, banda, album, estado].every(
                campo => typeof campo === 'string' && campo.trim()
            ) ||
            !Number.isFinite(valor) ||
            valor < 0 ||
            !Number.isFinite(desconto) ||
            desconto < 0 ||
            desconto > 100 ||
            !Number.isInteger(estoque) ||
            estoque < 0
        ) {
            return res.status(400).json({
                mensagem: 'Dados do produto inválidos'
            });
        }

        const [resultado] = await db.execute(
            `UPDATE produtos
             SET genero = ?,
                 banda = ?,
                 album = ?,
                 valor = ?,
                 desconto = ?,
                 estado = ?,
                 estoque = ?
             WHERE codigo = ?`,
            [
                genero,
                banda,
                album,
                valor,
                desconto,
                estado,
                estoque,
                codigo
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado'
            });
        }

        res.status(200).json({
            mensagem: 'Produto atualizado com sucesso!',
            codigo
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: 'Erro ao atualizar produto'
        });
    }
});

// DELETE - Excluir produto
router.delete('/:codigo', async (req, res) => {
    try {
        const { codigo } = req.params;

        const [resultado] = await db.execute(
            'DELETE FROM produtos WHERE codigo = ?',
            [codigo]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado'
            });
        }

        res.status(200).json({
            mensagem: 'Produto excluído com sucesso!',
            codigo
        });

    } catch (erro) {
        console.error(erro);

        if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensagem: 'Produto vinculado a um carrinho ou pedido'
            });
        }

        res.status(500).json({
            mensagem: 'Erro ao excluir produto'
        });
    }
});


module.exports = router;
