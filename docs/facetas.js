/* Facetas: passa qualquer desenho do jogo para o traço dos personagens.
   Curva vira reta, círculo vira octógono, brilho e degradê viram metade clara e metade escura. */
const zMet={vOu:['#efb233','#b0701a'],vOv:['#efb233','#b0701a'],vPr:['#d3dce5','#8794a3'],vMa:['#7d4522','#54290f'],vMh:['#8d5229','#5a2e14'],vVi:['#c62b46','#7a1026'],vPt:['#40364a','#1b1520'],vVe:['#2f8a5c','#154a31'],vAz:['#2f93ab','#135064'],vCr:['#f4ecdd','#c3b5a3'],vVd:['#cfeaf0','#8fbecb',.5],vBa:['#d9733f','#943f1c'],vSm:['#000','#000',.26],vMr:['#fff8ea','#dccbab']};
// Só ganha metade escura quem é simétrico: pessoa, taça, telhado. Os outros já têm a própria sombra
const zSim=(S,m,w)=>{let n=0,t=0;for(const s of S)for(const[x,y]of s.p){t++;if(S.some(q=>q.p.some(([a,b])=>Math.abs(2*m-x-a)<w*.08&&Math.abs(b-y)<w*.08)))n++}return n>=t*.8};
const zLuz=c=>{const f=[1,3,5].map(i=>parseInt((c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c).slice(i,i+2),16));return(f[0]*.3+f[1]*.59+f[2]*.11)/255};
const zF1=n=>+n.toFixed(1);
// Lê o caminho e devolve as partes: {p:[[x,y]…], z:fechada}
function zLe(d,k=.1){const T=d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g)||[],S=[];let i=0,c='',x=0,y=0,X=0,Y=0,qx=0,qy=0,ant='',s=null;const n=()=>+T[i++];
 const corta=f=>{const P=[];for(let j=0;j<=16;j++)P.push(f(j/16));let a=1e9,b=-1e9,e=1e9,g=-1e9;for(const[u,v]of P){a=Math.min(a,u);b=Math.max(b,u);e=Math.min(e,v);g=Math.max(g,v)}const tol=Math.max(.25,Math.hypot(b-a,g-e)*k),dp=(l,r)=>{let m=0,q=0;const[ax,ay]=P[l],[bx,by]=P[r],w=Math.hypot(bx-ax,by-ay);for(let j=l+1;j<r;j++){const h=w<.01?Math.hypot(P[j][0]-ax,P[j][1]-ay):Math.abs((bx-ax)*(ay-P[j][1])-(ax-P[j][0])*(by-ay))/w;if(h>m){m=h;q=j}}return m>tol?[...dp(l,q),...dp(q,r)]:[P[r]]};s.p.push(...dp(0,16))};
 const cub=(a,b,e,f,g,h)=>{const u=x,v=y;corta(t=>{const w=1-t;return[w*w*w*u+3*w*w*t*a+3*w*t*t*e+t*t*t*g,w*w*w*v+3*w*w*t*b+3*w*t*t*f+t*t*t*h]});qx=e;qy=f;x=g;y=h},qua=(a,b,g,h)=>{const u=x,v=y;corta(t=>{const w=1-t;return[w*w*u+2*w*t*a+t*t*g,w*w*v+2*w*t*b+t*t*h]});qx=a;qy=b;x=g;y=h};
 while(i<T.length){if(/[a-zA-Z]/.test(T[i]))c=T[i++];const r=c>='a',C=c.toUpperCase(),ox=r?x:0,oy=r?y:0;
  if(C==='Z'){if(s)s.z=1;x=X;y=Y;s=null;ant=C;continue}
  if(C==='M'){x=n()+ox;y=n()+oy;X=x;Y=y;s={p:[[x,y]],z:0};S.push(s);c=r?'l':'L';ant=C;continue}
  if(!s){s={p:[[x,y]],z:0};S.push(s);X=x;Y=y}
  if(C==='L'){x=n()+ox;y=n()+oy;s.p.push([x,y])}else if(C==='H'){x=n()+ox;s.p.push([x,y])}else if(C==='V'){y=n()+oy;s.p.push([x,y])}
  else if(C==='C')cub(n()+ox,n()+oy,n()+ox,n()+oy,n()+ox,n()+oy);else if(C==='S'){const k=/[CS]/.test(ant);cub(k?2*x-qx:x,k?2*y-qy:y,n()+ox,n()+oy,n()+ox,n()+oy)}
  else if(C==='Q')qua(n()+ox,n()+oy,n()+ox,n()+oy);else if(C==='T'){const k=/[QT]/.test(ant);qua(k?2*x-qx:x,k?2*y-qy:y,n()+ox,n()+oy)}
  else if(C==='A'){let a=Math.abs(n()),b=Math.abs(n());const f=n()*Math.PI/180,L=n(),W=n(),ex=n()+ox,ey=n()+oy,cs=Math.cos(f),sn=Math.sin(f),dx=(x-ex)/2,dy=(y-ey)/2,u=cs*dx+sn*dy,v=-sn*dx+cs*dy,l=u*u/a/a+v*v/b/b;if(l>1){a*=Math.sqrt(l);b*=Math.sqrt(l)}
   const q=(L===W?-1:1)*Math.sqrt(Math.max(0,(a*a*b*b-a*a*v*v-b*b*u*u)/(a*a*v*v+b*b*u*u)||0)),cu=q*a*v/b,cv=-q*b*u/a,mx=cs*cu-sn*cv+(x+ex)/2,my=sn*cu+cs*cv+(y+ey)/2,t0=Math.atan2((v-cv)/b,(u-cu)/a);let dt=Math.atan2((-v-cv)/b,(-u-cu)/a)-t0;if(!W&&dt>0)dt-=6.28319;if(W&&dt<0)dt+=6.28319;corta(t=>{const g=t0+dt*t;return[mx+cs*a*Math.cos(g)-sn*b*Math.sin(g),my+sn*a*Math.cos(g)+cs*b*Math.sin(g)]});x=ex;y=ey}
  else break;ant=C}
 return S.filter(s=>s.p.length>1)}
