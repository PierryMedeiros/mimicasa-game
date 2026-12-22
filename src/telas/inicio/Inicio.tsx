import { Botao } from '../../componentes/botao/Botao.tsx'
import { CortinasFechadas } from '../../componentes/palco/CortinasFechadas.tsx'
import { Palco } from '../../componentes/palco/Palco.tsx'
import { Peao } from '../../componentes/peao/Peao.tsx'
import { temPartidaEmAndamento, usePartida } from '../../estado/partida.ts'
import { NOME_DO_JOGO } from '../../marca.ts'
import type { TimeId } from '../../regras/tipos.ts'
import estilos from './Inicio.module.css'

interface Props {
  aoJogar: () => void
  aoContinuar: () => void
  aoComoJogar: () => void
  aoConfigurar: () => void
}

const ELENCO: TimeId[] = ['laranja', 'azul', 'verde', 'rosa']

export function Inicio({ aoJogar, aoContinuar, aoComoJogar, aoConfigurar }: Props) {
  const temPartida = usePartida(temPartidaEmAndamento)

  return (
    <Palco cenario={<Cena />}>
      <main className={estilos.inicio}>
        <h1 className={estilos.logo}>{NOME_DO_JOGO}</h1>
        {temPartida ? (
          <Botao key="continuar" tipo="principal" tecla="Espaço" aoApertar={aoContinuar}>
            Continuar partida
          </Botao>
        ) : (
          <Botao key="jogar" tipo="principal" tecla="Espaço" aoApertar={aoJogar}>
            Jogar
          </Botao>
        )}
        <div className={estilos.outros}>
          {temPartida && <Botao aoApertar={aoJogar}>Jogar</Botao>}
          <Botao aoApertar={aoComoJogar}>Como jogar</Botao>
          <Botao aoApertar={aoConfigurar}>Configurações</Botao>
        </div>
      </main>
    </Palco>
  )
}

function Cena() {
  return (
    <>
      <CortinasFechadas />
      {ELENCO.map((time, i) => (
        <g key={time} transform={`translate(${600 + i * 240} 1020) scale(1.7)`}>
          <Peao time={time} />
        </g>
      ))}
    </>
  )
}
