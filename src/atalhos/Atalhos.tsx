import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { ContextoDosAtalhos, type LigarAtalho } from './contexto.ts'
import { bloqueado, teclaApertada } from './regras.ts'
import { alternarTelaCheia } from './telaCheia.ts'

interface Props {
  /** Quando muda, cliques e teclas ficam bloqueados por um instante. */
  tela: string
  children: ReactNode
}

/** Único ouvinte de teclado do jogo. */
export function Atalhos({ tela, children }: Props) {
  const acoes = useRef(new Map<string, () => void>())
  const trocaDeTela = useRef(0)

  useLayoutEffect(() => {
    trocaDeTela.current = performance.now()
  }, [tela])

  const ligar = useCallback<LigarAtalho>((tecla, acao) => {
    const ligadas = acoes.current
    ligadas.set(tecla, acao)
    return () => {
      if (ligadas.get(tecla) === acao) ligadas.delete(tecla)
    }
  }, [])

  useEffect(() => {
    function aoApertar(evento: KeyboardEvent) {
      segurarEspaco(evento)
      const tecla = teclaApertada(evento, digitando(evento.target))
      if (!tecla || bloqueado(trocaDeTela.current, performance.now())) return
      const acao = tecla === 'F' ? alternarTelaCheia : acoes.current.get(tecla)
      acao?.()
    }

    window.addEventListener('keydown', aoApertar)
    window.addEventListener('keyup', segurarEspaco)
    return () => {
      window.removeEventListener('keydown', aoApertar)
      window.removeEventListener('keyup', segurarEspaco)
    }
  }, [])

  function segurarClique(evento: MouseEvent) {
    if (!bloqueado(trocaDeTela.current, performance.now())) return
    evento.preventDefault()
    evento.stopPropagation()
  }

  return (
    <ContextoDosAtalhos value={ligar}>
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
