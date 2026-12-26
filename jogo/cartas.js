/* Cacheta (três jogos de três) e Buraco, com dois baralhos: a carta c vale c%52 */
const cR=c=>c%13,cS=c=>(c%52)/13|0,inI=(o,i)=>i?o.pl?o.pl[i].n:WHO[o.who[i]].n:'Você',gente=(o,i)=>i?!!o.pl?.[i]?.h:!o.spec;
const say2=(o,i,t)=>{o.sy={i,t,n:(o.sy?.n||0)+1};if(o.who[i])voice(o.who[i],'bet')};
const mFace=(o,i,x)=>`<div class="aface mf ${o.mo?.[i]||''} ${o.turn===i&&o.ph!=='end'&&o.ph!=='in'?'turn':''} ${o.fora?.[i]?'off':''} ${o.N>2&&i===2&&o.k!=='mau'?'dup':''}">${o.pl?faceOf(o.pl[i]):FACES[o.who[i]]}<b>${esc(inI(o,i))}</b><span>${x}</span>${o.sy?.i===i&&o.sy.t?`<span class="asay">${esc(o.sy.t)}</span>`:''}</div>`;
/* Condução comum: computador joga, pessoas têm um prazo, e o estado vai para quem está online */
const CG={};
function cgGo(){const o=AR,G=CG[o?.k];if(!G||NET?.tk==='g')return;arDraw();cgPub();const on=!!NET?.tk;
  if(o.ph==='end'){save();if(on&&!o.acab)later(()=>{G.deal(o);beep('deal');cgGo()},10000);return}
  if(o.ph==='in'){if(on)later(()=>{for(const i of[0,1,2])if(o.ph==='in'&&o.inn[i]==null)cxDo(o,i,'jogar');cgGo()},25000);return}
  const i=o.turn;if(!gente(o,i))return later(()=>{if(G.bot(o,i)!==false)cgGo()},o.ph==='draw'?850:900);if(on){if(!i)beep('turn');later(()=>{G.auto(o,i);cgGo()},75000)}}
// Resultado da partida para quem está vendo: 1 venceu, -1 perdeu
function cgFim(o,v,key,m){if(o.spec||o.conta)return;o.conta=1;const t=stat[key];v?t.v++:t.d++;if(v){confetti(50);if(NET?.tk&&o.pl?.some((p,i)=>i&&p.h))pts(15)}clog(m,v);stat.ts=Date.now();save();accSave()}

/* Combinações da Cacheta: trinca de naipes diferentes ou sequência do mesmo naipe, com até um curinga */
function cxOk(cs,m){const n=cs.filter(c=>cR(c)!==m),w=cs.length-n.length;if(w>1||n.length<2)return false;
  if(cs.length<5&&n.every(c=>cR(c)===cR(n[0])))return new Set(n.map(cS)).size===n.length;
  if(!n.every(c=>cS(c)===cS(n[0])))return false;for(const hi of[1,0]){const r=n.map(c=>cR(c)===12&&!hi?-1:cR(c)).sort((a,b)=>a-b);if(r.some((x,i)=>i&&x===r[i-1]))continue;const sp=r.at(-1)-r[0]+1;if(sp===cs.length||w&&sp===n.length)return true}return false}
function cxSolve(cs,m){const N=cs.length,ms=[],pick3=(i,k,a,b)=>{if(!k){if(cxOk(a,m))ms.push(b);return}for(let j=i;j<=N-k;j++)pick3(j+1,k-1,[...a,cs[j]],b|1<<j)};for(const k of[3,4,5])if(N>=k)pick3(0,k,[],0);
  const memo=new Map(),f=av=>{if(!av)return[0,[]];const q=memo.get(av);if(q)return q;const l=av&-av;let b=f(av&~l);for(const x of ms)if(x&l&&(x&av)===x){const[r,L]=f(av&~x),t=r+bits(x);if(t>b[0])b=[t,[x,...L]]}memo.set(av,b);return b};return{f,all:(1<<N)-1,cs}}
