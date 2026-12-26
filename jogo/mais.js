/* Rivais, professor, lições, quebra-cabeça, refazer a mão, gestos, vozes, liga e desafio entre amigos. */
// Sinais: o gesto que cada um costuma fazer quando blefa
const TELL={1:['oculos','Ajeita os óculos'],2:['sua','Começa a suar'],3:['olha','Desvia o olhar'],4:['ri','Dá um risinho'],5:['mexe','Balança a cabeça'],6:['oculos','Ajeita os óculos'],7:['ri','Dá um risinho'],8:['mexe','Balança a cabeça'],9:['olha','Desvia o olhar'],10:['sua','Começa a suar'],11:['pisca','Pisca sem parar'],12:['bico','Assobia baixinho'],13:['barba','Abaixa a cabeça e esconde o rosto']};
const riv=w=>stat.riv[w]??={v:0,d:0,t:0,j:0},isChar=p=>WHO[p.who]?.n===p.n;
function setTell(i,bluff){if(S.tell===i)S.tell=-1;if(isChar(S.p[i])&&Math.random()<(bluff?.65:.06))S.tell=i}
function rivEnd(){if(NET)return;const w=S.win,k=w.ids[0];S.p.forEach((p,i)=>{if(!i||p.out||!isChar(p))return;const r=riv(p.who);if(S.hand===1)r.j++;if(p.chips<=0&&k===0){r.v++;r.u='v'}if(i===k&&S.p[0].chips<=0&&!S.p[0].out){r.d++;r.u='d'}});
  if(S.weak>0&&S.weak===S.tell&&isChar(S.p[S.weak])){const p=S.p[S.weak];if(!p.folded){const r=riv(p.who);r.t++;if(r.t===2)toast('Sinal descoberto: '+p.n+'. Veja em Rivais');if(Object.values(stat.riv).filter(x=>x.t>1).length>2)unlock('leitor')}}}
function greet(){if(S.hand!==1||NET||RP||RF||HOME||S.cfg.mode==='tutorial'||S.phase==='end')return;const c=S.p.map((p,i)=>i).filter(i=>i&&isChar(S.p[i])),i=c.sort((a,b)=>{const f=k=>{const r=stat.riv[S.p[k].who];return r?r.v+r.d:0};return f(b)-f(a)})[0];if(!i)return;
  const r=riv(S.p[i].who),t=(r.am||0)>10?OI.bom:(r.am||0)<-29?OI.mau:r.u==='v'?['Você me tirou da última vez. Hoje não!','Quero revanche!']:r.u==='d'?['Voltou? Suas fichas já me conhecem.','Da última vez foi fácil.']:r.j>2?['De novo você? Que bom!','Hoje promete.']:['Prazer! Boa sorte.','Mesa nova, sorte nova.'];
  pop(i,pick(t),'talk happy',3400);balao(i);voice(S.p[i].who,'oi')}
// Vozes: sílabas sem palavras, com o tom de cada personagem
const VOZ={1:[235,1.1],2:[92,.85],3:[215,1.15],4:[118,.8],5:[195,1.1],6:[138,1],7:[262,1.15],8:[176,1.2],9:[182,.9],10:[84,.75],11:[225,1.05],12:[158,1.15],13:[98,.8]};
function voice(w,k){const v=VOZ[w];if(!v||!k||!opt.snd||!opt.voz||!ac)return;try{const n={bet:2,fold:2,win:4,oi:4,truco:3}[k]||2,up={bet:1.06,fold:.84,win:1.13,oi:1.04,truco:1.3}[k];let t=0;
  for(let i=0;i<n;i++){const d=(k==='fold'?.17:.1)/v[1]+Math.random()*.04,f=v[0]*up**i*(1+Math.random()*.06),T=ac.currentTime+t,o=ac.createOscillator(),g=ac.createGain(),A=ac.createBiquadFilter(),B=ac.createBiquadFilter(),F=pick([[700,1200],[400,2000],[350,900],[550,1700]]);
    o.type='sawtooth';o.frequency.setValueAtTime(f,T);o.frequency.linearRampToValueAtTime(f*(k==='fold'?.85:1.08),T+d);A.type=B.type='bandpass';A.frequency.value=F[0]*v[1];B.frequency.value=F[1]*v[1];A.Q.value=5;B.Q.value=8;
    g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(k==='truco'?.5:.26,T+.02);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(A).connect(g);o.connect(B).connect(g);g.connect(master);o.start(T);o.stop(T+d+.02);t+=d+.025}}catch(e){}}

