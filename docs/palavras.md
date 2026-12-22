# Palavras

## O que já existe

As palavras estão prontas em `conteudo/palavras/`, um arquivo por categoria:

| Arquivo | Categoria | Livres | Apimentadas |
|---|---|---|---|
| `pessoa-lugar-animal.json` | P | 400 | 25 |
| `objeto.json` | O | 400 | 25 |
| `acao.json` | A | 400 | 25 |
| `dificil.json` | D | 400 | 25 |
| `lazer.json` | L | 400 | 25 |
| `mix.json` | M | 400 | 25 |

Total: 2.400 livres e 150 apimentadas. Nenhuma se repete, nem entre categorias.

Formato:

```json
{
  "categoria": "A",
  "nome": "Ação",
  "palavras": ["Andar", "Correr"],
  "apimentadas": ["Namorar", "Flertar"]
}
```

## Sorteio

1. A categoria já vem definida pelo dado ou pela escolha do time.
2. **Sem o pacote apimentado:** sorteie entre as livres ainda não usadas, com a mesma chance para todas.
3. **Com o pacote apimentado:** 1 em cada 4 sorteios, em média, sai da lista apimentada. O resto sai das livres. Sem esse peso, as 25 apimentadas sumiriam no meio das 400.
4. Marque a palavra como usada quando ela for sorteada, mesmo que o time desista.
5. Quando uma lista de uma categoria acabar, zere só o histórico daquela lista e siga. A primeira palavra depois de zerar não pode ser igual à última que saiu.

O histórico vale entre partidas e fica em `mimicasa:usadas`. Em partidas completas de dois times, com cerca de 46 rodadas, dá por volta de 50 partidas sem repetir palavra livre.

Em `src/palavras/`, a função de sorteio recebe o gerador de números aleatórios como parâmetro, para poder ser testada.

## Critérios para novas palavras

**É um jogo de palavras, não de frases.**

- O padrão é uma palavra só. Em Ação e Difícil, sempre uma só.
- Mais de uma palavra só quando é o nome de uma coisa ("Escova de dentes"), de um lugar ("Torre Eiffel"), de um personagem ("Lobo mau") ou um título ("O Rei Leão").
- Nada de cenas ou situações ("Vizinho ouvindo tudo"), ditados, expressões populares ou verbo com complemento ("Pisar em lego").

- Uma boa palavra dá para começar a representar em 5 segundos.
- Referência conhecida no Brasil, por mais de uma geração.
- Sem nome de político em atividade, tragédia, preconceito ou piada com deficiência, raça, religião ou orientação sexual.
- "Difícil" quer dizer difícil de representar, não palavra que ninguém conhece.
- Apimentada é paquera, romance e festa. Pode ser dita na frente da sogra. Nada de sexo, nudez, partes íntimas ou produto erótico.
- Primeira letra maiúscula, sem ponto final, com até 35 letras. O ponto só fica quando faz parte do nome, como em "E.T.".
- Não copie listas de outros jogos.

O teste automático de `src/palavras/` confere quantidade, repetição, tamanho e espaços sobrando.
