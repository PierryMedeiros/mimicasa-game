import type { ReactNode } from 'react'
import type { Luz } from '../../../componentes/palco/Holofote.tsx'
import { Palco } from '../../../componentes/palco/Palco.tsx'
import { BotaoDoMenu } from '../BotaoDoMenu.tsx'

interface Props {
  luz: Luz
  /** Desenho em SVG, nas medidas do palco. */
  cenario?: ReactNode
  /** Passa na frente de tudo. */
  frente?: ReactNode
  aoAbrirMenu: () => void
  children: ReactNode
}

/** Tela cheia da carta, da mímica e do resultado, sob o holofote e com o menu no canto. */
export function CenaDaRodada({ luz, cenario, frente, aoAbrirMenu, children }: Props) {
  return (
    <Palco luz={luz} cenario={cenario} frente={frente}>
      {children}
      <BotaoDoMenu aoAbrir={aoAbrirMenu} />
    </Palco>
  )
}