/* Comemoração de mãos raras */
function celebrate(){const w=S.win;if(!w.show||w.cards.length!==5||S.rule==='dois'||S.rule==='inverso'||RF)return;const v=score0(w.cards),k=cat0(v);if(k<7)return;const royal=k===8&&w.cards.some(c=>c%13===12)&&w.cards.some(c=>c%13===11);
  const e=document.createElement('div');e.className='fest k'+(royal?9:k);e.innerHTML=`<div class="rays"></div><div class="bf">${[...w.cards].sort((a,b)=>a%13-b%13).map((c,i)=>`<i style="--r:${(i-2)*11}deg;--d:${i*110}ms">${card(c)}</i>`).join('')}</div><strong>${esc(w.desc)}</strong><span>${esc(nm(w.ids[0]))}</span>`;$('app').append(e);
  const off=()=>e.remove();e.onclick=off;setTimeout(off,3000);setTimeout(()=>confetti(royal?90:50),500);setTimeout(()=>beep('ach'),300)}

/* Professor */
const setAdv=t=>adv={k:S.id+'|'+S.hand+'|'+S.board.length+'|'+S.cur,t};
let advice=function(){const L=legal(0),e=heroOdds(),n=live().length-1,P=pot(),fair=1/(n+1),price=L.call/(P+L.call),eq=e-(L.call>S.bb*2?.05:0),pc=x=>Math.round(x*100)+'%',big=eq>Math.max(fair*1.5,Math.min(.5,fair*2));
  if(L.can&&big){const to=Math.max(L.min,Math.min(L.max,S.cur?Math.round(S.cur*2.7/5)*5:Math.round(P*.6/5)*5));return{a:'raise',to,t:S.cur?`<b>Aumente</b> para uns ${fmt(to)}. Sua chance é ${pc(e)}, bem acima da média.`:`<b>Aposte</b> uns ${fmt(to)}. Sua chance é ${pc(e)}, bem acima da média.`}}
  if(!L.call)return{a:'call',t:`<b>Passe.</b> Ver a próxima carta é de graça e sua chance é só ${pc(e)}.`};
  return eq>price?{a:'call',t:`<b>Pague.</b> Sua chance é ${pc(e)} e pagar custa ${pc(price)} do pote.`}:{a:'fold',t:`<b>Desista.</b> Sua chance é ${pc(e)}, mas pagar custa ${pc(price)} do pote.`}};
$('prof').onclick=()=>{if(S.turn!==0)return;beep('tap');setAdv(advice().t);raising=false;controls()};

