import { expect, test } from 'vitest'
import { ateAPergunta, CATEGORIA, jogar, partidaCom } from '../../regras/apoioDeTeste.ts'
import { cenaDaVez, pedeAnuncio, telaDaFase } from './cena.ts'

const NORMAL = partidaCom({ laranja: 1, azul: 4 })
const ESPECIAL = partidaCom({ laranja: 3, azul: 4 })

test('o painel é o mesmo do sorteio até o peão andar, se o time acerta na sua vez', () => {
  const cena = cenaDaVez(NORMAL)
  const andando = jogar(ateAPergunta(NORMAL), { tipo: 'CONFIRMAR_TIME', time: 'laranja' })
  expect(cenaDaVez(jogar(NORMAL, CATEGORIA))).toBe(cena)
  expect(cenaDaVez(ateAPergunta(NORMAL))).toBe(cena)
  expect(cenaDaVez(andando)).toBe(cena)
})

test('depois do passeio, a luz apaga e acende no próximo time', () => {
  const andando = jogar(ateAPergunta(NORMAL), { tipo: 'CONFIRMAR_TIME', time: 'laranja' })
  const depois = jogar(andando, { tipo: 'MOVIMENTO_CONCLUIDO' })
  expect(depois.timeDaVez).toBe('azul')
  expect(cenaDaVez(depois)).not.toBe(cenaDaVez(andando))
})

test('se ninguém acerta, a luz também vai para o próximo time', () => {
  const passou = jogar(ateAPergunta(NORMAL), { tipo: 'CONFIRMAR_NINGUEM' })
  expect(cenaDaVez(passou)).not.toBe(cenaDaVez(NORMAL))
})

test('no passeio, a luz fica em quem acertou, mesmo na vez de outro time', () => {
  const andando = jogar(ateAPergunta(ESPECIAL), { tipo: 'CONFIRMAR_TIME', time: 'azul' })
  expect(cenaDaVez(andando)).toMatch(/^azul /)
  expect(cenaDaVez(andando)).not.toBe(cenaDaVez(ESPECIAL))
})

test('carta, mímica e pergunta ocupam a tela, e o tabuleiro volta com o resultado', () => {
  const carta = jogar(NORMAL, CATEGORIA)
  const mimica = jogar(carta, { tipo: 'COMECAR' })
  const andando = jogar(mimica, { tipo: 'ACERTOU' })
  expect([NORMAL, carta, mimica, ateAPergunta(NORMAL), andando].map(telaDaFase)).toEqual([
    'tabuleiro',
    'carta',
    'mimica',
    'pergunta',
    'tabuleiro',
  ])
})

test('o anúncio vem antes da categoria, em casa especial, e antes do desempate', () => {
  const carta = jogar(ESPECIAL, CATEGORIA)
  const desempate = jogar(ateAPergunta(ESPECIAL), {
    tipo: 'CONFIRMAR_EMPATE',
    times: ['laranja', 'azul'],
    palavra: 'Pular',
  })
  const noInicio = partidaCom({ laranja: 0, azul: 0 })
  expect([ESPECIAL, desempate].map(pedeAnuncio)).toEqual([true, true])
  expect(pedeAnuncio(noInicio)).toBe(false)
  expect([NORMAL, carta, jogar(desempate, { tipo: 'COMECAR' })].map(pedeAnuncio)).toEqual([
    false,
    false,
    false,
  ])
})

test('o passeio que chega ao Fim leva à vitória', () => {
  const chegando = jogar(ateAPergunta(partidaCom({ laranja: 24, azul: 4 })), {
    tipo: 'CONFIRMAR_TIME',
    time: 'laranja',
  })
  const venceu = jogar(chegando, { tipo: 'MOVIMENTO_CONCLUIDO' })
  expect([chegando, venceu].map(telaDaFase)).toEqual(['tabuleiro', 'vitoria'])
})

test('os times decidem quem começa em uma tela só deles, antes do tabuleiro', () => {
  const ordem = partidaCom({ laranja: 0, azul: 0 }, { fase: 'ordem' })
  const comecou = jogar(ordem, { tipo: 'DEFINIR_ORDEM', primeiro: 'azul' })
  expect([ordem, comecou].map(telaDaFase)).toEqual(['ordem', 'tabuleiro'])
})
