import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/bowlby-one'
import '@fontsource-variable/lexend'
import './estilos/tokens.css'
import './estilos/base.css'
import { codigoNoEndereco } from './carta/endereco.ts'
import { NOME_DO_JOGO } from './marca.ts'

document.title = NOME_DO_JOGO

const raiz = createRoot(document.getElementById('root')!)

/** O celular baixa só a carta, e o notebook, só o jogo. */
async function abrir() {
  const ehCarta = codigoNoEndereco(window.location.hash) !== null
  const Pagina = ehCarta
    ? (await import('./carta/Carta.tsx')).Carta
    : (await import('./telas/Jogo.tsx')).Jogo
  raiz.render(
    <StrictMode>
      <Pagina />
    </StrictMode>,
  )
}

/** Acontece por alguns segundos depois de uma publicação, ou se a rede cair. */
function avisarQueNaoAbriu() {
  raiz.render(<p style={{ padding: 32, fontSize: 28 }}>A página não abriu. Recarregue.</p>)
}

abrir().catch(avisarQueNaoAbriu)
