// Fotos provisórias (Wikimedia Commons): trocar por fotos próprias. À esquerda, uma motociclista
// de roupa comum; à direita, o protetor de uma roupa de moto raspado depois de uma queda.
export default function Escolha() {
  return (
    <section className="section" id="escolha" style={{ '--hm': 2 }} aria-labelledby="escolha-titulo">
      <div className="wrap">
        <div className="section-head">
          <h2 id="escolha-titulo">A calça de moto de hoje veste o corpo dele</h2>
          <p>
            A calça de proteção vem da modelagem masculina, no menor tamanho. A calça que veste bem não segura
            um tombo no asfalto. A Muse está fazendo uma calça que faz as duas coisas.
          </p>
        </div>
        <div className="grid par">
          <div className="frame frame--photo span-6">
            <img
              className="frame__img"
              src="/fotos/vestido-1200.webp"
              srcSet="/fotos/vestido-720.webp 720w, /fotos/vestido-1200.webp 1200w"
              sizes="(max-width: 639px) 100vw, 50vw"
              width="1200"
              height="1500"
              alt="Mulher de capacete, cardigã e vestido estampado sentada numa moto antiga"
              loading="lazy"
              decoding="async"
              data-source="stand-in"
              data-subject="motociclista"
            />
          </div>
          <div className="frame frame--photo span-6">
            <img
              className="frame__img"
              src="/fotos/protetor-1200.webp"
              srcSet="/fotos/protetor-720.webp 720w, /fotos/protetor-1200.webp 1200w"
              sizes="(max-width: 639px) 100vw, 50vw"
              width="1200"
              height="1500"
              alt="Protetor de couro e fibra de carbono raspado e queimado pelo atrito com o asfalto"
              loading="lazy"
              decoding="async"
              data-source="stand-in"
              data-subject="protetor"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
