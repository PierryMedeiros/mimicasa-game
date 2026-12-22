import { FORMAS_DOS_GOMOS } from './sanefa.ts'

/** Separa a sanefa da cortina, que tem as mesmas cores. */
export function SombraDaSanefa() {
  return (
    <path
      d={FORMAS_DOS_GOMOS.join('')}
      transform="translate(0 14)"
      fill="var(--palco-900)"
      opacity={0.45}
    />
  )
}
