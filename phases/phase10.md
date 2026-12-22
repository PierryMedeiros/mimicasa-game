# Fase 10: Teste na TV e ajustes

## Objetivo

Deixar o jogo pronto para a noite em família, testado no notebook, na TV e nos celulares de verdade.

## Ler antes

- `docs/ux-ui.md`
- `docs/visao.md`, Princípios

## Tarefas

1. **Roteiro de teste** em `docs/teste-na-tv.md`, para o usuário seguir na sala e anotar.
2. **Imagem na TV:** corte nas bordas, cores, nitidez e leitura a 3 metros. Se a TV cortar a imagem, crie um ajuste de margem nas configurações.
3. **Som pela TV:** atraso e volume pelo HDMI.
4. **QR code na TV:** leitura do sofá, com a luz acesa e apagada.
5. **Partida longa:** uma partida completa sem travar, sem esquentar demais o notebook e sem a tela apagar. Se apagar, use o bloqueio de tela do navegador, onde houver.
6. **Celulares da família:** abrir a carta em cada um.
7. **Partida de teste com a família** e coleta do que travou, confundiu ou cansou.
8. **Correções** do que for defeito. Ideias novas vão para "Ideias para depois".
9. **Limpeza final:** código morto, dependências sem uso, documentos atualizados.

## Fora do escopo

Divulgação e funções novas.

## Critérios de pronto

- [ ] Uma partida completa jogada na TV, do início à vitória.
- [ ] Quem nunca viu o jogo entende de quem é a vez e o que fazer, sem explicação.
- [ ] Todo defeito encontrado foi corrigido ou registrado.
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm test` e `pnpm build` passam.
- [ ] Os documentos descrevem o jogo como ele ficou.

## Teste manual

A própria partida em família, com o roteiro de `docs/teste-na-tv.md`.

## Registro

Preencher ao concluir: data, o que mudou em relação ao plano, pendências.
