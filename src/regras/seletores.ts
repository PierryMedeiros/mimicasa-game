import { casaFinal, tipoDaCasa } from './tabuleiros.ts'
import type { Movimento, Participante, Partida, Time, TimeId, TipoDeRodada } from './tipos.ts'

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

/** O time da vez está no Fim e vence a partida se acertar primeiro. */
export function valeVitoria(partida: Partida): boolean {
  const { id, posicao } = buscarTime(partida, partida.timeDaVez)
  // Se ele ficou fora do desempate, ninguém pode vencer nesta rodada.
  return (
    posicao === casaFinal(partida.tamanho) &&
    mimicosDaRodada(partida).some(({ time }) => time === id)
  )
}

/** Número do time nos botões: o da ordem do cadastro, o mesmo a partida inteira. */
export function numeroDoTime(partida: Partida, id: TimeId): number {
  return partida.times.findIndex((time) => time.id === id) + 1
}

/** Quem faz a próxima mímica se a vez passar ao fim desta rodada. */
export function proximoAJogar(partida: Partida): Participante {
  const time = timeDepoisDaVez(partida)
  // Em "Todos jogam", o mímico atual desse time já está atuando e vai dar lugar ao seguinte.
  const avanco = tipoDaRodada(partida) === 'todos' ? 1 : 0
  const mimico = time.jogadores[(time.proximoMimico + avanco) % time.jogadores.length]
  return { time: time.id, mimico }
}

/** Casas por onde o peão passa, da seguinte até a de chegada. */
export function casasDoCaminho({ de, para }: Movimento): number[] {
  return Array.from({ length: para - de }, (_, i) => de + i + 1)
}
