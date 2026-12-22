import { expect, test } from 'vitest'
import { criarGerador } from '../regras/apoioDeTeste.ts'
import type { TimeId } from '../regras/tipos.ts'
import { rolarLetra, rolarNumero } from './dados.ts'
import { sortearOrdem } from './ordem.ts'

function contar<T>(vezes: number, sortear: () => T): Map<T, number> {
  const contagem = new Map<T, number>()
  for (let i = 0; i < vezes; i++) {
    const saiu = sortear()
    contagem.set(saiu, (contagem.get(saiu) ?? 0) + 1)
  }
  return contagem
}

/** Gerador que devolve os números de dado pedidos, na ordem. */
function dados(...numeros: number[]) {
  return () => ((numeros.shift() ?? 1) - 0.5) / 6
}

test.each([
  ['número', rolarNumero, [1, 2, 3, 4, 5, 6]],
  ['letra', rolarLetra, ['A', 'D', 'L', 'M', 'O', 'P']],
])('as seis faces do dado de %s têm a mesma chance', (_, rolar, faces) => {
  const aleatorio = criarGerador(1)
  const contagem = contar<string | number>(6000, () => rolar(aleatorio))
  expect([...contagem.keys()].toSorted()).toEqual(faces)
  for (const vezes of contagem.values()) expect(Math.abs(vezes - 1000)).toBeLessThan(120)
})

test('o maior dado começa', () => {
  expect(sortearOrdem(['laranja', 'azul', 'verde'], dados(2, 6, 5))).toEqual({
    rolagens: [{ laranja: 2, azul: 6, verde: 5 }],
    primeiro: 'azul',
  })
})

test('no empate do maior, só os empatados rolam de novo', () => {
  expect(sortearOrdem(['laranja', 'azul', 'verde'], dados(5, 1, 5, 2, 3))).toEqual({
    rolagens: [
      { laranja: 5, azul: 1, verde: 5 },
      { laranja: 2, verde: 3 },
    ],
    primeiro: 'verde',
  })
})

test('empate em cima de empate continua até sobrar um', () => {
  const { rolagens, primeiro } = sortearOrdem(['azul', 'rosa'], dados(4, 4, 1, 1, 6, 2))
  expect(rolagens).toHaveLength(3)
  expect(primeiro).toBe('azul')
})

test('todos os times têm a mesma chance de começar', () => {
  const aleatorio = criarGerador(3)
  const times: TimeId[] = ['laranja', 'azul', 'verde', 'rosa']
  const contagem = contar(4000, () => sortearOrdem(times, aleatorio).primeiro)
  for (const time of times) expect(Math.abs((contagem.get(time) ?? 0) - 1000)).toBeLessThan(120)
})
