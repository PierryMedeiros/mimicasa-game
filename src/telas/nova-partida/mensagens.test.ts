import { expect, test } from 'vitest'
import type { ErroDePartida } from '../../regras/criarPartida.ts'
import { mensagemDoErro } from './mensagens.ts'

const CASOS: [ErroDePartida, string][] = [
  [{ tipo: 'poucos-times' }, 'Adicione mais um time'],
  [{ tipo: 'times-demais' }, 'Remova um time: o limite é 4'],
  [{ tipo: 'cor-repetida', time: 'azul' }, 'Há dois times com esta cor'],
  [{ tipo: 'time-sem-nome', time: 'azul' }, 'Dê um nome ao time'],
  [{ tipo: 'faltam-jogadores', time: 'azul', faltam: 1 }, 'Falta 1 jogador'],
  [{ tipo: 'faltam-jogadores', time: 'azul', faltam: 2 }, 'Faltam 2 jogadores'],
  [{ tipo: 'jogadores-demais', time: 'azul', sobram: 1 }, 'Remova 1 jogador'],
  [{ tipo: 'jogadores-demais', time: 'azul', sobram: 3 }, 'Remova 3 jogadores'],
  [{ tipo: 'jogador-sem-nome', time: 'azul', jogador: 0 }, 'Dê um nome a cada jogador'],
]

test.each(CASOS)('%o', (erro, mensagem) => {
  expect(mensagemDoErro(erro)).toBe(mensagem)
})
