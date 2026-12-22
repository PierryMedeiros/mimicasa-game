import { buscarTime } from '../../../regras/seletores.ts'
import type { Partida, Rodada } from '../../../regras/tipos.ts'
import { NomeDoTime } from '../NomeDoTime.tsx'
import estilos from './Rodada.module.css'

interface Props {
  partida: Partida
  rodada: Rodada
  /** Quando o nome de quem faz a mímica já está no título. */
  soOsTimes?: boolean
}

/** Quem faz a mímica por cada time, ao lado da cor dele. */
export function Mimicos({ partida, rodada, soOsTimes = false }: Props) {
  return (
    <div className={estilos.mimicos}>
      {rodada.participantes.map(({ time, mimico }) => (
        <NomeDoTime
          key={time}
          time={buscarTime(partida, time)}
          texto={soOsTimes ? undefined : mimico}
          largura={360}
        />
      ))}
    </div>
  )
}
