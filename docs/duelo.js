/* Mesa a dois: base do Poker chinês e da Aventura de cartas. */
let AR=null,arT,arK='';const ARK={};
const arOn=()=>!!AR,arc=()=>$('arc'),later=(f,ms)=>{clearTimeout(arT);const a=AR;arT=setTimeout(()=>AR===a&&f(),ms*velo('vr'))};
/* Partidas em andamento ficam guardadas: fechar o jogo no meio não perde nada */
let ARS={};try{ARS=JSON.parse(localStorage.getItem('poker-ar'))||{}}catch(e){}
const arGrava=()=>{try{localStorage.setItem('poker-ar',JSON.stringify(ARS))}catch(e){}};
function arGuarda(){const o=AR;if(!o||!arK||o.ph==='wait')return;if(o.acab||o.fim)delete ARS[arK];else ARS[arK]=o;arGrava()}
function openArc(k,novo){if(!ARK[k])return;clearTimeout(timer);if(RF)redoExit();if(!HOME)showHome();const v=ARS[k];if(novo||!v)delete ARS[k];arK=k;
  if(v&&!novo)try{showArc(k,structuredClone(v));ARK[k].s?.();return void toast('Partida retomada')}catch(e){clearTimeout(arT);delete ARS[k];arK=k}
  showArc(k,ARK[k].n());ARK[k].s?.()}
function showArc(k,o){AR=o;$('home').hidden=true;arc().hidden=false;arc()._h='';arc().className=ARK[k].c;arc().scrollTop=0;arDraw()}
function closeArc(){shutArc();showHome()}
function shutArc(){clearTimeout(arT);AR=null;arK='';arc().hidden=true;arc()._h=''}
const arTop=(t,s)=>`<div class="atop"><button data-x="sair" aria-label="Voltar">‹</button><h2>${t}</h2><b>${s}</b></div>`;
function fimJogo(o,v){stat.ts=Date.now()}
function arDraw(){if(!AR)return;arGuarda();set(arc(),`<div class="ain">${ARK[AR.k].v()}</div>`)}
$('arc').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b||b.disabled||!AR)return;const x=b.dataset.x;if(x==='sair')return closeArc();marcaDia();ARK[AR.k].g(x)});
/* Peças em comum */
const cR=c=>c%13,cS=c=>(c%52)/13|0,inI=(o,i)=>i?WHO[o.who[i]].n:'Você';
const say2=(o,i,t)=>{o.sy={i,t,n:(o.sy?.n||0)+1};if(o.who[i])voice(o.who[i],'bet')};
const mFace=(o,i,x)=>`<div class="aface mf ${o.mo?.[i]||''} ${o.turn===i&&o.ph!=='end'?'turn':''}">${FACES[o.who[i]]}<b>${esc(inI(o,i))}</b><span>${x}</span>${o.sy?.i===i&&o.sy.t?`<span class="asay">${esc(o.sy.t)}</span>`:''}</div>`;
function cgFim(o,v,key){if(o.conta)return;o.conta=1;const t=stat[key];v?t.v++:t.d++;if(v)confetti(50);fimJogo(o,v);save();accSave()}
const cgProx=o=>`<button class="go2" data-x="prox">${o.acab?'Nova partida':'Próxima mão'}</button>`;
const pnt=n=>`${n} ${n===1?"ponto":"pontos"}`;
const naipe=(s,t=22)=>`<svg class="np k${s}" width="${t}" height="${t}" viewBox="0 0 24 24" role="img" aria-label="${SN[s]}"><use href="#s${s}"/></svg>`;
