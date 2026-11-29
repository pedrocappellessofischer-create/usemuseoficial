export default function Manifesto() {
  return (
    <section className="manifesto" id="projeto" aria-labelledby="manifesto-titulo">
      <div className="wrap">
        <p className="olho olho-terra">Por que a Muse existe</p>
        <h2 id="manifesto-titulo" className="manifesto-pergunta">
          Por que as mulheres precisam escolher entre segurança, estética e identidade para viver a estrada?
        </h2>
        <div className="manifesto-colunas">
          <p>
            Quem viaja de moto conhece a escolha: a calça masculina no menor tamanho, que protege mas não veste,
            ou a calça bonita que não protege nada. Na garupa ou pilotando, a roupa de proteção quase nunca foi
            pensada para o corpo dela.
          </p>
          <div>
            <p className="manifesto-destaque">Queremos mudar essa realidade.</p>
            <p>
              Você desce da moto, tira o capacete e entra no restaurante. Ninguém percebe que a calça tem proteção.
              Você sabe.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
