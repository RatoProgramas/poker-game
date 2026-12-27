/* Regras do jogo e adversários. Sem nada de tela aqui. */
const R='23456789TJQKA',rk=r=>r===8?'10':R[r],fmt=n=>n.toLocaleString({en:'en-US',es:'es-AR'}[opt.lang]||'pt-BR');
const LV=[[10,20],[15,30],[25,50],[50,100],[75,150],[100,200],[200,400],[300,600],[500,1000],[1000,2000]];
// loose: paga mais; ag: agressividade; bl: blefe
const WHO=[{n:'Você'},{n:'Célia',loose:-.03,ag:.45,bl:.03},{n:'Tonhão',loose:.05,ag:.8,bl:.13},{n:'Bia',loose:0,ag:.65,bl:.09},{n:'Seu Nilo',loose:.09,ag:.25,bl:.02},
  {n:'Dandara',loose:-.01,ag:.75,bl:.07},{n:'Kenji',loose:-.04,ag:.6,bl:.05},{n:'Lurdes',loose:.07,ag:.4,bl:.1},{n:'Zeca',loose:.08,ag:.85,bl:.18},{n:'Vitória',loose:-.02,ag:.8,bl:.12},{n:'Barão',loose:0,ag:.85,bl:.14},
  {n:'Iara',loose:.02,ag:.55,bl:.08},{n:'Rafa',loose:.06,ag:.7,bl:.15},{n:'Duarte',loose:-.03,ag:.5,bl:.06}];
const GENTE=[1,2,3,4,5,6,7,8,11,12,13];
const NAMES=['Carta alta','Par','Dois pares','Trinca','Sequência','Flush','Full house','Quadra','Straight flush'];
// Carreira: h = conversa antes, o = conversa depois, em = desenho no feltro
const STAGES=[
 {n:'Bar do bairro',who:[4,8],chips:1000,lvl:0,felt:'verde',em:'<path d="M24 24h40v56H24zM64 36h14v28H64v-8h6V44h-6z"/><circle cx="32" cy="22" r="9"/><circle cx="46" cy="18" r="10"/><circle cx="58" cy="23" r="8"/>',h:[[4,'A taça do bar sumiu, sô. Trinta anos na prateleira!'],[8,'Um homem de cartola passou aqui ontem. Quer pista? Ganha da gente primeiro.']],o:[[4,'Você joga direitinho. O tal da cartola foi para o Clube da cidade.']]},
 {n:'Clube da cidade',who:[1,4,7],chips:1500,lvl:0,felt:'azul',em:'<path d="M10 82V46h16v36zM30 82V26h18v56zM52 82V36h14v46zM70 82V52h20v30zM36 14h6v12h-6z"/>',h:[[7,'Uma taça? Que luxo! Vi uma igualzinha no carro de um barão.'],[1,'Sente aqui, meu bem. Conversa boa é com cartas na mão.']],o:[[1,'Muito bem! Ele subiu a serra. Leve um casaco.']]},
 {n:'Cassino da serra',who:[2,3,5,7],chips:1500,lvl:1,felt:'vermelho',em:'<path d="M4 82l28-52 14 24 12-18 38 46zM32 30l-9 17 9-4 8 5z"/>',h:[[2,'AQUI É TONHÃO! Ninguém pergunta do Barão sem passar por mim.'],[3,'Calma, ele só late. Quem morde sou eu.']],o:[[3,'Tá bom, eu conto: ele só enfrenta quem vence o Circuito nacional.']]},
 {n:'Circuito nacional',who:[5,6,2,3],chips:2000,lvl:2,felt:'roxo',em:'<path d="M20 12h8v76h-8zM28 14q16-8 30 0t28 0v36q-14 8-28 0t-30 0z"/>',h:[[6,'Calculei suas chances. São baixas, mas não são zero.'],[5,'Bora ver se você aguenta o ritmo!']],o:[[5,'Mandou bem demais! A final é sua. Cuidado com a cartola.']]},
 {n:'Grande final',who:[9,6,5,10],chips:2500,lvl:2,felt:'preto',em:'<path d="M10 74 4 26l24 20 22-34 22 34 24-20-6 48zM12 80h76v8H12z"/>',h:[[10,'Então é você. A taça ficou ótima na minha estante.'],[9,'As cartas falaram de você. Não me contaram o final.']],o:[[10,'Ultraje! Leve a taça. Mas ela era de alguém antes do bar…'],[9,'O nome gravado embaixo não é o do Barão. Siga as pistas pelo mundo.']]},
 {n:'Lisboa',who:[7,4,9],chips:2000,lvl:1,felt:'oceano',em:'<path d="M4 70q46-60 92 0v12h-8V74q-38-44-76 0v8H4zM26 82V54h6v28zM47 82V44h6v38zM68 82V54h6v28z"/>',h:[[9,'Na base da taça há um nome gasto e uma data: Lisboa.'],[7,'Ai, adoro viagem! Vim junto, claro.']],o:[[9,'O dono do salão lembra: a campeã partiu de navio para Buenos Aires.']]},
 {n:'Buenos Aires',who:[5,8,3,2],chips:2000,lvl:1,felt:'noite',em:'<path d="M44 90V22l6-16 6 16v68zM8 90V60h14v30zM26 90V48h12v42zM62 90V44h14v46zM80 90V62h12v28z"/>',h:[[8,'Achei um cartaz antigo: "A Dama do Baralho, só esta noite".'],[5,'Dama? Então a taça era de uma mulher!']],o:[[8,'Atrás do cartaz tem um carimbo de Marrakech. Bora?']]},
 {n:'Marrakech',who:[6,9,10],chips:2500,lvl:2,felt:'dourado',em:'<path d="M12 88V46q0-10 12-22 12 12 12 22v42zM40 88V34q0-12 10-22 10 10 10 22v54zM64 88V46q0-10 12-22 12 12 12 22v42z"/>',h:[[10,'Não me olhe assim. Também quero saber quem me venceu em 1974.'],[6,'1974. Ela tinha um blefe em cada quatro mãos. Notável.']],o:[[10,'Ela venceu aqui e sumiu. A última carta veio de Kyoto.']]},
 {n:'Kyoto',who:[6,3,9,5],chips:2500,lvl:2,felt:'rosa',em:'<path d="M6 18q44 10 88 0v12H6zM14 40h72v9H14zM24 30h10v58H24zM66 30h10v58H66z"/>',h:[[6,'Minha avó jogou contra ela. Dizia que cheirava a bolo de fubá.'],[3,'Bolo de fubá? Espera aí. Eu conheço esse cheiro.']],o:[[3,'Volta para o bar. Agora. Você não vai acreditar.']]},
 {n:'De volta ao bar',who:[1,10,9,6],chips:3000,lvl:2,felt:'jade',em:'<path d="M20 12h60v10h12q0 28-22 32-6 12-14 14v8h14v12H30V76h14v-8q-8-2-14-14Q8 50 8 22h12z"/>',h:[[1,'Demorou, hein? Sim, a Dama do Baralho era eu. Era, não: sou.'],[1,'Deixei a taça no bar para alguém vir atrás dela. Agora ganhe de mim.']],o:[[1,'Que orgulho! A taça é sua. E o bolo está no forno.']]}];
