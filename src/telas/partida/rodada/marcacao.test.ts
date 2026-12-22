import { expect, test } from 'vitest'
import { alternar, podeDesempatar } from './marcacao.ts'

test('marcar de novo desmarca', () => {
  expect(alternar([], 'azul')).toEqual(['azul'])
  expect(alternar(['azul'], 'verde')).toEqual(['azul', 'verde'])
  expect(alternar(['azul', 'verde'], 'azul')).toEqual(['verde'])
})

test('o desempate precisa de pelo menos dois times', () => {
  expect(podeDesempatar([])).toBe(false)
  expect(podeDesempatar(['azul'])).toBe(false)
  expect(podeDesempatar(['azul', 'rosa'])).toBe(true)
})
