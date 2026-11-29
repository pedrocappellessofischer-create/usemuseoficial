import Topo from './secoes/Topo'
import Abertura from './secoes/Abertura'
import Manifesto from './secoes/Manifesto'
import Fazendo from './secoes/Fazendo'
import Caminho from './secoes/Caminho'
import Lista from './secoes/Lista'
import Rodape from './secoes/Rodape'

export default function App() {
  return (
    <>
      <a className="pular" href="#lista">Pular para a lista de espera</a>
      <Topo />
      <main>
        <Abertura />
        <Manifesto />
        <Fazendo />
        <Caminho />
        <Lista />
      </main>
      <Rodape />
    </>
  )
}
