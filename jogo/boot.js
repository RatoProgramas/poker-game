/* Começo: retoma o jogo salvo, inclusive o formato antigo */
const hot=window.claude?.hot;hot?.snapshot(()=>({pl:!HOME,S:base(),opt,stat}));
function boot(d){let v=d&&d.S?d:null;if(!v)try{v=JSON.parse(localStorage.getItem('poker1'))}catch(e){}
  if(v){opt={...opt,...v.opt};if(v.opt?.fast&&v.opt.vc===undefined)opt.vc=opt.vr=2;delete opt.fast;stat={...structuredClone(STAT0),...v.stat};stat.mem={...STAT0.mem,...stat.mem};if(opt.big&&!opt.txt)opt.txt=1;if(!Array.isArray(opt.mesas))opt.mesas=[]}else stat=structuredClone(STAT0);
  if(stat.cash.open&&!(v?.S?.cfg?.mode==='cash'&&!v.S.done)){stat.cash.b+=stat.cash.open;stat.cash.open=0}let s=v?.S;if(s?.cfg?.mode==='noite')s.cfg.mode='torneio';if(s&&!s.cfg){s.cfg={mode:'torneio',variant:'holdem',chips:1500,pace:8,n:4};s.id=1;s.buys=1;s.log=[];s.p.forEach((p,i)=>{p.who=i;p.c0=p.chips+p.total});if(s.phase==='end'){S=s;if(s.p[0].chips>0&&s.p.filter(p=>p.chips>0).length>1)newHand();else s=null}}
  if(s?.cfg.mode==='amigo'){s.cfg.mode='livre';delete s.cfg.seed} // o desafio por código não existe mais: a partida segue como mesa livre
  resetView();if(s&&!s.done&&!s.fake&&s.cfg.mode!=='tutorial')S=s;else{makeGame({});S.fake=true}
  setLang(opt.lang);theme();if(d?.pl&&!S.fake)next();else showHome();
  accLoad()}
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
abertura();atalho();
