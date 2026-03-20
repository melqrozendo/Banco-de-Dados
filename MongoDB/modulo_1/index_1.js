// O servidor rodando (API)
const express = require('express');
const connectDB = require('./db'); // Importando função de conexão
const Usuario = require('./models/Usuario'); // Importa o modelo

const app = express();
app.use(express.json());

// Inicia a conexão com o banco
connectDB();

// Endpoints:
// Criando usuarios
app.post('/usuarios', async (req, res) => {
    const novoUsuario = new Usuario(req.body);
    await novoUsuario.save();
    res.status(201).send(novoUsuario);
});
// Buscando usuarios
app.get('/usuarios', async (req, res) => {
    const usuarios = await Usuario.find();
    console.log(`Dados recebidos: ${usuarios}`);
    res.send(usuarios);
});

app.listen(3000, () => console.log('Servidor rodando na port 3000'));