import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { armazenamentoFalso, bloquearArmazenamento } from '../armazenamentoFalso.ts'
import { criarGerador } from '../regras/apoioDeTeste.ts'
import { criarBaralho } from './baralho.ts'
import { LISTAS } from './listas.ts'

const CHAVE = 'mimicasa:usadas'

let itens: Map<string, string>
beforeEach(() => {
  itens = armazenamentoFalso()
})
afterEach(() => vi.unstubAllGlobals())

function guardado() {
  return JSON.parse(itens.get(CHAVE) ?? 'null')
}

test('recarregar a página não faz as palavras voltarem', () => {
  const aleatorio = criarGerador(1)
  const palavras = Array.from({ length: 8 }, () => {
    const baralho = criarBaralho(aleatorio)
    return Array.from({ length: 50 }, () => baralho.sortear('A', false))
  }).flat()
  expect(new Set(palavras).size).toBe(400)
})

test('a última palavra é lembrada depois de recarregar', () => {
  const [ultima, ...outras] = LISTAS.A.livres
  const A = { livres: [...outras, ultima], apimentadas: [] }
  itens.set(CHAVE, JSON.stringify({ versao: 1, dados: { A } }))
  // Sem a regra, o zero sortearia a primeira da lista, que é a última que saiu.
  expect(criarBaralho(() => 0).sortear('A', false)).toBe(outras[0])
})

test('o pacote apimentado tem o próprio histórico', () => {
  const palavra = criarBaralho(() => 0).sortear('P', true)
  expect(LISTAS.P.apimentadas).toContain(palavra)
  expect(guardado().dados.P).toEqual({ livres: [], apimentadas: [palavra] })
})

describe('histórico estragado não derruba o sorteio', () => {
  test.each([
    ['texto quebrado', '{quebrado'],
    ['nulo', '{"versao":1,"dados":null}'],
    ['número', '{"versao":1,"dados":7}'],
    ['lista no lugar das categorias', '{"versao":1,"dados":[1,2]}'],
    ['categoria nula', '{"versao":1,"dados":{"A":null}}'],
    ['lista nula', '{"versao":1,"dados":{"A":{"livres":null}}}'],
    ['números no lugar das palavras', '{"versao":1,"dados":{"A":{"livres":[1,null,{}]}}}'],
    ['palavra desconhecida', '{"versao":1,"dados":{"A":{"livres":["Xyz"]}}}'],
    ['outra versão', '{"versao":99,"dados":{"A":{"livres":["Andar"]}}}'],
  ])('%s', (_, conteudo) => {
    itens.set(CHAVE, conteudo)
    const palavra = criarBaralho(() => 0).sortear('A', false)
    expect(palavra).toBe(LISTAS.A.livres[0])
    expect(guardado().dados.A).toEqual({ livres: [palavra], apimentadas: [] })
  })

  test('perde só a parte ruim', () => {
    const [primeira, segunda] = LISTAS.O.livres
    const dados = { A: 'ruim', O: { livres: [primeira, 7, 'Xyz'], apimentadas: null } }
    itens.set(CHAVE, JSON.stringify({ versao: 1, dados }))
    expect(criarBaralho(() => 0).sortear('O', false)).toBe(segunda)
    expect(guardado().dados.O.livres).toEqual([primeira, segunda])
  })
})

test('com o armazenamento bloqueado, não repete até a página recarregar', () => {
  bloquearArmazenamento()
  const baralho = criarBaralho(criarGerador(1))
  const palavras = Array.from({ length: 400 }, () => baralho.sortear('D', false))
  expect(new Set(palavras).size).toBe(400)
})

test('zerar esquece tudo, na memória e no navegador', () => {
  const baralho = criarBaralho(() => 0)
  const primeira = baralho.sortear('M', false)
  expect(baralho.sortear('M', false)).not.toBe(primeira)

  baralho.zerar()
  expect(guardado().dados.M).toEqual({ livres: [], apimentadas: [] })
  expect(baralho.sortear('M', false)).toBe(primeira)
})
