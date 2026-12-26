# Mesa de poker

Jogo de cartas para celular. Instala pelo navegador, funciona sem internet e se atualiza sozinho.

- `jogo/`: o jogo.
- `app/`: ícone, instalação e atualização automática.
- `docs/`: o resultado pronto, servido pelo GitHub Pages. Não edite aqui.

Para lançar uma atualização: mude `jogo/` ou `app/`, rode `python3 montar.py` e envie tudo para `main`.

## Personagens e cartas

Tudo é desenhado em facetas: só linhas retas, metade clara e metade escura, olhos em barra. O motor e os personagens ficam em `jogo/faces.js`, o avatar em `jogo/extras.js` e as figuras (J, Q, K), os ases e os baralhos em `jogo/baralho.js`. Cenários, troféus, versos, fichas, medalhas e ícones são convertidos para facetas por `jogo/facetas.js` ao abrir; os cantos chanfrados da interface ficam em `jogo/facetas.css` (onde o navegador não aceita, continuam arredondados).

## Versões guardadas

- `backup-cenarios-2026-12`: cenários, objetos e interface com o traço arredondado.
- `backup-personagens-2026-12`: personagens e figuras com o traço arredondado.
- `backup-cartas-2026-12`: baralho com as figuras tradicionais.
- `backup-visual-2026-12`: o visual antes da reforma geral.
