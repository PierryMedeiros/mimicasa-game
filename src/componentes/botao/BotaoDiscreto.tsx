import type { ReactNode } from 'react'
import estilos from './BotaoDiscreto.module.css'

interface Props {
  aoApertar: () => void
  children: ReactNode
}

/** Para o que quase ninguém procura, sem disputar atenção com os outros botões. */
export function BotaoDiscreto({ aoApertar, children }: Props) {
  return (
    <button type="button" className={estilos.discreto} onClick={aoApertar}>
      {children}
    </button>
  )
}
