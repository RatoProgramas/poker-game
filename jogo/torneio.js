/* Torneios com prêmio, intervalo e mesa final; humor dos rivais; duas viradas; mostrar as cartas;
   tempo para decidir; painel ajustável; tela cheia; pilha de fichas; clima das mesas. */
/* Painel: opt.hud guarda o que está escondido */
const HUDI=[['bb','Fichas em blinds','Quantos big blinds você tem'],['forca','Força da mão','A barra embaixo do nome da mão'],['proj','Projetos','Avisos como "Falta 1 para flush"'],['conta','Conta da aposta','Quanto custa, quanto paga e a chance mínima'],['pos','Posições','Dealer, small blind e big blind'],['fase','Fase da mão','Pré-flop, flop, turn e river'],['pil','Pilha de fichas','Suas fichas ao lado das cartas']];
function hudTem(k){return(opt.hud||'').split(' ').includes(k)}
V.painel=()=>top1('Painel da mesa','ajustes')+'<p>Desligue o que você não usa. A mesa fica mais limpa.</p>'+HUDI.map(([k,t,d])=>`<button class="lig" data-m="hudk" data-i="${k}" role="switch" aria-checked="${!hudTem(k)}"><span><b>${t}</b><small>${d}</small></span><i></i></button>`).join('')+go1('hudtudo','Mostrar tudo');
ACT.hudk=k=>{const a=(opt.hud||'').split(' ').filter(Boolean),i=a.indexOf(k);i<0?a.push(k):a.splice(i,1);opt.hud=a.join(' ');save();theme();view('painel')};
ACT.hudtudo=()=>{opt.hud='';save();theme();view('painel')};

/* Prêmios: vão para as suas fichas do cash game */
const PRM={2:[200],3:[400],4:[350,150],5:[400,200],20:[2000,1200,800,600,400]};
const vivos=()=>S.p.filter(p=>p.chips+p.total>0).length+(S.field?.length||0);
makeGame=(f=>c=>{f(c);const m=S.cfg.mode;if((m==='torneio'||m==='multi')&&!S.cfg.team){S.prz=PRM[S.total||S.p.length]||null;S.pausa=null;save()}})(makeGame);
newHand=(f=>()=>{const antes=S.field?.length||0;f();if(!S.prz||S.hand<2)return;const v=vivos(),n=S.prz.length;
  if(S.field&&antes&&!S.field.length){if(opt.itv)S.pausa='final'}
  else if(opt.itv&&S.cfg.pace>3&&S.hand<S.cfg.pace*(LV.length-1)&&(S.hand-1)%(S.cfg.pace*2)===0)S.pausa='intervalo';
  if(n>1&&v===n+1&&!S.bol){S.bol=1;setTimeout(()=>toast(`Bolha: mais um sai e ${n} levam prêmio`),900)}
  else if(n>1&&v===n&&S.bol!==2){S.bol=2;setTimeout(()=>toast('Você já está no prêmio!'),900)}})(newHand);
const przH=eu=>`<div class="prz">${S.prz.map((v,i)=>`<div class="${eu===i+1?'eu':''}"><i>${i+1}º</i><b>${fmt(v)}</b><span>fichas</span></div>`).join('')}</div>`;
// Colocação ao vivo: os da mesa pelo nome, os das outras mesas pelas fichas
function rkH(){const L=[...S.p.map((p,i)=>({n:nm(i),c:p.chips+p.total,i,p})),...(S.field||[]).map(q=>({n:q.n,c:q.c,i:-1}))].filter(x=>x.c>0).sort((a,b)=>b.c-a.c),k=L.findIndex(x=>!x.i),n=S.prz?.length||0,mx=L[0]?.c||1;
  return`<ol class="rkl">${L.map((x,i)=>i<6||Math.abs(i-k)<2?`<li class="${x.i===0?'eu':''} ${i<n?'pr':''}"><i>${i+1}º</i>${x.i>=0?`<span class="fs">${faceOf(x.i?x.p:{av:opt.av,who:0})}</span>`:'<span class="fs vz"></span>'}<b>${esc(x.n)}</b><span>${fmt(x.c)}</span><u style="width:${Math.max(3,x.c/mx*100)}%"></u></li>`:i===6||i===k+2?'<li class="mais">…</li>':'').join('')}</ol>`}
