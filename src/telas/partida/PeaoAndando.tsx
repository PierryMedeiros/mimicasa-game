import { useEffect, useEffectEvent } from 'react'
import { Dado } from '../../componentes/dado/Dado.tsx'
import { RetratoDoPeao } from '../../componentes/peao/RetratoDoPeao.tsx'
import { buscarTime } from '../../regras/seletores.ts'
import type { Movimento, Partida } from '../../regras/tipos.ts'
import { NomeDoTime } from './NomeDoTime.tsx'
import estilos from './Painel.module.css'
import { quantasCasas } from './textos.ts'
import { UltimoResultado } from './UltimoResultado.tsx'

interface Props {
  partida: Partida
  movimento: Movimento
  aoComecarAAndar: () => void
}

/** Tempo para a tela anterior sair, e a sala ler o painel e olhar para o tabuleiro. */
const PAUSA_EM_MS = 1300

/** Fase `movimento`. Sem botão: o peão anda sozinho o que o dado já tinha mostrado. */
export function PeaoAndando({ partida, movimento, aoComecarAAndar }: Props) {
  const andar = useEffectEvent(aoComecarAAndar)
  useEffect(() => {
    const pausa = setTimeout(() => andar(), PAUSA_EM_MS)
    return () => clearTimeout(pausa)
  }, [])

  // A rodada era de outro time.
  const ganhouAVez = partida.anterior?.timeDaVez !== movimento.time

  return (
    <>
      <NomeDoTime time={buscarTime(partida, movimento.time)} />
      <h1 className={estilos.mimico} style={{ fontSize: 80 }}>
        Acertou!
      </h1>
      {ganhouAVez && <p className={estilos.aviso}>e ganha a vez</p>}
      <div className={estilos.destaque}>
        <Dado faces={[movimento.dado]} face={movimento.dado} tamanho={220} />
        <p className={estilos.categoria}>Anda {quantasCasas(movimento.para - movimento.de)}</p>
      </div>
      <RetratoDoPeao time={movimento.time} altura={200} />
      <UltimoResultado partida={partida} />
    </>
  )
}
