
///////////////////OS "--" SÃO PARA MOSTRAR QUE AINDA NÃO HÁ NENHUM CURSO OU MATRÍCULA CADASTRADO TEM QUE PREENCHER PELO MySQL

import { useState } from 'react'
import Cursos from './pages/cursos'
import Matriculas from './pages/matriculas'
import Tabela from './pages/tabela'

function App() {
  const [pagina, setPagina] = useState('inicio')

  return (
    <div className="min-h-screen bg-gray-100">

      <h1 className="bg-white p-6 text-4xl font-bold text-black-900 shadow">
        Sistema de Cursos e Matrículas
      </h1>

      <div className="flex flex-col md:flex-row">

        <aside className="w-full bg-linear-to-r from-purple-500 to-blue-300 p-6 text-white md:min-h-screen md:w-64">

          <h2 className="mb-6 font-bold">
            MENU PRINCIPAL
          </h2>

          <button
            onClick={() => setPagina('inicio')}
            className="mb-4 block w-full rounded p-2 text-left hover:bg-blue-500"
          >
            ⌂ Início
          </button>

          <button
            onClick={() => setPagina('cursos')}
            className="mb-4 block w-full rounded p-2 text-left hover:bg-blue-500"
          >
            ▤ Cursos
          </button>

          <button
            onClick={() => setPagina('matriculas')}
            className="mb-4 block w-full rounded p-2 text-left hover:bg-blue-500"
          >
            ♙ Matrículas
          </button>

          <button
            onClick={() => setPagina('tabela')}
            className="block w-full rounded p-2 text-left hover:bg-blue-500"
          >
            ♙ Tabela de Registros
          </button>

        </aside>

        <main className="flex-1 p-6">

          {pagina === 'inicio' && (
            <>
              <h2 className="text-3xl font-bold">Visão geral</h2>

              <p className="mt-2 text-gray-600">
                Bem-vindo ao sistema de gerenciamento
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">

                <div className="rounded-lg bg-white p-6 shadow">
                  <h3 className="text-4xl font-bold">--</h3>
                  <p>Cursos cadastrados</p>
                </div>

                <div className="rounded-lg bg-white p-6 shadow">
                  <h3 className="text-4xl font-bold">--</h3>
                  <p>Matrículas realizadas</p>
                </div>

              </div>

              <section className="mt-6 rounded-lg bg-white p-6 shadow">
                <h3 className="mb-4 text-2xl font-bold">Acesso rápido</h3>

                <button
                  onClick={() => setPagina('cursos')}
                  className="mb-3 block text-blue-700 hover:underline"
              >

                  Gerenciamento de cursos
                </button>

                <button
                  onClick={() => setPagina('matriculas')}
                  className="mb-3 block text-blue-700 hover:underline"
                >
                  Cadastro de matrículas
                </button>

                <p>Consulta de registros</p>
              </section>
            </>
          )}

{pagina === 'cursos' && <Cursos />}

{pagina === 'matriculas' && <Matriculas />}

{pagina === 'tabela' && <Tabela/>}

        </main>

      </div>
    </div>
  )
}

export default App
