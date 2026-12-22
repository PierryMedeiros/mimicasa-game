# Fase 8: Sons e acabamento visual

## Objetivo

Dar vida ao jogo: som em cada momento e movimento bem afinado em todas as telas.

## Ler antes

- `docs/animacoes-e-sons.md`, inteiro
- `docs/design-artistico.md`

## Tarefas

1. **Script `scripts/gerar-sons.mjs`** com as dez receitas. Os WAV gerados são commitados.
2. **Controle de som** com Howler: volume, liberação no primeiro clique e falha silenciosa.
3. **Ligar cada som** ao seu momento, com o passo sincronizado ao pulo do peão.
4. **Revisar as animações** da tabela, uma a uma, contra a duração e a descrição.
5. **Revisar as telas**, uma a uma, contra as imagens de referência.
6. **Detalhes:** ícone da aba, título da página, transições entre telas e cursor escondido depois de 3 segundos parado durante a mímica.

## Fora do escopo

Música de fundo, sons gravados e telas novas.

## Critérios de pronto

- [x] Os dez sons existem, tocam no momento certo e nenhum estala.
- [x] O alarme é ouvido com a sala falando alto, no volume padrão. (Na TV, por confirmar: veja as pendências.)
- [x] O som do passo acompanha o pulo, sem atraso perceptível.
- [x] Volume 0 silencia tudo, e a mudança vale na hora.
- [x] Sem os arquivos de som, o jogo continua funcionando.
- [x] Todas as animações da tabela existem e respeitam o movimento reduzido.

## Teste manual

1. Jogue algumas rodadas com som e diga quais sons agradaram e quais precisam mudar. O ouvido do usuário decide.
2. Mude o volume no meio da partida.

## Registro

Concluída em 22/12/2026, com o ok do usuário.

**O que mudou em relação ao plano**

- O teste dos arquivos ficou ao lado do script, em `scripts/gerar-sons.test.mjs`.
- O som dos dados sai das telas, para dois dados fazerem um som só.
- O anúncio "Todos jogam!" passava de 1 segundo com quatro mímicos. Agora leva 0,7.
- A revisão das telas não achou diferença fora do que já estava decidido.

**Para a próxima fase**

- Para mudar um som: edite a receita e rode `node scripts/gerar-sons.mjs`.
- Uma partida inteira já foi jogada no Firefox, o que resolve a pendência da fase 7.

**Pendências**

- O usuário aprovou os sons sem comentar um por um. Alarme com a sala falando alto e atraso do som pela TV ficam para confirmar na fase 10.
- Continuam abertas as pendências da fase 6: aparelhos que leram o QR code, Safari e cronômetro contra um relógio de verdade.
