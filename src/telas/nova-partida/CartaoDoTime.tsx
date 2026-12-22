import { useRef, type KeyboardEvent, type Ref } from 'react'
import { flushSync } from 'react-dom'
import { BotaoDiscreto } from '../../componentes/botao/BotaoDiscreto.tsx'
import { Campo } from '../../componentes/campo/Campo.tsx'
import { Cartao } from '../../componentes/cartao/Cartao.tsx'
import { RetratoDoPeao } from '../../componentes/peao/RetratoDoPeao.tsx'
import {
  adicionarJogador,
  escreverJogador,
  LETRAS_DO_JOGADOR,
  LETRAS_DO_TIME,
  removerJogador,
  removerTime,
  renomearTime,
} from '../../estado/cadastro.ts'
import { LIMITE_DE_JOGADORES, type NovoTime } from '../../regras/criarPartida.ts'
import estilos from './CartaoDoTime.module.css'

interface Props {
  time: NovoTime
  apertado: boolean
  podeRemover: boolean
  /** O que falta para o time poder jogar. */
  erro?: string
  refDoPrimeiro: Ref<HTMLInputElement>
  /** Enter no último campo, sem mais nada a preencher. */
  aoTerminar: () => void
}

/** Com mais que isso, os nomes passam para duas colunas, e quatro times de oito cabem na tela. */
const NOMES_EM_UMA_COLUNA = 3

export function CartaoDoTime({
  time,
  apertado,
  podeRemover,
  erro,
  refDoPrimeiro,
  aoTerminar,
}: Props) {
  const { id, nome, jogadores } = time
  const lista = useRef<HTMLDivElement>(null)
  const cheio = jogadores.length === LIMITE_DE_JOGADORES.maximo

  function focar(posicao: number) {
    lista.current?.querySelectorAll('input')[posicao]?.focus()
  }

  function adicionar() {
    // O campo precisa existir na tela antes de receber o foco.
    flushSync(() => adicionarJogador(id))
    focar(jogadores.length)
  }

  function aoTeclar(evento: KeyboardEvent, posicao: number) {
    if (evento.key === 'Enter') {
      // Sem isso, o mesmo Enter apertaria o botão que acabou de receber o foco.
      evento.preventDefault()
      const ultimo = posicao === jogadores.length - 1
      if (!ultimo) focar(posicao + 1)
      else if (cheio || jogadores[posicao].trim() === '') aoTerminar()
      else adicionar()
    }
    if (evento.key === 'Backspace' && jogadores[posicao] === '' && posicao > 0) {
      evento.preventDefault()
      flushSync(() => removerJogador(id, posicao))
      focar(posicao - 1)
    }
  }

  return (
    <Cartao className={`${estilos.cartao} ${apertado ? estilos.apertado : ''}`}>
      <div className={estilos.topo}>
        <RetratoDoPeao time={id} altura={apertado ? 90 : 112} />
        <Campo
          tipo="titulo"
          rotulo="Nome do time"
          valor={nome}
          letras={LETRAS_DO_TIME}
          aoMudar={(valor) => renomearTime(id, valor)}
          aoTeclar={(evento) => evento.key === 'Enter' && focar(0)}
        />
      </div>

      <div
        ref={lista}
        className={`${estilos.jogadores} ${jogadores.length > NOMES_EM_UMA_COLUNA ? estilos.duasColunas : ''}`}
      >
        {jogadores.map((jogador, i) => (
          <Campo
            key={i}
            ref={i === 0 ? refDoPrimeiro : undefined}
            rotulo={`Jogador ${i + 1} do ${nome}`}
            valor={jogador}
            letras={LETRAS_DO_JOGADOR}
            aoMudar={(valor) => escreverJogador(id, i, valor)}
            aoTeclar={(evento) => aoTeclar(evento, i)}
          />
        ))}
        {!cheio && (
          <button type="button" className={estilos.adicionar} onClick={adicionar}>
            + Adicionar{jogadores.length <= NOMES_EM_UMA_COLUNA && ' jogador'}
          </button>
        )}
      </div>

      {(erro || podeRemover) && (
        <div className={estilos.rodape}>
          <span role="alert" className={estilos.erro}>
            {erro}
          </span>
          {podeRemover && <BotaoDiscreto aoApertar={() => removerTime(id)}>Remover</BotaoDiscreto>}
        </div>
      )}
    </Cartao>
  )
}