const cxCov=(cs,m)=>{const s=cxSolve(cs,m);return s.f(s.all)[0]};
const cxLink=(c,h,m)=>cR(c)===m?50:h.reduce((a,x)=>a+(x===c?0:cR(x)===cR(c)&&cS(x)!==cS(c)?3:cS(x)===cS(c)&&cR(x)!==cR(c)&&Math.abs(cR(x)-cR(c))<3?4-Math.abs(cR(x)-cR(c)):0),0);
// Melhor descarte com 10 cartas: devolve [índice, cartas combinadas nas outras 9]
function cxBest(h,m){const s=cxSolve(h,m);let b=[0,-1,1e9];for(let i=0;i<h.length;i++){const n=s.f(s.all&~(1<<i))[0],l=cxLink(h[i],h,m);if(n>b[1]||n===b[1]&&l<b[2])b=[i,n,l]}return b}
function cxSort(o){const h=o.h[0],s=cxSolve(h,o.m),L=s.f(s.all)[1],out=[];o.gr=[];L.forEach((x,k)=>{const g=h.filter((_,i)=>x>>i&1).sort((a,b)=>cR(a)-cR(b));g.forEach(c=>{out.push(c);o.gr.push(k+1)})});h.filter(c=>!out.includes(c)).sort((a,b)=>cS(a)-cS(b)||cR(a)-cR(b)).forEach(c=>{out.push(c);o.gr.push(0)});o.h[0]=out}
function newCacheta(pl){const o={k:'cacheta',N:3,who:pl?pl.map(p=>p.who||0):[0,...shuffle([1,2,3,4,5,7,8,11,12,13]).slice(0,2)],pl,pt:[10,10,10],lead:rnd(3)};cxDeal(o);return o}
const cxVivo=o=>[0,1,2].filter(i=>o.pt[i]>0),cxNext=(o,i)=>{for(let k=1;k<4;k++){const j=(i+k)%3;if(!o.fora[j])return j}return i};
function cxDeal(o){const d=shuffle([...Array(104).keys()]);o.fora=o.pt.map(p=>p<=0);o.h=o.pt.map((p,i)=>o.fora[i]?[]:d.splice(0,9));o.v=d.pop();o.m=(cR(o.v)+1)%13;o.dk=d;o.ds=[d.pop()];o.sel=null;o.sy=null;o.mo={};o.rs=null;o.novo=null;o.acab=0;o.hn=(o.hn||0)+1;o.inn=o.fora.map(f=>f?0:null);o.ph='in';do o.lead=(o.lead+1)%3;while(o.fora[o.lead]);o.turn=o.lead;cxSort(o)}
// Todos decidem se jogam; quando ninguém falta, a mão começa
function cxIn(o){const A=[0,1,2];if(A.some(i=>gente(o,i)&&o.inn[i]==null)&&A.filter(i=>o.inn[i]!==0).length>1)return;
  for(const i of A)if(o.inn[i]==null){const vai=gente(o,i)||cxVivo(o).length<3||A.filter(j=>o.inn[j]!==0).length<3||cxCov(o.h[i],o.m)||o.h[i].reduce((a,c)=>a+cxLink(c,o.h[i],o.m),0)>=16||Math.random()<.5;o.inn[i]=vai?1:0;if(!vai){o.fora[i]=true;o.pt[i]--;say2(o,i,'Vou correr.')}}
  const L=A.filter(i=>!o.fora[i]);if(L.length<2)return cxWin(o,L[0],0,1);
  if(!L.some(i=>gente(o,i))){const g=pick(L);return cxWin(o,g,0)}
  o.ph='draw';o.turn=o.fora[o.lead]?cxNext(o,o.lead):o.lead}
const cxPull=o=>{if(!o.dk.length){const t=o.ds.pop();o.dk=shuffle(o.ds);o.ds=[t]}return o.dk.pop()};
function cxWin(o,i,dez,seco){if(o.pf){o.ph='end';o.pt[i]++;o.mo={};[1,2].forEach(j=>o.mo[j]=j===i?'happy won':'sad');o.rs=['bateu',i,0];say2(o,i,'Bati!');const h=o.h[i];if(h.length>9)o.ds.push(h.splice(cxBest(h,o.m)[0],1)[0]);o.acab=o.pt[i]>2?1:0;if(o.acab)cgFim(o,!i,'pfe','pife');beep(i?'tap':'win');return}const v=dez?4:2;o.ph='end';for(const j of[0,1,2])if(j!==i&&!o.fora[j])o.pt[j]=Math.max(0,o.pt[j]-v);o.mo={};[1,2].forEach(j=>o.mo[j]=j===i?'happy won':'sad');o.rs=[seco?'seco':'bateu',i,dez?1:0];if(!seco){say2(o,i,'Bati!');const h=o.h[i];if(h.length>9&&!dez)o.ds.push(h.splice(cxBest(h,o.m)[0],1)[0])}cxAcab(o)}
function cxAcab(o){const V=cxVivo(o);o.acab=V.length===1||!NET?.tk&&!o.spec&&o.pt[0]<=0?1:0;cxLocal(o)}
function cxLocal(o){if(o.acab){const v=o.pt[0]>0;cgFim(o,v,'pif','cacheta');if(v&&!o.spec)unlock('bati')}beep(o.rs[1]===0&&!o.spec?'win':'tap')}
function cxRes(o){const[t,i,d]=o.rs||[];if(o.pf)return o.acab?i?inI(o,i)+' venceu a partida':'Você venceu a partida!':i?inI(o,i)+' bateu':'Você bateu!';if(o.acab)return o.pt[0]>0&&!o.spec?'Você venceu a partida!':NET?.tk?inI(o,cxVivo(o)[0]??0)+' venceu a partida':'Seus pontos acabaram';return t==='seco'?i?'Os outros correram':'Todos correram. A mão é sua':(i?inI(o,i)+' bateu':'Você bateu')+(d?' com 10 cartas!':'!')}
// Aplica uma jogada já conferida, de qualquer lugar da mesa
function cxDo(o,i,x,cs=[]){const h=o.h[i];if(o.ph==='in'){if(o.inn[i]!=null)return false;if(x==='jogar')o.inn[i]=1;else if(x==='correr'){o.inn[i]=0;o.fora[i]=true;o.pt[i]--;if(i)say2(o,i,'Vou correr.')}else return false;cxIn(o);return true}
  if(o.turn!==i)return false;if(o.ph==='draw'){if(x==='monte'){h.push(cxPull(o));o.sy=null}else if(x==='lixo'&&o.ds.length){h.push(o.ds.pop());if(i)say2(o,i,'Essa me serve.')}else return false;o.novo=i?null:h.at(-1);o.ph='disc';if(!i)cxSort(o);return true}
  if(o.ph!=='disc')return false;if(x==='bater'){const s=cxSolve(h,o.m),d=s.f(s.all)[0]===10;if(!d&&cxBest(h,o.m)[1]!==9)return false;cxWin(o,i,d);if(!i)cxSort(o);return true}
  if(x==='desc'){const k=h.indexOf(cs[0]);if(k<0)return false;o.ds.push(h.splice(k,1)[0]);if(!i){o.sel=null;o.novo=null;cxSort(o)}o.ph='draw';o.turn=cxNext(o,i);return true}return false}
