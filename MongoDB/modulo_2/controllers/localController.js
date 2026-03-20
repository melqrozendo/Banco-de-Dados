const Local = require('../models/Local');

exports.criarLocal = async (req, res) => {
    try {
        const novoLocal = new Local(req.body);
        // save() é um método do mongoose
        await novoLocal.save();
        res.status(201).json(novoLocal);
    } catch (error) {
        res.status(400).json({ erro: 'Erro ao criar Usuario', detalhe: error.message });
    }
};

exports.listarLocal = async (req, res) => {
    try {
        const locais = await Local.find();
        console.log(locais);
        res.status(200).send(locais);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar locais' });
    }
};