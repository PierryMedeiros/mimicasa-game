import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { armazenamentoFalso } from '../armazenamentoFalso.ts'

const howler = vi.hoisted(() => {
  const criados: { nome: string; estado: string; play: () => number; stop: () => void }[] = []
  const volumes: number[] = []
  const tocados: string[] = []
  class Howl {
    nome: string
    estado = 'loaded'
    constructor({ src }: { src: string[] }) {
      this.nome = src[0].replace(/^.*sons\/|\.wav$/g, '')
      criados.push(this)
    }
    state() {
      return this.estado
    }
    play() {
      tocados.push(this.nome)
      return 1
    }
    rate(tom: number) {
      if (tom !== 1) tocados.push(`tom ${tom}`)
    }
    stop() {
      tocados.push(`corta ${this.nome}`)
    }
  }
  const Howler = { autoSuspend: true, volume: (volume: number) => volumes.push(volume) }
  return { criados, volumes, tocados, Howl, Howler }
})
vi.mock('howler', () => ({ Howl: howler.Howl, Howler: howler.Howler }))

beforeEach(() => {
  armazenamentoFalso()
  vi.resetModules()
  for (const lista of [howler.criados, howler.volumes, howler.tocados]) lista.length = 0
})
afterEach(() => vi.unstubAllGlobals())

async function abrirPagina() {
  const sons = await import('./sons.ts')
  const { configurar } = await import('../estado/configuracoes.ts')
  sons.prepararSons()
  return { ...sons, configurar }
}

test('carrega cada som uma vez só, sem deixar o áudio adormecer', async () => {
  const { prepararSons, SONS } = await abrirPagina()
  prepararSons()
  expect(howler.criados.map(({ nome }) => nome)).toEqual([...SONS])
  expect(howler.Howler.autoSuspend).toBe(false)
})

test('o volume começa no das configurações e muda na hora, até zero', async () => {
  const { configurar } = await abrirPagina()
  configurar({ volume: 35 })
  configurar({ volume: 0 })
  expect(howler.volumes).toEqual([0.8, 0.35, 0])
})

test('toca com o tom pedido', async () => {
  const { tocar } = await abrirPagina()
  tocar('passo', 1.2)
  expect(howler.tocados).toEqual(['passo', 'tom 1.2'])
})

test('som que não carregou ou que falha ao tocar é ignorado', async () => {
  const { tocar } = await abrirPagina()
  const [dado, passo] = howler.criados
  dado.estado = 'unloaded'
  passo.play = () => {
    throw new Error('sem áudio')
  }
  tocar('dado')
  expect(() => tocar('passo')).not.toThrow()
  expect(howler.tocados).toEqual([])
})

test('calar corta tudo, menos o clique', async () => {
  const { calar, SONS } = await abrirPagina()
  calar()
  expect(howler.tocados).toEqual(
    SONS.filter((som) => som !== 'clique').map((som) => `corta ${som}`),
  )
})
