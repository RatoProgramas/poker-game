/* Gestos: mãos que se mexem no duelo, um cacoete por rival, trajes, estampas do avatar e conversa entre eles. */

/* ---------- Mãos ---------- */
// Braço com o cotovelo na mesa e a ponta dos dedos em (x, y). Serve para o corpo inteiro e para o rosto pequeno.
const gBraco=(x,y,M,A,K,H,nu,ex=-4,ey=85,tr=0)=>{const dx=x-ex,dy=y-ey,d=Math.hypot(dx,dy),u=dx/d,v=dy/d,wx=x-u*11,wy=y-v*11,n=(px,py,k)=>`${(px-v*k).toFixed(1)} ${(py+u*k).toFixed(1)}`,q=(a,b)=>[ex+(wx-ex)*a+(-v)*b,ey+(wy-ey)*a+u*b].map(t=>t.toFixed(1)).join(' '),g=Math.atan2(dy,dx)*180/Math.PI+90;
  return(tr?'':zP('10 54 1 57 -4 63.500 -10 83 -8 91 3 89 9 71 13 62',zE(M,.05))+zP('10 54 1 57 -4 63.500 -10 83 -3 82 4 66',zC(M,.13)))
   +zP([n(ex,ey,-6.500),q(-.12,-4),q(-.12,4),n(ex,ey,6.500),n(wx,wy,4.300),n(wx,wy,-4.300)].join(' '),A)+zP([q(-.12,4),n(ex,ey,6.500),n(wx,wy,4.300),n(wx,wy,.6),n(ex,ey,1)].join(' '),zE(A,.2))
   +(nu?'':zP([q(.86,-5),q(.86,5),q(1.02,5),q(1.02,-5)].join(' '),K)+zP([q(.86,.6),q(.86,5),q(1.02,5),q(1.02,.6)].join(' '),zE(K,.18)))
   +`<g class="mx"><g transform="translate(${wx.toFixed(1)} ${wy.toFixed(1)}) rotate(${g.toFixed(0)})">${zP('-4 1 -5.800 -5 -4.300 -10 .5 -12.500 4.500 -10.500 5.600 -5 4 1',H)}${zP('1 1 1.200 -6 2.500 -11.600 4.500 -10.500 5.600 -5 4 1',zE(H,.17))}${zL('M-2.400 -11.200v5M.6 -12v5.500M3.200 -11v4.500',zE(H,.42),.9)}${zP('-5.800 -5 -7.600 -7.500 -6.200 -9.200 -3.600 -5.500',zC(H,.1))}</g></g>`};
