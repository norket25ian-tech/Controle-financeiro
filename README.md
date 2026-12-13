# Controle Financeiro

Aplicação web full stack para gestão de finanças pessoais com persistência em base de dados relacional. Permite adicionar, editar e excluir transações, classificá-las como **entrada** ou **saída** e contabilizar o total de entradas, saídas e saldo total.

## Funcionalidades

- Adicionar, editar e excluir transações financeiras.
- Classificar cada registo como **entrada** ou **saída**.
- Contabilizar automaticamente o total de **entradas**, **saídas** e **saldo total**.
- Guardar os dados em base de dados MySQL através do Sequelize.

## Tecnologias

- **Front-end:** HTML, CSS e JavaScript (Fetch API)
- **Back-end:** Node.js e Express
- **Base de dados e ORM:** MySQL e Sequelize

## Estrutura dos ficheiros

- `backend.js`: servidor Express, rotas da API e ligação ao MySQL via Sequelize.
- `index.html`: interface da aplicação.
- `javascript.js`: lógica do front-end e comunicação com a API.
- `style.css`: estilos da interface.

## Como executar localmente

1. Instale as dependências:
   ```bash
   npm install
