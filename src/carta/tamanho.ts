/** Largura das letras da Bowlby One em relação ao tamanho da fonte, com uma pequena folga. */
const LARGAS = /[mw]/i
const ESTREITAS = /[ijltf,.:'-]/i

function larguraDaLetra(letra: string): number {
  if (LARGAS.test(letra)) return 1.1
  return ESTREITAS.test(letra) ? 0.65 : 0.82
}

/**
 * Largura do maior trecho que não quebra de linha, em tamanhos de fonte. O hífen fica no fim da
 * linha de cima.
 */
export function larguraDoMaiorTrecho(texto: string): number {
  const trechos = texto.match(/[^\s-]+-?/g) ?? []
  return Math.max(
    1,
    ...trechos.map((trecho) =>
      [...trecho].reduce((soma, letra) => soma + larguraDaLetra(letra), 0),
    ),
  )
}
