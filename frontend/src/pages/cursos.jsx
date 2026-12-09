import { useEffect, useState } from 'react'
import { api } from '../services/api'
import Mensagem from '../components/Mensagem'

function Cursos() {

  // Valores iniciais do formulário
  const formularioInicial = {
    nome: '',
    turno: ''
  }

  const [curso, setCurso] = useState(formularioInicial)
  const [cursos, setCursos] = useState([])
  const [editando, setEditando] = useState(null)
  const [mensagem, setMensagem] = useState('')
  const [tipoMensagem, setTipoMensagem] = useState('sucesso')
  const [carregando, setCarregando] = useState(true)

  // Busca os cursos cadastrados
  async function carregarCursos() {
    try {
      const dados = await api.listarCursos()
      setCursos(dados)

    } catch (error) {
      setMensagem(error.message)
      setTipoMensagem('erro')

    } finally {
      setCarregando(false)
    }
  }

  // Carrega os cursos quando a página abre
  useEffect(() => {
    carregarCursos()
  }, [])

  // Atualiza os campos do formulário
  function atualizarCampo(event) {
    const { name, value } = event.target

    setCurso((anterior) => ({
      ...anterior,
      [name]: value
    }))
  }

  // Cadastra ou atualiza um curso
  async function salvarCurso(event) {
    event.preventDefault()
    setMensagem('')

    if (!curso.nome.trim() || !curso.turno.trim()) {
      setMensagem('Preencha todos os campos')
      setTipoMensagem('erro')
      return
    }

    const dados = {
      nome: curso.nome.trim(),
      turno: curso.turno.trim()
    }

    try {

      // Se tiver ID, altera; caso contrário, cadastra
      if (editando !== null) {
        await api.editarCurso(editando, dados)
        setMensagem('Curso atualizado com sucesso')

      } else {
        await api.cadastrarCurso(dados)
        setMensagem('Curso cadastrado com sucesso')
      }

      setTipoMensagem('sucesso')
      setCurso(formularioInicial)
      setEditando(null)

      await carregarCursos()

    } catch (error) {
      setMensagem(error.message)
      setTipoMensagem('erro')
    }
  }

  // Coloca os dados do curso escolhido no formulário
  function prepararEdicao(item) {
    setCurso({
      nome: item.nome || '',
      turno: item.turno || ''
    })

    setEditando(item.id)
    setMensagem('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Exclui um curso
  async function excluirCurso(id) {
    const confirmar = window.confirm('Deseja realmente excluir este curso?')

    if (!confirmar) return

    try {
      await api.excluirCurso(id)

      setMensagem('Curso excluído com sucesso')
      setTipoMensagem('sucesso')

      await carregarCursos()

    } catch (error) {
      setMensagem(error.message)
      setTipoMensagem('erro')
    }
  }

  // Cancela a edição
  function cancelarEdicao() {
    setCurso(formularioInicial)
    setEditando(null)
    setMensagem('')
  }

  return (
    <div>

      <h1 className="text-2xl font-bold text-black">
        Gerenciamento de Cursos
      </h1>

      <p className="mt-2 text-gray-600">
        Cadastre, consulte, edite e exclua cursos
      </p>

      {/* Formulário de cursos */}
      <div className="mt-6 rounded-lg bg-white p-6 shadow">

        <h2 className="mb-5 text-xl font-semibold">
          {editando !== null ? 'Editar curso' : 'Cadastrar novo curso'}
        </h2>

        <form onSubmit={salvarCurso}>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              Nome do curso
            </label>

            <input
              name="nome"
              type="text"
              required
              value={curso.nome}
              onChange={atualizarCampo}
              placeholder="Ex: Desenvolvimento Web"
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              Turno
            </label>

            <select
              name="turno"
              required
              value={curso.turno}
              onChange={atualizarCampo}
              className="w-full rounded border p-2"
            >
              <option value="">Selecione o turno</option>
              <option value="Manhã">Manhã</option>
              <option value="Tarde">Tarde</option>
              <option value="Noite">Noite</option>
              <option value="Integral">Integral</option>
            </select>
          </div>

          <button
            type="submit"
            className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            {editando !== null ? 'Salvar alterações' : 'Cadastrar curso'}
          </button>

          {editando !== null && (
            <button
              type="button"
              onClick={cancelarEdicao}
              className="ml-3 rounded bg-gray-500 px-5 py-2 text-white hover:bg-gray-600"
            >
              Cancelar
            </button>
          )}

        </form>

        {mensagem && (
          <Mensagem tipo={tipoMensagem}>
            {mensagem}
          </Mensagem>
        )}

      </div>

      {/* Lista de cursos cadastrados */}
      <div className="mt-6 rounded-lg bg-white p-6 shadow">

        <h2 className="mb-5 text-xl font-semibold">
          Cursos cadastrados
        </h2>

        {carregando ? (

          <p>Carregando cursos...</p>

        ) : cursos.length === 0 ? (

          <p className="text-gray-500">
            Nenhum curso cadastrado
          </p>

        ) : (

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">

              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3">Nome</th>
                  <th className="border p-3">Turno</th>
                  <th className="border p-3">Ações</th>
                </tr>
              </thead>

              <tbody>

                {cursos.map((item) => (
                  <tr key={item.id}>

                    <td className="border p-3">
                      {item.nome}
                    </td>

                    <td className="border p-3">
                      {item.turno}
                    </td>

                    <td className="border p-3">
                      <div className="flex flex-wrap gap-2">

                        <button
                          type="button"
                          onClick={() => prepararEdicao(item)}
                          className="rounded bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => excluirCurso(item.id)}
                          className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                        >
                          Excluir
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  )
}

export default Cursos