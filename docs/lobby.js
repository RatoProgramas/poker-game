/* Um lobby para cada jogo: arraste o menu inicial para o lado e troque de jogo. */
// jogo: [nome, frase, regras, rival da casa, opções [partida, nome]]
const LOB={poker:['Poker'],
 truco:['Truco','Sozinho ou em duplas','trucor',2,[['truco','Um contra um'],['truco4','Em duplas']]],
 buraco:['Buraco','Sozinho ou em duplas','buracor',1,[['buraco','Um contra um'],['buraco4','Em duplas']]],
 pontinho:['Pontinho','De 2 a 4 jogadores','pontinhor',5,[['pontinho','Três jogadores'],['pontinho2','Um contra um'],['pontinho4','Quatro jogadores']]],
 cacheta:['Cacheta','A três ou um contra um','cachetar',3,[['cacheta','Três jogadores'],['cacheta2','Um contra um']]],
 pife:['Pife','Cacheta sem curinga','pifer',6,[['pife','']]],
 tranca:['Tranca','Buraco com três vermelho','trancar',7,[['tranca','Em duplas'],['tranca2','Um contra um']]],
 canastra:['Canastra','A clássica, só de iguais','canastrar',14,[['canastra','Um contra um'],['canastra4','Em duplas']]],
 sueca:['Sueca','Em duplas, com trunfo','suecar',4,[['sueca','']]],
 copas:['Copas','Fuja dos pontos','copasr',11,[['copas','']]],
 domino:['Dominó','Em duplas','dominor',15,[['domino','']]],
 escopa:['Escopa','Some 15 e limpe a mesa','escopar',17,[['escopa','']]],
 bisca:['Bisca','Rápida, com trunfo','biscar',13,[['bisca','']]],
 tute:['Tute','Cante rei e dama','tuter',10,[['tute','']]],
 mau:['Mau-Mau','Livre-se das cartas','maur',12,[['mau','']]],
 roubamonte:['Rouba-monte','Dois minutos','roubamonter',8,[['roubamonte','']]],
 gin:['Gin Rummy','Um contra um, até 100','ginr',14,[['gin','']]],
 chines:['Poker chinês','Três fileiras','chinesr',6,[['chines','']]],
 general:['General','Cinco dados','generalr',2,[['general','']]],
 21:['Vinte e um','Contra a Vitória','',9,[['21','']]],
 crapo:['Crapô','Paciência a dois','crapor',16,[['crapo','']]],
 pac:['Paciência','A clássica','',0,[['pac','']]],
 spider:['Spider','Dois baralhos','spiderr',0,[['spider','']]],
 freecell:['FreeCell','Tudo à vista','freecellr',0,[['freecell','']]],
 piramide:['Pirâmide','Some 13','piramider',0,[['piramide','']]],
 yukon:['Yukon','Tudo na mesa','yukonr',0,[['yukon','']]],
 tripeaks:['Três Picos','Uma acima, uma abaixo','tripeaksr',0,[['tripeaks','']]]};
const LOK=['poker','truco','buraco','pontinho','cacheta','pife','tranca','canastra','sueca','copas','domino','escopa','bisca','tute','mau','roubamonte','gin','chines','general','21','crapo','pac','spider','freecell','piramide','yukon','tripeaks'];
const loDe=k=>LOK.find(q=>q!=='poker'&&LOB[q][4].some(v=>v[0]===k)),loTem=k=>k==='pac'?!!opt.pac:!!ARS[k];
let LB='',loT,loVai=0;
const loE=()=>$('home').querySelector('.lob'),loI=()=>Math.max(0,LOK.indexOf(LB));
const loB=(m,i,ic,t,s)=>`<button class="hb" data-m="${m}" data-i="${i}">${ico(ic)}<span><b>${t}</b>${s}</span></button>`;
// Uma ação principal, a escolha de quantos jogam e uma barra só com o resto
const loSet=(d)=>`<button class="${d<0?'lse':'lsd'}" data-m="loviz" data-i="${d}" aria-label="${d<0?'Jogo anterior':'Próximo jogo'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M14.500 5.500 8 12l6.500 6.500':'M9.500 5.500 16 12l-6.500 6.500'}"/></svg></button>`,loFil=h=>`<div class="lpl">${loSet(-1)}${h}${loSet(1)}</div>`;
const loN=x=>['Um contra um','Três jogadores'].indexOf(x[1])+1||9;
function loQual(k){const v=LOB[k][4],e=(opt.lom||{})[k];return v.find(x=>x[0]===e)||v.find(x=>loTem(x[0]))||v[0]}
function loNav(k){const L=LOB[k],v=L[4],p=loQual(k),s=loTem(p[0]),w=MST[k]?MST[k][1].reduce((a,q)=>a+(stat[q]?.v||0),0):0,B=[],T=(m,i,ic,t)=>`<button data-m="${m}" data-i="${i}">${ico(ic)}<b>${t}</b></button>`;
  if(s&&k!=='pac')B.push(T('jogonovo',p[0],'plus','Nova partida'));
  if(L[2])B.push(T('loregra',L[2],'book','Como jogar'));
  if(MST[k])B.push(`<button class="niv" data-m="lomestre" data-i="${k}"><span class="sr">Seu nível</span>${msMed(msN(k))}<b>${MSN[msN(k)]}</b><i style="--p:${msBar(k)}%"></i></button>`);
  return`${v.length>1?`<div class="lsg" role="group" aria-label="Quantos jogam">${[...v].sort((a,b)=>loN(a)-loN(b)).map(x=>`<button data-m="lomodo" data-i="${k} ${x[0]}" aria-pressed="${x===p}">${x[1]}</button>`).join('')}</div>`:''}${loFil(`<button class="play" data-m="jogo" data-i="${p[0]}">${simb(k)}<b>${s?'Continuar':'Jogar'}</b>${simb(k)}</button>`)}${B.length?`<div class="lbt">${B.join('')}</div>`:''}`}
