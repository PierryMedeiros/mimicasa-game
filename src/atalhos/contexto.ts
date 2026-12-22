import { createContext } from 'react'

export interface CamadaDeTeclas {
  controle: ControleDosAtalhos
  /** Passa a receber as teclas no lugar de quem está embaixo. Devolve como fechar. */
  abrir: () => () => void
}

export interface ControleDosAtalhos {
  /** Liga uma tecla a uma ação e devolve como desligar. */
  ligar: (tecla: string, acao: () => void) => () => void
  /** Ignora cliques e teclas por um instante. */
  bloquear: () => void
  criarCamada: () => CamadaDeTeclas
}

const SEM_TECLAS: ControleDosAtalhos = {
  ligar: () => () => {},
  bloquear: () => {},
  criarCamada: () => ({ controle: SEM_TECLAS, abrir: () => () => {} }),
}

export const ContextoDosAtalhos = createContext(SEM_TECLAS)
