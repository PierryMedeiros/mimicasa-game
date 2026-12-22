---
name: plan-phase
description: Planeja a próxima fase de desenvolvimento do Mimicasa sem escrever código. Use quando o usuário pedir para planejar uma fase, preparar a próxima fase ou digitar /plan-phase, com ou sem número.
argument-hint: "[número da fase]"
---

# Planejar uma fase

Fase pedida: $ARGUMENTS

O resultado desta skill é um plano em `phases/plans/phaseN-plan.md`. **Não crie nem altere código do jogo aqui.**

Esta skill roda quando o usuário pede e também sozinha, logo depois de encerrar uma fase.

## 1. Escolha a fase

- Sem número: use o menor N que ainda tenha `phases/phaseN.md` sem `-completed`.
- Com número: use a fase pedida. Se alguma fase anterior ainda não estiver `-completed`, pare e avise o usuário.
- Se a fase já estiver `-completed`, pare e diga isso.
- Se já existir um plano para a fase, leia o plano e pergunte se é para revisar ou refazer.

## 2. Reúna o contexto

1. Leia o arquivo da fase inteiro.
2. Leia os documentos da seção "Ler antes". Não leia os outros sem motivo.
3. Veja as imagens de `docs/referencias/` citadas na fase.
4. Olhe o código que já existe nas pastas que a fase vai tocar. O plano parte do código real, não do que os documentos imaginam.
5. Da fase 2 em diante, rode `pnpm typecheck`, `pnpm lint` e `pnpm test`. Se algo já estiver quebrado, avise antes de planejar.

## 3. Confirme as bibliotecas

Para cada biblioteca que a fase usa, confira a API na versão instalada em `package.json`. Use o Context7, se estiver disponível, ou a documentação oficial. Não confie na memória para nomes de funções e opções.

## 4. Tire as dúvidas

Pergunte só o que muda o plano e que os documentos não respondem. Para cada pergunta, traga opções, diga qual recomenda e por quê, e deixe o usuário decidir. O que tiver uma resposta óbvia, resolva e registre em "Decisões".

## 5. Escreva o plano

Use este modelo:

```markdown
# Plano da fase N: título

## Resumo
Duas ou três frases sobre o que vai existir no fim.

## Decisões
- Decisão e motivo.

## Tarefas
### 1. Nome da tarefa
- Arquivos: criar X, alterar Y
- O que fazer: ...
- Como verificar: teste, comando ou o que olhar na tela
- Commit: tipo(escopo): descrição

## Critérios de pronto
Copie os da fase e diga ao lado como cada um será comprovado.

## Só o usuário pode fazer
Testes em aparelho de verdade, autorizações e decisões.

## Riscos
O que pode dar errado e o plano B.
```

Regras do plano:

- Cada tarefa cabe em um commit e deixa o projeto funcionando.
- Lógica de `src/regras/` e `src/palavras/` começa pelo teste.
- Cada tarefa e cada critério de pronto da fase aparecem no plano.
- Nada fora do escopo da fase.
- Tudo o que o Claude consegue fazer é tarefa dele: comandos, conferência no navegador, push e deploy. Para o usuário ficam só autorizar login, testar em celular ou TV de verdade e decidir.
- Separe no plano, em "Só o usuário pode fazer", o que sobrar para ele. Se não sobrar nada, diga isso.
- A última tarefa é sempre publicar: lint, tipos, testes, build, push, deploy e conferência da página no ar.

## 6. Apresente e pare

Mostre no chat o resumo, as decisões que você tomou e a lista de tarefas, em poucas linhas. Termine pedindo o "pode executar", que vale como `/execute-phase N`. Não execute antes disso.
