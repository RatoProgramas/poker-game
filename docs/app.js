/* Só na versão instalada: instalação, atualização automática e aviso da parte online. */
const APPV='2026.12.26.0353',APPSO=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'ios':'and';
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
drawHome=(f=>()=>{acApp();f();const k=$('home').querySelector('.hb[data-m=amigos] span')?.lastChild;if(k)k.textContent='Desafios';const r=$('home').querySelector('.tabs [data-m=ranking]');if(r){r.dataset.m='ach';r.lastChild.textContent='Conquistas'}if(!naTela()&&!$('home').querySelector('.mmh'))$('home').querySelector('h1').insertAdjacentHTML('afterend',`<button class="mmh ja" data-m="instalar">${ico('plus')}<b>Instalar no celular</b></button>`)})(drawHome);

/* A mesa online, o ranking e o clube dependem do link do Claude */
const SOLINK='No aplicativo, a mesa online, o ranking e o clube ainda não funcionam. Eles só abrem pelo link do Claude.';
V.amigos=()=>top1('Com amigos')+go1('desafiar','Desafiar um amigo','Cada um na sua hora')+`<p class="note">${SOLINK}</p>`;
V.clube=V.copa=V.marcar=V.maosem=()=>top1('Com amigos')+`<p>${SOLINK}</p>`;
/* Sem clube nem chaves no app, essas conquistas só aparecem para quem já ganhou no link do Claude */
const ACH0=ACH.filter(a=>a[0]==='copa'||a[0]==='temp'),semOn=h=>h.replace(/<button class="item[^>]*data-m="amigos"[^]*?<\/button>/g,'');
function acApp(){for(const a of ACH0){const i=ACH.indexOf(a),t=!!stat.ach[a[0]];if(i>=0&&!t)ACH.splice(i,1);if(i<0&&t)ACH.push(a)}SALA.bandeira[2]=stat.ach.temp?'temp':'multi'}
for(const v of['trucor','cachetar','buracor','trancar'])V[v]=(f=>i=>semOn(f(i)))(V[v]);
V.fim=(f=>()=>f().replace(/ <b>\+\d+ pontos na liga\.<\/b>/,'').replace('data-m="ranking">Ver o ranking','data-m="hoje">Voltar para Hoje'))(V.fim);
V.ranking=()=>top1('Ranking')+`<p>Você tem <b>${stat.lg[week().k]||0}</b> pontos nesta semana.</p><p class="note">${SOLINK}</p>`;
rankLoad=async()=>{};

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
