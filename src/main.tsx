import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/bowlby-one'
import '@fontsource-variable/lexend'
import './estilos/tokens.css'
import './estilos/base.css'
import { NOME_DO_JOGO } from './marca.ts'

document.title = NOME_DO_JOGO

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <h1>{NOME_DO_JOGO}</h1>
  </StrictMode>,
)