V.premios=()=>top1('Prêmios')+(S.prz?`<p>${S.prz.length>1?`Os ${S.prz.length} últimos na mesa levam prêmio.`:'Só quem vencer leva o prêmio.'} As fichas vão para o seu cash game.</p>${przH()}<h3>${vivos()} no torneio</h3>${rkH()}`:'<p>Este jogo não tem prêmio.</p>');
const DITV=['Com menos de 10 blinds, prefira all-in ou desistir.','Perto do prêmio, quem tem poucas fichas joga com medo. Aproveite.','O dealer fala por último: é o melhor lugar para apostar.','Uma aposta de meio pote já paga o blefe se funcionar uma vez em três.','Quem aumentou antes do flop costuma apostar de novo. Fique de olho.'];
V.intervalo=()=>{const nx=level();return top1('Intervalo','')+`<div class="itv"><div class="itb"><small>Os blinds sobem para</small><b>${nx[0]}/${nx[1]}</b></div>${rkH()}<p class="tip">${DITV[S.hand%DITV.length]}</p></div><button class="go" data-m="fechar">Voltar à mesa</button>${S.prz?go1('premios','Ver os prêmios'):''}`};
V.final=()=>`<div class="mfin"><div class="rays"></div><small>De ${S.total} jogadores, restaram ${vivos()}</small><h2>Mesa final</h2><div class="mff">${S.p.map((p,i)=>p.chips+p.total>0?`<div style="--k:${i}"><span class="face">${faceOf(i?p:{av:opt.av,who:0})}</span><b>${esc(nm(i))}</b><span>${fmt(p.chips+p.total)}</span></div>`:'').join('')}</div></div>${przH()}<button class="go" data-m="fechar">Sentar à mesa</button>`;
gameOver=(f=>()=>{if(S.prz&&!S.done){const l=won()?1:naFrente()+1;S.lug=l;S.ganho=S.prz[l-1]||0;if(S.ganho){stat.cash.b+=S.ganho;stat.cash.top=Math.max(stat.cash.top,stat.cash.b)}}f()})(gameOver);
V.fim=(f=>i=>{const h=f(i);return!S.prz||!S.lug?h:h.replace(/(<\/p><\/div>)/,(_,x)=>x+(S.ganho?`<p class="pgn"><span>Prêmio pelo ${S.lug}º lugar</span> <b>+${fmt(S.ganho)}</b> <span>fichas no cash game</span></p>`:S.lug===S.prz.length+1&&S.prz.length>1?'<p class="pgn bolh">Você saiu na bolha: faltou um lugar para o prêmio.</p>':''))})(V.fim);

/* Como cada rival joga agora: prêmio perto, pilha alta, poucas fichas */
function humorR(i){const o={a:0,b:1,m:0,k:''};if(!S||RF||S.cfg.mode==='tutorial')return o;const p=S.p[i],my=p.chips+p.total,V=S.p.filter(q=>q.chips+q.total>0),md=[...V.map(q=>q.chips+q.total),...(S.field||[]).map(q=>q.c)].reduce((a,b)=>a+b,0)/Math.max(1,vivos()),n=S.prz?.length||0,v=vivos(),fc=(S.cfg.lvl??opt.lvl)/2+.5;
  const livre=['livre','cash','treinom','pronto'].includes(S.cfg.mode);
  if(my<=S.bb*8&&!livre)return{a:.05,b:.6,m:0,k:'curto'};
  if(n>1&&v===n+1)return my>md*1.25?{a:.12*fc,b:1+.7*fc,m:-.01,k:'manda'}:{a:-.08,b:.5,m:.05*fc,k:'medo'};
  if(n>1&&v===n+2&&my<md*.8)return{a:-.04,b:.75,m:.025*fc,k:'medo'};
  if(!livre&&V.length===2&&S.p.length>2)return{a:.08*fc,b:1.3,m:-.02,k:'final'};
  if(p.c0&&my>S.cfg.chips*1.9)return{a:.06*fc,b:1.35,m:-.02,k:'solto'};return o}
