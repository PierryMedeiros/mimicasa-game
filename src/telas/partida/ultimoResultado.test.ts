import { expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from '../../regras/apoioDeTeste.ts'
import type { Acao } from '../../regras/tipos.ts'
import { ultimoResultado } from './ultimoResultado.ts'

const INICIO = partidaCom({ laranja: 1, azul: 4 })
const COMECAR: Acao = { tipo: 'COMECAR' }
const DESISTIR: Acao = { tipo: 'DESISTIR' }

test('antes do primeiro resultado, não há o que desfazer', () => {
  expect(ultimoResultado(INICIO)).toBeNull()
  expect(ultimoResultado(jogar(INICIO, CATEGORIA, COMECAR))).toBeNull()
})

test('depois de acertar ou errar, a palavra já pode aparecer', () => {
  const esperado = { palavra: 'Correr', voltaParaACarta: false }
  const acertou = jogar(INICIO, CATEGORIA, COMECAR, { tipo: 'ACERTOU' })
  const sim = jogar(ateAPergunta(INICIO), { tipo: 'CONFIRMAR_TIME', time: 'laranja' })
  const nao = jogar(ateAPergunta(INICIO), { tipo: 'CONFIRMAR_NINGUEM' })
  for (const partida of [acertou, sim, nao]) expect(ultimoResultado(partida)).toEqual(esperado)
})

test('depois de desistir, mostrar a palavra estragaria a carta para onde se volta', () => {
  const esperado = { palavra: 'Correr', voltaParaACarta: true }
  expect(ultimoResultado(jogar(INICIO, CATEGORIA, DESISTIR))).toEqual(esperado)
  expect(ultimoResultado(jogar(INICIO, CATEGORIA, COMECAR, DESISTIR))).toEqual(esperado)
})

test('a próxima categoria encerra o prazo', () => {
  expect(ultimoResultado(jogar(INICIO, CATEGORIA, DESISTIR, CATEGORIA))).toBeNull()
})
