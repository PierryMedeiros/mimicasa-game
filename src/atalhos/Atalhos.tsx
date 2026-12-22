import { useEffect, useEffectEvent, useState, type MouseEvent, type ReactNode } from 'react'
import { criarCentral } from './central.ts'
import { ContextoDosAtalhos } from './contexto.ts'
import { teclaApertada } from './regras.ts'
import { alternarTelaCheia } from './telaCheia.ts'

interface Props {
  /** Cada tecla ou clique que faz alguma coisa. */
  aoAgir: () => void
  children: ReactNode
}

/** O que responde a um clique. Clicar no rótulo de uma opção também clica nela. */
const CLICAVEIS = 'button, input[type="radio"]'

/** Único ouvinte de teclado do jogo. */
export function Atalhos({ aoAgir, children }: Props) {
  const [central] = useState(criarCentral)
  const agir = useEffectEvent(aoAgir)

  useEffect(() => {
    function aoApertar(evento: KeyboardEvent) {
      segurarEspaco(evento)
      const tecla = teclaApertada(evento, digitando(evento.target))
      if (!tecla || central.bloqueada()) return
      const acao = tecla === 'F' ? alternarTelaCheia : central.acaoDe(tecla)
      if (!acao) return
      agir()
      acao()
    }

    window.addEventListener('keydown', aoApertar)
    window.addEventListener('keyup', segurarEspaco)
    return () => {
      window.removeEventListener('keydown', aoApertar)
      window.removeEventListener('keyup', segurarEspaco)
    }
  }, [central])

  function aoClicar(evento: MouseEvent) {
    if (central.bloqueada()) {
      evento.preventDefault()
      evento.stopPropagation()
    } else if (evento.target instanceof Element && evento.target.closest(CLICAVEIS)) {
      aoAgir()
    }
  }

  return (
    <ContextoDosAtalhos value={central.controle}>
      <div onClickCapture={aoClicar}>{children}</div>
    </ContextoDosAtalhos>
  )
}

/** Espaço é sempre a ação principal da tela, e não um clique no botão que está com o foco. */
function segurarEspaco(evento: KeyboardEvent) {
  if (evento.key === ' ' && !digitando(evento.target)) evento.preventDefault()
}

function digitando(alvo: EventTarget | null): boolean {
  return alvo instanceof HTMLInputElement && alvo.type === 'text'
}
