const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.static('public')); 

function lerArquivo(nomeArquivo) {
    const caminho = path.join(__dirname, nomeArquivo);
    const dados = fs.readFileSync(caminho, 'utf8');
    return JSON.parse(dados);
}

app.get('/pessoas', (req, res) => {
    res.json(lerArquivo('dados1.json'));
});

app.get('/carros', (req, res) => {
    res.json(lerArquivo('dados2.json'));
});

app.get('/filmes', (req, res) => {
    res.json(lerArquivo('dados3.json'));
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
