import { tipoDaCasa } from './tabuleiros.ts'
import type { Participante, Partida, Time, TimeId, TipoDeRodada } from './tipos.ts'

export function buscarTime(partida: Partida, id: TimeId): Time {
  const time = partida.times.find((candidato) => candidato.id === id)
  if (!time) throw new Error(`O time ${id} não está na partida`)
  return time
}

/** Próximo time na ordem do cadastro, em círculo. */
export function timeDepoisDaVez(partida: Partida): Time {
  const daVez = partida.times.findIndex((time) => time.id === partida.timeDaVez)
  return partida.times[(daVez + 1) % partida.times.length]
}

/** Depende só da casa onde está o peão do time da vez. */
export function tipoDaRodada(partida: Partida): TipoDeRodada {
  const { posicao } = buscarTime(partida, partida.timeDaVez)
  return tipoDaCasa(partida.tamanho, posicao) === 'comum' ? 'normal' : 'todos'
}

/** Quem faz a mímica agora. Vale também antes de a categoria ser definida. */
export function mimicosDaRodada(partida: Partida): Participante[] {
  if (partida.rodada) return partida.rodada.participantes

  const times =
    tipoDaRodada(partida) === 'todos' ? partida.times : [buscarTime(partida, partida.timeDaVez)]
  return times.map((time) => ({ time: time.id, mimico: time.jogadores[time.proximoMimico] }))
}
