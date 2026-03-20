const express = require('express');
const path = require('path');
const morgan = require('morgan');
const connectDB = require('./db'); // banco de dados
const rotas = require('./routes/indexRoutes'); // rotas


const app = express();

// 1. Configurações de JSOn e Logs
app.use(express.json());
app.use(morgan('dev')); // Biblioteca para visualizar rotas quando chamadas

// 2. Banco e Views
connectDB(); // Inicia a conexão com o banco (Docker)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 3. Rotas
app.use('/', rotas);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor pronto! Acesse http://localhost:${PORT}`);
});

