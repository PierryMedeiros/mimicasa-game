import { useState } from 'react'
import { useAtalho } from '../../atalhos/useAtalho.ts'
import { BotaoDiscreto } from '../../componentes/botao/BotaoDiscreto.tsx'
import { agirSobre } from '../../estado/partida.ts'
import type { Partida } from '../../regras/tipos.ts'
import { ultimoResultado } from './ultimoResultado.ts'
import estilos from './UltimoResultado.module.css'

/** "A palavra era..." e "Desfazer", até a próxima categoria. */
export function UltimoResultado({ partida }: { partida: Partida }) {
  // Quem vê a palavra de que desistiu não pode mais voltar para a carta.
  const [vista, setVista] = useState<Partida | null>(null)
  const resultado = ultimoResultado(partida)
  if (!resultado) return null

  const viu = vista === partida.anterior
  return (
    <div className={estilos.faixa}>
      {resultado.voltaParaACarta && !viu ? (
        <BotaoDiscreto aoApertar={() => setVista(partida.anterior)}>Ver a palavra</BotaoDiscreto>
      ) : (
        <p className={estilos.palavra}>
          A palavra era <strong>{resultado.palavra}</strong>
        </p>
      )}
      {!(resultado.voltaParaACarta && viu) && <Desfazer partida={partida} />}
    </div>
  )
}

export function Desfazer({ partida }: { partida: Partida }) {
  const desfazer = () => agirSobre(partida, { tipo: 'DESFAZER' })
  useAtalho('Z', desfazer)
  return (
    <button type="button" className={estilos.desfazer} onClick={desfazer}>
      Desfazer <kbd className={estilos.tecla}>Z</kbd>
    </button>
  )
}
