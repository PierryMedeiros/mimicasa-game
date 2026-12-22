import { LARGURA_DO_PALCO } from './escala.ts'

const GOMOS = 16
const LARGURA_DO_GOMO = LARGURA_DO_PALCO / GOMOS

/** Sanefa do topo do palco. */
export function Cortina() {
  return (
    <>
      {Array.from({ length: GOMOS }, (_, i) => (
        <path
          key={i}
          d={`M${i * LARGURA_DO_GOMO} 0h${LARGURA_DO_GOMO}v34a60 44 0 0 1-${LARGURA_DO_GOMO} 0z`}
          fill={i % 2 === 0 ? 'var(--cortina)' : 'var(--cortina-escura)'}
        />
      ))}
      <rect width={LARGURA_DO_PALCO} height={14} fill="var(--luz)" />
    </>
  )
}
