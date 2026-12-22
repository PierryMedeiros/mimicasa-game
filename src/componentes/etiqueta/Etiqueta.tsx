import type { ReactNode } from 'react'
import estilos from './Etiqueta.module.css'

interface Props {
  /** Letra da categoria, em um quadrado claro. */
  letra?: string
  children: ReactNode
}

export function Etiqueta({ letra, children }: Props) {
  return (
    <span className={estilos.etiqueta}>
      {letra && <span className={estilos.letra}>{letra}</span>}
      {children}
    </span>
  )
}
