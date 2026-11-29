export default function Abertura() {
  return (
    <section className="abertura" id="inicio" aria-labelledby="titulo">
      <div className="abertura-curvas" aria-hidden="true" />
      <div className="wrap abertura-grade">
        <div className="abertura-texto entra">
          <p className="olho">Da garupa ao mundo.</p>
          <h1 id="titulo">
            A calça de mototurismo <em>feita para mulheres.</em>
          </h1>
          <p className="abertura-sub">
            Pensada para a garupa e para quem pilota, com proteção que vai ser ensaiada pela norma europeia EN 17092
            e um caimento que entra no restaurante com você.
          </p>
          <div className="abertura-acoes">
            <a href="#lista" className="botao botao-ipe">Entrar na lista de espera</a>
            <a href="#projeto" className="link-seta">Conhecer o projeto</a>
          </div>
          <p className="abertura-fato">
            <span className="ponto" aria-hidden="true" />
            Lançamento previsto para julho de 2027. Quem está na lista tem prioridade no Lote Fundadoras.
          </p>
        </div>
        <div className="abertura-visual entra entra-2" aria-hidden="true">
          <img src="/marca/objeto-01-morro-areia.svg" alt="" className="relevo relevo-grande" />
          <img src="/marca/objeto-02-serra-areia.svg" alt="" className="relevo relevo-pequeno" />
        </div>
      </div>
    </section>
  )
}
