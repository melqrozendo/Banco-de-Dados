// O servidor rodando (API)
const express = require('express');
const connectDB = require('./db'); // Importando função de conexão
const Usuario = require('./models/Usuario'); // Importa o modelo

const app = express();
app.use(express.json());

// Inicia a conexão com o banco
connectDB();

// Endpoint: Criando usuarios
app.post('/usuarios', async (req, res) => {
    const novoUsuario = new Usuario(req.body);
    // save() é um método do mongoose
    await novoUsuario.save();
    res.status(201).send(novoUsuario);
});

// Endpoint: Buscando todos usuarios
app.get('/usuarios', async (req, res) => {
    try {
        // find() é um método do mongoose
        const usuarios = await Usuario.find();
        res.status(200).send(usuarios);
    } catch (error) {
        res.status(500).send({ erro: 'Erro ao buscar usuários' });
    }
});

// Endpoint: Buscando um (email) usuario
app.get('/usuarios/:email', async (req, res) => {
    try {
        // findOne() é um método do mongoose
        const usuario = await Usuario.findOne({ email: req.params.email });
        if (!usuario) {
            return res.status(404).send({ erro: 'Usuário não encontrado' });
        }
        res.status(200).send(usuario);
    } catch (error) {
        res.status(500).send({ erro: 'Erro na busca' });
    }
});

// Endpoint: Deletar usuario
app.delete('/usuarios/:id', async (req, res) => {
    // verificação se o ID é válido antes de tentar deletar
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).send({ erro: 'Formato de ID inválido!' });
    }

    try {
        const id = req.params.id;
        // findByIdAndDelete() é um método do mongoose
        const usuarioDeletado = await Usuario.findByIdAndDelete(id);

        if (!usuarioDeletado) {
            return res.status(404).send({ erro: 'Usuario não encontrado para deletar' });
        }

        res.status(200).send({ mensagem: 'Usuario removido com sucesso!'});
    } catch (error) {
        // Se o ID enviado for inválido (formato errado), o mongo gera um erro
        res.status(400).send({ erro: 'ID inválido ou erro ao deletar' });
    }
});

// Endpoint: Atualizar usuario
app.patch('/usuarios/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const atualizacoes = req.body;
        // findByIdAndUpdate() é um método do mongoose 
        // { new: true } faz o Mongoose retornar o usuário já atualizado
        const usuarioAtualizado = await Usuario.findByIdAndUpdate(id, atualizacoes, { new: true });

        if (!usuarioAtualizado) {
            return res.status(404).send({ erro: 'Usuário não encontrado' });
        }

        res.status(200).send(usuarioAtualizado);
    } catch (error) {
        res.status(400).send({ erro: 'Erro ao atualizar dados'});
    }
})

app.listen(3000, () => console.log('Servidor rodando na port 3000'));