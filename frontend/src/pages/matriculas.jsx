
import { useEffect, useState } from 'react'
import { api } from '../services/api'
import Mensagem from '../components/Mensagem'

function Matriculas() {

  // Valores iniciais do formulário de cadastro de aluno.
  const alunoInicial = {
    nome: '',
    cpf: '',
    email: ''
  }

  // Valores iniciais do formulário de matrícula.
  // aluno_id e curso_id representam os registros relacionados no banco.
  const matriculaInicial = {
    aluno_id: '',
    curso_id: ''
  }


  // Estados que guardam os dados dos formulários.
  const [aluno, setAluno] = useState(alunoInicial)
  const [matricula, setMatricula] = useState(matriculaInicial)

  // Listas que receberão os alunos e cursos vindos da API.
  const [alunos, setAlunos] = useState([])
  const [cursos, setCursos] = useState([])

  // Estados responsáveis pelas mensagens.
  const [mensagem, setMensagem] = useState('')
  const [tipoMensagem, setTipoMensagem] = useState('sucesso')


  // useEffect executa quando a página é aberta.
  useEffect(() => {

    async function carregarDados() {

      try {

        // Promise.all permite buscar alunos e cursos ao mesmo tempo.
        const [dadosAlunos, dadosCursos] = await Promise.all([
          api.listarAlunos(),
          api.listarCursos()
        ])

        // Guarda os dados recebidos nos estados.
        setAlunos(dadosAlunos)
        setCursos(dadosCursos)

      } catch (error) {

        // Se ocorrer um erro na busca, mostra a mensagem.
        setMensagem(error.message)
        setTipoMensagem('erro')
      }
    }

    carregarDados()

  }, [])


  // Função para cadastrar um novo aluno.
  async function cadastrarAluno(event) {

    // Impede que a página seja recarregada ao enviar o formulário.
    event.preventDefault()

    setMensagem('')


    try {

      // Envia os dados do aluno para o Back-end usando POST.
      await api.cadastrarAluno(aluno)

      // Limpa os campos depois do cadastro.
      setAluno(alunoInicial)

      setMensagem('Aluno cadastrado com sucesso!')
      setTipoMensagem('sucesso')


      // Busca novamente os alunos para atualizar a lista.
      const dadosAlunos = await api.listarAlunos()

      setAlunos(dadosAlunos)

    } catch (error) {

      // Mostra uma mensagem se o cadastro falhar.
      setMensagem(error.message)
      setTipoMensagem('erro')
    }
  }


  // Função para realizar uma matrícula.
  async function cadastrarMatricula(event) {

    event.preventDefault()

    setMensagem('')


    try {

      // Envia os identificadores do aluno e do curso.
      // Number transforma os valores dos selects em números.
      await api.cadastrarMatricula({
        aluno_id: Number(matricula.aluno_id),
        curso_id: Number(matricula.curso_id)
      })


      // Limpa os campos depois da matrícula.
      setMatricula(matriculaInicial)

      setMensagem('Matrícula realizada com sucesso!')
      setTipoMensagem('sucesso')

    } catch (error) {

      // Exibe o erro caso a matrícula não seja realizada.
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
        Cadastre alunos e realize matrículas nos cursos disponíveis.
      </p>


      {/* FORMULÁRIO DE CADASTRO DE ALUNOS */}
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

              // Atualiza somente o campo nome.
              onChange={(e) =>
                setAluno({ ...aluno, nome: e.target.value })
              }

              placeholder="Nome do aluno"
              className="w-full rounded border p-2"
            />

          </div>


          <div className="mb-4">

            <label className="mb-2 block font-medium">
              CPF
            </label>

            <input
              type="text"
              required
              value={aluno.cpf}

              // Atualiza somente o campo CPF.
              onChange={(e) =>
                setAluno({ ...aluno, cpf: e.target.value })
              }

              placeholder="000.000.000-00"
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

              // Atualiza somente o campo e-mail.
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


      {/* FORMULÁRIO DE REALIZAÇÃO DE MATRÍCULAS */}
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

              // Atualiza o ID do aluno selecionado.
              onChange={(e) =>
                setMatricula({
                  ...matricula,
                  aluno_id: e.target.value
                })
              }

              className="w-full rounded border p-2"
            >

              <option value="">
                Selecione um aluno
              </option>


              {/* map cria uma opção para cada aluno recebido da API. */}
              {alunos.map((item) => (

                <option key={item.id} value={item.id}>
                  {item.nome} - {item.cpf}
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

              // Atualiza o ID do curso selecionado.
              onChange={(e) =>
                setMatricula({
                  ...matricula,
                  curso_id: e.target.value
                })
              }

              className="w-full rounded border p-2"
            >

              <option value="">
                Selecione um curso
              </option>


              {/* map cria uma opção para cada curso recebido da API. */}
              {cursos.map((item) => (

                <option key={item.id} value={item.id}>
                  {item.nome}
                </option>

              ))}

            </select>

          </div>


          <button
            type="submit"
            className="rounded bg-blue-700 px-5 py-2 text-white hover:bg-blue-800"
          >
            Realizar matrícula
          </button>

        </form>

      </div>


      {/* Mostra mensagens de sucesso ou erro. */}
      {mensagem && (
        <Mensagem tipo={tipoMensagem}>
          {mensagem}
        </Mensagem>
      )}

    </div>
  )
}

export default Matriculas
