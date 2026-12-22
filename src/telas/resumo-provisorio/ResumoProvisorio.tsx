import { Botao } from '../../componentes/botao/Botao.tsx'
import { Cabecalho } from '../../componentes/cabecalho/Cabecalho.tsx'
import { Cartao } from '../../componentes/cartao/Cartao.tsx'
import { Etiqueta } from '../../componentes/etiqueta/Etiqueta.tsx'
import { Palco } from '../../componentes/palco/Palco.tsx'
import { RetratoDoPeao } from '../../componentes/peao/RetratoDoPeao.tsx'
import { usePartida } from '../../estado/partida.ts'
import type { Tamanho } from '../../regras/tipos.ts'
import telas from '../tela.module.css'
import estilos from './ResumoProvisorio.module.css'

const TAMANHOS: Record<Tamanho, string> = {
  completa: 'Partida completa',
  media: 'Partida média',
  rapida: 'Partida rápida',
}

/** Ocupa o lugar do tabuleiro até a fase 5. */
export function ResumoProvisorio({ aoVoltar }: { aoVoltar: () => void }) {
  const partida = usePartida((estado) => estado.partida)
  if (!partida) return null

  return (
    <Palco>
      <main className={telas.area}>
        <Cabecalho titulo="Tudo pronto!">
          <Botao tipo="principal" tecla="Espaço" aoApertar={aoVoltar}>
            Início
          </Botao>
        </Cabecalho>
        <div className={estilos.etiquetas}>
          <Etiqueta>{TAMANHOS[partida.tamanho]}</Etiqueta>
          <Etiqueta>{partida.apimentado ? 'Com' : 'Sem'} pacote apimentado</Etiqueta>
        </div>
        <div className={estilos.times}>
          {partida.times.map(({ id, nome, jogadores }) => (
            <Cartao key={id} className={estilos.time}>
              <RetratoDoPeao time={id} altura={150} />
              <h2 className={estilos.nome}>{nome}</h2>
              <p>{new Intl.ListFormat('pt-BR').format(jogadores)}</p>
            </Cartao>
          ))}
        </div>
        <p className={estilos.apoio}>
          A partida está salva. O tabuleiro sobe ao palco na próxima versão.
        </p>
      </main>
    </Palco>
  )
}
