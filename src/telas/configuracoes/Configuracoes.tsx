import type { CSSProperties } from 'react'
import { Botao } from '../../componentes/botao/Botao.tsx'
import { Cabecalho } from '../../componentes/cabecalho/Cabecalho.tsx'
import { Confirmacao } from '../../componentes/confirmacao/Confirmacao.tsx'
import { Opcoes } from '../../componentes/opcoes/Opcoes.tsx'
import { Palco } from '../../componentes/palco/Palco.tsx'
import { baralho } from '../../estado/baralho.ts'
import { configurar, TEMPO, useConfiguracoes } from '../../estado/configuracoes.ts'
import telas from '../tela.module.css'
import estilos from './Configuracoes.module.css'

const MODOS = [
  { valor: 'qr', titulo: 'QR code', apoio: 'a palavra vai para o celular' },
  { valor: 'olhos-fechados', titulo: 'Olhos fechados', apoio: 'a palavra aparece na TV' },
] as const

export function Configuracoes({ aoVoltar }: { aoVoltar: () => void }) {
  const { tempo, modoDaPalavra, volume } = useConfiguracoes()

  return (
    <Palco>
      <main className={telas.area}>
        <Cabecalho titulo="Configurações">
          <Botao tipo="principal" tecla="Espaço" aoApertar={aoVoltar}>
            Pronto
          </Botao>
        </Cabecalho>

        <div className={estilos.ajustes}>
          <section>
            <h2 className={estilos.legenda}>Tempo da ampulheta</h2>
            <div className={estilos.linha}>
              <button
                type="button"
                className={estilos.passo}
                aria-label="Diminuir o tempo"
                disabled={tempo === TEMPO.minimo}
                onClick={() => configurar({ tempo: tempo - TEMPO.passo })}
              >
                −
              </button>
              <output className={estilos.valor}>{tempo} segundos</output>
              <button
                type="button"
                className={estilos.passo}
                aria-label="Aumentar o tempo"
                disabled={tempo === TEMPO.maximo}
                onClick={() => configurar({ tempo: tempo + TEMPO.passo })}
              >
                +
              </button>
            </div>
          </section>

          <section>
            <h2 className={estilos.legenda}>Volume</h2>
            <div className={estilos.linha}>
              <input
                type="range"
                className={estilos.volume}
                style={{ '--cheio': `${volume}%` } as CSSProperties}
                aria-label="Volume"
                min={0}
                max={100}
                step={5}
                value={volume}
                onChange={(evento) => configurar({ volume: evento.target.valueAsNumber })}
              />
              <output className={estilos.valor}>{volume}</output>
            </div>
          </section>

          <div className={estilos.inteira}>
            <Opcoes
              legenda="Palavra secreta"
              opcoes={MODOS}
              escolhida={modoDaPalavra}
              aoEscolher={(modo) => configurar({ modoDaPalavra: modo })}
            />
          </div>

          <section className={estilos.inteira}>
            <h2 className={estilos.legenda}>Palavras que já saíram</h2>
            <div className={estilos.linha}>
              <Confirmacao
                pedido="Zerar palavras usadas"
                pergunta="As palavras que já saíram poderão aparecer de novo. Zerar?"
                confirmar="Zerar"
                aoConfirmar={baralho.zerar}
              />
            </div>
          </section>
        </div>
      </main>
    </Palco>
  )
}
