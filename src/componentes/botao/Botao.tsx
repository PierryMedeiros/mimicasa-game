import type { ReactNode, Ref } from 'react'
import { useAtalho } from '../../atalhos/useAtalho.ts'
import estilos from './Botao.module.css'

interface Props {
  /** No máximo um principal por tela. */
  tipo?: 'principal' | 'secundario'
  /** Aparece no botão e o aciona pelo teclado. */
  tecla?: string
  ref?: Ref<HTMLButtonElement>
  aoApertar: () => void
  children: ReactNode
}

export function Botao({ tipo = 'secundario', tecla, ref, aoApertar, children }: Props) {
  useAtalho(tecla, aoApertar)

  return (
    <button
      ref={ref}
      type="button"
      className={`${estilos.botao} ${estilos[tipo]}`}
      onClick={aoApertar}
    >
      {children}
      {tecla && <kbd className={estilos.tecla}>{tecla}</kbd>}
    </button>
  )
}
