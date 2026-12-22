import { casaFinal } from '../../regras/tabuleiros.ts'
import type { Tamanho } from '../../regras/tipos.ts'

interface Medidas {
  linhas: number
  /** Distância entre o meio de uma linha e o da seguinte. */
  passo: number
  /** Altura da primeira linha, a de baixo. */
  yDaBase: number
  /** Onde as retas terminam e as curvas começam. */
  xEsquerdo: number
  xDireito: number
  /** Largura da faixa. */
  faixa: number
}

export interface Centro {
  x: number
  y: number
  /** Direção de quem anda, em graus: 0 é para a direita, e -90 é para cima. */
  angulo: number
}

/** Tabela de docs/design-artistico.md, em pixels do palco. */
export const MEDIDAS: Readonly<Record<Tamanho, Medidas>> = {
  completa: { linhas: 5, passo: 198, yDaBase: 950, xEsquerdo: 190, xDireito: 1180, faixa: 104 },
  media: { linhas: 4, passo: 256, yDaBase: 940, xEsquerdo: 232, xDireito: 1140, faixa: 128 },
  rapida: { linhas: 3, passo: 350, yDaBase: 915, xEsquerdo: 296, xDireito: 1076, faixa: 156 },
}

/** Início e Fim ficam perto das pontas, para o círculo cobrir o acabamento da faixa. */
const RECUO_DAS_PONTAS = 0.25

/** Desenho do meio da faixa: retas que vão e voltam, ligadas por semicírculos. */
export function caminhoDaTrilha(tamanho: Tamanho): string {
  const { linhas, passo, yDaBase, xEsquerdo, xDireito } = MEDIDAS[tamanho]
  const raio = passo / 2
  let caminho = `M${xEsquerdo} ${yDaBase}`
  for (let linha = 0; linha < linhas; linha++) {
    const ida = linha % 2 === 0
    const x = ida ? xDireito : xEsquerdo
    caminho += `H${x}`
    if (linha < linhas - 1) {
      caminho += `A${raio} ${raio} 0 0 ${ida ? 0 : 1} ${x} ${yDaBase - (linha + 1) * passo}`
    }
  }
  return caminho
}

export function comprimentoDaTrilha(tamanho: Tamanho): number {
  const { linhas } = MEDIDAS[tamanho]
  const { reta, curva } = pedacos(tamanho)
  return reta * linhas + curva * (linhas - 1)
}

export function comprimentoDeUmaCasa(tamanho: Tamanho): number {
  return comprimentoDaTrilha(tamanho) / (casaFinal(tamanho) + 1)
}

export function centroDaCasa(tamanho: Tamanho, casa: number): Centro {
  const fim = casaFinal(tamanho)
  const casas =
    casa === 0 ? RECUO_DAS_PONTAS : casa === fim ? fim + 1 - RECUO_DAS_PONTAS : casa + 0.5
  return pontoDaTrilha(tamanho, casas * comprimentoDeUmaCasa(tamanho))
}

function pedacos(tamanho: Tamanho) {
  const { passo, xEsquerdo, xDireito } = MEDIDAS[tamanho]
  return { reta: xDireito - xEsquerdo, curva: (Math.PI * passo) / 2 }
}

function pontoDaTrilha(tamanho: Tamanho, distancia: number): Centro {
  const { linhas, passo, yDaBase, xEsquerdo, xDireito } = MEDIDAS[tamanho]
  const { reta, curva } = pedacos(tamanho)
  const raio = passo / 2

  const linha = Math.min(Math.floor(distancia / (reta + curva)), linhas - 1)
  const naLinha = distancia - linha * (reta + curva)
  const ida = linha % 2 === 0
  const sentido = ida ? 1 : -1
  const y = yDaBase - linha * passo

  if (naLinha <= reta) {
    return { x: (ida ? xEsquerdo : xDireito) + sentido * naLinha, y, angulo: ida ? 0 : 180 }
  }

  const giro = (naLinha - reta) / raio
  const graus = (giro * 180) / Math.PI
  return {
    x: (ida ? xDireito : xEsquerdo) + sentido * raio * Math.sin(giro),
    y: y - raio + raio * Math.cos(giro),
    angulo: ida ? -graus : 180 + graus,
  }
}
