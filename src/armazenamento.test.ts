import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { guardar, ler } from './armazenamento.ts'
import { armazenamentoFalso, bloquearArmazenamento } from './armazenamentoFalso.ts'

afterEach(() => vi.unstubAllGlobals())

describe('com o armazenamento funcionando', () => {
  let itens: Map<string, string>
  beforeEach(() => {
    itens = armazenamentoFalso()
  })

  test('devolve o que foi guardado', () => {
    guardar('chave', 1, { nomes: ['Tia Lu', 'Zé'] })
    expect(ler('chave', 1)).toEqual({ nomes: ['Tia Lu', 'Zé'] })
  })

  test('chave que nunca foi guardada devolve nulo', () => {
    expect(ler('chave', 1)).toBeNull()
  })

  test('outra versão é descartada', () => {
    guardar('chave', 1, 'antigo')
    expect(ler('chave', 2)).toBeNull()
  })

  test.each(['', '{quebrado', 'null', '7', '"texto"', '[]', '{}', '{"versao":1}'])(
    'conteúdo inesperado devolve nulo: %s',
    (conteudo) => {
      itens.set('chave', conteudo)
      expect(ler('chave', 1)).toBeNull()
    },
  )
})

test('sem armazenamento no navegador, lê nulo e não quebra ao guardar', () => {
  vi.stubGlobal('localStorage', undefined)
  expect(ler('chave', 1)).toBeNull()
  expect(() => guardar('chave', 1, 'dado')).not.toThrow()
})

test('com o acesso proibido, lê nulo e não quebra ao guardar', () => {
  bloquearArmazenamento()
  expect(() => localStorage).toThrow()
  expect(ler('chave', 1)).toBeNull()
  expect(() => guardar('chave', 1, 'dado')).not.toThrow()
})

test('com o armazenamento cheio, guardar não quebra', () => {
  const setItem = vi.fn(() => {
    throw new Error('QuotaExceededError')
  })
  vi.stubGlobal('localStorage', { setItem })
  expect(() => guardar('chave', 1, 'dado')).not.toThrow()
  expect(setItem).toHaveBeenCalledOnce()
})