// Desenha a tela atual na hora; as outras vão sendo preparadas uma a uma, quando o celular está folgado
function loFaz(i){const p=loE()?.children[i];if(!i||!p)return;const k=LOK[i],H=$('home');if(!p.dataset.lug){p.dataset.lug=loLug(k);p.querySelector('.scene').innerHTML=mCena(k);p.querySelector('.lbg').insertAdjacentHTML('afterend',mAr(k))}
  const m=[p.clientWidth,p.clientHeight,H.style.getPropertyValue('--lt'),opt.txt,opt.lang,p.querySelector('nav').innerHTML.length].join();if(p._m!==m){p._m=m;mMede(p,k)}}
let loFi=0;function loFila(){if(loFi||!HOME||$('home').hidden)return;const L=loE(),a=loI(),n=LOK.map((_,i)=>i).filter(i=>i&&!L.children[i]._m).sort((x,y)=>Math.abs(x-a)-Math.abs(y-a))[0];if(!n)return;loFi=1;const f=()=>{loFi=0;if(loE()!==L||!HOME)return;loFaz(n);loFila()};window.requestIdleCallback?requestIdleCallback(f,{timeout:900}):setTimeout(f,60)}
function loPinta(){const L=loE();if(!L)return;const a=loI();[...L.children].forEach((p,i)=>{if(p.inert!==(i!==a))p.inert=i!==a});loFaz(a);loFila()}
function loMarca(i,f0){const H=$('home'),f=H.querySelector('.lfx');if(!f)return;const b=f.children[i+1];if(!b||!f0&&b.getAttribute('aria-current')==='true')return;f.querySelector('[aria-current]')?.removeAttribute('aria-current');b.setAttribute('aria-current','true');f.scrollTo({left:b.offsetLeft-(f.clientWidth-b.offsetWidth)/2,behavior:RM||!loVai?'auto':'smooth'})}
function loPos(){const L=loE(),H=$('home');if(!L||!L.clientWidth)return;H.style.setProperty('--lt',H.querySelector('.ltop').offsetHeight+'px');H.style.setProperty('--lp',H.querySelector('.tabs').offsetHeight+'px');H.style.setProperty('--sh',H.querySelector('.lby .scene').clientHeight+'px');const md=[L.clientWidth,L.clientHeight,opt.txt,opt.lang].join();if(L._d!==md){L._d=md;[...L.children].forEach(p=>p._m='')}loVai=0;L.scrollTo({left:loI()*L.clientWidth,behavior:'instant'});loPinta();loMarca(loI(),1);loVai=1}
function loPara(){const L=loE();if(!L||!L.clientWidth)return;const k=LOK[Math.round(L.scrollLeft/L.clientWidth)]||'poker';if(k!==LB){LB=k;opt.lob=k;beep('card');save();if(FALA[k]&&!mDito[k])setTimeout(()=>LB===k&&!mDito[k]&&mFala(k),500)}loMarca(loI());loPinta()}
function loIr(k){const L=loE(),i=LOK.indexOf(k);if(!L||i<0)return;const a=loI();if(RM||Math.abs(i-a)>1){LB=opt.lob=k;loPos();save()}else L.scrollTo({left:i*L.clientWidth,behavior:'smooth'})}
drawHome=(f=>()=>{const H=$('home');H.querySelector('.fvr')?.remove();if(!LOB[LB])LB=LOB[opt.lob]?opt.lob:'poker';f();
  if(!loE()){const h=H.querySelector('.hin'),L=document.createElement('div'),t=document.createElement('div');L.className='lob';t.className='ltop';
    L.innerHTML=LOK.map((k,i)=>`<section class="lby" data-k="${k}" aria-label="${LOB[k][0]}"${i?` style="--b1:${COR[k][0]};--b2:${COR[k][1]};${JOG[k].map((c,j)=>`--j${j+1}:${c}`).join(';')}"`:''}>${i?'<div class="lbg"></div>':''}<div class="lbi">${i?`<h1 class="let l-${LETR[k][0]}" style="${LETR[k].slice(1).map((c,j)=>`--l${j+1}:${c}`).join(';')}"><span>${LOB[k][0]}</span></h1><p class="lbd">${LOB[k][1]}</p><div class="scene"></div><nav></nav>`:''}</div></section>`).join('');
    const p=L.querySelector('.lbi'),T=h.querySelector('.htop');h.before(L);h.prepend(t);t.append(T);t.insertAdjacentHTML('beforeend',`<div class="lfx" role="group" aria-label="Escolher jogo"><button data-m="todos" aria-label="Todos os jogos">${ico('grade')}</button>${LOK.map(k=>`<button data-m="lobby" data-i="${k}">${LOB[k][0]}</button>`).join('')}</div>`);
    [...h.children].forEach(e=>{if(e!==t&&!e.matches('.tabs'))p.append(e)});const P=p.querySelector('.play');P.insertAdjacentHTML('beforebegin',loFil(''));P.previousElementSibling.children[0].after(P);
    let q=0;L.addEventListener('scroll',()=>{if(!loVai)return;clearTimeout(loT);loT=setTimeout(loPara,110);if(!q)q=requestAnimationFrame(()=>{q=0;if(L.clientWidth)loMarca(Math.round(L.scrollLeft/L.clientWidth))})},{passive:true})}
  H.querySelectorAll('.lby').forEach((p,i)=>{if(!i)return;const n=p.querySelector('nav'),h=n._h;set(n,loNav(LOK[i]));if(n._h!==h)p._m=''});loPos()})(drawHome);
