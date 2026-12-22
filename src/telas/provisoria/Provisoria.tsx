import { Palco } from '../../componentes/palco/Palco.tsx'
import { NOME_DO_JOGO } from '../../marca.ts'
import estilos from './Provisoria.module.css'

export function Provisoria() {
  return (
    <Palco luz={{ centro: 960, topo: 220, base: 620 }}>
      <main className={estilos.centro}>
        <h1 className={estilos.logo}>{NOME_DO_JOGO}</h1>
        <p className={estilos.apoio}>Em breve, a mímica sobe ao palco.</p>
      </main>
    </Palco>
  )
}
