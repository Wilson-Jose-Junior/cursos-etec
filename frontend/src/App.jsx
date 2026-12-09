import { BrowserRouter, Routes, Route, NavLink, Outlet } from 'react-router-dom'
import { useEffect, useState } from 'react'

import { api } from './services/api'

import Cursos from './pages/cursos'
import Matriculas from './pages/matriculas'
import Tabela from './pages/tabela'

// Estrutura principal e menu do sistema
function Layout() {
  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-white p-6 text-3xl font-bold text-gray-900 shadow">
        Sistema de Cursos e Matrículas
      </header>

      <div className="flex flex-col md:flex-row">

        <aside className="w-full bg-linear-to-r from-purple-600 to-blue-500 p-6 text-white md:min-h-screen md:w-64">

          <h2 className="mb-6 font-bold">
            MENU PRINCIPAL
          </h2>

          {/* Links para navegar entre as páginas */}
          {[
            { to: '/', nome: '⌂ Início' },
            { to: '/cursos', nome: '▤ Cursos' },
            { to: '/matriculas', nome: '♙ Matrículas' },
            { to: '/tabela', nome: '▤ Tabela de Registros' }
          ].map((item) => (

            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                `mb-3 block rounded p-3 hover:bg-blue-600 ${
                  isActive ? 'bg-blue-700 font-bold' : ''
                }`
              }
            >
              {item.nome}
            </NavLink>

          ))}

        </aside>

        {/* Mostra a página escolhida no menu */}
        <main className="min-w-0 flex-1 p-6">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

// Página inicial com o resumo do sistema
function Inicio() {

  const [cursos, setCursos] = useState([])
  const [matriculas, setMatriculas] = useState([])
  const [erro, setErro] = useState('')

  // Busca as informações para os indicadores
  useEffect(() => {

    async function carregarResumo() {
      try {
        const [dadosCursos, dadosMatriculas] = await Promise.all([
          api.listarCursos(),
          api.listarMatriculas()
        ])

        setCursos(dadosCursos)
        setMatriculas(dadosMatriculas)

      } catch (error) {
        setErro(error.message)
      }
    }

    carregarResumo()

  }, [])

  return (
    <>

      <h2 className="text-3xl font-bold">
        Visão geral
      </h2>

      <p className="mt-2 text-gray-600">
        Bem-vindo ao sistema de gerenciamento
      </p>

      {erro && (
        <p className="mt-4 text-red-600">
          Não foi possível carregar os indicadores: {erro}
        </p>
      )}

      {/* Quantidade de cursos e matrículas */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-4xl font-bold">
            {cursos.length}
          </h3>

          <p>Cursos cadastrados</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-4xl font-bold">
            {matriculas.length}
          </h3>

          <p>Matrículas realizadas</p>
        </div>

      </div>

      {/* Atalhos para as outras páginas */}
      <section className="mt-6 rounded-lg bg-white p-6 shadow">

        <h3 className="mb-4 text-2xl font-bold">
          Acesso rápido
        </h3>

        <NavLink
          className="mb-3 block text-blue-700 hover:underline"
          to="/cursos"
        >
          Gerenciamento de cursos
        </NavLink>

        <NavLink
          className="mb-3 block text-blue-700 hover:underline"
          to="/matriculas"
        >
          Cadastro de matrículas
        </NavLink>

        <NavLink
          className="block text-blue-700 hover:underline"
          to="/tabela"
        >
          Consulta de registros
        </NavLink>

      </section>

    </>
  )
}

// Rotas do sistema
function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<Layout />}>

          <Route path="/" element={<Inicio />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/matriculas" element={<Matriculas />} />
          <Route path="/tabela" element={<Tabela />} />

        </Route>

      </Routes>

    </BrowserRouter>
  )
}

export default App