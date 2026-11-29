// Faixa na cor da marca (mata). Cada data tem a sua foto:
// rio e encontro são fotos do Gustavo (da Muse); a estrada é provisória (Wikimedia Commons).
const ETAPAS = [
  {
    quando: 'Janeiro de 2027',
    titulo: 'Protótipo da calça na estrada',
    texto: 'Protótipos rodam em viagens reais com mulheres da comunidade.',
    foto: 'rio',
    larguras: [720, 960],
    altura: 1280,
    largura: 960,
    pos: '50% 62%',
    alt: 'Rio largo e barrento correndo entre pedras e mata fechada, num dia de céu azul',
    fonte: 'muse',
  },
  {
    quando: 'Março de 2027',
    titulo: 'Provador da calça nos encontros',
    texto: 'Estande com provador em encontros de moto. A lista sabe as datas antes.',
    foto: 'encontro',
    larguras: [720, 960],
    altura: 1280,
    largura: 960,
    pos: '50% 35%',
    alt: 'Moto de viagem com bagagem estacionada num encontro de moto, com uma motociclista ao fundo',
    fonte: 'muse',
  },
  {
    quando: 'Julho de 2027',
    titulo: 'Lote Fundadoras de 100 calças',
    texto: 'Calças numeradas, com prioridade para a lista.',
    foto: 'estrada',
    larguras: [800, 1440, 2400],
    tamanhos: '(max-width: 639px) 200vw, 840px',
    altura: 1028,
    largura: 2400,
    pos: '62% 50%',
    alt: 'Moto de viagem parada numa estrada de terra entre pasto, palmeiras e serra ao fundo, em Santa Catarina',
    fonte: 'stand-in',
  },
]

export default function Calendario() {
  return (
    <section className="section ground-brand" id="calendario" style={{ '--hm': 2 }} aria-labelledby="calendario-titulo">
      <div className="wrap">
        <div className="section-head">
          <h2 id="calendario-titulo">Do protótipo às 100 primeiras calças</h2>
          <p>Datas previstas. Se alguma mudar, a lista sabe primeiro.</p>
        </div>
        <ol className="grid etapas">
          {ETAPAS.map((e) => (
            <li className="span-4" key={e.titulo}>
              <div className="frame frame--photo etapa__foto">
                <img
                  className="frame__img"
                  src={`/fotos/${e.foto}-${e.larguras[e.larguras.length - 1]}.webp`}
                  srcSet={e.larguras.map((w) => `/fotos/${e.foto}-${w}.webp ${w}w`).join(', ')}
                  sizes={e.tamanhos || '(max-width: 639px) 100vw, 33vw'}
                  width={e.largura}
                  height={e.altura}
                  alt={e.alt}
                  style={{ objectPosition: e.pos }}
                  loading="lazy"
                  decoding="async"
                  data-source={e.fonte}
                  data-subject={e.foto}
                />
              </div>
              <p className="t-label">{e.quando}</p>
              <h3 className="t-card">{e.titulo}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
