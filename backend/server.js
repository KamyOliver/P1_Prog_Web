
const express = require('express');
const cors = require('cors');
const db = require('./database');
const produtosRoutes = require('./routes/produtos.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const carrinhoRoutes = require('./routes/carrinho.routes');
const pedidosRoutes = require('./routes/pedidos.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Permitir comunicação com o Angular
app.use(cors({
    origin: 'http://localhost:4200'
}));

// Permitir recebimento de dados JSON
app.use(express.json());

// Rotas de produtos
app.use('/api/produtos', produtosRoutes);
// Rotas de usuarios
app.use('/api/usuarios', usuariosRoutes);
// Rotas do carrinho
app.use('/api/carrinho', carrinhoRoutes);
// Rotas de pedidos
app.use('/api/pedidos', pedidosRoutes);
// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API Abbey Road Records funcionando!'
    });
});

// Testar conexão com o banco de dados
async function iniciarServidor() {
    try {
        await db.query('SELECT 1');

        console.log('MySQL conectado com sucesso!');

        app.listen(PORT, '127.0.0.1', () => {
            console.log(
                `Servidor rodando em http://localhost:${PORT}`
            );
        });

    } catch (erro) {
        console.error('Erro ao conectar ao MySQL:', erro.message);
        await db.end();
        process.exitCode = 1;
    }
}

iniciarServidor();
