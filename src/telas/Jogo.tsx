import { useState } from 'react'
import { Atalhos } from '../atalhos/Atalhos.tsx'
import { ComoJogar } from './como-jogar/ComoJogar.tsx'
import { Configuracoes } from './configuracoes/Configuracoes.tsx'
import { Inicio } from './inicio/Inicio.tsx'
import { NovaPartida } from './nova-partida/NovaPartida.tsx'
import { ResumoProvisorio } from './resumo-provisorio/ResumoProvisorio.tsx'

type Tela = 'inicio' | 'nova-partida' | 'como-jogar' | 'configuracoes' | 'partida'

export function Jogo() {
  const [tela, setTela] = useState<Tela>('inicio')
  const aoInicio = () => setTela('inicio')

  return (
    <Atalhos tela={tela}>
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
      {tela === 'partida' && <ResumoProvisorio aoVoltar={aoInicio} />}
    </Atalhos>
  )
}
