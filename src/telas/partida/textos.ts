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
  return `${emLista(mimicos)}, ${mimicos.length === 1 ? 'leia' : 'leiam'} o QR code`
}

export function pedidoDeOlhosFechados(nomeDoTime: string): string {
  return `${comTime(nomeDoTime)}, fechem os olhos!`
}

export function pedidoDePalpite(nomeDoTime: string): string {
  return `${comTime(nomeDoTime)}, adivinhe!`
}
