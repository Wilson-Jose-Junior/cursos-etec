# Sistema de Gerenciamento de Cursos e Matrículas

## Sobre o projeto

Este projeto consiste em uma aplicação Full Stack desenvolvida como parte da recuperação dos componentes curriculares de Desenvolvimento de Sistemas I (DS I) e Programação Web II (PW II).

O sistema tem como objetivo permitir o gerenciamento de cursos, alunos e matrículas, utilizando uma interface web integrada a uma API e a um banco de dados relacional.

## Tecnologias utilizadas

### Front-end
- React
- JavaScript
- Tailwind CSS
- React Router
- Fetch API

### Back-end
- Node.js
- Express
- API REST
- JSON
- MySQL

### Ferramentas
- Git e GitHub
- Postman ou Insomnia
- Vitest
- React Testing Library

## Funcionalidades

- Cadastro e consulta de cursos.
- Edição e exclusão de cursos.
- Cadastro e consulta de alunos.
- Realização de matrículas relacionando alunos e cursos.
- Visualização de cursos e matrículas.
- Exibição de mensagens de sucesso e erro.

## Estrutura do projeto

```text
projeto/
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── app.js
│   └── db.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── cursos.jsx
│   │   ├── matriculas.jsx
│   │   ├── tabela.jsx
│   │   └── Mensagem.jsx
│   │
│   └── ...
│
├── database/
│   └── banco.sql
│
├── API.md
├── README.md
├── CONTRIBUICOES.md
└── .gitignore
```

## Instalação e execução

### 1. Banco de dados

- Abra o MySQL.
- Execute o script SQL localizado na pasta `database/`.
- Verifique se o banco de dados `curso_etec` foi criado.

### 2. Back-end

Entre na pasta do Back-end:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Configure as variáveis de ambiente no arquivo `.env`, utilizando as configurações do seu MySQL:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
```

Inicie o servidor utilizando o comando configurado no `package.json`. Caso não exista um script de inicialização, execute:

```bash
node app.js
```

O servidor utiliza a porta 3000.

### 3. Front-end

Entre na pasta do Front-end:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação utilizando o script de desenvolvimento configurado no `package.json` (em projetos Vite, normalmente):

```bash
npm run dev
```

## Testes

O projeto possui teste automatizado do componente `Mensagem.jsx`, utilizando Vitest e React Testing Library.

Para executar os testes, utilize o comando configurado no `package.json` do Front-end.

As rotas da API também devem ser verificadas utilizando Postman ou Insomnia.

## Documentação da API

A documentação das rotas, métodos HTTP, parâmetros, requisições e respostas está disponível no arquivo `API.md`.

## Equipe

Consulte o arquivo `CONTRIBUICOES.md` para conhecer as responsabilidades dos integrantes.

## Objetivo acadêmico

Demonstrar os conhecimentos adquiridos nos componentes de Desenvolvimento de Sistemas I e Programação Web II, por meio do desenvolvimento de uma aplicação Full Stack com integração entre React, API REST e MySQL.
