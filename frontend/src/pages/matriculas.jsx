
import { useState } from 'react'

function Matriculas() {

  const [aluno, setAluno] = useState({
    nome: '',
    cpf: '',
    email: '',
    telefone: ''
  })

  const [matricula, setMatricula] = useState({
    aluno: '',
    curso: ''
  })

  function cadastrarAluno(event) {
    event.preventDefault()

    console.log('Dados do aluno:', aluno)

    alert('Dados do aluno preenchidos! Falta conectar à API.')

  }

  function cadastrarMatricula(event) {
    event.preventDefault()

    console.log('Dados da matrícula:', matricula)

    alert('Dados da matrícula preenchidos! Falta conectar à API.')

  }

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold text-blue-900">
        Alunos e Matrículas
      </h1>

      <p className="mt-2 text-gray-600">
        Cadastre alunos e realize matrículas nos cursos disponíveis.
      </p>

      {/* CADASTRO DE ALUNOS */}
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
              placeholder="Nome do aluno"
              value={aluno.nome}
              onChange={(e) => setAluno({...aluno, nome: e.target.value})}
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium">
                CPF
              </label>

              <input
                type="text"
                required
                placeholder="000.000.000-00"
                value={aluno.cpf}
                onChange={(e) => setAluno({...aluno, cpf: e.target.value})}
                className="w-full rounded border p-2"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Telefone
              </label>

              <input
                type="tel"
                placeholder="(00) 00000-0000"
                value={aluno.telefone}
                onChange={(e) => setAluno({...aluno, telefone: e.target.value})}
                className="w-full rounded border p-2"
              />
            </div>

          </div>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              E-mail
            </label>

            <input
              type="email"
              required
              placeholder="aluno@email.com"
              value={aluno.email}
              onChange={(e) => setAluno({...aluno, email: e.target.value})}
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

      {/* CADASTRO DE MATRÍCULAS */}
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
              value={matricula.aluno}
              onChange={(e) => setMatricula({...matricula, aluno: e.target.value})}
              className="w-full rounded border p-2"
            >
              <option value="">Selecione um aluno</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              Selecionar curso
            </label>

            <select
              required
              value={matricula.curso}
              onChange={(e) => setMatricula({...matricula, curso: e.target.value})}
              className="w-full rounded border p-2"
            >
              <option value="">Selecione um curso</option>
            </select>
          </div>

          <button
            type="submit"
            className="rounded bg-green-600 px-5 py-2 text-white hover:bg-green-700"
          >
            Realizar matrícula
          </button>

        </form>

      </div>

    </div>
  )
}

export default Matriculas
