import { expect, test } from 'vitest'
import { comTime, emLista, mimicaEmGrupo, quantasCasas } from './textos.ts'

test.each([
  ['Time Azul', 'Time Azul'],
  ['time do Zé', 'time do Zé'],
  ['Os Bons', 'Time Os Bons'],
  ['Timeless', 'Time Timeless'],
])('o time %s é chamado de %s', (nome, chamado) => {
  expect(comTime(nome)).toBe(chamado)
})

test.each([
  [['Ana'], 'Ana'],
  [['Ana', 'Pedro'], 'Ana e Pedro'],
  [['Ana', 'Pedro', 'Caio'], 'Ana, Pedro e Caio'],
])('%o vira uma lista falada', (nomes, texto) => {
  expect(emLista(nomes)).toBe(texto)
})

test('casas no singular e no plural', () => {
  expect(quantasCasas(1)).toBe('1 casa')
  expect(quantasCasas(6)).toBe('6 casas')
})

// Lido logo abaixo do nome de quem está com a vez.
test.each([
  [['Pierry'], 'e Pierry fazem a mímica, cada um para o seu time'],
  [['Pierry', 'Caio'], 'com Pierry e Caio, cada um para o seu time'],
  [['Pierry', 'Caio', 'Eva'], 'com Pierry, Caio e Eva, cada um para o seu time'],
])('com %o, a rodada especial explica quem faz para quem', (outros, texto) => {
  expect(mimicaEmGrupo(outros)).toBe(texto)
})
