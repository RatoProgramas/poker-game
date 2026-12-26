/* Truco e Vinte e um, com os mesmos personagens */
let AR=null,arT;const ARK={'21':{n:()=>({k:'21',who:9,ph:'bet',bet:50,me:[],op:[],say:''}),v:()=>bjV(),g:x=>bjGo(x),c:'av',s:()=>{if(AR.ph==='op')later(bjOp,800)}},truco:{n:()=>newTruco(),v:()=>trV(),g:x=>trGo(x),c:'at',s:()=>trNext()}};
const arOn=()=>!!AR,arc=()=>$('arc'),later=(f,ms)=>{clearTimeout(arT);const a=AR;arT=setTimeout(()=>AR===a&&f(),ms*velo('vr'))};
/* Partidas em andamento ficam guardadas: fechar o jogo no meio não perde nada */
let ARS={};try{ARS=JSON.parse(localStorage.getItem('poker-ar'))||{}}catch(e){}
const arGrava=()=>{try{localStorage.setItem('poker-ar',JSON.stringify(ARS))}catch(e){}},arFim=o=>!!(o.acab||o.fim||o.ph==='end'&&(/^truco/.test(o.k)&&Math.max(...o.pt)>=12));
function arGuarda(){const o=AR;if(!o||NET||o.spec||!arK||arK==='pac'||o.ph==='wait')return;if(arK==='21'?!['play','op'].includes(o.ph):arFim(o))delete ARS[arK];else ARS[arK]=o;arGrava()}
let arK='';
function openArc(k,novo){clearTimeout(timer);if(RF)redoExit();if(!HOME)showHome();const v=ARS[k];if(novo||!v)delete ARS[k];arK=k;
  if(v&&!novo)try{showArc(k,structuredClone(v));ARK[k].s?.();return void toast('Partida retomada')}catch(e){clearTimeout(arT);delete ARS[k];arK=k}
  showArc(k,ARK[k].n());ARK[k].s?.()}
function showArc(k,o){AR=o;$('home').hidden=true;arc().hidden=false;arc()._h='';arc().className=ARK[k].c;arc().scrollTop=0;arDraw()}
function closeArc(){if(NET?.tk)return netLeave();shutArc();showHome()}
function shutArc(){clearTimeout(arT);AR=null;arK='';arc().hidden=true;arc()._h=''}
const bk='<div class="c back"></div>',arTop=(t,s)=>`<div class="atop"><button data-x="sair" aria-label="Voltar">‹</button><h2>${t}</h2><b>${s}</b>${NET?.tk?'<button data-rx="1" aria-label="Enviar mensagem"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M4 3h16q2 0 2 2v10q0 2-2 2h-8l-6 5v-5H4q-2 0-2-2V5q0-2 2-2z"/></svg></button>':''}</div>`;
const arFace=()=>`<div class="aface ${AR.mood||''}">${FACES[AR.who]}<b>${WHO[AR.who].n}</b>${AR.say?`<span class="asay">${esc(AR.say)}</span>`:''}</div>`;
function arDraw(){if(!AR)return;arGuarda();set(arc(),`<div class="ain">${ARK[AR.k].v()}</div>`)}
/* Vinte e um: a banca para no 17; vinte e um de saída paga 3 por 2 */
const bjN=cs=>{let t=0,a=0;for(const c of cs){const r=c%13;t+=r===12?11:r>=8?10:r+2;if(r===12)a++}while(t>21&&a){t-=10;a--}return t};
function bjV(){const o=AR,B=stat.bj,end=o.ph==='end',hid=o.ph==='play';if(!o.me.length)B.c=Math.max(0,B.c);
  return arTop('Vinte e um',`${fmt(B.c)} fichas`)+arFace()+`<div class="acs">${o.op.map((c,i)=>hid&&i?bk:card(c,i===o.op.length-1||o.op.length<3?'new':'')).join('')||'<div class="slot"></div><div class="slot"></div>'}</div><p class="asum">${o.op.length?hid?`Banca: ${bjN(o.op.slice(0,1))}`:`Banca: ${bjN(o.op)}`:'Chegue perto de 21 sem passar.'}</p>
  <p class="ares">${end?`<strong>${o.res}</strong>`:''}</p><div class="acs">${o.me.map((c,i)=>card(c,i===o.me.length-1||o.me.length<3?'new':'')).join('')||'<div class="slot"></div><div class="slot"></div>'}</div><p class="asum">${o.me.length?`Você: ${bjN(o.me)}`:''}</p><div class="actl">
  ${o.ph==='bet'||end?B.c<10?'<button class="go2" data-x="mais">Pegar mais 1.000 fichas</button>':`<div class="row">${[10,50,100,250].map(v=>`<button data-x="v${v}" aria-pressed="${o.bet===v}" ${v>B.c?'disabled':''}>${v}</button>`).join('')}</div><button class="go2" data-x="dar">Apostar ${fmt(Math.min(o.bet,B.c))}</button>`:hid?`<div class="row"><button data-x="parar">Parar</button><button data-x="dobrar" ${o.me.length===2&&B.c>=o.b?'':'disabled'}>Dobrar</button><button class="go2" data-x="carta">Carta</button></div>`:'<p class="asum">A banca está jogando</p>'}</div>`}
