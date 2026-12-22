import { useLayoutEffect, useRef } from 'react'
import estilos from './TextoAjustado.module.css'

interface Props {
  texto: string
  /** Tamanho da letra quando o texto cabe. */
  tamanho: number
  /** Se nem neste tamanho couber em uma linha, o texto quebra. */
  menor?: number
  /** Largura disponível, em pixels do palco. */
  largura: number
}

/** Nada no palco pode ser menor que isso. */
const MENOR_TEXTO = 28

/** Diminui até caber em uma linha, sem ficar ilegível do sofá. */
export function TextoAjustado({ texto, tamanho, menor = MENOR_TEXTO, largura }: Props) {
  const caixa = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    let naTela = true
    function ajustar() {
      const elemento = caixa.current
      if (!elemento || !naTela) return
      elemento.style.maxWidth = 'none'
      elemento.style.whiteSpace = 'nowrap'
      elemento.style.fontSize = `${tamanho}px`
      const cabe = Math.floor((tamanho * largura) / elemento.offsetWidth)
      elemento.style.fontSize = `${Math.min(tamanho, Math.max(menor, cabe))}px`
      if (cabe >= menor) return
      elemento.style.maxWidth = `${largura}px`
      elemento.style.whiteSpace = 'normal'
    }
    ajustar()
    // A largura muda quando a fonte do jogo termina de carregar.
    void document.fonts.ready.then(ajustar)
    return () => {
      naTela = false
    }
  }, [texto, tamanho, menor, largura])

  return (
    <span ref={caixa} className={estilos.texto}>
      {texto}
    </span>
  )
}
