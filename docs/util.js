/* Limpeza e conferência de dados, e o progresso guardado na conta quando o jogo abre pelo Claude */
const ub=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),clean=(t,n=12)=>String(t??'').replace(/[^\p{L}\p{N} ._-]/gu,'').trim().slice(0,n);
const okCard=c=>Number.isInteger(c)&&c>=0&&c<52;
const MESN=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],mesT=k=>MESN[+k.slice(6)-1]+' de '+k.slice(1,5);
let store;const openStore=()=>{if(!store){store=dbOpen();store.then(o=>{if(!o.db)store=null})}return store};
const dbOpen=async()=>{const db=window.claude?.use?await Promise.race([claude.use('db'),new Promise(f=>setTimeout(()=>f(null),15000))]):null;if(!db)return{};const u=await claude.use('user');return{db,id:u?await u.id():null}};