/* Estilo de jogo */
function estAct(type,L){const E=stat.est;if(S.rule)return;if(!S.board.length){if(type==='raise')S.vp=S.pr=true;else if(type==='call'&&L.call)S.vp=true}else if(type==='raise')E.a++;else if(type==='call'&&L.call)E.c++}
function estEnd(){const E=stat.est,p=S.p[0];if(!p.cards.length)return;E.m++;if(S.vp)E.v++;if(S.pr)E.r++;if(S.win.show&&!p.folded){E.s++;if(S.win.ids.includes(0))E.w++}}
function estH(){const E=stat.est,N=25;if(E.m<N)return`<h3>Seu estilo</h3><p>Jogue mais ${N-E.m} ${N-E.m===1?'mão':'mãos'} para ver seu perfil.</p>`;
  const v=E.v/E.m,g=(E.a+E.r+1)/(E.a+E.r+E.c+(E.v-E.r)+2),solto=v>.42,agr=g>.45,x=Math.max(6,Math.min(94,50+(v-.42)*140)),y=Math.max(8,Math.min(92,50-(g-.45)*140));
  const n=solto?agr?['Furacão','Você joga muitas mãos e aposta forte. Dá trabalho, mas escolha melhor as cartas iniciais: comece desistindo das piores.']:['Curioso','Você paga para ver muitas mãos. Desista mais antes da mesa abrir e, quando tiver jogo, aposte em vez de só pagar.']:agr?['Predador','Você escolhe bem as mãos e aposta com força. É o estilo mais difícil de enfrentar. Varie de vez em quando para não ficar previsível.']:['Cauteloso','Você espera boas cartas, mas aposta pouco com elas. Aumente quando estiver na frente para ganhar potes maiores.'];
  return`<h3>Seu estilo: ${n[0]}</h3><div class="quad" role="img" aria-label="${n[0]}"><i style="left:${x}%;top:${y}%"></i><span>Agressivo</span><span>Passivo</span><span>Cauteloso</span><span>Solto</span></div><p>${n[1]}</p><p class="note">Você entra em ${pct(E.v,E.m)} das mãos, aumenta antes da mesa abrir em ${pct(E.r,E.m)} e ganha ${pct(E.w,E.s)} dos confrontos.</p>`}

/* Lições: telas curtas e três exercícios */
const LIC=[
 {k:'pos',n:'Posição',t:['Quem fala por último vê o que todos fizeram antes de decidir. É a maior vantagem da mesa.','A marca D mostra o dealer. Depois que a mesa abre, ele é o último a falar.','Regra simples: fale cedo, jogue poucas mãos. Fale tarde, jogue mais.'],
  q:[{q:'Quem fala por último depois que a mesa abre?',o:['O dealer','Quem está à esquerda dele','Quem pagou o maior blind'],r:0,w:'O dealer fecha todas as rodadas depois da abertura.'},{q:'Cinco na mesa e você é o primeiro a falar.',c:'Kh 9s',o:['Aumentar','Desistir'],r:1,w:'Com quatro pessoas para falar depois, K e 9 de naipes diferentes perde para muitas mãos.'},{q:'Agora você é o dealer e todos desistiram até você. Mesma mão.',c:'Kh 9s',o:['Aumentar','Desistir'],r:0,w:'Só restam os blinds, e você falará por último. Agora vale atacar.'}]},
 {k:'preco',n:'Preço do pote',t:['Pagar é comprar uma chance. Divida o que você paga pelo pote final, já com o seu pagamento.','Exemplo: o pote tem 100 e o rival aposta 50. Você paga 50 para levar 200. O preço é 25%.','Se a sua chance é maior que o preço, pague. Se é menor, desista.'],
  q:[{q:'O pote tem 100 e o rival aposta 100. Qual é o preço?',o:['25%','33%','50%'],r:1,w:'Você paga 100 para um pote final de 300.'},{q:'O preço é 33% e a sua chance é 20%.',o:['Pagar','Desistir'],r:1,w:'Você ganharia uma vez em cinco, mas precisaria de uma em três.'},{q:'O pote tem 300, o rival aposta 100 e a sua chance é 35%.',o:['Pagar','Desistir'],r:0,w:'O preço é 100 para 500, ou 20%. A sua chance é bem maior.'}]},
 {k:'outs',n:'Contar cartas',t:['Conte as cartas que completam a sua mão. Elas se chamam outs.','Cada out vale perto de 2% por carta que ainda vai sair.','Exemplo: 8 outs com uma carta por vir são cerca de 16%. Com duas por vir, 32%.'],
  q:[{q:'Quantas cartas completam o seu flush?',c:'Ah 7h',b:'Kh 4h 9s',o:['4','9','13'],r:1,w:'São 13 cartas de copas e você já vê 4 delas.'},{q:'Quantas cartas completam a sua sequência?',c:'9d 8s',b:'7h Tc 2s',o:['4','6','8'],r:2,w:'Quatro 6 e quatro J servem.'},{q:'Você tem 9 outs e faltam duas cartas. Qual é a chance, mais ou menos?',o:['18%','36%','54%'],r:1,w:'São 9 vezes 4: cerca de 36%.'}]},
 {k:'blefe',n:'Blefe',t:['Blefar é apostar para o outro desistir de uma mão melhor que a sua.','Funciona melhor contra uma pessoa só, e contra quem costuma desistir.','Uma aposta de meio pote precisa dar certo uma vez em cada três para empatar.'],
  q:[{q:'Em qual situação o blefe funciona melhor?',o:['Contra um rival','Contra três rivais'],r:0,w:'Com mais gente, é mais provável que alguém tenha jogo para pagar.'},{q:'Contra quem vale mais a pena blefar?',o:['Quem paga tudo','Quem desiste bastante'],r:1,w:'O blefe só ganha quando o outro larga as cartas.'},{q:'Você aposta o tamanho do pote. Quantas vezes o blefe precisa funcionar?',o:['Uma em cada quatro','Metade','Quase sempre'],r:1,w:'Você arrisca 100 para ganhar 100: empata acertando metade.'}]},
 {k:'tam',n:'Tamanho da aposta',t:['Para abrir, 2 a 3 vezes o maior blind é o bastante.','Se a mesa ajuda flush ou sequência, aposte mais alto com mão forte, para cobrar caro de quem espera.','Com menos de 10 blinds, simplifique: all-in ou desistir.'],
  q:[{q:'Blinds 10/20, você tem 1.500 fichas e abre a rodada. Quanto?',c:'As Ad',o:['20','50','1.500'],r:1,w:'Cinquenta tira as mãos fracas e ainda recebe pagamento.'},{q:'Você acertou uma trinca, e a mesa tem duas de copas. O pote é 200.',c:'Kc Ks',b:'Kh 9h 8s',o:['Passar','Apostar 20','Apostar 130'],r:2,w:'Quem espera flush ou sequência precisa pagar caro para continuar.'},{q:'Você tem 160 fichas, com blinds 10/20, e todos desistiram até você.',c:'Td Ts',o:['Pagar 20','All-in','Desistir'],r:1,w:'Com 8 blinds e um par alto, o all-in ganha os blinds ou dobra você.'}]}];
