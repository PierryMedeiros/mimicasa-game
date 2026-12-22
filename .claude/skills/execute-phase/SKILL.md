---
name: execute-phase
description: Executa o plano de uma fase do Mimicasa, verifica os critérios de pronto e encerra a fase. Use quando o usuário pedir para executar, implementar ou continuar uma fase já planejada, ou digitar /execute-phase, com ou sem número.
argument-hint: "[número da fase]"
---

# Executar uma fase

Fase pedida: $ARGUMENTS

Chamar esta skill vale como aprovação do plano da fase. "Pode executar", dito depois do resumo do plano, vale o mesmo.

**Tudo o que você conseguir fazer, você faz.** Só peça ao usuário para autorizar um login no navegador, testar em celular ou TV de verdade e decidir. Nunca mande o usuário rodar um comando que você pode rodar.

## 1. Antes de começar

- Sem número: use o menor N que ainda tenha `phases/phaseN.md` sem `-completed`.
- Sem `phases/plans/phaseN-plan.md`: pare e sugira `/plan-phase N`.
- Rode `git status`. Se houver mudanças que não são suas, pergunte o que fazer com elas.
- Leia o arquivo da fase, o plano e os documentos de "Ler antes".
- Se o plano já tiver tarefas marcadas, continue da primeira que falta.

## 2. Execute tarefa por tarefa

Para cada tarefa do plano, na ordem:

1. Faça só o que a tarefa pede.
2. Em `src/regras/` e `src/palavras/`, escreva o teste primeiro.
3. Verifique como o plano manda.
4. Rode `pnpm typecheck`, `pnpm lint` e `pnpm test`, assim que existirem.
5. Marque a tarefa como feita no plano.
6. Faça o commit seguindo a skill `commit-e-push`.

Se a realidade contrariar o plano:

- **Ajuste pequeno, mesmo resultado:** siga em frente e anote no plano.
- **Muda regra do jogo, visual, escopo ou arquitetura:** pare, explique em poucas linhas, traga opções com a sua recomendação e espere a resposta.

Não enfraqueça um teste para ele passar. Se o teste estiver errado, explique por quê antes de mudar.

## 3. Verifique a fase

1. Rode `pnpm typecheck`, `pnpm lint`, `pnpm test` e `pnpm build`. Os quatro precisam passar.
2. Percorra os critérios de pronto um por um, com a prova de cada um. "Deve funcionar" não é prova.
3. Se a fase tiver tela, abra o jogo em 1920×1080 e compare com a imagem de `docs/referencias/`. Use o Chromium do Playwright, com o `playwright-core` instalado fora do projeto. Só se nenhum navegador abrir, diga isso e deixe a comparação no teste manual.
4. Confira as "Regras que não podem ser quebradas" do `CLAUDE.md`.

## 4. Publique para o teste

1. Com lint, tipos, testes e build passando, faça o push e rode `npx wrangler deploy`.
2. Se o login do Wrangler tiver expirado, rode `npx wrangler login --device --scopes account:read user:read workers:write workers_scripts:write` e mostre o link. O usuário só autoriza.
3. Abra o endereço publicado no navegador: a página abre, as fontes carregam e o palco aparece certo em vários tamanhos.

## 5. Peça só o que depende do usuário

Percorra o "Teste manual" da fase e faça você mesmo tudo o que der no navegador. Ao usuário, mostre o endereço publicado e a lista curta do que sobrou: celular ou TV de verdade, gosto e decisões. Diga o que ele deve ver em cada item e o que você não conseguiu verificar. Espere o ok. Se ele achar problema, corrija e repita as etapas 3 e 4.

## 6. Encerre a fase

Depois do ok, siga a lista "Ao terminar uma fase" do `CLAUDE.md`, sem pular itens:

1. Preencha o "Registro" no fim do arquivo da fase.
2. `git mv phases/phaseN.md phases/phaseN-completed.md`
3. Atualize a tabela de status e a "Fase atual" no `CLAUDE.md`.
4. Registre decisões novas em `docs/decisoes.md` e corrija documentos que ficaram desatualizados.
5. Rode lint, tipos, testes e build. Os quatro precisam passar.
6. Commit e push.
7. `npx wrangler deploy` e conferência da página no ar.

Resuma em até cinco linhas o que ficou pronto e o que mudou em relação ao plano.

## 7. Planeje a próxima fase

Logo depois de encerrar, sem esperar pedido, siga a skill `plan-phase` para a próxima fase. Mostre um resumo curto do plano e espere o "pode executar". **Não execute a próxima fase antes disso.** Se era a última fase, diga que o projeto terminou.
