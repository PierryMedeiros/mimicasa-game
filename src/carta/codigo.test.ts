import { describe, expect, test } from 'vitest'
import { LISTAS } from '../palavras/listas.ts'
import type { Categoria } from '../regras/tipos.ts'
import { codificar, decodificar } from './codigo.ts'

const EM_BASE64URL = /^[A-Za-z0-9_-]+$/

/** Um código com qualquer conteúdo, inclusive os que o jogo nunca geraria. */
function codigoDe(conteudo: string) {
  return btoa(conteudo).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
}

test('todas as palavras do jogo chegam iguais ao celular', () => {
  for (const [categoria, { livres, apimentadas }] of Object.entries(LISTAS)) {
    for (const palavra of [...livres, ...apimentadas]) {
      const carta = { categoria: categoria as Categoria, palavra }
      const codigo = codificar(carta)
      expect(codigo).toMatch(EM_BASE64URL)
      expect(decodificar(codigo)).toEqual(carta)
    }
  }
})

test.each(['Avó', 'Coração', 'Pão de "queijo"', "Grey's Anatomy", 'Eu, a Patroa e as Crianças'])(
  'acentos, aspas e vírgulas continuam certos em %s',
  (palavra) => {
    expect(decodificar(codificar({ categoria: 'M', palavra }))?.palavra).toBe(palavra)
  },
)

test('a palavra não aparece escrita no código', () => {
  expect(codificar({ categoria: 'A', palavra: 'Correr' })).not.toContain('Correr')
})

describe('um código que não é uma carta devolve nulo', () => {
  test.each([
    ['vazio', ''],
    ['cortado', codificar({ categoria: 'A', palavra: 'Escorregar' }).slice(0, -6)],
    ['com letra que não é de código', '!!!'],
    ['de outra coisa', codigoDe('oi')],
    ['com categoria inexistente', codigoDe('["X","Correr"]')],
    ['com categoria herdada de objeto', codigoDe('["toString","Correr"]')],
    ['sem palavra', codigoDe('["A"]')],
    ['com palavra vazia', codigoDe('["A"," "]')],
    ['com palavra que não é texto', codigoDe('["A",{"a":1}]')],
    ['que não é um par', codigoDe('{"categoria":"A"}')],
    ['com UTF-8 quebrado', codigoDe('["A","\xff\xfe"]')],
  ])('%s', (_, codigo) => {
    expect(decodificar(codigo)).toBeNull()
  })
})
