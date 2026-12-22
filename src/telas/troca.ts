import type { Transition } from 'motion/react'

/** Quem sai fica na frente enquanto some, e já não aceita toques. A tela nova espera embaixo. */
export const SAINDO = { zIndex: 1, pointerEvents: 'none' } as const

const NA_HORA: Transition = { duration: 0 }

/** `opacity` leva `duracao` segundos, e o resto muda na hora. */
export function tempoDeSair(duracao: number): Transition {
  return { duration: duracao, zIndex: NA_HORA, pointerEvents: NA_HORA }
}
