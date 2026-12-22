import { useIsPresent } from 'motion/react'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { continuar, parado, pausar, restanteEm } from './relogio.ts'

interface Opcoes {
  /** Em milissegundos. Só vale o primeiro: para outro tempo, troque a `key`. */
  total: number
  correndo: boolean
  aoEsgotar: () => void
}

/** Devolve quanto falta, em milissegundos. A tela que está saindo congela no valor em que parou. */
export function useRelogio({ total, correndo, aoEsgotar }: Opcoes): number {
  const [restante, setRestante] = useState(total)
  const relogio = useRef(parado(total))
  const acabou = useRef(false)
  const esgotar = useEffectEvent(aoEsgotar)
  const naTela = useIsPresent()
  const anda = correndo && naTela

  useEffect(() => {
    if (!anda || acabou.current) return
    relogio.current = continuar(relogio.current, performance.now())
    let quadro = 0
    let espera = 0

    /** Devolve se ainda falta tempo. */
    function conferir() {
      const falta = restanteEm(relogio.current, performance.now())
      setRestante(falta)
      if (falta > 0) return true
      if (!acabou.current) {
        acabou.current = true
        esgotar()
      }
      return false
    }
    function desenhar() {
      if (conferir()) quadro = requestAnimationFrame(desenhar)
    }
    // Com a aba escondida não há quadros, e é este aviso que encerra o tempo.
    function encerrar() {
      if (conferir()) espera = window.setTimeout(encerrar, 20)
    }

    quadro = requestAnimationFrame(desenhar)
    espera = window.setTimeout(encerrar, relogio.current.restante)
    return () => {
      cancelAnimationFrame(quadro)
      clearTimeout(espera)
      relogio.current = pausar(relogio.current, performance.now())
    }
  }, [anda])

  return restante
}
