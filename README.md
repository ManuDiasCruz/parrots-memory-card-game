# Parrot Card Game

Parrot Card Game é um jogo da memória feito com HTML, CSS e JavaScript puros. O jogador escolhe entre 4 e 14 cartas, vira duas cartas por vez e tenta encontrar todos os pares no menor número possível de jogadas.

## Como executar localmente

O projeto não possui dependências de build.

1. Clone o repositório e entre na pasta do projeto.
2. Abra `index.html` diretamente em um navegador moderno.

Como alternativa, sirva a pasta com qualquer servidor HTTP estático. Com Python 3, por exemplo:

```bash
python -m http.server 4173
```

Depois, acesse `http://127.0.0.1:4173`.

Por padrão, a partida começa com 12 cartas. Para escolher outra quantidade válida, use o parâmetro `cards`, por exemplo `http://127.0.0.1:4173/?cards=14`.

## Melhorias de interface e responsividade

- Paleta consistente restrita a branco, verde-claro e texto/detalhes pretos.
- Cabeçalho e placar reorganizados para manter boa hierarquia visual em telas grandes e pequenas.
- Tabuleiro responsivo com grade fluida no desktop e duas colunas compactas em celulares.
- Cartas com dimensões proporcionais, espaçamento consistente e alvos de toque adequados.
- Estados de foco, hover e movimento reduzido para melhorar a experiência com teclado e preferências de acessibilidade.
- Botões semânticos e mensagens dinâmicas anunciadas por tecnologias assistivas.
- Correção do bloqueio do tabuleiro entre duas jogadas e prevenção de clique duplo na mesma carta.

## Limitações conhecidas

- A opção de reiniciar ainda usa uma caixa de diálogo nativa do navegador; a quantidade inicial é definida pelo parâmetro `cards`.
- O progresso da partida não é salvo; recarregar a página inicia um novo jogo.
- As animações GIF dos papagaios mantêm as cores próprias da arte original. A paleta branco/verde-claro/preto é aplicada à interface ao redor do conteúdo das cartas.
