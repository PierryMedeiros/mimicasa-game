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

- [ ] No modo QR code, a palavra não aparece na tela da TV, no título da aba nem no console antes do resultado.
- [ ] O celular lê o QR code da TV a uns 3 metros e mostra a palavra com acentos certos.
- [ ] A carta abre no iPhone e no Android, no navegador padrão. O que não puder ser testado fica registrado.
- [ ] O cronômetro erra menos de 0,2 segundo em 90, comparado com um relógio.
- [ ] "Acertou!" no último instante não dispara também o fim do tempo.
- [ ] Pausar pelo menu e voltar mantém o tempo restante.
- [ ] Recarregar no meio da mímica volta para a carta, com a mesma palavra.
- [ ] "Desfazer" funciona depois de "Acertou!", "Não" e "Desistir".
- [ ] Sem IP de rede, o jogo avisa e oferece "olhos fechados".

## Teste manual

1. Depois do push que publica a fase, abra o endereço publicado no notebook e leia o QR code com o celular. Com `pnpm dev`, no mesmo Wi-Fi, é opcional.
2. Faça uma rodada com acerto, uma com o tempo esgotado e uma com desistência.
3. Marque um resultado errado de propósito e desfaça.
4. Troque para "olhos fechados" e faça mais uma rodada.

## Registro

Preencher ao concluir: data, o que mudou em relação ao plano, pendências.
