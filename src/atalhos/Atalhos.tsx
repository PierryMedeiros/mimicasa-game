import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { criarCentral } from './central.ts'
import { ContextoDosAtalhos } from './contexto.ts'
import { teclaApertada } from './regras.ts'
import { alternarTelaCheia } from './telaCheia.ts'

/** Único ouvinte de teclado do jogo. */
export function Atalhos({ children }: { children: ReactNode }) {
  const [central] = useState(criarCentral)

  useEffect(() => {
    function aoApertar(evento: KeyboardEvent) {
      segurarEspaco(evento)
      const tecla = teclaApertada(evento, digitando(evento.target))
      if (!tecla || central.bloqueada()) return
      const acao = tecla === 'F' ? alternarTelaCheia : central.acaoDe(tecla)
      acao?.()
    }

    window.addEventListener('keydown', aoApertar)
    window.addEventListener('keyup', segurarEspaco)
    return () => {
      window.removeEventListener('keydown', aoApertar)
      window.removeEventListener('keyup', segurarEspaco)
    }
  }, [central])

  function segurarClique(evento: MouseEvent) {
    if (!central.bloqueada()) return
    evento.preventDefault()
    evento.stopPropagation()
  }

  return (
    <ContextoDosAtalhos value={central.controle}>
      <div onClickCapture={segurarClique}>{children}</div>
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