const HMT={curto:'Poucas fichas: vai de all-in ou desiste',manda:'Pressiona quem tem medo de sair sem prêmio',medo:'Com medo de sair antes do prêmio: desiste mais',final:'Mano a mano: aposta mais',solto:'Ganhando: joga mais solto'};
const humorT=i=>HMT[humorR(i).k]||'';

/* Duas viradas no all-in: metade do pote para cada uma */
function podeDv(){return!!(opt.dv&&S.reveal&&S.phase==='deal'&&!S.dv&&!RP&&!RF&&!HOME&&S.board.length<5&&!isStud()&&!isDraw()&&!isPine()&&!isHL()&&!S.rule&&!S.mort&&!S.cfg.team&&!S.cfg.seed&&S.cfg.mode!=='tutorial'&&S.cfg.mode!=='pronto'&&S.cfg.mode!=='relamp'&&!S.p[0].folded&&!S.p[0].out&&S.p[0].cards.length&&live().length>1&&pot()>=S.bb*10)}
const dvH=()=>'<p class="tip">All-in! Quer abrir as cartas que faltam <b>duas vezes</b>? Cada virada vale metade do pote.</p><div class="row"><button class="big" data-a="duas">Duas vezes</button><button class="big go" data-a="uma">Uma vez</button></div>';
function dvGo(n){if(!podeDv())return;S.dv=n;S.b0=S.board.slice();beep('chip');next()}
const quem=ids=>ids.map(nm).join(' e ');
function vencB(b){const L=live(),s=L.map(p=>hand(p.cards,b)),m=Math.max(...s);return{ids:L.filter((p,k)=>s[k]===m).map(p=>S.p.indexOf(p)),d:describe(m)}}
function viradaT(){const v=vencB(S.b1);return`<div class="vir"><small>1ª virada</small>${mini(S.b1)}<span><b>${esc(quem(v.ids))}</b>: ${esc(v.d)}</span></div>`}
winText=(f=>()=>{const r=S.win.r;if(!r)return f();const a=S.win.ids;return`<strong>${a.length>1?'Pote dividido':esc(quem(a))+' ganhou as duas'}</strong>${r.map((x,i)=>`<em class="lo"><span>${i+1}ª virada:</span> ${esc(quem(x.ids))}, ${esc(x.d)}</em>`).join('')}`})(winText);
onEnd=(f=>()=>{const novo=S.counted!==S.hand,r=S.win.r,x=S.b1&&r&&r[0].ids.includes(0)&&!r[1].ids.includes(0),b=S.board;if(x)S.board=S.b1;f();S.board=b;
  if(novo){const h=stat.hist[0];if(h&&h.h===S.hand&&h.l===S.log){if(S.b1||S.cfg.ante||S.cfg.str)h.dk=undefined;if(S.b1)h.b1=x?b:S.b1;if(S.ant)h.ant=S.ant}rivMostra();save()}})(onEnd);
V.mao=(f=>i=>{const h=stat.hist[i],t=f(i);return h?.b1?t.replace(/(?=<button class="go" data-m="replay")/,()=>`<div class="rank">A outra virada${mini(h.b1)}</div>`):t})(V.mao);

/* Ganhou sem confronto: mostrar ou não as cartas */
function mosB(){const w=S.win;if(!w||w.show||!w.ids.includes(0)||RP||RF||S.p[0].folded||S.cfg.mode==='tutorial'||S.cfg.mode==='treinom')return'';return S.mos?'':'<div class="row unr"><button data-a="mostra">Mostrar minhas cartas</button></div>'}
const RMOS={b:['Blefe! Não acredito!','Você me enganou direitinho.','Da próxima vez eu pago.'],v:['Ainda bem que desisti.','Eu sabia que você tinha jogo.','Boa mão. Escapei!']};
function mostra(){if(S.mos||S.phase!=='end')return;S.mos=true;autPara();const bl=S.hBluff,k=S.p.map((p,i)=>({i,v:p.c0-p.chips})).filter(x=>x.i&&!S.p[x.i].out&&isChar(S.p[x.i])).sort((a,b)=>b.v-a.v)[0];
  stat.mem.sd++;if(bl)stat.mem.bl++;$('hc').classList.remove('mostrou');void $('hc').offsetWidth;$('hc').classList.add('mostrou');beep('card');
  if(k){const p=S.p[k.i];amAdd(p.who,bl?-2:1);if(bl&&Math.random()<.5)p.ti=3;setTimeout(()=>{if(S.phase==='end'&&S.p[k.i]===p)diz(k.i,pick(RMOS[bl?'b':'v']),bl?'sad':'happy')},500)}
  toast(bl?'Os rivais viram o blefe e vão pagar mais':'Os rivais viram que você tinha jogo');stat.ts=Date.now();save();render()}
