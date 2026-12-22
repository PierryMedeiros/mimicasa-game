import { useSyncExternalStore, type ReactNode } from 'react'
import { Cortina } from './Cortina.tsx'
import { ALTURA_DO_PALCO, escalaDoPalco, LARGURA_DO_PALCO } from './escala.ts'
import { Holofote, type Luz } from './Holofote.tsx'
import estilos from './Palco.module.css'

interface Props {
  /** Sem luz, o palco fica sem holofote. */
  luz?: Luz
  /** Deixa ver a tela de baixo, para o que abre por cima dela. */
  transparente?: boolean
  /** Desenho atrás do conteúdo, em SVG, nas medidas do palco. */
  cenario?: ReactNode
  /** O que passa na frente até da sanefa. */
  frente?: ReactNode
  children: ReactNode
}

function ouvirJanela(avisar: () => void) {
  window.addEventListener('resize', avisar)
  return () => window.removeEventListener('resize', avisar)
}

function escalaDaJanela() {
  return escalaDoPalco(window.innerWidth, window.innerHeight)
}

const AREA_DO_DESENHO = `0 0 ${LARGURA_DO_PALCO} ${ALTURA_DO_PALCO}`

/** Cena fixa de 1920×1080, escalada para caber inteira em qualquer janela. */
export function Palco({ luz, transparente = false, cenario, frente, children }: Props) {
  const escala = useSyncExternalStore(ouvirJanela, escalaDaJanela)

  return (
    <div className={`${estilos.sala} ${transparente ? estilos.transparente : ''}`}>
      <div
        className={estilos.cena}
        style={{
          width: LARGURA_DO_PALCO,
          height: ALTURA_DO_PALCO,
          transform: `translate(-50%, -50%) scale(${escala})`,
        }}
      >
        {(luz || cenario) && (
          <svg className={estilos.desenho} viewBox={AREA_DO_DESENHO} aria-hidden="true">
            {luz && <Holofote {...luz} />}
            {cenario}
          </svg>
        )}
        <div className={estilos.conteudo}>{children}</div>
        <svg className={estilos.desenho} viewBox={AREA_DO_DESENHO} aria-hidden="true">
          <Cortina />
        </svg>
        {frente}
      </div>
    </div>
  )
}
