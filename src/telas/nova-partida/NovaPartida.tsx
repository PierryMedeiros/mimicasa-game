import { useRef, useState } from 'react'
import { Botao } from '../../componentes/botao/Botao.tsx'
import { BotaoDiscreto } from '../../componentes/botao/BotaoDiscreto.tsx'
import { Cabecalho } from '../../componentes/cabecalho/Cabecalho.tsx'
import { Opcoes } from '../../componentes/opcoes/Opcoes.tsx'
import { Palco } from '../../componentes/palco/Palco.tsx'
import { adicionarTime, timesParaJogar, useCadastro } from '../../estado/cadastro.ts'
import { iniciarPartida } from '../../estado/partida.ts'
import { criarPartida, LIMITE_DE_TIMES } from '../../regras/criarPartida.ts'
import { duracaoEsperada } from '../../regras/duracao.ts'
import type { Tamanho } from '../../regras/tipos.ts'
import telas from '../tela.module.css'
import { CartaoDoTime } from './CartaoDoTime.tsx'
import { mensagemDoErro } from './mensagens.ts'
import estilos from './NovaPartida.module.css'

interface Props {
  aoComecar: () => void
  aoVoltar: () => void
}

const TAMANHOS: { valor: Tamanho; titulo: string }[] = [
  { valor: 'completa', titulo: 'Completa' },
  { valor: 'media', titulo: 'Média' },
  { valor: 'rapida', titulo: 'Rápida' },
]

const PACOTES = [
  { valor: 'sem', titulo: 'Sem', apoio: 'para todos' },
  { valor: 'com', titulo: 'Com', apoio: 'paquera e festa' },
] as const

export function NovaPartida({ aoComecar, aoVoltar }: Props) {
  const times = useCadastro((cadastro) => cadastro.times)
  const [tamanho, setTamanho] = useState<Tamanho>('completa')
  const [pacote, setPacote] = useState<'sem' | 'com'>('sem')
  const [tentou, setTentou] = useState(false)
  const comecar = useRef<HTMLButtonElement>(null)
  const primeirosCampos = useRef(new Map<number, HTMLInputElement>())

  // Com três times ou mais, são quatro cartões lado a lado, e cada um encolhe.
  const apertado = times.length > 2
  const nova = { tamanho, apimentado: pacote === 'com', times: timesParaJogar(times) }

  // O que falta só aparece depois da primeira tentativa, e some assim que é corrigido.
  const conferida = tentou ? criarPartida(nova) : null
  const erros = conferida && !conferida.ok ? conferida.erros : []

  function abrirCortinas() {
    if (iniciarPartida(nova).length === 0) aoComecar()
    else setTentou(true)
  }

  return (
    <Palco>
      <main className={telas.area}>
        <Cabecalho titulo="Quem vai jogar?">
          <BotaoDiscreto aoApertar={aoVoltar}>Voltar</BotaoDiscreto>
          <Botao ref={comecar} tipo="principal" tecla="Espaço" aoApertar={abrirCortinas}>
            Abrir as cortinas
          </Botao>
        </Cabecalho>

        <div className={`${estilos.times} ${apertado ? estilos.quatroColunas : ''}`}>
          {times.map((time, i) => {
            const erro = erros.find(
              (candidato) => 'time' in candidato && candidato.time === time.id,
            )
            return (
              <CartaoDoTime
                key={time.id}
                time={time}
                apertado={apertado}
                podeRemover={times.length > LIMITE_DE_TIMES.minimo}
                erro={erro && mensagemDoErro(erro)}
                refDoPrimeiro={(campo) => {
                  if (campo) primeirosCampos.current.set(i, campo)
                  else primeirosCampos.current.delete(i)
                }}
                aoTerminar={() => (primeirosCampos.current.get(i + 1) ?? comecar.current)?.focus()}
              />
            )
          })}
          {times.length < LIMITE_DE_TIMES.maximo && (
            <button type="button" className={estilos.adicionar} onClick={adicionarTime}>
              + Adicionar time
            </button>
          )}
        </div>

        <div className={estilos.escolhas}>
          <Opcoes
            legenda="Tamanho da partida"
            opcoes={TAMANHOS.map((opcao) => {
              const { de, ate } = duracaoEsperada(opcao.valor, times.length)
              return { ...opcao, apoio: `${de} a ${ate} min` }
            })}
            escolhida={tamanho}
            aoEscolher={setTamanho}
          />
          <Opcoes
            legenda="Pacote apimentado"
            opcoes={PACOTES}
            escolhida={pacote}
            aoEscolher={setPacote}
          />
        </div>
      </main>
    </Palco>
  )
}
