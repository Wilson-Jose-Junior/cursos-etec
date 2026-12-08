
import { useEffect, useState } from 'react'

function Tabela() {
  const [cursos, setCursos] = useState([])
  const [matriculas, setMatriculas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  // Busca os cursos e as matrículas na API
  useEffect(() => {
    async function buscarDados() {
      try {
        const respostaCursos = await fetch('http://localhost:3000/cursos')
        const respostaMatriculas = await fetch('http://localhost:3000/matriculas')

        if (!respostaCursos.ok || !respostaMatriculas.ok) {
          throw new Error('Não foi possível carregar os registros.')
        }

        const dadosCursos = await respostaCursos.json()
        const dadosMatriculas = await respostaMatriculas.json()

        setCursos(dadosCursos)
        setMatriculas(dadosMatriculas)
      } catch (error) {
        setErro('Não foi possível conectar à API! Verifique se o servidor está ligado.')
      } finally {
        setCarregando(false)
      }
    }

    buscarDados()
  }, [])

  if (carregando) {
    return <p className="p-6">Carregando registros...</p>
  }

  if (erro) {
    return <p className="p-6 text-red-600">{erro}</p>
  }

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold text-black">
        Tabela de Registros
      </h1>

      <p className="mt-2 text-gray-600">
        Consulte os cursos cadastrados e os alunos matriculados.
      </p>

      {cursos.length === 0 ? (
        <div className="mt-6 rounded-lg bg-white p-6 shadow">
          <p className="text-gray-600">
            Nenhum curso cadastrado no momento.
          </p>
        </div>
      ) : (
        cursos.map((curso) => {

          // Encontra as matrículas pertencentes a este curso
          const alunosDoCurso = matriculas.filter(
            (matricula) => matricula.curso_id === curso.id
          )

          return (
            <div
              key={curso.id}
              className="mt-6 overflow-hidden rounded-lg bg-white shadow"
            >

              <div className="bg-blue-700 p-4 text-white">
                <h2 className="text-xl font-bold">
                  {curso.nome}
                </h2>

                <p className="mt-1 text-sm">
                  {curso.descricao}
                </p>

                <p className="mt-2 text-sm">
                  Alunos matriculados: {alunosDoCurso.length}
                </p>
              </div>

              <div className="overflow-x-auto p-4">

                <table className="w-full border-collapse text-left">

                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-3">Nome do aluno</th>
                      <th className="border p-3">CPF</th>
                      <th className="border p-3">E-mail</th>
                    </tr>
                  </thead>

                  <tbody>

                    {alunosDoCurso.length === 0 ? (
                      <tr>
                        <td
                          colSpan="3"
                          className="border p-4 text-center text-gray-500"
                        >
                          Nenhum aluno matriculado neste curso.
                        </td>
                      </tr>
                    ) : (
                      alunosDoCurso.map((matricula) => (
                        <tr key={matricula.id}>
                          <td className="border p-3">
                            {matricula.aluno.nome}
                          </td>

                          <td className="border p-3">
                            {matricula.aluno.cpf}
                          </td>

                          <td className="border p-3">
                            {matricula.aluno.email}
                          </td>
                        </tr>
                      ))
                    )}

                  </tbody>

                </table>

              </div>
            </div>
          )
        })
      )}

    </div>
  )
}

export default Tabela
