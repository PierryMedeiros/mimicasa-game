# Fase 1: Base do projeto

## Objetivo

Ter o projeto rodando, com ferramentas, pastas, cores, fontes e o palco de 1920×1080 prontos para as próximas fases. No fim, a página provisória está publicada na internet.

## Ler antes

- `docs/arquitetura.md`
- `docs/design-artistico.md`, seções Cores, Tipografia e Cenário

## Tarefas

1. **Git.** Se ainda não houver repositório, `git init -b main`. Primeiro commit só com a documentação que já existe. Confira o `.gitignore` antes: `node_modules`, `dist`, `.env`, `.tmp-vite` e `.wrangler`. Depois desse commit, conecte o repositório do GitHub, que já existe e está vazio, e faça o push da `main`:
   ```bash
   git remote add origin https://github.com/PierryMedeiros/mimicasa-game.git
   git push -u origin main
   ```
   Antes do push, confira o histórico pela skill `commit-e-push`. Lint, tipos e testes ainda não existem neste ponto e passam a valer nos próximos pushes.
2. **Projeto Vite.** A pasta já tem arquivos, então o criador do Vite se recusa a rodar nela. Crie em uma pasta temporária e traga os arquivos sem sobrescrever nada:
   ```bash
   pnpm create vite@latest .tmp-vite --template react-ts --no-interactive
   ```
   Apague o `README.md` da pasta temporária, copie o resto para a raiz e remova `.tmp-vite`. **Nunca use a opção de sobrescrever a pasta.** Troque o `name` do `package.json` para `mimicasa`.
3. **Dependências.** Instale as da tabela de `docs/arquitetura.md`, com `@types/howler`, `vitest`, `prettier` e `wrangler` como desenvolvimento. Crie também o `pnpm-workspace.yaml` com `allowBuilds`, o `.node-version` e o campo `packageManager`, como na seção Publicação do mesmo documento. Sem o `allowBuilds`, os comandos `pnpm` falham.
4. **Scripts.** `dev`, `build`, `preview`, `test`, `typecheck`, `lint` e `format`.
5. **Vite e TypeScript.** Use a configuração testada de `docs/arquitetura.md`, com `__IP_DA_REDE__` declarado em um arquivo de tipos.
6. **Pastas.** Crie a estrutura de `src/`, só com o que tiver conteúdo. Sem arquivos vazios de enfeite.
7. **Estilos.** `tokens.css` com as cores, `base.css` com fontes, tamanhos e foco visível.
8. **Palco.** Componente que escala 1920×1080 para qualquer janela, com a cortina e o holofote de `telas.html`.
9. **Página provisória.** Logo "Mimicasa" sob o holofote, para provar que tudo funciona. O nome vem de `src/marca.ts`.
10. **README.md** curto: o que é o jogo, como rodar e os comandos. Sem citar ferramenta de IA.
11. **Wrangler.** Crie o `wrangler.jsonc` na raiz, com `name` `mimicasa`, `compatibility_date` com a data do dia e `assets.directory` `./dist`. Sem código de Worker e sem `main`. Use o Wrangler e não migre para a CLI `cf`, mesmo que ele sugira.
12. **Publicação no Cloudflare Workers**, pelo terminal, com `npx wrangler deploy`. Siga a seção "Publicação, passo a passo".

O acesso do celular ao `pnpm dev` pelo Wi-Fi, no WSL, é opcional e não impede o fim da fase.

## Publicação, passo a passo

Configuração em `docs/arquitetura.md`, seção Publicação. O Claude faz tudo. O usuário só autoriza o login e decide o subdomínio.

1. Conferir que o `wrangler.jsonc`, o `.node-version` e o `packageManager` estão como em `docs/arquitetura.md`.
2. Rodar o login do Wrangler e mostrar o link. O usuário autoriza no navegador.
3. Conferir que `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam e que tudo está em commit e no GitHub.
4. Publicar com `npx wrangler deploy`. Se a conta não tiver subdomínio `workers.dev`, o usuário escolhe o nome.
5. Abrir o endereço publicado e confirmar que a página abre, que as fontes carregam e que o palco aparece certo em vários tamanhos.
6. Colocar o endereço no `README.md` e em `docs/arquitetura.md`.

## Fora do escopo

Regras, telas reais, som, domínio próprio e divulgação.

## Critérios de pronto

- [x] `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm typecheck` e `pnpm lint` terminam sem erro. O teste pode ser um só, simples.
- [x] `CLAUDE.md`, `.claude/`, `docs/`, `phases/` e `conteudo/` continuam intactos.
- [x] O palco mantém a proporção em janela larga, estreita e em tela cheia, sem barra de rolagem.
- [x] As duas fontes carregam com a internet desligada.
- [x] Nada do exemplo padrão do Vite sobrou.
- [x] `npx wrangler deploy --dry-run` passa depois do `pnpm build`.
- [x] O jogo abre no endereço publicado, e um novo `npx wrangler deploy` atualiza o site.

## Teste manual

O Claude confere no navegador: logo no palco, com cortina e holofote, e a cena inteira em vários tamanhos de janela.

Só o usuário pode testar:

1. No celular, com o Wi-Fi desligado, abra o endereço publicado. A página deve abrir. É por ele que o QR code será testado na fase 6.
2. Opcional: na TV, por HDMI, abra o mesmo endereço em tela cheia (F11). O palco deve ocupar a tela, sem barra de rolagem.

## Registro

Concluída em 22/12/2026, com o ok do usuário.

**No ar:** https://mimicasa.mimicasa.workers.dev

**O que mudou em relação ao plano**

- A publicação passou do Workers Builds, no painel, para `npx wrangler deploy`, no terminal. O push não publica.
- O login comum do Wrangler não completou no WSL. Funcionou o login por código, com `--device`.
- O Wrangler registrou sozinho o subdomínio `mimicasa` no primeiro deploy, antes de o usuário escolher. O usuário manteve o nome.

**Pendências**

- Consultar o nome "Mimicasa" no registro de marcas antes de divulgar o jogo.
