import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { armazenamentoFalso } from '../armazenamentoFalso.ts'

const CHAVE = 'mimicasa:config'
const PADRAO = { tempo: 90, modoDaPalavra: 'qr', volume: 80 }

let itens: Map<string, string>
beforeEach(() => {
  itens = armazenamentoFalso()
})
afterEach(() => vi.unstubAllGlobals())

/** A store lê o navegador ao ser importada, como quando a página abre. */
async function abrirPagina() {
  vi.resetModules()
  return import('./configuracoes.ts')
}

function salvar(dados: unknown) {
  itens.set(CHAVE, JSON.stringify({ versao: 1, dados }))
}

test('sem nada salvo, usa o padrão', async () => {
  const { useConfiguracoes } = await abrirPagina()
  expect(useConfiguracoes.getState()).toEqual(PADRAO)
})

test('recarregar mantém o que mudou', async () => {
  const { configurar } = await abrirPagina()
  configurar({ tempo: 60, modoDaPalavra: 'olhos-fechados' })
  configurar({ volume: 0 })

  const { useConfiguracoes } = await abrirPagina()
  expect(useConfiguracoes.getState()).toEqual({
    tempo: 60,
    modoDaPalavra: 'olhos-fechados',
    volume: 0,
  })
})

test('valor inválido volta ao padrão, sem perder os outros', async () => {
  salvar({ tempo: 'muito', modoDaPalavra: 'telepatia', volume: 35 })
  const { useConfiguracoes } = await abrirPagina()
  expect(useConfiguracoes.getState()).toEqual({ ...PADRAO, volume: 35 })
})

test.each([
  [15, 90],
  [30, 30],
  [31, 90],
  [180, 180],
  [195, 90],
  [null, 90],
])('tempo salvo %s vira %s', async (salvo, esperado) => {
  salvar({ ...PADRAO, tempo: salvo })
  const { useConfiguracoes } = await abrirPagina()
  expect(useConfiguracoes.getState().tempo).toBe(esperado)
})

test.each([-1, 101, 12.5, '50'])('volume salvo %s volta ao padrão', async (volume) => {
  salvar({ ...PADRAO, volume })
  const { useConfiguracoes } = await abrirPagina()
  expect(useConfiguracoes.getState().volume).toBe(80)
})

test('mudança fora dos limites é ignorada', async () => {
  const { configurar, useConfiguracoes } = await abrirPagina()
  configurar({ tempo: 180 })
  configurar({ tempo: 195 })
  configurar({ volume: 101 })
  expect(useConfiguracoes.getState()).toEqual({ ...PADRAO, tempo: 180 })
})
