import { useLayoutEffect, useRef } from 'react'
import estilos from './TextoAjustado.module.css'

interface Props {
  texto: string
  /** Tamanho da letra quando o texto cabe. */
  tamanho: number
  /** Largura disponível, em pixels do palco. */
  largura: number
}

/** Uma linha só, que diminui até caber na largura. */
export function TextoAjustado({ texto, tamanho, largura }: Props) {
  const linha = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    let naTela = true
    function ajustar() {
      const elemento = linha.current
      if (!elemento || !naTela) return
      elemento.style.fontSize = `${tamanho}px`
      const sobra = largura / elemento.offsetWidth
      if (sobra < 1) elemento.style.fontSize = `${Math.floor(tamanho * sobra)}px`
    }
    ajustar()
    // A largura muda quando a fonte do jogo termina de carregar.
    void document.fonts.ready.then(ajustar)
    return () => {
      naTela = false
    }
  }, [texto, tamanho, largura])

  return (
    <span ref={linha} className={estilos.linha}>
      {texto}
    </span>
  )
}
