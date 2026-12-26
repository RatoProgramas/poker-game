/* Truco em duplas, contra o computador. */
function newT4(ps){const w=shuffle(GENTE.slice()),o={k:'truco4',me:0,p:ps||[{n:opt.nick||'Você',who:0,av:opt.av,h:1},...w.slice(0,3).map(x=>({n:WHO[x].n,who:x}))],pt:[0,0],lead:rnd(4)};t4Deal(o);return o}
function t4Deal(o){const d=shuffle([...Array(52).keys()].filter(c=>c%13<6||c%13>8));o.h=[0,1,2,3].map(()=>d.splice(0,3));o.v=d.pop();const s=[0,1,2,3,4,5,9,10,11,12].sort((a,b)=>TV(a)-TV(b));o.m=s[(s.indexOf(o.v%13)+1)%10];o.val=1;o.by=-1;o.t=[null,null,null,null];o.r=[];o.lead=(o.lead+1)%4;o.first=o.turn=o.lead;o.ask=0;o.res='';o.sy=null;o.w=-1;o.ph='play';o.hn=(o.hn||0)+1;
  const e=o.pt.map(p=>p===11);if(e[0]!==e[1]){o.ph='onze';o.who4=t4Resp(o,e[0]?0:1)}}
// Quem responde pela dupla: uma pessoa, se houver
const t4Resp=(o,t,de=0)=>{const a=[1,2,3,4].map(k=>(de+k)%4).filter(i=>i%2===t);return a.find(i=>o.p[i].h)??a[0]};
const t4Pow=(o,i)=>{const s=o.h[i].map(c=>{const x=tSt(c,o.m);return x>=100?.86+(x-100)*.045:x/9*.68}).sort((a,b)=>b-a),r=o.r[0];return Math.max(0,Math.min(1,(s[0]||0)*.55+(s[1]??s[0]??.3)*.3+.1+(r===i%2?.2:r===1-i%2?-.16:0)))};
const t4Sy=(o,i,t)=>{o.sy={i,t,n:(o.sy?.n||0)+1};if(o.p[i].who)voice(o.p[i].who,/!$/.test(t)?'truco':'bet')};
function t4End(o,w,g,res){o.ph='end';o.w=w;o.pt[w]=Math.min(12,o.pt[w]+g);o.res=[res,w,g];o.fim=o.pt[w]>=12;if(o.fim)t4Fim(o,w)}
function t4Fim(o,w){const v=w===(o.me||0)%2;v?stat.tr4.v++:stat.tr4.d++;if(v){unlock('parc');confetti(50)}stat.ts=Date.now();save();accSave()}
// Aplica uma jogada, já conferida, de qualquer lugar da mesa
function t4Do(o,i,x){const t=i%2;
  if(o.ph==='onze'){if(i!==o.who4)return false;if(x==='correr')t4End(o,1-t,1,'corr');else if(x==='onze'){o.val=3;o.ph='play'}else return false;return true}
  if(o.ph==='ask'){if(i!==o.who4)return false;if(x==='correr'){t4Sy(o,i,'Corri.');t4End(o,1-t,o.val,'corr');return true}if(x==='aceita'){o.val=o.ask;o.by=1-t;o.ph='play';t4Sy(o,i,'Desce!');return true}
    if(x==='sobe'&&UPV[o.ask]){o.val=o.ask;o.ask=UPV[o.ask];t4Sy(o,i,TN[o.ask]+'!');o.who4=t4Resp(o,1-t,i);return true}return false}
  if(o.ph!=='play'||o.turn!==i||o.t[i]!==null)return false;
  if(x==='truco'){if(!UPV[o.val]||o.by===t||o.pt.some(p=>p===11))return false;o.ask=UPV[o.val];o.ph='ask';o.who4=t4Resp(o,1-t,i);t4Sy(o,i,TN[o.ask]+'!');return true}
  const k=x[0]==='c'?+x[1]:-1;if(!o.h[i][k]&&o.h[i][k]!==0)return false;o.t[i]=o.h[i].splice(k,1)[0];o.sy=null;if(o.t.every(c=>c!==null))o.ph='ver';else o.turn=(i+1)%4;return true}
function t4Vaza(o){const s=o.t.map(c=>tSt(c,o.m)),m=Math.max(...s),g=[0,1,2,3].filter(i=>s[i]===m),e=new Set(g.map(i=>i%2)).size>1,w=e?2:g[0]%2;o.r.push(w);if(!e)o.first=g.sort((a,b)=>(a-o.first+4)%4-(b-o.first+4)%4)[0];o.t=[null,null,null,null];o.turn=o.first;o.ph='play';const r=o.r,n=r.length;let z=null;
  if(n===2){if(r[0]===2)z=r[1]===2?null:r[1];else if(r[1]===2||r[0]===r[1])z=r[0]}else if(n===3)z=r[2]!==2?r[2]:r[0]!==2?r[0]:-1;if(z===-1){o.ph='end';o.w=-1;o.res=['emp',-1,0]}else if(z!==null)t4End(o,z,o.val,'mao')}
function t4Bot(o,i){const s=t4Pow(o,i),r=(Math.random()-.5)*.14;if(o.ph==='onze')return s>.42?'onze':'correr';if(o.ph==='ask'){const l={3:.38,6:.52,9:.62,12:.7}[o.ask];return s+r<l?'correr':UPV[o.ask]&&s+r>l+.3?'sobe':'aceita'}
  if(UPV[o.val]&&o.by!==i%2&&o.pt.every(p=>p<11)&&(s>.74&&Math.random()<.5||Math.random()<.025))return'truco';const h=o.h[i].map((c,k)=>[tSt(c,o.m),k]).sort((a,b)=>a[0]-b[0]),on=[0,1,2,3].filter(j=>o.t[j]!==null);if(!on.length)return'c'+h[o.r.length?h.length-1:Math.max(0,h.length-1-(Math.random()<.35?1:0))][1];
  const m=Math.max(...on.map(j=>tSt(o.t[j],o.m))),pa=on.some(j=>j%2===i%2&&tSt(o.t[j],o.m)===m)&&!on.some(j=>j%2!==i%2&&tSt(o.t[j],o.m)===m);if(pa&&(m>6||on.length===3))return'c'+h[0][1];const b=h.find(x=>x[0]>m);return'c'+(b||h[0])[1]}
