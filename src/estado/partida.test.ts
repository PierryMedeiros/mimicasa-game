import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { armazenamentoFalso } from '../armazenamentoFalso.ts'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from '../regras/apoioDeTeste.ts'
import { casaFinal } from '../regras/tabuleiros.ts'
import type { Partida } from '../regras/tipos.ts'
import { partidaValida } from './validarPartida.ts'

const CHAVE = 'mimicasa:partida'
const NOVA = {
  tamanho: 'media' as const,
  apimentado: true,
  times: [
    { id: 'verde' as const, nome: 'Os Bons', jogadores: ['Ana', 'Lu', 'Zé'] },
    { id: 'rosa' as const, nome: 'Time Rosa', jogadores: ['Bia', 'Rui'] },
  ],
}

let itens: Map<string, string>
beforeEach(() => {
  itens = armazenamentoFalso()
})
afterEach(() => vi.unstubAllGlobals())

async function abrirPagina() {
  vi.resetModules()
  return import('./partida.ts')
}

const FIM = casaFinal('rapida')
const NORMAL = partidaCom({ laranja: 1, azul: 4, verde: 9 })
const ESPECIAL = partidaCom({ laranja: 3, azul: 4, verde: 9 })

/** Uma partida de cada fase, feita pelo próprio motor. */
const SITUACOES: Record<string, Partida> = {
  ordem: partidaCom({ azul: 0, rosa: 0 }, { fase: 'ordem' }),
  categoria: NORMAL,
  carta: jogar(NORMAL, CATEGORIA),
  mimica: jogar(ESPECIAL, CATEGORIA, { tipo: 'COMECAR' }),
  confirmacao: ateAPergunta(ESPECIAL),
  desempate: jogar(ateAPergunta(ESPECIAL), {
    tipo: 'CONFIRMAR_EMPATE',
    times: ['laranja', 'verde'],
    palavra: 'Pular',
  }),
  movimento: jogar(ateAPergunta(NORMAL), { tipo: 'CONFIRMAR_TIME', time: 'laranja' }),
  'categoria com desfazer': jogar(ateAPergunta(NORMAL), { tipo: 'CONFIRMAR_NINGUEM' }),
  'movimento até o Fim': jogar(ateAPergunta(partidaCom({ laranja: FIM - 1, azul: 2 })), {
    tipo: 'CONFIRMAR_TIME',
    time: 'laranja',
  }),
  fim: jogar(
    ateAPergunta(partidaCom({ laranja: FIM - 1, azul: 2 })),
    { tipo: 'CONFIRMAR_TIME', time: 'laranja' },
    { tipo: 'MOVIMENTO_CONCLUIDO' },
  ),
}

