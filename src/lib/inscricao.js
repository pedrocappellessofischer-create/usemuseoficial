export const PERFIS = ['pilota', 'garupa', 'os dois']

const texto = (v) => (typeof v === 'string' ? v.trim() : '')

export function normalizar(dados = {}) {
  return {
    ...dados,
    nome: texto(dados.nome),
    email: texto(dados.email).toLowerCase(),
    whatsapp: String(dados.whatsapp ?? '').replace(/\D/g, ''),
    cidade: texto(dados.cidade),
    perfil: texto(dados.perfil),
    consentimento: dados.consentimento === true,
    site: texto(dados.site),
  }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validar(dados = {}) {
  const erros = {}
  if (!texto(dados.nome)) erros.nome = 'Conta pra gente seu nome.'
  if (!EMAIL.test(texto(dados.email))) erros.email = 'Confira o e-mail.'
  const zap = String(dados.whatsapp ?? '').replace(/\D/g, '')
  if (zap && (zap.length < 10 || zap.length > 13)) erros.whatsapp = 'Use DDD + número, ou deixe em branco.'
  if (!texto(dados.cidade)) erros.cidade = 'De qual cidade você é?'
  if (!PERFIS.includes(dados.perfil)) erros.perfil = 'Escolha uma opção.'
  if (dados.consentimento !== true) erros.consentimento = 'Precisamos do seu ok para guardar o contato.'
  return { ok: Object.keys(erros).length === 0, erros }
}

export async function enviar(dados, { endpoint, fetchImpl = globalThis.fetch } = {}) {
  const d = normalizar(dados)
  // Campo armadilha: humanos não veem, robôs preenchem. Finge sucesso sem gravar.
  if (d.site) return { ok: true }
  if (!endpoint) throw new Error('Endpoint da lista não configurado.')

  const corpo = {
    nome: d.nome,
    email: d.email,
    whatsapp: d.whatsapp,
    cidade: d.cidade,
    perfil: d.perfil,
    consentimento: d.consentimento,
    origem: typeof location !== 'undefined' ? location.href : '',
  }
  // text/plain evita o preflight de CORS que o Apps Script não responde.
  const resp = await fetchImpl(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(corpo),
  })
  if (!resp.ok) throw new Error(`Falha HTTP ${resp.status}`)
  const json = await resp.json()
  if (!json || json.ok !== true) throw new Error(json?.erro || 'Resposta inválida da lista.')
  return json.repetido ? { ok: true, repetido: true } : { ok: true }
}
