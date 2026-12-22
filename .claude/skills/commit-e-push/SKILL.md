---
name: commit-e-push
description: Define como criar commits e fazer push neste repositório, com conventional commits, commits atômicos e zero rastro de IA no histórico. Use esta skill SEMPRE que for commitar, versionar ou subir código, em qualquer formulação ("commita isso", "faz um commit", "sobe pro git", "salva o trabalho", "pusha"), ao encerrar uma fase ou tarefa que pede commit, e antes de qualquer `git commit` ou `git push` que você for executar, mesmo que o usuário não tenha usado a palavra commit.
---

# Commit e push

## Regra zero: nenhum rastro de IA no histórico

O histórico deste repo é do autor humano. É proibido, em mensagem de commit, corpo, trailer, descrição de PR ou qualquer arquivo commitado:

- `Co-Authored-By: Claude ...` ou qualquer trailer de coautoria de IA
- "Generated with Claude Code", "🤖", links para claude.com/anthropic
- Qualquer menção a Claude, IA, assistente ou geração automática

Exceção: `CLAUDE.md`, `.claude/`, `docs/` e `phases/` são a configuração do ambiente de desenvolvimento e podem citar a ferramenta pelo nome. Código, README, textos do jogo e mensagens de commit, nunca.

Defesa em três camadas:

1. **Config**: `.claude/settings.json` do projeto deve conter `"attribution": { "commit": "", "pr": "" }`. Se o arquivo não existir ou não tiver essa chave, crie/corrija antes do primeiro commit.
2. **Antes do commit**: inspecione a mensagem final que você vai passar ao `git commit`. Ela não pode conter nada da lista acima.
3. **Depois do commit, antes do push**: `git log -1 --format=full` e confirme que nenhum trailer foi anexado. Se aparecer, `git commit --amend` para limpar antes do push.

## Formato: conventional commits

`tipo(escopo): descrição`, em português, modo imperativo, minúscula, sem ponto final, título com no máximo 72 caracteres.

- Tipos: `feat`, `fix`, `test`, `refactor`, `docs`, `chore`, `perf`, `ci`
- Escopos deste projeto: `regras`, `palavras`, `estado`, `telas`, `tabuleiro`, `rodada`, `carta`, `sons`, `estilo`, `docs`, `skills` (omita quando a mudança é transversal)
- Corpo (opcional, separado por linha em branco): explica o **porquê** quando não é óbvio. O *o quê* o diff já mostra. Referência a um documento é bem-vinda (`docs/regras.md, seção 5`).
- Breaking change: `!` após o escopo e explicação no corpo.

**Exemplos bons:**

- `feat(regras): passa a vez para quem vence o todos jogam`
- `fix(carta): mantém acentos ao decodificar a palavra`
- `test(palavras): sorteio só repete quando a categoria acaba`
- `docs: marca a fase 2 como concluída`

**Exemplos proibidos:**

- `chore: updates` (não diz nada)
- `feat: várias melhorias no tabuleiro e nos sons` (não é atômico)
- Qualquer mensagem terminando em `🤖 Generated with Claude Code` (regra zero)

## Boas práticas de commit

- **Atômico**: uma mudança lógica por commit. Se a descrição precisa de um "e", divida em dois commits. Commits pequenos ao longo do trabalho, nunca um commitzão no fim da fase.
- **Stage seletivo**: `git add` por caminho, revisando `git status` antes. Nunca `git add -A` às cegas.
- **Revise o diff**: `git diff --staged` antes de todo commit. É onde se pega segredo vazado, `console.log` de debug, código comentado e arquivo que não deveria estar ali.
- **Nunca commitar**: `.env` e qualquer segredo, `node_modules`, `dist`, código morto. Se algo disso não está no `.gitignore`, corrija o `.gitignore` no mesmo commit.

## Push

- Push só com `pnpm lint`, `pnpm typecheck` e `pnpm test` verdes.
- Sem repositório remoto configurado (`git remote` vazio): faça só o commit e avise.
- Trabalho direto na `main` é aceitável neste projeto solo; `git push --force` na `main`, nunca. Se o histórico precisar de conserto que exija force push, pare e traga ao usuário antes.
- Push falhou por divergência remota: `git pull --rebase`, resolva, rode os testes de novo, push. Sem merge commit de sincronização desnecessário.

## Checklist final (antes de cada push)

1. Mensagens seguem conventional commits e são atômicas?
2. `git log --format=full` dos commits novos: zero rastro de IA?
3. Diff revisado, sem segredo/debug/morto?
4. Lint, tipos e testes verdes?
