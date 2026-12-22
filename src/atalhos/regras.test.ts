import { expect, test } from 'vitest'
import { bloqueado, teclaApertada } from './regras.ts'

const TOQUE = {
  key: 'd',
  repeat: false,
  ctrlKey: false,
  altKey: false,
  metaKey: false,
}

test.each([
  [' ', 'Espaço'],
  ['d', 'D'],
  ['D', 'D'],
  ['1', '1'],
  ['Backspace', 'Backspace'],
])('a tecla %o é o atalho %s', (key, atalho) => {
  expect(teclaApertada({ ...TOQUE, key }, false)).toBe(atalho)
})

test('enquanto alguém digita um nome, nenhuma tecla é atalho', () => {
  expect(teclaApertada({ ...TOQUE, key: ' ' }, true)).toBeNull()
})

test('tecla segurada não repete a ação', () => {
  expect(teclaApertada({ ...TOQUE, repeat: true }, false)).toBeNull()
})

test.each(['ctrlKey', 'altKey', 'metaKey'])('com %s, a tecla é do navegador', (nome) => {
  expect(teclaApertada({ ...TOQUE, [nome]: true }, false)).toBeNull()
})

test('a troca de tela bloqueia por 400 ms', () => {
  expect(bloqueado(1000, 1000)).toBe(true)
  expect(bloqueado(1000, 1399)).toBe(true)
  expect(bloqueado(1000, 1400)).toBe(false)
})
