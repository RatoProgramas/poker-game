/* Só na versão instalada: instalação e atualização automática. */
const APPV='2026.12.27.2108',APPSO=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'ios':'and';
const naTela=()=>matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches||navigator.standalone===true;
let instP=null,novaV=null,appMsg='';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instP=e;if($('view').dataset.v==='instalar'&&menuOpen())view('instalar')});
addEventListener('appinstalled',()=>{instP=null;toast('Aplicativo instalado');if(HOME)drawHome()});
navigator.storage?.persist?.().catch(()=>{});

/* Tela de instalação */
V.instalar=()=>top1('Instalar')+(instP?'<p>O jogo ganha um ícone no seu celular, abre em tela cheia e funciona sem internet.</p><button class="go" data-m="instala">Instalar agora</button>'
 :APPSO==='ios'?'<div class="insta"><p>O jogo ganha um ícone no seu celular, abre em tela cheia e funciona sem internet.</p><ol><li>Abra esta página no Safari.</li><li>Toque no botão Compartilhar.</li><li>Escolha Adicionar à Tela de Início.</li></ol></div>'
 :'<div class="insta"><p>O jogo ganha um ícone no seu celular, abre em tela cheia e funciona sem internet.</p><ol><li>Abra esta página no Chrome.</li><li>Toque nos três pontinhos, no alto da tela.</li><li>Escolha Instalar aplicativo ou Adicionar à tela inicial.</li></ol></div>')
 +'<h3>Já jogava antes?</h3><p>Crie um código em Perfil, Cópia de segurança, no jogo antigo. Depois cole aqui.</p>'+go1('copiaseg','Trazer meu progresso');
ACT.instala=async()=>{const e=instP;if(!e)return view('instalar');instP=null;e.prompt();await e.userChoice.catch(()=>{});view('instalar')};
drawHome=(f=>()=>{f();if(!naTela()&&!$('home').querySelector('.mmh'))$('home').querySelector('h1').insertAdjacentHTML('afterend',`<button class="mmh ja" data-m="instalar">${ico('plus')}<b>Instalar no celular</b></button>`)})(drawHome);

/* Atualização: baixa em segundo plano e troca quando você está no menu, nunca no meio de uma mão */
function aplica(){if(novaV&&HOME&&!menuOpen()&&!arOn()){save();novaV.postMessage('troca');novaV=null}}
function chegou(w){if(!navigator.serviceWorker.controller)return;novaV=w;appMsg='Versão nova pronta. Ela entra quando você voltar ao menu inicial.';aplica();if(novaV)toast('Atualização pronta. Volte ao menu inicial.')}
let regA=null;const procura=()=>regA?.update().catch(()=>{});
if('serviceWorker'in navigator){const tinha=!!navigator.serviceWorker.controller;let foi=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(tinha&&!foi){foi=true;save();location.reload()}});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{regA=r;if(r.waiting)chegou(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')chegou(w)})});procura()}).catch(()=>{});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)procura()});setInterval(procura,18e5);setInterval(aplica,1500)}
V.ajustes=(f=>i=>f(i)+(ajT==='conf'?`<h3>Aplicativo</h3><div class="ln"><span>Versão</span><b>${APPV}</b></div>${appMsg?`<p class="note">${appMsg}</p>`:''}${go1('appatu','Procurar atualização')}`:''))(V.ajustes);
ACT.appatu=async()=>{appMsg='Procurando…';view('ajustes','conf');try{if(!regA)throw 0;await regA.update();if(!novaV)appMsg=regA.installing?'Baixando a versão nova…':'Você já tem a versão mais nova.'}catch(e){appMsg='Não deu para procurar. Confira a internet.'}if(menuOpen()&&$('view').dataset.v==='ajustes')view('ajustes','conf')};
