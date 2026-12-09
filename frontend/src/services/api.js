
const API_URL = 'http://localhost:3000'

export const api = {
  // Listar cursos
  listarCursos() {
    return this.get('/cursos')
  },
// Listar matrículas
listarMatriculas() {
  return this.get('/matriculas')
},
  // Listar alunos
  listarAlunos() {
    return this.get('/alunos')
  },

  // Função GET
  async get(endereco) {
    const resposta = await fetch(`${API_URL}${endereco}`)

    if (!resposta.ok) {
      throw new Error('Erro ao buscar dados')
    }

    return resposta.json()
  },

  // Função POST
  async post(endereco, dados) {
    const resposta = await fetch(`${API_URL}${endereco}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    })

    if (!resposta.ok) {
      throw new Error('Erro ao cadastrar dados')
    }

    return resposta.json()
  },

  // Função PUT
  async put(endereco, dados) {
    const resposta = await fetch(`${API_URL}${endereco}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    })

    if (!resposta.ok) {
      throw new Error('Erro ao atualizar dados')
    }

    return resposta.json()
  },

  // Função DELETE
  async delete(endereco) {
    const resposta = await fetch(`${API_URL}${endereco}`, {
      method: 'DELETE'
    })

    if (!resposta.ok) {
      throw new Error('Erro ao excluir dados')
    }

    return resposta.json()
  }
}
