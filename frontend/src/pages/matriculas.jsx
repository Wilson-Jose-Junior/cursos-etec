import { useEffect, useState } from 'react'
import { api } from '../services/api'
import Mensagem from '../components/Mensagem'

function Matriculas() {

  // Valores iniciais dos formulários
  const alunoInicial = {
    nome: '',
    email: '',
    matricula: ''
  }

  const matriculaInicial = {
    aluno_id: '',
    curso_id: ''
  }

  const [aluno, setAluno] = useState(alunoInicial)
  const [matricula, setMatricula] = useState(matriculaInicial)

  const [alunos, setAlunos] = useState([])
  const [cursos, setCursos] = useState([])

  const [mensagem, setMensagem] = useState('')
  const [tipoMensagem, setTipoMensagem] = useState('sucesso')

  // Busca os alunos e cursos disponíveis
  async function carregarDados() {
    try {
      const [dadosAlunos, dadosCursos] = await Promise.all([
        api.listarAlunos(),
        api.listarCursos()
      ])

      setAlunos(dadosAlunos)
      setCursos(dadosCursos)

    } catch (error) {
      setMensagem(error.message)
      setTipoMensagem('erro')
    }
  }

  // Carrega os dados quando a página abre
  useEffect(() => {
    carregarDados()
  }, [])

  // Cadastra um novo aluno
  async function cadastrarAluno(event) {
    event.preventDefault()
    setMensagem('')

    if (
      !aluno.nome.trim() ||
      !aluno.email.trim() ||
      !aluno.matricula.trim()
    ) {
      setMensagem('Preencha todos os campos')
      setTipoMensagem('erro')
      return
    }

    try {
      await api.cadastrarAluno({
        nome: aluno.nome.trim(),
        email: aluno.email.trim(),
        matricula: aluno.matricula.trim()
      })

      setAluno(alunoInicial)
      setMensagem('Aluno cadastrado com sucesso')
      setTipoMensagem('sucesso')

      // Atualiza a lista de alunos
      const dadosAlunos = await api.listarAlunos()
      setAlunos(dadosAlunos)

    } catch (error) {
      setMensagem(error.message)
      setTipoMensagem('erro')
    }
  }

  // Registra um aluno em um curso
  async function cadastrarMatricula(event) {
    event.preventDefault()
    setMensagem('')

    if (!matricula.aluno_id || !matricula.curso_id) {
      setMensagem('Selecione um aluno e um curso')
      setTipoMensagem('erro')
      return
    }

    try {
      await api.cadastrarMatricula({
        aluno_id: Number(matricula.aluno_id),
        curso_id: Number(matricula.curso_id)
      })

      setMatricula(matriculaInicial)
      setMensagem('Matrícula realizada com sucesso')
      setTipoMensagem('sucesso')

    } catch (error) {
      setMensagem(error.message)
      setTipoMensagem('erro')
    }
  }

  return (
    <div>

      <h1 className="text-2xl font-bold text-black">
        Alunos e Matrículas
      </h1>

      <p className="mt-2 text-gray-600">
        Cadastre alunos e realize matrículas nos cursos disponíveis
      </p>

      {/* Cadastro de alunos */}
      <div className="mt-6 rounded-lg bg-white p-6 shadow">

        <h2 className="mb-5 text-xl font-semibold">
          Cadastro de alunos
        </h2>

        <form onSubmit={cadastrarAluno}>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              Nome completo
            </label>

            <input
              type="text"
              required
              value={aluno.nome}
              onChange={(e) =>
                setAluno({ ...aluno, nome: e.target.value })
              }
              placeholder="Nome do aluno"
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              Número de matrícula
            </label>

            <input
              type="text"
              required
              value={aluno.matricula}
              onChange={(e) =>
                setAluno({ ...aluno, matricula: e.target.value })
              }
              placeholder="Número de matrícula"
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              E-mail
            </label>

            <input
              type="email"
              required
              value={aluno.email}
              onChange={(e) =>
                setAluno({ ...aluno, email: e.target.value })
              }
              placeholder="aluno@email.com"
              className="w-full rounded border p-2"
            />
          </div>

          <button
            type="submit"
            className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            Cadastrar aluno
          </button>

        </form>
      </div>

      {/* Matrícula de alunos nos cursos */}
      <div className="mt-6 rounded-lg bg-white p-6 shadow">

        <h2 className="mb-5 text-xl font-semibold">
          Realizar matrícula
        </h2>

        <form onSubmit={cadastrarMatricula}>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              Selecionar aluno
            </label>

            <select
              required
              value={matricula.aluno_id}
              onChange={(e) =>
                setMatricula({
                  ...matricula,
                  aluno_id: e.target.value
                })
              }
              className="w-full rounded border p-2"
            >

              <option value="">Selecione um aluno</option>

              {alunos.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nome} - {item.matricula}
                </option>
              ))}

            </select>
          </div>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              Selecionar curso
            </label>

            <select
              required
              value={matricula.curso_id}
              onChange={(e) =>
                setMatricula({
                  ...matricula,
                  curso_id: e.target.value
                })
              }
              className="w-full rounded border p-2"
            >

              <option value="">Selecione um curso</option>

              {cursos.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nome} - {item.turno}
                </option>
              ))}

            </select>
          </div>

          <button
            type="submit"
            disabled={alunos.length === 0 || cursos.length === 0}
            className="rounded bg-blue-700 px-5 py-2 text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Realizar matrícula
          </button>

        </form>
      </div>

      {mensagem && (
        <Mensagem tipo={tipoMensagem}>
          {mensagem}
        </Mensagem>
      )}

    </div>
  )
}

export default Matriculas