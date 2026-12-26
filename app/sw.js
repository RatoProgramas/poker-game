/* Guarda o jogo no aparelho. Cada arquivo tem uma marca: só o que mudou é baixado de novo. */
const F=%ARQUIVOS%,N='mesa-de-poker',B=self.registration.scope,K=p=>B+p+'?m='+F[p];
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,12);
async function pega(c,p){if(await c.match(K(p)))return;const r=await fetch(K(p),{cache:'reload'});if(!r.ok)throw Error(p);const b=await r.arrayBuffer();if(hex(await crypto.subtle.digest('SHA-256',b))!==F[p])throw Error('antigo: '+p);await c.put(K(p),new Response(b,{headers:{'content-type':r.headers.get('content-type')||''}}))}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(N),L=Object.keys(F);while(L.length)await Promise.all(L.splice(0,8).map(p=>pega(c,p)))})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(N),v=new Set(Object.keys(F).map(K));for(const r of await c.keys())if(!v.has(r.url))await c.delete(r);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='troca')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(B))return;let p=decodeURIComponent(u.href.slice(B.length).split(/[?#]/)[0]);if(e.request.mode==='navigate'||!p)p='index.html';if(!F[p])return;e.respondWith(caches.open(N).then(c=>c.match(K(p))).then(r=>r||fetch(e.request)))});