const RULE={dois:['Dois é curinga','Todo 2 vale a carta que você precisar.'],extra:['Carta extra','Cada um recebe 3 cartas.'],inverso:['Mundo invertido','No confronto, a pior mão ganha o pote.'],figuras:['Sem figuras','O baralho está sem J, Q e K.'],espia:['Espiadinha','Cada rival mostra uma carta.'],premio:['Pote premiado','Quem ganhar leva mais 5 blinds do banco.'],dobro:['Blinds em dobro','As apostas começam maiores.']};
let S,opt={lvl:1,hint:false,snd:true,mus:false,vc:1,vr:1,eco:false,conv:true,ms:true,hud:'',tmp:0,dv:true,itv:true,amb:true,cheia:true,coach:false,four:false,felt:'vermelho',back:'azul',chip:'classica',nick:'',av:'',big:false,hand:'centro',voz:true,vib:true,gest:true,lang:'pt',decks:[],bri:true,fav:[],tst:null,deck:'classico',d3:true,noite:0,fala:false,espia:false,arr:true,cen:'auto',txt:0,dalt:false,rap:true,dr:true,prof:false,pula:false,aut:false,mesas:[],pac:null,spn:1,vida:true},stat={g:0,w:0};
// Dificuldade das mesas a dois: na partida final, sempre a maior
const nvl=()=>AR?.mst?2:opt.lvl;
const STAT0={tq:{},g:0,w:0,h:0,hw:0,pot:0,best:null,bt:0,bw:0,dec:0,good:0,ach:{},hist:[],car:0,day:{},free:0,mem:{sd:0,bl:0,f:0,ff:0},var:{},tr:{n:0,ok:0,best:0},star:0,wk:{k:'',p:{},d:{}},ts:0,riv:{},est:{m:0,v:0,r:0,a:0,c:0,s:0,w:0},lic:{},pz:{run:0,best:0,d:'',a:''},sob:0,bj:{c:1000,n:0},tru:{v:0,d:0},tr4:{v:0,d:0},pif:{v:0,d:0},bur:{v:0,d:0},cash:{b:2000,top:2000,open:0,n:0},erros:[],trof:{},sem:{},esc:{v:0,d:0},pac:{v:0,n:0},tra:{v:0,d:0},bu4:{v:0,d:0},sue:{v:0,d:0},cop:{v:0,d:0},pfe:{v:0,d:0},mau:{v:0,d:0},rel:{v:0,d:0},bis:{v:0,d:0},tut:{v:0,d:0},dom:{v:0,d:0},gen:{v:0,d:0},spi:{v:0,n:0,top:0},fre:{v:0,n:0,top:0},pir:{v:0,n:0,top:0},yuk:{v:0,n:0,top:0},noi:{t:null,v:0,n:0},avt:{r:null,best:0,v:0,n:0},tri:{v:0,n:0,top:0},gin:{v:0,d:0},can:{v:0,d:0},crp:{v:0,d:0},tb:{n:0,b:0},nv:{r:1000,m:1000,n:0,h:{}},sr:{k:'',st:0,t:0,v:0},jor:{r:null,best:0,v:0,n:0},vm:{d:{}},cam:{t:null,v:0,n:0},pd:{},bau:{n:0,p:0,ab:{}},rv:{n:0,ok:0},cal:{},cap:{},pr:{d:0},sala:{p:{},w:'vinho'},fig:{v:{},c:{}},alb:{n:0,d:{},dia:'',pg:{}}};
const rnd=n=>Math.floor(Math.random()*n);
function seeded(str){let h=1779033703;for(const c of str){h=Math.imul(h^c.charCodeAt(0),3432918353);h=h<<13|h>>>19}
  return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,f=Math.random){for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

const vr=()=>S?.cfg?.variant||'holdem',isShort=()=>vr()==='short',isOm=()=>vr()[0]==='o',isRazz=()=>vr()==='razz',isBad=()=>vr()==='badugi',isPine=()=>vr()==='pineapple',isLow=()=>isRazz()||isBad(),isStud=()=>vr()==='stud'||isRazz(),isHL=()=>vr()==='omahahl',isDraw=()=>vr()==='draw'||isBad(),nTr=()=>isBad()?3:1;
const deckOf=()=>[...Array(52).keys()].filter(c=>(!isShort()||c%13>=4)&&!(S?.rule==='figuras'&&c%13>8&&c%13<12));
const straight=m=>{for(let h=12;h>=4;h--)if((m>>(h-4)&31)===31)return h;if(isShort())return(m&0x10f0)===0x10f0?7:-1;return(m&0x100f)===0x100f?3:-1};
// carta 0..51: valor = c%13, naipe = c/13. Retorna nota comparável das 5 melhores.
const mk=(cat,k)=>{let v=cat;for(let i=0;i<5;i++)v=v*14+(k[i]===undefined?0:k[i]+1);return v};
const tops=(mask,q,a=-1,b=-1)=>{const o=[];for(let r=12;r>=0&&o.length<q;r--)if(mask>>r&1&&r!==a&&r!==b)o.push(r);return o};
const bits=x=>{let n=0;for(;x;x&=x-1)n++;return n};
// Regra "dois é curinga": completa a melhor mão com os 2
function wild(cs){const n=new Array(13).fill(0),sm=[0,0,0,0];let m=0,w=0;for(const c of cs){const r=c%13;if(!r){w++;continue}n[r]++;m|=1<<r;sm[c/13|0]|=1<<r}
  if(!w)return score0(cs);const st=q=>{for(let h=12;h>=3;h--)if(5-bits(q&(h>3?31<<(h-4):0x100f))<=w)return h;return-1};
  const f=sm.map(st),bf=Math.max(...f);if(bf>=0)return mk(8,[bf]);
  for(let r=12;r>0;r--)if(n[r]+w>=4)return mk(7,[r,...tops(m,1,r)]);
  const P=[];for(let r=12;r>0;r--)if(n[r]>1)P.push(r);if(P.length>1)return mk(6,[P[0],P[1]]);
  let fl=-1;for(const q of sm)if(bits(q)+w>=5){let z=q,k=w;for(let r=12;r>0&&k;r--)if(!(z>>r&1)){z|=1<<r;k--}fl=Math.max(fl,mk(5,tops(z,5)))}if(fl>=0)return fl;
  const h=st(m);if(h>=0)return mk(4,[h]);const hi=P.length?P[0]:tops(m,1)[0]??12;
  return w>1||P.length?mk(3,[hi,...tops(m,2,hi)]):mk(1,[hi,...tops(m,3,hi)])}
const score=cs=>S?.rule==='dois'?wild(cs):score0(cs);
function score0(cs){
  const n=new Array(13).fill(0),sm=[0,0,0,0],sc=[0,0,0,0];let m=0;
  for(const c of cs){const r=c%13,s=c/13|0;n[r]++;m|=1<<r;sm[s]|=1<<r;sc[s]++}
  const f=sc.findIndex(x=>x>4),sh=isShort();
  if(f>=0){const h=straight(sm[f]);if(h>=0)return mk(8,[h])}
  const g=[[],[],[],[],[]];for(let r=12;r>=0;r--)g[n[r]].push(r);
  if(g[4].length)return mk(7,[g[4][0],...tops(m,1,g[4][0])]);
  if(sh&&f>=0)return mk(6,tops(sm[f],5)); // no Short Deck o flush vale mais que o full house
  if(g[3].length&&(g[3].length>1||g[2].length))return mk(sh?5:6,[g[3][0],Math.max(g[3][1]??-1,g[2][0]??-1)]);
  if(f>=0)return mk(5,tops(sm[f],5));
  const h=straight(m);if(h>=0)return mk(4,[h]);
  if(g[3].length)return mk(3,[g[3][0],...tops(m,2,g[3][0])]);
  if(g[2].length>1)return mk(2,[g[2][0],g[2][1],...tops(m,1,g[2][0],g[2][1])]);
  if(g[2].length)return mk(1,[g[2][0],...tops(m,3,g[2][0])]);
  return mk(0,tops(m,5));
}
const P42=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],TR={3:[[0,1,2]],4:[[0,1,2],[0,1,3],[0,2,3],[1,2,3]],5:[]};
for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++)TR[5].push([a,b,c]);
// Omaha: exatamente 2 cartas da mão + 3 da mesa
function omaha(h,b,cb){let best=-1;for(const[x,y]of P42)for(const t of b.length>2?TR[b.length]:[[]]){const q=[h[x],h[y],...t.map(i=>b[i])],v=score(q);if(v>best){best=v;cb&&cb(q)}}return best}
// Omaha Hi-Lo: mão baixa com 5 cartas diferentes até o 8; nota maior = mão mais baixa, 0 = não tem
const lowR=c=>c%13===12?0:c%13+1;
function low(h,b){let z=0;if(b.length<3)return 0;const B=TR[b.length].map(t=>{let m=0;for(const i of t){const r=lowR(b[i]);if(r>7||m>>r&1)return 0;m|=1<<r}return m}).filter(Boolean);if(!B.length)return 0;
  for(const[x,y]of P42){const p=lowR(h[x]),q=lowR(h[y]);if(p>7||q>7||p===q)continue;const m=1<<p|1<<q;for(const t of B)if(!(m&t))z=Math.max(z,256-(m|t))}return z}
