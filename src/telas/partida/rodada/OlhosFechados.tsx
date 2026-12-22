import { useState } from 'react'
import { useBloqueio } from '../../../atalhos/useBloqueio.ts'
import { Botao } from '../../../componentes/botao/Botao.tsx'
import { BotaoDiscreto } from '../../../componentes/botao/BotaoDiscreto.tsx'
import { TextoAjustado } from '../../../componentes/texto-ajustado/TextoAjustado.tsx'
import { buscarTime } from '../../../regras/seletores.ts'
import type { Partida, Rodada } from '../../../regras/tipos.ts'
import { NomeDoTime } from '../NomeDoTime.tsx'
import { emLista, pedidoDeOlhosFechados } from '../textos.ts'
import { useRelogio } from '../useRelogio.ts'
import estilos from './Rodada.module.css'
import { Valor } from './Valor.tsx'

interface Props {
  partida: Partida
  rodada: Rodada
  pausado: boolean
  aoComecar: () => void
  aoDesistir: () => void
  aoUsarQrCode: () => void
}

const TEMPO_DA_PALAVRA_EM_MS = 5000

/** A palavra passa pela TV por alguns segundos, com o time de olhos fechados. */
export function OlhosFechados({
  partida,
  rodada,
  pausado,
  aoComecar,
  aoDesistir,
  aoUsarQrCode,
}: Props) {
  const [etapa, setEtapa] = useState<'pedido' | 'palavra' | 'lida'>('pedido')
  useBloqueio(etapa)

  const time = buscarTime(partida, partida.timeDaVez)
  const mimicos = emLista(rodada.participantes.map(({ mimico }) => mimico))
  const todos = rodada.tipo === 'todos'

  if (etapa === 'palavra') {
    return (
      <Palavra
        palavra={rodada.palavra}
        pedido={`${mimicos}, ${todos ? 'leiam' : 'leia'} em silêncio`}
        pausado={pausado}
        aoEsconder={() => setEtapa('lida')}
      />
    )
  }

  const desistir = (
    <Botao tecla="D" aoApertar={aoDesistir}>
      {todos ? 'Todos desistem' : 'Desistir'}
    </Botao>
  )
  return (
    <main className={estilos.centro}>
      {!todos && <NomeDoTime time={time} largura={900} />}
      {etapa === 'pedido' ? (
        <>
          <h1 className={estilos.pedido}>
            <TextoAjustado
              texto={todos ? 'Todos de olhos fechados!' : pedidoDeOlhosFechados(time.nome)}
              tamanho={92}
              largura={1700}
            />
          </h1>
          <p className={estilos.apoio}>
            Só {mimicos} {todos ? 'olham' : 'olha'} para a TV.
          </p>
          <Valor rodada={rodada} />
          <div className={estilos.botoes}>
            <Botao
              key="mostrar"
              tipo="principal"
              tecla="Espaço"
              aoApertar={() => setEtapa('palavra')}
            >
              Mostrar palavra
            </Botao>
            {desistir}
          </div>
          <p className={estilos.troca}>
            <BotaoDiscreto aoApertar={aoUsarQrCode}>Usar o QR code nesta rodada</BotaoDiscreto>
          </p>
        </>
      ) : (
        <>
          <h1 className={estilos.pedido}>Podem abrir os olhos!</h1>
          <p className={estilos.apoio}>
            {mimicos}, {todos ? 'apertem Começar quando quiserem' : 'aperte Começar quando quiser'}.
          </p>
          <Valor rodada={rodada} />
          <div className={estilos.botoes}>
            <Botao key="comecar" tipo="principal" tecla="Espaço" aoApertar={aoComecar}>
              Começar
            </Botao>
            <Botao tecla="V" aoApertar={() => setEtapa('pedido')}>
              Ver de novo
            </Botao>
            {desistir}
          </div>
        </>
      )}
    </main>
  )
}

interface PropsDaPalavra {
  palavra: string
  pedido: string
  pausado: boolean
  aoEsconder: () => void
}

function Palavra({ palavra, pedido, pausado, aoEsconder }: PropsDaPalavra) {
  const restante = useRelogio({
    total: TEMPO_DA_PALAVRA_EM_MS,
    correndo: !pausado,
    aoEsgotar: aoEsconder,
  })
  return (
    <main className={estilos.centro}>
      <p className={estilos.apoio}>{pedido}</p>
      <h1 className={estilos.palavra}>
        <TextoAjustado texto={palavra} tamanho={170} menor={72} largura={1700} />
      </h1>
      <p className={estilos.contagem}>{Math.ceil(restante / 1000)}</p>
    </main>
  )
}