function cxBot(o,i){const h=o.h[i];if(o.ph==='draw'){const t=o.ds.at(-1);cxDo(o,i,t!==undefined&&(cR(t)===o.m||cxBest([...h,t],o.m)[1]>cxCov(h,o.m))?'lixo':'monte');beep('card')}else if(!cxDo(o,i,'bater')){cxDo(o,i,'desc',[h[cxBest(h,o.m)[0]]]);beep('card')}}
CG.cacheta={n:newCacheta,deal:cxDeal,bot:cxBot,auto:cxBot,N:3};
function cxV(){const o=AR,my=o.turn===0&&!o.spec,dr=o.ph==='draw'&&my,di=o.ph==='disc'&&my,t=o.ds.at(-1),h=o.h[0];let bat=0;if(di){const s=cxSolve(h,o.m);bat=s.f(s.all)[0]===10?2:cxBest(h,o.m)[1]===9?1:0}o.bat=bat;const end=o.ph==='end',ask=o.ph==='in'&&o.inn[0]==null&&!o.spec,on=!!NET?.tk;
  return arTop(o.pf?'Pife':'Cacheta',o.pf?`${o.pt[0]} de 3`:o.spec?'Assistindo':`${o.pt[0]} ${o.pt[0]===1?'ponto':'pontos'}`)+`<div class="mfs">${[1,2].map(i=>mFace(o,i,o.pf?`${o.pt[i]} de 3`:o.pt[i]<=0?'fora':`${o.pt[i]} pontos`)).join('')}</div>
  ${end?`<div class="cxm">${[1,2].filter(i=>o.h[i].length).map(i=>`<div class="mc">${o.h[i].slice().sort((a,b)=>cS(a)-cS(b)||cR(a)-cR(b)).map(c=>card(c)).join('')}</div>`).join('')}</div>`:`<div class="tm"><button class="pil" data-x="monte" ${dr?'':'disabled'} aria-label="Comprar do monte"><div class="c back"></div><span>Monte</span></button><button class="pil" data-x="lixo" ${dr?'':'disabled'} aria-label="Pegar o descarte">${t===undefined?'<div class="slot"></div>':card(t,'new')}<span>Descarte</span></button>${o.pf?'':`<div class="vira"><span>Curinga</span><b class="man">${rk(o.m)}</b><span>Virou <i class="vv">${rk(cR(o.v))}</i></span></div>`}</div>`}
  <p class="ares">${end?`<strong>${esc(cxRes(o))}</strong>`:ask?'Quer jogar esta mão?':dr?'Compre do monte ou pegue o descarte':di?bat?'Você pode bater!':'Escolha uma carta para descartar':o.fora[0]&&!o.spec?'Você está fora desta mão':''}</p>
  <div class="acs hnd h10 ${di?'':'par'}">${h.map((c,i)=>`<button data-x="h${i}" class="${o.gr?.[i]?'g'+o.gr[i]:''} ${o.sel===i?'sel':''}" ${di?'':'disabled'} aria-pressed="${o.sel===i}">${card(c,c===o.novo?'hit':'')}</button>`).join('')}</div>
  <div class="actl">${ask?'<div class="row"><button data-x="correr">Correr (−1)</button><button class="go2" data-x="jogar">Jogar</button></div>':end?cgProx(o):di?`<div class="row"><button data-x="desc" ${o.sel===null?'disabled':''}>Descartar</button>${bat?`<button class="go2" data-x="bater">${bat>1&&!o.pf?'Bater com 10':'Bater'}</button>`:''}</div>`:'<p class="asum">'+(dr?'Toque em um dos montes':o.ph==='in'?'Esperando os outros decidirem':'Aguarde sua vez')+'</p>'}</div>`}
