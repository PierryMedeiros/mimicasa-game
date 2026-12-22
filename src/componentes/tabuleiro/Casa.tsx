import type { Tamanho } from '../../regras/tipos.ts'
import { caminhoDaTrilha, comprimentoDaTrilha, comprimentoDeUmaCasa, MEDIDAS } from './geometria.ts'

/** Risco entre uma casa e a vizinha. */
const RISCO = 6

interface Props {
  tamanho: Tamanho
  casa: number
  cor: string
}

/** Um trecho da faixa: o caminho inteiro, tracejado para só aparecer na casa. */
export function Casa({ tamanho, casa, cor }: Props) {
  const trecho = comprimentoDeUmaCasa(tamanho)
  return (
    <path
      d={caminhoDaTrilha(tamanho)}
      fill="none"
      stroke={cor}
      strokeWidth={MEDIDAS[tamanho].faixa - 4}
      strokeDasharray={`${trecho - RISCO} ${comprimentoDaTrilha(tamanho) * 2}`}
      strokeDashoffset={-(casa * trecho + RISCO / 2)}
    />
  )
}
