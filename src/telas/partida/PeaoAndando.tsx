import { Dado } from '../../componentes/dado/Dado.tsx'
import { RetratoDoPeao } from '../../componentes/peao/RetratoDoPeao.tsx'
import { buscarTime } from '../../regras/seletores.ts'
import type { Movimento, Partida } from '../../regras/tipos.ts'
import { NomeDoTime } from './NomeDoTime.tsx'
import estilos from './Painel.module.css'
import { quantasCasas } from './textos.ts'

interface Props {
  partida: Partida
  movimento: Movimento
  /** O dado já parou. */
  andando: boolean
  aoPararODado: () => void
}

const FACES = [1, 2, 3, 4, 5, 6]

/** Fase `movimento`. Sem botão: o peão anda sozinho. */
export function PeaoAndando({ partida, movimento, andando, aoPararODado }: Props) {
  return (
    <>
      <NomeDoTime time={buscarTime(partida, movimento.time)} />
      <h1 className={estilos.mimico} style={{ fontSize: 80 }}>
        Acertou!
      </h1>
      <div className={estilos.destaque}>
        <Dado faces={FACES} face={movimento.dado} tamanho={280} aoParar={aoPararODado} />
        <p className={estilos.categoria} style={{ minHeight: 60 }}>
          {andando && `Anda ${quantasCasas(movimento.para - movimento.de)}`}
        </p>
      </div>
      <RetratoDoPeao time={movimento.time} altura={200} />
    </>
  )
}