function bjGo(x){const o=AR,B=stat.bj;
  if(x==='mais'){B.c+=1000}else if(x[0]==='v')o.bet=+x.slice(1);
  else if(x==='dar'){o.b=Math.min(o.bet,B.c);B.c-=o.b;o.dk=shuffle([...Array(52).keys()]);o.me=[o.dk.pop(),o.dk.pop()];o.op=[o.dk.pop(),o.dk.pop()];o.ph='play';o.say=o.mood='';beep('deal');if(bjN(o.me)===21)return bjStop()}
  else if(x==='carta'){o.me.push(o.dk.pop());beep('card');if(bjN(o.me)>=21)return bjStop()}
  else if(x==='dobrar'){B.c-=o.b;o.b*=2;o.me.push(o.dk.pop());beep('chip');return bjStop()}
  else if(x==='parar')return bjStop();save();arDraw()}
function bjStop(){const o=AR;o.ph='op';save();arDraw();later(bjOp,800)}
function bjOp(){const o=AR,m=bjN(o.me),d=bjN(o.op),nat=o.me.length===2&&m===21,B=stat.bj;if(m<=21&&!nat&&d<17){o.op.push(o.dk.pop());beep('card');arDraw();return later(bjOp,850)}
  const dn=o.op.length===2&&d===21;let g=0;if(m>21)o.res='Você passou de 21';else if(nat&&!dn){g=Math.round(o.b*2.5);o.res='Vinte e um de saída!'}else if(d>21){g=o.b*2;o.res='A banca passou!'}else if(m>d){g=o.b*2;o.res='Você ganhou!'}else if(m===d&&nat===dn){g=o.b;o.res='Empate'}else o.res='A banca ganhou';
  const w=g>o.b;B.c+=g;B.n++;stat.ts=Date.now();o.ph='end';o.mood=w?'sad':g?'':'happy';o.say=w?pick(['Os astros mentiram.','Desta vez, passo.']):g?'Curioso…':pick(['As cartas me contaram.','Já esperava.']);beep(w?'win':'tap');voice(o.who,w?'fold':'win');save();accSave();arDraw()}

/* Truco paulista, um contra um, até 12 pontos */
const TV=r=>[8,9,0,1,2,3,-1,-1,-1,5,4,6,7][r],TN={3:'Truco',6:'Seis',9:'Nove',12:'Doze'},UPV={1:3,3:6,6:9,9:12};
const tSt=(c,m)=>c%13===m?100+[1,2,0,3][c/13|0]:TV(c%13);
function newTruco(){const o={k:'truco',who:pick([2,4,8,1,5,11,12,13]),pt:[0,0],lead:rnd(2),n:0};trDeal(o);return o}
function trDeal(o){const d=shuffle([...Array(52).keys()].filter(c=>c%13<6||c%13>8));o.h=[d.splice(0,3),d.splice(0,3)];o.v=d.pop();const s=[0,1,2,3,4,5,9,10,11,12].sort((a,b)=>TV(a)-TV(b));o.m=s[(s.indexOf(o.v%13)+1)%10];o.val=1;o.by=-1;o.t=[null,null];o.r=[];o.first=o.lead;o.lead=1-o.lead;o.turn=o.first;o.ph='play';o.res='';o.say='';o.mood='';o.n++;
  const e=o.pt.map(p=>p===11);if(e[0]&&!e[1])o.ph='onze';else if(e[1]&&!e[0]){if(trPow(o)>.42)o.val=3,o.say='Eu jogo. Vale três!';else{o.ph='end';o.w=0;o.gain=1;o.res='O rival correu da mão de onze'}}}
