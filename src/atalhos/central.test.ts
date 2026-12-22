import { expect, test, vi } from 'vitest'
import { criarCentral } from './central.ts'

test('a tecla chama a ação até ser desligada', () => {
  const central = criarCentral()
  const acao = vi.fn()
  const desligar = central.controle.ligar('S', acao)
  central.acaoDe('S')?.()
  expect(acao).toHaveBeenCalledOnce()
  desligar()
  expect(central.acaoDe('S')).toBeUndefined()
})

test('quem sai depois não desliga a tecla de quem já entrou', () => {
  const central = criarCentral()
  const nova = vi.fn()
  const desligarAntiga = central.controle.ligar('Espaço', vi.fn())
  central.controle.ligar('Espaço', nova)
  desligarAntiga()
  expect(central.acaoDe('Espaço')).toBe(nova)
})

test('a camada de cima esconde todas as teclas de baixo e as devolve ao sair', () => {
  const central = criarCentral()
  const acertar = vi.fn()
  const desistir = vi.fn()
  const fecharMenu = vi.fn()
  central.controle.ligar('Espaço', acertar)
  central.controle.ligar('D', desistir)

  const menu = central.controle.criarCamada()
  menu.controle.ligar('Espaço', fecharMenu)
  const fechar = menu.abrir()
  expect(central.acaoDe('Espaço')).toBe(fecharMenu)
  expect(central.acaoDe('D')).toBeUndefined()

  fechar()
  expect(central.acaoDe('Espaço')).toBe(acertar)
  expect(central.acaoDe('D')).toBe(desistir)
})

test('tecla ligada embaixo, com a camada aberta, só vale depois que ela sai', () => {
  const central = criarCentral()
  const fechar = central.controle.criarCamada().abrir()
  const sortear = vi.fn()
  central.controle.ligar('Espaço', sortear)
  expect(central.acaoDe('Espaço')).toBeUndefined()
  fechar()
  expect(central.acaoDe('Espaço')).toBe(sortear)
})

test('o bloqueio vale para todas as camadas', () => {
  const central = criarCentral()
  central.controle.criarCamada().controle.bloquear()
  expect(central.bloqueada()).toBe(true)
})
