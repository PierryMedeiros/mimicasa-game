# Plano da fase 1: Base do projeto

## Resumo

No fim, o projeto roda com `pnpm dev`, passa em lint, tipos, teste e build, e mostra o logo "Mimicasa" sob o holofote em um palco de 1920×1080 que se ajusta a qualquer janela. O repositório está no GitHub, e cada push na `main` publica o site no Cloudflare Workers.

O conjunto foi ensaiado em 22/12/2026 fora do projeto, a partir do modelo do Vite: instalação, tipos, lint, teste, build e `wrangler deploy --dry-run` passaram com Node 24.11.1 e pnpm 11.7.0.

## Decisões

- **Versões: as que o pnpm resolver, travadas no `pnpm-lock.yaml`.** O pnpm 11 segura versões recém-lançadas. No ensaio vieram Zustand 5.1.0 (o documento cita 5.1.1), `@vitejs/plugin-react` 6.3.1, oxlint 1.98.0 e Wrangler 4.176.1. Não forçar as mais novas.
- **Node `24.11.1` e `pnpm@11.7.0`**, os usados no desenvolvimento. A imagem da Cloudflare vem com pnpm 10.11.1. No ensaio, essa versão leu o `packageManager` e trocou sozinha para a 11.7.0.
- **`"strict": true` escrito nos dois `tsconfig`.** O modelo do Vite não traz a opção. No TypeScript 7 ela já é o padrão, mas deixar escrito protege o que `docs/arquitetura.md` pede.
- **O `.gitignore` do modelo não é copiado.** O nosso é criado antes, na tarefa 1, já com as linhas úteis dele. O do modelo não tem `.env`, `.tmp-vite` nem `.wrangler`.
- **O exemplo do Vite é apagado antes da cópia**, ainda em `.tmp-vite`, para nunca entrar no histórico.
- **Prettier sem ponto e vírgula, aspas simples e 100 colunas**, o estilo do código de `docs/arquitetura.md`. O `.prettierignore` protege `CLAUDE.md`, `.claude/`, `docs/`, `phases/` e `conteudo/`, para o `pnpm format` não mexer neles.
- **O teste da fase é o do cálculo da escala do palco**, em uma função pura, no lugar de um teste de enfeite.
- **A escala usa JavaScript, não só CSS.** Dividir `100vw` por `1920px` dentro de `scale()` depende de navegador muito novo. Um `useSyncExternalStore` ligado ao evento `resize` resolve em todos.
- **Quem corta a sobra é o palco, não o `body`.** A carta do celular, na fase 6, fica fora do palco e pode precisar de rolagem.
- **Cortina é a sanefa de `telas.html`.** As cortinas fechadas da tela inicial, com abertura, ficam para as fases de tela e animação.
- **Foco visível em `--creme`**, como manda `docs/ux-ui.md`.
- **Nome do jogo:** a tela e o título da aba usam `src/marca.ts`. O `<title>` do `index.html` repete o nome, só para a aba não piscar o endereço antes de o código carregar.
- **Sem ícone da aba por enquanto.** Ele é da fase 8. Até lá, `<link rel="icon" href="data:,">` evita o ícone do Vite e o erro 404.
- **A página provisória fica em `src/telas/provisoria/`** e a fase 4 a apaga. `main.tsx` ainda não decide entre jogo e carta: isso é da fase 6.
- **Conferência visual com o Chromium do Playwright**, que já existe na máquina, rodando do scratchpad. O Playwright não vira dependência do projeto.

## Tarefas

### [x] 1. Repositório e primeiro push

- Arquivos: criar `.gitignore`
- O que fazer:
  - Criar o `.gitignore` com `node_modules`, `dist`, `*.local`, `*.log`, `.env`, `.env.*`, `.tmp-vite`, `.wrangler` e `.DS_Store`.
  - `git init -b main`. Conferir que `.claude/settings.json` tem `attribution` vazio (tem).
  - Primeiro commit só com a documentação: `CLAUDE.md`, `.claude/`, `docs/`, `phases/` e `conteudo/`, incluindo este plano. Segundo commit com o `.gitignore`.
  - `git remote add origin https://github.com/PierryMedeiros/mimicasa-game.git`.
  - Conferir com `git log --format=full` que não há rastro de IA nas mensagens e fazer `git push -u origin main`.