// Ponta dos dedos de cada cacoete
const GPT={1:[19,33],3:[15,33],4:[12,22],5:[14,45],6:[31,46],7:[31,61],8:[15,35],9:[29,13],10:[25,43],11:[17,22],12:[12,36],13:[30,56],14:[17,43],15:[29,59],16:[22,20],17:[26,23]};
Object.assign(TELL,{1:['oculos','Ajeita os óculos'],2:['dedos','Batuca os dedos na mesa'],3:['cabelo','Mexe no cabelo'],4:['chapeu','Segura a aba do chapéu'],5:['tranca','Enrola uma trança'],6:['boca','Cobre a boca com a mão'],7:['colar','Mexe no pingente do colar'],8:['orelha','Coça a orelha'],9:['joia','Toca na joia do turbante'],10:['bigode','Torce o bigode'],11:['flor','Arruma a flor do cabelo'],12:['fone','Aperta o fone no ouvido'],13:['barba','Alisa a barba'],14:['brinco','Mexe no brinco'],15:['gravata','Ajeita a gravata'],16:['voo','Ajeita os óculos de voo'],17:['testa','Enxuga a testa']});
const gFicha=(x,y,n,c)=>Array.from({length:n},(_,i)=>`<ellipse cx="${x}" cy="${y-i*2.600+1.600}" rx="7" ry="3" fill="${zE(c,.45)}"/><ellipse cx="${x}" cy="${y-i*2.600}" rx="7" ry="3" fill="${c}"/><ellipse cx="${x}" cy="${y-i*2.600}" rx="4" ry="1.600" fill="none" stroke="#fff6e4" stroke-width=".9"/>`).join('');
// Poses a mais do corpo inteiro. Cada uma só aparece com a classe certa no rosto ou no lugar.
function gPoses(I,larg,o){const{M,A,A2,K,K2,H,H2,M2,nu}=o,T=GPT[I],b=(x,y)=>gBraco(x,y,M,A,K,H,nu);
  const cruz=zP('10 54 1 57 -4 63.500 -10 83 -2 88 9 71 13 62',zE(M,.05))+zP('10 54 1 57 -4 63.500 -10 83 -3 82 4 66',zC(M,.13))+zP('54 54 63 57 68 63.500 74 83 66 88 55 71 51 62',M2)
    +zP('74 78 73 89 62 91 22 80 14 80 13 71 20 68 62 79',A2)+zP('73 89 62 91 22 80 22 76 64 86 74 84',zE(A2,.2))+zP('22 68.800 13 70 9.500 74 12 80 22 80.500',H2)
    +zP('-10 78 -9 89 2 91 44 79 43 67.500 2 79',A)+zP('-9 89 2 91 44 79 43.700 75 0 86 -10 84',zE(A,.2))+(nu?'':zP('36 69.500 43 67.500 44 79 37.500 81',K)+zP('37 77 43.700 75 44 79 37.500 81',zE(K,.18)))+zP('43 68 51 66.500 55.500 69.500 55 75 51 78 44 78.800',H)+zP('55 74 51 78 44 78.800 43.800 75.500',zE(H,.17))+zL('M50 69.500l5 .8M50 72.500l5 .3',zE(H,.42),.9);
  return`<g class="cg gq" display="none">${larg(b(28,50.500))}</g>${T?`<g class="cg gt" display="none">${larg(b(...T))}</g>`:''}<g class="cg gx" display="none">${larg(cruz)}</g><g class="cg ge" display="none">${gFicha(25,91,3,'#d3243c')+gFicha(39,91,4,'#2a6fb5')+gFicha(32,95,3,'#efb233')}</g>`}
// No rosto pequeno, a mão entra pela borda de baixo
function gMao(w){const m=/data-c="([^"]+)"/.exec(FACES[w]||''),T=GPT[w];if(!m)return'';const[sk,sh,c]=m[1].split(','),{p=zC(c,.3),nu=0,m:M=c}=CORPO[w]||{},d=T?gBraco(T[0],Math.min(T[1],49.500),M,nu?sk:M,p,sk,nu,T[0]>24?8:3,84,1):[13,45].map((x,i)=>`<g class="mx" style="--k:${i}">${zP(`${x-7} 66 ${x-7} 47 ${x-4} 43 ${x+4} 43 ${x+7} 47 ${x+7} 66`,i?sh:sk)}${zL(`M${x-3} 43.500v6M${x} 43v6.500M${x+3} 43.500v6`,zE(i?sh:sk,.42),1)}</g>`).join('');
  return`<svg class="gsv" viewBox="0 0 64 64" aria-hidden="true"><g clip-path="url(#pfr)">${d}</g></svg>`}
document.querySelector('svg defs').insertAdjacentHTML('beforeend','<clipPath id="pfr"><circle cx="32" cy="32" r="32"/></clipPath><clipPath id="cot"><path d="M32 48 23 49.500 9 54.500 3 60 8 70 13.500 82 13 99 51 99 50.500 82 56 70 61 60 55 54.500 41 49.500z"/></clipPath><clipPath id="cop"><path d="M32 48 23 49.500 9 54.500 3.500 61 1 74 63 74 60.500 61 55 54.500 41 49.500z"/></clipPath>');
build=(f=>()=>{f();S.p.forEach((p,i)=>{if(i&&isChar(p)&&!p.av){const e=$('p'+i)?.querySelector('.face>svg');if(e&&!e.classList.contains('corpo'))e.insertAdjacentHTML('afterend',gMao(p.who))}})})(build);