const lowTxt=v=>{const m=256-v,o=[];for(let r=7;r>=0;r--)if(m>>r&1)o.push(r?rk(r-1):'A');return o.join(' ')};
// Badugi: vale o maior grupo sem repetir valor nem naipe, e a carta alta mais baixa
const BB=14**4,RB=14**5,RZ=1e7;
function badS(h){let b=0,bs=[];for(let m=1;m<1<<h.length;m++){let r=0,s=0,ok=1,n=0;for(let i=0;i<h.length&&ok;i++)if(m>>i&1){const a=1<<lowR(h[i]),c=1<<(h[i]/13|0);if(r&a||s&c)ok=0;r|=a;s|=c;n++}if(!ok)continue;let x=0,k=0;for(let q=12;q>=0;q--)if(r>>q&1){x=x*14+q+1;k++}for(;k<4;k++)x*=14;const v=n*BB+BB-1-x;if(v>b){b=v;bs=h.filter((_,i)=>m>>i&1)}}return[b,bs]}
const badV=h=>badS(h)[0];
// Razz: a melhor mão é A 2 3 4 5; sequência e flush não contam, pares atrapalham
function razzK(cs){const n=new Array(13).fill(0);for(const c of cs)n[lowR(c)]++;const g=[];for(let r=0;r<13;r++)if(n[r])g.push([n[r],r]);g.sort((a,b)=>b[0]-a[0]||b[1]-a[1]);const p=g.map(x=>x[0]).join('');let k={2:1,3:3,4:7}[p[0]]||0;if(p[0]==='2'&&p[1]==='2')k=2;if(p[0]==='3'&&p[1]>='2')k=6;let v=k,q=0;for(const[,r]of g){v=v*14+r+1;q++}for(;q<5;q++)v*=14;return v}
function razzS(h){const d=[],u=new Set();for(const c of h.slice().sort((a,b)=>lowR(a)-lowR(b)))if(!u.has(lowR(c))){u.add(lowR(c));d.push(c)}if(d.length>4||h.length<6){const c=d.length>4?d.slice(0,5):h;return[RZ-razzK(c),c]}
  let b=0,bs=h;const go=(i,a)=>{if(a.length===5){const v=RZ-razzK(a);if(v>b){b=v;bs=a}return}for(let j=i;j<=h.length-5+a.length;j++)go(j+1,[...a,h[j]])};go(0,[]);return[b,bs]}
