import type { ReactNode } from 'react'
import estilos from './Cartao.module.css'

interface Props {
  className?: string
  children: ReactNode
}

export function Cartao({ className = '', children }: Props) {
  return <section className={`${estilos.cartao} ${className}`}>{children}</section>
}
