import { mimicosDaRodada, tipoDaRodada } from './seletores.ts'
import type { Acao, Categoria, Partida, TimeId } from './tipos.ts'

/**
 * Única porta de entrada das regras de `docs/regras.md`.
 * Ação fora de hora ou com valor impossível devolve a mesma partida, sem cópia.
 */
export function reduzir(partida: Partida, acao: Acao): Partida {
  switch (acao.tipo) {
    case 'DEFINIR_ORDEM':
      return definirOrdem(partida, acao.primeiro)
    case 'DEFINIR_CATEGORIA':
      return definirCategoria(partida, acao.categoria, acao.palavra)
    case 'COMECAR':
      return comecar(partida)
    case 'TEMPO_ESGOTADO':
      return esgotarTempo(partida)
    default:
      return partida
  }
}

function definirOrdem(partida: Partida, primeiro: TimeId): Partida {
  if (partida.fase !== 'ordem') return partida
  if (!partida.times.some((time) => time.id === primeiro)) return partida
  return { ...partida, timeDaVez: primeiro, fase: 'categoria' }
}

function definirCategoria(partida: Partida, categoria: Categoria, palavra: string): Partida {
  if (partida.fase !== 'categoria' || !palavraValida(palavra)) return partida
  return {
    ...partida,
    fase: 'carta',
    rodada: {
      tipo: tipoDaRodada(partida),
      categoria,
      palavra,
      participantes: mimicosDaRodada(partida),
      desempate: false,
    },
  }
}

function comecar(partida: Partida): Partida {
  if (partida.fase !== 'carta') return partida
  return { ...partida, fase: 'mimica' }
}

function esgotarTempo(partida: Partida): Partida {
  if (partida.fase !== 'mimica') return partida
  return { ...partida, fase: 'confirmacao' }
}

function palavraValida(palavra: string): boolean {
  return palavra.trim() !== ''
}
