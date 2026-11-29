import { describe, it, expect, vi } from 'vitest'
import { normalizar, validar, enviar } from './inscricao'

const valida = {
  nome: 'Ana Souza',
  email: 'ana@x.com',
  whatsapp: '',
  cidade: 'Curitiba',
  perfil: 'garupa',
  consentimento: true,
  site: '',
}

describe('normalizar', () => {
  it('apara e põe o e-mail em minúsculas', () => {
    expect(normalizar({ ...valida, email: ' Ana@X.com ' }).email).toBe('ana@x.com')
  })
  it('guarda só os dígitos do WhatsApp', () => {
    expect(normalizar({ ...valida, whatsapp: '(11) 9 9999-9999' }).whatsapp).toBe('11999999999')
  })
  it('apara nome e cidade', () => {
    const n = normalizar({ ...valida, nome: '  Ana ', cidade: ' Curitiba ' })
    expect(n.nome).toBe('Ana')
    expect(n.cidade).toBe('Curitiba')
  })
})

describe('validar', () => {
  it('aponta todos os obrigatórios quando vazio', () => {
    const r = validar({})
    expect(r.ok).toBe(false)
    expect(Object.keys(r.erros).sort()).toEqual(
      ['cidade', 'consentimento', 'email', 'nome', 'perfil'].sort(),
    )
  })
  it('aceita e-mail com espaços e maiúsculas depois de normalizar', () => {
    expect(validar(normalizar({ ...valida, email: ' Ana@X.com ' })).ok).toBe(true)
  })
  it('recusa e-mail inválido', () => {
    expect(validar({ ...valida, email: 'ana@' }).erros.email).toBeTruthy()
  })
  it('WhatsApp vazio passa', () => {
    expect(validar(valida).ok).toBe(true)
  })
  it('WhatsApp com 8 dígitos dá erro', () => {
    expect(validar(normalizar({ ...valida, whatsapp: '9999-9999' })).erros.whatsapp).toBeTruthy()
  })
  it('perfil precisa ser um dos três', () => {
    expect(validar({ ...valida, perfil: 'carona' }).erros.perfil).toBeTruthy()
    for (const p of ['pilota', 'garupa', 'os dois']) expect(validar({ ...valida, perfil: p }).ok).toBe(true)
  })
  it('consentimento precisa estar marcado', () => {
    expect(validar({ ...valida, consentimento: false }).erros.consentimento).toBeTruthy()
  })
})

describe('enviar', () => {
  const endpoint = 'https://script.google.com/macros/s/x/exec'

  it('robô (campo site preenchido) não chama a rede e finge sucesso', async () => {
    const fetchImpl = vi.fn()
    await expect(enviar({ ...valida, site: 'spam' }, { endpoint, fetchImpl })).resolves.toEqual({ ok: true })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('faz POST text/plain com JSON', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) })
    await enviar(valida, { endpoint, fetchImpl })
    const [url, init] = fetchImpl.mock.calls[0]
    expect(url).toBe(endpoint)
    expect(init.method).toBe('POST')
    expect(init.headers['Content-Type']).toBe('text/plain;charset=utf-8')
    const body = JSON.parse(init.body)
    expect(body.email).toBe('ana@x.com')
    expect(body.origem).toBeDefined()
  })

  it('repassa "repetido" da resposta', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true, repetido: true }) })
    await expect(enviar(valida, { endpoint, fetchImpl })).resolves.toEqual({ ok: true, repetido: true })
  })

  it('lança quando a rede falha', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))
    await expect(enviar(valida, { endpoint, fetchImpl })).rejects.toThrow()
  })

  it('lança quando o HTTP não é ok', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) })
    await expect(enviar(valida, { endpoint, fetchImpl })).rejects.toThrow()
  })

  it('lança quando o script responde ok:false', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: false, erro: 'x' }) })
    await expect(enviar(valida, { endpoint, fetchImpl })).rejects.toThrow()
  })

  it('lança quando não há endpoint configurado', async () => {
    await expect(enviar(valida, { endpoint: '', fetchImpl: vi.fn() })).rejects.toThrow()
  })
})
