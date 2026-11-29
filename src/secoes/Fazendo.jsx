const CARTOES = [
  {
    relevo: 'objeto-03-dois-picos',
    titulo: 'Modelagem feita no corpo dela',
    texto:
      'Os moldes vão ser provados sentada, na garupa e pilotando. Os protótipos vão rodar em viagens reais com mulheres da comunidade antes de virar lote.',
  },
  {
    relevo: 'objeto-04-encosta',
    titulo: 'Proteção com número',
    texto:
      'A calça vai ser ensaiada pela norma europeia EN 17092, e a classe vai estar na etiqueta. Os protetores de joelho e quadril vão ser removíveis, de nível 2 pela EN 1621-1.',
  },
  {
    relevo: 'objeto-05-chapada',
    titulo: 'Desce da moto e segue o dia',
    texto:
      'Corte e tecido pensados para entrar no hotel ou no restaurante sem cara de roupa de moto. Ventilação para o calor e forro térmico removível para a serra.',
  },
]

export default function Fazendo() {
  return (
    <section className="fazendo" aria-labelledby="fazendo-titulo">
      <div className="wrap">
        <p className="olho olho-terra">O que estamos fazendo</p>
        <h2 id="fazendo-titulo">Uma calça só, feita com calma e com prova.</h2>
        <ul className="cartoes">
          {CARTOES.map((c) => (
            <li className="cartao" key={c.titulo}>
              <img src={`/marca/${c.relevo}.svg`} alt="" aria-hidden="true" className="cartao-relevo" />
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
