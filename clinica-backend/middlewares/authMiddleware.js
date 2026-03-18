const jwt = require('jsonwebtoken');

exports.autenticar = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: 'Token de autenticação não fornecido.' });
    }

    const token = authHeader.split(' ')[1];

    console.log("TOKEN RECEBIDO:", token);

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({ message: 'Token de autenticação inválido.' });
    }
};


exports.verificarTipo = (tiposPermitidos) => {
    return (req, res, next) => {
       
        if (!tiposPermitidos.includes(req.user.tipo)) {
            return res.status(403).json({ message: 'Acesso não autorizado para o tipo de usuário.' });
        }

        next();
    };
};