
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

import Mensagem from './Mensagem'

describe('Componente Mensagem', () => {
  it('deve exibir mensagem de sucesso', () => {
    render(
      <Mensagem tipo="sucesso">
        Curso cadastrado com sucesso!
      </Mensagem>
    )

    expect(
      screen.getByText('Curso cadastrado com sucesso!')
    ).toBeInTheDocument()
  })

  it('deve exibir mensagem de erro', () => {
    render(
      <Mensagem tipo="erro">
        Erro ao cadastrar curso
      </Mensagem>
    )

    expect(
      screen.getByText('Erro ao cadastrar curso')
    ).toBeInTheDocument()
  })
})
