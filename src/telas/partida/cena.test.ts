import { expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from '../../regras/apoioDeTeste.ts'
import { cenaDaVez } from './cena.ts'

const NORMAL = partidaCom({ laranja: 1, azul: 4 })
const ESPECIAL = partidaCom({ laranja: 0, azul: 4 })

test('o painel é o mesmo do sorteio até o peão andar, se o time acerta na sua vez', () => {
  const cena = cenaDaVez(NORMAL)
  const andando = jogar(ateAPergunta(NORMAL), { tipo: 'CONFIRMAR_TIME', time: 'laranja', dado: 2 })
  expect(cenaDaVez(jogar(NORMAL, CATEGORIA))).toBe(cena)
  expect(cenaDaVez(ateAPergunta(NORMAL))).toBe(cena)
  expect(cenaDaVez(andando)).toBe(cena)
})

test('a luz troca quando o mímico muda, mesmo no mesmo time', () => {
  const depois = jogar(
    ateAPergunta(NORMAL),
    { tipo: 'CONFIRMAR_TIME', time: 'laranja', dado: 1 },
    { tipo: 'MOVIMENTO_CONCLUIDO' },
  )
  expect(depois.timeDaVez).toBe('laranja')
  expect(cenaDaVez(depois)).not.toBe(cenaDaVez(NORMAL))
})

test('a luz troca quando a vez passa e quando outro time vence a rodada especial', () => {
  const passou = jogar(ateAPergunta(NORMAL), { tipo: 'CONFIRMAR_NINGUEM' })
  expect(cenaDaVez(passou)).not.toBe(cenaDaVez(NORMAL))
  const outro = jogar(ateAPergunta(ESPECIAL), { tipo: 'CONFIRMAR_TIME', time: 'azul', dado: 2 })
  expect(cenaDaVez(outro)).not.toBe(cenaDaVez(ESPECIAL))
})
