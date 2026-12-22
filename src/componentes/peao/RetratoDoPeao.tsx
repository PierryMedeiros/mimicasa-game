import type { TimeId } from '../../regras/tipos.ts'
import { Peao } from './Peao.tsx'

interface Props {
  time: TimeId
  altura: number
}

const LARGURA_DO_DESENHO = 115
const ALTURA_DO_DESENHO = 150

/** Peão sozinho, para cartões e textos. O nome do time sempre aparece ao lado. */
export function RetratoDoPeao({ time, altura }: Props) {
  return (
    <svg
      width={(altura * LARGURA_DO_DESENHO) / ALTURA_DO_DESENHO}
      height={altura}
      viewBox={`${-LARGURA_DO_DESENHO / 2} -138 ${LARGURA_DO_DESENHO} ${ALTURA_DO_DESENHO}`}
      style={{ flex: 'none' }}
      aria-hidden="true"
    >
      <Peao time={time} />
    </svg>
  )
}
