const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'barbearia_app'
});

db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err);
        return;
    }
    console.log('✅ Conectado ao MySQL com sucesso!');
});

app.get('/', (req, res) => {
    res.json({ mensagem: 'API da Barbearia está funcionando! 🚀' });
});

const PORT = 3333;
app.listen(PORT, () => {
    console.log(`✅ Servidor rodando na porta ${PORT}`);
});