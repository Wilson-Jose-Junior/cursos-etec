
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Cursos from './cursos'
import { api } from '../services/api'

vi.mock('../services/api', () => ({
  api: {
    listarCursos: vi.fn(),
    cadastrarCurso: vi.fn(),
    editarCurso: vi.fn(),
    excluirCurso: vi.fn()
  }
}))

describe('Página de Cursos', () => {

  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('deve listar os cursos cadastrados', async () => {
    api.listarCursos.mockResolvedValue([
      { id: 1, nome: 'Desenvolvimento Web', turno: 'Noite' }
    ])

    render(<Cursos />)

    expect(
      await screen.findByText('Desenvolvimento Web')
    ).toBeTruthy()

    expect(api.listarCursos).toHaveBeenCalled()
  })

  it('deve cadastrar um novo curso', async () => {
    api.listarCursos
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        { id: 1, nome: 'Desenvolvimento Web', turno: 'Noite' }
      ])

    api.cadastrarCurso.mockResolvedValue({})

    render(<Cursos />)

    fireEvent.change(
      screen.getByPlaceholderText('Ex: Desenvolvimento Web'),
      { target: { value: 'Desenvolvimento Web' } }
    )

    fireEvent.change(
      screen.getByRole('combobox'),
      { target: { value: 'Noite' } }
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Cadastrar curso' })
    )

    await waitFor(() => {
      expect(api.cadastrarCurso).toHaveBeenCalledWith({
        nome: 'Desenvolvimento Web',
        turno: 'Noite'
      })
    })

    expect(
      await screen.findByText('Curso cadastrado com sucesso')
    ).toBeTruthy()
  })

  it('deve editar um curso existente', async () => {
    api.listarCursos
      .mockResolvedValueOnce([
        { id: 1, nome: 'Informática', turno: 'Manhã' }
      ])
      .mockResolvedValueOnce([
        { id: 1, nome: 'Desenvolvimento Web', turno: 'Noite' }
      ])

    api.editarCurso.mockResolvedValue({})

    render(<Cursos />)

    await screen.findByText('Informática')

    fireEvent.click(
      screen.getByRole('button', { name: 'Editar' })
    )

    fireEvent.change(
      screen.getByPlaceholderText('Ex: Desenvolvimento Web'),
      { target: { value: 'Desenvolvimento Web' } }
    )

    fireEvent.change(
      screen.getByRole('combobox'),
      { target: { value: 'Noite' } }
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Salvar alterações' })
    )

    await waitFor(() => {
      expect(api.editarCurso).toHaveBeenCalledWith(1, {
        nome: 'Desenvolvimento Web',
        turno: 'Noite'
      })
    })
  })

  it('deve excluir um curso após confirmação', async () => {
    api.listarCursos.mockResolvedValue([
      { id: 1, nome: 'Informática', turno: 'Manhã' }
    ])

    api.excluirCurso.mockResolvedValue({})

    vi.spyOn(window, 'confirm').mockReturnValue(true)

    render(<Cursos />)

    await screen.findByText('Informática')

    fireEvent.click(
      screen.getByRole('button', { name: 'Excluir' })
    )

    await waitFor(() => {
      expect(api.excluirCurso).toHaveBeenCalledWith(1)
    })
  })

})
