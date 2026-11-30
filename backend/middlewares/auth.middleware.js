const jwt = require('jsonwebtoken');

function autenticar(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization) {
        return res.status(401).json({
            mensagem: 'Token não informado'
        });
    }

    const partes = authorization.split(' ');

    if (partes.length !== 2 || partes[0] !== 'Bearer') {
        return res.status(401).json({
            mensagem: 'Formato de token inválido'
        });
    }

    const token = partes[1];

    try {
        const dados = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        if (!Number.isInteger(dados.id) || dados.id <= 0) {
            return res.status(401).json({
                mensagem: 'Token inválido'
            });
        }

        req.usuarioId = dados.id;

        next();

    } catch (erro) {
        return res.status(401).json({
            mensagem: 'Token inválido ou expirado'
        });
    }
}

module.exports = autenticar;
