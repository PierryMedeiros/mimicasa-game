import { buscarTime, proximoAJogar } from '../../regras/seletores.ts'
import type { Partida } from '../../regras/tipos.ts'
import estilos from './Painel.module.css'
import { comTime } from './textos.ts'

/** Quem se prepara para jogar, se a vez passar. */
export function Depois({ partida }: { partida: Partida }) {
  const { time, mimico } = proximoAJogar(partida)
  return (
    <p className={estilos.depois}>
      Depois: {mimico}, do {comTime(buscarTime(partida, time).nome)}
    </p>
  )
}
