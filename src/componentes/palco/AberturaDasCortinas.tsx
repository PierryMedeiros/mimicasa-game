import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useEffectEvent } from 'react'
import { Cortina } from './Cortina.tsx'
import { ALTURA_DO_PALCO, LARGURA_DO_PALCO } from './escala.ts'
import estilos from './AberturaDasCortinas.module.css'
import { MetadeDaCortina } from './MetadeDaCortina.tsx'
import { SombraDaSanefa } from './SombraDaSanefa.tsx'

const ABERTURA = { duration: 1.2, ease: [0.6, 0, 0.3, 1] } as const

/** Cobre a cena e corre para os lados, uma vez só. */
export function AberturaDasCortinas({ aoAbrir }: { aoAbrir: () => void }) {
  const semMover = useReducedMotion()
  const abrir = useEffectEvent(aoAbrir)

  useEffect(() => {
    if (semMover) abrir()
  }, [semMover])

  if (semMover) return null
  return (
    <svg
      className={estilos.abertura}
      viewBox={`0 0 ${LARGURA_DO_PALCO} ${ALTURA_DO_PALCO}`}
      aria-hidden="true"
    >
      <motion.g
        initial={{ x: 0 }}
        animate={{ x: -LARGURA_DO_PALCO / 2 }}
        transition={ABERTURA}
        onAnimationComplete={aoAbrir}
      >
        <MetadeDaCortina lado="esquerda" altura={ALTURA_DO_PALCO} />
      </motion.g>
      <motion.g initial={{ x: 0 }} animate={{ x: LARGURA_DO_PALCO / 2 }} transition={ABERTURA}>
        <MetadeDaCortina lado="direita" altura={ALTURA_DO_PALCO} />
      </motion.g>
      <SombraDaSanefa />
      <Cortina />
    </svg>
  )
}
