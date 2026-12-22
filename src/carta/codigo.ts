import { NOMES_DAS_CATEGORIAS } from '../palavras/categorias.ts'
import type { Categoria } from '../regras/tipos.ts'

export interface Carta {
  categoria: Categoria
  palavra: string
}

/**
 * Não é segurança: é só para a palavra não aparecer na prévia do link, na câmera do celular.
 * JSON e base64url com UTF-8, porque `btoa` sozinho não aceita acentos.
 */
export function codificar({ categoria, palavra }: Carta): string {
  const bytes = new TextEncoder().encode(JSON.stringify([categoria, palavra]))
  return btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '')
}

/** O código vem do endereço da página, então pode ser qualquer coisa. */
export function decodificar(codigo: string): Carta | null {
  try {
    const texto = atob(codigo.replaceAll('-', '+').replaceAll('_', '/'))
    const bytes = Uint8Array.from(texto, (letra) => letra.charCodeAt(0))
    const dados: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
    if (!Array.isArray(dados)) return null
    const [categoria, palavra] = dados as unknown[]
    if (!categoriaValida(categoria)) return null
    return typeof palavra === 'string' && palavra.trim() !== '' ? { categoria, palavra } : null
  } catch {
    return null
  }
}

function categoriaValida(valor: unknown): valor is Categoria {
  return typeof valor === 'string' && Object.hasOwn(NOMES_DAS_CATEGORIAS, valor)
}
