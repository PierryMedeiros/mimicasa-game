# Arquitetura

## Stack

| Peça | Escolha | Papel |
|---|---|---|
| Linguagem | TypeScript, modo estrito | Tudo |
| Interface | React | Telas e componentes |
| Build | Vite | Desenvolvimento e site estático |
| Animação | `motion` (importar de `motion/react`) | Transições e peões |
| Estado | `zustand` | Partida e configurações |
| Som | `howler` | Tocar os arquivos de `public/sons/` |
| QR code | `qrcode.react` (`QRCodeSVG`) | Carta secreta |
| Fontes | `@fontsource/bowlby-one` e `@fontsource-variable/lexend` | Embutidas, sem depender de internet |
| Estilo | CSS Modules e variáveis CSS | Sem framework de CSS |
| Testes | `vitest` | Regras e palavras |
| Lint | `oxlint`, que já vem no modelo do Vite, e `prettier` | Qualidade |
| Pacotes | `pnpm` | |
| Deploy | `wrangler`, como dependência de desenvolvimento | Publicar o `dist/` no Cloudflare Workers |

Conjunto instalado, compilado e testado em 22/12/2026 com: React 19.3.1, Vite 8.4.5, TypeScript 7.1.2, Motion 15.0.3, Zustand 5.1.1, Howler 2.2.4, qrcode.react 4.2.0, Vitest 5.1.2, pnpm 10.28 e Node 22. O Wrangler 4.176.1 foi testado no mesmo dia, com pnpm 11.7.0 e Node 24.11.1, e exige Node 22.19 ou mais novo.

Na fase 1 foram instalados Zustand 5.1.0 e o resto igual, porque o pnpm 11 segura versões recém-lançadas. Vale o que está no `pnpm-lock.yaml`.

São versões recentes. Confira a documentação da versão instalada antes de usar uma API.

**Hospedagem:** Cloudflare Workers, só com arquivos estáticos, no plano gratuito, desde a fase 1. Veja a seção Publicação.

## Pastas

```text
conteudo/palavras/        Palavras em JSON, uma por categoria
public/sons/              Arquivos de som
scripts/                  Ferramentas de apoio, como a geração dos sons
src/
  main.tsx                Decide entre o jogo e a carta do celular
  marca.ts                Nome do jogo em um lugar só
  armazenamento.ts        Ler e guardar no navegador, com versão e sem quebrar
  regras/                 Motor puro: tipos, tabuleiros, ações e testes
  palavras/               Carregar, sortear e lembrar as usadas
  estado/                 Stores da partida, das configurações e do cadastro dos times, e o baralho
  atalhos/                Único ouvinte de teclado e bloqueio na troca de tela ou de etapa
  telas/                  Uma pasta por tela
  componentes/            Palco, Peao, Dado, Ampulheta, Botao...
  carta/                  Página do celular e código do QR
  sons/                   Lista e controle dos sons. A página do celular não usa
  estilos/                tokens.css e base.css
```

Dependências só apontam para dentro: `telas` usa `estado`, `estado` usa `regras` e `palavras`. `palavras` só usa os tipos de `regras`, e `regras` não importa nada do projeto. `armazenamento.ts` não depende de ninguém e serve a `palavras` e `estado`.

## Motor de regras

Uma função pura: `reduzir(partida, acao) => partida`.

- Não sorteia nada. Quem chama sorteia e manda o valor dentro da ação. Assim, todo teste é previsível.
- Ação inválida para a fase atual devolve a mesma partida, sem erro. Isso protege contra clique duplo.
- Tudo em `Partida` é serializável em JSON.

Os tipos ficam em `src/regras/tipos.ts`. O que não é óbvio neles:

- `rodada` só existe depois que a categoria e a palavra são definidas. Antes disso ela é `null`, e os seletores de `src/regras/seletores.ts` dizem quem vai jogar.
- Na rodada normal, "Seu time acertou?" usa `CONFIRMAR_TIME`, com o time da vez, para "Sim" e `CONFIRMAR_NINGUEM` para "Não".
- O dado de números vem em `DEFINIR_CATEGORIA` e fica em `rodada.dado`. `ACERTOU` e `CONFIRMAR_TIME` só dizem quem acertou. No empate, o dado continua o mesmo.
- Na fase `ordem`, `timeDaVez` ainda não vale.
- Ação com valor impossível, como dado fora de 1 a 6 ou palavra vazia, também devolve a mesma partida.

