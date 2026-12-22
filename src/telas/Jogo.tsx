import { useEffect, useState } from 'react'
import { Atalhos } from '../atalhos/Atalhos.tsx'
import { useBloqueio } from '../atalhos/useBloqueio.ts'
import { prepararSons, tocar } from '../sons/sons.ts'
import { ComoJogar } from './como-jogar/ComoJogar.tsx'
import { Configuracoes } from './configuracoes/Configuracoes.tsx'
import { Inicio } from './inicio/Inicio.tsx'
import { NovaPartida } from './nova-partida/NovaPartida.tsx'
import { TelaDaPartida } from './partida/TelaDaPartida.tsx'

type Tela = 'inicio' | 'nova-partida' | 'como-jogar' | 'configuracoes' | 'partida'

export function Jogo() {
  const [tela, setTela] = useState<Tela>('inicio')
  const aoInicio = () => setTela('inicio')
  useEffect(prepararSons, [])

  return (
    <Atalhos aoAgir={() => tocar('clique')}>
      <BloqueioNaTroca tela={tela} />
      {tela === 'inicio' && (
        <Inicio
          aoJogar={() => setTela('nova-partida')}
          aoContinuar={() => setTela('partida')}
          aoComoJogar={() => setTela('como-jogar')}
          aoConfigurar={() => setTela('configuracoes')}
        />
      )}
      {tela === 'nova-partida' && (
        <NovaPartida aoComecar={() => setTela('partida')} aoVoltar={aoInicio} />
      )}
      {tela === 'como-jogar' && <ComoJogar aoVoltar={aoInicio} />}
      {tela === 'configuracoes' && <Configuracoes aoVoltar={aoInicio} />}
      {tela === 'partida' && (
        <TelaDaPartida aoJogarDeNovo={() => setTela('nova-partida')} aoSair={aoInicio} />
      )}
    </Atalhos>
  )
}

/** Precisa ficar dentro de `Atalhos`, que é quem segura os toques. */
function BloqueioNaTroca({ tela }: { tela: Tela }) {
  useBloqueio(tela)
  return null
}
