import { useState } from 'react'
import { useAtalho } from '../../atalhos/useAtalho.ts'
import { useBloqueio } from '../../atalhos/useBloqueio.ts'
import { Botao } from '../../componentes/botao/Botao.tsx'
import { BotaoDiscreto } from '../../componentes/botao/BotaoDiscreto.tsx'
import { Dado } from '../../componentes/dado/Dado.tsx'
import { RetratoDoPeao } from '../../componentes/peao/RetratoDoPeao.tsx'
import { TextoAjustado } from '../../componentes/texto-ajustado/TextoAjustado.tsx'
import { sortearOrdem } from '../../estado/ordem.ts'
import { agirSobre } from '../../estado/partida.ts'
import { buscarTime } from '../../regras/seletores.ts'
import type { Partida, TimeId } from '../../regras/tipos.ts'
import { useSom } from '../../sons/useSom.ts'
import estilos from './Painel.module.css'
import linhas from './QuemComeca.module.css'
import { comTime } from './textos.ts'

interface Props {
  partida: Partida
  /** As cortinas já abriram, e os dados podem rolar. */
  pronto: boolean
}

const FACES = [1, 2, 3, 4, 5, 6]

/** Fase `ordem`: cada time rola o dado, um depois do outro. */
export function QuemComeca({ partida, pronto }: Props) {
  const [{ rolagens, primeiro }] = useState(() =>
    sortearOrdem(
      partida.times.map(({ id }) => id),
      Math.random,
    ),
  )
  /** Todos os dados em fila, na ordem em que rolam. */
  const fila = rolagens.flatMap((rolagem, rodada) =>
    partida.times.flatMap(({ id }) => {
      const dado = rolagem[id]
      return dado === undefined ? [] : [{ id, dado, rodada }]
    }),
  )
  const [parados, setParados] = useState(0)
  const terminou = parados >= fila.length
  const rodada = terminou ? rolagens.length - 1 : fila[parados].rodada

  useBloqueio(terminou ? 'terminou' : 'rolando')
  useSom(pronto && !terminou ? 'dado' : null, parados)
  const mostrarResultado = () => pronto && !terminou && setParados(fila.length)

  /** O último dado que o time rolou, ou o que está rolando agora. */
  function dadoDe(id: TimeId) {
    const ate = pronto ? parados : -1
    return fila.findLastIndex((dado, i) => dado.id === id && i <= ate)
  }

  return (
    <>
      <h1 className={`${estilos.titulo} ${linhas.titulo}`}>
        {terminou ? `${comTime(buscarTime(partida, primeiro).nome)} começa!` : 'Quem começa?'}
      </h1>
      <ul className={linhas.lista}>
        {partida.times.map(({ id, nome }) => {
          const posicao = dadoDe(id)
          const fora = terminou ? id !== primeiro : rolagens[rodada][id] === undefined
          return (
            <li key={id} className={`${linhas.time} ${fora ? linhas.fora : ''}`}>
              <RetratoDoPeao time={id} altura={96} />
              <span className={linhas.nome}>
                <TextoAjustado texto={nome} tamanho={34} largura={270} />
              </span>
              {posicao < 0 ? (
                <span className={linhas.vago} />
              ) : (
                <Dado
                  key={posicao}
                  faces={FACES}
                  face={fila[posicao].dado}
                  tamanho={88}
                  aoParar={
                    posicao === parados && !terminou ? () => setParados(posicao + 1) : undefined
                  }
                />
              )}
            </li>
          )
        })}
      </ul>
      {terminou ? (
        <>
          <Botao
            tipo="principal"
            tecla="Espaço"
            teclaEscondida
            aoApertar={() => agirSobre(partida, { tipo: 'DEFINIR_ORDEM', primeiro })}
          >
            Vamos jogar
          </Botao>
          <p className={estilos.dica}>ou aperte Espaço</p>
        </>
      ) : (
        <Pular aoPular={mostrarResultado} />
      )}
    </>
  )
}

function Pular({ aoPular }: { aoPular: () => void }) {
  useAtalho('Espaço', aoPular)
  return (
    <div className={linhas.pular}>
      <BotaoDiscreto aoApertar={aoPular}>Mostrar o resultado (Espaço)</BotaoDiscreto>
    </div>
  )
}
