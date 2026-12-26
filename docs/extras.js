/* Avatar, missões, progresso na conta, replay, treino e gráfico. */
// Avatar: 7 sinais = pele, cabelo, cor do cabelo, acessório, fundo, cor da roupa e traje
const AVP={pele:[['#f0cfb4',zPe('#f0cfb4')],['#e8b98c',zPe('#e8b98c')],['#d3a077',zPe('#d3a077')],['#b07c54',zPe('#b07c54')],['#8f5d3e',zPe('#8f5d3e')],['#72482f',zPe('#72482f')]],cor:['#2a1c22','#4f3024','#95552a','#dcab4a','#c24c26','#c3bdc6'],fundo:['#c9973a','#3b8c92','#d2663f','#83549c','#66875a','#48679c'],roupa:['#2f4358','#dc5540','#ece4d4','#ad2a62','#2f8264','#e8c65a']};
const AVN=[['Pele',6],['Cabelo',7],['Cor do cabelo',6],['Acessório',14],['Fundo',6],['Cor da roupa',6],['Traje',7]];
// Itens que se ganham jogando; os outros já vêm abertos
const AVL={acc:{8:'m50',9:'torn',10:2,11:'blefe',12:'m200',13:'trei'},tra:{3:'m100',4:4,5:'ko',6:'#12'}},AVQ={acc:['Nenhum','Óculos','Óculos escuros','Bigode','Barba','Brincos','Boné','Chapéu','Fones','Coroa','Flor','Tapa-olho','Viseira','Óculos de estrela'],tra:['Camisa lisa','Camisa com gola','Listrada','Terno','Jaqueta','Capa de rei','Smoking dourado']};
let okAv=a=>typeof a==='string'&&/^[0-5][0-6][0-5][0-9a-d][0-5][0-5][0-6]?$/.test(a)?a:'';
function AV(a){if(!okAv(a))return'';const[p,h,c,x,f,r,v=0]=[...a].map(q=>parseInt(q,36)),[sk,sh]=AVP.pele[p],H=AVP.cor[c],E=zE(H,.4),B=zC(H,.12),d=(e,g)=>zP(e,H)+zP(g||e.split(' ').map((n,i)=>i%2?n:64-n).join(' '),E);
  const tras=['',d('32 6 18 10 13 24 11 44 15 54 24 54 32 48'),zP('32 -5 18 -3 8 6 4 19 7 34 16 42 32 44',H)+zP('32 -5 46 -3 56 6 60 19 57 34 48 42 32 44',E)+zP('18 -3 8 6 4 19 16 14',B),d('32 -2 25 0 23 6 27 12 32 13'),'','',''][h];
  const frente=[zP('18.500 29 16.500 17 21 8.500 32 6 41 7 47.500 15 45.500 29 43.500 21.500 34 17.500 24 21.500 21 23',H)+zP('34 6.200 41 7 47.500 15 45.500 29 43.500 21.500 34 17.500',E)+zP('21 8.500 32 6 34 17.500 24 21.500',B),d('32 8 21 11 16.500 24 17 40 20.500 38 21 26 32 17'),d('32 9 18.500 13 18.500 28 23 18.500 32 16.500'),d('32 8 21 11 17.500 20 18 30 21.500 22 32 15.500'),'',d('32 -3 27 2 26 18 32 20'),d('32 1 27 8.500 19 5 20 14 15 16 18.500 29 23.500 18.500 27 21.500 32 17')][h];
  const topo=['',zOcu(zK),zP('19.500 26.500 44.500 26.500 43.500 33 40 36 35 35 32 30.500 29 35 24 36 20.500 33',zK)+zP('22.500 28.500 26 28.500 24 33','#4b4356'),zBig(H),'',zBrin(17,41),
   zP('17 23 18 11 24 4.500 32 3 32 23','#2f7f9c')+zP('47 23 46 11 40 4.500 32 3 32 23','#1c5470')+zP('12 24.500 18 19.500 32 18 32 23.500','#1f5f7c')+zP('52 24.500 46 19.500 32 18 32 23.500','#123f58'),
   zP('19 20 21 3 32 0 32 21','#4a3428')+zP('45 20 43 3 32 0 32 21','#2b1c1a')+zP('19 21 19.500 15 32 13.500 32 21','#c5273c')+zP('45 21 44.500 15 32 13.500 32 21','#86142a')+zP('5 22.500 18 18.500 32 18 32 23.500','#5a4032')+zP('59 22.500 46 18.500 32 18 32 23.500','#33221e'),
   zL('M14.500 30L16 12l8-9.500h16L48 12l1.500 18','#2b2230',3.300)+zP('9.500 27 14 25 19 27 19 39 14 41 9.500 39','#d8343f')+zP('54.500 27 50 25 45 27 45 39 50 41 54.500 39','#8f1a2c'),
   zP('18 20 13 1 23 9 32 -4 32 18','#f2b838')+zP('46 20 51 1 41 9 32 -4 32 18','#b0701a')+zJ(32,12,3.200,'#d02a42')+zJ(23,14.500,2,'#2fbfae')+zJ(41,14.500,2,'#167a7c'),
   zFlo(45,16,6.500,'#f08da0','#fff0a8'),zL('M17.500 21L47 31',zK,1.900)+zP('33 27.500 42.500 29 41.500 35 37 37.500 33.500 34',zK),
   zP('17 22 18 16.500 32 14 32 19','#2f8a68')+zP('47 22 46 16.500 32 14 32 19','#1c5a45')+zP('12 26 18 20 32 17.500 32 23','#4fd09a','opacity=".85"')+zP('52 26 46 20 32 17.500 32 23','#2a9470','opacity=".85"'),
   [26,38].map(q=>zP(`${q} 23.500 ${q+2} 28.500 ${q+7} 29 ${q+3} 32.500 ${q+4.500} 37.500 ${q} 34.800 ${q-4.500} 37.500 ${q-3} 32.500 ${q-7} 29 ${q-2} 28.500`,q>30?zO:zG)).join('')+zL('M31 29h2',zO,1.500)][x];
  const xb=['',collar(zW),zP('4 57 60 57 61 61 3 61',zW)+zP('2 65 62 65 62 69 2 69',zW)+collar(zW),lapel('#2b2230',zW)+zD('32 51 29.500 54 30 72 32 72','#d02a42'),zD('26 48 32 60',zW,'#cfc4b6')+zL('M20 50.500l12 13.500v10M44 50.500L32 64',zK,2.200,'opacity=".55"'),
   zP('9 54.500 24 47 32 60 32 72',zW)+zP('55 54.500 40 47 32 60 32 72','#cbbfc6')+[[19,54],[25,60],[45,54],[39,60]].map(q=>zJ(...q,1.700,zK)).join('')+zJ(32,60,3.300,zG),lapel('#d99a2a',zW)+zP('32 53 25.500 50 25.500 57',zK)+zP('32 53 38.500 50 38.500 57',zK)][v];
  return face({bg:AVP.fundo[f],sk,sh,tras,frente:frente+(x===4?zBar(H,57,E):''),topo,rou:AVP.roupa[r],xb,cs:c===5?'#8a858e':c===0?'#1b1012':E,tr:x===4&&c!==5?'#efd0b6':undefined})}
