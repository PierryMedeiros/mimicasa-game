import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import estilos from './Rodada.module.css'

interface Props {
  esgotado: boolean
  children: ReactNode
}

const TREMOR = { x: [0, -14, 12, -8, 5, 0] }
const DURACAO = 0.5

/** Pergunta do resultado. Se o tempo acabou, a tela treme de leve e "Tempo!" cai. */
export function FimDoTempo({ esgotado, children }: Props) {
  const parado = useReducedMotion()
  return (
    <motion.div
      className={estilos.centro}
      animate={esgotado && !parado ? TREMOR : undefined}
      transition={{ duration: DURACAO }}
    >
      {esgotado && (
        <motion.p
          className={estilos.tempo}
          initial={parado ? false : { y: -320, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: DURACAO, ease: [0.3, 1.4, 0.6, 1] }}
        >
          Tempo!
        </motion.p>
      )}
      {children}
    </motion.div>
  )
}
