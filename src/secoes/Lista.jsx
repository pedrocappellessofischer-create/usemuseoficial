import Formulario from './Formulario'

const OFERTA = [
  ['Lote Fundadoras', '100 calças numeradas'],
  ['Prova em casa', 'Dois tamanhos; você devolve um com frete pago'],
  ['Garantia', '1 ano, e remendo para sempre'],
]

export default function Lista() {
  return (
    <section className="section" id="lista" style={{ '--hm': 2 }} aria-labelledby="lista-titulo">
      <div className="wrap grid">
        <div className="span-5">
          <div className="section-head">
            <h2 id="lista-titulo">Lista de espera do Lote Fundadoras</h2>
            <p>
              Quem está na lista recebe as datas da prova nos encontros de moto antes de todo mundo e compra
              primeiro quando o lote abrir.
            </p>
          </div>
          <ul className="rows">
            {OFERTA.map(([nome, valor]) => (
              <li key={nome}>
                <span className="rows__name">{nome}</span>
                <span className="rows__value">{valor}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="span-6 start-7">
          <Formulario />
        </div>
      </div>
    </section>
  )
}
