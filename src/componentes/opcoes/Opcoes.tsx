import { useId } from 'react'
import estilos from './Opcoes.module.css'

export interface Opcao<Valor> {
  valor: Valor
  titulo: string
  apoio: string
}

interface Props<Valor> {
  legenda: string
  opcoes: readonly Opcao<Valor>[]
  escolhida: Valor
  aoEscolher: (valor: Valor) => void
}

/** Botões de opção nativos: as setas do teclado trocam a escolha. */
export function Opcoes<Valor extends string>({
  legenda,
  opcoes,
  escolhida,
  aoEscolher,
}: Props<Valor>) {
  const grupo = useId()

  return (
    <fieldset className={estilos.grupo}>
      <legend className={estilos.legenda}>{legenda}</legend>
      <div className={estilos.opcoes}>
        {opcoes.map(({ valor, titulo, apoio }) => (
          <label key={valor} className={estilos.opcao}>
            <input
              type="radio"
              className={estilos.marca}
              name={grupo}
              checked={valor === escolhida}
              onChange={() => aoEscolher(valor)}
            />
            <span className={estilos.titulo}>{titulo}</span>
            {apoio}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
