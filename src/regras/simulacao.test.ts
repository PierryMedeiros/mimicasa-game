import { expect, test } from 'vitest'
import { criarGerador } from './apoioDeTeste.ts'
import { criarPartida } from './criarPartida.ts'
import { reduzir } from './reduzir.ts'
import { mimicosDaRodada } from './seletores.ts'
import { casaFinal } from './tabuleiros.ts'
import type { Acao, Categoria, Partida, Tamanho, TimeId } from './tipos.ts'

const PARTIDAS = 1000
const LIMITE_DE_PASSOS = 20_000
const TAMANHOS: Tamanho[] = ['completa', 'media', 'rapida']
const TIMES: TimeId[] = ['laranja', 'azul', 'verde', 'rosa']
const CATEGORIAS: Categoria[] = ['P', 'O', 'A', 'D', 'L', 'M']

function criarSorteio(semente: number) {
  const numero = criarGerador(semente)
  return {
    chance: (probabilidade: number) => numero() < probabilidade,
    inteiro: (minimo: number, maximo: number) =>
      minimo + Math.floor(numero() * (maximo - minimo + 1)),
    um: <T>(lista: T[]): T => lista[Math.floor(numero() * lista.length)],
  }
}

type Sorteio = ReturnType<typeof criarSorteio>

function novaPartida(semente: number, sorteio: Sorteio): Partida {
  const resultado = criarPartida({
    tamanho: TAMANHOS[semente % 3],
    apimentado: false,
    times: TIMES.slice(0, 2 + (Math.floor(semente / 3) % 3)).map((id) => ({
      id,
      nome: id,
      jogadores: Array.from({ length: sorteio.inteiro(2, 8) }, (_, i) => `${id} ${i}`),
    })),
  })
  if (!resultado.ok) throw new Error('A simulação montou uma partida inválida')
  return resultado.partida
}

function proximaAcao(partida: Partida, sorteio: Sorteio): Acao {
  const dado = sorteio.inteiro(1, 6)
  if (partida.anterior && sorteio.chance(0.05)) return { tipo: 'DESFAZER' }

  switch (partida.fase) {
    case 'ordem':
      return { tipo: 'DEFINIR_ORDEM', primeiro: sorteio.um(partida.times).id }
    case 'categoria':
      return {
        tipo: 'DEFINIR_CATEGORIA',
        categoria: sorteio.um(CATEGORIAS),
        palavra: 'Palavra',
        dado,
      }
    case 'carta':
      return sorteio.chance(0.03) ? { tipo: 'DESISTIR' } : { tipo: 'COMECAR' }
    case 'mimica':
      if (sorteio.chance(0.03)) return { tipo: 'DESISTIR' }
      return sorteio.chance(0.55) ? { tipo: 'ACERTOU' } : { tipo: 'TEMPO_ESGOTADO' }
    case 'confirmacao': {
      const times = mimicosDaRodada(partida).map(({ time }) => time)
      if (sorteio.chance(0.3)) return { tipo: 'CONFIRMAR_NINGUEM' }
      if (times.length > 1 && sorteio.chance(0.15)) {
        const fora = times.length > 2 && sorteio.chance(0.5) ? sorteio.um(times) : null
        const empatados = times.filter((time) => time !== fora)
        return { tipo: 'CONFIRMAR_EMPATE', times: empatados, palavra: 'Outra' }
      }
      return { tipo: 'CONFIRMAR_TIME', time: sorteio.um(times) }
    }
    default:
      return { tipo: 'MOVIMENTO_CONCLUIDO' }
  }
}

/** Quantas vezes cada time teve a vez, e quantas mímicas cada pessoa fez. */
interface Contas {
  vezes: Record<string, number>
  mimicas: Record<string, number[]>
}

function contasZeradas({ times }: Partida): Contas {
  return {
    vezes: Object.fromEntries(times.map(({ id }) => [id, 0])),
    mimicas: Object.fromEntries(times.map(({ id, jogadores }) => [id, jogadores.map(() => 0)])),
  }
}

/** `partida` é a situação de antes de a rodada terminar. */
function somarRodada({ vezes, mimicas }: Contas, partida: Partida): Contas {
  const atuou = (id: TimeId) => partida.rodada?.tipo === 'todos' || id === partida.timeDaVez
  return {
    vezes: { ...vezes, [partida.timeDaVez]: vezes[partida.timeDaVez] + 1 },
    mimicas: Object.fromEntries(
      partida.times.map(({ id, proximoMimico }) => [
        id,
        mimicas[id].map((feitas, i) => feitas + (atuou(id) && i === proximoMimico ? 1 : 0)),
      ]),
    ),
  }
}