/* Um gesto passageiro no duelo. Quem já tem um gesto na tela não recebe outro. */
const GES=['gq1','gx1','ge1','go1x'];
function gesto(i,k,ms=2200){const f=i>0&&$('p'+i)?.querySelector('.face');if(!f||RM||opt.eco||!f.querySelector('.corpo'))return;f.classList.remove(...GES);void f.offsetWidth;f.classList.add(k);clearTimeout(f._g);f._g=setTimeout(()=>f.classList.remove(k),ms)}
react=(f=>(i,t)=>{f(i,t);if(i>0&&/^(apostou|aumentou|all-in|pagou)$/.test(t)&&S.tell!==i)gesto(i,'ge1',1300)})(react);
render=(f=>(...a)=>{const r=f(...a);if(S.p.length!==2||RP)return r;const k=S.id+'|'+S.hand+'|'+S.board.length+'|'+S.turn+'|'+S.log.length;if(S.gk===k)return r;S.gk=k;
  if(S.phase==='bet'&&S.turn===1&&S.tell!==1&&S.cur>S.p[1].bet&&Math.random()<.45)gesto(1,'gq1',2600);
  else if(S.turn===0&&!S.p[1].folded&&!S.reveal&&Math.random()<.3)setTimeout(()=>S.turn===0&&S.tell!==1&&gesto(1,'go1x',1900),700+rnd(1200));return r})(render);
onEnd=(f=>()=>{const n=S.counted!==S.hand;f();if(n&&S.p.length===2&&!S.win.ids.includes(1)&&S.lastPot>=S.bb*3)setTimeout(()=>S.phase==='end'&&gesto(1,'gx1',6000),S.win.show?1300:700)})(onEnd);

