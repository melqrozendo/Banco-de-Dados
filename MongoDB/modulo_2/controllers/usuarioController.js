const Usuario = require('../models/Usuario');

exports.criarUsuario = async (req, res) => {
    try {
        const novoUsuario = new Usuario(req.body);
        // save() é um método do mongoose
        await novoUsuario.save();
        res.status(201).json(novoUsuario);
    } catch (error) {
        res.status(400).json({ erro: 'Erro ao criar Usuario', detalhe: error.message });
    }
};

exports.listarUsuario = async (req, res) => {
    try {
        const usuarios = await Usuario.find();
        console.log(usuarios);
        res.status(200).send(usuarios);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar usuarios' });
    }
};