const faceOf=p=>AV(p.av)||FACES[p.who]||FACES[0];

/* Missões da semana: três sorteadas, iguais para todos, viram estrelas */
const MIS=[['mao','Jogue 40 mãos',40],['win','Vença 12 mãos',12],['flush','Vença 2 mãos com flush',2],['trinca','Vença 3 mãos com trinca',3],['dois','Vença 5 mãos com dois pares',5],['blefe','Acerte 3 blefes',3],['ko','Elimine 5 adversários',5],['desafio','Termine 3 desafios do dia',3],['torn','Vença 1 torneio',1],['outra','Vença 5 mãos fora do Hold\'em',5],['treino','Acerte 15 treinos',15]];
function week(){const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(stat.wk?.k!==k)stat.wk={k,p:{},d:{}};return stat.wk}
const missions=()=>shuffle(MIS.slice(),seeded('sem'+week().k)).slice(0,3);
function track(k){const w=week();w.p[k]=(w.p[k]||0)+1;for(const[id,t,n]of missions())if(id===k&&w.p[k]>=n&&!w.d[id]){w.d[id]=1;stat.star++;toast('Missão cumprida: +1 estrela');setTimeout(()=>beep('ach'),500)}}
// Itens liberados: chave de conquista, número de estrelas ou '#n' conquistas
const LOCK={felt:{dourado:'torn',noite:2},back:{coroa:'full',ondas:'#5'},chip:{tropical:1,metal:'boss',marmore:3,neon:'#8'}};
const GJ={sue:'Sueca',cop:'Copas',mau:'Mau-Mau',rel:'Relâmpago',tru:'Truco',bur:'Buraco',tra:'Tranca',esc:'Escopa',pac:'Paciência',pif:'Cacheta ou Pife',bis:'Bisca',tut:'Tute',dom:'Dominó',gen:'General',spi:'Spider',fre:'FreeCell',pir:'Pirâmide',yuk:'Yukon',tri:'Três Picos',gin:'Gin Rummy',can:'Canastra',crp:'Crapô'},vit=k=>(stat[k]?.v||0)+({tru:stat.tr4?.v,bur:stat.bu4?.v,pif:stat.pfe?.v}[k]||0);
const isOpen=q=>q===undefined||(typeof q==='number'?stat.star>=q:/^c\d/.test(q)?stat.car>=+q.slice(1):/^d\d/.test(q)?stat.pr.d>=+q.slice(1):q[1]===':'?vit(q.slice(2,5))>=+q.slice(6):/^m\d/.test(q)?stat.h>=+q.slice(1):q[0]==='#'?Object.keys(stat.ach).length>=+q.slice(1):/^w\d/.test(q)?!!stat.vm.d[+q.slice(1)]:/^bau-/.test(q)?!!stat.bau.ab[q.slice(4)]:!!stat.ach[q]);
const lockTxt=q=>typeof q==='number'?q+(q>1?' estrelas':' estrela'):/^c\d/.test(q)?'Carreira: fase '+q.slice(1):/^d\d/.test(q)?q.slice(1)+' dias no mês':q[1]===':'?GJ[q.slice(2,5)]+': '+q.slice(6)+(q.slice(6)==='1'?' vitória':' vitórias'):/^m\d/.test(q)?q.slice(1)+' mãos':q[0]==='#'?q.slice(1)+' conquistas':/^w\d/.test(q)?'Volta ao mundo: '+MD[q.slice(1)].n:/^bau-/.test(q)?'Sai em um baú':ACH.find(a=>a[0]===q)[1];

