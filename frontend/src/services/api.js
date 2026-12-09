// Endereço do nosso back-end
const API_URL = 'http://localhost:3000/api'

export const api = {

  // Consultas
  async listarCursos() {
    return this.get('/cursos')
  },

  async listarAlunos() {
    return this.get('/alunos')
  },

  async listarMatriculas() {
    return this.get('/matriculas')
  },

  // Cadastros
  async cadastrarCurso(dados) {
    return this.post('/cursos', dados)
  },

  async cadastrarAluno(dados) {
    return this.post('/alunos', dados)
  },

  async cadastrarMatricula(dados) {
    return this.post('/matriculas', dados)
  },

  // Alteração e exclusão de cursos
  async editarCurso(id, dados) {
    return this.put(`/cursos/${id}`, dados)
  },

  async excluirCurso(id) {
    return this.delete(`/cursos/${id}`)
  },

  // Busca informações no servidor
  async get(endereco) {
    const resposta = await fetch(`${API_URL}${endereco}`)
    const dados = await resposta.json()

    if (!resposta.ok) {
      throw new Error(dados.mensagem || 'Erro ao buscar dados')
    }

    return dados
  },

  // Envia novos dados
  async post(endereco, dados) {
    const resposta = await fetch(`${API_URL}${endereco}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dados)
    })

    const resultado = await resposta.json()

    if (!resposta.ok) {
      throw new Error(resultado.mensagem || 'Erro ao cadastrar dados')
    }

    return resultado
  },

  // Atualiza dados existentes
  async put(endereco, dados) {
    const resposta = await fetch(`${API_URL}${endereco}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dados)
    })

    const resultado = await resposta.json()

    if (!resposta.ok) {
      throw new Error(resultado.mensagem || 'Erro ao atualizar dados')
    }

    return resultado
  },

  // Exclui um registro
  async delete(endereco) {
    const resposta = await fetch(`${API_URL}${endereco}`, {
      method: 'DELETE'
    })

    const resultado = await resposta.json()

    if (!resposta.ok) {
      throw new Error(resultado.mensagem || 'Erro ao excluir dados')
    }

    return resultado
  }
}