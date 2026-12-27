/* Mesa: desenho, animações, controles e ritmo do jogo. */
const $=i=>document.getElementById(i),set=(e,h)=>{if(e._h!==h){e._h=h;e.innerHTML=h}};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),pick=a=>a[rnd(a.length)];
const SN=['espadas','copas','ouros','paus'];
// Naipes desenhados do ás ao 10, nas posições do baralho tradicional
const PX=[47,65,83],PY={2:[[1,0],[1,3]],3:[[1,0],[1,1.5],[1,3]],4:[[0,0],[2,0],[0,3],[2,3]],5:[[0,0],[2,0],[1,1.5],[0,3],[2,3]],6:[[0,0],[2,0],[0,1.5],[2,1.5],[0,3],[2,3]],7:[[0,0],[2,0],[0,1.5],[2,1.5],[0,3],[2,3],[1,.75]],8:[[0,0],[2,0],[0,1.5],[2,1.5],[0,3],[2,3],[1,.75],[1,2.25]],9:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2],[0,3],[2,3],[1,1.5]],10:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2],[0,3],[2,3],[1,.5],[1,2.5]]};
const PIPS=[2,3,4,5,6,7,8,9,10].map(n=>[0,1,2,3].map(s=>{const z=n>8?19:21,g=(x,y,f)=>`<use href="#n${s}" x="${-z/2}" y="${-z/2}" width="${z}" height="${z}" transform="translate(${x} ${y})${f?' rotate(180)':''}"/>`;return`<svg class="pp" viewBox="0 0 100 142">${PY[n].map(([a,b])=>g(PX[a],19+b*34.7,b>1.5)).join('')}</svg>`}));
const card=(c,cls='',st='')=>{c%=52;const s=c/13|0,r=c%13,f=r>8&&r<12;return`<div class="c k${s} ${f?'cf':r<8?'cp':r<9?'cp r10':'ca'} ${cls}" style="${st}" role="img" aria-label="${rk(r)} de ${SN[s]}">${r>8?fig(r,s):PIPS[r][s]}<b>${rk(r)}</b><svg class="su"><use href="#s${s}"/>${f?'<use href="#cr" fill="#ffd257"/>':''}</svg></div>`};
// Valetes, damas, reis e ases: desenhados em baralho.js
const fig=(v,s)=>`<i class="fg f${v}${s}${figBri(v,s)}"></i>`;
let raiseTo=0,raising=false,timer,shown=[],dealt=0,was=null,odds={k:''},pre=null,tip='',adv={};
let RP=null,RF=null,HOME=false;const base=()=>RF?RF.S:RP?RP.S:S;const nm=i=>i?S.p[i].n:'Você',menuOpen=()=>$('menu').open;
const RM0=matchMedia('(prefers-reduced-motion:reduce)').matches;let RM=RM0;
// Ritmo escolhido nos Ajustes: devagar, normal, rápido, voando
const velo=k=>S?.cfg.mode==='relamp'&&!AR?.35:[1.7,1,.5,.22][opt[k]]??1;
// Número que conta até o valor novo
function num(el,v,wait=0){if(el._v===v)return;const a=el._v;el._v=v;const id=el._t=(el._t||0)+1;
  if(a===undefined||RM){el.textContent=fmt(v);return}
  const t0=performance.now()+wait;const f=t=>{if(el._t!==id)return;const k=Math.max(0,Math.min(1,(t-t0)/450));el.textContent=fmt(Math.round(a+(v-a)*(1-(1-k)**3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
// Voo de um elemento até outro
function fly(from,to,html,o={}){if(RM||!from||!to||document.hidden)return;const A=$('app').getBoundingClientRect(),a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
  const e=document.createElement('div');e.innerHTML=html;$('fx').append(e);const w=e.offsetWidth/2,h=e.offsetHeight/2;
  const p=q=>[q.left+q.width/2-A.left-w,q.top+q.height/2-A.top-h],[x,y]=p(a),[X,Y]=p(b),lift=o.lift??30;
  const an=e.animate([{transform:`translate(${x}px,${y}px) scale(${o.s0||.8})`,opacity:o.o0??1},{transform:`translate(${(x+X)/2}px,${(y+Y)/2-lift}px) scale(1.1) rotate(${(o.rot||0)/2}deg)`,opacity:1},{transform:`translate(${X}px,${Y}px) scale(${o.s1||.9}) rotate(${o.rot||0}deg)`,opacity:o.o1??1}],{duration:(o.d||420)*Math.min(1.4,velo('vc')),delay:(o.w||0)*Math.min(1.4,velo('vc')),easing:'cubic-bezier(.35,.1,.3,1)',fill:'backwards'});
  an.onfinish=an.oncancel=()=>e.remove()}
function confetti(n){if(RM||document.hidden)return;const W=$('app').clientWidth,H=$('app').clientHeight,col=['#ffc83d','#fff3e2','#ff6b6b','#2fa3b0'];
  for(let i=0;i<n;i++){const e=document.createElement('div');e.innerHTML=`<svg width="18" height="18" style="fill:${col[i%4]}"><use href="#s${rnd(4)}"/></svg>`;$('fx').append(e);
    const x=W/2,y=H*.45,a=Math.random()*6.3,d=70+Math.random()*W*.5,X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d*.7-90;
    e.animate([{transform:`translate(${x}px,${y}px) scale(.2)`,opacity:1},{transform:`translate(${X}px,${Y}px) rotate(${rnd(360)}deg)`,opacity:1,offset:.4,easing:'ease-in'},{transform:`translate(${X+rnd(60)-30}px,${Y+H*.45}px) rotate(${rnd(900)}deg)`,opacity:0}],{duration:1500+rnd(900),delay:rnd(160),easing:'ease-out',fill:'backwards'}).onfinish=()=>e.remove()}}
function pop(i,t,cls,ms){if(!i||!$('p'+i))return;const e=document.createElement('div');e.className=cls;e.textContent=t;const f=$('p'+i).querySelector('.face');f.querySelector('.'+cls.split(' ')[0])?.remove();f.append(e);setTimeout(()=>e.remove(),ms)}
const bubble=(i,t)=>{react(i,t);narrAct(i,t);pop(i,t[0].toUpperCase()+t.slice(1),'bub '+(t==='all-in'?'all':t==='aumentou'||t==='apostou'?'up':t==='desistiu'?'no':''),1300)};
// a fala fica no topo, sobre o título: não tapa rostos, pote nem cartas
function balao(i){const t=$('p'+i)?.querySelector('.talk'),pe=innerWidth<innerHeight,h=!pe?document.querySelector('#app header'):S.phase==='end'?$('app'):$('mid');if(!t||!h)return;t.insertAdjacentHTML('afterbegin',faceOf(S.p[i]));document.querySelectorAll('#mid .talk,#app header .talk,#app>.talk').forEach(x=>x.remove());h.append(t);if(h===$('app')&&!falaLugar(t))t.remove()}
const talk=(i,k)=>{mood(i,'fala',1500);const o=SAY[S.p[i].who]?.[k];pop(i,pick(o&&Math.random()<.6?o:SAY[k]),'talk '+(k==='lose'?'sad':'happy'),3200);balao(i)};
function toast(t){const e=$('toast');e.textContent=t;e.className='';void e.offsetWidth;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',3200)}
function build(){const n=S.p.length-1;$('seats').style.setProperty('--n',n);$('seats').className='n'+n;
  $('seats').innerHTML=S.p.slice(1).map((p,k)=>`<div class="seat" id="p${k+1}"><div class="face"><div class="ring"></div>${n===1?corpo(faceOf(p)):faceOf(p)}<div class="mini"></div><span class="dl"></span><span class="od"></span></div><div class="plate"><b>${esc(p.n)}</b><span></span></div><div class="say"></div><div class="ck"></div></div>`).join('')}
const seatEl=i=>i?$('p'+i).querySelector('.face'):$('h1'),betEl=i=>i?$('p'+i).querySelector('.say'):$('hb'),BK='<div class="c back" style="--w:26px"></div>';
// Compara com o quadro anterior e dispara os movimentos
function motion(){
  const n={hand:S.hand,bets:S.p.map(p=>p.bet),fold:S.p.map(p=>p.folded),end:S.phase==='end',board:S.board.length,tr:S.phase==='troca'},o=was,N=S.p.length;was=n;if(!o||o.bets.length!==N)return;
  if(o.hand!==n.hand){let k=0;for(let q=0;q<2;q++)for(let j=1;j<=N;j++){const i=(S.dealer+j)%N;if(!S.p[i].out)fly($('board'),i?seatEl(i):$('hc'),BK,{w:k++*60,d:300,rot:200,lift:10,o1:.6})}
    S.p.forEach((p,i)=>{if(p.bet)fly(seatEl(i),betEl(i),stack(p.bet,3))});return}
  const moved=n.board!==o.board||n.end&&!o.end||n.tr&&!o.tr;
  S.p.forEach((p,i)=>{
    if(moved){if(o.bets[i])fly(betEl(i),$('potS'),stack(o.bets[i],3),{d:380})}
    else if(p.bet>o.bets[i])fly(seatEl(i),betEl(i),stack(p.bet-o.bets[i],4),{d:320});
    if(i&&p.folded&&!o.fold[i])fly(seatEl(i),$('board'),BK,{rot:240,o1:0,d:480})});
  if(n.end&&!o.end){for(const i of S.win.ids)for(let k=0;k<4;k++)fly($('potS'),seatEl(i),stack(S.lastPot/4,4),{w:450+k*80,d:520,lift:50,o1:.3});
    if(S.win.ids.includes(0))setTimeout(()=>confetti(S.reveal?34:14),500)}
}
function heroOdds(){const p=S.p[0],o=Math.max(1,live().length-1),k=S.id+'|'+p.cards+'|'+S.board+'|'+o+'|'+(S.st||'');if(odds.k!==k)odds={k,v:eqOf(0,o,700)};return odds.v}
function winText(){const w=S.win,a=w.ids.map(nm),who=a.length>1?a.slice(0,-1).join(', ')+' e '+a.at(-1):a[0];
  return`<strong>${esc(who)} ${a.length>1?'dividem o pote':w.show?'ganhou':'levou o pote'}</strong><em>${w.show?esc(w.desc):'Todos desistiram'}${S.bonus?` · recompensa +${fmt(S.bonus)}`:''}</em>${w.lo?`<em class="lo"><span>Mão baixa:</span> <span>${esc(w.lo.ids.map(nm).join(' e '))}</span> (${esc(w.lo.d)})</em>`:''}`}
function headText(){const c=S.cfg,l=`Blinds <b>${S.sb}/${S.bb}</b><br>`;
  if(daily())return`${MODE[c.mode]}<br><b>Mão ${S.hand} de 10</b>`;if(c.mode==='refazer')return'Refazendo<br><b>Mão '+S.hand+'</b>';
  if(c.mode==='curinga'&&S.rule)return`Blinds ${S.sb}/${S.bb}<br><b>${RULE[S.rule][0]}</b>`;if(c.mode==='sobrev')return l+(S.nv?`Eliminados: ${S.nv}`:'Sobrevivência');if(c.team&&S.p[2])return l+'Dupla: '+esc(S.p[2].n);
  if(c.mode==='relamp')return l+`<b id="rlg">${relT()}</b>`;if(S.mort)return'Duelo<br><b>Morte súbita</b>';if(c.mode==='duelo'&&opt.ms&&S.hand<=MORT)return l+`Mão ${S.hand} de ${MORT}`;if(c.mode==='livre')return l+'Mesa livre';if(c.mode==='treinom')return l+'Mesa de treino';if(c.mode==='mesa'&&(!c.pace||S.rule))return l+(S.rule?RULE[S.rule][0]:esc(c.nome||'Sua mesa'));if(c.mode==='cash')return l+CASH[c.nv].n;if(c.mode==='evento')return l+EVT[c.ev].n;if(c.mode==='tutorial')return'Primeira mão<br><b>Aprendendo</b>';
  if(c.mode==='replay')return'Replay<br><b>Mão '+S.hand+'</b>';
  if(S.field){const n=S.field.length+S.p.filter(p=>p.chips>0||p.total>0).length;return l+(S.field.length?`Restam ${n} de ${S.total}`:'Mesa final')}
  const left=c.pace-(S.hand-1)%c.pace;return l+(S.hand>c.pace*(LV.length-1)?'No máximo':left===1?'Sobem na próxima':`Sobem em ${left} mãos`)}
function render(){
  const end=S.phase==='end',me=S.p[0],W=end?S.win:null,hits=W&&W.cards.length?W.cards:null,stu=isStud(),N=S.p.length,om=!stu&&holes()>2,hq=holes();
  const key=S.p.map(p=>p.who+p.n+(p.av||'')).join();if($('seats')._k!==key){$('seats')._k=key;build()}
  set($('info'),headText());hudTopo();document.body.dataset.ms=stu||N<4?'reta':'arco';
  const wait=end?950:0,HD=me.out?'':me.cards;
  set($('hA'),AV(opt.av)||FACES[0]);set($('hL'),'Suas fichas');
  const DR=drama(),odv=S.reveal&&!end&&!RP&&!stu?chances():null;$('table').classList.toggle('drama',DR);
  for(let i=1;i<N;i++){const p=S.p[i],e=$('p'+i),op=(S.reveal||p.vis)&&!p.folded&&!p.out&&p.cards.length>0,q=x=>e.querySelector(x),win=W&&W.ids.includes(i);
    e.className=`seat ${!p.out&&!p.folded&&p.chips&&p.chips<S.bb*10?'curto ':''}${S.turn===i?'turn':''} ${p.out||p.folded?'off':''} ${op?'open':''} ${om?'four':''} ${ally(i)?'ally':''} ${S.tell===i&&!end?'tl-'+TELL[p.who]?.[0]:''} ${win?'won happy':W&&W.show&&op?'sad':''}`;
    const dl=((i-S.dealer+N)%N||N)*60+200,m=q('.mini');
    set(m,p.out||p.folded||stu?'':op?p.cards.map((c,k)=>card(c,'flip',`--dl:${k*120}ms`)).join(''):[...Array(hq).keys()].map(k=>S.rule==='espia'&&!k&&p.cards.length?card(p.cards[0]):`<div class="c back in" data-h="${S.id}-${S.hand}" style="--dl:${dl+k*150}ms"></div>`).join(''));
    if(op&&!stu)[...m.children].forEach((x,k)=>x.classList.toggle('hit',!!hits&&hits.includes(p.cards[k])));
    const pn=q('.plate b'),mz=op&&W&&W.show&&!win&&p.say?.[0]!=='+';pn.className=mz?'mao':'';set(pn,mz?hCurta(p.cards):esc(p.n));set(q('.dl'),p.out?'':hTag(i));set(q('.od'),odv&&odv[i]!=null?`<b data-k="${S.board.length}">${odv[i]}%</b>`:'');
    const st=q('.plate span');if(p.out){st.textContent='fora';st._v=undefined}else num(st,p.chips,wait);
    set(q('.say'),p.bet?stack(p.bet,3)+(p.say==='all-in'?'All-in ':'')+fmt(p.bet):p.out?'':p.say?.[0]==='+'?`<span class="plus">${esc(p.say)}</span>`:!p.say||p.folded||op&&W?'':`<span class="t">${esc(p.say)}</span>`)}
  const P=end?S.lastPot:pot();num($('potN'),P);set($('potS'),stack(P,6,3));set($('potL'),hudLados());set($('fase'),hudFase());
  const B=$('board'),hk=S.id+'|'+S.hand;
  B.className=stu?'stud':isDraw()?'draw':'';if(isDraw()){B._h='';set(B,trocaB());shown=[]}else if(stu){B._h='';set(B,studBoard(hits))}
  else if(B._h!==hk||B._n!==S.board.length){const nn=S.board.slice(B._h===hk?B._n:0);if(nn.length)narr((nn.length>3||RP?'':nt().f[S.board.length-3])+nn.map(ncard).join(', '));if(B._h!==hk)shown=[];B._h=hk;B._n=S.board.length;let n=0;
    B.innerHTML=[0,1,2,3,4].map(i=>{const c=S.board[i];if(c===undefined)return'<div class="slot"></div>';
      const nw=!shown.includes(c);return card(c,nw?DR&&i>2?'slow':'new':'',nw?`--dl:${DR&&i>2?0:120+n++*130}ms`:'')}).join('');shown=[...S.board]}
  if(!stu&&!isDraw())S.board.forEach((c,i)=>{B.children[i].classList.toggle('hit',!!hits&&hits.includes(c));B.children[i].classList.toggle('dim',!!hits&&!hits.includes(c))});
  const t=S.turn;
  if(end)$('mid').querySelector('.talk')?.remove();set($('msg'),end?winText():S.b1?viradaT():'');
  const ck=hk+me.cards;
  if($('hc')._k!==ck){$('hc')._k=ck;const old=$('hc')._s===hk?$('hc')._c:[];$('hc')._s=hk;$('hc')._c=me.cards.slice();$('hc').innerHTML=me.cards.map((c,i)=>`<span class="${stu&&i>1&&i<6?'up':''}">${card(c,old.includes(c)?'':'new',`--dl:${old.length?120:300+i*150}ms`)}<i class="cv"></i></span>`).join('')}
  me.cards.forEach((c,i)=>$('hc').children[i].firstChild.classList.toggle('hit',!!hits&&hits.includes(c)));
  $('hc').className=(me.folded?'gone':'')+(om?' four':'')+(isDraw()&&!isBad()?' five':'')+(stu?' stud':'')+(hid()?' esp':'');$('hero').className=t===0?'mine':'';
  num($('hN'),me.chips,wait);set($('hP'),me.out||!S.bb?'':`<u>${hBB(me.chips)}</u>${hLug()?`<i>${hLug()}</i>`:''}`);set($('hT'),me.bet||!me.say?'':me.say[0]==='+'?`<span class="plus">${esc(me.say)}</span>`:esc(me.say));
  set($('hb'),me.bet?stack(me.bet,3)+fmt(me.bet):'');set($('hD'),hTag(0));
  let info='';if(HD.length&&hid()&&$('hc').dataset.ver!=='1')info='<span>Segure as cartas para espiar</span>';else if(HD.length)info=`${!end&&hudProj()||'Sua mão'}<b>${describe(hand(me.cards,S.board))}</b>${hudForca()}${(opt.hint&&!S.cfg.lenda||S.cfg.mode==='treinom')&&!RP&&!me.folded&&!end&&live().length>1&&!odv?`<span>Chance: ${Math.round(heroOdds()*100)}%</span>`:odv&&odv[0]!=null?`<span class="od0" data-k="${S.board.length}">Chance: ${odv[0]}%</span>`:''}`;
  set($('h2'),info);$('prof').hidden=!(t===0&&!RP&&!daily()&&S.cfg.mode!=='tutorial'&&!aoVivo());controls();motion()}

// Stud: as cartas de cada rival ficam na mesa, as abertas embaixo
function studBoard(hits){const n=S.p.length-1;$('board').style.setProperty('--n',n);return S.p.slice(1).map(p=>{if(p.out)return'<div class="sc"></div>';const op=S.reveal&&!p.folded,k=S.id+'-'+S.hand,hc=c=>card(c,hits?hits.includes(c)&&!p.folded?'hit':'dim':'');
  return`<div class="sc ${p.folded?'fo':''}"><div>${[0,1,6].filter(i=>i<p.cards.length).map(i=>op?hc(p.cards[i]):`<div class="c back" data-h="${k}"></div>`).join('')}</div><div>${ups(p).map(hc).join('')}</div></div>`}).join('')}

/* Tutorial: uma mão montada, com uma única jogada liberada por vez */
const TUT=[{a:'call',t:'Estas duas cartas são só suas: <b>par de reis</b>, ótimo começo. Toque em <b>Pagar</b> para continuar na mão.'},
 {a:'raise',t:'Abriram 3 cartas que valem para todos. Você tem <b>trinca de reis</b>! Toque em <b>Apostar</b> e confirme, para o pote crescer.'},
 {a:'call',t:'Quarta carta. Ninguém apostou, então dá para <b>Passar</b> de graça e parecer fraco.'},
 {a:'raise',t:'A última carta fez <b>full house</b>: trinca de K com par de 7. Aposte de novo!'}];
const cc=s=>s.split(' ').map(x=>R.indexOf(x[0])+13*'shdc'.indexOf(x[1]));
const TSTACK=()=>{const o=cc('Kh Kc 7s As Qd Jd 2c Ks 7d 2h 3c 9c 4c 7h'),r=shuffle(deckOf().filter(c=>!o.includes(c)));return[...o,...r]};
function startTutorial(){start({mode:'tutorial',who:[4,1],chips:1000,stack:TSTACK()});S.step=0}

function controls(){
  const c=$('ctl');if(RP)return replayCtl(c);if(S.turn!==0)raising=false;$('app').className=(raising?'raising ':'')+(S.cfg.mode==='tutorial'?'tut':'');
  const T=S.cfg.mode==='tutorial',tp=tip?`<p class="tip">${tip}</p>`:'',btn=(a,t,k='go')=>`<button class="big ${k}" data-a="${a}">${t}</button>`,un=unOk()?'<div class="row unr"><button data-a="undo">Desfazer minha última jogada</button></div>':'';
  if(S.phase==='troca'&&!S.p[0].folded&&!S.p[0].out)return set(c,trocaH());
  if(S.phase==='end'){
    if(T)return set(c,'<p class="tip">Fim da mão: abrem-se as cartas e a melhor combinação leva o pote. Em outras mãos, <b>desistir</b> de cartas ruins também é uma boa jogada.</p>'+btn('play','Jogar de verdade'));
    if(RF)return set(c,redoEnd(btn));
    if(S.cfg.mode==='curinga'&&!over()&&S.win.ids[0]===0)return set(c,'<p class="tip">Você ganhou e escolhe a próxima regra:</p><div class="rules">'+ruleOpts().map(k=>`<button data-a="rule" data-r="${k}"><b>${RULE[k][0]}</b><span>${RULE[k][1]}</span></button>`).join('')+'</div>');
    
    if(S.cfg.mode==='livre'&&S.p[0].chips<=0)return set(c,tp+'<div class="row">'+btn('leave','Sair da mesa','')+btn('rebuy',`Comprar ${fmt(S.cfg.chips)}`)+'</div>');
    if(S.cfg.mode==='cash'&&!over())return set(c,tp+'<div class="row">'+btn('leave','Levantar','')+btn('next','Próxima mão')+'</div>');
    if(S.conv&&!over())return set(c,convH());
    return set(c,(over()?'':mosB()||revB())+un+tp+(over()?btn('over','Ver resultado'):btn('next','Próxima mão')))}
  const me=S.p[0];
  
  if(S.turn!==0){raising=false;if(podeDv())return set(c,dvH());
    if(me.folded||me.out)return set(c,un+tp+(btn('skip','Pular para o fim da mão','')));
    if(S.reveal||S.phase!=='bet'||!me.chips||T||S.turn<-1||!needsLater())return set(c,un+tp+(S.turn>0?hudVez():`<p id="wait">${S.reveal?'Cartas na mesa':'Aguarde sua vez'}</p>`));
    const call=legal(0).call,on=k=>pre&&pre.k===k?'aria-pressed="true"':'aria-pressed="false"';
    return set(c,(tp||hudVez())+`<div class="row pre2"><button data-w="fold" ${on('fold')}>${call?'Desistir':'Passar ou desistir'}</button><button data-w="call" ${on('call')}>${call?'Pagar '+fmt(call):'Passar'}</button><button data-w="any" ${on('any')}>Pagar qualquer</button></div>`)}
  if(aoVivo()&&!raising){const k=S.id+'|'+S.hand+'|'+S.board.length+'|'+S.cur;if(adv.k!==k)setAdv(advice().t)}
  const L=legal(0),main=L.call?`Pagar<small>${fmt(L.call)}${L.call===me.chips?' (all-in)':''}</small>`:'Passar',verb=S.cur?'Aumentar':'Apostar';
  const st=T?TUT[Math.min(S.step||0,3)]:null,off=a=>st&&st.a!==a?'disabled':'',ak=S.id+'|'+S.hand+'|'+S.board.length+'|'+S.cur,head=st?`<p class="tip">${st.t}</p>`:adv.k===ak?`<p class="tip">${adv.t}</p>`:'';
  const rq=!T&&opt.rap&&L.can?[!S.board.length&&S.cur<=S.bb&&!isStud()&&!isDraw()?['3 BB',S.bb*3]:['½ pote',vPote(.5)],['Pote',vPote(1)],[L.max===L.all?'All-in':'Máximo',L.max]].filter(([,v],i,A)=>v>L.min&&(i===2||v<L.max)&&(!i||v>A[i-1][1])):[],rap=rq.length>1?`<div class="row rap">${rq.map(([n,v])=>`<button data-r2="${v}"><span>${n}</span> <b>${fmt(v)}</b></button>`).join('')}</div>`:'';
  if(!raising)return set(c,un+(head||hudVez()+rap)+`<div class="row jog${L.call?'':' livre'}"><button class="big" data-a="fold" ${off('fold')}>Desistir</button><button class="big call" data-a="call" ${off('call')}>${main}</button><button class="big go" data-a="open" ${L.can?off('raise'):'disabled'}>${L.can&&L.min===L.all?'All-in':verb}</button></div>`);
  raiseTo=Math.max(L.min,Math.min(L.max,raiseTo));
  set(c,`<p class="vez val"><b id="rv"></b><span id="rw"></span></p><div class="row pre"><button data-p="min">Mínimo</button><button data-p=".5">½ pote</button><button data-p="1">Pote</button><button data-p="max">${L.max===L.all?'All-in':'Máximo'}</button></div>
  <div class="row"><button class="sq" data-a="less" aria-label="Diminuir">−</button><input type="range" id="rng" aria-label="Valor da aposta" min="${L.min}" max="${L.max}" step="1"><button class="sq" data-a="more" aria-label="Aumentar valor">+</button></div>
  <div class="row"><button class="big" data-a="back">Voltar</button><button class="big go" style="flex:2" data-a="raise" id="rb"></button></div>`);
  $('rng').value=raiseTo;$('rv').textContent=fmt(raiseTo);$('rw').textContent=`${hBB(raiseTo)} · ${Math.round((raiseTo-me.bet)/Math.max(1,pot())*100)}% do pote`;$('rng').style.setProperty('--f',(L.max>L.min?(raiseTo-L.min)/(L.max-L.min)*100:100)+'%');$('rb').innerHTML=(raiseTo===L.all?'All-in':`${verb} ${S.cur?'para':''}`)+`<small>${fmt(raiseTo)}</small>`}
const vPote=q=>{const L=legal(0);return Math.max(L.min,Math.min(L.max,Math.round((S.cur+q*(pot()+L.call))/5)*5))};
const needsLater=()=>{const p=S.p[0];return !p.acted||p.bet<S.cur};
const over=()=>{const m=S.cfg.mode,me=S.p[0].chips>0,al=S.p.filter(p=>p.chips>0).length;if(m==='livre'||m==='refazer'||m==='treinom')return false;if(m==='cash')return!me;if(m==='sobrev')return!me;if(m==='pronto')return!!S.dzf;if(m==='relamp')return!me||al===1||S.rest<=0;
  if(S.cfg.team)return[0,1].some(t=>!S.p.some((p,i)=>i%2===t&&p.chips>0));if(S.field)return!me||!S.field.length&&al===1;if(daily())return!me||S.hand>=10||al===1;return !me||al===1};
const EMB='<use href="#s0" x="26" width="48" height="48"/><use href="#s1" x="52" y="26" width="48" height="48"/><use href="#s3" x="26" y="52" width="48" height="48"/><use href="#s2" y="26" width="48" height="48"/>';
const myTurn=()=>{beep('turn');narrTurn();if(opt.arr&&(opt.dica||0)<2&&S.hand>1&&legal(0).can&&S.cfg.mode!=='tutorial'){opt.dica=(opt.dica||0)+1;toast('Dica: arraste suas fichas até o pote para apostar')}if(opt.vib)try{navigator.vibrate?.(35)}catch(e){}};

/* Sons sintetizados: ruído filtrado para cartas, estalos agudos para fichas */
let ac,nb,master;
function audio(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createDynamicsCompressor();master.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(ac.state==='suspended')ac.resume();music()}catch(e){}}
function tone(f,t,d,v,ty='sine',to=master){const o=ac.createOscillator(),g=ac.createGain(),T=ac.currentTime+t;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v,T+Math.min(.02,d/5));g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g).connect(to);o.start(T);o.stop(T+d+.02)}
function hiss(t,d,v,f,q=1,f2){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),T=ac.currentTime+t;s.buffer=nb;b.type='bandpass';b.frequency.setValueAtTime(f,T);if(f2)b.frequency.exponentialRampToValueAtTime(f2,T+d);b.Q.value=q;g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(b).connect(g).connect(master);s.start(T,Math.random()*.5,d+.02)}
function beep(k){if(!opt.snd||!ac)return;try{
  const chip=t=>{const f=3100+rnd(900);hiss(t,.03,.35,f,3);tone(f,t,.07,.05);tone(f*1.52,t,.05,.03)};
  if(k==='chip'){chip(0);chip(.05+Math.random()*.03);chip(.12+Math.random()*.04)}
  else if(k==='dado')for(let i=0;i<7;i++){hiss(i*.055+Math.random()*.02,.03,.3,900+rnd(900),2.4);tone(240+rnd(160),i*.055,.03,.05)}
  else if(k==='card')hiss(0,.13,.4,900,.8,3600);
  else if(k==='deal')for(let i=0;i<8;i++)hiss(i*.07,.09,.22,1000+rnd(500),.8,3400);
  else if(k==='tambor'){for(let i=0;i<26;i++){hiss(i*.055,.06,.05+i*.006,240+i*9,1.2);tone(92+i,i*.055,.06,.03+i*.002)}hiss(1.62,.3,.4,1800,.6,5200);tone(98,1.62,.5,.2)}
  else if(k==='palmas')for(let i=0;i<34;i++)hiss(i*.05+Math.random()*.05,.045,.13*(1-i/48),1100+rnd(1300),1.6);
  else if(k==='oh')for(let i=0;i<4;i++)tone(196+i*37,0,.9,.022,'triangle');
  else if(k==='turn'){tone(587,0,.3,.07);tone(880,.09,.4,.06)}
  else if(k==='win'){[523,659,784,1047].forEach((f,i)=>{tone(f,i*.09,.5,.08,'triangle')});for(let i=0;i<7;i++)chip(.45+i*.07)}
  else if(k==='ach')[784,988,1175].forEach((f,i)=>tone(f,i*.08,.5,.08,'triangle'));
  else{tone(120,0,.09,.25);hiss(0,.04,.15,500)}}catch(e){}}
const sayS=s=>beep(s==='passou'||s==='desistiu'?'tap':'chip');
// Música ambiente: jazz lento gerado na hora (ii-V-I-vi)
let mt,bar=0;const CH=[[146.8,[349.2,440,523.3]],[98,[349.2,493.9,587.3]],[130.8,[329.6,392,493.9]],[110,[329.6,392,523.3]]];
function music(){const on=opt.mus&&ac&&!document.hidden;if(on&&!mt){const play=()=>{try{const[b,c]=CH[bar++%4];
    c.forEach((f,i)=>{tone(f,.02*i,2.6,.018,'triangle');if(Math.random()<.6)tone(f,1.4+.02*i,.7,.014,'triangle')});
    [1,1.25,1.5,1.19].forEach((m,i)=>tone(b*m/ (b>120?2:1),i*.7,.6,.07));
    [0,.7,1.17,1.4,2.1,2.57].forEach(t=>hiss(t,.07,.018,7000));
    if(Math.random()<.65)for(let i=0;i<3;i++)tone(pick(c)*2,.35+i*.47+Math.random()*.1,.6,.014)}catch(e){}};play();mt=setInterval(play,2800)}
  else if(!on&&mt){clearInterval(mt);mt=0}}
document.addEventListener('visibilitychange',music);

function save(){try{localStorage.setItem('poker1',JSON.stringify({S:base(),opt,stat}))}catch(e){}}
// Treinador: compara a chance com o preço de pagar
function review(type,to=0){const L=legal(0),e=heroOdds(),n=live().length-1,P=pot(),fair=1/(n+1),price=L.call/(P+L.call),pc=x=>Math.round(x*100)+'%';
  const eq=e-(L.call>S.bb*2?.05:0),ev=e*(P+L.call)-L.call;let g=1,t,l=0,fix='';
  if(type==='fold'){if(!L.call){g=0;l=e*P;fix='Passar, que era de graça.';t='Dava para passar de graça.'}else if(eq>price+.07){g=0;l=ev;fix=`Pagar ${fmt(L.call)}: o preço era baixo para a sua chance.`;t=`Desistiu com ${pc(e)} de chance; pagar custava só ${pc(price)} do pote.`}else t=`Desistiu com ${pc(e)} de chance contra um preço de ${pc(price)}.`}
  else if(type==='raise'){if(eq>fair*1.15)t=`Boa aposta: sua chance é ${pc(e)}, acima da média de ${pc(fair)}.`;else if(eq>fair*.75)t=`Aposta aceitável, com ${pc(e)} de chance.`;else{g=0;l=(fair-e)*Math.max(S.bb,to-S.p[0].bet);fix=L.call?'Desistir ou só pagar, se o preço for bom.':'Passar e ver a próxima carta de graça.';t=`Só ${pc(e)} de chance: vale apenas como blefe.`}}
  else if(L.call){if(eq<price-.05){g=0;l=-ev;fix='Desistir e guardar as fichas para uma mão melhor.';t=`Pagou caro: ${pc(e)} de chance para um preço de ${pc(price)}.`}else if(L.can&&eq>fair*1.7&&eq>.5){t=`Pagar foi bom, mas com ${pc(e)} dava para aumentar.`}else t=`Bom preço: ${pc(e)} de chance por ${pc(price)} do pote.`}
  else if(L.can&&eq>fair*1.7&&eq>.5){g=0;l=(e-fair)*P*.5;fix=`Apostar perto de meio pote, ${fmt(Math.max(S.bb,Math.round(P/10)*5))}.`;t=`Com ${pc(e)} de chance, valia apostar.`}else t='Passar foi certo.';
  // valor da boa decisão, para achar a melhor jogada da partida
  const q=!g?0:type==='fold'?-ev:type==='raise'?(e-fair)*P:L.call?ev:0;
  return{g,t,l:Math.round(Math.max(0,l)),fix,q:Math.round(q),e,k:type==='fold'?L.call?'larga':'passa':type==='raise'?'blefe':L.call?'preco':'tam',best:g?type:type==='fold'?'call':type==='raise'?L.call&&e*(P+L.call)<L.call?'fold':'call':L.call?'fold':'raise',P,call:L.call,n}}
function heroAct(type,to){
  
  const L=legal(0),e=heroOdds(),fair=1/live().length;
  unPoe();tip='';if(S.cfg.mode==='tutorial')S.step=(S.step||0)+1;else if(S.cfg.mode==='treinom'){const r=review(type,to);tip=`<b class="${r.g?'ok':'bad'}">${r.g?'Boa.':'Hum…'}</b> ${r.t}`}else if(!RF){leVer(type,L);estAct(type,L);
    const r=review(type,to);if(!r.g&&r.l>0){S.errs=[...(S.errs||[]),{h:S.hand,c:S.p[0].cards,b:S.board,t:r.t,l:r.l,fix:r.fix,P:r.P,call:r.call,e:r.e,n:r.n,a:type,to:type==='raise'?to:0}].sort((a,b)=>b.l-a.l).slice(0,3)}resumo(r,type);stat.dec++;stat.good+=r.g;{const w=semOf();w.d++;w.g+=r.g}if(opt.coach&&!S.cfg.lenda){tip=`<b class="${r.g?'ok':'bad'}">${r.g?'Boa.':'Hum…'}</b> ${r.t}`}
    if(S.raises&&L.call){stat.mem.f++;if(type==='fold')stat.mem.ff++}
    if(type==='raise'&&L.can){S.hRaise=true;S.hBluff=e<fair*.85}}
  go([type,to])}
function go(a){const i=S.turn,t=act(...a);if(a[2])S.weak=i;if(i)setTell(i,a[2]);if(i)voice(S.p[i].who,t==='desistiu'?'fold':t==='passou'?'':'bet');S.last={i,t,n:(S.last?.n||0)+1};bubble(i,t);sayS(t);next()}

/* Fim de mão: estatísticas, histórico, conquistas e falas */
const ACH=[['prim','Primeira vitória','Ganhe uma mão'],['blefe','Cara de pau','Ganhe blefando, sem mostrar'],['72','Lixo de luxo','Ganhe no confronto com 7 e 2'],['full','Casa cheia','Ganhe com full house'],['quad','Quatro iguais','Ganhe com quadra'],['sf','Raridade','Ganhe com straight flush'],['rf','Realeza','Ganhe com royal flush'],['allin','Tudo ou nada','Ganhe um all-in no confronto'],['volta','Volta por cima','Ganhe com menos de 5 blinds'],['ko','Eliminador','Tire alguém do torneio'],['torn','Campeão','Vença um torneio'],['car','Lenda','Vença a Grande final'],['cem','Frequentador','Jogue 100 mãos'],['tres','Poliglota','Ganhe uma mão em cada modalidade'],['boss','Caça-chefes','Vença um duelo contra um chefe'],['multi','Dono do salão','Vença o torneio de 20 jogadores'],['trei','Bom aluno','Acerte 10 treinos seguidos'],['mundo','A Dama do Baralho','Termine a segunda temporada da carreira'],['sob','Casca-grossa','Elimine 10 rivais na Sobrevivência'],['quebra','Cabeça fria','Acerte 5 quebra-cabeças seguidos'],['escola','Formatura','Complete todas as lições'],['leitor','Leitor de gente','Descubra o sinal de 3 rivais'],['cash','Alta roda','Junte 40.000 fichas no cash game'],['trof','Dono do sábado','Vença um evento de fim de semana'],['amigo','Bom de papo','Faça amizade com 3 rivais'],['revan','Mão lavada','Ganhe na revanche uma mão que você perdeu'],['relam','Dedo no gatilho','Vença uma Mesa relâmpago'],['mestre','Mestre','Chegue ao nível Mestre'],['estrada','Pé na estrada','Complete uma jornada'],['passap','Passaporte cheio','Vença as doze cidades'],['tempo','Campeão da temporada','Vença um campeonato'],['aposta','Aposta de honra','Vença um rival da semana'],['aco','Nervos de aço','Junte 20 estrelas nos desafios prontos'],['mes','Presença','Jogue em 20 dias do mesmo mês']];
const achN=()=>ACH.filter(a=>stat.ach[a[0]]).length;
function unlock(k){if(stat.ach[k])return;const a=ACH.find(x=>x[0]===k);if(!a)return;stat.ach[k]=1;toast('Conquista: '+a[1]);setTimeout(()=>beep('ach'),500)}
function onEnd(){if(S.counted===S.hand)return;S.counted=S.hand;const me=S.p[0],w=S.win,won=w.ids.includes(0),amt=won?w.amt[w.ids.indexOf(0)]:0;
  if(S.cfg.mode==='tutorial'||S.cfg.mode==='treinom'||RF){speak();return save()}const cu=!!S.rule;rivEnd();leFim();amFim();semFim();if(!cu)estEnd();(S.ch??=[]).push(me.chips);
  if(me.cards.length){stat.h++;stat.ts=Date.now();track('mao');
    if(S.hBluff){stat.bt++;if(won&&!w.show){stat.bw++;unlock('blefe');track('blefe')}}
    if(w.show&&!me.folded&&S.hRaise){stat.mem.sd++;if(S.hBluff)stat.mem.bl++}
    if(won){stat.hw++;track('win');if(vr()!=='holdem')track('outra');stat.pot=Math.max(stat.pot,amt);unlock('prim');stat.var[vr()]=1;if(stat.var.holdem&&stat.var.omaha&&stat.var.short)unlock('tres');
      if(w.show&&!cu&&!isLow()){const v=hand(me.cards,S.board),k=cat(v),rs=me.cards.map(c=>c%13).sort((a,b)=>a-b)+'';if(me.cards.length===2&&rs==='0,5')unlock('72');if(k===5)track('flush');if(k===3)track('trinca');if(k===2)track('dois');if(k>=6)unlock(['full','quad','sf'][k-6]);if(describe(v)==='Royal flush')unlock('rf');
        if(S.log.some(x=>x.i===0&&x.t==='all-in'))unlock('allin');if(!stat.best||k>stat.best.k||k===stat.best.k&&v>stat.best.v)stat.best={k,v,d:describe(v),c:best5(me.cards,S.board)}}
      if(me.c0<S.bb*5)unlock('volta');if(S.cfg.mode!=='livre'&&S.cfg.mode!=='cash'&&S.p.some((p,i)=>i&&!p.out&&p.chips<=0)){unlock('ko');track('ko')}}
    if(stat.h>=100)unlock('cem');
    stat.hist.unshift({h:S.hand,m:S.cfg.mode,ru:S.rule,va:vr(),b:S.board,l:S.log,w:w.ids,am:w.amt,wc:w.cards,sh:w.show,t:Date.now(),lo:w.lo,dl:S.dealer,sb:S.sb,bb:S.bb,dk:cu||S.cfg.team||isLow()||isPine()?undefined:S.full,d:w.show?w.desc:'Todos desistiram',pot:S.lastPot,x:me.chips-me.c0,p:S.p.map((p,i)=>({n:nm(i),c:p.cards,f:p.folded,o:p.out,w:p.who,...(p.ini&&isDraw()?{ini:p.ini,...(isBad()?{hs:[...(p.hs||[]),p.cards.slice()]}:{})}:{}),av:i?p.av||'':opt.av,s:p.c0,e:p.chips}))});stat.hist.length=Math.min(stat.hist.length,30)}
  speak();save();accSave()}
function speak(){const w=S.win,k=w.ids.find(i=>i);setTimeout(()=>{if(S.phase!=='end'||S.win!==w)return;
  if(k)voice(S.p[k].who,'win');if(k&&!w.show&&S.weak===k)talk(k,'bluff');else if(k&&S.lastPot>=S.bb*8&&Math.random()<.8)talk(k,'win');
  else if(!k&&w.show){const l=S.p.findIndex((p,i)=>i&&!p.folded&&!p.out);if(l>0&&S.lastPot>=S.bb*8)talk(l,'lose')}},900)}
function next(){if(RP||HOME)return;clearTimeout(timer);save();render();const k=S.id+'|'+S.hand,fresh=dealt!==k?(dealt=k,pre=null,$('pers').hidden=true,700):0,sc=velo('vc');
  const me=S.p[0],fast=(me.folded||me.out),after=(f,ms,q=sc)=>timer=setTimeout(f,ms*q);
  if(S.phase==='end'){const novo=S.counted!==S.hand;onEnd();if(novo){if(S.win.ids.includes(0))beep('win');narrWin();celebrate()}
    
    if(over())after(gameOver,S.cfg.mode==='relamp'?7000:3200);else if(S.cfg.mode==='relamp')after(()=>{if(S.phase==='end'&&!menuOpen()){tip='';newHand();beep('deal');next()}},6500);else if(opt.pula&&fast&&S.cfg.mode!=='treinom'&&!RF&&!(S.cfg.mode==='curinga'&&S.win.ids[0]===0))after(()=>{if(S.phase==='end'&&!menuOpen()){tip='';newHand();beep('deal');next()}},4200);return}
  
  if(menuOpen())return;if(S.pausa&&!RF){const k=S.pausa;S.pausa=null;save();return view(k)}if(fresh&&!RF){if(S.hand===1)setTimeout(greet,1300);if(S.rule)toast(RULE[S.rule][0]+': '+RULE[S.rule][1]);if(S.mort)mortB()}
  if(opt.pula&&fast&&!RF&&S.cfg.mode!=='tutorial'&&S.cfg.mode!=='treinom')return after(pular,900);
  const dm=drama();if(dm&&S.board.length>3&&next.d!==S.id+'|'+S.hand+S.board.length){next.d=S.id+'|'+S.hand+S.board.length;beep('tambor')}
  if(podeDv()){beep('turn');return}
  if(S.phase==='troca'){if(me.folded||me.out)return after(()=>{trocaFaz();beep('card');next()},900);beep('turn');return}
  if(S.phase==='deal')after(()=>{if(!RF)tip='';street();beep('card');next()},S.reveal?dm?S.board.length>3?3100:2000:1300:fast?450:tip?1500:750);
  else if(S.turn>0){if(S.p[S.turn].human)after(()=>go([legal(S.turn).call?'fold':'call']),45000);else after(()=>S.phase==='bet'&&S.p[S.turn]&&S.turn&&go(think(S.turn)),(fast?380:750+rnd(550))+fresh,velo('vr'))}
  else if(!autoPre()){myTurn();}}
function autoPre(){const q=pre;if(!q)return false;pre=null;const L=legal(0);if(q.k==='call'&&q.cur!==S.cur||q.k==='any'&&L.call===S.p[0].chips&&L.call>S.bb*10){controls();return false}
  timer=setTimeout(()=>{if(S.turn===0)heroAct(q.k==='fold'&&L.call?'fold':'call')},300);return true}
function resetView(){shown=[];dealt=0;was=null;raising=false;pre=null;tip=''}
function start(cfg){if(S?.cfg.mode==='cash'&&!S.fake)cashOut();hideHome();clearTimeout(timer);resetView();makeGame(cfg);theme();if($('menu').open)$('menu').close();else{beep('deal');next()}}
function theme(){const r=document.documentElement.dataset;RM=RM0||!!opt.eco;r.eco=opt.eco?'1':'0';r.vc=opt.vc;const sg0=S?.cfg.mode==='carreira'?STAGES[S.cfg.stage]:null;r.felt=sg0?sg0.felt:FELT[S?.cfg.felt]?S.cfg.felt:opt.felt;set($('felt').querySelector('svg'),sg0?sg0.em:EMB);r.back=opt.back;r.big=opt.big?'1':'0';r.txt=opt.txt;r.dalt=opt.dalt?'1':'0';r.hand=opt.hand;r.four=opt.four?'1':'0';r.deck=opt.deck;r.d3=opt.d3&&!opt.eco?'1':'0';r.noite=opt.noite===1||opt.noite===2&&(new Date().getHours()>19||new Date().getHours()<6)?'1':'0';bUsa();cena()}

$('ctl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=b.dataset.a||'',q=b.dataset.p,w=b.dataset.w;
  if(w){pre=pre?.k===w?null:{k:w,cur:S.cur};beep('tap');return controls()}
  if(a==='next'){if(S.phase==='end'){clearTimeout(timer);{tip='';newHand();beep('deal');next()}}return}
  if(a==='over'){clearTimeout(timer);return gameOver()}
  if(a[0]==='R')return replayBtn(a);if(a[0]==='F')return redoBtn(a);if(a==='rule'){S.nextRule=b.dataset.r;clearTimeout(timer);newHand();beep('deal');return next()}
  if(a==='play')return view('novo');
  if(a==='mostra')return mostra();if(a==='uma'||a==='duas')return dvGo(a==='duas'?2:1);
  if(a==='rebuy'){S.p[0].chips=S.cfg.chips;S.buys++;newHand();beep('deal');return next()}
  if(a==='leave')return S.cfg.mode==='cash'?gameOver():leaveFree();
  if(a[0]==='T'){if(S.phase!=='troca')return;if(a==='Tk'){trocaFaz();beep('card');return next()}const c=+a.slice(1),L=S.sel,k=L.indexOf(c);k>=0?L.splice(k,1):isPine()?L.splice(0,1,c):L.length<(isBad()?4:3)?L.push(c):toast('Dá para trocar até 3 cartas');beep('tap');return controls()}
  if(a[0]==='C')return convGo(+a[1]);if(a==='rev')return revGo(0);
  if(a==='skip')return pular();if(a==='undo')return desfaz();
  if(S.turn!==0||S.phase!=='bet')return;const L=legal(0);
  if(b.dataset.r2){const v=+b.dataset.r2;if(v>=L.all){raising=true;raiseTo=v;toast('Confirme a aposta');return controls()}return heroAct('raise',v)}
  if(a==='open'){raising=true;raiseTo=L.min;return controls()}
  if(a==='back'){raising=false;return controls()}
  if(a==='less'||a==='more'){raiseTo+=(a==='more'?1:-1)*S.sb;return controls()}
  if(q){raiseTo=q==='min'?L.min:q==='max'?L.max:Math.round((S.cur+q*(pot()+L.call))/5)*5;return controls()}
  raising=false;heroAct(a,raiseTo)});
$('ctl').addEventListener('input',e=>{const L=legal(0);let v=+e.target.value;if(v<L.max&&v>L.min)v=Math.round(v/5)*5;raiseTo=v;controls()});
document.addEventListener('pointerdown',audio);
