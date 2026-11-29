import { EMAIL_CONTATO, INSTAGRAM } from '../config'

export default function Rodape() {
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contato" aria-labelledby="fecho-titulo">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="fecho-titulo">Da garupa ao mundo</h2>
              <p className="t-lead">Roupas de mototurismo feminino. A primeira peça, a calça, tem lote previsto para julho de 2027.</p>
            </div>
            <a className="btn btn--primary" href="#lista">Entrar na lista de espera</a>
          </div>
          <p className="close__word" aria-hidden="true">muse</p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 footer__col">
              <h3>Seus dados</h3>
              <p>
                Usamos nome, e-mail, WhatsApp, cidade e perfil só para avisar sobre a Muse: datas de prova e de
                lançamento. Não vendemos nem repassamos a ninguém. Para sair da lista, responda qualquer mensagem nossa
                {EMAIL_CONTATO ? (
                  <>
                    {' '}ou escreva para <a href={`mailto:${EMAIL_CONTATO}`}>{EMAIL_CONTATO}</a>
                  </>
                ) : null}
                .
              </p>
            </div>
            <div className="span-6 start-7 footer__col">
              <h3>Na página</h3>
              <ul>
                <li><a href="#escolha">Proteção</a></li>
                <li><a href="#calca">A calça</a></li>
                <li><a href="#calendario">Calendário</a></li>
                {INSTAGRAM && <li><a href={INSTAGRAM} rel="noopener" target="_blank">Instagram</a></li>}
                {EMAIL_CONTATO && <li><a href={`mailto:${EMAIL_CONTATO}`}>E-mail</a></li>}
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>© 2026 Muse</span>
            <a className="credits" href="/creditos.html">Créditos das fotos</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
