const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { buscarEnderecoPorCEP } = require('../services/cepService');

//cadastro
exports.register = async (req, res) => {
    try {
        const { name, email, senha, tipo, cep } = req.body;

        const userExistente = await User.findOne({ email });
        if (userExistente) {
            return res.status(400).json({ message: 'Email já cadastrado' });
        }

        const endereco = await buscarEnderecoPorCEP(cep);
        if (endereco.erro) {
            return res.status(400).json({ message: 'CEP inválido' });
        }

        const senhacriptografada = await bcrypt.hash(senha, 10);

        const novoUsuario = new User({
            name,
            email,
            senha: senhacriptografada,
            tipo,
            cep,
            logradouro: endereco.logradouro,
            bairro: endereco.bairro,
            cidade: endereco.localidade,
            estado: endereco.uf
        });

        await novoUsuario.save();

        res.status(201).json({ message: 'Usuário cadastrado com sucesso' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao cadastrar usuário' });
    }
};

//login
exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        const usuario = await User.findOne({ email });
        if (!usuario) {
            return res.status(400).json({ message: 'Usuário não encontrado' });
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) {
            return res.status(400).json({ message: 'Senha inválida' });
        }

        const token = jwt.sign(
            { id: usuario._id, tipo: usuario.tipo },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ token });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao fazer login' });
    }
};