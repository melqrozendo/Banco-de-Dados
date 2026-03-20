const express = require('express');
const router = express.Router();
const localController = require('../controllers/localController');

// Rotas de Locais
router.post('/', localController.criarLocal);
router.get('/', localController.listarLocal);

module.exports = router;