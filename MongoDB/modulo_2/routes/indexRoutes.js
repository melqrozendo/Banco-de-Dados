const express = require('express');
const router = express.Router();

const usuarioRoutes = require('./usuarioRoutes');
const localRoutes = require('./localRoutes');
const viewRoutes = require('./viewRoutes');

// Rotas de Páginas (Frontend/EJS)
router.use('/', viewRoutes);

// Rotas de API (JSON)
router.use('/usuarios', usuarioRoutes);
router.use('/locais', localRoutes);

module.exports = router;