const zEsc=S=>S.map(s=>'M'+s.p.map(([a,b])=>zF1(a)+' '+zF1(b)).join(' ')+(s.z?'z':'')).join(''),zCx=S=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const s of S)for(const[x,y]of s.p){a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}return[a,c,b,d]};
// A metade direita de um polígono, para a faceta escura
const zDir=(S,m)=>S.map(s=>{const o=[],P=s.p;P.forEach((b,i)=>{const a=P[(i||P.length)-1],A=a[0]>=m,B=b[0]>=m;if(A!==B){const t=(m-a[0])/(b[0]-a[0]);o.push([m,a[1]+(b[1]-a[1])*t])}if(B)o.push(b)});return{p:o,z:1}}).filter(s=>s.p.length>2);
const zNg=(x,y,a,b,n)=>[{p:Array.from({length:n},(_,i)=>{const g=6.28319*(i+(n===8?.5:0))/n-1.5708;return[x+a*Math.cos(g),y+b*Math.sin(g)]}),z:1}];
/* o: {k: tolerância das curvas, dois: tamanho máximo que ganha duas metades (0 desliga)} */
function zFac(svg,o={}){const{k=.1,dois=90,cir=1,pt=0}=o,G={};
 svg.replace(/<(linear|radial)Gradient id="([^"]+)"([^>]*)>([\s\S]*?)<\/\1Gradient>/g,(m,t,id,at,b)=>{const v=at.match(/y2="([\d.]+)"/),h=at.match(/x2="([\d.]+)"/),st=[...b.matchAll(/<stop([^>]*)\/?>/g)].map(q=>({o:+(q[1].match(/offset="([\d.]+)/)?.[1]||0),c:q[1].match(/stop-color="([^"]+)"/)?.[1]||'#000',a:+(q[1].match(/stop-opacity="([\d.]+)/)?.[1]??1)}));G[id]={r:t==='radial',v:t==='linear'&&v&&+v[1]>0&&!(h&&+h[1]>.5),st}});
 return svg.replace(/<(circle|ellipse|rect|path)\b([^>]*?)(\/?)>/g,(m,t,at,f)=>{if(/^<path id=""/.test(m))at=at.replace('id=""','');if(!f&&t!=='path'||!cir&&t==='circle')return m;const A=n=>at.match(new RegExp('(?:^|\\s)'+n+'="([^"]*)"'))?.[1],N=(n,d=0)=>+(A(n)??d);let S,oval=0;
  if(t==='circle'||t==='ellipse'){const a=N(t==='circle'?'r':'rx'),b=N(t==='circle'?'r':'ry');S=zNg(N('cx'),N('cy'),a,b,Math.max(a,b)<2.6?4:zLuz(/^#(\w{3}|\w{6})$/.test(A('fill')||'')?A('fill'):'#000')>.8&&a>11?12:8)  ;oval=1}
  else if(t==='rect'){const x=N('x'),y=N('y'),w=N('width'),h=N('height');let r=Math.min(N('rx',N('ry')),w/2,h/2);r=r>1.2?r*.6:0;S=[{p:r?[[x+r,y],[x+w-r,y],[x+w,y+r],[x+w,y+h-r],[x+w-r,y+h],[x+r,y+h],[x,y+h-r],[x,y+r]]:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],z:1}]}
  else{if(!A('d'))return m;S=zLe(A('d'),k)}
  let R=at.replace(/(^|\s)(d|cx|cy|r|rx|ry|x|y|width|height)="[^"]*"/g,'').replace(pt?/$^/:/stroke-linecap="round"/g,'').replace(/stroke-linejoin="round"/g,'').trim();
  R=R.replace(/stroke="url\(#(\w+)\)"/g,(q,i)=>zMet[i]?`stroke="${zMet[i][0]}"`:q);
  const F=A('fill')??'',u=/^url\(#(\w+)\)/.exec(F)?.[1],[x0,y0,x1,y1]=zCx(S),w=x1-x0,h=y1-y0,meio=(x0+x1)/2,p=(S,fl,x='')=>`<path ${R.replace(/fill="[^"]*"/,'').replace(x?/stroke="[^"]*"/:/$^/,'')} d="${zEsc(S)}" fill="${fl}"${x}/>`;
  if(u==='vCe'||u==='vEs'||u==='chd')return'';
  if(u&&zMet[u]){const[a,b,op]=zMet[u];if(op)return p(S,a,A('opacity')||A('fill-opacity')?'':` opacity="${op}"`);return p(S,a)+(w>3&&h>2&&w<=Math.max(dois,90)*1.6?p(zDir(S,meio),b,' stroke="none"'):'')}
  const g=u&&G[u];
  if(g&&!g.r&&g.v&&t==='rect'&&h>40){const n=6,cor=q=>{let i=1;while(i<g.st.length-1&&g.st[i].o<q)i++;const a=g.st[i-1],b=g.st[i],z=Math.max(0,Math.min(1,(q-a.o)/(b.o-a.o||1)));return[zX(a.c,b.c,z),a.a+(b.a-a.a)*z]};
   return Array.from({length:n},(_,i)=>{const[c,a]=cor((i+.5)/n),y=y0+h*i/n;return a<.03?'':`<path ${R.replace(/fill="[^"]*"/,'')} d="M${zF1(x0)} ${zF1(y)}H${zF1(x1)}V${zF1(y+h/n+.6)}H${zF1(x0)}z" fill="${c}"${a<.99?` fill-opacity="${zF1(a*10)/10}"`:''}/>`}).join('')}
  if(g&&g.r&&g.st.some(q=>q.a===0)&&oval){const c=g.st[0];return[1,.68,.38].map(q=>`<path ${R.replace(/fill="[^"]*"/,'')} d="${zEsc(zNg((x0+x1)/2,(y0+y1)/2,w/2*q,h/2*q,8))}" fill="${c.c}" fill-opacity="${zF1(c.a*2.6)/10}"/>`).join('')}
  if(g&&!g.r){const a=g.st[Math.floor((g.st.length-1)/3)].c,b=g.st[g.st.length-1].c;if(g.st.every(q=>q.a===1))return p(S,a)+(w<200&&w>3?p(zDir(S,meio),b,' stroke="none"'):'')}
  if(u||!f&&t==='path')return`<path ${R} d="${zEsc(S)}"${f}>`;
  const ok=dois&&/^#\w{3,6}$/.test(F)&&S.every(s=>s.z)&&S.length<3&&!A('opacity')&&!A('fill-opacity')&&w>=7&&h>=6&&w<=dois&&h<=dois*1.4&&t!=='rect'&&!(oval&&zLuz(F)>.8)&&zSim(S,meio,w);
  return`<path ${R} d="${zEsc(S)}"${f}>`+(ok?p(zDir(S,meio),zE(F,.2),' stroke="none"'):'')})}

/* Onde se aplica: tudo passa uma vez só e fica guardado */
const zMemo=(f,o)=>{const M=new Map();return(...a)=>{const s=f(...a);let r=M.get(s);if(!r){if(M.size>300)M.clear();M.set(s,r=zFac(s,o))}return r}};
for(const k in SALA)SALA[k][3]=zFac(SALA[k][3]);
for(const k in CEN)if(CEN[k][2])CEN[k][2]=zFac(CEN[k][2],{k:.05,dois:60});
for(const k in LUGAR){const f=LUGAR[k];let r;LUGAR[k]=()=>r??=zFac(f(),{k:.05,dois:60})}
for(const k in CIDA)CIDA[k]=zFac(CIDA[k],{k:.07,dois:60});
for(const s of STAGES)s.em=zFac(s.em,{k:.07});
for(const k in BAR){const f=BAR[k].papel,g=BAR[k].aro;BAR[k].papel=()=>zFac(f(),{k:.06,dois:0});if(g)BAR[k].aro=(...a)=>zFac(g(...a),{dois:0})}
for(const k in ICO)ICO[k]=zFac(ICO[k],{k:.05,dois:0,pt:/h\.01/.test(ICO[k])});
['M12 1 9.200 5.200 3.200 10 2 14.500 3.700 18.300 7 19.500 10.800 17.700 10.200 20.700 8 23H16L13.800 20.700 13.200 17.700 17 19.500 20.300 18.300 22 14.500 20.800 10 14.800 5.200z','M12 22 9 18 3 12.200 1.500 7.500 3 3.800 6.800 2.200 10 3.200 12 5.500 14 3.200 17.200 2.200 21 3.800 22.500 7.500 21 12.200 15 18z','M12 1 20.500 12 12 23 3.500 12z','M12 1 15.500 2.400 17 6 16.200 8.800 19.300 8.600 22.300 11 22.500 14.600 20.200 17.800 16.700 18.300 13.200 17.200 13.800 20.700 16 23H8L10.200 20.700 10.800 17.200 7.300 18.300 3.800 17.800 1.500 14.600 1.700 11 4.700 8.600 7.800 8.800 7 6 8.500 2.400z'].forEach((d,i)=>bNp[i]=d);for(let i=0;i<4;i++)document.querySelector(`#s${i} path`).setAttribute('d',bNp[i]);
vCss.textContent=Object.keys(vBK).map(k=>`${k==='azul'?':root,':''}[data-back='${k}']{--back:url("data:image/svg+xml,${encodeURIComponent(zFac(vVe(vBK[k]),{k:.07}))}") 50%/100% 100% no-repeat}`).join('');
chipTop=zMemo(chipTop);TROPHY=zFac(TROPHY);bauSvg=zMemo(bauSvg);vBd=zMemo(vBd,{k:.05});vMe=zMemo(vMe,{k:.05});TROF=zMemo(TROF);dado=zMemo(dado);MAPA=zMemo(MAPA,{cir:0,k:.06,dois:0});salaArt=zMemo(salaArt,{dois:0});stack=zMemo(stack);
aPac=(f=>k=>{const s=f(k),i=s.indexOf('<svg',5),j=s.lastIndexOf('</svg>',s.length-7)+6;return zFac(s.slice(0,i)+'<!--r-->'+s.slice(j)).replace('<!--r-->',()=>s.slice(i,j))})(aPac);
dmV=t=>`<svg class="dmt" viewBox="0 0 20 40" aria-hidden="true"><path d="M3.600.6h12.800l3 3v32.800l-3 3H3.600l-3-3V3.600z" style="fill:#fff6e4;stroke:#b9a27e;stroke-width:.8"/><path d="M10 .6h6.400l3 3v32.800l-3 3H10z" style="fill:#e9d9bd;stroke:none"/><path d="M.6 35.400 3.600 38h12.800l3-2.600v1l-3 3H3.600l-3-3z" style="fill:#b9a27e;stroke:none"/><path d="M3.500 20h13" style="stroke:#a89271"/><path d="M10 18l2 2-2 2-2-2z" style="fill:#e2a01f;stroke:none"/>${(dmH(dmA(t),0,0)+dmH(dmB(t),0,20)).replace(/<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*>/g,(m,x,y)=>`<path d="${zEsc(zNg(+x,+y,1.950,1.950,8))}" style="fill:#22161a;stroke:none"/>`)}</svg>`;
bK='';bPrev.textContent='';theme();
