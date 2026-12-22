import { describe, expect, test } from 'vitest'
import { escalaDoPalco } from './escala.ts'

describe('escalaDoPalco', () => {
  test('na janela de 1920×1080, o palco fica no tamanho original', () => {
    expect(escalaDoPalco(1920, 1080)).toBe(1)
  })

  test('na metade da janela, o palco cai pela metade', () => {
    expect(escalaDoPalco(960, 540)).toBe(0.5)
  })

  test('em janela larga, a altura é o limite', () => {
    expect(escalaDoPalco(3000, 540)).toBe(0.5)
  })

  test('em janela estreita, a largura é o limite', () => {
    expect(escalaDoPalco(480, 1080)).toBe(0.25)
  })

  test('em tela 4K, o palco cresce', () => {
    expect(escalaDoPalco(3840, 2160)).toBe(2)
  })
})
