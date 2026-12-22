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

- [ ] Os dez sons existem, tocam no momento certo e nenhum estala.
- [ ] O alarme é ouvido com a sala falando alto, no volume padrão.
- [ ] O som do passo acompanha o pulo, sem atraso perceptível.
- [ ] Volume 0 silencia tudo, e a mudança vale na hora.
- [ ] Sem os arquivos de som, o jogo continua funcionando.
- [ ] Todas as animações da tabela existem e respeitam o movimento reduzido.

## Teste manual

1. Jogue algumas rodadas com som e diga quais sons agradaram e quais precisam mudar. O ouvido do usuário decide.
2. Mude o volume no meio da partida.

## Registro

Preencher ao concluir: data, o que mudou em relação ao plano, pendências.