describe('a partida na store', () => {
  test('sem nada salvo, não há partida', async () => {
    const { usePartida, temPartidaEmAndamento } = await abrirPagina()
    expect(usePartida.getState().partida).toBeNull()
    expect(temPartidaEmAndamento(usePartida.getState())).toBe(false)
  })

  test('iniciar, agir e recarregar mantém a partida', async () => {
    const pagina = await abrirPagina()
    expect(pagina.iniciarPartida(NOVA)).toEqual([])
    pagina.agir({ tipo: 'DEFINIR_ORDEM', primeiro: 'rosa' })
    const antes = pagina.usePartida.getState().partida
    expect(antes).toMatchObject({ fase: 'categoria', timeDaVez: 'rosa', apimentado: true })

    const { usePartida, temPartidaEmAndamento } = await abrirPagina()
    expect(usePartida.getState().partida).toEqual(antes)
    expect(temPartidaEmAndamento(usePartida.getState())).toBe(true)
  })

  test('partida com erro não começa nem apaga a salva', async () => {
    const { iniciarPartida, usePartida } = await abrirPagina()
    iniciarPartida(NOVA)
    const antes = usePartida.getState().partida
    expect(iniciarPartida({ ...NOVA, times: NOVA.times.slice(0, 1) })).toEqual([
      { tipo: 'poucos-times' },
    ])
    expect(usePartida.getState().partida).toBe(antes)
  })

  test('quem parou na mímica volta para a carta', async () => {
    itens.set(CHAVE, JSON.stringify({ versao: 3, dados: SITUACOES.mimica }))
    const { usePartida } = await abrirPagina()
    expect(usePartida.getState().partida).toEqual({ ...SITUACOES.mimica, fase: 'carta' })
  })

  test('partida vencida não conta como em andamento', async () => {
    itens.set(CHAVE, JSON.stringify({ versao: 3, dados: SITUACOES.fim }))
    const { usePartida, temPartidaEmAndamento } = await abrirPagina()
    expect(usePartida.getState().partida?.vencedor).toBe('laranja')
    expect(temPartidaEmAndamento(usePartida.getState())).toBe(false)
  })

  test('encerrar apaga a partida salva', async () => {
    const { iniciarPartida, encerrarPartida } = await abrirPagina()
    iniciarPartida(NOVA)
    encerrarPartida()
    const { usePartida } = await abrirPagina()
    expect(usePartida.getState().partida).toBeNull()
  })

  test('agir sem partida não faz nada', async () => {
    const { agir, usePartida } = await abrirPagina()
    agir({ tipo: 'COMECAR' })
    expect(usePartida.getState().partida).toBeNull()
  })

  test('agir sobre a partida que a tela mostrou aplica todas as ações', async () => {
    const { agirSobre, iniciarPartida, usePartida } = await abrirPagina()
    iniciarPartida(NOVA)
    const vista = usePartida.getState().partida
    if (!vista) throw new Error('A partida deveria existir')
    agirSobre(vista, { tipo: 'DEFINIR_ORDEM', primeiro: 'rosa' }, CATEGORIA)
    expect(usePartida.getState().partida).toMatchObject({ fase: 'carta', timeDaVez: 'rosa' })
  })

  test('agir sobre uma partida que já mudou não faz nada', async () => {
    const { agir, agirSobre, iniciarPartida, usePartida } = await abrirPagina()
    iniciarPartida(NOVA)
    const antiga = usePartida.getState().partida
    if (!antiga) throw new Error('A partida deveria existir')
    agir({ tipo: 'DEFINIR_ORDEM', primeiro: 'rosa' })
    const atual = usePartida.getState().partida
    agirSobre(antiga, CATEGORIA)
    expect(usePartida.getState().partida).toBe(atual)
  })

  test.each([1, 2])('partida da versão %i, com outra regra, é descartada', async (versao) => {
    itens.set(CHAVE, JSON.stringify({ versao, dados: SITUACOES.carta }))
    const { usePartida } = await abrirPagina()
    expect(usePartida.getState().partida).toBeNull()
  })

  test.each(['{quebrado', '{"versao":3,"dados":{}}', '{"versao":9,"dados":null}'])(
    'dado estragado abre o jogo sem partida: %s',
    async (conteudo) => {
      itens.set(CHAVE, conteudo)
      const { usePartida } = await abrirPagina()
      expect(usePartida.getState().partida).toBeNull()
    },
  )
})

describe('conferência da partida salva', () => {
  test.each(Object.entries(SITUACOES))('aceita a situação %s', (nome, partida) => {
    expect(partida.fase).toBe(nome === 'desempate' ? 'carta' : nome.split(' ')[0])
    expect(partidaValida(JSON.parse(JSON.stringify(partida)))).toBe(true)
  })

  /** Todos os caminhos dentro do dado, como `times.0.nome`. */
  function caminhos(valor: unknown, prefixo: string[] = []): string[][] {
    if (typeof valor !== 'object' || valor === null) return [prefixo]
    const dentro = Object.entries(valor).flatMap(([nome, v]) => caminhos(v, [...prefixo, nome]))
    return prefixo.length > 0 ? [prefixo, ...dentro] : dentro
  }

  function trocar(valor: unknown, [nome, ...resto]: string[], novo: unknown): unknown {
    const copia: Record<string, unknown> = Array.isArray(valor)
      ? ([...valor] as never)
      : { ...(valor as object) }
    copia[nome] = resto.length > 0 ? trocar(copia[nome], resto, novo) : novo
    return copia
  }

  test.each(Object.entries(SITUACOES))('recusa %s com qualquer campo estragado', (_, partida) => {
    const aceitos = caminhos(partida).flatMap((caminho) =>
      [undefined, 'xyz ruim', -1, 99.5, {}]
        .filter((ruim) => {
          // Nome e palavra são texto livre: outro texto continua valendo.
          const livre = /(nome|palavra|mimico|jogadores\.\d+)$/.test(caminho.join('.'))
          return !(livre && typeof ruim === 'string')
        })
        .filter((ruim) => partidaValida(trocar(partida, caminho, ruim)))
        .map((ruim) => `${caminho.join('.')} = ${JSON.stringify(ruim)}`),
    )
    expect(aceitos).toEqual([])
  })

  test.each([
    ['time repetido', { times: [NORMAL.times[0], NORMAL.times[0]] }],
    ['um time só', { times: [NORMAL.times[0]] }],
    ['vez de quem não joga', { timeDaVez: 'rosa' }],
    ['carta sem rodada', { fase: 'carta' }],
    ['fim sem vencedor', { fase: 'fim' }],
    ['movimento sem peão andando', { fase: 'movimento' }],
    ['peão esperando no Fim', { times: partidaCom({ laranja: FIM, azul: 4, verde: 9 }).times }],
    ['dois níveis de desfazer', { anterior: { ...NORMAL, anterior: NORMAL } }],
  ])('recusa %s', (_, mudanca) => {
    expect(partidaValida({ ...NORMAL, ...mudanca })).toBe(false)
  })
})
