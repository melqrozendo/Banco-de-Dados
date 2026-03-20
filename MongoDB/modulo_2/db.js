// A configuração do MondoDB
const mongoose = require('mongoose');

// 1. Conexão com o MongoDBLocal
const connectDB = async () => {
    try {
        // mongodb: é o nome do serviço no meu docker-compose.yml
        await mongoose.connect('mongodb://mongodb:27017/test-db');
        const estado = mongoose.connection.readyState;
        const status = estado === 1 ? "MongoDB connectado com sucess!" : "Tentando conectar...";
        console.log(status);
    } catch (err) {
        console.error('Erro ao conectar ao MongoDB:', err);
        process.exit(1); // Parar a aplicação se o banco falhar
        
    }
}

module.exports = connectDB;