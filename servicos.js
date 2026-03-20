const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'barbearia_app'
});

router.get('/', (req, res) => {
    db.query('SELECT * FROM servicos', (err, results) => {
        if (err) {
            console.log('Erro:', err);
            return res.status(500).json({ erro: 'Erro no servidor' });
        }
        res.json(results);
    });
});

module.exports = router;