import { Botao } from '../../componentes/botao/Botao.tsx'
import { Cabecalho } from '../../componentes/cabecalho/Cabecalho.tsx'
import { Cartao } from '../../componentes/cartao/Cartao.tsx'
import { Palco } from '../../componentes/palco/Palco.tsx'
import telas from '../tela.module.css'
import estilos from './ComoJogar.module.css'
import {
  DesenhoDaCarta,
  DesenhoDaMimica,
  DesenhoDasCasas,
  DesenhoDosDados,
  DesenhoDoFim,
  DesenhoDoPasso,
} from './desenhos.tsx'

const PASSOS = [
  {
    Desenho: DesenhoDosDados,
    titulo: 'Sorteie',
    texto: 'Um dado escolhe a categoria, e o outro, quantas casas vale.',
  },
  {
    Desenho: DesenhoDaCarta,
    titulo: 'Leia em segredo',
    texto: 'Só quem faz a mímica vê a palavra, no próprio celular.',
  },
  {
    Desenho: DesenhoDaMimica,
    titulo: 'Faça a mímica',
    texto: 'O time precisa adivinhar antes de a areia acabar.',
  },
  {
    Desenho: DesenhoDoPasso,
    titulo: 'Acertou? Ande',
    texto: 'O peão anda o que o dado vale e o time joga de novo. Errou, passa a vez.',
  },
  {
    Desenho: DesenhoDasCasas,
    titulo: 'Todos jogam',
    texto:
      'Na casa colorida, o primeiro a acertar anda. No "?", o time da vez escolhe a categoria.',
  },
  {
    Desenho: DesenhoDoFim,
    titulo: 'Vença no Fim',
    texto: 'Com o peão no Fim, acerte primeiro na sua vez.',
  },
]

export function ComoJogar({ aoVoltar }: { aoVoltar: () => void }) {
  return (
    <Palco>
      <main className={telas.area}>
        <Cabecalho titulo="Como jogar">
          <Botao tipo="principal" tecla="Espaço" aoApertar={aoVoltar}>
            Entendi
          </Botao>
        </Cabecalho>

        <ol className={estilos.passos}>
          {PASSOS.map(({ Desenho, titulo, texto }, i) => (
            <li key={titulo} className={estilos.passo}>
              <svg className={estilos.desenho} viewBox="-80 -100 160 200" aria-hidden="true">
                <Desenho />
              </svg>
              <div>
                <h2 className={estilos.titulo}>
                  {i + 1}. {titulo}
                </h2>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className={estilos.regras}>
          <Cartao className={estilos.regra}>
            <h2 className={estilos.vale}>Vale</h2>
            <p>Gestos, sinais combinados e mostrar nos dedos quantas palavras são.</p>
          </Cartao>
          <Cartao className={estilos.regra}>
            <h2 className={estilos.naoVale}>Não vale</h2>
            <p>Falar, fazer sons, soletrar, desenhar letras ou apontar para a resposta.</p>
          </Cartao>
        </div>
      </main>
    </Palco>
  )
}