const trPow=o=>{const s=o.h[1].map(c=>{const x=tSt(c,o.m);return x>=100?.86+(x-100)*.045:x/9*.72}).sort((a,b)=>b-a),r=o.r[0];return Math.max(0,Math.min(1,(s[0]||0)*.6+(s[1]??s[0]??.3)*.4+(r===1?.22:r===0?-.16:0)))};
function trV(){const o=AR,[a,b]=o.pt,mine=o.ph==='play'&&o.turn===0,up=UPV[o.val],can=mine&&up&&o.by!==0&&a<11&&b<11&&!o.t.every(x=>x!==null);
  return arTop('Truco',`${a} × ${b}`)+arFace()+`<div class="acs sml">${o.h[1].map(()=>bk).join('')}</div>
  <div class="tm"><div class="vira"><span>Vira</span>${card(o.v)}</div><div class="tb2">${o.t[1]!==null?card(o.t[1],'new'):'<div class="slot"></div>'}${o.t[0]!==null?card(o.t[0],'new'):'<div class="slot"></div>'}</div><div class="vira"><span>Manilha</span><b class="man">${rk(o.m)}</b><span>Vale ${o.val}</span></div></div>
  <div class="trk" aria-label="Rodadas">${[0,1,2].map(i=>`<i class="${o.r[i]===0?'g':o.r[i]===1?'b':o.r[i]===2?'e':''}"></i>`).join('')}</div><p class="ares">${o.ph==='end'?`<strong>${o.res}</strong>`:o.ph==='ask'?`<strong>${TN[o.ask]}!</strong>`:mine?'Sua vez: toque em uma carta':''}</p>
  <div class="acs hnd">${o.h[0].map((c,i)=>`<button data-x="c${i}" ${mine?'':'disabled'} aria-label="Jogar">${card(c,tSt(c,o.m)>=100?'hit':'')}</button>`).join('')}</div><div class="actl">${o.ph==='onze'?'<p class="asum">Mão de onze: jogar vale 3. Se correr, o rival ganha 1.</p><div class="row"><button data-x="correr">Correr</button><button class="go2" data-x="onze">Jogar</button></div>':o.ph==='ask'?`<div class="row"><button data-x="correr">Correr</button>${UPV[o.ask]?`<button data-x="sobe">${TN[UPV[o.ask]]}!</button>`:''}<button class="go2" data-x="aceita">Aceitar</button></div>`:o.ph==='end'?`<button class="go2" data-x="prox">${Math.max(a,b)>=12?'Nova partida':'Próxima mão'}</button>`:`<button class="go2" data-x="truco" ${can?'':'disabled'}>${TN[up]||'Truco'}!</button>`}</div>`}
function trGo(x){const o=AR;
  if(x==='prox'){if(Math.max(...o.pt)>=12)AR=newTruco();else trDeal(o);beep('deal');arDraw();return trNext()}
  if(x==='onze'){o.val=3;o.ph='play';arDraw();return trNext()}
  if(x==='correr'){return trEnd(1,o.ph==='onze'?1:o.val,'Você correu')}
  if(x==='aceita'){o.val=o.ask;o.by=1;o.ph='play';o.say='';beep('chip');arDraw();return trNext()}
  if(x==='sobe')return trAsk(UPV[o.ask],o.ask);if(x==='truco')return trAsk(UPV[o.val],o.val);
  if(x[0]==='c'&&o.ph==='play'&&o.turn===0){o.t[0]=o.h[0].splice(+x[1],1)[0];o.turn=1;o.say='';beep('card');arDraw();trNext()}}
// Você pediu: o rival responde
function trAsk(v,cur){const o=AR;o.val=cur;o.ph='wait';beep('chip');arDraw();later(()=>{const s=trPow(o)+(Math.random()-.5)*.16,lim={3:.4,6:.52,9:.62,12:.7}[v];if(s<lim){voice(o.who,'fold');return trEnd(0,cur,WHO[o.who].n+' correu')}
  if(UPV[v]&&s>lim+.27){o.val=v;o.ask=UPV[v];o.ph='ask';o.say=TN[o.ask]+'!';voice(o.who,'truco');return arDraw()}o.val=v;o.by=0;o.ph='play';o.say=pick(['Aceito!','Desce!','Cai dentro!']);voice(o.who,'bet');arDraw();trNext()},900)}
