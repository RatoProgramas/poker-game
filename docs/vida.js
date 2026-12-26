/* Vida dos personagens, espiar as cartas, arrastar fichas e narração. */
const mood=(i,k,ms=900)=>{const f=i>0&&$('p'+i)?.querySelector('.face');if(!f||RM)return;for(const x of['susto','firme','fala','esq','dir','baixo','torto','suspira'])f.classList.remove(x);void f.offsetWidth;f.classList.add(k);clearTimeout(f._m);f._m=setTimeout(()=>f.classList.remove(k),ms)};
function react(i,t){if(t==='desistiu')return mood(i,'suspira',1500);if(t!=='apostou'&&t!=='aumentou'&&t!=='all-in')return;
  mood(i,'firme',900);const p=S.p[i],big=t==='all-in'||p&&p.bet>Math.max(S.bb*4,(pot()-p.bet)*.7);if(big)S.p.forEach((q,j)=>{if(j&&j!==i&&!q.folded&&!q.out)setTimeout(()=>mood(j,'susto',950),120+rnd(260))});else S.p.forEach((q,j)=>{if(j&&j!==i&&!q.out&&Math.random()<.6)mood(j,i&&j>i?'esq':'dir',900)})}
// De tempos em tempos alguém se mexe
setInterval(()=>{if(HOME||RM||document.hidden||!S?.p||S.phase==='end'||menuOpen())return;const a=S.p.map((p,i)=>i).filter(i=>i&&!S.p[i].folded&&!S.p[i].out&&i!==S.turn&&i!==S.tell),i=a.length?pick(a):0;if(i)mood(i,pick(['esq','dir','baixo','baixo','torto','suspira']),1300+rnd(900))},2600);

/* Espiar: as cartas ficam viradas; segurar levanta a ponta */
{const hc=$('hc'),on=v=>{if(opt.espia)hc.dataset.ver=v;if(S&&!HOME&&opt.espia)render()};
hc.addEventListener('pointerdown',()=>on('1'));for(const k of['pointerup','pointercancel','lostpointercapture'])hc.addEventListener(k,()=>{if(hc.dataset.ver==='1')on('0')});hc.addEventListener('contextmenu',e=>e.preventDefault())}
const hid=()=>opt.espia&&!RP&&S.phase!=='end'&&!S.reveal&&S.cfg.mode!=='tutorial';

/* Apostar arrastando as fichas até o pote: quanto mais perto do pote, maior a aposta */
{let D=null;const h=$('h1'),can=()=>opt.arr&&S?.turn===0&&S.phase==='bet'&&S.cfg.mode!=='tutorial'&&!RP&&!HOME&&!raising&&legal(0).can;
const val=k=>{const L=legal(0),q=[0,0,.5,1][k];return Math.max(L.min,Math.min(L.max,k===4?L.max:k===1?L.min:Math.round((S.cur+q*(pot()+L.call))/5)*5))};
const mv=e=>{const A=$('app').getBoundingClientRect(),P=$('pot').getBoundingClientRect(),r=(D.y-e.clientY)/Math.max(60,D.y-P.top-P.height/2),k=r<.2?0:r<.42?1:r<.63?2:r<.86?3:4,L=legal(0);
  D.e.style.transform=`translate(${e.clientX-A.left-16}px,${e.clientY-A.top-34}px)`;if(k===D.k)return;D.k=k;const v=k?val(k):0,all=v===L.all;
  D.e.className='drg z'+k;D.e.innerHTML=stack(v||S.bb,5,2)+`<b>${k?all?'All-in':['','Mínimo','½ pote','Pote','Máximo'][k]:'Leve até o pote'}</b>${k?`<span>${fmt(v)}</span>`:''}`;$('pot').classList.toggle('alvo',k>0);if(k)beep('chip')};
h.addEventListener('pointerdown',e=>{if(!can())return;D={y:e.clientY,x:e.clientX,k:-1,e:null};try{h.setPointerCapture(e.pointerId)}catch(x){}});
h.addEventListener('pointermove',e=>{if(!D)return;if(!D.e){if(Math.hypot(e.clientY-D.y,e.clientX-D.x)<8)return;D.e=document.createElement('div');$('fx').append(D.e)}mv(e)});
const end=e=>{if(!D)return;const k=D.k,g=D.e;D=null;g?.remove();$('pot').classList.remove('alvo');if(!g||e.type!=='pointerup'||k<1||!can())return;const v=val(k),L=legal(0);opt.dica=9;
  if(v===L.all||k===4){raising=true;raiseTo=v;toast('Confirme a aposta');return controls()}heroAct('raise',v)};h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end)}