// Às vezes é o rival que faz questão de mostrar
function rivMostra(){const w=S.win,k=w.ids[0];if(w.show||!k||w.ids.length>1||RF||isStud()||isDraw()||!S.p[k].cards.length||S.p[k].human||S.p[0].out)return;if(Math.random()<(S.weak===k?.4:.12)){S.p[k].vis=true;render()}}

/* Tempo para decidir, com três fichas de tempo por partida */
const RL={k:'',t:0,m:1};
function relOn(){return!!(opt.tmp&&S&&!HOME&&!RP&&!RF&&!AR&&S.turn===0&&S.phase==='bet'&&!['tutorial','treinom','relamp'].includes(S.cfg.mode)&&!menuOpen()&&!document.hidden)}
function relPinta(){const e=$('hA'),on=opt.tmp&&S?.turn===0&&S.phase==='bet'&&RL.k&&!HOME&&!RP&&!['tutorial','treinom','relamp'].includes(S.cfg.mode);e.classList.toggle('rl',!!on);if(on){e.style.setProperty('--t',Math.max(0,RL.t/RL.m*100)+'%');e.dataset.s=Math.ceil(RL.t);e.classList.toggle('fim',RL.t<=5)}}
setInterval(()=>{if(relOn()){const k=S.id+'|'+S.hand+'|'+S.log.length;S.tb??=3;if(RL.k!==k){RL.k=k;RL.t=RL.m=+opt.tmp}else{const a=Math.ceil(RL.t);RL.t-=.25;if(RL.t<=5&&Math.ceil(RL.t)<a&&RL.t>0)beep('tap')}
  if(RL.t<=0){if(S.tb>0){S.tb--;RL.t=RL.m=20;toast(S.tb===1?'Mais 20 segundos. Resta 1 ficha de tempo':`Mais 20 segundos. Restam ${S.tb} fichas de tempo`);beep('chip')}else{RL.k='';raising=false;toast('Seu tempo acabou');heroAct(legal(0).call?'fold':'call')}}}else if(S?.turn!==0||S.phase!=='bet')RL.k='';relPinta()},250);

/* Tocar no pote: quem apostou quanto em cada fase */
function poteD(){const st=isStud(),N=st?null:{0:'Pré-flop',3:'Flop',4:'Turn',5:'River'},C=[{n:st?'3ª carta':isDraw()?'1ª aposta':N[0],v:{}}];for(const l of S.log){if(l.b)C.push({n:st?l.b+'ª carta':isDraw()?C.length+1+'ª aposta':N[l.b],v:{}});else C.at(-1).v[l.i]=Math.max(C.at(-1).v[l.i]||0,l.v||0)}return C}
V.pote=()=>{const C=poteD(),P=S.phase==='end'?S.lastPot:pot(),L=S.p.map((p,i)=>i).filter(i=>S.p[i].cards.length||C.some(c=>c.v[i])),som=c=>L.reduce((a,i)=>a+(c.v[i]||0),0),ent=P-C.reduce((a,c)=>a+som(c),0);
  return top1('Apostas desta mão','fechar')+`<div class="ptt"><span>Pote</span><b>${fmt(P)}</b>${hudLados()?`<small>${hudLados()}</small>`:''}</div><div class="ptb" style="--c:${C.length}"><div class="cab"><span></span>${C.map(c=>`<b>${c.n}</b>`).join('')}</div>${L.map(i=>`<div class="${S.p[i].folded?'fo':''} ${i?'':'eu'}"><span>${esc(nm(i))}</span>${C.map(c=>`<b>${c.v[i]?fmt(c.v[i]):'–'}</b>`).join('')}</div>`).join('')}<div class="tot"><span>Total</span>${C.map(c=>`<b>${fmt(som(c))}</b>`).join('')}</div></div>${ent>0&&(S.ant||st0())?`<p class="note">Mais ${fmt(ent)} da entrada que todos pagam.</p>`:''}<p class="note">Os nomes apagados já desistiram.</p>`};