/* ---------- Avatar de corpo inteiro ---------- */
AVN[6][0]='Traje';AVN.push(['Estampa',8],['Detalhe',8]);
AVL.est={5:'m50',6:3,7:'#10'};AVL.det={4:'m50',5:2,6:'torn',7:'c1'};
AVQ.est=['Sem estampa','Listras deitadas','Listras em pé','Xadrez','Pontinhos','Losangos','Naipes','Raio'];AVQ.det=['Sem detalhe','Corrente','Pérolas','Cachecol','Gravata','Suspensório','Medalha','Estrela de xerife'];
const gEst=(k,c)=>{const e=zE(c,.4),l=zC(c,.38),R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');return['',R(6,i=>zP(`0 ${54+i*8} 64 ${54+i*8} 64 ${58+i*8} 0 ${58+i*8}`,l)),R(7,i=>zP(`${4+i*9} 46 ${8+i*9} 46 ${8+i*9} 99 ${4+i*9} 99`,l)),R(6,i=>zP(`0 ${55+i*9} 64 ${55+i*9} 64 ${58+i*9} 0 ${58+i*9}`,e,'opacity=".7"'))+R(7,i=>zP(`${4+i*9} 46 ${7+i*9} 46 ${7+i*9} 99 ${4+i*9} 99`,l,'opacity=".6"')),R(6,i=>R(7,j=>zJ(5+j*9+(i%2)*4.500,55+i*8,1.900,l,l))),R(4,i=>R(4,j=>zP(`${8+j*16} ${48+i*14} ${16+j*16} ${58+i*14} ${8+j*16} ${68+i*14} ${j*16} ${58+i*14}`,j%2?l:e,'opacity=".65"'))),R(4,i=>R(5,j=>`<use href="#s${(i+j)%4}" x="${1+j*13+(i%2)*6}" y="${52+i*11}" width="8" height="8" fill="${l}"/>`)),zP('37 50 22 74 31 74 26 98 45 68 35 68 42 50',l)][k]};
const gDet=(k,c)=>{const P=(L,r,a,b)=>L.map(p=>zJ(...p,r,a,b)).join('');return['',zL('M20 51L32 66l12-15',zG,2.400)+zJ(32,68,3.600,zG),P([[20,51.500],[23.500,56],[28,59.500],[32,61],[36,59.500],[40.500,56],[44,51.500]],2.600,'#fffaf0','#cfc2cf'),zP('18 50 25 46 32 53 39 46 46 50 39 60 32 62 25 60','#d8343f')+zP('32 53 39 46 46 50 39 60 32 62','#961a2c')+zP('35 59 43 57 45 75 36 75','#b9283a')+zL('M36 71h9',zW,1.600),zD('32 52 29 55.500 27.500 72 32 77','#2a4f86','#1b3560')+zD('32 51 28.500 53 32 57','#3d6bb0','#27497e'),zP('16 51 20.500 50 20.500 99 16 99','#2b2230')+zP('48 51 43.500 50 43.500 99 48 99','#17111b')+zJ(18.200,66,2,zG)+zJ(45.800,66,2,zO),zL('M22 50L32 66l10-16','#3b6fb5',3)+zJ(32,71,6.500,zG)+zJ(32,71,3.300,'#fff0a8'),zP('45 58 46.800 62 51 62.500 48 65.500 48.800 70 45 67.800 41.200 70 42 65.500 39 62.500 43.200 62',zG)+zP('45 58 46.800 62 51 62.500 48 65.500 48.800 70 45 67.800',zO)][k]};
const avCod=new Map();
okAv=a=>typeof a==='string'&&/^[0-5][0-6][0-5][0-9a-d][0-5][0-5][0-6]?[0-7]?[0-7]?$/.test(a)?a:'';
AV=(f=>a=>{if(!okAv(a))return'';const e=+a[7]||0,d=+a[8]||0,c=AVP.roupa[+a[5]];let r=f(a.slice(0,7));if(e||d)r=r.replace('<!--gola-->',`${e?`<g clip-path="url(#cop)">${gEst(e,c)}</g>`:''}<!--gola-->`).replace('</g><!--3-->',(d?gDet(d,c):'')+'</g><!--3-->');avCod.set(r,a);return r})(AV);
// Corpo do avatar: o traje escolhido descendo até a mesa
const gTraje=(v,c)=>[{},{t:cBot(32,[66,76,86],zW)},{p:zW},{t:cLap('#2b2230',86)+zD('32 54 29.500 58 30 78 32 82','#d02a42')+cBot(32,[91],zG)},{t:zD('26 52 28 76 28 99 32 99',zW,'#cfc4b6')+cLin('M12 90h40',zK,1.600,.5)},{t:zD('28 60 26 80 26 99 32 99',zW,'#cbbfc6')+cBot(32,[74,86],zG)},{t:cLap('#b0701a',86)+cBot(32,[72,82],zK),p:zW}][v]||{};
CORPO.av=svg=>{const a=avCod.get(svg);if(!a)return{};const c=AVP.roupa[+a[5]],e=+a[7]||0,d=+a[8]||0,r={...gTraje(+a[6]||0,c)};if(e)r.t=`<g clip-path="url(#cot)">${gEst(e,c)}</g>`+(r.t||'');return r};
V.avatar=()=>{const a=(okAv(opt.av)||'200000').padEnd(9,'0'),L={3:'acc',6:'tra',7:'est',8:'det'};return top1('Seu avatar',frm('avatar'))+nickF()+`<div class="end"><div class="cena1"><div class="face">${corpo(AV(a))}</div></div></div>${AVN.map(([n,c],i)=>`<h3>${n}</h3><div class="avs">${[...Array(c).keys()].map(v=>{const b=a.slice(0,i)+v.toString(36)+a.slice(i+1),q=L[i]&&AVL[L[i]][v],op=isOpen(q),nm=L[i]&&AVQ[L[i]][v];return`<button data-m="av" data-i="${b}" aria-label="${nm||n+' '+(v+1)}" aria-pressed="${parseInt(a[i],36)===v}" ${op?'':'disabled'}>${AV(b)}${op?'':`<small>${lockTxt(q)}</small>`}</button>`}).join('')}</div>`).join('')}`};

/* ---------- Segundo traje de cada rival, aberto pela amizade ---------- */
const gS=(c,b,d=zW)=>zD('26 48 32 60',d,zE(d,.15))+zP('25 47.500 32 58 26 66 18 51',c)+zP('39 47.500 32 58 38 66 46 51',zE(c,.3))+(b?zJ(32,64,2,b):'');
const TRJ={
 1:['Vestido da Dama','#a3203c','#5b2236',FACES[1].match(/<!--gola-->([^]*?)<\/g><!--3/)[1],{s:.94,t:zM('16 82 32 86 32 91 15 87',zG,zO)+[[24,70],[32,76],[40,70]].map(([x,y],i)=>`<use href="#s${i}" x="${x-3.500}" y="${y-3.500}" width="7" height="7" fill="#ffd9a0"/>`).join(''),p:'#fff6e4',j:'#c8203a'}],
 2:['Jaqueta de estrada','#4b3529','#c2703a',gS('#5f4433',zG,'#d8cbb8')+zBar('#43271f',58,'#2a1716'),{s:1.13,t:zD('26 54 28 78 28 99 32 99','#d8cbb8','#b5a48e')+cLap('#5f4433',82)+cLin('M12 74h11M52 74H41',zG,1.700),p:'#33231b'}],
 3:['Roupa de show','#2b2146','#e06a8a',gS('#d9308a',zG,'#1c1630'),{t:zD('27 52 29 80 29 99 32 99','#1c1630')+cLap('#d9308a',84)+cBot(26,[89],zG),p:'#d9308a'}],
 4:['Camisa de festa junina','#c8503a','#e0b04a',collar('#fffaf0')+zJ(32,64,1.700,zG),{s:.96,t:cLin('M14 54v45M23 50v49M41 50v49M50 54v45M8 62h48M10 73h44M12 84h40','#fff0c8',1.700,.8)+cBot(32,[68,79],zG),nu:1,p:'#fffaf0',b:cLin('M-3 64l9 4M-6 74l10 4','#fff0c8',1.600,.8)}],
 5:['Vestido de gala','#6b2f8f','#d98a3a',zP('19 51 25 49 32 58 39 49 45 51 32 66',zG)+zJ(32,60,2.800,'#e23f78'),{s:.95,t:zM('12 82 32 86 32 92 12 88',zG,zO)+cBot(32,[72],'#e23f78'),nu:1,p:zG,j:'#e23f78'}],
 6:['Quimono','#2f5f8a','#d8c39a',zP('22 49 27 47 37 66 30 70','#f4ecdd')+zP('42 49 37 47 26 68 31 72','#cfe0ec'),{s:.94,t:zM('13 82 32 82 32 93 13 93','#a8243a','#741426')+cLin('M25 52l13 30M39 52L28 74','#cfe0ec',3),p:'#f4ecdd',l:1}],
 7:['Casaco de plumas','#d0508a','#4c7f9e',zP('16 53 21 47 27 50 32 58 37 50 43 47 48 53 40 62 32 66 24 62','#ffe3ee')+zP('32 58 37 50 43 47 48 53 40 62 32 66','#e0a9c0')+zJ(32,62,3,'#2b8276'),{t:zM('26 60 32 64 32 99 26 99','#ffe3ee','#e0a9c0')+cBot(32,[74,86],zG),p:'#ffe3ee',l:1}],
 8:['Terno emprestado','#4c5a78','#8a6fb8',lapel('#3a4660',zW)+zD('32 52 29.500 55 30 72 32 76','#e8b53a'),{s:1.06,t:cLap('#3a4660',84)+zD('32 54 29.500 58 30 76 32 80','#e8b53a')+cBot(32,[90],'#c3c9d8'),p:zW,l:1}],
 9:['Manto da noite','#23306a','#a0522d',zP('18 51.500 25 48.500 32 57 39 48.500 46 51.500 32 67','#c9d3f0')+zP('32 57 39 48.500 46 51.500 32 67','#8f9dd0')+zJ(32,62,3,'#ffd66b'),{t:[[20,64],[44,66],[24,78],[40,82],[32,74],[19,90],[45,92]].map(q=>zJ(...q,1.900,'#ffe9a8')).join('')+zM('13 85 32 89 32 93 13 89','#c9d3f0','#8f9dd0'),p:'#c9d3f0',l:1,j:'#ffd66b'}],
 10:['Roupão de campeão','#7a1430','#3a6b5c',lapel('#e0a93a',zW)+zP('32 53 25.500 50 25.500 57',zK)+zP('32 53 38.500 50 38.500 57',zK),{s:1.02,t:cLap('#e0a93a',88)+zM('12 85 32 88 32 94 12 91','#e0a93a',zO)+cBot(32,[72],zG),p:'#e0a93a'}],
 11:['Roupa de mergulho','#24303f','#e0a04a',zD('26 47 25 53 32 57','#ef7a58','#b34a38')+zL('M32 57v17','#ef7a58',2),{s:.97,t:zM('9 54.500 15 52.500 24 76 24 99 14 99 13.500 82','#2fb3c4','#1b7a8c')+cLin('M32 56v43','#ef7a58',2),p:'#2fb3c4'}],
 12:['Jaqueta prateada','#8d9bb0','#5a3f8a',gS('#c7d3e2','#e23f78','#241c3a'),{t:zD('27 52 29 80 29 99 32 99','#241c3a')+cLap('#c7d3e2',84)+cLin('M12 80l10-3M52 80l-10-3','#e23f78',2),p:'#c7d3e2'}],
 13:['Suéter de pescador','#e6dcc6','#6b8f7a',zD('24 47 22 54 32 59','#f6efe0','#cfc4ac'),{s:1.1,t:cLin('M20 60l4 6-4 6 4 6-4 6 4 6M44 60l-4 6 4 6-4 6 4 6-4 6M32 60v39','#b3a587',1.800),p:'#f6efe0'}],
 14:['Vestido de torneio','#1f1f2b','#b0506a',collar('#fffaf0')+zJ(32,60,2.600,'#a82a48'),{s:.92,t:[0,1,2,3].flatMap(i=>[0,1,2,3].filter(j=>(i+j)%2).map(j=>zP(`${20+j*6} ${72+i*6} ${26+j*6} ${72+i*6} ${26+j*6} ${78+i*6} ${20+j*6} ${78+i*6}`,j>1?'#cfc4cb':'#fffaf0'))).join(''),p:'#fffaf0'}],
 15:['Uniforme do estádio','#2f7a4f','#4a6f9e',collar('#ffe08a')+zP('39 60 47 58 47 66 39 67','#ffe08a'),{s:1.08,t:zM('8 72 32 76 32 82 9 78','#ffe08a','#c9a23a')+cLin('M32 57v14','#ffe08a',1.700),nu:1,p:'#ffe08a'}],
 16:['Farda de gala','#e9e4da','#8a4a6a',lapel('#d8cfc0','#2c5280')+zP('5 57 16 52 17 55 5 60.500',zG)+zP('59 57 48 52 47 55 59 60.500',zO),{s:.96,t:cLap('#d8cfc0',84)+cBot(25,[74,82,90],zG)+cBot(39,[74,82,90],zO)+zP('42 66 48 65 48 69 42 70','#c8203a'),p:zG,l:1}],
 17:['Camisa florida','#2f8fa0','#d9a24a',collar('#fffaf0'),{s:1.12,t:[[18,64],[44,62],[24,80],[42,80],[17,93],[34,93]].map(([x,y],i)=>zFlo(x,y,4.500,i%2?'#ffd66b':'#f58a7a','#fff')).join(''),nu:1,p:'#1f6a7a'}]};
const TRO={};for(const w in TRJ){const[,rou,bg,xb,b]=TRJ[w],o=FACES[w],[sk,sh,c]=/data-c="([^"]+)"/.exec(o)[1].split(','),B=/<circle cx="32" cy="32" r="32" fill="([^"]+)"/.exec(o)[1];
  const ds=[[c,rou],[zC(c,.1),zC(rou,.1)],[zE(c,.12),zE(rou,.12)],[zE(c,.42),zE(rou,.42)],[zE(c),zE(rou)]];
  let n=o.replace(/(<!--gola-->)[^]*?(<\/g><!--3-->)/,(_,a,z)=>a+(+w===2?xb.slice(0,xb.length-zBar('#43271f',58,'#2a1716').length):xb)+z).replace(`fill="${B}"`,`fill="${bg}"`).replace(`fill="${zE(B,.14)}"`,`fill="${zE(bg,.14)}"`).replace(`data-c="${sk},${sh},${c}"`,`data-c="${sk},${sh},${rou}"`);
  const[h,t]=[n.indexOf('<!--2-->'),n.indexOf('<!--gola-->')];let m=n.slice(h,t);for(const[a,z]of ds)m=m.replaceAll(`"${a}"`,`"${z}"`);n=n.slice(0,h)+m+n.slice(t);
  const pa=n.lastIndexOf('<g class="pa"');n=n.slice(0,pa)+n.slice(pa).replaceAll(`"${c}"`,`"${rou}"`).replaceAll(`"${zE(c)}"`,`"${zE(rou)}"`);
  TRO[w]=[[o,CORPO[w]],[n,b]]}
STAT0.tj={};
const tjOk=w=>amOf(w)>=31||!!stat.tj?.[w];
// Troca o desenho do rival em todo o jogo de uma vez
function tjPoe(){let m=0;for(const w in TRO){const q=TRO[w][stat.tj?.[w]===1?1:0];if(FACES[w]!==q[0]){FACES[w]=q[0];CORPO[w]=q[1];m=1}}if(m&&$('seats'))$('seats')._k='';return m}
save=(f=>(...a)=>{tjPoe();return f(...a)})(save);drawHome=(f=>(...a)=>{tjPoe();return f(...a)})(drawHome);
ACT.traje=i=>{const[w,k]=i.split('-').map(Number);if(!TRJ[w]||!tjOk(w))return;stat.tj??={};stat.tj[w]=k?1:2;stat.ts=Date.now();save();accSave();beep('card');view('rival',w)};

/* ---------- Rivais conversando entre si ---------- */
// tipo: a = amigos, r = rivais. Cada conversa é uma fala e uma resposta.
const LACO=[
 [1,4,'a',[['Come um bolinho, Nilo.','Só se for de fubá, Célia.'],['Está quieto hoje, hein?','Quieto eu penso melhor.']]],
 [2,3,'r',[['Bia, essa eu levo no grito!','Grito não muda carta.'],['Vai estudar, menina!','Já estudei você.']]],
 [2,8,'r',[['Moleque, respeita os mais velhos!','Respeito, mas não pago.'],['Zeca, larga esse blefe!','Quem disse que é blefe?']]],
 [3,12,'a',[['Rafa, toca uma depois?','Se eu ganhar, toco duas.'],['Esse silêncio está em dó menor.','E você, desafinada.']]],
 [5,11,'a',[['Corrida na praia amanhã?','Só se tiver onda depois.'],['Fôlego, Iara!','Estou só esperando a onda.']]],
 [6,14,'r',[['Sua chance aqui é de 18%.','E a sua paciência, zero.'],['Isso é xeque, Olga.','Ainda não é mate.']]],
 [7,1,'a',[['Célia, que cabelo lindo!','Foi você que fez, Lurdes!'],['Amiga, desiste dessa.','Nem pensar, amiga.']]],
 [7,10,'r',[['Barão, essa cartola está torta.','Ultraje! É o último corte.'],['Pinta esse bigode, Barão!','É natural, madame.']]],
 [9,10,'r',[['Vejo uma derrota, Barão.','Vire essa carta para lá.'],['As cartas riem de você.','Cartas não riem, Vitória.']]],
 [13,16,'a',[['Vento bom hoje, piloto?','Bom para decolar, capitão.'],['No mar isso seria tempestade.','No ar também.']]],
 [15,2,'a',[['E lá vem Tonhão com a bola!','GOOOL! Narra essa, Juca!'],['Que jogada, minha gente!','Fala mais alto, Juca!']]],
 [15,17,'a',[['Bento, sobrou pão?','Para você, sempre sobra.'],['O padeiro cresceu na partida!','Foi o fermento, Juca.']]],
 [4,17,'a',[['Trouxe couve da horta, Bento.','Faço uma torta amanhã.'],['Paga pra ver, Bento?','Com você, eu pago.']]],
 [8,5,'a',[['Dandara, me ensina a correr?','Primeiro aprenda a parar.'],['Corre, Zeca!','Correr? Eu vou é aumentar!']]],
 [6,3,'r',[['Estatisticamente, você blefou.','Estatística não toca baixo.'],['Quatro minutos para pagar, Bia?','Estou contando o seu medo.']]],
 [14,9,'a',[['Vitória, e a próxima carta?','Se eu contar, estraga.'],['Você previu isso?','Previ que você perguntaria.']]],
 [13,10,'r',[['Barão, devolva o meu navio.','Ganhei no jogo, capitão.'],['Maré virou, Barão.','Eu compro outra maré.']]],
 [11,12,'a',[['Som bom para surfar, Rafa.','Fiz pensando no mar.'],['Dança essa, Rafa!','Só quando eu ganhar.']]],
 [16,5,'r',[['Eu chego antes, Dandara.','De avião é fácil!'],['Vai decolar com essa mão?','Aperta o cinto e veja.']]]];
const LGAN={a:[['Boa, @! Mereceu.','Obrigado, @!'],['Essa eu deixo passar.','Você é gente boa.'],['Fico feliz por você, @.','A próxima é sua.']],r:[['Sorte sua, @.','Sorte? Isso é talento.'],['Quero essas fichas de volta!','Venha buscar, @.'],['Isso não fica assim, @.','Estou esperando.']]};
const laco=(a,b)=>LACO.find(l=>l[0]===a&&l[1]===b||l[0]===b&&l[1]===a);
const lacoOk=()=>opt.conv&&!RP&&!RF&&!HOME&&!['tutorial','relamp','treinom'].includes(S.cfg.mode);
const lacoEm=()=>{const a=S.p.map((p,i)=>i).filter(i=>i&&isChar(S.p[i])&&!S.p[i].out),L=[];for(const i of a)for(const j of a)if(i<j){const l=laco(S.p[i].who,S.p[j].who);if(l)L.push([S.p[i].who===l[0]?i:j,S.p[i].who===l[0]?j:i,l])}return L};
function lacoFala(i,j,q,m){const id=S.id,h=S.hand,ok=()=>S.id===id&&S.hand-h<2&&!HOME&&!menuOpen()&&!S.p[i].out&&!S.p[j].out,nome=k=>S.p[k].n;S.lcH=S.hand;stat.lc=(stat.lc||0)+1;
  if(ok())diz(i,q[0].replace('@',nome(j)),m==='r'?'sad':'happy');setTimeout(()=>{if(ok()){diz(j,q[1].replace('@',nome(i)),m==='r'?'sad':'happy');if(m==='r')humor(i,'bravo',1600);else humor(i,'alegre',1600)}},2300)}
next=(f=>(...a)=>{const r=f(...a);if(S?.phase==='bet'&&S.lc!==S.hand&&S.hand-(S.lcH??-1)>2&&lacoOk()){S.lc=S.hand;if(Math.random()<.4){const L=lacoEm();if(L.length)setTimeout(()=>{const l=pick(L);if(S.phase!=='end'&&!S.conv)lacoFala(l[0],l[1],pick(l[2][3]),l[2][2])},2600)}}return r})(next);
onEnd=(f=>()=>{const n=S.counted!==S.hand;f();if(!n||!lacoOk()||S.conv||S.hand-(S.lcH??-1)<2||S.win.ids[0]===0||S.lastPot<S.bb*5)return;const w=S.win.ids[0],L=lacoEm().filter(l=>(l[0]===w||l[1]===w)&&S.p[l[0]===w?l[1]:l[0]].total>S.bb);if(L.length&&Math.random()<.6){const l=pick(L),o=l[0]===w?l[1]:l[0];setTimeout(()=>S.phase==='end'&&!S.conv&&lacoFala(o,w,pick(LGAN[l[2][2]]),l[2][2]),2300)}})(onEnd);
V.rival=(f=>w=>{w=BIO[w]?+w:1;let h=f(w);const L=LACO.filter(l=>l[0]===w||l[1]===w),nome=t=>L.filter(l=>l[2]===t).map(l=>WHO[l[0]===w?l[1]:l[0]].n).join(', '),k=stat.tj?.[w]===1?1:0,ok=tjOk(w);
  return h+(L.length?`<h3>Na mesa com os outros</h3>${nome('a')?`<div class="ln"><span>Amigos</span><b>${nome('a')}</b></div>`:''}${nome('r')?`<div class="ln"><span>Vive discutindo com</span><b>${nome('r')}</b></div>`:''}`:'')+`<h3>Trajes</h3><div class="col">${['Traje de sempre',TRJ[w][0]].map((n,i)=>`<button data-m="traje" data-i="${w}-${i}" aria-pressed="${k===i}" ${i&&!ok?'disabled':''}><span class="face trf">${TRO[w][i][0]}</span><b>${n}</b>${i&&!ok?'<small>Vire amigo</small>':''}</button>`).join('')}</div>`})(V.rival);