function injusticaEm({ vezes, mimicas }: Contas): string | null {
  const diferenca = (numeros: number[]) => Math.max(...numeros) - Math.min(...numeros)
  if (diferenca(Object.values(vezes)) > 1) return `vezes desiguais: ${JSON.stringify(vezes)}`
  const repetiu = Object.entries(mimicas).find(([, feitas]) => diferenca(feitas) > 1)
  return repetiu ? `alguém do ${repetiu[0]} repetiu a mímica antes dos outros` : null
}

function acaoForaDeHora(partida: Partida): Acao {
  return partida.fase === 'mimica' ? { tipo: 'COMECAR' } : { tipo: 'TEMPO_ESGOTADO' }
}

function problemaEm(partida: Partida): string | null {
  const fim = casaFinal(partida.tamanho)
  for (const time of partida.times) {
    const { id, posicao, proximoMimico, jogadores } = time
    if (!Number.isInteger(posicao) || posicao < 0 || posicao > fim)
      return `${id} na casa ${posicao}`
    if (!(proximoMimico in jogadores)) return `mímico ${proximoMimico} não existe no ${id}`
  }
  if (!partida.times.some(({ id }) => id === partida.timeDaVez)) return 'time da vez não existe'
  if (partida.anterior?.anterior) return 'mais de um nível para desfazer'
  if ((partida.fase === 'fim') !== (partida.vencedor !== null)) return 'vencedor fora do fim'
  const noFim = partida.times.filter(({ posicao }) => posicao === fim).map(({ id }) => id)
  const podeEstar = partida.movimento?.time ?? partida.vencedor
  if (noFim.some((id) => id !== podeEstar)) return `${noFim} no Fim, e a partida continua`
  return null
}

test(
  '1.000 partidas inteiras terminam, e todos os times têm a mesma chance de jogar',
  { timeout: 30_000 },
  () => {
    const visto: Record<string, number> = {}
    const contar = (nome: string) => (visto[nome] = (visto[nome] ?? 0) + 1)

    for (let semente = 0; semente < PARTIDAS; semente++) {
      const sorteio = criarSorteio(semente)
      const falhar = (motivo: string) => {
        throw new Error(`Semente ${semente}: ${motivo}`)
      }

      let partida = novaPartida(semente, sorteio)
      let passos = 0
      let contas = contasZeradas(partida)
      let contasDeAntes = contas
      while (partida.fase !== 'fim' || (partida.anterior && sorteio.chance(0.1))) {
        if (++passos > LIMITE_DE_PASSOS) falhar('a partida não terminou')

        if (reduzir(partida, acaoForaDeHora(partida)) !== partida) falhar('ação fora de hora valeu')

        const acao: Acao =
          partida.fase === 'fim' ? { tipo: 'DESFAZER' } : proximaAcao(partida, sorteio)
        const depois = reduzir(partida, acao)
        if (depois === partida) falhar(`${acao.tipo} não fez nada na fase ${partida.fase}`)
        if (acao.tipo === 'DESFAZER') {
          // Desfazer o empate não mexe nas contas: a rodada ainda não tinha terminado.
          if (!partida.rodada) contas = contasDeAntes
        } else if (partida.rodada && !depois.rodada) {
          contasDeAntes = contas
          contas = somarRodada(contas, partida)
        }
        if (depois.fase === 'fim' && partida.movimento?.time !== depois.vencedor)
          falhar('venceu quem não acabou de chegar')
        partida = depois
        contar(acao.tipo)

        const problema = problemaEm(partida) ?? injusticaEm(contas)
        if (problema) falhar(problema)
        if (passos % 10 === 0) expect(JSON.parse(JSON.stringify(partida))).toStrictEqual(partida)
      }

      const vencedor = partida.times.find(({ id }) => id === partida.vencedor)
      if (vencedor?.posicao !== casaFinal(partida.tamanho)) falhar('venceu fora do Fim')
      expect(JSON.parse(JSON.stringify(partida))).toStrictEqual(partida)
      contar(`${partida.tamanho} com ${partida.times.length} times`)
    }

    // A simulação só prova algo se passar por tudo: as 11 ações e as 9 combinações.
    expect(Object.keys(visto)).toHaveLength(11 + 9)
  },
)