let LC=null;
V.licoes=()=>top1('Escola','home')+`<p>Cinco lições de dois minutos, com exercícios.</p>`+LIC.map((l,i)=>go1('licao" data-i="'+i,l.n,stat.lic[l.k]?'Completa':'3 explicações e 3 exercícios',stat.lic[l.k]?'done':'')).join('')+`<h3>Praticar</h3>${go1('erros','Meus erros',stat.erros.length?stat.erros.length+(stat.erros.length>1?' mãos para treinar':' mão para treinar'):'Mãos em que você errou')}${go1('treino','Pagar ou desistir','Exercícios sem fim')}${go1('tabela','Mãos iniciais','Quais cartas jogar em cada posição')}${go1('puzzle','Quebra-cabeça do dia',pzDone()?'Feito hoje':'Uma jogada certa')}`;
V.licao=()=>{const l=LIC[LC.i],n=l.t.length,tot=n+l.q.length,bar=`<div class="bar lb2"><i style="width:${LC.s/tot*100}%"></i></div>`,cs=(x,t)=>x?`<div class="lb">${t}</div><span class="cs bigc">${cc(x).map(c=>card(c)).join('')}</span>`:'';
  if(LC.s>=tot)return top1(l.n,'licoes')+bar+`<div class="end">${TROPHY}<h2>${LC.ok===3?'Lição completa!':'Quase lá'}</h2><p>Você acertou ${LC.ok} de 3.</p></div>${LC.ok===3?'':'<button class="go" data-m="licao" data-i="'+LC.i+'">Tentar de novo</button>'}${LC.i<4&&LC.ok===3?'<button class="go" data-m="licao" data-i="'+(LC.i+1)+'">Próxima lição</button>':''}${go1('licoes','Voltar à escola')}`;
  if(LC.s<n)return top1(l.n,'licoes')+bar+`<p class="les">${l.t[LC.s]}</p><button class="go" data-m="licnext">Entendi</button>`;
  const q=l.q[LC.s-n];return top1(l.n,'licoes')+bar+`${q.c?`<div class="spot">${cs(q.b,'Mesa')}${cs(q.c,'Suas cartas')}</div>`:''}<p class="les">${q.q}</p>${LC.a==null?`<div class="opts">${q.o.map((o,k)=>`<button data-m="licans" data-i="${k}">${o}</button>`).join('')}</div>`:`<p class="tip ${LC.a===q.r?'tok':'tno'}"><b class="${LC.a===q.r?'ok':'bad'}">${LC.a===q.r?'Certo!':'Não.'}</b> ${LC.a===q.r?'':`<span>A resposta é: ${q.o[q.r]}.</span> `}${q.w}</p><button class="go" data-m="licnext">Continuar</button>`}`};