// Botão do fim de cada mão, sozinho ou online
const cgProx=o=>NET?.tk?o.acab&&NET.tk==='h'?'<button class="go2" data-x="prox">Nova partida</button>':`<p class="asum">${o.acab?'Esperando o anfitrião começar outra.':'Próxima mão em instantes'}</p>`:`<button class="go2" data-x="prox">${o.acab?'Nova partida':'Próxima mão'}</button>`;
function cgProxima(o){if(NET?.tk==='g'||NET?.tk&&!o.acab)return;if(o.acab)AR=CG[o.k].n(o.pl,o);else CG[o.k].deal(o);beep('deal');cgGo()}
// Faz a jogada aqui ou manda para o anfitrião
function cgSend(x,cs=[]){const o=AR;if(o.spec)return;if(NET?.tk==='g'){if(o.sent===NET.seq)return;o.sent=NET.seq;NET.room.presence({ta:{s:NET.seq,x,c:cs}}).catch(()=>{o.sent=-1;toast('Não foi possível enviar. Tente de novo.')});return beep('card')}
  if(CG[o.k].do(o,0,x,cs)){clearTimeout(arT);beep(x==='baixar'||x[0]==='j'&&x!=='jogar'?'chip':'card');cgGo()}}
CG.cacheta.do=cxDo;
function cxGo(x){const o=AR;if(x==='prox')return cgProxima(o);if(o.ph==='disc'&&o.turn===0&&x[0]==='h'){const i=+x.slice(1);o.sel=o.sel===i?null:i;beep('tap');return arDraw()}
  if(x==='desc')return o.sel===null?0:cgSend('desc',[o.h[0][o.sel]]);cgSend(x)}

/* Buraco aberto, um contra um: sequências do mesmo naipe ou trincas, com até um 2 como curinga */
const buP=c=>[10,5,5,5,5,5,10,10,10,10,10,10,15][cR(c)];
function buM(cs){const n=cs.length;if(n<3)return null;const T=cs.filter(c=>cR(c)!==0);if(T.length>=n-1&&T.length>1&&T.every(c=>cR(c)===cR(T[0])))return{t:'t',s:n>T.length,cs:[...T,...cs.filter(c=>cR(c)===0)]};
  for(const w of[null,...cs.filter(c=>cR(c)===0)]){const N=w===null?cs:cs.filter(c=>c!==w);if(!N.every(c=>cS(c)===cS(N[0])))continue;for(const hi of[1,0]){const L=N.map(c=>[cR(c)===12?hi?14:1:cR(c)+2,c]).sort((a,b)=>a[0]-b[0]);if(L.some((x,i)=>i&&x[0]===L[i-1][0]))continue;const lo=L[0][0],up=L.at(-1)[0],sp=up-lo+1;
    if(w===null){if(sp===n)return{t:'s',s:false,cs:L.map(x=>x[1])}}else if(sp===n){const o=[];let k=lo;for(const[p,c]of L){while(k<p){o.push(w);k++}o.push(c);k++}return{t:'s',s:true,cs:o}}else if(sp===n-1&&(up<14||lo>1)){const o=L.map(x=>x[1]);return{t:'s',s:true,cs:up<14?[...o,w]:[w,...o]}}}}return null}
