---
name: execute-phase
description: Executa o plano de uma fase do Mimicasa, verifica os critérios de pronto e encerra a fase. Use quando o usuário pedir para executar, implementar ou continuar uma fase já planejada, ou digitar /execute-phase, com ou sem número.
argument-hint: "[número da fase]"
---

# Executar uma fase

Fase pedida: $ARGUMENTS

Chamar esta skill vale como aprovação do plano da fase.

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
3. Se a fase tiver tela, abra o jogo em 1920×1080 e compare com a imagem de `docs/referencias/`. Sem acesso a um navegador, diga isso e deixe a comparação no teste manual.
4. Confira as "Regras que não podem ser quebradas" do `CLAUDE.md`.

## 4. Peça o teste manual

Mostre ao usuário o roteiro "Teste manual" da fase, com o que ele deve ver em cada passo. Diga também o que você não conseguiu verificar. Espere o ok. Se ele achar problema, corrija e repita a etapa 3.

## 5. Encerre a fase

Depois do ok, siga a lista "Ao terminar uma fase" do `CLAUDE.md`, sem pular itens:

1. Preencha o "Registro" no fim do arquivo da fase.
2. `git mv phases/phaseN.md phases/phaseN-completed.md`
3. Atualize a tabela de status e a "Fase atual" no `CLAUDE.md`.
4. Registre decisões novas em `docs/decisoes.md` e corrija documentos que ficaram desatualizados.
5. Commit e, se houver repositório remoto, push.

Termine com um resumo de até cinco linhas: o que ficou pronto, o que mudou em relação ao plano e qual é a próxima fase. **Não comece a próxima fase.**
