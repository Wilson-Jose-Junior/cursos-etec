
import { useState } from 'react'

function Cursos() {

  // Guardam os valores digitados nos campos
  const [nome, setNome] = useState('')
  const [descricao, setDescricao] = useState('')
  const [cargaHoraria, setCargaHoraria] = useState('')
  const [vagas, setVagas] = useState('')

  // Guarda uma mensagem para mostrar na tela
  const [mensagem, setMensagem] = useState('')

  // Executada quando o usuário envia o formulário
  function cadastrarCurso(event) {
    event.preventDefault()

    // Verifica se todos os campos foram preenchidos
    if (!nome || !descricao || !cargaHoraria || !vagas) {
      setMensagem('Preencha todos os campos!')
      return
    }

    // Por enquanto, apenas mostra os dados no console
    console.log({
      nome,
      descricao,
      cargaHoraria,
      vagas
    })

    setMensagem('Dados preenchidos')
    //Ainda falta conectar ao banco de dados
  }

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold text-blue-900">
        Gerenciamento de Cursos
      </h1>

      <p className="mt-2 text-gray-600">
        Cadastre e consulte os cursos disponíveis.
      </p>

      <div className="mt-6 rounded-lg bg-white p-6 shadow">

        <h2 className="mb-5 text-xl font-semibold">
          Cadastrar novo curso
        </h2>

        <form onSubmit={cadastrarCurso}>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              Nome do curso
            </label>

            <input
              type="text"
              placeholder="Ex: Desenvolvimento Web"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-2 block font-medium">
              Descrição
            </label>

            <textarea
              placeholder="Descreva o curso..."
              value={descricao}
              onChange={(event) => setDescricao(event.target.value)}
              className="w-full rounded border p-2"
              rows="3"
            />
          </div>

          <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium">
                Carga horária (horas)
              </label>

              <input
                type="number"
                placeholder="Ex: 120"
                value={cargaHoraria}
                onChange={(event) => setCargaHoraria(event.target.value)}
                className="w-full rounded border p-2"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Quantidade de vagas
              </label>

              <input
                type="number"
                placeholder="Ex: 30"
                value={vagas}
                onChange={(event) => setVagas(event.target.value)}
                className="w-full rounded border p-2"
              />
            </div>

          </div>

          <button
            type="submit"
            className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            Cadastrar curso
          </button>

          {mensagem && (
            <p className="mt-4 text-blue-700">
              {mensagem}
            </p>
          )}

        </form>

      </div>

    </div>
  )
}

export default Cursos
