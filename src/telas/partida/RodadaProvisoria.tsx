import { Dado } from '../../componentes/dado/Dado.tsx'
import { TextoAjustado } from '../../componentes/texto-ajustado/TextoAjustado.tsx'
import { LETRAS, nomeDaCategoria } from '../../estado/dados.ts'
import { agirSobre } from '../../estado/partida.ts'
import { buscarTime } from '../../regras/seletores.ts'
import type { Partida, TimeId } from '../../regras/tipos.ts'
import { BotaoDeLista } from './BotaoDeLista.tsx'
import estilos from './Painel.module.css'
import { QuemJoga } from './QuemJoga.tsx'
import { acoesDeAcerto, acoesDeErro } from './resultadoProvisorio.ts'
import { quantasCasas } from './textos.ts'

/** Ocupa o lugar da carta, da mímica e do resultado até as fases 6 e 7. */
export function RodadaProvisoria({ partida }: { partida: Partida }) {
  const { rodada } = partida
  if (!rodada) return null

  const acertar = (time: TimeId) => agirSobre(partida, ...acoesDeAcerto(partida, time))
  const errar = () => agirSobre(partida, ...acoesDeErro(partida))

  return (
    <>
      <QuemJoga partida={partida} />
      <div className={estilos.destaque}>
        <h2 className={estilos.categoria}>
          <Dado faces={LETRAS} face={rodada.categoria} tamanho={84} />
          <Dado faces={[rodada.dado]} face={rodada.dado} tamanho={84} />
          <span>
            <TextoAjustado
              texto={nomeDaCategoria(rodada.categoria)}
              tamanho={44}
              menor={28}
              largura={264}
            />
            <span className={estilos.valor}>vale {quantasCasas(rodada.dado)}</span>
          </span>
        </h2>
      </div>
      {rodada.tipo === 'todos' && <h2 className={estilos.pergunta}>Quem acertou primeiro?</h2>}
      <div className={estilos.lista}>
        {rodada.tipo === 'normal' ? (
          <>
            <BotaoDeLista tecla="S" aoApertar={() => acertar(partida.timeDaVez)} texto="Acertou" />
            <BotaoDeLista tecla="N" aoApertar={errar} texto="Não acertou" />
          </>
        ) : (
          <>
            {rodada.participantes.map(({ time }, i) => (
              <BotaoDeLista
                key={time}
                tecla={String(i + 1)}
                aoApertar={() => acertar(time)}
                texto={buscarTime(partida, time).nome}
              />
            ))}
            <BotaoDeLista tecla="N" aoApertar={errar} texto="Ninguém" />
          </>
        )}
      </div>
    </>
  )
}