- Como verificar: `git status` limpo, `git remote -v` certo e os dois commits visíveis no GitHub.
- Commits: `docs: registra a documentação do projeto` e `chore: ignora arquivos gerados e segredos`

### [x] 2. Projeto Vite sem o exemplo

- Arquivos: criar `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `.node-version`, `index.html`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `.oxlintrc.json`, `src/main.tsx`, `src/marca.ts`
- O que fazer:
  - `pnpm create vite@latest .tmp-vite --template react-ts --no-interactive`. Nunca usar a opção de sobrescrever.
  - Em `.tmp-vite`, apagar `README.md`, `.gitignore`, `public/`, `src/assets/`, `src/App.tsx`, `src/App.css` e `src/index.css`.
  - Copiar o resto para a raiz com `cp -rn`, que não sobrescreve, e remover `.tmp-vite`.
  - `package.json`: `name` `mimicasa`, `packageManager` `pnpm@11.7.0`. Scripts: `dev`, `build` (`tsc -b && vite build`), `preview`, `typecheck` (`tsc -b`) e `lint` (`oxlint`).
  - `.node-version` com `24.11.1`. `pnpm-workspace.yaml` com `allowBuilds` de `esbuild` e `workerd` em `false`.
  - `strict: true` em `tsconfig.app.json` e `tsconfig.node.json`.
  - `index.html`: `lang="pt-BR"`, título "Mimicasa" e o ícone vazio.
  - `src/marca.ts` exporta `NOME_DO_JOGO = 'Mimicasa'`. `src/main.tsx` define `document.title` e mostra o nome em um `h1` simples.
- Como verificar: `pnpm install`, `pnpm typecheck`, `pnpm lint` e `pnpm build` passam. `git status` não mostra mudança em `CLAUDE.md`, `.claude/`, `docs/` ou `conteudo/`. Busca por `vite.svg`, `react.svg`, `hero`, `Get started` e `tmp-vite` não acha nada fora de `docs/` e `phases/`.
- Commit: `chore: cria o projeto com vite, react e typescript`

### [x] 3. Dependências do jogo

- Arquivos: alterar `package.json` e `pnpm-lock.yaml`
- O que fazer:
  - `pnpm add motion zustand howler qrcode.react @fontsource/bowlby-one @fontsource-variable/lexend`
  - `pnpm add -D @types/howler vitest prettier wrangler`
- Como verificar: `pnpm install --frozen-lockfile` e `pnpm build` passam, sem erro de scripts bloqueados.
- Commit: `chore: instala as dependências do jogo`

### [x] 4. Configuração do Vite e formatação

- Arquivos: alterar `vite.config.ts` e `package.json`; criar `src/globais.d.ts`, `.prettierrc.json`, `.prettierignore`
- O que fazer:
  - Trocar o `vite.config.ts` pela configuração testada de `docs/arquitetura.md`, com `defineConfig` de `vitest/config`.
  - Em `src/globais.d.ts`, `declare const __IP_DA_REDE__: string | null`.
  - Prettier com `semi: false`, `singleQuote: true` e `printWidth: 100`. No `.prettierignore`: `CLAUDE.md`, `.claude`, `docs`, `phases`, `conteudo`, `dist` e `pnpm-lock.yaml`.
  - Script `format`: `prettier --write .`. Rodar uma vez.
- Como verificar: `pnpm typecheck` e `pnpm build` passam. Depois do `pnpm format`, `git status` só mostra arquivos de código e configuração. `pnpm dev` mostra os endereços "Local" e "Network".
- Commits: `chore: configura o vite com o ip da rede` e `chore: configura o prettier`

### [x] 5. Cores, fontes e tamanhos

- Arquivos: criar `src/estilos/tokens.css` e `src/estilos/base.css`; alterar `src/main.tsx`
- O que fazer:
  - `tokens.css`: as cores de `docs/design-artistico.md`, copiadas sem mudar valor, as duas famílias (`'Bowlby One'` e `'Lexend Variable'`) e os tamanhos da tabela de Tipografia como variáveis, com 28 px como o menor.
  - `base.css`: `box-sizing`, `body` sem margem, fundo `--palco-900`, texto `--creme` em Lexend, `button` e `input` herdando a fonte e `:focus-visible` com contorno grosso em `--creme`.
  - Em `main.tsx`, importar `@fontsource/bowlby-one` (só tem o peso 400), `@fontsource-variable/lexend`, `tokens.css` e `base.css`, nessa ordem.
- Como verificar: cada cor de `tokens.css` é igual à do documento. O build gera os arquivos `.woff2` das duas fontes em `dist/assets/`.
- Commit: `feat(estilo): adiciona cores, fontes e tamanhos do jogo`

### [x] 6. Cálculo da escala, com teste

- Arquivos: criar `src/componentes/palco/escala.ts` e `src/componentes/palco/escala.test.ts`; alterar `package.json`
- O que fazer:
  - Script `test`: `vitest run`.
  - Teste primeiro. `escalaDoPalco(largura, altura)` devolve `min(largura / 1920, altura / 1080)`. Casos: 1920×1080 dá 1; 960×540 dá 0,5; janela larga é limitada pela altura; janela estreita é limitada pela largura; 3840×2160 dá 2.
  - Exportar também `LARGURA_DO_PALCO` e `ALTURA_DO_PALCO`.
- Como verificar: ver o teste falhar antes e passar depois. `pnpm test`, `pnpm typecheck` e `pnpm lint` passam.
- Commit: `feat(telas): calcula a escala do palco`

### [x] 7. Palco com cortina e holofote

- Arquivos: criar `Palco.tsx`, `Palco.module.css`, `Cortina.tsx` e `Holofote.tsx` em `src/componentes/palco/`
- O que fazer:
  - `Palco`: um contêiner fixo que cobre a janela, com fundo `--palco-900` e `overflow: hidden`, e dentro dele a cena de 1920×1080 com fundo `--palco-800`, centralizada e com `transform: scale()`. A escala vem de `useSyncExternalStore`, que escuta `resize`.
  - `Holofote`: a função `holofote(cx, topo, base)` de `telas.html`, com `--palco-700` no facho e `--palco-600` na elipse.
  - `Cortina`: a função `cortina()` de `telas.html`, com 16 gomos alternando `--cortina` e `--cortina-escura` e o filete em `--luz`.
  - Ordem das camadas: holofote atrás, conteúdo no meio, cortina na frente. Os SVGs levam `aria-hidden`.
  - Cores sempre pelas variáveis, nunca em hexadecimal.
- Como verificar: junto com a tarefa 8, que coloca o palco na tela. Aqui, tipos, lint, teste e build.
- Commit: `feat(telas): cria o palco com cortina e holofote`

### [x] 8. Página provisória

- Arquivos: criar `src/telas/provisoria/Provisoria.tsx` e `Provisoria.module.css`; alterar `src/main.tsx`
- O que fazer: `Palco` com o holofote em `centro 960, topo 220, base 620`, os valores da tela da carta, e o `NOME_DO_JOGO` em um `h1`, Bowlby One, 170 px, `--creme`, centralizado. Uma linha de apoio em Lexend, "Em breve, a mímica sobe ao palco.", em 42 px e `--texto-suave`, para provar a segunda fonte. `main.tsx` passa a mostrar essa tela.
- Como verificar, com o Chromium, sobre o `pnpm preview`:
  - Imagens em 1920×1080, 2560×1080, 800×1000 e 390×844. A cena aparece inteira e centralizada, e a cortina e o holofote batem com `docs/referencias/04-carta-qr.png`.
  - Sem barra de rolagem: `scrollWidth` e `scrollHeight` não passam da janela.
  - Fontes: todas as requisições vão para o próprio endereço, `document.fonts.check` confirma as duas famílias e o console não tem erro.
- Commit: `feat(telas): mostra o logo na página provisória`

### [ ] 9. README

- Arquivos: criar `README.md`
- O que fazer: o que é o jogo, o que é preciso ter (Node e pnpm), como rodar e a tabela de comandos. Sem citar ferramenta de IA.
- Como verificar: leitura, e cada comando citado existe no `package.json`.
- Commit: `docs: adiciona o readme`

### [ ] 10. Wrangler

- Arquivos: criar `wrangler.jsonc`
- O que fazer: o conteúdo de `docs/arquitetura.md`, seção Publicação, com `name` `mimicasa` e `compatibility_date` do dia em que o arquivo for criado. Sem `main`. Ignorar o aviso que sugere a CLI `cf`.
- Como verificar: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `npx wrangler deploy --dry-run` passam, nessa ordem. `.wrangler/` não aparece no `git status`.
- Commit: `ci: configura a publicação no cloudflare workers`

### [ ] 11. Publicação

- Arquivos: alterar `README.md` e `docs/arquitetura.md`
- O que fazer, pela seção "Publicação, passo a passo" da fase:
  1. **Partes A e C, Claude:** conferir configurações, `git remote -v` e histórico, e fazer o push.
  2. **Parte D, usuário:** mostrar os passos do painel da Cloudflare, parar e esperar o endereço `workers.dev` ou o log do erro.
  3. **Parte E, Claude:** abrir o endereço com o Chromium e repetir a conferência das fontes. Depois, colocar o endereço no `README.md` e em `docs/arquitetura.md`, com commit e push.
  4. Confirmar que esse último push publicou sozinho: primeiro pelos checks do commit no GitHub, com `gh`. Se eles não mostrarem, pedir ao usuário para olhar a lista de deploys no painel.
- Como verificar: a página abre no endereço publicado, e o segundo deploy aparece sem passo manual.
- Commit: `docs: registra o endereço publicado`

Depois da tarefa 11 vêm o teste manual do usuário e o encerramento da fase, que não fazem parte das tarefas.

## Critérios de pronto

| Critério | Como será comprovado |
|---|---|
| `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm typecheck` e `pnpm lint` terminam sem erro. O teste pode ser um só, simples | Saída de cada comando, na tarefa 10. O `pnpm dev` sobe, responde e é encerrado |
| `CLAUDE.md`, `.claude/`, `docs/`, `phases/` e `conteudo/` continuam intactos | `git diff` do primeiro commit até o fim, nessas pastas: só as marcas deste plano e o endereço em `docs/arquitetura.md` |
| O palco mantém a proporção em janela larga, estreita e em tela cheia, sem barra de rolagem | Imagens e medidas da tarefa 8. Tela cheia de verdade, com F11, no teste manual |
| As duas fontes carregam com a internet desligada | Tarefa 8: arquivos no `dist/` e nenhuma requisição para fora do próprio endereço, com o acesso externo bloqueado no navegador |
| Nada do exemplo padrão do Vite sobrou | Busca da tarefa 2, repetida no fim, e conferência de `src/`, `public/` e `dist/` |
| `npx wrangler deploy --dry-run` passa depois do `pnpm build` | Saída do comando, na tarefa 10 |
| O jogo abre no endereço publicado, e um novo push na `main` atualiza o site sem nenhum passo manual | Tarefa 11, partes E.1 e E.3 |

## Riscos

- **O repositório do GitHub é público.** Conferido em 22/12/2026. O primeiro push expõe a documentação, o `CLAUDE.md`, a pasta `.claude/`, as listas de palavras e o e-mail do autor nos commits. Se não for o desejado, o usuário muda para privado no GitHub antes de `/execute-phase 1`. O Workers Builds também funciona com repositório privado.
- **O nome ainda não foi consultado no registro de marcas.** `docs/decisoes.md` pede essa consulta antes de publicar. A publicação da fase 1 foi decidida depois, sem divulgação. Se o nome mudar, é preciso trocar `src/marca.ts`, o `<title>`, o `package.json`, o `wrangler.jsonc` e o Worker no painel.
- **O build da Cloudflare usar outro pnpm ou Node.** Plano B: definir as variáveis de build `PNPM_VERSION` e `NODE_VERSION` no painel.
- **Nome do Worker diferente do `wrangler.jsonc`.** O painel sugere o nome do repositório, `mimicasa-game`, e o build falha. O passo D.5 manda trocar para `mimicasa`.
- **A cópia do modelo sobrescrever algo.** O primeiro commit vem antes, e o `cp -rn` não sobrescreve. Plano B: `git restore` do arquivo.
- **Celular em pé mostra o palco bem pequeno.** É o esperado: no celular, esta fase só prova que o endereço abre. A carta, na fase 6, é responsiva.
