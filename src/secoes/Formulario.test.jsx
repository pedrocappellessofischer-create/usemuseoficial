import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Formulario from './Formulario'

const endpoint = 'https://script.google.com/macros/s/x/exec'

async function preencher(user) {
  await user.type(screen.getByLabelText(/^nome/i), 'Ana Souza')
  await user.type(screen.getByLabelText(/^e-mail/i), ' Ana@X.com ')
  await user.type(screen.getByLabelText(/^cidade/i), 'Curitiba')
  await user.click(screen.getByRole('radio', { name: /garupa/i }))
  await user.click(screen.getByRole('checkbox'))
}

describe('Formulario', () => {
  it('envio vazio mostra os erros e não chama a rede', async () => {
    const user = userEvent.setup()
    const fetchImpl = vi.fn()
    render(<Formulario endpoint={endpoint} fetchImpl={fetchImpl} />)
    await user.click(screen.getByRole('button', { name: /entrar na lista/i }))
    expect(screen.getByText('Conta pra gente seu nome.')).toBeInTheDocument()
    expect(screen.getByText('Confira o e-mail.')).toBeInTheDocument()
    expect(screen.getByText('Escolha uma opção.')).toBeInTheDocument()
    expect(screen.getByLabelText(/^nome/i)).toHaveAttribute('aria-invalid', 'true')
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('o foco vai para o primeiro campo com erro já ligado à mensagem', async () => {
    const user = userEvent.setup()
    render(<Formulario endpoint={endpoint} fetchImpl={vi.fn()} />)
    const nome = screen.getByLabelText(/^nome/i)
    let descritoAoFocar = null
    nome.addEventListener('focus', () => { descritoAoFocar = nome.getAttribute('aria-describedby') })
    await user.click(screen.getByRole('button', { name: /entrar na lista/i }))
    expect(nome).toHaveFocus()
    expect(descritoAoFocar).toBe('nome-erro')
  })

  it('envio válido desabilita o botão, manda um POST só e agradece', async () => {
    const user = userEvent.setup()
    let liberar
    const fetchImpl = vi.fn(
      () => new Promise((r) => { liberar = () => r({ ok: true, json: async () => ({ ok: true }) }) }),
    )
    render(<Formulario endpoint={endpoint} fetchImpl={fetchImpl} />)
    await preencher(user)
    const botao = screen.getByRole('button', { name: /entrar na lista/i })
    await user.click(botao)
    expect(botao).toBeDisabled()
    await user.click(botao)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
    liberar()
    expect(await screen.findByText('Pronto, você está na lista.')).toBeInTheDocument()
  })

  it('e-mail repetido também agradece', async () => {
    const user = userEvent.setup()
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true, repetido: true }) })
    render(<Formulario endpoint={endpoint} fetchImpl={fetchImpl} />)
    await preencher(user)
    await user.click(screen.getByRole('button', { name: /entrar na lista/i }))
    expect(await screen.findByText('Você já estava na lista.')).toBeInTheDocument()
  })

  it('falha de rede mostra o erro e mantém o que foi digitado', async () => {
    const user = userEvent.setup()
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))
    render(<Formulario endpoint={endpoint} fetchImpl={fetchImpl} />)
    await preencher(user)
    await user.click(screen.getByRole('button', { name: /entrar na lista/i }))
    expect(await screen.findByText(/Não conseguimos registrar agora/)).toBeInTheDocument()
    expect(screen.getByLabelText(/^nome/i)).toHaveValue('Ana Souza')
    expect(screen.getByRole('button', { name: /entrar na lista/i })).toBeEnabled()
  })
})
