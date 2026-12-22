import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect, useEffectEvent } from 'react'
import type { TimeId } from '../../regras/tipos.ts'
import { ALTURA_DO_PEAO } from '../peao/medidas.ts'
import { RetratoDoPeao } from '../peao/RetratoDoPeao.tsx'
import type { Lugar } from './lugares.ts'
import estilos from './Peoes.module.css'
import {
  casasPisadas,
  duracaoDoPasseio,
  quadroDoDeslize,
  quadroDoPulo,
  type Quadro,
} from './pulo.ts'

interface Props {
  time: TimeId
  lugar: Lugar
  /** Um lugar por casa, a partir de onde ele está. Enquanto existe, o peão anda. */
  passeio?: Lugar[]
  alturaDoPulo: number
  /** Recebe em quantas casas ele já pisou. Deslizando, só avisa na última. */
  aoPisar: (casas: number) => void
  aoChegar: () => void
}

const DURACAO_DO_DESLIZE = 0.6
const DURACAO_DA_ARRUMACAO = 0.3
/** Quem anda passa na frente de todos. */
const NA_FRENTE = 2000

export function PeaoNoTabuleiro({ time, lugar, passeio, alturaDoPulo, aoPisar, aoChegar }: Props) {
  const semPular = useReducedMotion()
  const x = useMotionValue(lugar.x)
  const chao = useMotionValue(lugar.y)
  const pes = useMotionValue(lugar.y)
  const scaleX = useMotionValue(lugar.escala)
  const scaleY = useMotionValue(lugar.escala)
  const chegar = useEffectEvent(aoChegar)
  const pisar = useEffectEvent(aoPisar)

  const desenhar = useEffectEvent((quadro: Quadro) => {
    x.set(quadro.x)
    chao.set(quadro.y)
    pes.set(quadro.y - quadro.altura)
    scaleX.set(quadro.escalaX)
    scaleY.set(quadro.escalaY)
  })

  useEffect(() => {
    if (!passeio) return
    const duracao = duracaoDoPasseio(passeio)
    let pisadas = 0
    const animacao = semPular
      ? animate(0, 1, {
          duration: DURACAO_DO_DESLIZE,
          ease: 'easeInOut',
          onUpdate: (progresso) => desenhar(quadroDoDeslize(passeio, progresso)),
          onComplete() {
            pisar(passeio.length - 1)
            chegar()
          },
        })
      : animate(0, duracao, {
          duration: duracao / 1000,
          ease: 'linear',
          onUpdate(ms) {
            desenhar(quadroDoPulo(passeio, alturaDoPulo, ms))
            const agora = casasPisadas(passeio, ms)
            if (agora > pisadas) pisar(agora)
            pisadas = agora
          },
          onComplete: () => chegar(),
        })
    // Parada no meio, a animação não avisa que chegou.
    return () => animacao.stop()
  }, [passeio, semPular, alturaDoPulo])

  // Quem está parado abre espaço quando alguém chega ou sai da casa.
  const parado = !passeio
  useEffect(() => {
    if (!parado) return
    const saida = { x: x.get(), y: chao.get(), escala: scaleX.get() }
    const chegada = { x: lugar.x, y: lugar.y, escala: lugar.escala }
    const animacao = animate(0, 1, {
      duration: semPular ? 0 : DURACAO_DA_ARRUMACAO,
      onUpdate: (progresso) => desenhar(quadroDoDeslize([saida, chegada], progresso)),
    })
    return () => animacao.stop()
  }, [parado, semPular, lugar.x, lugar.y, lugar.escala, x, chao, scaleX])

  const camada = passeio ? NA_FRENTE : Math.round(lugar.y)
  return (
    <>
      <motion.div
        className={estilos.sombra}
        style={{ x, y: chao, scale: scaleX, zIndex: camada }}
      />
      <motion.div
        className={estilos.peao}
        style={{ x, y: pes, scaleX, scaleY, zIndex: camada }}
        data-peao={time}
      >
        <RetratoDoPeao time={time} altura={ALTURA_DO_PEAO} semSombra />
      </motion.div>
    </>
  )
}
