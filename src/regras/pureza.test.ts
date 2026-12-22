import { expect, test } from 'vitest'

const FONTES = Object.entries(
  import.meta.glob<string>(['./*.ts', '!./*.test.ts'], {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
)

const PROIBIDO =
  /\b(Math\.random|Date|performance|crypto|setTimeout|setInterval|requestAnimationFrame|window|document|navigator|localStorage|sessionStorage|globalThis|fetch|console)\b/

test('o teste enxerga os arquivos do motor', () => {
  expect(FONTES.map(([arquivo]) => arquivo)).toContain('./reduzir.ts')
})

test.each(FONTES)('%s só importa arquivos desta pasta', (_, fonte) => {
  const origens = [...fonte.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map((m) => m[1])
  expect(origens.filter((origem) => !/^\.\/[^/]+$/.test(origem))).toEqual([])
})

test.each(FONTES)('%s não usa relógio, sorteio, navegador nem armazenamento', (_, fonte) => {
  expect(fonte.match(PROIBIDO)?.[0]).toBeUndefined()
})