// Conduz a mesa: computador joga, vaza é recolhida, estado é enviado
function t4Go(){const o=AR;if(o?.k!=='truco4')return;arDraw();if(o.ph==='ver')return later(()=>{t4Vaza(o);if(o.ph==='end')beep(o.w===o.me%2?'win':'tap');t4Go()},1500);
  if(o.ph==='end'){save();return}const i=o.ph==='play'?o.turn:o.who4;if(!o.p[i].h)later(()=>{t4Do(o,i,t4Bot(o,i));beep(o.ph==='ask'?'chip':'card');t4Go()},o.ph==='play'?900:1200);else beep('turn')}
const T4R={corr:['Sua dupla correu','A outra dupla correu'],mao:['Sua dupla ganhou a mão','A outra dupla ganhou a mão']};
function t4V(){const o=AR,me=o.me,tm=me%2,[a,b]=tm?[o.pt[1],o.pt[0]]:o.pt,at=o.ph==='ask'||o.ph==='onze',mine=o.ph==='play'&&o.turn===me,resp=at&&o.who4===me,up=UPV[o.val],can=mine&&up&&o.by!==tm&&a<11&&b<11,end=o.ph==='end',R=o.res;
  const st=(k,cl)=>{const i=(me+k)%4,p=o.p[i],on=(o.ph==='play'?o.turn:at?o.who4:-1)===i;return`<div class="t4s ${cl} ${on?'turn':''} ${end&&o.w>=0?o.w===i%2?'happy won':'sad':''}"><div class="t4f">${faceOf(p)}</div><b>${esc(p.n)}</b><i>${'<s></s>'.repeat(o.n?.[i]??o.h[i]?.length??0)}</i>${o.sy?.i===i?`<span class="asay">${esc(o.sy.t)}</span>`:''}</div>`},th=k=>{const c=o.t[(me+k)%4];return`<div class="t${k}">${c===null||c===undefined?'<div class="slot"></div>':card(c,'new')}</div>`};
  const msg=end?R[0]==='emp'?'Tudo empatado: ninguém pontua':o.fim?R[1]===tm?'Sua dupla venceu a partida!':'A outra dupla venceu a partida':T4R[R[0]][R[0]==='corr'?R[1]===tm?1:0:R[1]===tm?0:1]:'';
  return arTop('Truco em duplas',`${a} × ${b}`)+`<div class="t4">${st(2,'n')}${st(3,'l')}${st(1,'r')}<div class="t4c">${[0,1,2,3].map(th).join('')}</div><div class="t4v"><span>Manilha</span><b class="man">${rk(o.m)}</b><span>Vale ${o.val}</span></div><div class="t4w"><span>Vira</span>${card(o.v)}</div></div>
  <div class="trk" aria-label="Rodadas">${[0,1,2].map(i=>`<i class="${o.r[i]===undefined?'':o.r[i]===2?'e':o.r[i]===tm?'g':'b'}"></i>`).join('')}</div><p class="ares">${end?`<strong>${msg}</strong>`:at?`<strong>${o.ph==='onze'?'Mão de onze':TN[o.ask]+'!'}</strong>`:mine?'Sua vez: toque em uma carta':''}</p>
  <div class="acs hnd">${(o.h[me]||[]).map((c,i)=>`<button data-x="c${i}" ${mine?'':'disabled'} aria-label="Jogar">${card(c,tSt(c,o.m)>=100?'hit':'')}</button>`).join('')}</div><div class="actl">${resp?o.ph==='onze'?'<p class="asum">Jogar vale 3. Se correr, a outra dupla ganha 1.</p><div class="row"><button data-x="correr">Correr</button><button class="go2" data-x="onze">Jogar</button></div>':`<div class="row"><button data-x="correr">Correr</button>${UPV[o.ask]?`<button data-x="sobe">${TN[UPV[o.ask]]}!</button>`:''}<button class="go2" data-x="aceita">Aceitar</button></div>`:end?`<button class="go2" data-x="prox">${o.fim?'Nova partida':'Próxima mão'}</button>`:`<button class="go2" data-x="truco" ${can?'':'disabled'}>${TN[up]||'Truco'}!</button>`}</div>`}
function t4X(x){const o=AR;
  if(x==='prox'){if(o.ph!=='end')return;if(o.fim)AR=newT4(o.p);else t4Deal(o);beep('deal');return t4Go()}if(t4Do(o,o.me,x)){clearTimeout(arT);beep(x==='truco'||x==='sobe'?'chip':'card');t4Go()}}
Object.assign(ARK,{truco4:{n:()=>newT4(),v:t4V,g:t4X,c:'at',s:t4Go}});

V.trucor=(f=>()=>f().replace('Um contra um, até 12 pontos.','Até 12 pontos.').replace(/<button class="go"[^]*$/,'')+`<button class="go" data-m="jogo" data-i="truco">Um contra um</button><button class="go" style="margin-top:10px" data-m="jogo" data-i="truco4">Em duplas, com o computador</button><p class="note">Em duplas: ${stat.tr4.v} vencidas, ${stat.tr4.d} perdidas.</p>`)(V.trucor);
