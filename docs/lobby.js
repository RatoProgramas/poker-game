/* Um lobby para cada jogo: arraste o menu inicial para o lado e troque de jogo. */
// jogo: [nome, frase, regras, rival da casa, opções [partida, nome], cartas na mesa]
const LOB={poker:['Poker'],
 truco:['Truco','Sozinho ou em duplas','trucor',2,[['truco','Um contra um'],['truco4','Em duplas']],[12,41,18]],
 buraco:['Buraco','Sozinho ou em duplas','buracor',1,[['buraco','Um contra um'],['buraco4','Em duplas']],[16,17,18,19,20]],
 pontinho:['Pontinho','De 2 a 4 jogadores','pontinhor',5,[['pontinho','Três jogadores'],['pontinho2','Um contra um'],['pontinho4','Quatro jogadores']],[32,33,34]],
 cacheta:['Cacheta','A três ou um contra um','cachetar',4,[['cacheta','Três jogadores'],['cacheta2','Um contra um']],[2,3,4]],
 pife:['Pife','Cacheta sem curinga','pifer',11,[['pife','']],[7,20,33]],
 tranca:['Tranca','Buraco com três vermelho','trancar',7,[['tranca','Em duplas'],['tranca2','Um contra um']],[1,14,27]],
 canastra:['Canastra','A clássica, só de iguais','canastrar',14,[['canastra','Um contra um'],['canastra4','Em duplas']],[8,21,34,47]],
 sueca:['Sueca','Em duplas, com trunfo','suecar',13,[['sueca','']],[31,38,37]],
 copas:['Copas','Fuja dos pontos','copasr',9,[['copas','']],[13,10,25]],
 domino:['Dominó','Em duplas','dominor',15,[['domino','']]],
 escopa:['Escopa','Some 15 e limpe a mesa','escopar',17,[['escopa','']],[3,31,14]],
 bisca:['Bisca','Rápida, com trunfo','biscar',13,[['bisca','']],[51,50,40]],
 tute:['Tute','Cante rei e dama','tuter',10,[['tute','']],[10,11]],
 mau:['Mau-Mau','Livre-se das cartas','maur',8,[['mau','']],[5,18,9]],
 roubamonte:['Rouba-monte','Dois minutos','roubamonter',8,[['roubamonte','']],[23,49,36]],
 gin:['Gin Rummy','Um contra um, até 100','ginr',3,[['gin','']],[42,43,44,45]],
 chines:['Poker chinês','Três fileiras','chinesr',6,[['chines','']],[12,25,38,11,24]],
 general:['General','Cinco dados','generalr',2,[['general','']]],
 21:['Vinte e um','Contra a Vitória','',9,[['21','']],[12,24]],
 crapo:['Crapô','Paciência a dois','crapor',14,[['crapo','']],[12,0,1]],
 pac:['Paciência','A clássica','',0,[['pac','']],[11,23,35,47]],
 spider:['Spider','Dois baralhos','spiderr',0,[['spider','']],[11,10,9,8,7]],
 freecell:['FreeCell','Tudo à vista','freecellr',0,[['freecell','']],[12,25,38,51]],
 piramide:['Pirâmide','Some 13','piramider',0,[['piramide','']],[4,19,37]],
 yukon:['Yukon','Tudo na mesa','yukonr',0,[['yukon','']],[37,49,35,47]],
 tripeaks:['Três Picos','Uma acima, uma abaixo','tripeaksr',0,[['tripeaks','']],[17,5,46]]};
const LOK=['poker','truco','buraco','pontinho','cacheta','pife','tranca','canastra','sueca','copas','domino','escopa','bisca','tute','mau','roubamonte','gin','chines','general','21','crapo','pac','spider','freecell','piramide','yukon','tripeaks'];
const loDe=k=>LOK.find(q=>q!=='poker'&&LOB[q][4].some(v=>v[0]===k)),loTem=k=>k==='pac'?!!opt.pac:!!ARS[k];
let LB='',loT,loVai=0;
const loE=()=>$('home').querySelector('.lob'),loI=()=>Math.max(0,LOK.indexOf(LB));
const loB=(m,i,ic,t,s)=>`<button class="hb" data-m="${m}" data-i="${i}">${ico(ic)}<span><b>${t}</b>${s}</span></button>`;
function loNav(k){const L=LOB[k],v=L[4],s=v.find(x=>loTem(x[0])),p=s||v[0],w=MST[k]?MST[k][1].reduce((a,q)=>a+(stat[q]?.v||0),0):0,B=v.filter(x=>x!==p).map(x=>loB('jogo',x[0],x[1]==='Um contra um'?'user':'two',x[1],loTem(x[0])?'Partida em andamento':'Nova partida'));
  if(s&&k!=='pac')B.unshift(loB('jogonovo',p[0],'plus','Nova partida',p[1]||'Começar do zero'));
  if(L[2])B.push(loB('loregra',L[2],'book','Como jogar','Regras'));if(MST[k])B.push(loB('lomestre',k,'cap',MSN[msN(k)],w?`${w} ${w===1?'vitória':'vitórias'}`:'Seu nível'));
  return`<button class="play" data-m="jogo" data-i="${p[0]}"><b>${s?'Continuar':'Jogar'}</b><span>${s?'Partida em andamento':p[1]||'Nova partida'}</span></button><div class="hg2">${B.join('')}</div>`}