// Lugares pares contra ímpares: com dois jogadores é um contra um, com quatro são duplas. tr = Tranca
const bM=(o,cs)=>o.tr&&cs.some(c=>cR(c)===1)?null:buM(cs),v3v=c=>cR(c)===1&&(cS(c)===1||cS(c)===2);
function newBuraco(pl,a={}){const N=a.N||2,B=shuffle([1,2,3,4,5,7,8,11,12,13]),o={k:'buraco',N,tr:!!a.tr,pl,who:pl?pl.map(p=>p.who||0):[0,...B.slice(0,N-1)],tot:[0,0],lead:rnd(N)};buDeal(o);return o}
const buSrt=h=>h.sort((a,b)=>cS(a)-cS(b)||cR(a)-cR(b));
function buDeal(o){const d=shuffle([...Array(104).keys()]),n11=()=>d.splice(0,11);o.h=Array.from({length:o.N},()=>buSrt(n11()));o.mo2=[n11(),n11()];o.pg=[false,false];o.j=[[],[]];o.v3=[0,0];while(cR(d.at(-1))===1)d.unshift(d.pop());o.ds=[d.pop()];o.dk=d;o.sel=[];o.novo=[];o.lead=(o.lead+1)%o.N;o.turn=o.lead;o.ph='draw';o.bs=0;o.sy=null;o.mo={};o.rs=null;o.sum=null;o.acab=0;o.hn=(o.hn||0)+1;for(let i=0;i<o.N;i++)buV3(o,i)}
// Na Tranca, três vermelho vai direto para a mesa e outra carta entra no lugar
function buV3(o,i){if(!o.tr)return;let k;while((k=o.h[i].findIndex(v3v))>=0){o.h[i].splice(k,1);o.v3[i%2]++;const c=buPull(o);if(c!==undefined)o.h[i].push(c)}buSrt(o.h[i])}
const buCan=j=>j.cs.length>6,buTem=(o,t)=>o.j[t].some(j=>buCan(j)&&(!o.tr||!j.s));
// Pode ficar com k cartas na mão? Zerar exige pegar o morto ou já ter canastra
const buZer=(o,i,k)=>k>0||!o.pg[i%2]&&o.mo2.length>0||buTem(o,i%2);
// Ao baixar, precisa sobrar uma carta para o descarte e outra na mão, a não ser que já possa zerar
const buMel=(o,i,k,r)=>k>1||k>=0&&(!o.pg[i%2]&&o.mo2.length>0||buTem(o,i%2)||r?.cs.length>6&&(!o.tr||!r.s));
function buMorto(o,i){const t=i%2;if(o.h[i].length)return false;if(!o.pg[t]&&o.mo2.length){o.h[i]=buSrt(o.mo2.pop());o.pg[t]=true;buV3(o,i);say2(o,i,'Peguei o morto!');if(!i)toast('Você pegou o morto');return false}buFim(o,i);return true}
function buPull(o){for(;;){if(!o.dk.length&&o.mo2.length)o.dk=o.mo2.pop();const c=o.dk.pop();return c}}
const buAlvo=o=>o.tr?3000:1500;
function buFim(o,bat){o.ph='end';o.sum=[0,1].map(t=>{const m=o.j[t].reduce((a,j)=>a+j.cs.reduce((x,c)=>x+buP(c),0),0),l=o.j[t].filter(j=>buCan(j)&&!j.s).length*200,s=o.j[t].filter(j=>buCan(j)&&j.s).length*100,h=o.h.reduce((a,H,i)=>i%2===t?H.reduce((x,c)=>x+buP(c),a):a,0),b=bat>=0&&bat%2===t?100:0,d=o.pg[t]?0:100,v=o.tr?o.v3[t]*(buTem(o,t)?100:-100):0;return{m,l,s,h,b,d,v,t:m+l+s+b+v-h-d}});o.sum.forEach((x,t)=>o.tot[t]+=x.t);
  const[a,b]=o.tot;o.acab=Math.max(a,b)>=buAlvo(o)&&a!==b?1:0;o.rs=[bat<0?'monte':'bateu',Math.max(0,bat)];buLocal(o)}
function buLocal(o){const g=o.sum[0].t>o.sum[1].t;o.mo={};for(let i=1;i<o.N;i++)o.mo[i]=(i%2?!g:g)?'happy won':'sad';if(o.acab){const v=o.tot[0]>o.tot[1];cgFim(o,v,o.tr?'tra':o.N>2?'bu4':'bur',o.tr?'tranca':o.N>2?'buraco4':'buraco');if(v&&!o.spec)unlock(o.tr?'tranca':'limpa')}beep(g?'win':'tap')}
const buRes=o=>o.acab?o.tot[0]>o.tot[1]?o.N>2?'Sua dupla venceu a partida!':'Você venceu a partida!':o.N>2?'A outra dupla venceu a partida':inI(o,1)+' venceu a partida':o.rs[0]==='monte'?'O monte acabou':o.rs[1]?inI(o,o.rs[1])+' bateu':'Você bateu!';
const buAdd=(o,t,k,cs)=>bM(o,[...o.j[t][k].cs,...cs]);
function buBest(h,tr){if(tr)h=h.filter(c=>cR(c)!==1);// maior jogo sem curinga dentro da mão
  let b=null;for(let s=0;s<4;s++){const by={};h.filter(c=>cS(c)===s).forEach(c=>{const r=cR(c)+2;by[r]??=c;if(r===14)by[1]??=c});for(let a=1;a<13;a++){let k=a;while(by[k]!==undefined&&!(k===14&&a===1))k++;if(k-a>2&&(!b||k-a>b.length))b=Array.from({length:k-a},(_,i)=>by[a+i])}}
  if(b)return b;for(let r=1;r<13;r++){const g=h.filter(c=>cR(c)===r);if(g.length>2)return g}return null}
