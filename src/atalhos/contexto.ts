import { createContext } from 'react'

/** Liga uma tecla a uma ação e devolve como desligar. */
export type LigarAtalho = (tecla: string, acao: () => void) => () => void

export const ContextoDosAtalhos = createContext<LigarAtalho>(() => () => {})
