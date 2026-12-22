import { LARGURA_DO_PALCO } from './escala.ts'
import { FORMAS_DOS_GOMOS } from './sanefa.ts'

/** Sanefa do topo do palco. */
export function Cortina() {
  return (
    <>
      {FORMAS_DOS_GOMOS.map((forma, i) => (
        <path
          key={forma}
          d={forma}
          fill={i % 2 === 0 ? 'var(--cortina)' : 'var(--cortina-escura)'}
        />
      ))}
      <rect width={LARGURA_DO_PALCO} height={14} fill="var(--luz)" />
    </>
  )
}