/* Progresso na conta: junta sem perder nada de nenhum aparelho */
const Acc={st:'local'};
function mergeStat(a,b){const newer=(b.ts||0)>(a.ts||0)?b:a,o={...STAT0,...a};for(const k of['g','w','h','hw','pot','bt','bw','dec','good','car','star','sob'])o[k]=Math.max(a[k]||0,b[k]||0);
  o.ach={...a.ach,...b.ach};o.lic={...a.lic,...b.lic};o.var={...a.var,...b.var};o.day={...a.day};for(const d in b.day||{})o.day[d]={s:Math.max(a.day?.[d]?.s??-1,b.day[d]?.s??-1)};for(const d in o.day)if(o.day[d]?.s===-1)o.day[d]={s:null};
  const B=[a.best,b.best].filter(Boolean).sort((x,y)=>y.k-x.k||y.v-x.v);o.best=B[0]||null;for(const k of['mem','tr','hist','free','riv','est','pz','bj','tru','tr4','pif','bur','cash','erros','sem','esc','pac','tra','bu4'])o[k]=newer[k]??o[k];
  o.trof={...a.trof,...b.trof};
  const x=a.wk||STAT0.wk,y=b.wk||STAT0.wk;if(x.k!==y.k)o.wk=x.k>y.k?x:y;else{o.wk={k:x.k,p:{...x.p},d:{...x.d,...y.d}};for(const k in y.p)o.wk.p[k]=Math.max(o.wk.p[k]||0,y.p[k])}o.ts=newer.ts||0;return structuredClone(o)}
async function accLoad(){try{const o=await openStore();if(!o.db||!o.id)return;const ref=o.db.doc('data/users/'+o.id+'/progresso');const s=await ref.get();if(s.metadata?.fromCache&&!s.exists)return;
  if(s.exists){const d=s.data();if(d.stat)stat=mergeStat(stat,d.stat);if(d.opt)opt={...opt,nick:opt.nick||clean(d.opt.nick),av:opt.av||okAv(d.opt.av)}}
  Acc.ref=ref;Acc.st='conta';save();accSave();if(HOME)drawHome();if(menuOpen())view($('view').dataset.v,Acc.i)}catch(e){}}