showHome=(f=>()=>{f();loPos()})(showHome);
// Ao sair de uma mesa, volta para o lobby daquele jogo
hideHome=(f=>()=>{if(HOME)LB=opt.lob='poker';f()})(hideHome);
showArc=(f=>(k,o)=>{const l=loDe(k);if(l)LB=opt.lob=l;return f(k,o)})(showArc);
addEventListener('resize',()=>{if(HOME&&!$('home').hidden)loPos()});
addEventListener('keydown',e=>{if(HOME&&!AR&&!menuOpen()&&/^Arrow(Left|Right)$/.test(e.key))loIr(LOK[loI()+(e.key==='ArrowLeft'?-1:1)])});
function lobby(k){if(!LOB[k])return;if(AR)shutArc();const m=menuOpen();if(!m&&HOME)return loIr(k);LB=opt.lob=k;save();if(!HOME)showHome();if(m)$('menu').close();else drawHome()}
const loFecha=()=>{const b=$('view').querySelector('.top .bk');if(b)b.dataset.m='fechar'};
Object.assign(ACT,{lobby,loviz(d){loIr(LOK[(loI()+ +d+LOK.length)%LOK.length])},lomodo(a){const[k,m]=a.split(' ');(opt.lom??={})[k]=m;save();beep('chip');drawHome();$('home').querySelector(`[data-i="${k} ${m}"]`)?.focus({preventScroll:true})},loregra(v){view(v)},lomestre(k){view('mestre1',k);loFecha()}});
for(const k of LOK){const v=LOB[k][2];if(v&&V[v])V[v]=(f=>i=>f(i).replace('data-m="novo" aria-label="Voltar"','data-m="fechar" aria-label="Voltar"'))(V[v])}
for(const k of LOK)if(LOB[k][2])ACT[LOB[k][2]]=()=>lobby(k);

/* ---------- Todos os jogos, e um Jogar só de poker ---------- */
ICO.grade='<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>';
let loBus='novo';const loNovo=V.novo;
V.novo=i=>{if(i==='outros')i=undefined;if(novoT==='outros')novoT='poker';return loNovo(i).replace(/<button data-m="novo" data-i="outros"[^>]*>.*?<\/button>/,'').replace(/(<h2[^>]*>)Jogar/,'$1Jogar poker')+`<h3>Fora do poker</h3>${go1('todos','Outros jogos','Truco, buraco, dominó e mais')}`};
V.todos=()=>{const t=novoT,h=loNovo('outros');novoT=t;return top1('Todos os jogos')+(h.match(/<button class="busb"[\s\S]*?<\/button>/)?.[0]||'')+go1('lobby" data-i="poker','Poker','Torneios, carreira e desafios')+h.slice(h.search(/<h3>/)).replace(/data-m="jogo" data-i="(21|pac)"/g,'data-m="lobby" data-i="$1"')};
vIt.lobbypoker='rcards';
V.buscar=(f=>()=>f().replace('data-m="novo"',`data-m="${loBus}"`))(V.buscar);
ACT.buscar=(f=>(...a)=>{loBus=$('view').dataset.v==='todos'?'todos':'novo';f(...a)})(ACT.buscar);
