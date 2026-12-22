import { Howl, Howler } from 'howler'
import { useConfiguracoes } from '../estado/configuracoes.ts'

/** Cada um é um arquivo de mesmo nome em `public/sons/`. */
export const SONS = [
  'dado',
  'passo',
  'ampulheta',
  'tique',
  'alarme',
  'acerto',
  'erro',
  'todos',
  'vitoria',
  'clique',
] as const

export type Som = (typeof SONS)[number]

const faixas = new Map<Som, Howl>()

/** Carrega os arquivos e liga o volume às configurações. Chamar de novo não faz nada. */
export function prepararSons(): void {
  if (faixas.size > 0) return
  // Ele desligaria o áudio depois de 30 s de silêncio, e o primeiro tique da mímica atrasaria.
  Howler.autoSuspend = false
  Howler.volume(useConfiguracoes.getState().volume / 100)
  useConfiguracoes.subscribe(({ volume }) => Howler.volume(volume / 100))
  for (const som of SONS) {
    faixas.set(som, new Howl({ src: [`${import.meta.env.BASE_URL}sons/${som}.wav`] }))
  }
}

/** `tom` acima de 1 é mais agudo. Som que ainda não carregou, ou que falhou, é pulado. */
export function tocar(som: Som, tom = 1): void {
  try {
    const faixa = faixas.get(som)
    // Tocar antes de carregar deixaria o som na fila, e ele sairia fora de hora.
    if (faixa?.state() !== 'loaded') return
    faixa.rate(tom, faixa.play())
  } catch {
    // O jogo segue sem som.
  }
}

/** Corta o que estiver tocando, menos o clique do botão que mandou cortar. */
export function calar(): void {
  for (const [som, faixa] of faixas) if (som !== 'clique') faixa.stop()
}
