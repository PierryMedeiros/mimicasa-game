/** Quantas faces passam antes da que fica. */
export const TROCAS_DE_FACE = 10

const VOLTAS = 2
/** Parte do tempo em que o dado gira. No resto, ele quica já parado. */
const PARTE_GIRANDO = 0.8
const QUIQUE = 0.14

export interface QuadroDoGiro {
  graus: number
  escala: number
  /** De 0 a `TROCAS_DE_FACE`. Na última, a face é a que vale. */
  troca: number
}

/** `progresso` vai de 0 a 1. */
export function quadroDoGiro(progresso: number): QuadroDoGiro {
  const giro = Math.min(1, progresso / PARTE_GIRANDO)
  const freando = 1 - (1 - giro) ** 2
  const quique = Math.max(0, (progresso - PARTE_GIRANDO) / (1 - PARTE_GIRANDO))
  return {
    graus: 360 * VOLTAS * freando,
    escala: 1 + QUIQUE * Math.sin(Math.PI * quique),
    troca: Math.floor(TROCAS_DE_FACE * freando),
  }
}
