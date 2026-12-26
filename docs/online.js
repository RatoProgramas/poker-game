/* Mesa online: o anfitrião roda a partida e envia o estado; as cartas de cada um vão cifradas só para ele. */
let COPA=null;const Net={room:null,lobby:[],n:0};
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),ub=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const EC={name:'ECDH',namedCurve:'P-256'},clean=(t,n=12)=>String(t??'').replace(/[^\p{L}\p{N} ._-]/gu,'').trim().slice(0,n);
const int=(x,a=0,b=1e7)=>Math.max(a,Math.min(b,Math.round(+x)||0)),okCard=c=>Number.isInteger(c)&&c>=0&&c<52;
const SAYS=['blind','desistiu','passou','pagou','apostou','aumentou','all-in'];
const semTk=()=>!NET?.tk;function netReady(){return Net.room?Promise.resolve(Net.room):Net.wait??=netOpen().finally(()=>Net.wait=null)}
async function netOpen(){if(!window.claude?.use||!globalThis.crypto?.subtle)return null;
  const r=await Promise.race([claude.use('room'),new Promise(f=>setTimeout(f,12000))]);if(!r)return null;Net.room=r;
  r.onPeers(c=>{Net.n=c.peers.filter(p=>p.kind==='viewer').length;pingScan(c.peers);Net.lobby=c.peers.filter(p=>!p.sameTab&&p.presence?.mesa).map(p=>({code:clean(p.presence.mesa,4),nick:clean(p.presence.nick)||'Alguém',n:int(p.presence.n,1,5)}));netView()},()=>{Net.room=null;netView()});return r}
const netView=()=>{if(menuOpen()&&$('view').dataset.v==='amigos')view('amigos')};
const aes=(priv,pub)=>crypto.subtle.importKey('raw',ub(pub),EC,false,[]).then(k=>crypto.subtle.deriveKey({name:'ECDH',public:k},priv,{name:'AES-GCM',length:256},false,['encrypt','decrypt']));
async function netEnter(code,host,quiet,sp){const lob=await netReady();if(!lob)return'indisponivel';
  let room;try{room=await lob.join('mesa-'+code.toLowerCase())}catch(e){return e.code==='not_permitted'?'proibido':'falha'}
  const kp=await crypto.subtle.generateKey(EC,false,['deriveKey']),pk=b64(await crypto.subtle.exportKey('raw',kp.publicKey));
  const saved=S;clearTimeout(timer);
  NET={role:host?'host':'guest',room,code,kp,pk,saved,peers:[],on:false,seq:0,send:netSend,finish:netFinish,score:{},rx:{}};
  room.presence(host?{h:1,pk,nick:opt.nick,av:opt.av}:{pk,nick:opt.nick,av:opt.av,...(sp?{sp:1}:{})});
  if(host&&!quiet)lob.presence({mesa:code,nick:opt.nick,n:1});
  room.onPeers(c=>{if(NET?.room!==room)return;const old=NET.peers;NET.peers=c.peers;rxScan(c.peers);(NET.role==='host'?hostPeers:guestPeers)(c.peers,old)},()=>netLeave('A conexão com a mesa caiu.'));
  return'ok'}
function netLeave(msg){const n=NET;if(!n)return;clearTimeout(timer);clearTimeout(n.gone);NET=null;$('rx').hidden=true;n.room.leave().catch(()=>{});Net.room?.presence({mesa:null,n:null,nick:null}).catch(()=>{});
  if(n.tk)shutArc();resetView();S=n.saved;theme();save();showHome();if(msg)toast(msg);view(n.copa&&COPA?'copa':'amigos')}
const guests=()=>NET.peers.filter(p=>!p.sameTab&&p.kind==='viewer'&&typeof p.presence?.pk==='string'&&!p.presence.sp),olham=()=>NET?.peers.filter(p=>p.kind==='viewer'&&p.presence?.sp).length||0;
function hostPeers(ps){const here=new Map(guests().map(p=>[p.peer,p]));if(NET.tk)return AR?.k==='truco4'?tkPeers():cgPeers();if(NET.copa){if(!NET.on&&here.has(NET.copa.op))return hostStart({variant:'holdem',chips:1000,pace:4,n:1,bots:false})}else Net.room?.presence({n:1+Math.min(4,here.size)});
  if(!NET.on)return netView();let ch=false;
  for(const p of S.p.slice(1)){if(!p.pid)continue;
    if(p.human&&!here.has(p.pid)){p.human=false;ch=true;toast(p.n+' saiu; o computador joga no lugar.')}
    if(!p.human&&p.by){const b=[...here.values()].find(x=>x.by===p.by&&!S.p.some(q=>q!==p&&q.pid===x.peer));if(b){p.human=true;p.pid=b.peer;ch=true;toast(p.n+' voltou.')}}}
  if(ch&&!NET.over)return next();
  const p=S.p[S.turn],a=p?.human&&here.get(p.pid)?.presence.a;
  if(a&&S.phase==='bet'&&S.turn>0&&a.s===NET.seq&&['fold','call','raise'].includes(a.t)){go([a.t,int(a.to)])}}
