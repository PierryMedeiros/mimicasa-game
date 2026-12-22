import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect, useEffectEvent, useState } from 'react'
import { FaceDoDado } from './FaceDoDado.tsx'
import { quadroDoGiro, TROCAS_DE_FACE } from './giro.ts'

interface Props {
  /** Todas as faces, para passarem enquanto ele gira. */
  faces: readonly (string | number)[]
  /** A face em que ele para. */
  face: string | number
  tamanho: number
  /** Sem isso, o dado aparece já parado. */
  aoParar?: () => void
}

const DURACAO = 1
/** Para quem prefere menos movimento, a face só fica na tela por um instante. */
const DURACAO_SEM_GIRAR = 0.5

/** Gira uma vez, ao entrar na tela. Para girar de novo, troque a `key`. */
export function Dado({ faces, face, tamanho, aoParar }: Props) {
  const gira = aoParar !== undefined
  const semGirar = useReducedMotion()
  const [troca, setTroca] = useState(gira && !semGirar ? 0 : TROCAS_DE_FACE)
  const rotate = useMotionValue(0)
  const scale = useMotionValue(1)
  const avisar = useEffectEvent(() => aoParar?.())

  useEffect(() => {
    if (!gira) {
      // Quem pula os dados no meio do giro vê todos parados e em pé.
      rotate.set(0)
      scale.set(1)
      return
    }
    const animacao = animate(0, 1, {
      duration: semGirar ? DURACAO_SEM_GIRAR : DURACAO,
      ease: 'linear',
      onUpdate(progresso) {
        if (semGirar) return
        const quadro = quadroDoGiro(progresso)
        rotate.set(quadro.graus)
        scale.set(quadro.escala)
        setTroca(quadro.troca)
      },
      onComplete: () => avisar(),
    })
    return () => animacao.stop()
  }, [gira, semGirar, rotate, scale])

  const parou = !gira || troca === TROCAS_DE_FACE
  // As faces que passam terminam em uma diferente da que fica, para dar para ver que parou.
  const passando = faces[(faces.indexOf(face) + TROCAS_DE_FACE - troca) % faces.length]

  return (
    <motion.svg
      width={tamanho}
      height={tamanho}
      viewBox="-53 -53 106 106"
      style={{ rotate, scale, flex: 'none', overflow: 'visible' }}
      role="img"
      aria-label={parou ? `Dado: ${face}` : 'Dado girando'}
    >
      <FaceDoDado face={String(parou ? face : passando)} tamanho={100} />
    </motion.svg>
  )
}
