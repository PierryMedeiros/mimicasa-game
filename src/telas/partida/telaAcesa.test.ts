import { afterEach, expect, test, vi } from 'vitest'
import { manterTelaAcesa } from './telaAcesa.ts'

afterEach(() => vi.unstubAllGlobals())

/** Navegador com a trava de tela de mentira. `travas` tem uma por pedido aceito. */
function navegador({ recusa = false } = {}) {
  const travas: { released: boolean; release: () => Promise<void> }[] = []
  const pagina = Object.assign(new EventTarget(), { visibilityState: 'visible' })
  vi.stubGlobal('document', pagina)
  vi.stubGlobal('navigator', {
    wakeLock: {
      async request() {
        if (recusa) throw new Error('bateria fraca')
        const trava = {
          released: false,
          async release() {
            trava.released = true
          },
        }
        travas.push(trava)
        return trava
      },
    },
  })
  return {
    travas,
    /** Ao esconder a aba, o navegador solta a trava sozinho. */
    async mostrar(visivel: boolean) {
      pagina.visibilityState = visivel ? 'visible' : 'hidden'
      if (!visivel) for (const trava of travas) trava.released = true
      pagina.dispatchEvent(new Event('visibilitychange'))
      await esperar()
    },
  }
}

const esperar = () => new Promise((pronto) => setTimeout(pronto, 0))

test('segura a tela acesa e solta ao sair da partida', async () => {
  const { travas } = navegador()
  const soltar = manterTelaAcesa()
  await esperar()
  expect(travas.map(({ released }) => released)).toEqual([false])
  soltar()
  await esperar()
  expect(travas.map(({ released }) => released)).toEqual([true])
})

test('pede de novo quando a aba volta, e só se tiver perdido', async () => {
  const { travas, mostrar } = navegador()
  manterTelaAcesa()
  await esperar()
  await mostrar(true)
  expect(travas).toHaveLength(1)
  await mostrar(false)
  expect(travas).toHaveLength(1)
  await mostrar(true)
  expect(travas).toHaveLength(2)
})

test('depois de sair, a volta da aba não acende nada', async () => {
  const { travas, mostrar } = navegador()
  manterTelaAcesa()()
  await esperar()
  await mostrar(false)
  await mostrar(true)
  expect(travas.every(({ released }) => released)).toBe(true)
})

test('navegador que recusa ou que não tem a trava não atrapalha', async () => {
  navegador({ recusa: true })
  const soltar = manterTelaAcesa()
  await esperar()
  expect(soltar).not.toThrow()
  vi.stubGlobal('navigator', {})
  expect(manterTelaAcesa()).not.toThrow()
})
