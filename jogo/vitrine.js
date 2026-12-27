/* Vitrine: deixa à mão o que estava escondido. Menu Jogar em três partes, Coleção num lugar só,
   destaque do dia no menu inicial e um guia dos toques da mesa. */
Object.assign(vIt,{cabeca:'ocoroa',chinesr:'rcards',regras:'abook',guia:'vcards',tesouro:'obau',clube:'vcasa'});
JGL.push(['cabeca','','Cabeça a prêmio','poker recompensa eliminar bounty'],['chinesr','','Poker chinês','tres fileiras'],['rapidos','','Treinos rápidos','escola blefe']);
const barra=(v,t)=>`<i class="brr"><u style="width:${Math.max(3,Math.min(100,v/t*100))}%"></u></i>`;
// Cartaz grande: desenho, nome, situação e andamento
const ctz=(m,t,s,v,n,art,cor)=>`<button class="ctz" data-m="${m}" style="--a:${cor[0]};--b:${cor[1]}"><span class="ca">${art}</span><span class="cx"><b>${t}</b><span>${s}</span>${n?barra(v,n):''}</span></button>`;
const crs=w=>`<span class="crs">${w.map(k=>FACES[k]).join('')}</span>`,sel1=k=>`<span class="slo">${vBd([k[0],k.slice(1)])}</span>`;
const clArte=()=>`<span class="cll">${clCena()}</span>`,clFal=()=>{const n=clNv();return n<4?`${CLS[n]}. Faltam ${CLF[n+1]-clFama()} de fama para crescer`:CLS[n]};
V.novo=i=>{if(['poker','gra','esp'].includes(i))novoT=i;const o=cfgN(),ar=(k,t)=>armed===k?'Abandonar o jogo atual e começar':t,G=(...x)=>`<div class="grid">${x.join('')}</div>`;let h;
  if(novoT==='gra'){const r=jr(),a=avR(),c=cmT(),f=Math.min(STAGES.length,stat.car),s=STAGES[Math.min(9,f)];
    h='<p class="ldn">Jogos longos, que guardam o seu progresso.</p>'+ctz('carreira','Carreira',f>=10?'História completa':`Fase ${f+1} de 10: ${s.n}`,f,10,crs(s.who.slice(0,3)),FELT[s.felt])
    +ctz('clube',esc(clNom()),clFal(),clNv()<4?clFama()-CLF[clNv()]:1,clNv()<4?CLF[clNv()+1]-CLF[clNv()]:1,clArte(),['#7a4a22','#3a1f0e'])
    +ctz('mundo','Volta ao mundo',`${mdN()} de ${MD.length} cidades`,mdN(),MD.length,sel1('aglobo'),['#2469b5','#0e3059'])
    +ctz('jornada','Jornada',r?`Mesa ${r.et+1} de ${JN}`:'Oito mesas, uma vida',r?r.et:0,r?JN:0,sel1('vrosa'),['#24804f','#0e4329'])
    +ctz('campeonato','Campeonato',c?`Rodada ${Math.min(5,c.r+1)} de 5`:'Cinco modalidades, uma tabela',c?c.r:0,c?5:0,sel1('ocup'),['#b07a1c','#5a3606'])
    +ctz('aventura','Aventura de cartas',a?`Mesa ${a.et+1} de ${JN}`:'Duelos com poderes',a?a.et:0,a?JN:0,sel1('rraio'),['#7b42ac','#38195a'])}
  else if(novoT==='esp'){const s=srS(),q=srW();
    h=`<h3>Da semana</h3>`+G(go1('semanal','Rival da semana',s.st===1?'Aposta ganha!':`${WHO[q.w].n} desafia você`),go1('eventos','Fim de semana',EVT[evOf()].n),go1('hoje','Hoje','Desafio e quebra-cabeça'),go1('prontos','Desafios prontos',`${dzS()} de ${DZ.length*3} estrelas`))
    +'<h3>Regras diferentes</h3>'+G(go1('relamp',ar('relamp','Relâmpago'),'Três minutos no relógio'),go1('curinga',ar('curinga','Curingas'),'A regra muda a cada mão'),go1('sobrev',ar('sobrev','Sobrevivência'),stat.sob?`Recorde: ${stat.sob}`:'Rivais sem fim'),go1('dupla',ar('dupla','Duplas'),'Dois contra dois'),go1('revmao','Mão da revanche','Mude o fim de uma mão perdida'),go1('duelos','Duelo','Contra um chefe'))
    +'<h3>Para aprender</h3>'+G(go1('tutorial',ar('tutorial','Tutorial'),'Uma mão guiada'),go1('treinom',ar('treinom','Mesa de treino'),'Com professor, e dá para desfazer'))}
  else h=go1('torneio',ar('torneio','Começar torneio'),`${VAR[o.variant]}, ${o.n+1} jogadores, ${fmt(o.chips)} fichas`,'red')+`<h3>Modalidade</h3><div class="mods" role="group" aria-label="Modalidade">${Object.entries(VAR).map(([k,n])=>`<button data-m="modal" data-i="${k}" aria-pressed="${o.variant===k}">${n}</button>`).join('')}</div>`+go1('config','Mudar regras do torneio','Rivais, fichas, ritmo e dificuldade')
    +'<h3>Outros formatos</h3>'+G(go1('turbo',ar('turbo','Turbo'),'Torneio curto'),go1('multi',ar('multi','Torneio de 20'),'Até a mesa final'),go1('cabeca','Cabeça a prêmio','Ganhe por eliminação'),go1('cash','Cash game',fmt(cashV())+' fichas suas'),go1('livre',ar('livre','Mesa livre'),'Saia quando quiser'),go1('chinesr','Poker chinês','Três fileiras de cartas'),go1('criar','Criar sua mesa',opt.mesas.length?opt.mesas.length+(opt.mesas.length>1?' mesas guardadas':' mesa guardada'):'Rivais, regras e cenário'),go1('buscar','Buscar modo','E fixar no menu inicial'));
  return top1('Jogar')+tabs('novo',novoT,[['poker','Mesas'],['gra','Aventuras'],['esp','Desafios']])+h};
