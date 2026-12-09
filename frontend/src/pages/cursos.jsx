
import { useEffect, useState } from 'react'
import { api } from '../services/api'
import Mensagem from '../components/Mensagem'

function Cursos() {

  // Objeto com os campos vazios do formulário.
  // Usamos esse objeto para limpar o formulário depois de cadastrar.
  const formularioInicial = {
    nome: '',
    descricao: '',
    cargaHoraria: '',
    vagas: ''
  }

  // useState guarda os dados digitados no formulário.
  const [curso, setCurso] = useState(formularioInicial)

  // Guarda a lista de cursos recebidos do Back-end.
  const [cursos, setCursos] = useState([])

  // Guarda o ID do curso que está sendo editado.
  // null significa que estamos cadastrando um curso novo.
  const [editando, setEditando] = useState(null)

  // Guarda o texto e o tipo da mensagem exibida na tela.
  const [mensagem, setMensagem] = useState('')
  const [tipoMensagem, setTipoMensagem] = useState('sucesso')

  // Controla se a página ainda está carregando os cursos.
  const [carregando, setCarregando] = useState(true)


  // Função responsável por buscar os cursos na API.
  async function carregarCursos() {
    try {
      // GET: solicita ao Back-end a lista de cursos.
      const dados = await api.listarCursos()

      // Atualiza o estado com os cursos recebidos.
      setCursos(dados)

    } catch (error) {
      // Se ocorrer um erro, mostra a mensagem na tela.
      setMensagem(error.message)
      setTipoMensagem('erro')

    } finally {
      // Executa mesmo se a requisição der certo ou errado.
      setCarregando(false)
    }
  }


  // useEffect executa essa busca quando a página é carregada.
  // O [] significa que será executado apenas na montagem do componente.
  useEffect(() => {
    carregarCursos()
  }, [])


  // Função que atualiza os campos conforme o usuário digita.
  function atualizarCampo(event) {

    // Pega o nome do campo e o valor digitado.
    const { name, value } = event.target

    // Copia os dados anteriores e altera somente o campo modificado.
    setCurso((anterior) => ({
      ...anterior,
      [name]: value
    }))
  }


  // Função executada quando o formulário é enviado.
  async function salvarCurso(event) {

    // Impede o comportamento padrão do formulário,
    // que seria recarregar a página.
    event.preventDefault()

    setMensagem('')


    // Validação básica dos campos.
    if (
      !curso.nome.trim() ||
      !curso.descricao.trim() ||
      !curso.cargaHoraria ||
      !curso.vagas
    ) {
      setMensagem('Preencha todos os campos.')
      setTipoMensagem('erro')
      return
    }

    // Verifica se carga horária e vagas são maiores que zero.
    if (
      Number(curso.cargaHoraria) <= 0 ||
      Number(curso.vagas) <= 0
    ) {
      setMensagem('Carga horária e vagas devem ser maiores que zero.')
      setTipoMensagem('erro')
      return
    }


    // Monta o objeto que será enviado para a API.
    // Number transforma os valores numéricos que vêm dos inputs.
    const dados = {
      nome: curso.nome.trim(),
      descricao: curso.descricao.trim(),
      cargaHoraria: Number(curso.cargaHoraria),
      vagas: Number(curso.vagas)
    }


    try {

      // Se editando tiver um ID, significa que estamos atualizando.
      if (editando !== null) {

        // PUT: envia as alterações para o Back-end.
        await api.editarCurso(editando, dados)

        setMensagem('Curso atualizado com sucesso!')

      } else {

        // POST: envia os dados para cadastrar um curso novo.
        await api.cadastrarCurso(dados)

        setMensagem('Curso cadastrado com sucesso!')
      }


      // Define a mensagem como sucesso.
      setTipoMensagem('sucesso')

      // Limpa os campos do formulário.
      setCurso(formularioInicial)

      // Sai do modo de edição.
      setEditando(null)

      // Atualiza a lista para mostrar os dados mais recentes.
      await carregarCursos()

    } catch (error) {

      // Mostra o erro caso o servidor não consiga realizar a operação.
      setMensagem(error.message)
      setTipoMensagem('erro')
    }
  }


  // Coloca os dados de um curso existente dentro do formulário.
  function prepararEdicao(item) {

    setCurso({
      nome: item.nome || '',
      descricao: item.descricao || '',

      // Aceita os dois nomes possíveis do campo.
      cargaHoraria: item.cargaHoraria ?? item.carga_horaria ?? '',

      vagas: item.vagas ?? ''
    })

    // Guarda o ID do curso que será editado.
    setEditando(item.id)

    setMensagem('')

    // Leva a tela para o início, onde está o formulário.
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }


  // Função responsável por excluir um curso.
  async function excluirCurso(id) {

    // Pergunta ao usuário se ele realmente deseja excluir.
    const confirmar = window.confirm(
      'Deseja realmente excluir este curso?'
    )

    // Se ele cancelar, a função termina.
    if (!confirmar) return


    try {

      // DELETE: solicita ao Back-end a exclusão do curso.
      await api.excluirCurso(id)

      setMensagem('Curso excluído com sucesso!')
      setTipoMensagem('sucesso')

      // Atualiza a lista depois da exclusão.
      await carregarCursos()

    } catch (error) {

      setMensagem(error.message)
      setTipoMensagem('erro')
    }
  }


  // Cancela a edição e limpa o formulário.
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
        Cadastre, consulte, edite e exclua cursos.
      </p>


      {/* FORMULÁRIO DE CADASTRO E EDIÇÃO */}
      <div className="mt-6 rounded-lg bg-white p-6 shadow">

        <h2 className="mb-5 text-xl font-semibold">

          {/* O título muda conforme a operação. */}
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
              Descrição
            </label>

            <textarea
              name="descricao"
              required
              value={curso.descricao}
              onChange={atualizarCampo}
              placeholder="Descreva o curso..."
              rows="3"
              className="w-full rounded border p-2"
            />

          </div>


          <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">

            <div>

              <label className="mb-2 block font-medium">
                Carga horária (horas)
              </label>

              <input
                name="cargaHoraria"
                type="number"
                min="1"
                required
                value={curso.cargaHoraria}
                onChange={atualizarCampo}
                className="w-full rounded border p-2"
              />

            </div>


            <div>

              <label className="mb-2 block font-medium">
                Quantidade de vagas
              </label>

              <input
                name="vagas"
                type="number"
                min="1"
                required
                value={curso.vagas}
                onChange={atualizarCampo}
                className="w-full rounded border p-2"
              />

            </div>

          </div>


          <button
            type="submit"
            className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >

            {/* Texto do botão também muda durante a edição. */}
            {editando !== null ? 'Salvar alterações' : 'Cadastrar curso'}

          </button>


          {/* Botão para desistir da edição. */}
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


        {/* Exibe mensagem de sucesso ou erro. */}
        {mensagem && (
          <Mensagem tipo={tipoMensagem}>
            {mensagem}
          </Mensagem>
        )}

      </div>


      {/* LISTAGEM DOS CURSOS */}
      <div className="mt-6 rounded-lg bg-white p-6 shadow">

        <h2 className="mb-5 text-xl font-semibold">
          Cursos cadastrados
        </h2>


        {/* Mostra uma mensagem enquanto os dados são buscados. */}
        {carregando ? (

          <p>Carregando cursos...</p>

        ) : cursos.length === 0 ? (

          // Se não existir nenhum curso, mostra esta mensagem.
          <p className="text-gray-500">
            Nenhum curso cadastrado.
          </p>

        ) : (

          // map percorre a lista e cria uma linha para cada curso.
          <div className="overflow-x-auto">

            <table className="w-full border-collapse text-left">

              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3">Nome</th>
                  <th className="border p-3">Carga horária</th>
                  <th className="border p-3">Vagas</th>
                  <th className="border p-3">Ações</th>
                </tr>
              </thead>


              <tbody>

                {cursos.map((item) => (

                  // key identifica cada linha de forma única no React.
                  <tr key={item.id}>

                    <td className="border p-3">
                      {item.nome}
                    </td>

                    <td className="border p-3">
                      {item.cargaHoraria ?? item.carga_horaria} horas
                    </td>

                    <td className="border p-3">
                      {item.vagas}
                    </td>

                    <td className="border p-3">

                      <div className="flex flex-wrap gap-2">

                        {/* Abre o formulário preenchido para edição. */}
                        <button
                          onClick={() => prepararEdicao(item)}
                          className="rounded bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
                        >
                          Editar
                        </button>


                        {/* Solicita a exclusão do curso. */}
                        <button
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
