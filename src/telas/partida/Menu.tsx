import { useState } from 'react'
import { useAtalho } from '../../atalhos/useAtalho.ts'
import { useBloqueio } from '../../atalhos/useBloqueio.ts'
import { alternarTelaCheia } from '../../atalhos/telaCheia.ts'
import { Botao } from '../../componentes/botao/Botao.tsx'
import { Confirmacao } from '../../componentes/confirmacao/Confirmacao.tsx'
import { Palco } from '../../componentes/palco/Palco.tsx'
import { ComoJogar } from '../como-jogar/ComoJogar.tsx'
import { Configuracoes } from '../configuracoes/Configuracoes.tsx'
import estilos from './Menu.module.css'

interface Props {
  aoContinuar: () => void
  aoEncerrar: () => void
}

type Pagina = 'opcoes' | 'configuracoes' | 'como-jogar'

/** Abre por cima da partida, que espera parada embaixo. */
export function Menu({ aoContinuar, aoEncerrar }: Props) {
  const [pagina, setPagina] = useState<Pagina>('opcoes')
  useBloqueio(pagina)
  const voltar = () => setPagina('opcoes')

  if (pagina === 'configuracoes') return <Configuracoes aoVoltar={voltar} />
  if (pagina === 'como-jogar') return <ComoJogar aoVoltar={voltar} />
  return <Opcoes aoContinuar={aoContinuar} aoEncerrar={aoEncerrar} aoAbrir={setPagina} />
}

function Opcoes({
  aoContinuar,
  aoEncerrar,
  aoAbrir,
}: Props & { aoAbrir: (pagina: Pagina) => void }) {
  useAtalho('Backspace', aoContinuar)
  return (
    <Palco luz={{ centro: 960, topo: 260, base: 760 }}>
      <main className={estilos.menu}>
        <h1 className={estilos.titulo}>Intervalo</h1>
        <p className={estilos.apoio}>O tempo está parado.</p>
        <Botao tipo="principal" tecla="Espaço" aoApertar={aoContinuar}>
          Continuar
        </Botao>
        <div className={estilos.outros}>
          <Botao aoApertar={() => aoAbrir('configuracoes')}>Configurações</Botao>
          <Botao aoApertar={() => aoAbrir('como-jogar')}>Como jogar</Botao>
          <Botao tecla="F" aoApertar={alternarTelaCheia}>
            Tela cheia
          </Botao>
        </div>
        <Confirmacao
          pedido="Encerrar partida"
          pergunta="O tabuleiro será apagado. Encerrar?"
          confirmar="Encerrar"
          aoConfirmar={aoEncerrar}
        />
        <p className={estilos.dica}>
          Para continuar outro dia, é só fechar a página. A partida fica guardada.
        </p>
      </main>
    </Palco>
  )
}