/* Narração em voz alta, com a voz do próprio aparelho */
const NT={pt:{l:'pt-BR',desistiu:'@ desistiu',passou:'@ passou',pagou:'@ pagou #',apostou:'@ apostou #',aumentou:'@ aumentou para #','all-in':'@ foi all-in, #',vc:'Você',s:['espadas','copas','ouros','paus'],r:['valete','dama','rei','ás'],de:' de ',mao:'Suas cartas: ',vez:'Sua vez. ',pg:'Pagar #.',ps:'Dá para passar.',win:'@ ganhou #',com:' com ',f:['Flop: ','Turn: ','River: '],carta:'Nova carta: '},
 en:{l:'en-US',desistiu:'@ folds',passou:'@ checks',pagou:'@ calls #',apostou:'@ bets #',aumentou:'@ raises to #','all-in':'@ is all-in, #',vc:'You',s:['spades','hearts','diamonds','clubs'],r:['jack','queen','king','ace'],de:' of ',mao:'Your cards: ',vez:'Your turn. ',pg:'Call #.',ps:'You can check.',win:'@ won #',com:' with ',f:['Flop: ','Turn: ','River: '],carta:'New card: '},
 es:{l:'es-ES',desistiu:'@ se retiró',passou:'@ pasó',pagou:'@ pagó #',apostou:'@ apostó #',aumentou:'@ subió a #','all-in':'@ va con todo, #',vc:'Tú',s:['picas','corazones','diamantes','tréboles'],r:['jota','reina','rey','as'],de:' de ',mao:'Tus cartas: ',vez:'Tu turno. ',pg:'Pagar #.',ps:'Puedes pasar.',win:'@ ganó #',com:' con ',f:['Flop: ','Turn: ','River: '],carta:'Nueva carta: '}};
const nt=()=>NT[opt.lang]||NT.pt,ncard=c=>{const n=nt(),r=c%13;return(r>8?n.r[r-9]:r+2)+n.de+n.s[c%52/13|0]};
function narr(t){if(!t)return;if(opt.ler)lerDiz(t);if(!opt.fala||!t||!window.speechSynthesis)return;try{const y=speechSynthesis,u=new SpeechSynthesisUtterance(t),l=nt().l;u.lang=l;const v=y.getVoices().find(v=>v.lang.replace('_','-').startsWith(l))||y.getVoices().find(v=>v.lang.startsWith(l.slice(0,2)));if(v)u.voice=v;u.rate=1.12;narr.n=y.pending||y.speaking?(narr.n||0)+1:0;if(narr.n>3){y.cancel();narr.n=0}y.speak(u);narr.t=t}catch(e){}}
const narrAct=(i,t)=>{const n=nt();if(n[t])narr(n[t].replace('@',i?S.p[i].n:n.vc).replace('#',S.p[i].bet))};
const narrTurn=()=>{if(!opt.fala&&!opt.ler)return;const n=nt(),c=legal(0).call,k=S.id+'|'+S.hand;narr((narr.k!==k?(narr.k=k,n.mao+S.p[0].cards.map(ncard).join(', ')+'. '):'')+n.vez+(c?n.pg.replace('#',c):n.ps))};
const narrWin=()=>{const w=S.win,n=nt();narr(n.win.replace('@',w.ids[0]?S.p[w.ids[0]].n:n.vc).replace('#',w.amt[0]??'')+(w.show?n.com+(opt.lang==='pt'?w.desc:tr(w.desc)):''))};
