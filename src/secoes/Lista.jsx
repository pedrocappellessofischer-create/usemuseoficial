import Formulario from './Formulario'

export default function Lista() {
  return (
    <section className="lista" id="lista" aria-labelledby="lista-titulo">
      <div className="lista-curvas" aria-hidden="true" />
      <div className="wrap lista-grade">
        <div className="lista-texto">
          <p className="olho">Lista de espera</p>
          <h2 id="lista-titulo">Entre na lista e saia na frente.</h2>
          <ul className="vantagens">
            <li>As datas do teste nos encontros de moto, antes de todo mundo.</li>
            <li>Prioridade no Lote Fundadoras: 100 calças numeradas.</li>
            <li>Só escrevemos quando houver novidade de verdade.</li>
          </ul>
        </div>
        <Formulario />
      </div>
    </section>
  )
}