/* Quebra-cabeça do dia: o rival mostrou as cartas, falta uma carta e o cálculo é exato */
function mkPuzzle(day){const o=S,f=seeded('puz'+day),R1=n=>Math.floor(f()*n),want=R1(3);S={cfg:{variant:'holdem'}};try{for(let k=0;k<4000;k++){const d=shuffle([...Array(52).keys()],f),c=d.slice(0,2),v=d.slice(2,4),b=d.slice(4,8),P0=(2+R1(9))*50,call=Math.round(P0*[.4,.6,.8,1][R1(4)]/10)*10,P=P0+call,R=(3+R1(8))*100;let w=0;
    for(let i=8;i<52;i++){const m=score([...c,...b,d[i]]),h=score([...v,...b,d[i]]);w+=m>h?1:m===h?.5:0}
    const e=w/44,pr=call/(P+call),ev=[0,e*(P+call)-call,e*(P+call+2*R)-call-R],best=ev.indexOf(Math.max(...ev)),s=[...ev].sort((x,y)=>y-x);if(best===want&&s[0]-s[1]>P*.08&&w>2&&w<41)return{day,c,v,b,P,call,R,e,pr,ev,best,w}}}finally{S=o}return null}
let PZ=null;const pzDone=()=>stat.pz.d===today();
V.puzzle=()=>{const d=today();if(PZ?.day!==d)PZ=mkPuzzle(d);const o=PZ,z=stat.pz,pc=x=>Math.round(x*100)+'%',A=['Desistir','Pagar','All-in'],done=pzDone(),ok=done&&+z.a===o.best;
  return top1('Quebra-cabeça','hoje')+`<p>O rival deixou as cartas à mostra e paga qualquer aposta. Falta uma carta. Qual jogada rende mais?</p><div class="spot"><div class="lb">Cartas do rival</div><span class="cs bigc">${o.v.map(c=>card(c)).join('')}</span><div class="lb">Mesa</div><span class="cs bigc">${o.b.map(c=>card(c)).join('')}</span><div class="lb">Suas cartas</div><span class="cs bigc">${o.c.map(c=>card(c)).join('')}</span></div><p class="q">Pote de <b>${fmt(o.P)}</b>. Pagar custa <b>${fmt(o.call)}</b>. Depois disso, cada um ainda tem <b>${fmt(o.R)}</b>.</p>
  ${done?`<p class="tip ${ok?'tok':'tno'}"><b class="${ok?'ok':'bad'}">${ok?'Certo!':'Não.'}</b> <span>A melhor jogada é ${A[o.best]}.</span> <span>Você ganha com ${fmt(o.w)} das 44 cartas: ${pc(o.e)}.</span> <span>O preço de pagar é ${pc(o.pr)}.</span></p>${A.map((a,i)=>`<div class="ln ${i===o.best?'me':''}"><span>${a}</span><b>${sg(Math.round(o.ev[i]))}</b></div>`).join('')}<p class="note">Fichas que cada jogada rende, em média. Sequência: ${z.run}, recorde: ${z.best}. Amanhã tem outro.</p>`:`<div class="opts tri">${A.map((a,i)=>`<button data-m="pzans" data-i="${i}">${a}</button>`).join('')}</div>`}`};
