import { useEffect, useRef, useState } from 'react'
import { Botao } from '../botao/Botao.tsx'
import estilos from './Confirmacao.module.css'

interface Props {
  /** Texto do botão que abre a pergunta. */
  pedido: string
  pergunta: string
  /** Texto do botão que executa. */
  confirmar: string
  aoConfirmar: () => void
}

/** A pergunta aparece no lugar do botão. Um `<dialog>` sairia da escala do palco. */
export function Confirmacao({ pedido, pergunta, confirmar, aoConfirmar }: Props) {
  const [perguntando, setPerguntando] = useState(false)
  const jaPerguntou = useRef(false)
  const foco = useRef<HTMLButtonElement>(null)

  // O botão apertado some da tela, então o foco passa para o que entrou no lugar dele.
  useEffect(() => {
    if (jaPerguntou.current) foco.current?.focus()
  }, [perguntando])

  function perguntar(abrir: boolean) {
    jaPerguntou.current = true
    setPerguntando(abrir)
  }

  if (!perguntando) {
    return (
      <Botao key="pedido" ref={foco} aoApertar={() => perguntar(true)}>
        {pedido}
      </Botao>
    )
  }

  return (
    <div className={estilos.pergunta}>
      <p role="alert">{pergunta}</p>
      <Botao key="nao" ref={foco} aoApertar={() => perguntar(false)}>
        Não
      </Botao>
      <Botao
        aoApertar={() => {
          aoConfirmar()
          perguntar(false)
        }}
      >
        {confirmar}
      </Botao>
    </div>
  )
}
