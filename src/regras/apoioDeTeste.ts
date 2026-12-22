import { reduzir } from './reduzir.ts'
import type { Acao, Partida, TimeId } from './tipos.ts'

/** Times de tamanhos diferentes, para o rodízio de mímicos aparecer nos testes. */
const JOGADORES: Record<TimeId, string[]> = {
  laranja: ['Ana', 'Marcos', 'Lu'],
  azul: ['Pedro', 'Bia'],
  verde: ['Caio', 'Rui', 'Nina', 'Davi', 'Iris'],
  rosa: ['Eva', 'Gil'],
}

/**
 * Partida rápida, esperando a categoria, com os peões nas casas dadas.
 * A ordem dos times é a das chaves, e a vez é do primeiro.
 */
export function partidaCom(
  posicoes: Partial<Record<TimeId, number>>,
  mudancas: Partial<Partida> = {},
): Partida {
  const ids = Object.keys(posicoes) as TimeId[]
  return congelar({
    tamanho: 'rapida',
    apimentado: false,
    times: ids.map((id) => ({
      id,
      nome: `Time ${id}`,
      jogadores: JOGADORES[id],
      proximoMimico: 0,
      posicao: posicoes[id] ?? 0,
    })),
    timeDaVez: ids[0],
    fase: 'categoria',
    rodada: null,
    movimento: null,
    vencedor: null,
    anterior: null,
    ...mudancas,
  })
}

/** Aplica as ações em ordem. Tudo é congelado: se o motor alterar o que recebeu, o teste quebra. */
export function jogar(partida: Partida, ...acoes: Acao[]): Partida {
  return acoes.reduce((atual, acao) => congelar(reduzir(atual, congelar(acao))), congelar(partida))
}

export const CATEGORIA: Acao = {
  tipo: 'DEFINIR_CATEGORIA',
  categoria: 'A',
  palavra: 'Correr',
  dado: 2,
}

/** A mesma situação, com outro número no dado da rodada. */
export function valendo(partida: Partida, dado: number): Partida {
  if (!partida.rodada) throw new Error('O dado só existe durante a rodada')
  return congelar({ ...partida, rodada: { ...partida.rodada, dado } })
}

/** Joga a rodada até a pergunta do resultado, com o tempo esgotado. */
export function ateAPergunta(partida: Partida): Partida {
  return jogar(partida, CATEGORIA, { tipo: 'COMECAR' }, { tipo: 'TEMPO_ESGOTADO' })
}

export function posicoes(partida: Partida) {
  return Object.fromEntries(partida.times.map((time) => [time.id, time.posicao]))
}

export function mimicosSeguintes(partida: Partida) {
  return Object.fromEntries(
    partida.times.map((time) => [time.id, time.jogadores[time.proximoMimico]]),
  )
}

export function congelar<T>(valor: T): T {
  if (typeof valor === 'object' && valor !== null && !Object.isFrozen(valor)) {
    Object.freeze(valor)
    Object.values(valor).forEach(congelar)
  }
  return valor
}

/** Gerador mulberry32, de 0 a quase 1: a mesma semente repete sempre a mesma sequência. */
export function criarGerador(semente: number): () => number {
  let estado = semente
  return () => {
    estado = (estado + 0x6d2b79f5) | 0
    let t = Math.imul(estado ^ (estado >>> 15), 1 | estado)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
