import { expect, test } from 'vitest'
import { codigoNoEndereco, enderecoDaCarta } from './endereco.ts'

const NO_AR = 'https://mimicasa.mimicasa.workers.dev'

test('no endereço publicado, o celular abre o mesmo endereço', () => {
  expect(enderecoDaCarta('abc', NO_AR, null)).toBe(`${NO_AR}/#/c/abc`)
})

test('aberto pelo IP da rede, usa o próprio endereço', () => {
  expect(enderecoDaCarta('abc', 'http://192.168.0.10:5173', '10.0.0.2')).toBe(
    'http://192.168.0.10:5173/#/c/abc',
  )
})

test.each(['http://localhost:5173', 'http://127.0.0.1:5173', 'http://[::1]:5173'])(
  'em %s, usa o IP da rede com a mesma porta',
  (origem) => {
    expect(enderecoDaCarta('abc', origem, '192.168.0.10')).toBe('http://192.168.0.10:5173/#/c/abc')
    expect(enderecoDaCarta('abc', origem, null)).toBeNull()
  },
)

test('só o endereço de uma carta tem código', () => {
  expect(codigoNoEndereco('#/c/abc_-1')).toBe('abc_-1')
  expect(codigoNoEndereco('#/c/')).toBe('')
  expect(codigoNoEndereco('')).toBeNull()
  expect(codigoNoEndereco('#/outra')).toBeNull()
})