let accT,accBusy;function accSave(){if(!Acc.ref)return;clearTimeout(accT);accT=setTimeout(async()=>{if(accBusy)return accSave();accBusy=1;try{await Acc.ref.set(JSON.parse(JSON.stringify({stat:{...stat,hist:stat.hist.map(({dk,...h})=>h)},opt:{nick:opt.nick,av:opt.av}})));Acc.st='conta'}catch(e){Acc.st=e.code==='invalid_argument'?'leitura':'falha'}accBusy=0},3000)}

/* Replay de uma mão do histórico, na própria mesa */
function replay(i){const h=stat.hist[i];if(!h)return;if(RF)redoExit();clearTimeout(timer);RP={S,h,i,k:0,on:true,home:HOME};hideHome();resetView();
  S={id:'r'+Date.now(),cfg:{mode:'replay',variant:h.va},rule:h.ru,st:3,tell:-1,hand:h.h,board:[],deck:[],phase:'bet',turn:-1,cur:0,minR:0,sb:h.sb||10,bb:h.bb||20,dealer:h.dl??0,reveal:true,win:null,log:[],
    p:h.p.map((p,j)=>({n:j?p.n:'Você',who:p.w??Math.max(0,WHO.findIndex(w=>w.n===p.n)),av:p.av||'',chips:p.s??1500,cards:/stud|razz/.test(h.va)?p.c.slice(0,3):p.ini&&p.c.length?p.ini:p.c,bet:0,total:0,folded:false,out:!!p.o,say:''}))};
  $('menu').close();render();rpTick(900)}
const rpTick=ms=>{clearTimeout(timer);if(RP?.on)timer=setTimeout(rpStep,ms)};
function rpStep(){if(!RP)return;const{h}=RP,l=h.l[RP.k++];
  if(!l){if(S.phase==='end')return;S.lastPot=h.pot;S.phase='end';S.turn=-1;S.win={ids:h.w,amt:h.am||[],show:h.sh??h.d!=='Todos desistiram',desc:h.d,cards:h.wc||[],lo:h.lo};S.p.forEach((p,i)=>{p.bet=p.total=0;p.say='';if(h.p[i].e!==undefined)p.chips=h.p[i].e});h.w.forEach((i,k)=>{if(h.am)S.p[i].say='+'+fmt(h.am[k])});RP.on=false;return render()}
  if(l.b){S.p.forEach(p=>{p.bet=0;if(!p.folded)p.say=''});if(isDraw())S.p.forEach((p,i)=>{if(!p.folded)p.cards=h.p[i].hs?.[l.b-1]||h.p[i].c;S.st=l.b});else if(isStud()){S.st=l.b;S.p.forEach((p,i)=>p.cards=h.p[i].c.slice(0,p.folded?p.cards.length:l.b))}else S.board=h.b.slice(0,l.b);beep('card')}
  else{const p=S.p[l.i],d=Math.max(0,l.v-p.bet);p.chips-=d;p.bet+=d;p.total+=d;p.say=l.t;if(l.t==='desistiu')p.folded=true;else sayS(l.t)}
  S.turn=h.l[RP.k]?.i??-1;render();if(!l.b&&l.t!=='blind')bubble(l.i,l.t);rpTick(l.b?1500:l.t==='blind'?500:1200)}
function replayCtl(c){const e=S.phase==='end';$('app').className='';set(c,`<div class="row"><button class="big" data-a="Rx">Sair</button>${e?'':`<button class="big call" data-a="Rs">Próximo</button>`}<button class="big go" data-a="${e?'Rr':'Rp'}">${e?'Ver de novo':RP.on?'Pausar':'Continuar'}</button></div>`)}
function replayExit(){const r=RP;clearTimeout(timer);RP=null;resetView();S=r.S;theme();if(r.home)showHome();return r.i}
function replayBtn(a){if(a==='Rx'){const i=replayExit();render();return view('mao',i)}if(a==='Rr'){const i=replayExit();return replay(i)}
  if(a==='Rs'){RP.on=false;clearTimeout(timer);return rpStep()}RP.on=!RP.on;controls();rpTick(200)}