function buPlay(o,i){const t=i%2,J=o.j[t],h=()=>o.h[i],out=cs=>o.h[i]=h().filter(c=>!cs.includes(c));let go=true,n=0;while(go&&n++<40){go=false;
    for(let k=0;k<J.length&&!go;k++)for(const c of h()){if(cR(c)===0&&!(J[k].t==='s'&&!J[k].s&&buAdd(o,t,k,[c])?.s===false))continue;const r=buAdd(o,t,k,[c]);if(r&&r.s===J[k].s&&buMel(o,i,h().length-1,r)){J[k]=r;out([c]);go=true;break}}
    if(go)continue;const b=buBest(h(),o.tr);if(b&&buMel(o,i,h().length-b.length,buM(b))){J.push(buM(b));out(b);go=true;continue}
    const w=h().find(c=>cR(c)===0);if(w!==undefined&&(!o.tr||buTem(o,t)||h().length<4||J.length>6)&&buMel(o,i,h().length-1)){const k=J.findIndex(j=>!j.s&&(j.cs.length===6||j.cs.length>3&&h().length<4)&&bM(o,[...j.cs,w]));if(k>=0){J[k]=buM([...J[k].cs,w]);out([w]);go=true;continue}
      if(h().length<7&&h().length>3){const H=h().filter(c=>cR(c)!==0);l:for(const a of H)for(const c of H)if(a<c){const r=bM(o,[a,c,w]);if(r&&r.t==='s'&&buMel(o,i,h().length-3)){J.push(r);out([a,c,w]);go=true;break l}}}}
    if(!h().length){if(buMorto(o,i))return true;go=true}}return false}
function buDisc(o,i){const h=o.h[i];let b=0,bv=1e9;h.forEach((c,k)=>{let v=cR(c)===0?90:0;for(const x of h)if(x!==c){if(cS(x)===cS(c)&&Math.abs(cR(x)-cR(c))<3&&cR(x)!==cR(c))v+=5;if(cR(x)===cR(c))v+=3}if(o.tr&&cR(c)===1)v=o.ds.length>4?-20:7;else if(o.j[1-i%2].some(j=>bM(o,[...j.cs,c])))v+=14;v+=buP(c)/20;if(v<bv){bv=v;b=k}});return b}
// Tranca: só leva o lixo quem usa na hora a carta de cima, e três preto tranca
function buUsa(o,i,c){if(cR(c)<2)return null;const J=o.j[i%2],h=o.h[i],n=h.length+o.ds.length-1;for(let k=0;k<J.length;k++){const r=bM(o,[...J[k].cs,c]);if(r&&r.s===J[k].s&&buMel(o,i,n,r))return{k,r,cs:[]}}
  const H=h.filter(x=>cR(x)>1);for(let a=0;a<H.length;a++)for(let b=a+1;b<H.length;b++){const r=bM(o,[H[a],H[b],c]);if(r&&!r.s&&buMel(o,i,n-2,r))return{r,cs:[H[a],H[b]]}}return null}
const buPode=(o,i)=>o.ds.length>0&&(!o.tr||!!buUsa(o,i,o.ds.at(-1)));
function buDo(o,i,x,cs=[]){if(o.ph==='end'||o.turn!==i)return false;const t=i%2,h=o.h[i];if(new Set(cs).size!==cs.length||!cs.every(c=>h.includes(c)))return false;
  if(o.ph==='draw'){if(x==='monte'){const c=buPull(o);if(c===undefined){buFim(o,-1);return true}h.push(c);o.novo=i?[]:[c];o.sy=null;if(o.tr&&v3v(c)){buV3(o,i);if(!i){toast('Três vermelho: vai para a mesa');o.novo=[]}else say2(o,i,'Três vermelho!')}}
    else if(x==='lixo'&&buPode(o,i)){const L=o.ds.slice();if(o.tr){const c=L.pop(),u=buUsa(o,i,c);if(u.k===undefined)o.j[t].push(u.r);else o.j[t][u.k]=u.r;o.h[i]=h.filter(q=>!u.cs.includes(q))}o.h[i].push(...L);o.novo=i?[]:L;o.ds=[];if(i)say2(o,i,'Vou pegar o lixo.')}else return false;buSrt(o.h[i]);if(!i)o.sel=[];o.ph='play';o.bs=0;if(!o.h[i].length)buMorto(o,i);return true}
  const tira=()=>{o.h[i]=h.filter(c=>!cs.includes(c));if(!i){o.sel=[];o.novo=[]}};
  if(x==='baixar'){const r=bM(o,cs);if(!r||!buMel(o,i,h.length-cs.length,r))return false;o.j[t].push(r);tira();buMorto(o,i);return true}
  if(x[0]==='j'){const k=+x.slice(1),J=o.j[t][k];if(!J||!cs.length)return false;const r=bM(o,[...J.cs,...cs]);if(!r||!buMel(o,i,h.length-cs.length,r))return false;const era=buCan(J);o.j[t][k]=r;tira();if(!era&&buCan(r))toast(r.s?'Canastra suja: +100':'Canastra limpa: +200');buMorto(o,i);return true}
  if(x==='desc'&&cs.length===1&&buZer(o,i,h.length-1)){o.ds.push(cs[0]);tira();if(buMorto(o,i))return true;buPassa(o);return true}
  if(x==='passar'&&h.length===1&&!buZer(o,i,0)){buPassa(o);return true}return false}
