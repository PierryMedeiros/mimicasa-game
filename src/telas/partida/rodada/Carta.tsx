import { QRCodeSVG } from 'qrcode.react'
import { codificar } from '../../../carta/codigo.ts'
import { enderecoDaCarta } from '../../../carta/endereco.ts'
import { Botao } from '../../../componentes/botao/Botao.tsx'
import { BotaoDiscreto } from '../../../componentes/botao/BotaoDiscreto.tsx'
import type { ModoDaPalavra } from '../../../estado/configuracoes.ts'
import { agirSobre } from '../../../estado/partida.ts'
import { buscarTime } from '../../../regras/seletores.ts'
import type { Partida, Rodada } from '../../../regras/tipos.ts'
import { tocar } from '../../../sons/sons.ts'
import { NomeDoTime } from '../NomeDoTime.tsx'
import { pedidoDeLeitura } from '../textos.ts'
import { Desfazer } from '../UltimoResultado.tsx'
import { CenaDaRodada } from './CenaDaRodada.tsx'
import { Mimicos } from './Mimicos.tsx'
import { OlhosFechados } from './OlhosFechados.tsx'
import estilos from './Rodada.module.css'
import { Valor } from './Valor.tsx'

interface Props {
  partida: Partida
  rodada: Rodada
  modo: ModoDaPalavra
  /** Vale só para esta rodada. */
  aoTrocarModo: (modo: ModoDaPalavra) => void
  /** Com o menu aberto, a contagem da palavra na TV também para. */
  pausado: boolean
  aoAbrirMenu: () => void
}

const LUZ = { centro: 960, topo: 220, base: 620 }

/** Fase `carta`: a palavra chega em segredo a quem vai fazer a mímica. */
export function Carta({ partida, rodada, modo, aoTrocarModo, pausado, aoAbrirMenu }: Props) {
  const comecar = () => agirSobre(partida, { tipo: 'COMECAR' })

  function desistir() {
    tocar('erro')
    agirSobre(partida, { tipo: 'DESISTIR' })
  }

  return (
    <CenaDaRodada luz={LUZ} aoAbrirMenu={aoAbrirMenu}>
      {modo === 'qr' ? (
        <PorQrCode
          partida={partida}
          rodada={rodada}
          aoComecar={comecar}
          aoDesistir={desistir}
          aoFecharOsOlhos={() => aoTrocarModo('olhos-fechados')}
        />
      ) : (
        <OlhosFechados
          partida={partida}
          rodada={rodada}
          pausado={pausado}
          aoComecar={comecar}
          aoDesistir={desistir}
          aoUsarQrCode={() => aoTrocarModo('qr')}
        />
      )}
      {/* Só no desempate, até alguém apertar "Começar". */}
      {partida.anterior && (
        <div className={estilos.desfazer}>
          <Desfazer partida={partida} />
        </div>
      )}
    </CenaDaRodada>
  )
}

interface PropsDoQrCode {
  partida: Partida
  rodada: Rodada
  aoComecar: () => void
  aoDesistir: () => void
  aoFecharOsOlhos: () => void
}

function PorQrCode({ partida, rodada, aoComecar, aoDesistir, aoFecharOsOlhos }: PropsDoQrCode) {
  const link = enderecoDaCarta(codificar(rodada), window.location.origin, __IP_DA_REDE__)
  const mimicos = rodada.participantes.map(({ mimico }) => mimico)
  const todos = rodada.tipo === 'todos'

  return (
    <main className={estilos.carta}>
      {link ? (
        // Nada de título com o link: a palavra está nele.
        <QRCodeSVG
          className={estilos.qrcode}
          value={link}
          size={680}
          level="L"
          marginSize={4}
          bgColor="var(--papel)"
          fgColor="var(--palco-900)"
          role="img"
          aria-label="QR code da carta"
        />
      ) : (
        <div className={estilos.semEndereco}>
          <h2 className={estilos.avisoDoEndereco}>O celular não alcança este jogo</h2>
          <p className={estilos.apoio}>
            Ele foi aberto só neste computador. Nesta rodada, jogue de olhos fechados.
          </p>
        </div>
      )}
      <div className={estilos.instrucoes}>
        {!todos && <NomeDoTime time={buscarTime(partida, partida.timeDaVez)} largura={760} />}
        <h1 className={`${estilos.pedido} ${todos ? estilos.menor : ''}`}>
          {link ? pedidoDeLeitura(mimicos) : 'A carta está pronta'}
        </h1>
        {todos && (
          <Mimicos
            partida={partida}
            rodada={rodada}
            soOsTimes={link !== null && mimicos.length === 2}
          />
        )}
        {link && (
          <p className={estilos.apoio}>
            {todos
              ? 'A mesma palavra, só nos seus celulares.'
              : 'A palavra aparece só no seu celular.'}
            <br />
            Aperte Começar quando quiser.
          </p>
        )}
        <Valor rodada={rodada} />
        <div className={estilos.botoes}>
          {link ? (
            <Botao key="comecar" tipo="principal" tecla="Espaço" aoApertar={aoComecar}>
              Começar
            </Botao>
          ) : (
            <Botao key="fechar" tipo="principal" tecla="Espaço" aoApertar={aoFecharOsOlhos}>
              Olhos fechados
            </Botao>
          )}
          <Botao tecla="D" aoApertar={aoDesistir}>
            {todos ? 'Todos desistem' : 'Desistir'}
          </Botao>
        </div>
        {link && (
          <p className={estilos.troca}>
            <BotaoDiscreto aoApertar={aoFecharOsOlhos}>
              O celular não abriu? Jogar de olhos fechados
            </BotaoDiscreto>
          </p>
        )}
      </div>
    </main>
  )
}
