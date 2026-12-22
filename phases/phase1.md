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
12. **Publicação no Cloudflare Workers**, pelo Workers Builds, com deploy automático a cada push na `main`. Siga a seção "Publicação, passo a passo".

O acesso do celular ao `pnpm dev` pelo Wi-Fi, no WSL, é opcional e não impede o fim da fase.

## Publicação, passo a passo

Configuração em `docs/arquitetura.md`, seção Publicação. As partes seguem esta ordem, porque cada uma depende da anterior. Nos passos do usuário, o Claude mostra as instruções, para e espera.

**A. Claude, no projeto**

1. Conferir que o `wrangler.jsonc`, o `.node-version` e o `packageManager` estão como em `docs/arquitetura.md`.
2. Conferir que `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `npx wrangler deploy --dry-run` passam, nessa ordem, e que tudo está em commit.

**B. Usuário, no GitHub**

Nada a fazer: o repositório `https://github.com/PierryMedeiros/mimicasa-game.git` já foi criado, e a tarefa 1 o conecta como `origin`.

**C. Claude, no projeto**

1. Conferir com `git remote -v` que o `origin` é o repositório acima.
2. Conferir o histórico pela skill `commit-e-push` e fazer o push do que falta na `main`.

**D. Usuário, no painel da Cloudflare**

1. Entrar em `dash.cloudflare.com`, com uma conta gratuita, e abrir "Workers & Pages".
2. Clicar em "Create application" e escolher "GitHub". Não escolher a opção do Pages.
3. Autorizar a Cloudflare no GitHub. Em "Only select repositories", liberar só o `mimicasa-game`.
4. Selecionar o repositório `mimicasa-game`.
5. Na configuração do projeto, preencher:
   - Nome do Worker: `mimicasa`, igual ao `name` do `wrangler.jsonc`. O painel pode sugerir o nome do repositório: troque.
   - "Build command": `pnpm build`.
   - "Deploy command": deixar o padrão, `npx wrangler deploy`.
   - Branch: `main`.
   - O resto fica como está. Não é preciso criar variáveis nem token.
6. Clicar em "Save and Deploy" e esperar o fim do build.
7. Passar ao Claude o endereço publicado, que termina em `workers.dev`. Se o build falhar, passar o log.

Os passos foram conferidos na documentação em 22/12/2026. Ela não detalha todos os campos da tela de criação, então os nomes podem variar um pouco.

**E. Claude, para conferir**

1. Abrir o endereço publicado e confirmar que a página e as fontes carregam.
2. Colocar o endereço no `README.md` e em `docs/arquitetura.md`, com commit e push.
3. Confirmar que esse push publicou sozinho. Se não der para ver de fora, pedir ao usuário para olhar a lista de deploys no painel.

## Fora do escopo

Regras, telas reais, som, domínio próprio e divulgação.

## Critérios de pronto

- [ ] `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm typecheck` e `pnpm lint` terminam sem erro. O teste pode ser um só, simples.
- [ ] `CLAUDE.md`, `.claude/`, `docs/`, `phases/` e `conteudo/` continuam intactos.
- [ ] O palco mantém a proporção em janela larga, estreita e em tela cheia, sem barra de rolagem.
- [ ] As duas fontes carregam com a internet desligada.
- [ ] Nada do exemplo padrão do Vite sobrou.
- [ ] `npx wrangler deploy --dry-run` passa depois do `pnpm build`.
- [ ] O jogo abre no endereço publicado, e um novo push na `main` atualiza o site sem nenhum passo manual.

## Teste manual

1. Rode `pnpm dev` e abra o endereço local. Deve aparecer o logo no palco, com cortina e holofote.
2. Redimensione a janela. A cena encolhe inteira, sem cortar.
3. No celular, com o Wi-Fi desligado, abra o endereço publicado. A página deve abrir. É por ele que o QR code será testado na fase 6.
4. Opcional: no celular, no mesmo Wi-Fi, abra o endereço "Network" que o `pnpm dev` mostra. No WSL, pode não abrir sem ajuste de rede, e isso não impede o fim da fase.

## Registro

Preencher ao concluir: data, o que mudou em relação ao plano, pendências.
