import { useEffect, useRef, useState } from 'react'
import { enviar, normalizar, validar } from '../lib/inscricao'

const VAZIO = { nome: '', email: '', whatsapp: '', cidade: '', perfil: '', consentimento: false, site: '' }

const OPCOES = [
  { valor: 'pilota', rotulo: 'Pilota' },
  { valor: 'garupa', rotulo: 'Vai na garupa' },
  { valor: 'os dois', rotulo: 'Os dois' },
]

function Campo({ id, rotulo, opcional, erro, ...props }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {rotulo}
        {opcional && <span className="opcional"> (opcional)</span>}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={erro ? 'true' : undefined}
        aria-describedby={erro ? `${id}-erro` : undefined}
        {...props}
      />
      {erro && <p className="field__error" id={`${id}-erro`}>{erro}</p>}
    </div>
  )
}

export default function Formulario({ endpoint = import.meta.env.VITE_ENDPOINT, fetchImpl }) {
  const [dados, setDados] = useState(VAZIO)
  const [erros, setErros] = useState({})
  const [estado, setEstado] = useState('pronto') // pronto | enviando | feito | repetido | falhou
  const enviando = useRef(false)
  const [focar, setFocar] = useState(0)

  // Foca o primeiro campo com erro depois que as mensagens já estão na tela,
  // para o leitor de tela anunciar o erro junto com o campo.
  useEffect(() => {
    if (!focar) return
    const primeiro = ['nome', 'email', 'whatsapp', 'cidade', 'perfil', 'consentimento'].find((c) => erros[c])
    if (primeiro) document.getElementById(primeiro === 'perfil' ? 'perfil-pilota' : primeiro)?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focar])

  const muda = (campo) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setDados((d) => ({ ...d, [campo]: v }))
    if (erros[campo]) setErros((er) => ({ ...er, [campo]: undefined }))
  }

  async function aoEnviar(e) {
    e.preventDefault()
    if (enviando.current) return
    const n = normalizar(dados)
    const r = validar(n)
    if (!r.ok) {
      setErros(r.erros)
      setFocar((n) => n + 1)
      return
    }
    enviando.current = true
    setEstado('enviando')
    try {
      const resp = await enviar(n, { endpoint, ...(fetchImpl ? { fetchImpl } : {}) })
      setEstado(resp.repetido ? 'repetido' : 'feito')
    } catch {
      setEstado('falhou')
    } finally {
      enviando.current = false
    }
  }

  if (estado === 'feito' || estado === 'repetido') {
    return (
      <div className="formulario obrigada" role="status">
        <h3 className="t-card">{estado === 'feito' ? 'Pronto, você está na lista.' : 'Você já estava na lista.'}</h3>
        <p>
          Quando as datas da prova nos encontros de moto estiverem fechadas, você recebe antes de todo mundo.
          Até lá, só escrevemos se houver data nova.
        </p>
      </div>
    )
  }

  return (
    <form className="formulario" onSubmit={aoEnviar} noValidate>
      <Campo id="nome" rotulo="Nome" autoComplete="name" value={dados.nome} onChange={muda('nome')} erro={erros.nome} />
      <Campo
        id="email" rotulo="E-mail" type="email" inputMode="email" autoComplete="email"
        value={dados.email} onChange={muda('email')} erro={erros.email}
      />
      <div className="campos-dupla">
        <Campo
          id="whatsapp" rotulo="WhatsApp" opcional type="tel" inputMode="tel" autoComplete="tel"
          value={dados.whatsapp} onChange={muda('whatsapp')} erro={erros.whatsapp}
        />
        <Campo
          id="cidade" rotulo="Cidade" autoComplete="address-level2"
          value={dados.cidade} onChange={muda('cidade')} erro={erros.cidade}
        />
      </div>

      <fieldset className="field opcoes-campo" aria-describedby={erros.perfil ? 'perfil-erro' : undefined}>
        <legend>Na moto, você…</legend>
        <div className="opcoes">
          {OPCOES.map((o) => (
            <label key={o.valor} className="opcao" htmlFor={`perfil-${o.valor.replace(' ', '-')}`}>
              <input
                type="radio" name="perfil" id={`perfil-${o.valor.replace(' ', '-')}`} value={o.valor}
                checked={dados.perfil === o.valor} onChange={muda('perfil')}
                aria-invalid={erros.perfil ? 'true' : undefined}
              />
              <span>{o.rotulo}</span>
            </label>
          ))}
        </div>
        {erros.perfil && <p className="field__error" id="perfil-erro">{erros.perfil}</p>}
      </fieldset>

      {/* Campo armadilha contra robôs: escondido de pessoas e leitores de tela. */}
      <div className="armadilha" aria-hidden="true">
        <label htmlFor="site">Site</label>
        <input id="site" name="site" tabIndex={-1} autoComplete="off" value={dados.site} onChange={muda('site')} />
      </div>

      <div className="field consentimento">
        <label className="caixa" htmlFor="consentimento">
          <input
            type="checkbox" id="consentimento" checked={dados.consentimento} onChange={muda('consentimento')}
            aria-invalid={erros.consentimento ? 'true' : undefined}
            aria-describedby={erros.consentimento ? 'consentimento-erro' : undefined}
          />
          <span>
            Autorizo a Muse a guardar estes dados para me avisar sobre o lançamento. Posso pedir para sair quando quiser.
          </span>
        </label>
        {erros.consentimento && <p className="field__error" id="consentimento-erro">{erros.consentimento}</p>}
      </div>

      <div className="btn-row">
        <button className="btn btn--primary" type="submit" disabled={estado === 'enviando'}>
          {estado === 'enviando' ? 'Enviando…' : 'Entrar na lista de espera'}
        </button>
      </div>
      {estado === 'falhou' && (
        <p className="field__error erro-geral" role="alert">
          Não conseguimos registrar agora. Tente de novo em instantes.
        </p>
      )}
      <p className="t-small muted">Só escrevemos quando houver data nova de prova ou de lançamento.</p>
    </form>
  )
}
