// Sintetiza os sons do jogo em public/sons/. Uso: node scripts/gerar-sons.mjs
// Receitas em docs/animacoes-e-sons.md. O resultado é sempre o mesmo, byte por byte.
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export const TAXA = 44_100
const ATAQUE = 0.003
const SOLTURA = 0.006

/** Ruído com semente fixa (mulberry32), de -1 a 1. */
function criarRuido(semente) {
  let estado = semente
  return () => {
    estado = (estado + 0x6d2b79f5) | 0
    let t = Math.imul(estado ^ (estado >>> 15), 1 | estado)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 2147483648 - 1
  }
}

const seno = (fase) => Math.sin(2 * Math.PI * fase)
const triangular = (fase) => 1 - 4 * Math.abs(((((fase + 0.25) % 1) + 1) % 1) - 0.5)
/** Soma de harmônicos ímpares: a onda quadrada pura chiaria em gravação digital. */
const quadrada = (fase) => {
  let soma = 0
  for (let h = 1; h <= 15; h += 2) soma += seno(fase * h) / h
  return soma
}

/** Passa-banda de segunda ordem, com o centro mudando a cada amostra. */
function criarFiltro(q) {
  let [x1, x2, y1, y2] = [0, 0, 0, 0]
  return (x, centro) => {
    const w = (2 * Math.PI * centro) / TAXA
    const alfa = Math.sin(w) / (2 * q)
    const y = (alfa * (x - x2) + 2 * Math.cos(w) * y1 - (1 - alfa) * y2) / (1 + alfa)
    ;[x2, x1, y2, y1] = [x1, x, y1, y]
    return y
  }
}

function criarSom(duracao) {
  const amostras = new Float64Array(Math.round(duracao * TAXA))
  return {
    amostras,
    /** `fonte(t, u)` recebe os segundos desde o começo da nota e o progresso, de 0 a 1. */
    somar(inicio, duracaoDaNota, fonte) {
      const primeira = Math.round(inicio * TAXA)
      const total = Math.min(Math.round(duracaoDaNota * TAXA), amostras.length - primeira)
      for (let i = 0; i < total; i++) {
        const t = i / TAXA
        // Toda nota sobe e desce aos poucos, para não estalar.
        const borda = Math.min(1, t / ATAQUE, (total - 1 - i) / TAXA / SOLTURA)
        amostras[primeira + i] += borda * fonte(t, i / total)
      }
    },
  }
}

/** Fase acumulada, para o tom poder escorregar sem estalar. */
function oscilador(onda, frequencia) {
  let fase = 0
  return (t, u) => {
    fase += (typeof frequencia === 'function' ? frequencia(u) : frequencia) / TAXA
    return onda(fase)
  }
}

const cair = (t, meiaVida) => 0.5 ** (t / meiaVida)

function nota(som, inicio, duracao, frequencia, meiaVida, onda = triangular) {
  const tom = oscilador(onda, frequencia)
  som.somar(inicio, duracao, (t, u) => tom(t, u) * cair(t, meiaVida))
}

