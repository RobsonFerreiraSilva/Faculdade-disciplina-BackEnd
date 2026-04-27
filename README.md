# Meu Primeiro Backend

Projeto simples de back-end com **Node.js** e **Express**, criado como atividade prática da disciplina.

> **Aviso:** este projeto ainda está em desenvolvimento.

## Tecnologias utilizadas

- Node.js
- Express
- JavaScript

## Estrutura do projeto

```bash
meu-primeiro-backend/
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Como executar o projeto

1. Clone este repositório ou baixe os arquivos.
2. Abra a pasta do projeto no VS Code.
3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor:

```bash
node index.js
```

5. Acesse no navegador:

```bash
http://localhost:3000
```

## Funcionalidade atual

O servidor responde na rota principal `/` com uma mensagem simples, mostrando que o back-end está funcionando.

## Exemplo de código base

```js
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Olá, mundo! Meu servidor back-end está vivo.');
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
```

## Próximos passos

- Criar novas rotas, como `/sobre` e `/contato`
- Retornar HTML em uma rota como `/bem-vindo`
- Implementar tratamento de erro 404

## Status do projeto

Este projeto está em desenvolvimento e pode receber novas melhorias, ajustes e funcionalidades nas próximas versões.

## Autor

Robson Ferreira
