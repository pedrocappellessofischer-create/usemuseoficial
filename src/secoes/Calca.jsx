const FICHA = [
  ['Norma da calça', 'EN 17092, com a classe do ensaio na etiqueta'],
  ['Protetores', 'Joelho e quadril, EN 1621-1 nível 2, removíveis'],
  ['Modelagem', 'Provada sentada, na garupa e pilotando'],
  ['Calor', 'Painéis de ventilação'],
  ['Serra', 'Forro térmico removível'],
  ['Estampa', 'Só por dentro: no forro e nos bolsos internos'],
]

// Foto provisória (moldes de papel numa oficina, Wikimedia Commons): trocar pela foto dos moldes da Muse.
export default function Calca() {
  return (
    <section className="section" id="calca" style={{ '--hm': 2 }} aria-labelledby="calca-titulo">
      <div className="wrap grid">
        <div className="span-5">
          <div className="section-head">
            <h2 id="calca-titulo">Ficha técnica da calça</h2>
            <p>A ficha vai estar aberta na etiqueta e neste site, para você ou quem cuida do seu equipamento conferir.</p>
          </div>
          <ul className="rows rows--spec">
            {FICHA.map(([nome, valor]) => (
              <li key={nome}>
                <span className="rows__name">{nome}</span>
                <span className="rows__value">{valor}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="frame frame--photo frame--split span-6 start-7">
          <img
            className="frame__img"
            src="/fotos/moldes-1400.webp"
            srcSet="/fotos/moldes-800.webp 800w, /fotos/moldes-1400.webp 1400w"
            sizes="(max-width: 639px) 160vw, (max-width: 1023px) 100vw, 50vw"
            width="1400"
            height="1120"
            alt="Moldes de papel pardo de uma peça de roupa pendurados numa parede de madeira, com réguas curvas e tesoura"
            loading="lazy"
            decoding="async"
            data-source="stand-in"
            data-subject="moldes"
          />
        </div>
      </div>
    </section>
  )
}
