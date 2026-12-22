import { expect, test } from 'vitest'
import { larguraDoMaiorTrecho } from './tamanho.ts'

const largura = larguraDoMaiorTrecho

test('só conta o maior trecho que não quebra de linha', () => {
  expect(largura('Eu, a Patroa e as Crianças')).toBe(largura('Crianças'))
  expect(largura('Guarda-chuva')).toBe(largura('Guarda-'))
})

test('letras largas pesam mais que as estreitas', () => {
  expect(largura('mmm')).toBeGreaterThan(largura('aaa'))
  expect(largura('aaa')).toBeGreaterThan(largura('lll'))
})

test('a maior palavra das listas passa das outras', () => {
  expect(largura('Responsabilidade')).toBeGreaterThan(largura('Escorregar'))
})

test('um texto vazio não zera a conta', () => {
  expect(largura('')).toBeGreaterThan(0)
})
