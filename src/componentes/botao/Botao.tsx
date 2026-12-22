import type { ReactNode, Ref } from 'react'
import { useAtalho } from '../../atalhos/useAtalho.ts'
import estilos from './Botao.module.css'

interface Props {
  /** No máximo um principal por tela. */
  tipo?: 'principal' | 'secundario'
  /** Aparece no botão e o aciona pelo teclado. */
  tecla?: string
  /** Para botões estreitos, quando a tecla já está escrita ao lado. */
  teclaEscondida?: boolean
  ref?: Ref<HTMLButtonElement>
  aoApertar: () => void
  children: ReactNode
}

export function Botao({
  tipo = 'secundario',
  tecla,
  teclaEscondida = false,
  ref,
  aoApertar,
  children,
}: Props) {
  useAtalho(tecla, aoApertar)

  return (
    <button
      ref={ref}
      type="button"
      className={`${estilos.botao} ${estilos[tipo]} ${teclaEscondida ? estilos.estreito : ''}`}
      onClick={aoApertar}
    >
      {children}
      {tecla && !teclaEscondida && <kbd className={estilos.tecla}>{tecla}</kbd>}
    </button>
  )
}
