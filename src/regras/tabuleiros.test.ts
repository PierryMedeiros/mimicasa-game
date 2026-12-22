import { describe, expect, test } from 'vitest'
import { casaFinal, tipoDaCasa } from './tabuleiros.ts'
import type { Tamanho, TipoDeCasa } from './tipos.ts'

const TAMANHOS: { tamanho: Tamanho; fim: number; todos: number[]; escolha: number[] }[] = [
  {
    tamanho: 'completa',
    fim: 53,
    todos: [3, 10, 15, 21, 27, 33, 39, 42, 47, 51],
    escolha: [6, 12, 18, 24, 30, 36, 41, 45, 49],
  },
  {
    tamanho: 'media',
    fim: 37,
    todos: [3, 9, 15, 21, 27, 31, 35],
    escolha: [6, 12, 18, 24, 29, 33],
  },
  { tamanho: 'rapida', fim: 25, todos: [3, 9, 15, 20, 23], escolha: [6, 12, 18, 22] },
]

describe.each(TAMANHOS)('tabuleiro $tamanho', ({ tamanho, fim, todos, escolha }) => {
  const casasDoTipo = (tipo: TipoDeCasa) =>
    Array.from({ length: fim + 1 }, (_, casa) => casa).filter(
      (casa) => tipoDaCasa(tamanho, casa) === tipo,
    )

  test(`o Fim é a casa ${fim}`, () => {
    expect(casaFinal(tamanho)).toBe(fim)
    expect(casasDoTipo('fim')).toEqual([fim])
  })

  test('o Início é a casa 0', () => {
    expect(casasDoTipo('inicio')).toEqual([0])
  })

  test('as casas "Todos jogam" são as das regras', () => {
    expect(casasDoTipo('todos')).toEqual(todos)
  })

  test('as casas "Escolha a categoria" são as das regras', () => {
    expect(casasDoTipo('escolha')).toEqual(escolha)
  })

  test('todas as outras casas são comuns', () => {
    expect(casasDoTipo('comum')).toHaveLength(fim - 1 - todos.length - escolha.length)
  })
})