Object.assign(vIt,{buscar:'pestr'});

/* Coleção: tudo o que se ganha, num lugar só */
V.tesouro=()=>top1('Coleção')+`<button class="slb" data-m="sala" aria-label="Sala de troféus">${salaArt(stat.sala.p,PAREDE[stat.sala.w]||PAREDE.vinho)}<span><b>Sala de troféus</b><span>${SLN()} objetos</span></span></button>`
  +go1('bau',stat.bau.n?'Abrir baú':'Baús',stat.bau.n?`${stat.bau.n} ${stat.bau.n===1?'baú fechado':'baús fechados'}`:`${stat.bau.p} de 3 para o próximo`,stat.bau.n?'red':'')
  +`<div class="grid">${go1('album','Álbum de figurinhas',`${aQt()} de ${ATOD.length} coladas`)}${go1('figuras','As doze figuras',fTot()+' de 12 brilhantes')}${go1('ach','Conquistas',achN()+' de '+ACH.length)}${go1('colecao','Baralhos e versos','Escolha o que usar')}${go1('atelie','Seus baralhos','Monte o seu')}${go1('avatar','Seu avatar','Rosto, roupa e acessórios')}</div>`;
V.stats=(f=>i=>{const h=f(i),k=h.indexOf('<h3>Seus números</h3>');return k<0?h:top1('Perfil')+go1('nivel','Seu nível',nvTxt(),'red')+`<div class="grid">${go1('mestre','Mestre do poker',`${msTot()} de ${Object.keys(MSV).length+Object.keys(MST).length} dominados`)}${go1('rivais','Rivais','Sinais e placar')}${go1('hist','Últimas mãos','Rever e refazer')}${go1('semana','Relatório da semana','Onde você ganha e onde perde')}${go1('retro','Retrospectiva do mês','Seu mês em poucas telas')}${go1('ach','Conquistas',achN()+' de '+ACH.length)}</div>`+h.slice(k)})(V.stats);
V.licoes=(f=>()=>f()+`<h3>Consultar</h3>${go1('regras','Regras','Mãos, da mais forte à mais fraca')}${go1('guia','Toques da mesa','Atalhos que quase ninguém descobre')}`)(V.licoes);

/* Voltar leva para a tela de onde você veio */
const HUBS=['novo','tesouro','stats','licoes'],VEIO={};
view=(f=>(n,i)=>{const ab=menuOpen(),p=$('view').dataset.v;if(!ab)VEIO[n]='home';else if(HUBS.includes(p)&&p!==n)VEIO[n]=p;f(n,i);
  const b=$('view').querySelector('.top .bk');if(b&&!HUBS.includes(n)&&VEIO[n]&&(b.dataset.m==='home'||HUBS.includes(b.dataset.m)))b.dataset.m=VEIO[n]})(view);

