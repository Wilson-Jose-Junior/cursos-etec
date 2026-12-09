# Documentação da API REST
## Sistema de Gerenciamento de Cursos e Matrículas

### 1. Visão geral

A API faz parte de um sistema de gerenciamento de cursos e matrículas. O back-end foi desenvolvido com Node.js e Express, utiliza o formato JSON para receber e retornar dados e acessa o banco de dados MySQL por meio do pacote `mysql2`.

**Endereço local da API:** `http://localhost:3000`

Todas as rotas utilizam o prefixo `/api`.

### 2. Estrutura do banco de dados prevista

Para utilizar a opção escolhida, com uma tabela separada para matrículas, a estrutura do banco deve conter três tabelas:

- `cursos`: armazena os cursos e seus turnos.
- `alunos`: armazena os dados pessoais e o número de matrícula do aluno.
- `matriculas`: relaciona um aluno a um curso por meio de `aluno_id` e `curso_id`.

Script SQL correspondente:

```sql
CREATE DATABASE curso_etec;

USE curso_etec;

CREATE TABLE cursos (
    id INT NOT NULL AUTO_INCREMENT,
    turno VARCHAR(50) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE alunos (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    matricula VARCHAR(50) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE matriculas (
    id INT NOT NULL AUTO_INCREMENT,
    aluno_id INT NOT NULL,
    curso_id INT NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (aluno_id) REFERENCES alunos(id),
    FOREIGN KEY (curso_id) REFERENCES cursos(id),
    UNIQUE (aluno_id, curso_id)
);
```

A restrição `UNIQUE (aluno_id, curso_id)` impede a repetição da matrícula do mesmo aluno no mesmo curso. O script acima é a estrutura proposta para a opção escolhida; a execução e os testes no banco ainda precisam ser realizados.

### 3. Rotas de alunos

Prefixo: `/api/alunos`

#### 3.1 Listar alunos

- **Método:** `GET`
- **Endpoint:** `/api/alunos`
- **Finalidade:** retornar todos os registros da tabela `alunos`.
- **Parâmetros:** nenhum.
- **Corpo da requisição:** nenhum.

Exemplo de resposta (`200 OK`):

```json
[
  {
    "id": 1,
    "nome": "João",
    "email": "joao@gmail.com",
    "matricula": "12345"
  }
]
```

Em caso de falha na consulta, retorna `500 Internal Server Error`:

```json
{
  "mensagem": "Erro ao listar alunos"
}
```

#### 3.2 Cadastrar aluno

- **Método:** `POST`
- **Endpoint:** `/api/alunos`
- **Finalidade:** inserir um aluno na tabela `alunos`.
- **Parâmetros:** nenhum.
- **Corpo da requisição:** JSON com `nome`, `email` e `matricula`.

Exemplo de requisição:

```json
{
  "nome": "João",
  "email": "joao@gmail.com",
  "matricula": "12345"
}
```

Exemplo de resposta (`201 Created`):

```json
{
  "id": 1,
  "nome": "João",
  "email": "joao@gmail.com",
  "matricula": "12345"
}
```

Se algum campo obrigatório estiver ausente ou vazio, retorna `400 Bad Request`:

```json
{
  "mensagem": "Todos os campos são obrigatórios"
}
```

Em caso de falha no cadastro, retorna `500 Internal Server Error`:

```json
{
  "mensagem": "Erro ao cadastrar aluno"
}
```

#### 3.3 Alterar aluno

- **Método:** `PUT`
- **Endpoint:** `/api/alunos/:id`
- **Finalidade:** atualizar os dados de um aluno.
- **Parâmetro de rota:** `id`, identificador do aluno.
- **Corpo da requisição:** JSON com `nome`, `email` e `matricula`.

Exemplo de URL: `http://localhost:3000/api/alunos/1`

Exemplo de requisição:

```json
{
  "nome": "João Silva",
  "email": "joao.silva@gmail.com",
  "matricula": "12345"
}
```

Exemplo de resposta (`200 OK`):

```json
{
  "mensagem": "Aluno alterado com sucesso"
}
```

Possíveis respostas de erro:
- `400 Bad Request`: algum campo obrigatório não foi informado.
- `404 Not Found`: o aluno não foi encontrado.
- `500 Internal Server Error`: erro ao alterar o aluno.

#### 3.4 Excluir aluno

- **Método:** `DELETE`
- **Endpoint:** `/api/alunos/:id`
- **Finalidade:** excluir um aluno.
- **Parâmetro de rota:** `id`, identificador do aluno.
- **Corpo da requisição:** nenhum.

Exemplo de URL: `http://localhost:3000/api/alunos/1`

Exemplo de resposta (`200 OK`):

```json
{
  "mensagem": "Aluno excluído com sucesso"
}
```

Possíveis respostas de erro:
- `404 Not Found`: o aluno não foi encontrado.
- `500 Internal Server Error`: erro ao excluir o aluno.

### 4. Rotas de cursos

Prefixo: `/api/cursos`

#### 4.1 Listar cursos

- **Método:** `GET`
- **Endpoint:** `/api/cursos`
- **Finalidade:** retornar todos os registros da tabela `cursos`.
- **Parâmetros:** nenhum.
- **Corpo da requisição:** nenhum.

Exemplo de resposta (`200 OK`):

```json
[
  {
    "id": 1,
    "turno": "Noite",
    "nome": "Desenvolvimento de Sistemas"
  }
]
```

Em caso de falha na consulta, retorna `500 Internal Server Error`:

```json
{
  "mensagem": "Erro ao listar cursos"
}
```

#### 4.2 Cadastrar curso