V.hoje=()=>{const d=stat.day[today()];return top1('Hoje')+calH()+go1('desafio',armed==='desafio'?'Abandonar o jogo atual e começar':'Desafio do dia',d?d.s!=null?`Feito hoje: ${fmt(d.s)} fichas. Volte amanhã.`:'Já iniciado hoje':'10 mãos, as mesmas cartas para todos')+go1('puzzle','Quebra-cabeça',pzDone()?'Feito hoje':'Uma situação, uma jogada certa')+'<h3>Missões da semana</h3>'+missions().map(([k,t,n])=>{const v=Math.min(n,stat.wk.p[k]||0);return`<div class="mis"><b>${t}</b><span>${stat.wk.d[k]?'Cumprida':v+' de '+n}</span><div class="bar"><i style="width:${v/n*100}%"></i></div></div>`}).join('')+go1('missoes','O que as estrelas liberam')};

/* Refazer uma mão a partir de uma decisão */
function redo(i,k){const h=stat.hist[i];if(!h?.dk||NET)return;if(RP)replayExit();if(RF)redoExit();clearTimeout(timer);const b={S,i,k,x:h.x,home:HOME,h};
  S={id:'f'+Date.now(),cfg:{mode:'refazer',variant:h.va,chips:1500,pace:8,lv:[h.sb,h.bb],stack:h.dk,lvl:opt.lvl},p:h.p.map((p,j)=>({...seat(p.w??j,p.s),n:j?p.n:'Você',av:p.av||''})),hand:h.h-1,dealer:(h.dl-1+h.p.length)%h.p.length,board:[],deck:[],phase:'idle',buys:1,errs:[],ch:[]};
  newHand();for(const l of h.l.slice(0,k)){if(l.b){if(S.phase==='deal')street();continue}if(l.t==='blind')continue;if(S.phase!=='bet'||S.turn!==l.i)break;act(l.t==='desistiu'?'fold':l.t==='apostou'||l.t==='aumentou'||l.t==='all-in'&&l.v>S.cur?'raise':'call',l.v)}
  if(S.turn!==0){S=b.S;return toast('Não deu para refazer esta mão')}
  RF=b;hideHome();resetView();setAdv('Mesma situação. Agora, decida diferente.');$('menu').close();next()}
function redoEnd(btn){const x=S.p[0].chips-S.p[0].c0;revFim(x);return`<p class="tip"><span>Na mão original: <b>${sg(RF.x)}</b>.</span> <span>Desta vez: <b class="${x>RF.x?'ok':x<RF.x?'bad':''}">${sg(x)}</b>.</span> Os rivais podem reagir diferente a cada tentativa.</p><div class="row">${btn('Fx','Sair','')}${btn('Fr','Tentar de novo')}</div>`}
function redoExit(){const r=RF;clearTimeout(timer);RF=null;resetView();S=r.S;theme();if(r.home)showHome();return r}
function redoBtn(a){const r=redoExit();if(a==='Fr'){redo(r.i,r.k);if(RF)RF.dir=r.dir;return}if(r.dir)return r.dir==='m'?view('revmao'):next();render();view('mao',r.i)}

/* Curingas: quem ganha a mão escolhe a próxima regra */
const ruleOpts=()=>S.opts?.h===S.hand?S.opts.k:(S.opts={h:S.hand,k:shuffle(Object.keys(RULE).filter(k=>k!==S.rule)).slice(0,3)}).k;