const razzV=h=>razzS(h)[0];
const lowN=r=>r?rk(r-1):'A';
function lowD(v){const d=[];let x=isBad()?BB-1-v%BB:RZ-v;const n=isBad()?4:5;for(let i=0;i<n;i++){d.unshift(x%14-1);x=Math.floor(x/14)}const L=d.filter(r=>r>=0);if(isBad()){const k=Math.floor(v/BB);return k<1?'':['','Uma carta','Duas cartas','Três cartas','Badugi'][k]+': '+L.map(lowN).join(' ')}
  return x?['','Par','Dois pares','Trinca','','','Full house','Quadra'][x]+' de '+lowN(L[0]):'Baixa: '+L.map(lowN).join(' ')}
const ups=p=>p.cards.slice(2,6);
const INV=6e6,un=v=>S?.rule==='inverso'?INV-v:v;
const hand=(h,b)=>isBad()?badV(h):isRazz()?razzV(h):h.length===4&&isOm()?omaha(h,b):un(score([...h,...b]));
const cat=v=>isLow()?0:cat0(un(v));
function cat0(v){for(let i=0;i<5;i++)v=Math.floor(v/14);return isShort()&&(v===5||v===6)?11-v:v}
function describe(v){if(isLow())return lowD(v);v=un(v);const k=cat0(v),d=[];for(let i=0;i<5;i++){d.unshift(v%14-1);v=Math.floor(v/14)}
  const a=rk(d[0]),b=d[1]>=0?rk(d[1]):'';
  if(k===8&&d[0]===12)return'Royal flush';
  return NAMES[k]+[` ${a}`,` de ${a}`,`, ${a} e ${b}`,` de ${a}`,` até ${a}`,`, ${a} alto`,`, ${a} com ${b}`,` de ${a}`,` até ${a}`][k]}
function best5(h,b){if(isBad())return badS(h)[1];if(isRazz())return razzS(h)[1];if(h.length===4&&isOm()){let r;omaha(h,b,q=>r=q);return r}
  let cs=[...h,...b];const t=score(cs);while(cs.length>5){const k=cs.findIndex((_,i)=>score(cs.filter((_,j)=>j!==i))===t);if(k<0)break;cs=cs.filter((_,j)=>j!==k)}return cs}

