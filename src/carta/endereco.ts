const CAMINHO = '#/c/'

/** Nomes que, no celular, apontariam para o próprio celular. */
const SO_NESTE_APARELHO = ['localhost', '127.0.0.1', '[::1]']

/** Link do QR code, ou nulo se não houver um endereço que o celular alcance. */
export function enderecoDaCarta(
  codigo: string,
  origem: string,
  ipDaRede: string | null,
): string | null {
  const endereco = new URL(origem)
  if (SO_NESTE_APARELHO.includes(endereco.hostname)) {
    if (!ipDaRede) return null
    endereco.hostname = ipDaRede
  }
  return `${endereco.origin}/${CAMINHO}${codigo}`
}

/** O código que vem depois do `#`, ou nulo se o endereço é o do jogo. */
export function codigoNoEndereco(hash: string): string | null {
  return hash.startsWith(CAMINHO) ? hash.slice(CAMINHO.length) : null
}
