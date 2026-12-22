import { motion } from 'motion/react'
import type { Tamanho } from '../../regras/tipos.ts'
import { Casa } from './Casa.tsx'

interface Props {
  tamanho: Tamanho
  casa: number
  aoApagar: () => void
}

/** A casa de chegada pisca uma vez. */
export function CasaAcesa({ tamanho, casa, aoApagar }: Props) {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 0.3 }}
      onAnimationComplete={aoApagar}
    >
      <Casa tamanho={tamanho} casa={casa} cor="var(--luz)" />
    </motion.g>
  )
}
