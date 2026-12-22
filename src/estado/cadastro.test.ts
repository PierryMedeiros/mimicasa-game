import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { armazenamentoFalso } from '../armazenamentoFalso.ts'

const CHAVE = 'mimicasa:times'

let itens: Map<string, string>
beforeEach(() => {
  itens = armazenamentoFalso()
})
afterEach(() => vi.unstubAllGlobals())

async function abrirPagina() {
  vi.resetModules()
  const modulo = await import('./cadastro.ts')
  return { ...modulo, times: () => modulo.useCadastro.getState().times }
}

const LARANJA = { id: 'laranja', nome: 'Time Laranja', jogadores: ['', ''] }
const AZUL = { id: 'azul', nome: 'Time Azul', jogadores: ['', ''] }

describe('times', () => {
  test('começa com Laranja e Azul, com dois campos cada', async () => {
    const { times } = await abrirPagina()
    expect(times()).toEqual([LARANJA, AZUL])
  })

  test('time novo pega a primeira cor livre e entra no fim, até quatro', async () => {
    const { adicionarTime, times } = await abrirPagina()
    adicionarTime()
    adicionarTime()
    adicionarTime()
    expect(times().map(({ nome }) => nome)).toEqual([
      'Time Laranja',
      'Time Azul',
      'Time Verde',
      'Time Rosa',
    ])
  })

  test('a cor de um time removido volta a ficar livre', async () => {
    const { adicionarTime, removerTime, times } = await abrirPagina()
    adicionarTime()
    removerTime('laranja')
    expect(times().map(({ id }) => id)).toEqual(['azul', 'verde'])
    adicionarTime()
    expect(times().map(({ id }) => id)).toEqual(['azul', 'verde', 'laranja'])
  })

  test('com dois times, nenhum pode ser removido', async () => {
    const { removerTime, times } = await abrirPagina()
    removerTime('azul')
    expect(times()).toHaveLength(2)
  })

  test('o nome do time tem até 16 letras', async () => {
    const { renomearTime, times } = await abrirPagina()
    renomearTime('azul', 'Os Imbatíveis da Vovó')
    expect(times()[1].nome).toBe('Os Imbatíveis da')
  })
})

describe('jogadores', () => {
  test('escreve no campo certo, com até 14 letras', async () => {
    const { escreverJogador, times } = await abrirPagina()
    escreverJogador('azul', 1, 'Maria Eduarda Silva')
    expect(times()).toEqual([LARANJA, { ...AZUL, jogadores: ['', 'Maria Eduarda '] }])
  })

  test('campo novo entra no fim, até oito', async () => {
    const { adicionarJogador, times } = await abrirPagina()
    for (let i = 0; i < 10; i++) adicionarJogador('laranja')
    expect(times()[0].jogadores).toHaveLength(8)
    expect(times()[1].jogadores).toHaveLength(2)
  })

  test('remove um campo, mas deixa pelo menos dois', async () => {
    const { adicionarJogador, escreverJogador, removerJogador, times } = await abrirPagina()
    adicionarJogador('laranja')
    escreverJogador('laranja', 0, 'Ana')
    escreverJogador('laranja', 2, 'Lu')
    removerJogador('laranja', 1)
    expect(times()[0].jogadores).toEqual(['Ana', 'Lu'])
    removerJogador('laranja', 1)
    expect(times()[0].jogadores).toEqual(['Ana', 'Lu'])
  })
})

test('para jogar, os campos vazios são ignorados', async () => {
  const { adicionarJogador, escreverJogador, timesParaJogar, times } = await abrirPagina()
  escreverJogador('azul', 0, 'Pedro')
  escreverJogador('azul', 1, '   ')
  adicionarJogador('azul')
  escreverJogador('azul', 2, 'Bia')
  expect(timesParaJogar(times())[1].jogadores).toEqual(['Pedro', 'Bia'])
})

describe('ao recarregar', () => {
  test('mantém times e nomes, mesmo sem ter começado', async () => {
    const pagina = await abrirPagina()
    pagina.adicionarTime()
    pagina.escreverJogador('verde', 0, 'Zé')
    pagina.renomearTime('laranja', 'Os Bons')
    const antes = pagina.times()
    expect((await abrirPagina()).times()).toEqual(antes)
  })

  test.each([
    ['texto quebrado', '{quebrado'],
    ['sem lista', '{"versao":1,"dados":{"times":7}}'],
    ['um time só', JSON.stringify({ versao: 1, dados: { times: [LARANJA] } })],
    ['cor repetida', JSON.stringify({ versao: 1, dados: { times: [AZUL, AZUL] } })],
    ['cor que não existe', JSON.stringify({ versao: 1, dados: { times: [{ id: 'roxo' }, AZUL] } })],
    ['time nulo', '{"versao":1,"dados":{"times":[null,null]}}'],
  ])('%s volta ao começo', async (_, conteudo) => {
    itens.set(CHAVE, conteudo)
    expect((await abrirPagina()).times()).toEqual([LARANJA, AZUL])
  })

  test('aproveita o que der de um time estragado', async () => {
    const times = [{ ...AZUL, nome: 7, jogadores: ['Pedro', 3] }, { id: 'rosa' }]
    itens.set(CHAVE, JSON.stringify({ versao: 1, dados: { times } }))
    expect((await abrirPagina()).times()).toEqual([
      { ...AZUL, jogadores: ['Pedro', ''] },
      { id: 'rosa', nome: 'Time Rosa', jogadores: ['', ''] },
    ])
  })
})
