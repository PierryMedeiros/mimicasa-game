/** "Os Bons" vira "Time Os Bons", para as frases ficarem certas com qualquer nome. */
export function comTime(nome: string): string {
  return /^time\b/i.test(nome) ? nome : `Time ${nome}`
}

export function emLista(nomes: string[]): string {
  return new Intl.ListFormat('pt-BR').format(nomes)
}

export function quantasCasas(casas: number): string {
  return casas === 1 ? '1 casa' : `${casas} casas`
}

/** Continua o nome de quem está com a vez, quando todos os times jogam. */
export function mimicaEmGrupo(outros: string[]): string {
  const acao = outros.length === 1 ? `e ${outros[0]} fazem a mímica` : `com ${emLista(outros)}`
  return `${acao}, cada um para o seu time`
}

export function pedidoDeLeitura(mimicos: string[]): string {
  // Três nomes ou mais não cabem no título. Eles aparecem embaixo, com a cor de cada time.
  const quem = mimicos.length > 2 ? 'Mímicos' : emLista(mimicos)
  return `${quem}, ${mimicos.length === 1 ? 'leia' : 'leiam'} o QR code`
}

export function pedidoDeOlhosFechados(nomeDoTime: string): string {
  return `${comTime(nomeDoTime)}, fechem os olhos!`
}

export function pedidoDePalpite(nomeDoTime: string): string {
  return `${comTime(nomeDoTime)}, adivinhe!`
}

const QUANTOS = ['', '', 'os dois', 'os três', 'os quatro']

export interface TextosDoAnuncio {
  titulo: string
  apoio: string
}

interface Anuncio {
  mimicos: number
  desempate: boolean
  /** Time que vence a partida se acertar primeiro. */
  podeVencer: string | null
}

export function textosDoAnuncio({ mimicos, desempate, podeVencer }: Anuncio): TextosDoAnuncio {
  const palavra = desempate
    ? `Nova palavra, só para ${QUANTOS[mimicos]}.`
    : `A mesma palavra para ${QUANTOS[mimicos]}.`
  const premio = podeVencer
    ? `Se o ${comTime(podeVencer)} acertar primeiro, vence!`
    : 'Quem acertar primeiro leva a vez.'
  const titulo = desempate ? 'Desempate!' : podeVencer ? 'Vale a vitória!' : 'Todos jogam!'
  return { titulo, apoio: `${palavra} ${premio}` }
}