- **Método:** `POST`
- **Endpoint:** `/api/cursos`
- **Finalidade:** inserir um curso na tabela `cursos`.
- **Parâmetros:** nenhum.
- **Corpo da requisição:** JSON com `nome` e `turno`.

Exemplo de requisição:

```json
{
  "nome": "Desenvolvimento de Sistemas",
  "turno": "Noite"
}
```

Exemplo de resposta (`201 Created`):

```json
{
  "id": 1,
  "nome": "Desenvolvimento de Sistemas",
  "turno": "Noite"
}
```

Possíveis respostas de erro:
- `400 Bad Request`: nome ou turno não informado.
- `500 Internal Server Error`: erro ao cadastrar o curso.

#### 4.3 Alterar curso

- **Método:** `PUT`
- **Endpoint:** `/api/cursos/:id`
- **Finalidade:** atualizar os dados de um curso.
- **Parâmetro de rota:** `id`, identificador do curso.
- **Corpo da requisição:** JSON com `nome` e `turno`.

Exemplo de URL: `http://localhost:3000/api/cursos/1`

Exemplo de requisição:

```json
{
  "nome": "Desenvolvimento de Sistemas",
  "turno": "Manhã"
}
```

Exemplo de resposta (`200 OK`):

```json
{
  "mensagem": "Curso alterado com sucesso"
}
```

Possíveis respostas de erro:
- `400 Bad Request`: nome ou turno não informado.
- `404 Not Found`: o curso não foi encontrado.
- `500 Internal Server Error`: erro ao alterar o curso.

#### 4.4 Excluir curso

- **Método:** `DELETE`
- **Endpoint:** `/api/cursos/:id`
- **Finalidade:** excluir um curso.
- **Parâmetro de rota:** `id`, identificador do curso.
- **Corpo da requisição:** nenhum.

Exemplo de URL: `http://localhost:3000/api/cursos/1`

Exemplo de resposta (`200 OK`):

```json
{
  "mensagem": "Curso excluído com sucesso"
}
```

Possíveis respostas de erro:
- `404 Not Found`: o curso não foi encontrado.
- `500 Internal Server Error`: erro ao excluir o curso.

### 5. Rotas de matrículas

Prefixo: `/api/matriculas`

#### 5.1 Listar matrículas

- **Método:** `GET`
- **Endpoint:** `/api/matriculas`
- **Finalidade:** listar as matrículas, relacionando os dados das tabelas `matriculas`, `alunos` e `cursos`.
- **Parâmetros:** nenhum.
- **Corpo da requisição:** nenhum.

Exemplo de resposta (`200 OK`):

```json
[
  {
    "id": 1,
    "aluno_id": 1,
    "curso_id": 1,
    "aluno_nome": "João",
    "aluno_matricula": "12345",
    "aluno_email": "joao@gmail.com"
  }
]
```

Em caso de falha na consulta, retorna `500 Internal Server Error`:

```json
{
  "mensagem": "Erro ao listar matrículas"
}
```

#### 5.2 Cadastrar matrícula

- **Método:** `POST`
- **Endpoint:** `/api/matriculas`
- **Finalidade:** matricular um aluno em um curso.
- **Parâmetros:** nenhum.
- **Corpo da requisição:** JSON com `aluno_id` e `curso_id`.

Exemplo de requisição:

```json
{
  "aluno_id": 1,
  "curso_id": 1
}
```

Exemplo de resposta (`201 Created`):

```json
{
  "id": 1,
  "aluno_id": 1,
  "curso_id": 1,
  "mensagem": "Matrícula realizada com sucesso"
}
```

Possíveis respostas de erro:
- `400 Bad Request`: aluno ou curso não informado.
- `409 Conflict`: o aluno já está matriculado no curso.
- `500 Internal Server Error`: erro ao cadastrar a matrícula.

Mensagem retornada quando a matrícula já existe:

```json
{
  "mensagem": "Este aluno já está matriculado neste curso"
}
```

### 6. Resumo geral dos endpoints

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | `/api/alunos` | Listar alunos |
| POST | `/api/alunos` | Cadastrar aluno |
| PUT | `/api/alunos/:id` | Alterar aluno |
| DELETE | `/api/alunos/:id` | Excluir aluno |
| GET | `/api/cursos` | Listar cursos |
| POST | `/api/cursos` | Cadastrar curso |
| PUT | `/api/cursos/:id` | Alterar curso |
| DELETE | `/api/cursos/:id` | Excluir curso |
| GET | `/api/matriculas` | Listar matrículas |
| POST | `/api/matriculas` | Cadastrar matrícula |

### 7. Regra de negócio

O sistema verifica se o aluno já está matriculado no curso escolhido. Antes de inserir uma nova matrícula, o back-end consulta a tabela `matriculas` usando o `aluno_id` e o `curso_id`. Se já existir um registro com os mesmos identificadores, a operação é interrompida e a API retorna o status `409 Conflict`.

### 8. Observações importantes

- As rotas foram descritas a partir dos arquivos de rotas e controllers recebidos.
- Os exemplos JSON são ilustrativos e representam o formato esperado pelas consultas e respostas do código.
- O código de matrículas depende da existência da tabela `matriculas` com as colunas `id`, `aluno_id` e `curso_id`.
- O SQL original enviado anteriormente não possuía a tabela `matriculas` e exigia `curso_id` na tabela `alunos`. Para seguir a opção de tabela separada, deve ser utilizado o modelo SQL apresentado nesta documentação, que remove `curso_id` de `alunos`.
- A API ainda não foi testada nesta etapa. Os exemplos representam o comportamento definido no código, não resultados de testes executados.
- O projeto utiliza variáveis de ambiente para a conexão com o banco. Não publique senhas ou credenciais reais no repositório.
