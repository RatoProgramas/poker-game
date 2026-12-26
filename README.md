# Mesa de poker

Jogo de cartas para celular. Instala pelo navegador, funciona sem internet e se atualiza sozinho.

- `jogo/`: o jogo.
- `app/`: ícone, instalação e atualização automática.
- `docs/`: o resultado pronto, servido pelo GitHub Pages. Não edite aqui.

Para lançar uma atualização: mude `jogo/` ou `app/`, rode `python3 montar.py` e envie tudo para `main`.

## Visual

O desenho atual fica em `jogo/visual.css` e `jogo/visual.js`. O visual anterior está guardado no ramo `backup-visual-2026-12`. Para voltar a ele sem perder o resto, tire as duas linhas desses arquivos do `jogo/index.html` e lance de novo.

## Cartas

As figuras (J, Q, K), os ases e os oito baralhos são desenhados em `jogo/baralho.js`, com as medidas em `jogo/baralho.css`. O baralho anterior, com as figuras tradicionais, está no ramo `backup-cartas-2026-12`.
