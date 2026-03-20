// Definindo Schema
const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
    nome: String,
    email: { type: String, umique: true },
    idade: Number 
});

module.exports = mongoose.model('Usuario', UsuarioSchema);