function hostStart(o){const g=(NET.copa?guests().filter(p=>p.peer===NET.copa.op):guests()).slice(0,o.team?3:4),bots=o.team?3-g.length:o.bots?Math.max(0,o.n-g.length):0;if(!g.length&&!bots)return;
  hideHome();resetView();const all=shuffle([...GENTE,9,10]);
  makeGame({mode:'online',team:!!o.team,variant:/stud|draw/.test(o.variant)?'holdem':o.variant,chips:o.chips,pace:o.pace,lvl:opt.lvl,who:all.slice(0,g.length+bots)});
  S.p[0].n=opt.nick;S.p[0].who=0;const used=new Set([opt.nick.toLowerCase()]);
  g.forEach((x,i)=>{const p=S.p[i+1];let n=clean(x.presence.nick)||'Convidado';while(used.has(n.toLowerCase()))n=n.slice(0,10)+(1+rnd(9));used.add(n.toLowerCase());p.n=n;p.human=true;p.pid=x.peer;p.by=x.by;p.av=okAv(x.presence.av)});S.p[0].av=opt.av;NET.over=false;NET.enc={};
  NET.on=true;theme();$('menu').close();beep('deal');next()}
let chain=Promise.resolve();
function publish(){if(NET?.role!=='host'||!NET.on||NET.tk)return;NET.seq++;const n=NET,q=n.seq;
  const g={q,id:S.id,h:S.hand,b:S.board,ph:S.phase,tu:S.turn,cu:S.cur,mr:S.minR,ra:S.raises,sb:S.sb,bb:S.bb,d:S.dealer,rv:S.reveal?1:0,lp:S.lastPot||0,w:S.win,la:S.last||null,ov:n.over?1:0,sc:Object.entries(n.score).slice(0,8),bn:S.bonus||0,v:vr(),tm:S.cfg.team?1:0,pc:S.cfg.pace,ch:S.cfg.chips,
    p:S.p.map((p,i)=>({n:p.n,v:i?p.av||'':opt.av,w:p.who,id:i?p.human?p.pid:'':'host',c:p.chips,b:p.bet,t:p.total,f:p.folded?1:0,o:p.out?1:0,a:p.acted?1:0,s:p.seen,y:p.say,k:S.reveal&&!p.folded&&!p.out?p.cards:0}))};
  const priv=S.p.filter(p=>p.human&&p.cards.length).map(p=>[p.pid,p.cards.slice()]),hk=S.id+'|'+S.hand;
  chain=chain.then(async()=>{if(NET!==n)return;const e={};n.enc??={};
    for(const[id,c]of priv){const key=hk+id;if(!n.enc[key]){const pk=n.peers.find(p=>p.peer===id)?.presence?.pk;if(!pk)continue;try{const iv=crypto.getRandomValues(new Uint8Array(12));
        n.enc[key]=b64(iv)+'.'+b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},await aes(n.kp.privateKey,pk),new TextEncoder().encode(JSON.stringify([hk,c]))))}catch(x){continue}}e[id]=n.enc[key]}
    if(NET===n&&n.seq===q)await n.room.presence({g,e})}).catch(()=>{})}