const st0=()=>isStud()||isDraw();
{const ab=()=>{if(RP||RF||HOME||!S||S.cfg.mode==='tutorial')return;beep('tap');view('pote')};$('pot').addEventListener('click',ab);$('pot').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ab()}})}

/* Sua pilha: cresce e encolhe com o jogo */
const plC=new Map();
function pilha(n){const C=CHIPS[opt.chip]||CHIPS.classica,k=opt.chip+n,q=plC.get(k);if(q)return q;const o=[];for(let a=n,c=0;a>0;a-=8,c++){const m=Math.min(8,a),h=12.5+m*4.4;o.push(`<svg width="28" height="${h}" viewBox="0 0 28 ${h}">${[...Array(m).keys()].map(i=>`<g transform="translate(${[0,.5,-.4,.3,-.5][(i+c)%5]} ${(h-12.5-(i+1)*4.4+3.9).toFixed(1)})">${chipArt(...C[[1,2,4,3][(c+(i>>2))%4]],(i*17+c*9)%45,i===m-1)}</g>`).join('')}</svg>`)}const r=o.join('');plC.set(k,r);return r}
render=(f=>(...a)=>{f(...a);const p=S.p[0],e=$('pil'),V=S.p.filter(q=>!q.out),md=V.reduce((s,q)=>s+q.chips+q.total,0)/Math.max(1,V.length)||1,n=p.out||!p.chips||hudTem('pil')||S.cfg.mode==='tutorial'?0:Math.max(1,Math.min(24,Math.round(p.chips/md*8)));
  if(e._n!==n){const s=e._n!==undefined&&n?n>e._n?'sobe':'desce':'';e._n=n;set(e,n?pilha(n):'');e.className='';if(s){void e.offsetWidth;e.className=s}$('hero').style.setProperty('--pl',(n?12.5+Math.min(8,n)*4.4:0)+'px')}
  $('app').dataset.tem=n?'1':'0'})(render);

/* Tela cheia só durante a partida; o voltar do celular sai dela e continua valendo como voltar */
let FSo=false;const fsOn=()=>document.fullscreenElement;
function fsVai(){if(!opt.cheia||!document.fullscreenEnabled||fsOn()||HOME||menuOpen()||!matchMedia('(pointer:coarse)').matches||!matchMedia('(display-mode: standalone)').matches)return;document.documentElement.requestFullscreen({navigationUI:'hide'}).then(()=>FSo=true).catch(()=>{})}
function fsSai(){FSo=false;if(fsOn())document.exitFullscreen().catch(()=>{})}
document.addEventListener('click',()=>setTimeout(fsVai,0));
document.addEventListener('fullscreenchange',()=>{if(!fsOn()&&FSo){FSo=false;if(!document.hidden&&!HOME&&!menuOpen())view('home')}});
showHome=(f=>(...a)=>{fsSai();return f(...a)})(showHome);
$('menu').addEventListener('change',e=>{if(e.target.dataset.o==='cheia'&&!opt.cheia)fsSai()});