/* Gestos na mesa: arrastar as cartas para cima desiste; dois toques passam */
{let y0=null,x0,last=0;const hc=$('hc'),can=()=>opt.gest&&S?.turn===0&&!S.spec&&S.phase==='bet'&&S.cfg.mode!=='tutorial'&&!RP&&!HOME;
hc.addEventListener('pointerdown',e=>{if(can()){y0=e.clientY;x0=e.clientX;try{hc.setPointerCapture(e.pointerId)}catch(x){}}});
hc.addEventListener('pointermove',e=>{if(y0===null)return;const d=Math.min(0,e.clientY-y0);hc.style.transform=`translateY(${d}px) rotate(${(e.clientX-x0)/18}deg)`;hc.style.opacity=d<-80?.45:1});
const end=e=>{if(y0===null)return;const d=e.clientY-y0;y0=null;hc.style.transform=hc.style.opacity='';if(e.type==='pointerup'&&d<-80&&can()){raising=false;heroAct('fold')}};hc.addEventListener('pointerup',end);hc.addEventListener('pointercancel',end);
$('table').addEventListener('pointerup',e=>{if(!can()||e.target.closest('button,.seat,#h1'))return;const t=Date.now();if(t-last<320){last=0;if(legal(0).call)toast('Para pagar, use o botão');else{raising=false;heroAct('call')}}else last=t})}

/* Liga entre amigos: pontos da semana e do mês, no mesmo lugar do ranking */
const month=()=>today().slice(0,7);
function pts(n){if(!n)return;const L=stat.lg;for(const k of[week().k,'m'+month()])L[k]=(L[k]||0)+n;const ks=Object.keys(L).sort();for(const g of[ks.filter(k=>k[0]!=='m').slice(0,-5),ks.filter(k=>k[0]==='m').slice(0,-3)])g.forEach(k=>delete L[k]);S.pts=(S.pts||0)+n}
const okLg=o=>{const r={};if(o&&typeof o==='object')for(const k of Object.keys(o).slice(0,12))if(/^m?\d{4}-\d\d(-\d\d)?$/.test(k))r[k]=int(o[k],0,1e5);return r};

/* Desafio entre amigos: o código leva as cartas e o resultado */
const chk1=t=>'ABCDEFGHJKMNPQRSTUVXZ'[[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7)%21],mkCode=(seed,n)=>{const t=seed+n.toString(36).toUpperCase();return t+chk1(t)};
const rdCode=t=>{t=String(t).toUpperCase().replace(/[^A-Z0-9]/g,'');const m=/^([A-Z]{4})([0-9A-Z]{1,5})$/.exec(t.slice(0,-1));return m&&chk1(t.slice(0,-1))===t.at(-1)?{seed:m[1],s:parseInt(m[2],36)}:null};
const friendGame=(seed,rv)=>start({mode:'amigo',seed:'am'+seed,sd:seed,rv,chips:1000,lvl:1,who:shuffle([1,2,3,4,5,6,7,8],seeded('mesa'+seed)).slice(0,4)});
const shareH=()=>{const c=mkCode(S.cfg.sd,S.p[0].chips);return`<div class="code sm"><span>Mande este código</span><b>${c}</b></div><button class="go" data-m="copia" data-i="${c}">Copiar convite</button>`};
V.desafiar=()=>top1('Desafiar um amigo','amigos')+`<p>Vocês jogam as mesmas 10 mãos, cada um na sua hora. No fim, compare as fichas.</p>${go1('desnovo',armed==='desnovo'?'Abandonar o jogo atual e começar':'Criar um desafio','Jogue primeiro e mande o código','red')}<h3>Recebi um código</h3><div class="join"><input id="dcode" maxlength="12" autocomplete="off" autocapitalize="characters" placeholder="ABCD1AB" aria-label="Código do desafio"><button data-m="descod">${armed==='descod'?'Confirmar':'Jogar'}</button></div><p class="err" role="alert">${esc(netMsg)}</p>`;

