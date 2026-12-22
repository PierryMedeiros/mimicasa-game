import { LARGURA_DO_PALCO } from '../../componentes/palco/escala.ts'

interface Pedaco {
  x: number
  cor: string
  /** Inclinação no começo da queda, em graus. */
  giro: number
  /** Em segundos. */
  duracao: number
  /** Negativo: na primeira imagem, ele já está no meio da queda. */
  atraso: number
}

const CORES = ['--time-laranja', '--time-azul', '--time-verde', '--time-rosa', '--luz']

/** Espalhado por contas com o índice, e não por sorteio, para ficar sempre equilibrado. */
export const CONFETE: readonly Pedaco[] = Array.from({ length: 70 }, (_, i) => {
  const duracao = 3.5 + ((i * 13) % 10) / 4
  return {
    x: (i * 277) % LARGURA_DO_PALCO,
    cor: `var(${CORES[i % CORES.length]})`,
    giro: (i * 47) % 180,
    duracao,
    atraso: -duracao * (((i * 31) % 70) / 70),
  }
})
