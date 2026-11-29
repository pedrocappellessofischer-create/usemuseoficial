export default function Topo() {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#lista">Pular para a lista de espera</a>
        <a className="nav__logo" href="#top" aria-label="Muse, voltar ao início">
          <img src="/marca/logo-horizontal.png" alt="Muse" width="1491" height="407" className="nav__marca" />
        </a>
        <nav className="nav__links" aria-label="Seções">
          <div className="nav__item"><a className="nav__link" href="#escolha">Proteção</a></div>
          <div className="nav__item"><a className="nav__link" href="#calca">A calça</a></div>
          <div className="nav__item"><a className="nav__link" href="#calendario">Calendário</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="#lista">Entrar na lista de espera</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  )
}
