/* Painel da mesa: cabeçalho, posições, fase da mão, força, projetos, potes paralelos e contas da aposta. */
const hBB=v=>{const x=v/S.bb;return(x<10?Math.round(x*10)/10:Math.round(x)).toLocaleString({en:'en-US',es:'es-AR'}[opt.lang]||'pt-BR')+' BB'};
// Quem pagou os blinds nesta mão
function hPos(){if(isStud())return{};const on=p=>!p.out,hu=S.p.filter(on).length===2,sb=hu?S.dealer:nextIn(S.dealer,on);return{sb,bb:nextIn(sb,on)}}
const hTag=i=>{if(isStud()||hudTem('pos'))return'';const q=hPos(),k=S.dealer===i?['D','Dealer']:q.bb===i?['BB','Big blind']:q.sb===i?['SB','Small blind']:0;return k?`<span class="d${k[0]==='D'?'':' '+k[0].toLowerCase()}" title="${k[1]}">${k[0]}</span>`:''};
const hLug=()=>{const q=hPos();return isStud()||hudTem('pos')?'':S.dealer===0?'Dealer':q.sb===0?'Small blind':q.bb===0?'Big blind':''};
function hudTopo(){const c=S.cfg,m=c.mode==='carreira'?STAGES[c.stage].n:c.mode==='mesa'&&c.nome?c.nome:MODE[c.mode]||'Mesa de poker';set($('tit'),esc(m));
  const t=S.p[0].chips+S.p[0].total,L=[...S.p.slice(1).filter(p=>!p.out).map(p=>p.chips+p.total),...(S.field||[]).map(p=>p.c)],n=L.length+1,pos=L.filter(x=>x>t).length+1;
  set($('lug'),c.mode==='tutorial'||RP?VAR[vr()]:n>2?`${pos}º de ${n} · mão ${S.hand}`:`${VAR[vr()]} · mão ${S.hand}`);
  const b=$('nvw'),sobe=/Sobem/.test(headText())&&c.pace&&S.hand<=c.pace*(LV.length-1);b.hidden=!sobe;if(sobe){const n=c.pace-(S.hand-1)%c.pace;set($('info'),`Blinds <b>${S.sb}/${S.bb}</b>`);set($('nvt'),n===1?'sobem já':`${n} mãos`);$('nvb').style.setProperty('--p',((S.hand-1)%c.pace+1)/c.pace*100+'%')}}
// Em que ponto da mão a mesa está
function hudFase(){if(hudTem('fase')||isStud()||isDraw()||RP&&!S.board)return'';const k={0:0,3:1,4:2,5:3}[S.board.length]??0;return`<ol class="fase" aria-label="Fase da mão">${['Pré-flop','Flop','Turn','River'].map((t,i)=>`<li class="${i<k?'ok':i===k?'on':''}"${i===k?' aria-current="step"':''}><i></i>${t}</li>`).join('')}</ol>`}
// Quando alguém está all-in com menos fichas, parte do pote é só dos outros
function hudLados(){const L=live();if(!L.some(p=>!p.chips)||L.length<2||S.phase==='end')return'';const cs=[...new Set(L.filter(p=>!p.chips).map(p=>p.total))].sort((a,b)=>a-b),P=[];let a=0;for(const c of[...cs,Infinity]){const v=S.p.reduce((s,p)=>s+Math.max(0,Math.min(p.total,c)-a),0),n=L.filter(p=>p.total>a).length;if(v>0&&n>1)P.push(v);a=c}return P.length>1?`Principal ${fmt(P[0])} · Paralelo ${fmt(P.slice(1).reduce((x,y)=>x+y,0))}`:''}
// Projetos: falta uma carta para flush ou sequência
function hudProj(){if(hudTem('proj'))return'';const h=S.p[0].cards,b=S.board;if(isStud()||isDraw()||isOm()||S.rule||b.length<3||b.length>4||!h.length)return'';const a=[...h,...b],v=cat(hand(h,b)),o=[];if(v<5){for(let s=0;s<4;s++){const n=a.filter(c=>(c/13|0)===s).length;if(n===4&&h.some(c=>(c/13|0)===s))o.push('flush')}}
  if(v<4){const seq=x=>{const m=x.reduce((q,c)=>q|1<<c%13,0);return straight(m)},f=[];for(let r=isShort()?4:0;r<13;r++)if(seq([...a,r])>=0&&!(seq([...b,r])>=0))f.push(r);if(f.length)o.push('sequência')}
  return o.length?`Falta 1 para ${o.join(' ou ')}`:''}
const hudForca=()=>{if(hudTem('forca'))return'';const me=S.p[0];if(isLow()||S.rule==='inverso')return'';const k=Math.min(8,cat(hand(me.cards,S.board)));return`<i class="frc" data-k="${k<2?0:k<4?1:2}" style="--p:${(k+1)/9*100}%"></i>`};
// Próxima mão sozinha: o botão se enche e a mão começa. Qualquer toque na tela cancela.
let autT=0,autK='';const autPara=()=>{clearTimeout(autT);autT=0;document.querySelector('#ctl .auto')?.classList.remove('auto')};
function hudAuto(){const b=S.phase==='end'&&!RP&&!RF&&!HOME&&!AR&&opt.aut&&!S.conv&&!over()?document.querySelector('#ctl [data-a=next]'):null,k=S.id+'|'+S.hand;if(!b)return void(S.phase!=='end'&&autPara());if(autK===k)return;autK=k;clearTimeout(autT);b.classList.add('auto');autT=setTimeout(()=>{autT=0;const q=document.querySelector('#ctl .auto');if(q&&!$('menu').open&&!HOME&&!AR&&!document.hidden)q.click();else autPara()},5000)}
document.addEventListener('pointerdown',()=>autT&&autPara(),true);
// Nome curto da mão de cada rival no confronto
const hCurta=h=>{const d=describe(hand(h,S.board));return isLow()?d.split(/: | de /)[0]:NAMES[cat(hand(h,S.board))]};
// Linha acima dos botões: de quem é a vez e a conta do momento
function hudVez(){const t=S.turn;if(t>0)return`<p class="vez esp"><span class="dots">${esc(nm(t))} está pensando</span></p>`;if(hudTem('conta'))return'<p class="vez"><b>Sua vez</b></p>';const L=legal(0);if(!L.call)return'<p class="vez"><b>Sua vez</b> <span>Passar é de graça</span></p>';const P=pot();return`<p class="vez"><b>Sua vez</b> <span>${fmt(L.call)} para ganhar ${fmt(P)} · basta ${Math.ceil(L.call/(P+L.call)*100)}%<i> de chance</i></span></p>`}
controls=(f=>()=>{const r=f();hudAuto();return r})(controls);
// No fim da mão, a fala só aparece se houver espaço livre entre a sua barra e os botões
function falaLugar(e){const a=$('app').getBoundingClientRect(),h=$('hero').getBoundingClientRect(),k=[...$('ctl').children].map(x=>x.getBoundingClientRect()).filter(r=>r.height),c=k.length?Math.min(...k.map(r=>r.top)):a.bottom,v=c-h.bottom;if(v<48)return false;e.style.setProperty('--ty',Math.round(h.bottom-a.top+(v-44)/2+1)+'px');return true}
// A barra do celular acompanha a cor da tela: escura na mesa, vermelha no menu
new MutationObserver(()=>{const m=document.querySelector('meta[name=theme-color]');if(m)m.content=document.body.classList.contains('home')?'#c71f37':'#1c040a'}).observe(document.body,{attributes:true,attributeFilter:['class']});
