import { expect, test } from 'vitest'
import {
  comTime,
  emLista,
  mimicaEmGrupo,
  pedidoDeLeitura,
  pedidoDeOlhosFechados,
  pedidoDePalpite,
  quantasCasas,
  textosDoAnuncio,
} from './textos.ts'

test.each([
  ['Time Azul', 'Time Azul'],
  ['time do Zé', 'time do Zé'],
  ['Os Bons', 'Time Os Bons'],
  ['Timeless', 'Time Timeless'],
])('o time %s é chamado de %s', (nome, chamado) => {
  expect(comTime(nome)).toBe(chamado)
})

test.each([
  [['Ana'], 'Ana'],
  [['Ana', 'Pedro'], 'Ana e Pedro'],
  [['Ana', 'Pedro', 'Caio'], 'Ana, Pedro e Caio'],
])('%o vira uma lista falada', (nomes, texto) => {
  expect(emLista(nomes)).toBe(texto)
})

test('casas no singular e no plural', () => {
  expect(quantasCasas(1)).toBe('1 casa')
  expect(quantasCasas(6)).toBe('6 casas')
})

// Lido logo abaixo do nome de quem está com a vez.
test.each([
  [['Pierry'], 'e Pierry fazem a mímica, cada um para o seu time'],
  [['Pierry', 'Caio'], 'com Pierry e Caio, cada um para o seu time'],
  [['Pierry', 'Caio', 'Eva'], 'com Pierry, Caio e Eva, cada um para o seu time'],
])('com %o, a rodada especial explica quem faz para quem', (outros, texto) => {
  expect(mimicaEmGrupo(outros)).toBe(texto)
})

test('a carta chama um ou mais mímicos pelo nome', () => {
  expect(pedidoDeLeitura(['Ana'])).toBe('Ana, leia o QR code')
  expect(pedidoDeLeitura(['Ana', 'Pedro'])).toBe('Ana e Pedro, leiam o QR code')
  expect(pedidoDeLeitura(['Ana', 'Pedro', 'Caio'])).toBe('Mímicos, leiam o QR code')
})

test('os pedidos ao time ficam certos com qualquer nome', () => {
  expect(pedidoDeOlhosFechados('Time Azul')).toBe('Time Azul, fechem os olhos!')
  expect(pedidoDeOlhosFechados('Os Bons')).toBe('Time Os Bons, fechem os olhos!')
  expect(pedidoDePalpite('Os Bons')).toBe('Time Os Bons, adivinhe!')
})

test.each([
  [2, 'A mesma palavra para os dois. Quem acertar primeiro leva a vez.'],
  [3, 'A mesma palavra para os três. Quem acertar primeiro leva a vez.'],
  [4, 'A mesma palavra para os quatro. Quem acertar primeiro leva a vez.'],
])('com %i mímicos, o anúncio explica a rodada', (mimicos, apoio) => {
  expect(textosDoAnuncio({ mimicos, desempate: false, podeVencer: null })).toEqual({
    titulo: 'Todos jogam!',
    apoio,
  })
})

test('na rodada final, o anúncio diz quem pode vencer', () => {
  expect(textosDoAnuncio({ mimicos: 2, desempate: false, podeVencer: 'Os Bons' })).toEqual({
    titulo: 'Vale a vitória!',
    apoio: 'A mesma palavra para os dois. Se o Time Os Bons acertar primeiro, vence!',
  })
})

test('o desempate avisa que a palavra é nova', () => {
  const base = { mimicos: 2, desempate: true }
  expect(textosDoAnuncio({ ...base, podeVencer: null })).toEqual({
    titulo: 'Desempate!',
    apoio: 'Nova palavra, só para os dois. Quem acertar primeiro leva a vez.',
  })
  expect(textosDoAnuncio({ ...base, podeVencer: 'Time Azul' }).apoio).toBe(
    'Nova palavra, só para os dois. Se o Time Azul acertar primeiro, vence!',
  )
})
