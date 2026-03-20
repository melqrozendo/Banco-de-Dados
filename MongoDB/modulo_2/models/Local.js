const mongoose = require('mongoose');

const LocalSchema = new mongoose.Schema({
    rua: { type: String, required: true },
    cep: { type: Number, required: true },
    cidade: { type: String, required: true },
}, { timestamps: true }); // Adiciona data de criação e atualização

module.exports = mongoose.model('Local', LocalSchema);