const RECEITAS = {
  dado() {
    const som = criarSom(0.9)
    const ruido = criarRuido(1)
    for (let i = 0; i < 8; i++) {
      const filtro = criarFiltro(1.4)
      const centro = i % 2 === 0 ? 1500 : 1150
      som.somar(0.84 * (i / 7) ** 1.5, 0.03, (t) => filtro(ruido(), centro) * cair(t, 0.009))
    }
    return som
  },
  passo() {
    const som = criarSom(0.12)
    nota(som, 0, 0.12, (u) => 420 - 210 * Math.min(1, u * 1.33), 0.018)
    return som
  },
  ampulheta() {
    const som = criarSom(0.5)
    const ruido = criarRuido(2)
    const filtro = criarFiltro(2)
    som.somar(0, 0.5, (t, u) => filtro(ruido(), 800 * (3000 / 800) ** u) * Math.sin(Math.PI * u))
    return som
  },
  tique() {
    const som = criarSom(0.06)
    nota(som, 0, 0.06, 1800, 0.009, seno)
    return som
  },
  alarme() {
    const som = criarSom(1.2)
    for (const inicio of [0, 0.65]) {
      for (const frequencia of [220, 277]) {
        const tom = oscilador(quadrada, frequencia)
        som.somar(inicio, 0.45, (t, u) => tom(t, u))
      }
    }
    return som
  },
  acerto() {
    const som = criarSom(0.7)
    nota(som, 0, 0.16, 523, 0.12)
    nota(som, 0.12, 0.16, 659, 0.12)
    nota(som, 0.24, 0.46, 784, 0.13)
    return som
  },
  erro() {
    const som = criarSom(0.6)
    nota(som, 0, 0.24, 392, 0.14)
    nota(som, 0.22, 0.38, (u) => 294 - 34 * u ** 2, 0.16)
    return som
  },
  todos() {
    const som = criarSom(1.5)
    const ruido = criarRuido(3)
    for (let i = 0; i < 22; i++) {
      const filtro = criarFiltro(0.8)
      const forca = 0.35 + (0.65 * i) / 21
      som.somar(i * 0.041, 0.04, (t) => forca * filtro(ruido(), 320) * cair(t, 0.014))
    }
    const prato = [criarFiltro(0.7), criarFiltro(0.9)]
    som.somar(0.9, 0.6, (t) => {
      const x = ruido()
      return (0.9 * prato[0](x, 6200) + 0.5 * prato[1](x, 9500)) * cair(t, 0.13)
    })
    return som
  },
  vitoria() {
    const som = criarSom(2.5)
    const notas = [
      [0, 0.2, 523],
      [0.2, 0.2, 523],
      [0.4, 0.2, 659],
      [0.6, 0.24, 784],
      [0.84, 1.66, 1047],
    ]
    for (const [inicio, duracao, frequencia] of notas) {
      const meiaVida = duracao > 1 ? 0.5 : 0.2
      nota(som, inicio, duracao, frequencia, meiaVida)
      const oitava = oscilador(seno, frequencia / 2)
      som.somar(inicio, duracao, (t, u) => 0.35 * oitava(t, u) * cair(t, meiaVida))
    }
    return som
  },
  clique() {
    const som = criarSom(0.04)
    nota(som, 0, 0.04, 950, 0.007, seno)
    return som
  },
}

/** Pico de cada um, em dBFS. O alarme precisa vencer a conversa da sala, e o clique, sumir nela. */
const PICOS = {
  dado: -5,
  passo: -7,
  ampulheta: -10,
  tique: -7,
  alarme: -3,
  acerto: -6,
  erro: -7,
  todos: -5,
  vitoria: -5,
  clique: -21,
}

export const SONS = Object.keys(RECEITAS)

export function gerar(nome) {
  const { amostras } = RECEITAS[nome]()
  const pico = amostras.reduce((maior, x) => Math.max(maior, Math.abs(x)), 0)
  const ganho = 10 ** (PICOS[nome] / 20) / pico
  return emWav(amostras.map((x) => x * ganho))
}

/** Mono, 16 bits. */
function emWav(amostras) {
  const dados = amostras.length * 2
  const wav = Buffer.alloc(44 + dados)
  wav.write('RIFF', 0)
  wav.writeUInt32LE(36 + dados, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(TAXA, 24)
  wav.writeUInt32LE(TAXA * 2, 28)
  wav.writeUInt16LE(2, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(dados, 40)
  amostras.forEach((x, i) => wav.writeInt16LE(Math.round(x * 32767), 44 + i * 2))
  return wav
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const pasta = new URL('../public/sons/', import.meta.url)
  mkdirSync(pasta, { recursive: true })
  for (const nome of SONS) writeFileSync(new URL(`${nome}.wav`, pasta), gerar(nome))
  console.log(`${SONS.length} sons em public/sons/`)
}