/* Gráfico das fichas: uma série, com leitura ao tocar */
function chart(v){if(!v||v.length<3)return'';const W=320,H=130,m=Math.max(...v)*1.12||1,x=i=>6+i*(W-12)/(v.length-1),y=n=>H-8-n/m*(H-26),pt=v.map((n,i)=>x(i).toFixed(1)+' '+y(n).toFixed(1)),pk=v.indexOf(Math.max(...v));
  return`<h3>Suas fichas, mão a mão</h3><div class="chart" data-v="${v.join()}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Começou com ${fmt(v[0])}, pico de ${fmt(v[pk])}, terminou com ${fmt(v.at(-1))}"><path d="M6 ${H-8}H${W-6}" stroke="#cbb8a4"/><path d="M6 ${y(v[0])}H${W-6}" stroke="#cbb8a4" stroke-dasharray="3 4"/><path d="M${pt.join('L')}L${W-6} ${H-8}L6 ${H-8}z" fill="#d3182d" opacity=".12"/><path d="M${pt.join('L')}" fill="none" stroke="#d3182d" stroke-width="2.500" stroke-linejoin="round"/><circle cx="${x(pk)}" cy="${y(v[pk])}" r="4.500" fill="#d3182d" stroke="#fffaf0" stroke-width="2"/><g class="cur" visibility="hidden"><path d="M0 4V${H-8}" stroke="#22161a"/><circle r="4.500" fill="#22161a" stroke="#fffaf0" stroke-width="2"/></g></svg><p class="rd">Pico de ${fmt(v[pk])} fichas${pk?` depois da mão ${pk}`:', no começo'}. Toque para ver cada mão.</p></div>`}
$('menu').addEventListener('pointermove',chartAt);$('menu').addEventListener('pointerdown',chartAt);
function chartAt(e){const c=e.target.closest('.chart');if(!c)return;const v=c.dataset.v.split(',').map(Number),b=c.firstChild.getBoundingClientRect(),i=Math.max(0,Math.min(v.length-1,Math.round(((e.clientX-b.left)/b.width*320-6)/308*(v.length-1)))),m=Math.max(...v)*1.12||1,g=c.querySelector('.cur');
  g.setAttribute('visibility','visible');g.setAttribute('transform',`translate(${6+i*308/(v.length-1)} 0)`);g.lastChild.setAttribute('cy',122-v[i]/m*104);c.querySelector('.rd').textContent=i?`Depois da mão ${i}: ${fmt(v[i])} fichas`:`Começo: ${fmt(v[0])} fichas`}

/* Treino: pagar ou desistir */
let TREI=null;
function spot(){const o=S;S={cfg:{variant:'holdem'}};try{for(let k=0;k<60;k++){const d=shuffle([...Array(52).keys()]),c=d.slice(0,2),b=d.slice(2,2+pick([3,3,4,5])),n=1+rnd(2),p=pick([100,150,200,300,400]),call=Math.round(p*pick([.33,.5,.75,1,1.5])/10)*10,e=equity(c,b,n,500),price=call/(p+call*2);if(Math.abs(e-price)>.08&&(k>40||(e>price)===(Math.random()<.5)))return TREI={c,b,n,p:p+call,call,e,price,h:describe(hand(c,b)),ans:null}}return TREI}finally{S=o}}
function answer(a){if(!TREI||TREI.ans)return;TREI.ans=a;TREI.ok=(a==='pagar')===(TREI.e>TREI.price);const t=stat.tr;t.n++;if(TREI.ok){t.ok++;t.run=(t.run||0)+1;t.best=Math.max(t.best||0,t.run);track('treino');if(t.run>=10)unlock('trei')}else t.run=0;stat.ts=Date.now();save();accSave()}
/* Mãos iniciais pela fórmula de Chen */
function chen(a,b,su){const v=r=>[1,1.5,2,2.5,3,3.5,4,4.5,5,6,7,8,10][r];if(a===b)return Math.max(5,v(a)*2);const g=a-b-1;let s=v(a)+(su?2:0)-[0,1,2,4][Math.min(g,3)]-(g>3?1:0);if(g<2&&a<10)s++;return Math.ceil(s)}
const POS={inicio:['Início',8],meio:['Meio',7],fim:['Fim',5]};