function netFinish(){if(NET.role==='host'){if(!NET.over){const ws=S.cfg.team?S.p.filter((_,i)=>i%2===(won()?0:1)):S.p.filter(p=>p.chips>0).slice(0,1);for(const{n:w}of ws)NET.score[w]=(NET.score[w]||0)+1}NET.over=true;publish();clearTimeout(timer)}copaDone();netPts();view('fim')}
function netPts(){if(S.spec||NET.paid===S.id)return;NET.paid=S.id;if(won()&&S.p.some((p,i)=>i&&p.pid)){pts(15);clog('online',1);stat.ts=Date.now();save();accSave()}}
function hostAgain(){NET.on=false;NET.over=false;NET.enc={};S=NET.saved;NET.room.presence({g:null,e:null}).catch(()=>{});view('amigos')}
function netSend(t,to){NET.room.presence({a:{s:NET.seq,t,to:to||0}}).catch(()=>toast('Não foi possível enviar. Tente de novo.'));S.turn=-2;raising=false;render()}
// Tudo que chega do anfitrião é conferido antes de ir para a tela
async function guestPeers(ps){const n=NET,h=n.hostId?ps.find(p=>p.peer===n.hostId):ps.find(p=>p.presence?.h===1&&!p.sameTab);
  if(!h){if(!n.hostId)return netView();if(!n.on||n.over)return netLeave('O anfitrião fechou a mesa.');
    if(n.tk)return netLeave('O anfitrião fechou a mesa.');if(!n.gone){toast('O anfitrião caiu. Procurando outro…');n.gone=setTimeout(()=>elect(n),4000)}return}
  if(n.hostId&&h.presence.h!==1)return;clearTimeout(n.gone);n.gone=0;
  n.hostId=h.peer;n.hostNick=clean(h.presence.nick);const g=h.presence.g;if(h.presence.tk)return(h.presence.tk.g?cgGuest:tkGuest)(h.presence.tk,h,ps);if(n.tk){n.tk=0;n.on=false;shutArc();showHome();return view('amigos')}
  if(!g){if(n.on){n.on=false;S=n.saved;view('amigos')}else netView();return}
  if(g.q===n.seq&&n.on)return;const my=ps.find(p=>p.sameTab)?.peer;
  if(!Array.isArray(g.p)||g.p.length<2||g.p.length>5)return;const pos=g.p.findIndex(p=>p?.id===my),spec=pos<0,at=Math.max(0,pos);n.over=!!g.ov;n.score=Object.fromEntries((Array.isArray(g.sc)?g.sc:[]).slice(0,8).map(x=>[clean(x?.[0])||'?',int(x?.[1],0,999)]));
  const hk=int(g.id,0,1e15)+'|'+int(g.h);let mine=n.cards?.[0]===hk?n.cards[1]:null;
  if(!mine&&h.presence.e?.[my]){try{const[iv,ct]=String(h.presence.e[my]).split('.');const[k,c]=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub(iv)},await aes(n.kp.privateKey,h.presence.pk),ub(ct))));if(k===hk&&c.every(okCard)){mine=c;n.cards=[hk,c]}}catch(e){}}
  if(NET!==n||g.q<n.seq&&n.on)return;const first=!n.on;n.on=true;n.seq=g.q;
  const N=g.p.length,ro=i=>Number.isInteger(i)&&i>=0&&i<N?(i-at+N)%N:-1,old=S,cards=a=>Array.isArray(a)?a.filter(okCard).slice(0,5):[];
  if(first){hideHome();resetView()}
  S={spec,bonus:int(g.bn),id:int(g.id,0,1e15),cfg:{mode:'online',team:!!g.tm&&g.p.length===4,variant:['holdem','omaha','short','omahahl'].includes(g.v)?g.v:'holdem',pace:int(g.pc,1,50),chips:int(g.ch)},hand:int(g.h,1),board:cards(g.b),deck:[],phase:['bet','deal','end'].includes(g.ph)?g.ph:'deal',turn:ro(g.tu),cur:int(g.cu),minR:int(g.mr),raises:int(g.ra),sb:int(g.sb),bb:int(g.bb,1),dealer:ro(g.d),reveal:!!g.rv,lastPot:int(g.lp),log:first||old.hand!==g.h?[]:old.log,counted:first?0:old.counted,buys:1,weak:-1,
    win:g.w&&g.ph==='end'&&Array.isArray(g.w.ids)?{ids:g.w.ids.map(ro).filter(i=>i>=0),amt:(g.w.amt||[]).map(x=>int(x)),show:!!g.w.show,desc:clean(g.w.desc,40),cards:cards(g.w.cards),lo:g.w.lo&&Array.isArray(g.w.lo.ids)?{ids:g.w.lo.ids.map(ro).filter(i=>i>=0),d:clean(g.w.lo.d,14)}:undefined}:null,
    p:Array.from({length:N},(_,i)=>{const p=g.p[(i+at)%N]||{};return{n:clean(p.n)||'Jogador',who:int(p.w,0,13),av:okAv(p.v),pid:p.id==='host'?n.hostId:clean(p.id,64),chips:int(p.c),bet:int(p.b),total:int(p.t),folded:!!p.f,out:!!p.o,acted:!!p.a,seen:int(p.s),say:SAYS.includes(p.y)?p.y:/^\+[\d.,]+$/.test(p.y)?p.y:'',cards:i||spec?cards(p.k):p.o?[]:mine||cards(p.k),c0:0}})};
  if(S.phase==='end'&&!S.win?.ids.length)return;
  if(S.dealer<0)S.dealer=0;for(let i=0;i<N;i++)S.p[i].c0=S.hand===old?.hand&&!first?old.p[i]?.c0??S.p[i].chips:S.p[i].chips+S.p[i].total;
  const l=g.la;if(l&&l.n!==n.last){n.last=l.n;const i=ro(l.i);if(!first&&i>=0&&SAYS.includes(l.t)){S.log.push({i,t:l.t,v:S.p[i].bet});if(i)setTimeout(()=>bubble(i,l.t));sayS(l.t)}}
  if(!first&&S.board.length>old.board?.length){S.log.push({b:S.board.length});beep('card')}
  if(first){theme();$('menu').close()}else if(menuOpen()&&$('view').dataset.v==='fim'&&!g.ov)$('menu').close();
  next();if(g.ov&&!(menuOpen()&&$('view').dataset.v==='fim'))setTimeout(()=>{if(NET===n){copaDone();netPts();view('fim')}},1500)}