const pot=()=>S.p.reduce((a,p)=>a+p.total,0),live=()=>S.p.filter(p=>!p.out&&!p.folded),able=()=>live().filter(p=>p.chips>0);
const nextIn=(i,f)=>{const n=S.p.length;for(let k=1;k<=n;k++){const j=(i+k)%n;if(f(S.p[j]))return j}return -1};
const ally=i=>!!S.cfg.team&&i%2===0,sameTeam=()=>S.cfg.team&&new Set(S.p.flatMap((p,i)=>p.out||p.folded?[]:[i%2])).size===1,holes=()=>isBad()?4:isPine()?S.st?2:3:isDraw()?5:isOm()?4:isStud()||S.rule==='extra'?3:2;
const daily=()=>S.cfg.mode==='desafio';
const EXTRA=['Marta','Otávio','Jussara','Beto','Irene','Caio','Neide','Raul','Sônia','Téo'];
const seat=(w,chips,n)=>({n:n||WHO[w].n,who:w,chips,cards:[],bet:0,total:0,folded:false,out:false,acted:false,seen:0,say:''});
// cfg: mode torneio|livre|carreira|desafio|tutorial|online, variant, chips, pace (mãos por nível), who, lvl, seed
function makeGame(cfg){cfg={mode:'torneio',variant:'holdem',chips:1500,pace:8,n:4,...cfg};
  const who=cfg.who||shuffle(GENTE.slice()).slice(0,cfg.n);
  S={id:Date.now()+rnd(1e6),cfg,ch:[cfg.mine||cfg.chips],errs:[],p:[seat(0,cfg.mine||cfg.chips),...who.map(w=>seat(w,cfg.chips))],hand:0,board:[],deck:[],phase:'idle',buys:1};
  S.dealer=cfg.mode==='tutorial'?S.p.length-1:cfg.seed?0:rnd(S.p.length);
  if(cfg.mode==='multi'){const ns=[...WHO.slice(1).map((w,i)=>[i+1,w.n]),...EXTRA.map((n,i)=>[i+1,n])].filter(x=>!S.p.some(p=>p.n===x[1]));S.total=20;S.field=shuffle(ns).slice(0,15).map(([w,n])=>({w,n,c:cfg.chips}))}
  newHand()}
