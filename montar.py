"""Monta o aplicativo: junta jogo/ (o jogo) e app/ (instalação e atualização) em docs/, que é o que o GitHub Pages mostra.
Uso: python3 montar.py            (a versão sai da data e da hora)"""
import hashlib, json, re, shutil, datetime
from pathlib import Path
R = Path(__file__).parent; D = R / 'docs'
if D.exists(): shutil.rmtree(D)
shutil.copytree(R / 'jogo', D)
versao = datetime.datetime.now(datetime.timezone.utc).strftime('%Y.%m.%d.%H%M')
for f in (R / 'app').rglob('*'):
    if f.is_file() and f.name not in ('sw.js', 'icone.svg'):
        t = D / f.relative_to(R / 'app'); t.parent.mkdir(exist_ok=True); shutil.copy(f, t)
a = D / 'app.js'; a.write_text(a.read_text().replace('%VERSAO%', versao))
i = D / 'index.html'; h = i.read_text()
def troca(padrao, novo):
    global h
    h, n = re.subn(padrao, lambda m: novo, h); assert n == 1, padrao
troca(r'<meta name="claude:search"[^>]*>', '<meta name="description" content="Texas Holdem, Omaha e outras modalidades de poker contra o computador. Torneios, carreira, duelos e desafio do dia."><meta name="robots" content="noindex"><meta name="theme-color" content="#c71f37"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Poker"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone-180.png">')
troca(r'<link href="https://fonts\.googleapis[^>]*>', '<link rel="stylesheet" href="app.css">')
troca(r'<script src="boot\.js">', '<script src="app.js"></script><script src="boot.js">')
i.write_text(h)
F = {str(f.relative_to(D)): hashlib.sha256(f.read_bytes()).hexdigest()[:12] for f in sorted(D.rglob('*')) if f.is_file() and f.suffix != '.txt'}
(D / 'sw.js').write_text((R / 'app/sw.js').read_text().replace('%ARQUIVOS%', json.dumps(F, separators=(',', ':'))))
(D / '.nojekyll').write_text('')
print('versão', versao, len(F), 'arquivos', sum(f.stat().st_size for f in D.rglob('*') if f.is_file()) // 1024, 'KB')
