
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../database');
const autenticar = require('../middlewares/auth.middleware');

const router = express.Router();

// POST - Cadastrar usuário
router.post('/cadastro', async (req, res) => {
    try {
        const {
            nome,
            email,
            senha,
            telefone,
            documento,
            logradouro
        } = req.body || {};

        // Validar os dados
        if (
            typeof nome !== 'string' ||
            !nome.trim() ||
            nome.length > 150 ||
            typeof email !== 'string' ||
            email.length > 150 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            typeof senha !== 'string' ||
            senha.length < 8 ||
            Buffer.byteLength(senha, 'utf8') > 72 ||
            !/[a-z]/.test(senha) ||
            !/[A-Z]/.test(senha) ||
            !/[0-9]/.test(senha) ||
            !/[!@#$%?&]/.test(senha) ||
            typeof telefone !== 'string' ||
            !/^[0-9() .+\-]{10,20}$/.test(telefone) ||
            typeof documento !== 'string' ||
            !/^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(documento.trim()) ||
            typeof logradouro !== 'string' ||
            !logradouro.trim() ||
            logradouro.length > 255
        ) {
            return res.status(400).json({
                mensagem: 'Dados de cadastro inválidos'
            });
        }

        // Padronizar o e-mail
        const emailNormalizado = email.trim().toLowerCase();

        // Proteger a senha
        const senhaHash = await bcrypt.hash(senha, 12);

        // Cadastrar usuário no banco
        const [resultado] = await db.execute(
            `INSERT INTO usuarios
            (nome, email, senha, telefone, documento, logradouro)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                nome.trim(),
                emailNormalizado,
                senhaHash,
                telefone.trim(),
                documento.trim(),
                logradouro.trim()
            ]
        );

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso!',
            id: resultado.insertId
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'E-mail já cadastrado'
            });
        }

        console.error(erro.code || 'Erro no cadastro');

        res.status(500).json({
            mensagem: 'Erro ao cadastrar usuário'
        });
    }
});

// POST - Login de usuário
router.post('/login', async (req, res) => {
    try {
        const { email, senha } = req.body || {};

        // Validar os dados
        if (
            typeof email !== 'string' ||
            !email.trim() ||
            typeof senha !== 'string' ||
            !senha ||
            Buffer.byteLength(senha, 'utf8') > 72
        ) {
            return res.status(400).json({
                mensagem: 'Informe o e-mail e a senha'
            });
        }

        // Buscar usuário no banco
        const [usuarios] = await db.execute(
            'SELECT * FROM usuarios WHERE email = ?',
            [email.trim().toLowerCase()]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha inválidos'
            });
        }

        const usuario = usuarios[0];

        // Verificar a senha
        const senhaValida = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaValida) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha inválidos'
            });
        }

        // Gerar token de autenticação
        const token = jwt.sign(
            { id: usuario.id },
            process.env.JWT_SECRET,
            {
                algorithm: 'HS256',
                expiresIn: '2h'
            }
        );

        res.status(200).json({
            mensagem: 'Login realizado com sucesso!',
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        });

    } catch (erro) {
        console.error('Erro no login:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao realizar login'
        });
    }
});

// GET - Consultar perfil do usuário autenticado
router.get('/perfil', autenticar, async (req, res) => {
    try {
        const [usuarios] = await db.execute(
            `SELECT id, nome, email, telefone,
                    documento, logradouro, data_cadastro
             FROM usuarios
             WHERE id = ?`,
            [req.usuarioId]
        );

        if (usuarios.length === 0) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            });
        }

        res.status(200).json(usuarios[0]);

    } catch (erro) {
        console.error(erro.code || 'Erro ao buscar perfil');

        res.status(500).json({
            mensagem: 'Erro ao buscar perfil'
        });
    }
});

module.exports = router;