// Outras mesas do torneio grande: uma mão simulada por mesa, só com trocas de fichas
function otherTables(){const f=shuffle(S.field),bb=level()[1];for(let i=0;i<f.length;i+=5){const t=f.slice(i,i+5);if(t.length<2)break;const[a,b]=shuffle(t),x=Math.random(),v=Math.min(a.c,b.c,Math.round(bb*(x<.6?1+x*4:x<.93?4+x*14:1e4)/5)*5);a.c+=v;b.c-=v}S.field=f.filter(p=>p.c>0)}
const fixed=()=>S.cfg.mode==='livre'||S.cfg.mode==='treinom'||daily()||S.cfg.mode==='tutorial';
const level=()=>S.cfg.mode==='mesa'||S.cfg.bl!==undefined&&!S.cfg.lv&&S.cfg.mode!=='cash'?LV[Math.min(9,S.cfg.bl+(S.cfg.pace?(S.hand-1)/S.cfg.pace|0:0))]:S.cfg.lv?S.cfg.lv:S.cfg.mode==='sobrev'?LV[Math.min(9,Math.max((S.nv||0)/3,(S.hand-1)/12)|0)]:fixed()?LV[0]:LV[Math.min(LV.length-1,(S.hand-1)/S.cfg.pace|0)];
function pay(p,x){x=Math.min(x,p.chips);p.chips-=x;p.bet+=x;p.total+=x}
function newHand(){
  S.st=0;if(['evento','mesa','jornada','mundo','pronto'].includes(S.cfg.mode))S.rule=S.cfg.rule||null;if(S.cfg.mode==='treinom')S.p.forEach(p=>{if(p.chips<S.bb*4)p.chips=S.cfg.chips});
  if(S.cfg.mode==='livre'||S.cfg.mode==='cash')S.p.forEach((p,i)=>{if(i&&p.chips<=0){const on=S.p.map(q=>q.who);S.p[i]=seat(shuffle(GENTE.filter(w=>!on.includes(w)))[0],S.cfg.chips)}});
  if(S.cfg.mode==='sobrev'){S.p.forEach((p,i)=>{if(i&&p.chips<=0){S.nv=(S.nv||0)+1;const on=S.p.map(q=>q.who);S.p[i]=seat(shuffle([...GENTE,...(S.nv>4?[9,10]:[])].filter(w=>!on.includes(w)))[0],800+S.nv*200)}});S.cfg.lvl=(S.nv||0)<3?0:S.nv<7?1:2}
  if(S.cfg.mode==='curinga'){const ks=Object.keys(RULE).filter(k=>k!==S.rule);S.rule=S.nextRule||shuffle(ks)[0];S.nextRule=null}
  if(S.field&&S.hand){otherTables();S.p.forEach((p,i)=>{if(i&&p.chips<=0&&S.field.length){const q=S.field.pop();S.p[i]=seat(q.w,q.c,q.n)}})}
  S.hand++;S.board=[];S.deck=shuffle(deckOf(),S.cfg.seed?seeded(S.cfg.seed+'#'+S.hand):Math.random);
  S.reveal=false;S.win=null;S.raises=0;S.log=[];S.agg=-1;S.weak=-1;S.hRaise=S.hBluff=false;S.dv=0;S.b0=S.b1=null;S.mos=false;S.p.forEach(p=>p.vis=false);
  if(S.cfg.stack)S.deck=[...S.cfg.stack].reverse();
  S.full=[...S.deck].reverse();S.tell=-1;S.vp=S.pr=false;const q=holes();
  // o lugar vazio também recebe, para o desafio do dia ter as mesmas cartas para todos
  for(const p of S.p){const c=S.deck.splice(-q).reverse();p.out=p.chips<=0;p.cards=p.out?[]:c;p.bet=p.total=p.seen=0;p.folded=p.acted=false;p.say='';p.c0=p.chips}
  const on=p=>!p.out;S.dealer=nextIn(S.dealer,on);
  const [a,b]=level().map(x=>S.rule==='dobro'?x*2:x),hu=S.p.filter(on).length===2,sb=hu?S.dealer:nextIn(S.dealer,on),bb=nextIn(sb,on);
  if(isStud())return studOpen(a,b);
  S.sb=a;S.bb=b;for(const[i,x]of[[sb,a],[bb,b]]){pay(S.p[i],x);S.p[i].say='blind';S.log.push({i,t:'blind',v:S.p[i].bet})}
  // Ante: todos deixam um pouco no pote. Straddle: quem fala depois do big blind abre a aposta com dois blinds.
  if(S.cfg.ante){S.ant=Math.max(5,Math.round(b/40)*5);for(const p of S.p)if(!p.out){const x=Math.min(S.ant,p.chips);p.chips-=x;p.total+=x}}else S.ant=0;
  S.cur=b;S.minR=b;let vez=bb;if(S.cfg.str&&S.p.filter(on).length>2){const k=nextIn(bb,p=>!p.out&&p.chips>b*2);if(k>=0&&k!==sb&&k!==bb){const p=S.p[k];pay(p,b*2);p.say='straddle';S.log.push({i:k,t:'blind',v:p.bet});S.cur=b*2;vez=k}}
  S.phase='bet';S.turn=vez;advance();
}
// Seven Card Stud: todos pagam uma entrada e a menor carta aberta começa
function studOpen(a,b){S.sb=a;S.bb=b;S.st=3;S.ante=Math.max(1,Math.round(b/20)*5||Math.round(b/4));let lo=-1,w=1e9;S.p.forEach((p,i)=>{if(p.out)return;const x=Math.min(S.ante,p.chips);p.chips-=x;p.total+=x;const c=p.cards[2],v=isRazz()?-(lowR(c)*4+[3,1,2,0][c/13|0]):c%13*4+[3,1,2,0][c/13|0];if(p.chips&&v<w){w=v;lo=i}});
  S.cur=0;S.minR=b;S.phase='bet';if(lo<0){S.reveal=true;S.phase='deal';S.turn=-1;return}
  const p=S.p[lo];pay(p,a);p.say='blind';p.acted=true;S.log.push({i:lo,t:'blind',v:p.bet});S.cur=p.bet;S.minR=Math.max(1,b-S.cur);p.seen=S.cur;S.turn=lo;advance()}
const studFirst=()=>{let j=0,w=-1;S.p.forEach((p,i)=>{if(p.out||p.folded)return;const v=isRazz()?razzV(ups(p)):score0(ups(p));if(v>w){w=v;j=i}});return j};
function needs(p){if(p.out||p.folded||!p.chips)return false;
  if(able().length===1&&p.bet>=Math.max(...live().filter(q=>q!==p).map(q=>q.bet)))return false;
  return !p.acted||p.bet<S.cur}
function advance(){if(live().length===1)return finish();
  if(sameTeam()){S.reveal=true;S.phase='deal';S.turn=-1;return}
  const j=nextIn(S.turn,needs);S.turn=j;S.phase=j<0?'deal':'bet'}
function legal(i){const p=S.p[i],call=Math.max(0,Math.min(p.chips,S.cur-p.bet)),all=p.bet+p.chips;
  const max=isOm()||isStud()||isBad()?Math.min(all,S.cur+pot()+call):all; // Omaha é com limite do pote
  const can=max>S.cur&&(!p.acted||S.cur-p.seen>=S.minR)&&able().some(q=>q!==p);
  return{call,max,all,can,min:Math.min(max,S.cur+S.minR)}}
function act(type,to){const i=S.turn,p=S.p[i],L=legal(i);
  if(type==='raise'&&!L.can)type='call';
  if(type==='fold'){p.folded=true;p.say='desistiu'}
  else if(type==='raise'){to=Math.max(L.min,Math.min(L.max,Math.round(to)));const first=S.cur===0,d=to-S.cur;
    if(d>=S.minR)S.minR=d;pay(p,to-p.bet);S.cur=to;S.raises++;S.agg=i;p.say=p.chips?(first?'apostou':'aumentou'):'all-in'}
  else{pay(p,L.call);p.say=!p.chips?'all-in':L.call?'pagou':'passou'}
  S.log.push({i,t:p.say,v:p.bet});p.acted=true;p.seen=S.cur;advance();return p.say}
