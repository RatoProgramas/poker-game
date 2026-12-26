/* Tela inicial */
const ICO={casa:'<path d="M3.500 11.500 12 4l8.500 7.500M6 10v10h12V10M10 20v-5.500h4V20"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',cards:'<rect x="3" y="6" width="10.500" height="14" rx="2"/><path d="m9 3.500 10 2.300q1.500.4 1.200 1.900L18 18.500"/>',sair:'<path d="M14 4H6v16h8M10 12h11M17 8l4 4-4 4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21q0-7.500 8-7.500t8 7.500"/>',cap:'<path d="M12 4 2 9l10 5 10-5zM6 11.500V16q6 4 12 0v-4.500M22 9v6"/>',bar:'<path d="M5 20v-7M12 20V4M19 20v-11"/>',cup:'<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3q0 5 4.500 5.500M17 6h4q0 5-4.500 5.500M12 15v5M8 20h8"/>',book:'<path d="M12 6Q8 3.500 3 4.500V19q5-1 9 1.500 4-2.500 9-1.500V4.500Q16 3.500 12 6zM12 6v14"/>',gear:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.800"/><circle cx="8" cy="17" r="2.800"/>',
  two:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20q0-6.500 6.500-6.500t6.500 6.500M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14q3.500 1 3.500 6"/>',map:'<path d="M6 21V4M6 5q4-2.500 7 0t6 0v9q-3 2.500-6 0t-7 0"/>',cal:'<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 2.500V6M16 2.500V6"/>',plus:'<rect x="4" y="3" width="11" height="15" rx="2.500"/><path d="m18 6.500 1.500.5q1.500.5 1 2L17 20q-.5 1.500-2 1l-3-1"/>',clock:'<circle cx="12" cy="12" r="8.800"/><path d="M12 7v5.500l3.500 2"/>'};
const ico=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const court=(l,s)=>card('JQK'.indexOf(l)+9+13*s);
function drawHome(){const cont=!S.done&&!S.fake,novo=!cont&&!stat.h,c=S.cfg,d=stat.day[today()],
  sub=cont?`${c.mode==='carreira'?STAGES[c.stage].n:MODE[c.mode]}, mão ${S.hand}, ${fmt(S.p[0].chips+S.p[0].total)} fichas`:'';
  const main=(m,t,s)=>`<button class="play" data-m="${m}"><b>${t}</b><span>${s}</span></button>`;
  const b=(m,i,t,s)=>`<button class="hb" data-m="${m}">${ico(i)}<span><b>${t}</b>${s}</span></button>`;
  const tab=(m,i,t)=>`<button data-m="${m}">${ico(i)}${t}</button>`;
  set($('home'),`<div class="hin"><div class="htop"><button data-m="avatar" aria-label="Seu avatar">${AV(opt.av)||FACES[0]}${esc(opt.nick||'Seu avatar')}</button><button data-m="missoes" aria-label="Missões, ${stat.star} estrelas"><svg class="st" viewBox="0 0 24 24"><path d="m12 2 3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z"/></svg>${stat.star}</button></div>
  <h1>Mesa de poker</h1>
  <div class="scene" aria-hidden="true"><div class="hand">${[court('J',0),court('K',0),court('Q',1)].map((x,i)=>`<i class="n${i}">${x}</i>`).join('')}</div></div>
  <nav>${cont?main('continuar','Continuar',sub):novo?main('tutorial','Aprender jogando','Uma mão guiada, passo a passo'):main('novo','Jogar','Escolha o seu jogo')}
  <div class="hg2">${cont?b('novo','plus','Novo jogo','Escolher modo'):novo?b('rapido','plus','Já sei jogar','Torneio de 5'):b('rivais','clock','Rivais','Sinais e placar')}${b('missoes','cup','Missões',`${Object.keys(week().d).length} de 3 cumpridas`)}${b('carreira','map','Carreira',stat.car>=STAGES.length?'Completa':`Fase ${stat.car+1} de ${STAGES.length}`)}${b('hoje','cal','Hoje',d&&pzDone()?'Tudo feito':'Desafio do dia')}</div></nav>
  <div class="tabs">${tab('licoes','cap','Escola')}${tab('stats','user','Perfil')}${tab('ach','cup','Conquistas')}${tab('regras','book','Regras')}${tab('ajustes','gear','Ajustes')}</div></div>`)}
function showHome(){HOME=true;clearTimeout(timer);drawHome();$('home').classList.remove('bye');$('home').hidden=false;document.body.classList.add('home')}
function hideHome(){if(!HOME)return;HOME=false;const h=$('home');document.body.classList.remove('home');if(RM||h.hidden){h.hidden=true;return}
  h.classList.add('bye');setTimeout(()=>{h.classList.remove('bye');if(!HOME)h.hidden=true},620)}
