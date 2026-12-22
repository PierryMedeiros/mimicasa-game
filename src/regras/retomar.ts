import type { Partida } from './tipos.ts'

/** O tempo não é guardado: quem parou no meio da mímica recomeça da carta, com o tempo cheio. */
export function retomar(partida: Partida): Partida {
  return partida.fase === 'mimica' ? { ...partida, fase: 'carta' } : partida
}
