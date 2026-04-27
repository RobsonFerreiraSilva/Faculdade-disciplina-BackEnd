const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Olá, mundo! Meu servidor back-end está vivo.');
});

app.get('/sobre', (req, res) => {
  res.send('Este é um servidor de teste criado por Robson Ferreira.');
});

app.get('/contato', (req, res) => {
  res.send('Email: 2024100262@aluno.unicarioca.edu.br');
});

app.get('/bemvindo', (req, res) => {
  res.send('<h1>Bem-vindo ao Portal de Back-end!</h1><p>Iniciando os estudos de Node.js.</p>');
});

app.use((req, res) => {
  res.status(404).send('Ops! Essa página não existe.');
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});