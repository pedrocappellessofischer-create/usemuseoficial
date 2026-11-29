// Momento "word-highlight" (kit em /kit/moments): a frase acende palavra por palavra na rolagem.
export default function Frase() {
  return (
    <section className="section statement" id="depois" data-moment="word-highlight" aria-label="Depois da estrada">
      <div className="wrap">
        <p className="mo-wh__text">
          Você desce da moto, tira o capacete e entra no restaurante do hotel. Ninguém percebe que a calça tem
          protetor no joelho e no quadril. Quem sabe é <strong>você</strong>.
        </p>
      </div>
    </section>
  )
}
