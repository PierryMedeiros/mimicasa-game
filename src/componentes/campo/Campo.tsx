import type { KeyboardEvent, Ref } from 'react'
import estilos from './Campo.module.css'

interface Props {
  /** Lido em voz alta. No campo de título, aparece enquanto ele está vazio. */
  rotulo: string
  valor: string
  letras: number
  tipo?: 'texto' | 'titulo'
  ref?: Ref<HTMLInputElement>
  aoMudar: (valor: string) => void
  aoTeclar?: (evento: KeyboardEvent<HTMLInputElement>) => void
}

export function Campo({ rotulo, valor, letras, tipo = 'texto', ref, aoMudar, aoTeclar }: Props) {
  return (
    <input
      ref={ref}
      type="text"
      className={`${estilos.campo} ${estilos[tipo]}`}
      aria-label={rotulo}
      placeholder={tipo === 'titulo' ? rotulo : undefined}
      value={valor}
      maxLength={letras}
      autoComplete="off"
      spellCheck={false}
      onChange={(evento) => aoMudar(evento.target.value)}
      onKeyDown={aoTeclar}
    />
  )
}