`anterior` guarda o estado para onde "Desfazer" volta: a pergunta do resultado ou, se o time desistiu, a carta. O `anterior` dele fica vazio, para não crescer sem limite.

A posição do peão e a vez mudam na ação do resultado. Durante o `movimento`, `timeDaVez` já é o próximo time, e quem anda é `movimento.time`. Se `movimento.para` é o Fim, `MOVIMENTO_CONCLUIDO` leva à vitória. A tela anima de `movimento.de` até `movimento.para` e, no fim, manda `MOVIMENTO_CONCLUIDO`. Ao desfazer, ela precisa cancelar a animação, para um aviso atrasado não encerrar o movimento seguinte. No Motion, `stop()` cancela sem chamar `onComplete`.

A tela age com `agirSobre(partida, ...acoes)`, de `src/estado/partida.ts`: se a partida já não é a que ela mostrou, nada acontece. Isso protege contra toque repetido e animação atrasada.

O menu abre por cima da partida, que continua montada e `inert`. O teclado tem camadas (`CamadaDeAtalhos`): só a de cima recebe teclas. Carta, mímica e pergunta são telas cheias, em `src/telas/partida/rodada/`, e `telaDaFase` diz qual aparece.

A posição das casas e o pulo do peão são funções puras em `src/componentes/tabuleiro/`, testadas sem navegador.

## Relógio

- O tempo fica fora do motor, em um hook. Guarde o instante final com `performance.now()` e calcule o restante a cada quadro. Não some intervalos de `setInterval`, porque eles atrasam.
- No zero, dispare `TEMPO_ESGOTADO` uma vez só.
- A aba escondida não pausa o tempo. Sem quadros para desenhar, quem encerra é um `setTimeout`. O menu da partida pausa: guarde o restante ao abrir e recalcule o instante final ao fechar.

## Palavra secreta pelo QR code

1. O QR code contém um link para o próprio site: `ENDERECO/#/c/CODIGO`.
2. `CODIGO` é o par categoria e palavra, em JSON e base64url com UTF-8. Não é segurança, é só para a palavra não aparecer na prévia do link na câmera.
3. O celular abre a página, `main.tsx` vê `#/c/` e carrega apenas a carta, com `import()`, sem o peso do jogo.
4. O que vem depois do `#` não sai do celular. Nada passa por servidor.

O QR code usa o nível de correção L, com margem de 4 módulos: quase todas as palavras dão 33×33. Os nomes das categorias ficam em `src/palavras/categorias.ts`, para o celular não baixar as listas.

**Endereço usado no QR code:**

1. Se o jogo foi aberto por um endereço que não seja `localhost` ou `127.0.0.1`, use `location.origin`.
2. Se foi aberto em `localhost` com `pnpm dev`, use o IP da rede, que o Vite injeta em `__IP_DA_REDE__`, com a mesma porta.
3. Se não houver IP, mostre um aviso curto e ofereça o modo "olhos fechados".

Configuração do Vite já testada:

```ts
import { networkInterfaces } from 'node:os'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

function ipDaRede(): string | null {
  if (process.env.MIMICASA_IP) return process.env.MIMICASA_IP
  for (const enderecos of Object.values(networkInterfaces())) {
    for (const e of enderecos ?? []) {
      if (e.family === 'IPv4' && !e.internal && !e.address.startsWith('169.254.')) return e.address
    }
  }
  return null
}

export default defineConfig(({ command }) => ({
  plugins: [react()],
  server: { host: true },
  define: {
    __IP_DA_REDE__: JSON.stringify(command === 'serve' ? ipDaRede() : null),
  },
  test: { environment: 'node' },
}))
```

Cuidados:

- Para testar o QR code no celular, abra o endereço publicado no notebook. O caso 1 cuida do link, e o celular pode estar em qualquer rede.
- Testar com `pnpm dev` é opcional. Nesse caso, notebook e celular precisam estar no mesmo Wi-Fi, e valem os cuidados abaixo.
- Com VPN, Docker ou WSL, o IP escolhido pode ser o errado. `MIMICASA_IP=192.168.0.10 pnpm dev` força o certo.
- O desenvolvimento roda no WSL2. Por padrão, o celular pode não alcançar o servidor pelo Wi-Fi, mesmo com `MIMICASA_IP`, que só muda o endereço escrito no QR code. Resolver esse acesso é opcional. Se um dia for preciso, siga a documentação oficial da Microsoft.
- Um firewall pode bloquear a porta 5173 para o celular.
- Pelo Wi-Fi, com `pnpm dev`, o celular abre em `http`, que não é contexto seguro. Não use na página da carta recursos que exigem `https`, como `crypto.subtle`, `crypto.randomUUID` ou a área de transferência.

