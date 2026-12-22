import type { ReactNode } from 'react'
import estilos from './Cabecalho.module.css'

interface Props {
  titulo: string
  /** Botões, à direita. */
  children: ReactNode
}

export function Cabecalho({ titulo, children }: Props) {
  return (
    <header className={estilos.cabecalho}>
      <h1 className={estilos.titulo}>{titulo}</h1>
      <div className={estilos.botoes}>{children}</div>
    </header>
  )
}