/* Clima: cada fase da carreira tem a sua luz e o seu som; as outras mesas usam o som do cenário */
const CLIMA=[['#ffb45c','bar'],['#8fd3ff','clube'],['#ffd98a','serra'],['#d9a6ff','cassino'],['#ff8f6b','final'],['#7fd8ff','mar'],['#ffb070','tango'],['#ffcf6b','bazar'],['#ffb3cc','sino'],['#ffc070','bar']],SCEN={bar:'bar',cassino:'cassino',navio:'mar',quintal:'noite'};
const faseN=()=>['carreira','mlenda'].includes(S?.cfg.mode)?S.cfg.stage:-1;
theme=(f=>()=>{f();const n=faseN(),r=document.documentElement;r.dataset.fase=n>=0?n:'';r.style.setProperty('--luz',n>=0?CLIMA[n][0]:'#0000');r.dataset.nh=opt.hud||'';if(n>=0){r.dataset.felt=STAGES[n].felt;set($('felt').querySelector('svg'),STAGES[n].em)}ambLiga()})(theme);
const r1=()=>Math.random(),AMB={
 bar(){for(let i=0;i<7;i++)hiss(i*.4+r1()*.2,.35,.018,260+rnd(260),1.4);if(r1()<.5){const t=r1()*2;tone(2100+rnd(500),t,.18,.012);tone(3300+rnd(300),t+.01,.12,.008)}},
 clube(){hiss(0,2.6,.008,900,.5,600);if(r1()<.4)tone(pick([523,659,784]),r1()*2,1.2,.008,'triangle')},
 serra(){hiss(0,1.5,.02,300,.6,700);hiss(1.3,1.5,.02,700,.6,280);if(r1()<.3)[0,.13,.3].forEach(t=>tone(2300+rnd(700),1+t,.09,.007))},
 cassino(){for(let i=0;i<5;i++)hiss(i*.55+r1()*.2,.3,.012,320+rnd(240),1.3);if(r1()<.55){const t=r1()*1.8;[784,988,1175,1568].forEach((f,i)=>tone(f,t+i*.09,.14,.007,'triangle'))}if(r1()<.4)hiss(r1()*2,.04,.05,3200,3)},
 final(){tone(55,0,1.3,.05);tone(55,1.35,1.2,.04);tone(82.4,.02,2.3,.012,'triangle')},
 mar(){hiss(0,1.6,.035,260,.5,900);hiss(1.4,1.3,.028,900,.5,240);if(r1()<.22){tone(1250,.7,.22,.01);tone(980,.95,.3,.008)}},
 tango(){const b=pick([220,196,174.6]);[1,1.2,1.5].forEach(m=>tone(b*m,0,1.9,.007,'sawtooth'));[0,.6,1.2,1.5].forEach(t=>tone(b/2,t,.16,.025))},
 bazar(){[0,.45,.65,1.3,1.75].forEach((t,i)=>{hiss(t,.07,i%2?.03:.05,i%2?900:240,2)});if(r1()<.45){const n=[293.7,311.1,370,392,440],k=rnd(3);[0,1,2].forEach(i=>tone(n[k+i],.3+i*.2,.35,.01,'triangle'))}},
 sino(){hiss(0,2.4,.007,1600,.4,900);if(r1()<.6){const f=pick([1046,1175,1397,1568]);tone(f,r1()*1.5,1.6,.012);tone(f*2.76,.1,.5,.003)}},
 noite(){for(let i=0;i<4;i++)if(r1()<.8)[0,.06,.12].forEach(t=>tone(4100+rnd(120),i*.65+t,.045,.005));if(r1()<.12)tone(420,1,.35,.012)}};
let ambT=0;const ambQual=()=>{const n=faseN();return n>=0?CLIMA[n][1]:SCEN[cenOf()]};
function ambLiga(){const on=opt.amb&&opt.snd&&ac&&!document.hidden&&!HOME&&!AR&&S;if(on&&!ambT)ambT=setInterval(()=>{if(HOME||AR||document.hidden||!opt.amb||!opt.snd){clearInterval(ambT);ambT=0;return}if(!menuOpen())try{AMB[ambQual()]?.()}catch(e){}},2600);else if(!on&&ambT){clearInterval(ambT);ambT=0}}
document.addEventListener('visibilitychange',()=>ambLiga());next=(f=>(...a)=>{const r=f(...a);ambLiga();return r})(next);
V.ajustes=(f=>i=>f(i).replace(/(?=<label>[^<]*<input[^>]*id="o_mus")/,()=>chk('amb','Som ambiente de cada mesa',opt.amb)))(V.ajustes);

/* All-in de cinema: o coração da mesa bate antes da última carta */
beep=(f=>k=>{f(k);if(k==='tambor'&&opt.snd&&ac)try{[0,.18,.75,.93,1.4,1.55].forEach((t,i)=>tone(i%2?52:60,t,.16,.16))}catch(e){}})(beep);
