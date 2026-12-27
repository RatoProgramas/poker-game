# Mesa de poker

Jogo de poker para celular. Instala pelo navegador, funciona sem internet e se atualiza sozinho.

- `jogo/`: o jogo.
- `app/`: ícone, instalação e atualização automática.
- `docs/`: o resultado pronto, servido pelo GitHub Pages. Não edite aqui.

Para lançar uma atualização: mude `jogo/` ou `app/`, rode `python3 montar.py` e envie tudo para `main`.

## Onde fica cada parte nova

- `gestos.js`: gestos, cacoetes, trajes dos rivais e corpo do avatar.
- `poker2.js`: Pineapple, Razz, Badugi, cabeça a prêmio, apostas paralelas e poker chinês.
- `hud.js` e `hud.css`: painel da mesa (posições, fase da mão, força, potes, contas da aposta) e disposição dos rivais.
- `vitrine.js` e `vitrine.css`: menu Jogar em três partes, tela Coleção, destaque do dia no menu inicial e guia dos toques da mesa.
- `torneio.js` e `torneio.css`: prêmios, intervalo, mesa final, humor dos rivais, duas viradas, tempo para decidir, tela cheia e clima das mesas. `treinos.js`: treinos rápidos, revisão da partida e mãos iniciais na mesa.
- `duelo.js`: base das mesas a dois, usada pelo Poker chinês e pela Aventura de cartas.
- `longo.js`: mestre do poker, modo lenda, clube, retrospectiva e leitor de tela.
- `inicio.css`: o menu inicial. O letreiro usa a fonte livre Ultra (Apache 2.0), reduzida às letras do nome.

## Personagens e cartas

Tudo é desenhado em facetas: só linhas retas, metade clara e metade escura, olhos em barra. O motor e os personagens ficam em `jogo/faces.js`, o avatar em `jogo/extras.js` e as figuras (J, Q, K), os ases e os baralhos em `jogo/baralho.js`.

## Versões guardadas

- `backup-todos-os-jogos-2026-12`: com Truco, Buraco, paciências e todos os outros jogos.
- `backup-antes-17-2026-12`: antes dos gestos, trajes, jogos novos, clube e modo lenda.
- `backup-antes-lobbies-2026-12`: antes de cada jogo ter o seu menu inicial.
- `backup-lobbies-1-2026-12`: primeira versão dos menus de cada jogo, mais simples.
- `backup-lobbies-2-2026-12`: a segunda versão dos menus, com cenário próprio e botões brancos.
- `backup-facetas-2026-12`: cenários, objetos e botões também em facetas.
- `backup-personagens-2026-12`: personagens e figuras com o traço arredondado.
- `backup-cartas-2026-12`: baralho com as figuras tradicionais.
- `backup-visual-2026-12`: o visual antes da reforma geral.
