/**
 * Lê do navegador o que `guardar` gravou. Devolve nulo se não houver nada, se vier quebrado,
 * se for de outra versão ou se o navegador bloquear. O formato dos dados é conferido por quem lê.
 */
export function ler(chave: string, versao: number): unknown {
  try {
    const guardado: unknown = JSON.parse(localStorage.getItem(chave) ?? 'null')
    if (typeof guardado !== 'object' || guardado === null) return null
    if (!('versao' in guardado) || guardado.versao !== versao) return null
    return 'dados' in guardado ? guardado.dados : null
  } catch {
    return null
  }
}

/** Se o navegador bloquear ou estiver cheio, o jogo segue sem guardar. */
export function guardar(chave: string, versao: number, dados: unknown): void {
  try {
    localStorage.setItem(chave, JSON.stringify({ versao, dados }))
  } catch {
    // Perder o que seria guardado é melhor que parar a partida.
  }
}

/** Lê um campo de um dado que ainda não se sabe o que é. Se não der, devolve `undefined`. */
export function campo(valor: unknown, nome: string): unknown {
  return typeof valor === 'object' && valor !== null
    ? (valor as Record<string, unknown>)[nome]
    : undefined
}
