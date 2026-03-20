const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

// Rotas de Usuarios
router.post('/', usuarioController.criarUsuario);
router.get('/', usuarioController.listarUsuario);
// router.delete('/:id', usuarioController.deletarUsuario);

module.exports = router;