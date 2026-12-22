import type { Tamanho, TimeId } from '../../regras/tipos.ts'
import { centroDaCasa, MEDIDAS } from './geometria.ts'

/** Onde ficam os pés do peão, e a escala do desenho dele. */
export interface Lugar {
  x: number
  y: number
  escala: number
}

export interface PeaoNaCasa {
  id: TimeId
  casa: number
}

/** Para 1, 2, 3 e 4 peões na mesma casa. Posições em metades da largura da faixa. */
const ARRUMACOES = [
  { escala: 1.12, posicoes: [[0, 0.5]] },
  {
    escala: 0.86,
    posicoes: [
      [-0.48, 0.55],
      [0.48, 0.55],
    ],
  },
  {
    escala: 0.72,
    posicoes: [
      [-0.55, 0.1],
      [0.55, 0.1],
      [0, 0.9],
    ],
  },
  {
    escala: 0.72,
    posicoes: [
      [-0.55, 0.05],
      [0.55, 0.05],
      [-0.55, 0.95],
      [0.55, 0.95],
    ],
  },
]

/** Meia faixa em que o peão tem o tamanho original do desenho. */
const MEIA_FAIXA_DO_DESENHO = 50

/** Lugar de um peão sozinho na casa. */
export function lugarSozinho(tamanho: Tamanho, casa: number): Lugar {
  return lugarNoGrupo(tamanho, casa, 1, 0)
}

export function lugaresDosPeoes(
  tamanho: Tamanho,
  peoes: PeaoNaCasa[],
): Partial<Record<TimeId, Lugar>> {
  return Object.fromEntries(
    peoes.map(({ id, casa }) => {
      const grupo = peoes.filter((outro) => outro.casa === casa)
      const vez = grupo.findIndex((outro) => outro.id === id)
      return [id, lugarNoGrupo(tamanho, casa, grupo.length, vez)]
    }),
  )
}

function lugarNoGrupo(tamanho: Tamanho, casa: number, quantos: number, vez: number): Lugar {
  const { x, y } = centroDaCasa(tamanho, casa)
  const meiaFaixa = MEDIDAS[tamanho].faixa / 2
  const { escala, posicoes } = ARRUMACOES[quantos - 1]
  const [dx, dy] = posicoes[vez]
  return {
    x: x + dx * meiaFaixa,
    y: y + dy * meiaFaixa,
    escala: (escala * meiaFaixa) / MEIA_FAIXA_DO_DESENHO,
  }
}