async function openTable(){const c=[...Array(4)].map(()=>'ABCDEFGHJKMNPQRSTUVXZ'[rnd(21)]).join('');const r=await netEnter(c,true);if(r==='ok')NET.publish=publish;return r}

/* Ranking compartilhado (precisa de permissão para gravar) */
const Rank={rows:null,st:''};
let store;const openStore=()=>{if(!store){store=dbOpen();store.then(o=>{if(!o.db)store=null})}return store};
const dbOpen=async()=>{const db=window.claude?.use?await Promise.race([claude.use('db'),new Promise(f=>setTimeout(()=>f(null),15000))]):null;if(!db)return{};const u=await claude.use('user');return{db,id:u?await u.id():null}};
async function rankLoad(){if(!Rank.db){Rank.st='Carregando…';const o=await openStore();Rank.db=o.db;Rank.id=o.id;
    if(!Rank.db){Rank.st='O ranking só funciona no link do jogo, com a conta do Claude conectada.';return rankView()}
    Rank.db.collection('ranking').limit(200).onSnapshot(s=>{Rank.st='';Rank.rows=s.docs.map(d=>{const x=d.data()||{};return{id:d.id,n:clean(x.n)||'Jogador',w:int(x.w),g:int(x.g),c:int(x.c,0,10),d:/^\d{4}-\d\d-\d\d$/.test(x.d)?x.d:'',s:int(x.s),l:okLg(x.l),k:okK(x.k),kn:clean(x.kn,16)||'Clube',kh:okH(x.kh),mm:okMm(x.mm),mh:okMh(x.mh),vt:okVt(x.vt)}});mmScan();rankView()},()=>{Rank.st='Não foi possível abrir o ranking agora.';rankView()});
    setTimeout(()=>{if(!Rank.rows&&Rank.st==='Carregando…'){Rank.st='O ranking não respondeu ainda.';rankView()}},10000)}}
const rankView=()=>{const v=$('view').dataset.v;if(menuOpen()&&(v==='ranking'||(v==='clube'||v==='maosem')&&!document.activeElement?.matches('#view input')))view(v,Acc.i)};
async function rankSend(){if(!Rank.db||!Rank.id)return'sem';const d=today(),s=stat.day[d]?.s;
  try{await Rank.db.doc('ranking/'+Rank.id).set({n:opt.nick,w:stat.w,g:stat.g,c:stat.car,d:s!=null?d:'',s:s??0,l:stat.lg,...(stat.clube?{k:stat.clube.c,kn:stat.clube.n,kh:(stat.clube.h||[]).map(x=>x),mh:stat.mh,vt:stat.vt,...(stat.mm?.me?{mm:{t:stat.mm.t,c:stat.mm.c}}:{})}:{})});return'ok'}catch(e){return e.code==='invalid_argument'?'proibido':'falha'}}

/* O anfitrião caiu: os que restam escolhem o mesmo substituto (menor código) e a mão é refeita */
function elect(n){if(NET!==n)return;n.gone=0;const here=new Set(n.peers.map(p=>p.peer)),my=n.peers.find(p=>p.sameTab)?.peer,c=S.p.map(p=>p.pid).filter(p=>p&&p!==n.hostId&&here.has(p)).sort()[0];
  if(!c)return netLeave('O anfitrião fechou a mesa.');n.hostId=c;
  if(c!==my){n.gone=setTimeout(()=>NET===n&&n.role==='guest'&&netLeave('A partida não pôde continuar.'),12000);return}
  n.role='host';n.publish=publish;n.enc={};n.seq+=5;const ended=S.phase==='end';
  S.cfg={...S.cfg,lvl:opt.lvl};S.last={i:-1,t:'',n:(n.last||0)+1};S.p[0].n=opt.nick;S.spec=false;
  S.p.forEach((p,i)=>{if(!ended)p.chips+=p.total;p.total=p.bet=0;p.by=n.peers.find(x=>x.peer===p.pid)?.by||p.by;p.human=!!i&&here.has(p.pid);if(i&&!p.who)p.who=3});
  n.room.presence({h:1,a:null}).catch(()=>{});Net.room?.presence({mesa:n.code,nick:opt.nick,n:1}).catch(()=>{});
  toast('Agora você é o anfitrião. A mão foi refeita.');if(over())return netFinish();newHand();if($('menu').open)$('menu').close();next()}

