import type { Tamanho, TipoDeCasa } from './tipos.ts'

interface Tabuleiro {
  /** Casas entre o Início e o Fim, sem contar os dois. */
  casas: number
  todos: readonly number[]
  escolha: readonly number[]
}

export const TABULEIROS: Readonly<Record<Tamanho, Tabuleiro>> = {
  completa: {
    casas: 52,
    todos: [3, 10, 15, 21, 27, 33, 39, 42, 47, 51],
    escolha: [6, 12, 18, 24, 30, 36, 41, 45, 49],
  },
  media: {
    casas: 36,
    todos: [3, 9, 15, 21, 27, 31, 35],
    escolha: [6, 12, 18, 24, 29, 33],
  },
  rapida: {
    casas: 24,
    todos: [3, 9, 15, 20, 23],
    escolha: [6, 12, 18, 22],
  },
}

export function casaFinal(tamanho: Tamanho): number {
  return TABULEIROS[tamanho].casas + 1
}

export function tipoDaCasa(tamanho: Tamanho, casa: number): TipoDeCasa {
  if (casa === 0) return 'inicio'
  if (casa === casaFinal(tamanho)) return 'fim'
  if (TABULEIROS[tamanho].todos.includes(casa)) return 'todos'
  if (TABULEIROS[tamanho].escolha.includes(casa)) return 'escolha'
  return 'comum'
}
