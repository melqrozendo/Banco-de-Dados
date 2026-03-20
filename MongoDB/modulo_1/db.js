// A configuração do MondoDB
const mongoose = require('mongoose');

// 1. Conexão com o MongoDBLocal
const connectDB = async () => {
    try {
        // await mongoose.connect('mongodb://localhost:27017/minhaApiDB');
        await mongoose.connect('mongodb://127.0.0.1:27017/minhaApiDB');
        console.log('MongoDB connectado com sucess!');
    } catch (err) {
        console.error('Erro ao conectar ao MongoDB:', err);
        process.exit(1); // Parar a aplicação se o banco falhar
        
    }
}

module.exports = connectDB;

