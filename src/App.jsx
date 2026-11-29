import Topo from './secoes/Topo'
import Abertura from './secoes/Abertura'
import Escolha from './secoes/Escolha'
import Frase from './secoes/Frase'
import Calca from './secoes/Calca'
import Calendario from './secoes/Calendario'
import Lista from './secoes/Lista'
import Rodape from './secoes/Rodape'

/* Plano (skill design-taste-frontend):
   tipo product · abertura com foto · menu nav-split · rodapé footer-dark · fecho close-word ·
   faixa na cor da marca (brand-band) · botões pill · logo da Muse.
   Cores e letras do guia de marca (areia, asfalto, mata; Fraunces e Figtree). Momento: word-highlight na frase. */
export default function App() {
  return (
    <>
      <Topo />
      <main id="top">
        <Abertura />
        <Escolha />
        <Frase />
        <Calca />
        <Calendario />
        <Lista />
      </main>
      <Rodape />
    </>
  )
}
