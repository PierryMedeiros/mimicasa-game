import type { ReactNode } from 'react'
import { useAtalho } from '../../atalhos/useAtalho.ts'
import estilos from './BotaoDeLista.module.css'

interface Props {
  tecla: string
  aoApertar: () => void
  children: ReactNode
}

/** Um por linha, com a tecla em um quadrado, para escolhas do mesmo peso. */
export function BotaoDeLista({ tecla, aoApertar, children }: Props) {
  useAtalho(tecla, aoApertar)
  return (
    <button type="button" className={estilos.botao} onClick={aoApertar}>
      <kbd className={estilos.tecla}>{tecla}</kbd>
      {children}
    </button>
  )
}
