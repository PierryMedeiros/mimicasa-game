import type { TimeId } from '../../regras/tipos.ts'
import { ALTURA_DO_PEAO, LARGURA_DO_PEAO } from './medidas.ts'
import { Peao } from './Peao.tsx'

interface Props {
  time: TimeId
  altura: number
  semSombra?: boolean
}

/** Peão sozinho, para cartões e textos. O nome do time sempre aparece ao lado. */
export function RetratoDoPeao({ time, altura, semSombra }: Props) {
  return (
    <svg
      width={(altura * LARGURA_DO_PEAO) / ALTURA_DO_PEAO}
      height={altura}
      viewBox={`${-LARGURA_DO_PEAO / 2} -138 ${LARGURA_DO_PEAO} ${ALTURA_DO_PEAO}`}
      style={{ flex: 'none' }}
      aria-hidden="true"
    >
      <Peao time={time} semSombra={semSombra} />
    </svg>
  )
}