/* Toques da mesa */
const GUIA=[['pote','oficha','Toque no pote','Quem apostou quanto em cada fase.'],['rival','xtwo','Toque em um rival','Como ele está jogando, a história dele e se é seu amigo.'],['mao','rcards','Toque em "Sua mão" antes do flop','A tabela de mãos iniciais com a sua já marcada.'],['arr','vvolt','Arraste suas fichas até o pote','Para apostar sem abrir os botões.',()=>opt.arr],['puxa','mx','Puxe suas cartas para cima','Para desistir da mão.',()=>opt.gest],['dois','amao','Toque duas vezes na mesa','Para passar, quando é de graça.',()=>opt.gest],['espia','pcelas','Segure suas cartas','Para espiar, com as cartas viradas para baixo.',()=>opt.espia]];
V.guia=()=>top1('Toques da mesa','licoes')+'<p>A mesa responde a mais coisas do que os botões mostram.</p>'+GUIA.map(([k,ic,t,d,on])=>`<div class="gui">${vBd([ic[0],ic.slice(1)])}<div><b>${t}</b><span>${d}</span>${on&&!on()?'<small>Desligado em Ajustes</small>':''}</div></div>`).join('')+go1('painel','Painel da mesa','Escolha o que aparece');
// Durante o jogo, uma dica de cada vez, só até ser vista
const DCT=['Dica: toque no pote para ver as apostas da mão','Dica: toque em um rival para saber como ele está jogando','Dica: toque em "Sua mão" antes do flop para ver a tabela'];
next=(f=>(...a)=>{const r=f(...a);if(S&&!HOME&&!RP&&!RF&&!menuOpen()&&S.turn===0&&S.phase==='bet'&&S.hand>2&&S.hand%3===0&&S.cfg.mode!=='tutorial'&&(opt.dct||0)<DCT.length&&next.g!==S.id+'/'+S.hand&&(opt.dct!==2||vr()==='holdem'&&!S.board.length)){next.g=S.id+'/'+S.hand;toast(DCT[opt.dct||0]);opt.dct=(opt.dct||0)+1;save()}return r})(next);

/* Destaque do dia no menu inicial: primeiro o que está esperando você, depois algo que você ainda não usou */
function destaque(){if(!stat.h)return null;const c=stat.clb,cx=stat.clb.c,d=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);if(cx>=clCap()*.5)return['clube','casa',`Caixa do clube: ${fmt(cx)} fichas para pegar`];
  const L=[];if(wkend()&&!stat.trof[week().k])L.push(['eventos','estr',`Só no fim de semana: ${EVT[evOf()].n}`]);if(srS().st===0)L.push(['semanal','duel',`${WHO[srW().w].n} desafia você`]);
  if(!Object.keys(c.t).length&&c.m<2)L.push(['clube','casa','Você tem um clube: decore e receba rivais']);if(!jr()&&!stat.ach.estrada)L.push(['jornada','rosa','Experimente a Jornada: oito mesas, uma vida']);if(!mdN())L.push(['mundo','globo','Experimente a Volta ao mundo']);if(!cmT()&&!stat.ach.tempo)L.push(['campeonato','cup','Experimente o Campeonato']);
  if(!stat.cab.n)L.push(['cabeca','coroa','Experimente o Cabeça a prêmio']);if(!avR()&&!stat.avt.n)L.push(['aventura','raio','Experimente a Aventura de cartas']);if(!Object.keys(stat.tq||{}).length)L.push(['rapidos','cap','Treinos rápidos: ganhe estrelas']);if(!opt.mesas.length)L.push(['criar','plus','Crie a sua própria mesa']);if(!(stat.chi?.v+stat.chi?.d))L.push(['chinesr','cards','Experimente o Poker chinês']);
  return L.length?L[d%L.length]:null}
drawHome=(f=>()=>{f();const h=$('home').querySelector('h1');if(!$('home').querySelector('.mmh')){const x=destaque();if(x)h.insertAdjacentHTML('afterend',`<button class="mmh dst" data-m="${x[0]}">${ico(ICO[x[1]]?x[1]:'plus')}<b>${x[2]}</b></button>`)}
  const m=(k,on)=>on&&$('home').querySelector(`.tabs [data-m=${k}]`)?.classList.add('avpt');m('clube',stat.clb.c>=clCap()*.5);m('tesouro',stat.bau.n>0)})(drawHome);
/* Depois de ganhar fichas, lembrar onde gastar */
V.fim=(f=>i=>{const h=f(i);return S.ganho||S.cfg.mode==='cash'&&S.net>0?h.replace(/(?=<button class="item[^>]*data-m="inicio")/,()=>go1('clube','Gastar no seu clube',`Você tem ${fmt(cashV())} fichas guardadas`)):h})(V.fim);