function trEnd(w,g,res){const o=AR;clearTimeout(arT);o.ph='end';o.t=[null,null];o.pt[w]=Math.min(12,o.pt[w]+g);o.res=res;o.mood=w?'happy':'sad';if(o.pt[w]>=12){o.res=w?WHO[o.who].n+' venceu a partida':'Você venceu a partida!';if(w)stat.tru.d++;else{stat.tru.v++;unlock('truco')}stat.ts=Date.now();accSave()}else o.res+=`: +${g}`;beep(w?'tap':'win');save();arDraw()}
function trNext(){const o=AR;if(o.ph!=='play')return;
  if(o.t[0]!==null&&o.t[1]!==null)return later(()=>{const a=tSt(o.t[0],o.m),b=tSt(o.t[1],o.m),w=a>b?0:b>a?1:2;o.r.push(w);const r=o.r,n=r.length;let z=null;
    if(n===2){if(r[0]===2)z=r[1]===2?null:r[1];else if(r[1]===2||r[0]===r[1])z=r[0]}else if(n===3)z=r[2]!==2?r[2]:r[0]!==2?r[0]:-1;
    o.t=[null,null];if(z===-1){o.ph='end';o.res='Tudo empatado: ninguém pontua';o.mood='';return arDraw()}if(z!==null){voice(o.who,z?'win':'fold');return trEnd(z,o.val,z?WHO[o.who].n+' ganhou a mão':'Você ganhou a mão')}
    if(w!==2)o.first=w;o.turn=o.first;arDraw();trNext()},1100);
  if(o.turn===1)later(()=>{const s=trPow(o),up=UPV[o.val];if(up&&o.by!==1&&o.pt[0]<11&&o.pt[1]<11&&(s>.74&&Math.random()<.6||Math.random()<(o.who===8||o.who===2?.07:.03))){o.ask=up;o.ph='ask';o.say=TN[up]+'!';voice(o.who,'truco');return arDraw()}
    const h=o.h[1].sort((a,b)=>tSt(a,o.m)-tSt(b,o.m)),me=o.t[0],i=me===null?(o.r.length?h.length-1:Math.max(0,h.length-1-(Math.random()<.35?1:0))):Math.max(0,h.findIndex(c=>tSt(c,o.m)>tSt(me,o.m)));
    o.t[1]=h.splice(i,1)[0];o.turn=0;o.say='';beep('card');arDraw();trNext()},950)}
$('arc').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b||b.disabled||!AR)return;const x=b.dataset.x;if(x==='sair')return closeArc();marcaDia();ARK[AR.k].g(x)});
V.trucor=()=>top1('Truco','novo')+`<p>Um contra um, até 12 pontos. Cada mão tem três rodadas: ganha quem levar duas.</p><p>A carta virada define a manilha, que é a seguinte na ordem e a mais forte. Entre manilhas: paus, copas, espadas, ouros. Fora elas, a ordem é 3, 2, A, K, J, Q, 7, 6, 5, 4.</p><p>Pedir truco faz a mão valer 3, depois 6, 9 e 12. O outro aceita, aumenta ou corre. Rodada empatada: vale quem ganhou a primeira.</p><p class="note">Partidas: ${stat.tru.v} vencidas, ${stat.tru.d} perdidas.</p><button class="go" data-m="jogo" data-i="truco">Jogar</button>`;

// Nas telas de regras, o botão de jogar vira "continuar" quando há partida guardada
view=(f=>(n,i)=>{f(n,i);for(const b of $('view').querySelectorAll('[data-m=jogo]'))if(ARS[b.dataset.i]&&b.dataset.i!=='21'){const t=b.textContent.trim();b.classList.add('go');b.textContent=t==='Jogar'?'Continuar partida':t+': continuar';b.insertAdjacentHTML('afterend',`<button class="item" data-m="jogonovo" data-i="${b.dataset.i}"><b>Começar outra</b><span>A partida guardada será trocada</span></button>`)}})(view);