function street(){
  if(isDraw()||isPine()&&!S.st&&S.board.length===3)return trocaAbre();
  if(isStud()?S.st>6:S.board.length===5){if(S.dv===2&&!S.b1){S.b1=S.board;S.board=S.b0.slice();S.phase='deal';S.turn=-1;return}return finish()}
  for(const p of S.p){p.bet=p.seen=0;p.acted=false;if(!p.folded&&p.chips)p.say=''}
  S.cur=0;S.minR=S.bb;S.raises=0;S.agg=-1;S.deck.pop();
  if(isStud()){S.st++;for(let k=1;k<=S.p.length;k++){const p=S.p[(S.dealer+k)%S.p.length];if(!p.out&&!p.folded)p.cards.push(S.deck.pop())}S.log.push({b:S.st})}
  else{for(let k=S.board.length?1:3;k--;)S.board.push(S.deck.pop());if(!S.b1)S.log.push({b:S.board.length})}
  if(able().length<2||sameTeam()){S.reveal=true;S.phase='deal';S.turn=-1}else{S.turn=isStud()?(studFirst()-1+S.p.length)%S.p.length:S.dealer;advance()}
}
function finish(){
  const n=S.p.length,L=live(),t=S.p.map(p=>p.total).sort((a,b)=>b-a),top=S.p.find(p=>p.total===t[0]);
  if(t[0]>t[1]){top.total-=t[0]-t[1];top.chips+=t[0]-t[1]}
  const won={},show=L.length>1,sm=b=>new Map(L.map(p=>[p,show?hand(p.cards,b):1])),sc=sm(S.board),s1=S.b1&&show?sm(S.b1):null,r1={};
  const lo=show&&isHL()?new Map(L.map(p=>[p,low(p.cards,S.board)])):null;let prev=0,hb,LO=null;
  for(const lv of [...new Set(S.p.map(p=>p.total))].filter(x=>x>0).sort((a,b)=>a-b)){
    const amt=S.p.reduce((a,p)=>a+Math.max(0,Math.min(p.total,lv)-prev),0);
    const el=L.filter(p=>p.total>=lv),pool=el.length?el:L,m=Math.max(...pool.map(p=>sc.get(p)));
    const give=(f,amt)=>{const w=[];for(let k=1;k<=n;k++){const p=S.p[(S.dealer+k)%n];if(pool.includes(p)&&f(p))w.push(p)}
      w.forEach((p,k)=>{const x=Math.floor(amt/w.length)+(k<amt%w.length?1:0),i=S.p.indexOf(p);won[i]=(won[i]||0)+x})};
    const lm=lo?Math.max(...pool.map(p=>lo.get(p))):0,half=lm?Math.floor(amt/2):0;if(half){give(p=>lo.get(p)===lm,half);if(!prev)LO={ids:S.p.map((p,i)=>i).filter(i=>pool.includes(S.p[i])&&lo.get(S.p[i])===lm),d:lowTxt(lm)}}
    if(s1){const m1=Math.max(...pool.map(p=>s1.get(p))),a1=Math.ceil(amt/2);give(p=>s1.get(p)===m1,a1);give(p=>sc.get(p)===m,amt-a1);if(!r1.r)r1.r=[[s1,m1],[sc,m]].map(([s,x])=>({ids:S.p.map((p,i)=>i).filter(i=>pool.includes(S.p[i])&&s.get(S.p[i])===x),d:describe(x)}))}else give(p=>sc.get(p)===m,amt-half);if(!hb)hb=pool.find(p=>sc.get(p)===m);prev=lv}
  for(const i in won)S.p[i].chips+=won[i];
  const ids=Object.keys(won).map(Number).sort((a,b)=>won[b]-won[a]),b=S.p[ids[0]];
  const ko=S.p.filter(p=>!p.out&&p.chips<=0).length;S.bonus=0;
  if(S.cfg.ko&&ko){S.bonus=ko*Math.round(S.cfg.chips/25)*5;b.chips+=S.bonus}
  if(S.rule==='premio'){S.bonus+=S.bb*5;b.chips+=S.bb*5}
  S.lastPot=pot();S.reveal=show;S.phase='end';S.turn=-1;
  S.win={ids,amt:ids.map(i=>won[i]),show,desc:show?describe(sc.get(hb)):'',cards:show?best5(hb.cards,S.board):[]};if(LO)S.win.lo=LO;if(r1.r)S.win.r=r1.r;
  for(const p of S.p){p.bet=0;p.total=0;if(!p.folded)p.say=''}
  for(const i of ids)S.p[i].say='+'+fmt(won[i]);
}
/* Adversários: só usam as próprias cartas, a mesa e o que você já mostrou */
// Stud: conta com as cartas abertas de todos
function studEq(i,sims){const me=S.p[i],O=S.p.filter((p,j)=>j!==i&&!p.out&&!p.folded),seen=new Set(me.cards);S.p.forEach((p,j)=>{if(j!==i&&!p.out)ups(p).forEach(c=>seen.add(c))});const d=deckOf().filter(c=>!seen.has(c)),U=O.map(ups),k=7-me.cards.length,need=k+U.reduce((a,u)=>a+7-u.length,0);let w=0;
  for(let s=0;s<sims;s++){for(let q=0;q<need;q++){const j=q+rnd(d.length-q),t=d[q];d[q]=d[j];d[j]=t}const m=hand([...me.cards,...d.slice(0,k)],[]);let x=k,tie=1;for(const u of U){const n=7-u.length,v=hand([...u,...d.slice(x,x+n)],[]);x+=n;if(v>m){tie=0;break}if(v===m)tie++}if(tie)w+=1/tie}return w/sims}
