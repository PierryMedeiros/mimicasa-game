import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { gerar, SONS, TAXA } from './gerar-sons.mjs'

/** Em segundos, da tabela de docs/animacoes-e-sons.md. */
const DURACOES = {
  dado: 0.9,
  passo: 0.12,
  ampulheta: 0.5,
  tique: 0.06,
  alarme: 1.2,
  acerto: 0.7,
  erro: 0.6,
  todos: 1.5,
  vitoria: 2.5,
  clique: 0.04,
}

function ler(nome) {
  const wav = readFileSync(new URL(`../public/sons/${nome}.wav`, import.meta.url))
  const amostras = []
  for (let i = 44; i < wav.length; i += 2) amostras.push(wav.readInt16LE(i) / 32768)
  return { wav, amostras }
}

const pico = (amostras) => amostras.reduce((maior, x) => Math.max(maior, Math.abs(x)), 0)
const emDb = (x) => 20 * Math.log10(x)

/** A média mais alta em 100 ms: é o que faz um som vencer a conversa. */
function forca(amostras) {
  const janela = TAXA / 10
  let maior = 0
  for (let i = 0; i < amostras.length; i += janela / 4) {
    const trecho = amostras.slice(i, i + janela)
    maior = Math.max(maior, Math.sqrt(trecho.reduce((s, x) => s + x * x, 0) / janela))
  }
  return emDb(maior)
}

test('são os dez sons da tabela', () => {
  expect(SONS.toSorted()).toEqual(Object.keys(DURACOES).toSorted())
})

describe.each(SONS)('%s', (nome) => {
  const { wav, amostras } = ler(nome)

  test('o arquivo é o que o script gera', () => {
    expect(wav.equals(gerar(nome))).toBe(true)
  })

  test('é WAV mono de 44,1 kHz e 16 bits, com a duração da tabela', () => {
    expect(wav.toString('latin1', 0, 4) + wav.toString('latin1', 8, 12)).toBe('RIFFWAVE')
    expect([wav.readUInt16LE(22), wav.readUInt32LE(24), wav.readUInt16LE(34)]).toEqual([
      1,
      TAXA,
      16,
    ])
    expect(amostras.length / TAXA).toBeCloseTo(DURACOES[nome], 3)
  })

  test('não estala: começa e termina em silêncio, sobe em 3 ms e não passa de -3 dBFS', () => {
    const maior = pico(amostras)
    expect(emDb(maior)).toBeLessThanOrEqual(-2.99)
    expect(Math.abs(amostras[0])).toBeLessThan(0.001)
    expect(Math.abs(amostras.at(-1))).toBeLessThan(0.001)
    // Na primeira metade do ataque, no máximo metade da altura.
    expect(pico(amostras.slice(0, Math.round(0.0015 * TAXA)))).toBeLessThanOrEqual(maior * 0.55)
  })
})

test('o alarme é o mais forte, e o clique, o mais fraco', () => {
  const forcas = Object.fromEntries(SONS.map((nome) => [nome, forca(ler(nome).amostras)]))
  const { alarme, clique, ...outros } = forcas
  for (const outra of Object.values(outros)) {
    expect(alarme - outra).toBeGreaterThan(3)
    expect(outra - clique).toBeGreaterThan(6)
  }
})
