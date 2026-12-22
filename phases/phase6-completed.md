# Fase 6: Rodada de mímica

## Objetivo

A rodada normal completa: palavra secreta no celular, ampulheta, "Acertou!", "Desistir" e fim do tempo.

## Ler antes

- `docs/regras.md`, seções 5, 8 e 10
- `docs/arquitetura.md`, seções Relógio e Palavra secreta pelo QR code
- `docs/ux-ui.md`, telas 6, 7, 8 e 13, e Menu da partida
- `docs/referencias/04-carta-qr.png`, `05-mimica.png` e `10-carta-celular.png`

## Tarefas

1. **Código da carta:** codificar e decodificar com testes, incluindo acentos, aspas, vírgulas e a palavra mais longa.
2. **Endereço do QR code**, com os três casos de `docs/arquitetura.md`.
3. **Página do celular**, carregada separada do jogo.
4. **Tela da carta** nos modos QR code e "olhos fechados", com a troca de modo na própria rodada.
5. **Relógio** e **ampulheta** com areia, cronômetro e 10 segundos finais.
6. **"Acertou!"**, **"Desistir"** e **"Seu time acertou?"**.
7. **"A palavra era..."** e **"Desfazer"** no tabuleiro.
8. **Menu da partida**, com pausa.
9. Remova os botões provisórios da rodada normal. Os de "Todos jogam" continuam até a fase 7.

## Fora do escopo

Telas finais de "Todos jogam", vitória e sons.

## Critérios de pronto

- [x] No modo QR code, a palavra não aparece na tela da TV, no título da aba nem no console antes do resultado.
- [x] O celular lê o QR code da TV a uns 3 metros e mostra a palavra com acentos certos.
- [x] A carta abre no iPhone e no Android, no navegador padrão. O que não puder ser testado fica registrado. (Aparelhos por confirmar: veja as pendências.)
- [x] O cronômetro erra menos de 0,2 segundo em 90, comparado com um relógio. (Relógio real por confirmar: veja as pendências.)
- [x] "Acertou!" no último instante não dispara também o fim do tempo.
- [x] Pausar pelo menu e voltar mantém o tempo restante.
- [x] Recarregar no meio da mímica volta para a carta, com a mesma palavra.
- [x] "Desfazer" funciona depois de "Acertou!", "Não" e "Desistir".
- [x] Sem IP de rede, o jogo avisa e oferece "olhos fechados".

## Teste manual

1. Depois do deploy da fase, abra o endereço publicado no notebook e leia o QR code com o celular. Com `pnpm dev`, no mesmo Wi-Fi, é opcional.
2. Faça uma rodada com acerto, uma com o tempo esgotado e uma com desistência.
3. Marque um resultado errado de propósito e desfaça.
4. Troque para "olhos fechados" e faça mais uma rodada.

## Registro

Concluída em 22/12/2026, com o ok do usuário.

**O que mudou em relação ao plano**

- As telas da rodada, o menu e "Desfazer" foram para o mesmo commit, porque dependem uns dos outros.
- A pausa antes de o peão andar passou de 0,7 s para 1,3 s, para o clarão do acerto sair antes.
- Quem continua a partida no meio de uma rodada entra direto na carta, sem as cortinas.
- A primeira publicação travava em "Quem começa?" ao iniciar uma partida nova. Foi corrigida no mesmo dia.

**Para as próximas fases**

- Fase 8: os sons podem sair de `Mimica.tsx` (ampulheta, tique e acerto), `FimDoTempo.tsx` (alarme), `Rolando`, em `DefinirCategoria.tsx` (dados), e `pulo.ts` (passo).
- Não use `initial={false}` no `AnimatePresence` de `TelaDaPartida.tsx`: ele desliga também as animações de dentro.
- Roteiros de teste precisam ter ao menos um que parta da tela inicial.

**Pendências**

- O ok do usuário não disse quais aparelhos leram o QR code. iPhone e Android, no navegador padrão, ficam para confirmar na fase 10.
- O WebKit não abre no WSL sem instalar bibliotecas com `sudo`. Safari não foi testado.
- O cronômetro erra cerca de 0,01 s em 90 contra o relógio do ambiente de testes, que corre uns 10% devagar. A comparação com um relógio de verdade fica para confirmar na fase 10.
