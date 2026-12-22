import { motion, useReducedMotion } from 'motion/react'
import { memo } from 'react'
import estilos from './Cronometro.module.css'

interface Props {
  /** Como "1:04". */
  texto: string
  acabando: boolean
}

/** Só redesenha quando o texto muda, e não a cada quadro. */
export const Cronometro = memo(function Cronometro({ texto, acabando }: Props) {
  const semPulsar = useReducedMotion()
  const pulsa = acabando && !semPulsar
  return (
    // `timer` não é lido em voz alta a cada segundo.
    <div role="timer" className={`${estilos.cronometro} ${acabando ? estilos.acabando : ''}`}>
      <motion.span
        key={pulsa ? texto : 'calmo'}
        className={estilos.digitos}
        initial={pulsa ? { scale: 1.1 } : false}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4 }}
        aria-label={texto}
      >
        {[...texto].map((letra, i) => (
          <span key={i} className={letra === ':' ? estilos.pontos : estilos.digito}>
            {letra}
          </span>
        ))}
      </motion.span>
    </div>
  )
})
