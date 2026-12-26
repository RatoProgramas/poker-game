# Mesa de poker

Jogo de cartas para celular. Instala pelo navegador, funciona sem internet e se atualiza sozinho.

- `jogo/`: o jogo.
- `app/`: ícone, instalação e atualização automática.
- `docs/`: o resultado pronto, servido pelo GitHub Pages. Não edite aqui.

Para lançar uma atualização: mude `jogo/` ou `app/`, rode `python3 montar.py` e envie tudo para `main`.

## Onde fica cada parte nova

- `gestos.js`: gestos, cacoetes, trajes dos rivais e corpo do avatar.
- `poker2.js`: Pineapple, Razz, Badugi, cabeça a prêmio, apostas paralelas e poker chinês.
- `jogos6.js`: Pontinho e Rouba-monte.
- `longo.js`: mestre dos jogos, modo lenda, clube, retrospectiva e leitor de tela.
- `lobby.js`: o menu inicial de cada jogo, trocado arrastando a tela para o lado.
- `mesas.js`: o que aparece em cada menu (objetos, cartas, letreiro, falas e movimento). `lugares.js`: cenários dos jogos que dividiam lugar.
- `letras.css`: a letra de cada letreiro. Fontes livres reduzidas às letras dos nomes: Ultra e Luckiest Guy (Apache 2.0); Sancreek, Berkshire Swash, Rammetto One, Spicy Rice, Kaushan Script, Shrikhand, Pacifico, Yeseva One, Lobster, Bowlby One, Oleo Script, Goblin One, New Rocker, Rye, Limelight, Chonburi, Black Ops One, Abril Fatface, Playfair Display SC, Cinzel Decorative, Creepster, Titan One, Germania One, Alfa Slab One e Lilita One (SIL Open Font License 1.1, https://openfontlicense.org).

## Personagens e cartas

Tudo é desenhado em facetas: só linhas retas, metade clara e metade escura, olhos em barra. O motor e os personagens ficam em `jogo/faces.js`, o avatar em `jogo/extras.js` e as figuras (J, Q, K), os ases e os baralhos em `jogo/baralho.js`.

## Versões guardadas

- `backup-antes-17-2026-12`: antes dos gestos, trajes, jogos novos, clube e modo lenda.
- `backup-antes-lobbies-2026-12`: antes de cada jogo ter o seu menu inicial.
- `backup-lobbies-1-2026-12`: primeira versão dos menus de cada jogo, mais simples.
- `backup-lobbies-2-2026-12`: a segunda versão dos menus, com cenário próprio e botões brancos.
- `backup-facetas-2026-12`: cenários, objetos e botões também em facetas.
- `backup-personagens-2026-12`: personagens e figuras com o traço arredondado.
- `backup-cartas-2026-12`: baralho com as figuras tradicionais.
- `backup-visual-2026-12`: o visual antes da reforma geral.
