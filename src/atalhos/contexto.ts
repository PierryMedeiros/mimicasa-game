import { createContext } from 'react'

export interface ControleDosAtalhos {
  /** Liga uma tecla a uma ação e devolve como desligar. */
  ligar: (tecla: string, acao: () => void) => () => void
  /** Ignora cliques e teclas por um instante. */
  bloquear: () => void
}

export const ContextoDosAtalhos = createContext<ControleDosAtalhos>({
  ligar: () => () => {},
  bloquear: () => {},
})
