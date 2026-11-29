import { EMAIL_CONTATO, INSTAGRAM } from '../config'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap rodape-grade">
        <div>
          <img src="/marca/logo-horizontal-negativo.png" alt="Muse" className="rodape-logo" width="1491" height="407" />
          <p className="rodape-lema">Da garupa ao mundo.</p>
        </div>
        <div className="rodape-privacidade">
          <h2>Seus dados</h2>
          <p>
            Usamos nome, e-mail, WhatsApp, cidade e perfil só para avisar sobre a Muse: datas de teste e lançamento.
            Não vendemos nem repassamos a ninguém. Para sair da lista, responda qualquer mensagem nossa
            {EMAIL_CONTATO ? (
              <>
                {' '}ou escreva para <a href={`mailto:${EMAIL_CONTATO}`}>{EMAIL_CONTATO}</a>
              </>
            ) : null}
            .
          </p>
        </div>
        {(INSTAGRAM || EMAIL_CONTATO) && (
          <ul className="rodape-links">
            {INSTAGRAM && <li><a href={INSTAGRAM} rel="noopener" target="_blank">Instagram</a></li>}
            {EMAIL_CONTATO && <li><a href={`mailto:${EMAIL_CONTATO}`}>Contato</a></li>}
          </ul>
        )}
      </div>
      <div className="wrap rodape-base">
        <p>© 2026 Muse. Marca brasileira de mototurismo feminino.</p>
      </div>
    </footer>
  )
}
