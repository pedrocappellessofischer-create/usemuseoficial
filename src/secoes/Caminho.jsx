const ETAPAS = [
  {
    quando: 'Janeiro de 2027',
    titulo: 'Protótipo',
    texto: 'Primeiros moldes, provados por mulheres da comunidade em viagens de verdade.',
  },
  {
    quando: 'Março de 2027',
    titulo: 'Teste nos encontros',
    texto: 'Estande com provador em encontros de moto. Quem está na lista recebe as datas antes.',
  },
  {
    quando: 'Julho de 2027',
    titulo: 'Lançamento',
    texto: 'Abre o Lote Fundadoras: 100 calças numeradas, com prioridade para a lista.',
  },
]

export default function Caminho() {
  return (
    <section className="caminho" aria-labelledby="caminho-titulo">
      <div className="wrap">
        <p className="olho">O caminho</p>
        <h2 id="caminho-titulo">Do primeiro molde à primeira viagem.</h2>
        <ol className="etapas">
          {ETAPAS.map((e) => (
            <li className="etapa" key={e.titulo}>
              <p className="etapa-quando">{e.quando}</p>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
        <p className="caminho-nota">Datas previstas. Se mudarem, a lista fica sabendo primeiro.</p>
      </div>
    </section>
  )
}
