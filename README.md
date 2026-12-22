# Mimicasa

Jogo de mímica com tabuleiro para jogar em família. O notebook roda o jogo no navegador, a TV mostra a imagem por HDMI e quem faz a mímica vê a palavra secreta no próprio celular, por QR code.

É um site estático: sem servidor, sem conta e sem banco de dados.

Jogam de 2 a 4 times, com 2 a 8 pessoas em cada. As regras estão em `docs/regras.md`, e o jogo tem um resumo em "Como jogar".

## Como rodar

Você precisa do Node, na versão do arquivo `.node-version`, e do pnpm, na versão do campo `packageManager` do `package.json`.

```bash
pnpm install
pnpm dev
```

Depois, abra `http://localhost:5173` no navegador.

## Comandos

| Comando          | O que faz                          |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | Roda o jogo no notebook            |
| `pnpm test`      | Roda os testes                     |
| `pnpm typecheck` | Confere os tipos                   |
| `pnpm lint`      | Procura problemas no código        |
| `pnpm format`    | Formata o código                   |
| `pnpm build`     | Gera o site estático em `dist/`    |
| `pnpm preview`   | Abre no navegador o site já gerado |

## Publicação

O jogo está em https://mimicasa.mimicasa.workers.dev, no Cloudflare Workers. Para publicar uma versão nova:

```bash
pnpm build
npx wrangler deploy
```