// Quem recebe na mesa e o que está sobre ela
const loCena=k=>{const L=LOB[k],n=L[5]?.length,x=k==='domino'?[13,48,33].map(dmV):k==='general'?[6,6,5,6,3].map((d,i)=>dado(d,'')):null;return`${L[3]?`<div class="lbr"><div class="face">${corpo(FACES[L[3]])}</div></div>`:''}<div class="lbm ${x?k:''} ${L[3]?'':'so'}" style="--n:${x?x.length:n}">${(x||L[5].map(c=>card(c))).map((h,i)=>`<i style="--i:${i-((x?x.length:n)-1)/2}">${h}</i>`).join('')}</div>`};
// Só a tela atual e as vizinhas ficam desenhadas
function loPinta(){const L=loE();if(!L)return;const a=loI();[...L.children].forEach((p,i)=>{p.inert=i!==a;if(!i||Math.abs(i-a)>1)return;const k=LOK[i];if(!p.dataset.lug){p.dataset.lug=lugar(k);p.querySelector('.scene').innerHTML=loCena(k)}p.style.setProperty('--cv',p.querySelector('nav').offsetTop+'px')})}
function loMarca(i){const H=$('home'),f=H.querySelector('.lfx');if(!f)return;const b=f.children[i+1];if(!b||b.getAttribute('aria-current')==='true')return;f.querySelector('[aria-current]')?.removeAttribute('aria-current');b.setAttribute('aria-current','true');f.scrollTo({left:b.offsetLeft-(f.clientWidth-b.offsetWidth)/2,behavior:RM||!loVai?'auto':'smooth'});H.querySelector('.lse').hidden=!i;H.querySelector('.lsd').hidden=i===LOK.length-1}
function loPos(){const L=loE(),H=$('home');if(!L||!L.clientWidth)return;H.style.setProperty('--lt',H.querySelector('.ltop').offsetHeight+'px');H.style.setProperty('--lp',H.querySelector('.tabs').offsetHeight+'px');H.style.setProperty('--sh',H.querySelector('.lby .scene').clientHeight+'px');loVai=0;L.scrollTo({left:loI()*L.clientWidth,behavior:'instant'});loMarca(loI());loPinta();loVai=1}
function loPara(){const L=loE();if(!L||!L.clientWidth)return;const k=LOK[Math.round(L.scrollLeft/L.clientWidth)]||'poker';if(k!==LB){LB=k;opt.lob=k;beep('card');save()}loMarca(loI());loPinta()}
function loIr(k){const L=loE(),i=LOK.indexOf(k);if(!L||i<0)return;const a=loI();if(RM||Math.abs(i-a)>1){LB=opt.lob=k;loPos();save()}else L.scrollTo({left:i*L.clientWidth,behavior:'smooth'})}
drawHome=(f=>()=>{const H=$('home');H.querySelector('.fvr')?.remove();if(!LOB[LB])LB=LOB[opt.lob]?opt.lob:'poker';f();
  if(!loE()){const h=H.querySelector('.hin'),L=document.createElement('div'),t=document.createElement('div');L.className='lob';t.className='ltop';
    L.innerHTML=LOK.map((k,i)=>`<section class="lby" data-k="${k}" aria-label="${LOB[k][0]}">${i?'<div class="lbg"></div>':''}<div class="lbi">${i?`<h1>${LOB[k][0]}</h1><p class="lbd">${LOB[k][1]}</p><div class="scene" aria-hidden="true"></div><nav></nav>`:''}</div></section>`).join('');
    const p=L.querySelector('.lbi'),T=h.querySelector('.htop');h.before(L);h.prepend(t);t.append(T);t.insertAdjacentHTML('beforeend',`<div class="lfx" role="group" aria-label="Escolher jogo"><button data-m="todos" aria-label="Todos os jogos">${ico('grade')}</button>${LOK.map(k=>`<button data-m="lobby" data-i="${k}">${LOB[k][0]}</button>`).join('')}</div>`);
    [...h.children].forEach(e=>{if(e!==t&&!e.matches('.tabs'))p.append(e)});h.insertAdjacentHTML('beforeend','<button class="lse" data-m="loviz" data-i="-1" aria-label="Jogo anterior">‹</button><button class="lsd" data-m="loviz" data-i="1" aria-label="Próximo jogo">›</button>');
    let q=0;L.addEventListener('scroll',()=>{if(!loVai)return;clearTimeout(loT);loT=setTimeout(loPara,110);if(!q)q=requestAnimationFrame(()=>{q=0;if(L.clientWidth)loMarca(Math.round(L.scrollLeft/L.clientWidth))})},{passive:true})}
  H.querySelectorAll('.lby').forEach((p,i)=>{if(i)set(p.querySelector('nav'),loNav(LOK[i]))});loPos()})(drawHome);
showHome=(f=>()=>{f();loPos()})(showHome);
// Ao sair de uma mesa, volta para o lobby daquele jogo
hideHome=(f=>()=>{if(HOME)LB=opt.lob='poker';f()})(hideHome);
showArc=(f=>(k,o)=>{const l=loDe(k);if(l)LB=opt.lob=l;return f(k,o)})(showArc);
addEventListener('resize',()=>{if(HOME&&!$('home').hidden)loPos()});
addEventListener('keydown',e=>{if(HOME&&!AR&&!menuOpen()&&/^Arrow(Left|Right)$/.test(e.key))loIr(LOK[loI()+(e.key==='ArrowLeft'?-1:1)])});
function lobby(k){if(!LOB[k])return;if(AR)shutArc();const m=menuOpen();if(!m&&HOME)return loIr(k);LB=opt.lob=k;save();if(!HOME)showHome();if(m)$('menu').close();else drawHome()}
const loFecha=()=>{const b=$('view').querySelector('.top .bk');if(b)b.dataset.m='fechar'};
Object.assign(ACT,{lobby,loviz(d){loIr(LOK[loI()+ +d])},loregra(v){view(v)},lomestre(k){view('mestre1',k);loFecha()}});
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
