import { ALTURA_DO_PALCO, LARGURA_DO_PALCO } from './escala.ts'
import { MetadeDaCortina } from './MetadeDaCortina.tsx'
import { SombraDaSanefa } from './SombraDaSanefa.tsx'

const CHAO = 960

/** Palco fechado, com um pedaço do chão à frente das cortinas. */
export function CortinasFechadas() {
  return (
    <>
      <rect
        y={CHAO}
        width={LARGURA_DO_PALCO}
        height={ALTURA_DO_PALCO - CHAO}
        fill="var(--palco-800)"
      />
      <MetadeDaCortina lado="esquerda" altura={CHAO} />
      <MetadeDaCortina lado="direita" altura={CHAO} />
      <SombraDaSanefa />
      <ellipse cx={LARGURA_DO_PALCO / 2} cy={1024} rx={640} ry={44} fill="var(--palco-600)" />
    </>
  )
}