const buPassa=o=>{o.turn=(o.turn+1)%o.N;o.ph='draw';o.bs=0};
function buBot(o,i){const t=i%2,h=o.h[i];if(o.ph==='draw'){const c=o.ds.at(-1),fit=c!==undefined&&(o.tr?buPode(o,i):o.j[t].some(j=>!buCan(j)||cR(c)!==0?buM([...j.cs,c])?.s===j.s:false)||(buBest([...h,c])||[]).includes(c));buDo(o,i,buPode(o,i)&&(fit||!o.tr&&o.ds.length>6&&Math.random()<.4)?'lixo':'monte');return beep('card')}
  if(!o.bs){o.bs=1;const n=o.j[t].length;if(buPlay(o,i))return;if(o.j[t].length>n)beep('chip');return}if(!buDo(o,i,'desc',[h[buDisc(o,i)]]))buPassa(o);beep('card')}
function buAuto(o,i){if(o.ph==='draw')buDo(o,i,'monte');if(o.ph==='play'&&!buDo(o,i,'desc',[o.h[i][buDisc(o,i)]]))buPassa(o)}
CG.buraco={n:(pl,o)=>newBuraco(pl,o),deal:buDeal,bot:buBot,auto:buAuto,do:buDo};
const buJ=(o,t)=>`<div class="bj ${t?'':'nos'}">${o.tr&&o.v3[t]?`<span class="v3">${card(14)}<b>×${o.v3[t]}</b></span>`:''}${o.j[t].map((j,k)=>`<button ${t||o.spec?'disabled':`data-x="j${k}"`} class="jg ${buCan(j)?j.s?'suja':'limpa':''}" aria-label="Jogo ${k+1}">${j.cs.map(c=>card(c)).join('')}${buCan(j)?`<em>${j.s?'Suja':'Limpa'}</em>`:''}</button>`).join('')||(o.tr&&o.v3[t]?'':`<p>${t?'Nenhum jogo na mesa ainda':o.N>2?'Os jogos da sua dupla aparecem aqui':'Seus jogos aparecem aqui'}</p>`)}</div>`;
const buNome=o=>o.tr?o.N>2?'Tranca':'Tranca a dois':o.N>2?'Buraco em duplas':'Buraco';
function buV(){const o=AR,my=o.turn===0&&!o.spec,dr=my&&o.ph==='draw',pl=my&&o.ph==='play',t=o.ds.at(-1),sc=o.sel.map(k=>o.h[0][k]),nv=pl&&bM(o,sc)&&buMel(o,0,o.h[0].length-sc.length,bM(o,sc)),end=o.ph==='end',R=[...Array(o.N).keys()].slice(1),top=arTop(buNome(o),`${fmt(o.tot[0])} × ${fmt(o.tot[1])}`),pas=pl&&o.h[0].length===1&&!buZer(o,0,0);
  if(end)return top+`<div class="mfs">${R.map(i=>mFace(o,i,o.N>2&&i===2?'sua dupla':'')).join('')}</div><p class="ares"><strong>${esc(buRes(o))}</strong></p><div class="bsum"><div><span></span><b>${o.N>2?'Vocês':'Você'}</b><b>${o.N>2?'Eles':esc(inI(o,1))}</b></div>${[['Cartas na mesa','m'],['Canastras limpas','l'],['Canastras sujas','s'],['Batida','b'],...(o.tr?[['Três vermelho','v']]:[]),['Cartas na mão','h',-1],['Sem morto','d',-1],['Total','t']].map(([n,k,f])=>`<div class="${k==='t'?'tt':''}"><span>${n}</span>${o.sum.map(x=>`<b>${sg(x[k]*(f||1))}</b>`).join('')}</div>`).join('')}</div><div class="actl">${cgProx(o)}</div>`;
  return top+`<div class="bt ${o.N>2?'b4':''}">${R.map(i=>mFace(o,i,`${o.h[i].length} ${o.h[i].length===1?'carta':'cartas'}${o.N<3&&o.pg[1]?' · morto':''}`)).join('')}<button class="pil" data-x="monte" ${dr?'':'disabled'} aria-label="Comprar do monte"><div class="c back"></div><span>${o.dk.length}</span></button><button class="pil" data-x="lixo" ${dr&&buPode(o,0)?'':'disabled'} aria-label="Pegar o lixo">${t===undefined?'<div class="slot"></div>':card(t)}<span>Lixo: ${o.ds.length}</span></button></div>${buJ(o,1)}
  <p class="asum">${dr?o.tr&&!buPode(o,0)?'Compre do monte':'Compre do monte ou pegue o lixo':pl?'Baixe jogos e termine descartando':esc(inI(o,o.turn))+' está jogando'}</p>${buJ(o,0)}
  <div class="bh ${o.h[0].length>16?'mt2':''}">${o.h[0].map((c,i)=>`<button data-x="h${i}" class="${o.sel.includes(i)?'sel':''}" ${pl?'':'disabled'} aria-pressed="${o.sel.includes(i)}">${card(c,o.novo.includes(c)?'hit':'')}</button>`).join('')}</div>
  <div class="actl">${o.spec?'<p class="asum">Você está assistindo</p>':`<div class="row">${pas?'<button data-x="passar">Passar a vez</button>':`<button data-x="desc" ${pl&&o.sel.length===1&&buZer(o,0,o.h[0].length-1)?'':'disabled'}>Descartar</button>`}<button class="go2" data-x="baixar" ${nv?'':'disabled'}>Baixar jogo</button></div>`}</div>`}
