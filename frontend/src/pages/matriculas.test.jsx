
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Matriculas from './matriculas'
import { api } from '../services/api'

vi.mock('../services/api', () => ({
  api: {
    listarAlunos: vi.fn(),
    listarCursos: vi.fn(),
    cadastrarAluno: vi.fn(),
    cadastrarMatricula: vi.fn()
  }
}))

describe('Página de Matrículas', () => {

  beforeEach(() => {
    vi.clearAllMocks()

    api.listarAlunos.mockResolvedValue([
      { id: 1, nome: 'João Silva', matricula: '12345' }
    ])

    api.listarCursos.mockResolvedValue([
      { id: 2, nome: 'Desenvolvimento Web', turno: 'Noite' }
    ])
  })

  it('deve carregar os alunos e cursos disponíveis', async () => {
    render(<Matriculas />)

    expect(
      await screen.findByRole('option', {
        name: 'João Silva - 12345'
      })
    ).toBeTruthy()

    expect(
      screen.getByRole('option', {
        name: 'Desenvolvimento Web - Noite'
      })
    ).toBeTruthy()
  })

  it('deve cadastrar um novo aluno', async () => {
    api.cadastrarAluno.mockResolvedValue({})

    render(<Matriculas />)

    fireEvent.change(
      screen.getByPlaceholderText('Nome do aluno'),
      { target: { value: 'Maria Souza' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('Número de matrícula'),
      { target: { value: '98765' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('aluno@email.com'),
      { target: { value: 'maria@email.com' } }
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Cadastrar aluno' })
    )

    await waitFor(() => {
      expect(api.cadastrarAluno).toHaveBeenCalledWith({
        nome: 'Maria Souza',
        email: 'maria@email.com',
        matricula: '98765'
      })
    })

    expect(
      await screen.findByText('Aluno cadastrado com sucesso')
    ).toBeTruthy()
  })

  it('deve registrar um aluno em um curso', async () => {
    api.cadastrarMatricula.mockResolvedValue({})

    render(<Matriculas />)

    const seletores = await screen.findAllByRole('combobox')

    fireEvent.change(seletores[0], {
      target: { value: '1' }
    })

    fireEvent.change(seletores[1], {
      target: { value: '2' }
    })

    fireEvent.click(
      screen.getByRole('button', { name: 'Realizar matrícula' })
    )

    await waitFor(() => {
      expect(api.cadastrarMatricula).toHaveBeenCalledWith({
        aluno_id: 1,
        curso_id: 2
      })
    })

    expect(
      await screen.findByText('Matrícula realizada com sucesso')
    ).toBeTruthy()
  })

})

