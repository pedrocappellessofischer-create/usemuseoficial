import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import './styles/pagina.css'
import App from './App.jsx'

// A página é desenhada de uma vez (flushSync) e só depois entram os scripts do sistema
// visual em /kit (menu do celular, animações de toque e a frase que acende na rolagem).
// Eles leem o HTML pronto, então precisam vir depois do React.
const raiz = createRoot(document.getElementById('root'))
flushSync(() => {
  raiz.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})

for (const src of ['/kit/system.js', '/kit/motion/motion.js', '/kit/layout/layout.js']) {
  const s = document.createElement('script')
  s.type = 'module'
  s.src = src
  document.body.appendChild(s)
}
