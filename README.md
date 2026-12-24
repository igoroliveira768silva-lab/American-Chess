# American-Chess
Um xadrez feito para web autoral feito do 0 com as minhas regras que inventei.

# 9×9 Chess (JS + Canvas)

Variante autoral de xadrez em tabuleiro **9×9**, feita do zero com JavaScript puro e HTML5 Canvas. Em vez de seguir o xadrez tradicional à risca, o jogo aposta em vitória por captura direta do Rei (`mate`), relógio de 10 minutos por jogador e peças com mecânicas próprias.

## Mecânicas principais
* **Tabuleiro 9×9** (`720×720` no canvas, com células de `80px`)
* **Peças clássicas + customizadas:** `Peao`, `Torre`, `Cavalo`, `Bispo`, `Rainha`, `Rei`, além de **Corsário**, **Coringa**, **Escudo** e **Lanceiro**
* **Condição de vitória:** captura do Rei (`mate = true`, sem regra de xeque clássico)
* **Relógio:** 10 minutos (`600000ms`) descontando apenas o jogador da vez
* **Telas:** menu inicial, tabuleiro com relógios e tela de encerramento com reinício de estado

## Stack
* Vanilla JavaScript (ES Modules) fiz 100% e modularizei sozinho na mão cada peça e função.
* HTML5 Canvas => fiz 100%;
* CSS usei IA para deixar mais responsivo.

## Click no link pra testar:
   ```bash
   https://american-chess.netlify.app/
   ```

## O que eu aprendi / próximos passos
* Gerenciar ciclo de vida de partida (limpar arrays, timers e flags de estado no reset sem duplicar listeners).
* Separar melhor o estado da UI do motor do jogo.
* Próximos passos: suporte a som/efeitos, histórico de lances e testes automatizados das regras.

## Minha maior dificuldade:
*A maior dificuldade de loge foi a renderização das imagens no tabuleiro em que as vezes o navegar não
renderizava direito e nenhuma aparecia na tela, aí eu tive que colocar uma Promese pra forçar o navegador a
esperar todas as imagens carregarem antes do jogo começar, por isso pode ter algum travamento no inicio do game.
