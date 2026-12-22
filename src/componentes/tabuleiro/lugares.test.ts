import { expect, test } from 'vitest'
import type { TimeId } from '../../regras/tipos.ts'
import { centroDaCasa } from './geometria.ts'
import { lugaresDosPeoes } from './lugares.ts'

const TIMES: TimeId[] = ['laranja', 'azul', 'verde', 'rosa']

function naMesmaCasa(quantos: number) {
  return lugaresDosPeoes(
    'completa',
    TIMES.slice(0, quantos).map((id) => ({ id, casa: 10 })),
  )
}

test('peão sozinho fica centralizado e maior', () => {
  const { laranja } = naMesmaCasa(1)
  expect(laranja?.x).toBeCloseTo(centroDaCasa('completa', 10).x)
  expect(laranja?.escala).toBeGreaterThan(naMesmaCasa(2).laranja?.escala ?? Infinity)
})

test.each([2, 3, 4])('%i peões na mesma casa ficam em lugares diferentes', (quantos) => {
  const lugares = Object.values(naMesmaCasa(quantos))
  expect(lugares).toHaveLength(quantos)
  expect(new Set(lugares.map(({ x, y }) => `${x} ${y}`)).size).toBe(quantos)
})

test('quem está em outra casa não muda o lugar de ninguém', () => {
  const juntos = lugaresDosPeoes('media', [
    { id: 'azul', casa: 4 },
    { id: 'verde', casa: 5 },
    { id: 'rosa', casa: 4 },
  ])
  const semVerde = lugaresDosPeoes('media', [
    { id: 'azul', casa: 4 },
    { id: 'rosa', casa: 4 },
  ])
  expect(juntos.azul).toEqual(semVerde.azul)
  expect(juntos.rosa).toEqual(semVerde.rosa)
})