/* Reações */
const IC={coracao:'<use href="#s1" fill="#e0243c"/>',coroa:'<path d="M3 19 1.500 7l6 5L12 4l4.500 8 6-5L21 19z" fill="#f0b429"/>',fogo:'<path d="M12 1q1 5 5 8 4 4 2 9-2 5-7 5t-7-5q-2-5 2-9 0 3 2 4 2-6 3-12z" fill="#f2682a"/><path d="M12 12q4 4 3 7-1 3-3 3t-3-3q-1-3 3-7z" fill="#ffd257"/>',gota:'<path d="M12 1q9 12 7 17-2 5-7 5t-7-5q-2-5 7-17z" fill="#3a9cd6"/>'};
const RX=['Boa!','Que sorte!','Isso é blefe!','Vamos lá!','Bem jogado','Ai…','*coracao','*coroa','*fogo','*gota'];
const rxH=k=>RX[k][0]==='*'?`<svg viewBox="0 0 24 24" role="img" aria-label="${RX[k].slice(1)}">${IC[RX[k].slice(1)]}</svg>`:RX[k];
function rxShow(i,k){const f=i?$('p'+i)?.querySelector('.face'):$('h1');if(!f)return;f.querySelector('.rxp')?.remove();const e=document.createElement('div');e.className='rxp'+(RX[k][0]==='*'?' st1':'');e.innerHTML=rxH(k);f.append(e);setTimeout(()=>e.remove(),2800);beep('tap')}
let rxScan=function(ps){for(const p of ps){const r=p.presence?.rx;if(p.sameTab||!r||!Number.isInteger(r.k)||!RX[r.k])continue;const old=NET.rx[p.peer];NET.rx[p.peer]=r.n;if(old===r.n||!NET.on)continue;const i=S.p.findIndex(q=>q.pid===p.peer);if(i>=0)rxShow(i,r.k)}};
$('rxB').onclick=()=>{const b=$('rx');b.hidden=!b.hidden;b.innerHTML=RX.map((_,k)=>`<button data-k="${k}">${rxH(k)}</button>`).join('')};
let rxT=0;$('rx').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||!NET)return;$('rx').hidden=true;if(Date.now()-rxT<1500)return;rxT=Date.now();const k=+b.dataset.k;NET.room.presence({rx:{n:rxT,k}}).catch(()=>{});if(!S.spec)rxShow(0,k)};

/* Diagnóstico de conexão */
const Diag={};
function pingScan(ps){const me=ps.find(p=>p.sameTab)?.peer;for(const p of ps){if(p.sameTab)continue;const q=p.presence?.ping,a=p.presence?.pong;
  if(q&&Net['q'+p.peer]!==q){Net['q'+p.peer]=q;Net.room?.presence({pong:{to:p.peer,t:q}}).catch(()=>{})}
  if(a&&a.to===me&&a.t===Diag.t&&!Diag.ms){Diag.ms=Date.now()-a.t;diagView()}}}
const diagView=()=>{if(menuOpen()&&$('view').dataset.v==='teste')view('teste')};
async function diagRun(){for(const k in Diag)delete Diag[k];Diag.run=1;diagView();Diag.tela=innerWidth+' × '+innerHeight;Diag.cripto=!!globalThis.crypto?.subtle;
  Diag.fps=await new Promise(r=>{let n=0;const t0=performance.now(),f=t=>{n++;t-t0<1000?requestAnimationFrame(f):r(Math.round(n*1000/(t-t0)))};requestAnimationFrame(f);setTimeout(()=>r(n),2500)});diagView();
  const r=await netReady();Diag.sala=!!r;if(r){Diag.t=Date.now();r.presence({ping:Diag.t}).catch(()=>{Diag.sala=false})}
  const o=await openStore();Diag.conta=!!o.db;await new Promise(f=>setTimeout(f,2500));Diag.gente=Net.n;Diag.run=0;diagView()}