const eqOf=(i,opp,sims)=>isBad()?badEq(i,sims):isDraw()?drawEq(i,sims):isStud()?studEq(i,sims):equity(S.p[i].cards,S.board,opp,sims);
function equity(cards,board,opp,sims){
  const used=new Set([...cards,...board]),d=deckOf().filter(c=>!used.has(c)),q=cards.length,k=5-board.length,need=k+q*opp;let w=0;
  if(q===4&&isOm())sims=Math.max(40,sims*.3|0);
  for(let s=0;s<sims;s++){
    for(let i=0;i<need;i++){const j=i+rnd(d.length-i),t=d[i];d[i]=d[j];d[j]=t}
    const b=[...board,...d.slice(0,k)],me=hand(cards,b),L=isHL(),ml=L?low(cards,b):0;let tie=1,lt=ml?1:0,al=ml;
    for(let o=0;o<opp;o++){const h=d.slice(k+q*o,k+q*o+q),v=hand(h,b);if(L){const z=low(h,b);al=Math.max(al,z);if(z>ml)lt=0;else if(z&&z===ml&&lt)lt++}if(v>me){tie=0;if(!L)break}if(v===me&&tie)tie++}
    w+=(tie?1/tie:0)*(al?.5:1)+(lt?.5/lt:0)}
  return w/sims}
function think(i){
  const p=S.p[i],w=WHO[p.who]||WHO[3],L=legal(i),opp=live().length-1,P=pot(),pre=isStud()?S.st<4:isDraw()?S.st<nTr():!S.board.length,sh=1/(opp+1),x=Math.random(),lvl=S.cfg.lvl??opt.lvl;
  if(S.cfg.mode==='tutorial')return['call'];
  let eq=eqOf(i,opp,[80,200,400][lvl])+(Math.random()-.5)*[.16,.07,.02][lvl];
  const size=()=>{const f=.45+Math.random()*.45;let to=pre?S.cur*(2.2+Math.random()):S.cur+f*(P+L.call);
    to=Math.round(to/5)*5;return to>L.all*.7?L.max:to};
  // memória: quem blefa muito é mais pago; quem foge muito é mais pressionado
  const M=stat.mem,mem=S.cfg.mode!=='online'&&M&&!S.p[0].folded&&!S.p[0].out;
  const I=mem?img(p.who):null,flee=mem?Math.max(.6,Math.min(1.8,1+((I.m>7?I.fl:(M.ff+3)/(M.f+6))-.5)*1.8)):1;
  if(mem&&S.agg===0&&L.call)eq+=((I.n>2?I.bl:(M.bl+1)/(M.sd+4))-.25)*(I.n>2?[.2,.45,.55][lvl]:.3);
  const Q=S.p[0].folded||S.p[0].out||!mem?{w:0,foge:0,solto:0,agr:0}:leitura(),qf=Q.w*[.3,1,1.3][lvl],am=mem?amOf(p.who):0,ti=p.ti?1:0,K=humorR(i);
  if(S.agg===0&&L.call)eq+=qf*(Q.solto*.12+Q.agr*.12)+(am<-10?.015:0);eq+=ti*.05;
  const ag=w.ag*[.6,.95,1.1][lvl]*(am<-10&&opp<3?1.12:1)+ti*.12+(p.cf?.08:0)+K.a,bl=K.b*w.bl*[.4,1,1.3][lvl]*flee*Math.max(.25,1+qf*Q.foge*2.4)*(am>10&&opp<2?.55:1)*(p.cf?1.9:1)+ti*.04,strong=eq>sh+(1-sh)*.27;
  if(K.k==='curto'&&pre&&!isStud()&&!isDraw()&&L.can&&eq>sh*(S.raises?1.55:1.22)&&x<.9)return['raise',L.max];
  if(!L.call){if(L.can&&strong&&x<ag+.1)return['raise',size()];return L.can&&x<bl*(opp<3?1.4:.6)?['raise',size(),'blefe']:['call']}
  const odds=L.call/(P+L.call),press=Math.min(1,L.call/Math.max(1,P-L.call)),big=L.call/(p.chips||1);
  if(S.cfg.team&&S.agg>=0&&S.agg%2===i%2)eq-=.08;eq-=[.03,.09,.12][lvl]*press*(pre?big:1)*(S.cur>S.bb?1:0);
  const good=sh+(1-sh)*(S.raises>1?.52:S.raises?.4:pre?.13:.35);
  if(L.can&&eq>good&&x<ag&&(S.raises<4||eq>.75))return['raise',size()];
  if(L.can&&x<bl*.4&&big<.2&&S.raises<2)return['raise',size(),'blefe'];
  const margin=(big>.4?.03:pre?-.07:-.01)+K.m*(.4+big);
  return eq>odds+margin-w.loose*(big>.4?.5:1)-[.05,0,0][lvl]?['call']:['fold']}
