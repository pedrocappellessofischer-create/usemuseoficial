// Foto provisória (Serra do Rio do Rastro, SC, Wikimedia Commons). Trocar pela foto própria da Muse:
// uma mulher na garupa ou pilotando na serra, com espaço calmo à esquerda para o texto.
export default function Abertura() {
  return (
    <section className="hero hero--photo" data-enter data-calm="left" aria-labelledby="titulo">
      <img
        className="hero__bg"
          src="/fotos/serra-1600.webp"
          srcSet="/fotos/serra-960.webp 960w, /fotos/serra-1600.webp 1600w, /fotos/serra-1920.webp 1920w"
          sizes="(max-width: 639px) 188vw, 100vw"
          width="1920"
          height="1200"
          alt="Estrada em curvas descendo a Serra do Rio do Rastro, entre encostas de mata"
          style={{ '--ly-pos': '70% 55%', '--ly-pos-phone': '78% 50%' }}
          fetchPriority="high"
          decoding="async"
          data-phone-fill=""
          data-source="stand-in"
          data-subject="serra"
        />
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__text">
            <h1 id="titulo">Roupas de mototurismo feminino</h1>
            <p className="hero__lead">
              A primeira peça é uma calça provada na garupa e pilotando, ensaiada pela norma EN 17092.
              Primeiro lote em julho de 2027.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#lista">Entrar na lista de espera</a>
              <a className="btn btn--secondary" href="#calca">Ver a ficha da calça</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
