import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useEffectEvent } from 'react'
import { Cortina } from './Cortina.tsx'
import estilos from './CortinasEmCena.module.css'
import { ALTURA_DO_PALCO, LARGURA_DO_PALCO } from './escala.ts'
import { MetadeDaCortina } from './MetadeDaCortina.tsx'
import { SombraDaSanefa } from './SombraDaSanefa.tsx'

interface Props {
  movimento: 'abrir' | 'fechar'
  /** Avisa uma vez só, quando as metades param. */
  aoTerminar: () => void
}

const SUAVE = [0.6, 0, 0.3, 1] as const
const TEMPO = {
  abrir: { duration: 1.2, ease: SUAVE },
  fechar: { duration: 0.9, ease: SUAVE },
}

/** As duas metades cobrem a cena inteira e correm para os lados, ou o contrário. */
export function CortinasEmCena({ movimento, aoTerminar }: Props) {
  const semMover = useReducedMotion()
  const terminar = useEffectEvent(aoTerminar)

  useEffect(() => {
    if (semMover) terminar()
  }, [semMover])

  if (semMover) return null
  /** `lado` é -1 para a metade da esquerda e 1 para a da direita. */
  const corrida = (lado: number) => {
    const fora = { x: (lado * LARGURA_DO_PALCO) / 2 }
    const dentro = { x: 0 }
    const abre = movimento === 'abrir'
    return {
      initial: abre ? dentro : fora,
      animate: abre ? fora : dentro,
      transition: TEMPO[movimento],
    }
  }
  return (
    <svg
      className={estilos.cortinas}
      viewBox={`0 0 ${LARGURA_DO_PALCO} ${ALTURA_DO_PALCO}`}
      aria-hidden="true"
    >
      <motion.g {...corrida(-1)} onAnimationComplete={aoTerminar}>
        <MetadeDaCortina lado="esquerda" altura={ALTURA_DO_PALCO} />
      </motion.g>
      <motion.g {...corrida(1)}>
        <MetadeDaCortina lado="direita" altura={ALTURA_DO_PALCO} />
      </motion.g>
      <SombraDaSanefa />
      <Cortina />
    </svg>
  )
}