## Publicação

Endereço: https://mimicasa.mimicasa.workers.dev

A publicação é feita pelo terminal, pelo Claude: `pnpm build` e depois `npx wrangler deploy`. O push na `main` guarda o código no GitHub, mas não publica. Publique antes de pedir o teste do usuário e no encerramento de cada fase, sempre a partir de código que já está na `main`.

O Worker só entrega os arquivos de `dist/`. Não há código de Worker, então o `wrangler.jsonc` não tem `main`:

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "mimicasa",
  "compatibility_date": "AAAA-MM-DD", // dia em que o arquivo foi criado
  "assets": { "directory": "./dist" }
}
```

| Configuração | Valor | Onde fica |
|---|---|---|
| Nome do Worker | `mimicasa` | `wrangler.jsonc` |
| Subdomínio da conta | `mimicasa` | Conta da Cloudflare. Vale para todos os Workers dela |
| Versão do Node | A usada no desenvolvimento | `.node-version`, na raiz |
| Versão do pnpm | A usada no desenvolvimento, exata | `packageManager`, no `package.json` |
| Versão do Wrangler | A do `package.json` | `devDependencies` |

O pnpm 11 bloqueia os scripts de instalação de `esbuild` e `workerd`, que vêm com o Wrangler, e os comandos `pnpm` falham até o projeto decidir sobre eles. O jogo não precisa desses scripts. No `pnpm-workspace.yaml`:

```yaml
allowBuilds:
  esbuild: false
  workerd: false
```

- Para conferir sem publicar: `pnpm build` e depois `npx wrangler deploy --dry-run`. Sem a pasta `dist/`, ele falha.
- O Wrangler cria a pasta `.wrangler/`, que fica no `.gitignore`.
- O Wrangler mostra um aviso sugerindo a CLI `cf`. Ignore: o projeto usa o Wrangler.
- O login fica salvo fora do projeto, em `~/.config/.wrangler/`. Se expirar, rode `npx wrangler login --device --scopes account:read user:read workers:write workers_scripts:write`: o usuário abre o link e autoriza. No WSL, o login comum, que volta por `localhost:8976`, não funcionou.
- O Wrangler avisa que faltam permissões depois desse login. É esperado: só pedimos as que o deploy usa.
- O endereço tem o formato `NOME-DO-WORKER.SUBDOMINIO.workers.dev`.
- Os acessos a arquivos estáticos são gratuitos e sem limite.
- O site é público: quem tiver o endereço abre o jogo. Nada secreto pode ir para o código.
- O deploy muda o jogo que está no ar. Só publique com lint, tipos, testes e build passando.
- Continua sem servidor: nada de código de Worker, banco de dados ou variáveis lidas pelo jogo.

## Armazenamento local

Tudo em `localStorage`, sempre com `try/catch` e com valor padrão se faltar ou vier quebrado.

| Chave | Conteúdo |
|---|---|
| `mimicasa:config` | Tempo, modo da palavra, volume |
| `mimicasa:partida` | Partida em andamento, para continuar depois |
| `mimicasa:usadas` | Palavras que já saíram, por categoria e lista |
| `mimicasa:times` | Times e jogadores do cadastro, salvos enquanto se digita |

Guarde um número de versão junto. Versão diferente: descarte e comece do zero, sem quebrar a tela. `src/armazenamento.ts` já cuida da versão e dos erros. Quem lê confere o formato dos dados.

A partida é conferida campo por campo em `src/estado/validarPartida.ts`. Se os tipos de `Partida` mudarem, atualize a conferência e a versão.

## Escala da TV

As telas do jogo são desenhadas em um palco fixo de 1920×1080, escalado por `min(largura/1920, altura/1080)` com `transform: scale()` e centralizado sobre `--palco-900`. O que se vê no notebook é o que se vê na TV. A carta do celular fica fora do palco e é responsiva.

## Testes

- `src/regras/` e `src/palavras/`: cobertura de todas as regras, com casos nomeados pela regra.
- Telas: sem testes automáticos obrigatórios. A verificação é comparar com as imagens de `docs/referencias/` e seguir o teste manual da fase.