function buGo(x){const o=AR;if(x==='prox')return cgProxima(o);if(o.turn!==0||o.spec)return;const h=o.h[0],cs=o.sel.map(k=>h[k]);
  if(o.ph==='play'&&x[0]==='h'){const i=+x.slice(1),k=o.sel.indexOf(i);k<0?o.sel.push(i):o.sel.splice(k,1);beep('tap');return arDraw()}
  if(o.ph==='play'&&x[0]==='j'){if(!cs.length)return toast('Escolha cartas da sua mão primeiro');const r=bM(o,[...o.j[0][+x.slice(1)].cs,...cs]);if(!r)return toast('Estas cartas não entram neste jogo');if(!buMel(o,0,h.length-cs.length,r))return toast(o.tr?'Para bater, faça uma canastra limpa':'Para bater, faça uma canastra de 7 cartas')}
  cgSend(x,x==='monte'||x==='lixo'||x==='passar'?[]:cs)}

Object.assign(ARK,{cacheta:{n:()=>newCacheta(),v:cxV,g:cxGo,c:'av',s:cgGo},buraco:{n:()=>newBuraco(),v:buV,g:buGo,c:'ag',s:cgGo}});
for(const[k,a]of Object.entries({buraco4:{N:4},tranca:{N:4,tr:1},tranca2:{N:2,tr:1}}))ARK[k]={...ARK.buraco,n:()=>newBuraco(undefined,a)};
V.cachetar=()=>top1('Cacheta','novo')+`<p>Três jogadores, nove cartas para cada um. Ganha a mão quem combinar todas em trincas ou sequências.</p><p>Trinca: três ou quatro cartas do mesmo valor, de naipes diferentes. Sequência: três ou mais cartas seguidas do mesmo naipe.</p><p>A carta virada define o curinga, que é o valor seguinte. Cada jogo aceita um curinga.</p><p>Na sua vez, compre do monte ou pegue o descarte e largue uma carta. Todos começam com 10 pontos. Quem perde a mão perde 2, ou 4 se baterem com 10 cartas. Correr no começo custa 1.</p><button class="go" data-m="jogo" data-i="cacheta">Jogar</button>${go1('amigos','Jogar com amigos','Abra uma mesa online e escolha Cacheta')}<p class="note">Partidas: ${stat.pif.v} vencidas, ${stat.pif.d} perdidas.</p>`;
V.buracor=()=>top1('Buraco','novo')+`<p>Dois baralhos e 11 cartas para cada um. Vence quem passar de 1.500 pontos. Em duplas, os jogos na mesa são dos dois.</p><p>Compre do monte ou pegue o lixo inteiro. Depois baixe sequências do mesmo naipe ou trincas, aumente os seus jogos e termine descartando uma carta.</p><p>O 2 é curinga, um por jogo. Sete cartas formam uma canastra: limpa, sem curinga, vale 200; suja vale 100.</p><p>Quem fica sem cartas pega o morto, com mais 11. Depois disso, só bate quem tem uma canastra. Bater vale 100 e terminar sem pegar o morto custa 100.</p><p>Para aumentar um jogo, escolha as cartas e toque nele.</p><button class="go" data-m="jogo" data-i="buraco">Um contra um</button><button class="go" data-m="jogo" data-i="buraco4">Em duplas, com o computador</button>${go1('amigos','Jogar com amigos','Abra uma mesa online e escolha Buraco')}<p class="note">Um contra um: ${stat.bur.v} vencidas, ${stat.bur.d} perdidas. Em duplas: ${stat.bu4.v} vencidas, ${stat.bu4.d} perdidas.</p>`;
V.trancar=()=>top1('Tranca','novo')+`<p>É o Buraco com três regras a mais. Vence quem passar de 3.000 pontos.</p><p><b>Três vermelho:</b> vai direto para a mesa e você recebe outra carta. Vale 100 se você tiver canastra limpa, e tira 100 se não tiver.</p><p><b>Três preto:</b> não entra em jogos. Quando você descarta um, o próximo não pode pegar o lixo.</p><p><b>Lixo:</b> só leva quem usa a carta de cima na hora, num jogo da mesa ou com duas cartas da mão. O jogo baixa sozinho.</p><p>Para bater, é preciso ter uma canastra limpa.</p><button class="go" data-m="jogo" data-i="tranca">Em duplas, com o computador</button><button class="go" data-m="jogo" data-i="tranca2">Um contra um</button>${go1('amigos','Jogar com amigos','Abra uma mesa online e escolha Tranca')}<p class="note">Partidas: ${stat.tra.v} vencidas, ${stat.tra.d} perdidas.</p>`;