/* Rivais e história */
V.historia=i=>{const s=STAGES[i];return`<div class="stage hd" style="--a:${FELT[s.felt][0]};--b:${FELT[s.felt][1]}"><svg viewBox="0 0 100 100">${s.em}</svg><h2>${s.n}</h2></div>${s.h.map(([w,t])=>dlg(w,t)).join('')}<button class="go" data-m="fasego" data-i="${i}">${armed==='fasego'+i?'Abandonar o jogo atual e começar':'Sentar à mesa'}</button>${go1('carreira','Voltar')}`};
const dlg=(w,t)=>`<div class="dg"><span class="fs big">${FACES[w]}</span><p><b>${WHO[w].n}</b>${t}</p></div>`;

/* Ações dos botões destas telas */
const ACT={
 licao(i){LC={i:+i,s:0,ok:0,a:null};view('licao')},
 licnext(){const l=LIC[LC.i];LC.s++;LC.a=null;if(LC.s===l.t.length+l.q.length&&LC.ok===3){stat.lic[l.k]=1;stat.ts=Date.now();beep('ach');if(LIC.every(x=>stat.lic[x.k]))unlock('escola');save();accSave()}view('licao')},
 licans(i){const l=LIC[LC.i];LC.a=+i;if(LC.a===l.q[LC.s-l.t.length].r){LC.ok++;beep('turn')}view('licao')},
 pzans(i){if(pzDone())return;const z=stat.pz,y=new Date();y.setDate(y.getDate()-1);const yd=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0'),ok=+i===PZ.best;z.run=ok?(z.d===yd?z.run:0)+1:0;z.best=Math.max(z.best,z.run);z.d=today();z.a=i;stat.ts=Date.now();if(ok){pts(2);beep('ach');if(z.run>=5)unlock('quebra')}save();accSave();view('puzzle')},
 refazer(i){const[a,b]=i.split(',');redo(+a,+b)},
 sobrev(i,arm){arm('sobrev',()=>start({mode:'sobrev',n:2,chips:1500,lvl:0,variant:cfgN().variant}))},
 dupla(i,arm){arm('dupla',()=>start({mode:'dupla',team:true,n:3,chips:1500,pace:6,variant:cfgN().variant}))},
 curinga(i,arm){arm('curinga',()=>start({mode:'curinga',n:4,chips:1500,pace:8}))},
 desnovo(i,arm){arm('desnovo',()=>friendGame([...Array(4)].map(()=>'ABCDEFGHJKMNPQRSTUVXZ'[rnd(21)]).join('')))},
 descod(i,arm){const c=$('dcode').value,r=rdCode(c);if(!r){netMsg='Este código não vale. Confira as letras.';view('desafiar');$('dcode').value=c;return}arm('descod',()=>friendGame(r.seed,r.s));if($('dcode'))$('dcode').value=c},
 async copia(c){const t={pt:`Joguei Mesa de poker e fiz ${fmt(S.p[0].chips)} fichas em 10 mãos. Jogue as mesmas cartas: abra Com amigos, Desafiar um amigo, e use o código ${c}`,en:`I played Poker table and got ${fmt(S.p[0].chips)} chips in 10 hands. Play the same cards: open Friends, Challenge a friend, and use the code ${c}`,es:`Jugué Mesa de póker e hice ${fmt(S.p[0].chips)} fichas en 10 manos. Juega las mismas cartas: abre Con amigos, Desafiar a un amigo, y usa el código ${c}`}[opt.lang];try{await navigator.clipboard.writeText(t);toast('Convite copiado')}catch(e){toast('Não deu para copiar. Anote o código')}},
 fase(i){if(+i===0&&!stat.cap[0]&&!stat.car)return capAbre(0);view('historia',i)},
 fasego(i,arm){arm('fasego'+i,()=>{const s=STAGES[i];start({mode:'carreira',stage:+i,who:s.who,chips:s.chips,lvl:s.lvl})})},
 revanche(i,arm){start({mode:'duelo',who:[+i],chips:2000,pace:8,lvl:2})},
 jogo(i){$('menu').close();openArc(i)},jogonovo(i){$('menu').close();openArc(i,1)},
 lang(i){setLang(i);save();view('ajustes')}
};
