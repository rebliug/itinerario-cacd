/* Abre o site na hora, direto do que já está guardado no aparelho (com ou sem internet), e confere por trás se saiu versão nova.
   - a página e os arquivos dela têm a "impressão digital" no endereço (?h=): o que já está guardado não é baixado de novo;
   - versão nova só entra quando todos os arquivos dela chegaram inteiros;
   - links.dat e podcasts.js mudam sozinhos ao longo do dia: vêm da internet, e a cópia guardada é o plano B. */
const V='itin-v2',AULAS='itin-aulas',RAIZ=self.registration.scope,PAG=RAIZ+'index.html',ARQS='/itinerario-cacd-arquivos/';
const inteira=r=>!!r&&r.ok&&r.status===200&&r.type==='basic';
const limpo=u=>{const x=new URL(u);x.search='';x.hash='';return x.href};
const marca=u=>(u.match(/[?&]h=([0-9a-f]{10,})/)||[])[1]||'';
/* o que a página carrega ao abrir (base) e o que só usa depois (extra) */
function lista(t){const base=new Set(),extra=new Set();
 for(const m of t.matchAll(/<(script|link)\b([^>]*)>/g)){const u=(m[2].match(/\b(?:src|href)="([^"]+)"/)||[])[1];if(!u||/^([a-z]+:|\/\/|#)/i.test(u))continue;
  (/rel="itin-extra"/.test(m[2])?extra:base).add(new URL(u,RAIZ).href)}
 return{base:[...base],extra:[...extra],v:(t.match(/<meta name="versao" content="([^"]+)"/)||[])[1]||''}}
/* baixa e confere a impressão digital: cópia velha de servidor intermediário não entra */
async function baixa(u){const h=marca(u);
 for(const modo of h?['default','reload']:['no-cache']){const r=await fetch(u,{cache:modo});if(!inteira(r))throw new Error(r.status+' '+u);if(!h)return r;
  const k=r.clone(),d=new Uint8Array(await crypto.subtle.digest('SHA-256',await r.arrayBuffer()));
  if([...d].map(n=>n.toString(16).padStart(2,'0')).join('').startsWith(h))return k}
 throw new Error('versão trocada '+u)}
async function traz(u,c){if(marca(u)&&await c.match(u))return;await c.put(u,await baixa(u))}
/* apaga a versão antiga de um arquivo só quando a nova já está guardada (sem internet, a antiga ainda serve) */
async function limpa(c,L){const nova=new Map([...L.base,...L.extra].map(u=>[limpo(u),u]));
 for(const q of await c.keys()){const n=nova.get(limpo(q.url));if(n&&n!==q.url&&marca(q.url)&&await c.match(n))await c.delete(q)}}
let andamento=null,quando=0,baixando=false,espera=[];
/* compara a página guardada com a da internet; se mudou, junta os arquivos novos e só então troca */
function confere(){return andamento||(andamento=(async()=>{
 const c=await caches.open(V),r=await fetch(PAG+'?t='+Date.now(),{cache:'no-store'});if(!inteira(r))throw new Error('página '+r.status);
 const t=await r.text(),a=await c.match(PAG);quando=Date.now();if(a&&(await a.text())===t)return;
 const L=lista(t);if(!L.base.length)throw new Error('página estranha');
 baixando=true;for(const f of espera)f();
 await Promise.all(L.base.map(u=>traz(u,c)));
 await c.put(PAG,new Response(t,{headers:{'content-type':'text/html; charset=utf-8'}}));
 await limpa(c,L);
})().finally(()=>{andamento=null;baixando=false;espera=[]}))}
const guardada=async()=>{const m=await(await caches.open(V)).match(PAG);return m?lista(await m.text()):null};
async function extras(){const L=await guardada();if(!L)return;const c=await caches.open(V);for(const u of L.extra)try{await traz(u,c)}catch(e){}
 /* a lista dos materiais em PDF já fica pronta para quando faltar internet */
 const i=new URL(ARQS+'materiais/idx.dat',RAIZ).href;try{if(!await c.match(i)){const r=await fetch(i);if(inteira(r))await c.put(i,r)}}catch(e){}
await limpa(c,L)}

self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(confere())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
 for(const k of await caches.keys()){if(k===V||k===AULAS)continue;
  /* os PDFs que já tinham sido abertos continuam guardados */
  if(k==='itin-v1'){const a=await caches.open(k),b=await caches.open(V);for(const q of await a.keys())if(q.url.includes(ARQS)){const m=await a.match(q);if(m)await b.put(q,m)}}
  await caches.delete(k)}
 await self.clients.claim()})())});
/* a página pergunta, antes de mostrar a tela, se saiu versão nova; se saiu, é avisada de que está baixando e espera */
self.addEventListener('message',e=>{const d=e.data||{};if(d.itin!=='confere')return;const diz=m=>e.source&&e.source.postMessage(m);e.waitUntil((async()=>{
 if(andamento||Date.now()-quando>3000){const f=()=>diz({itin:'baixando'});if(baixando)f();else espera.push(f);try{await confere()}catch(x){}}
 const L=await guardada();if(L)diz({itin:'versao',v:L.v});if(d.extras)await extras()})())});

/* vídeo que vem do HD de outro aparelho: a página (hd.js) busca cada pedaço pela ligação direta e devolve aqui */
async function hdFluxo(e){const u=new URL(e.request.url),T=+u.searchParams.get('t'),m=/bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range')||''),a=m?+m[1]:0,b=Math.min(m&&m[2]?+m[2]:T-1,a+(1<<20)-1,T-1);if(!(T>0)||a>=T)return new Response('',{status:416,headers:{'content-range':'bytes */'+T}});
 const cl=await self.clients.get(e.clientId)||(await self.clients.matchAll({type:'window'})).find(c=>c.visibilityState==='visible');if(!cl)return new Response('',{status:503});
 const c=new MessageChannel(),r=new Promise(ok=>{c.port1.onmessage=x=>ok(x.data);setTimeout(()=>ok(null),40000)});cl.postMessage({itin:'hd',id:u.pathname.split('/').pop(),a,n:b-a+1},[c.port2]);const d=await r;if(!d)return new Response('',{status:503});
 return new Response(d,{status:206,headers:{'content-type':u.searchParams.get('m')||'video/mp4','content-range':`bytes ${a}-${a+d.byteLength-1}/${T}`,'content-length':String(d.byteLength),'accept-ranges':'bytes','cache-control':'no-store'}})}

/* rede primeiro, com prazo: se demorar ou falhar, usa a cópia guardada */
function redeOuCopia(e,chave,prazo){const p=(async()=>{const c=await caches.open(V),g=await c.match(chave);
  const rede=fetch(e.request).then(async r=>{if(inteira(r))await c.put(chave,r.clone());return r});
  if(!g)return rede;const viva=rede.then(r=>r.ok?r:g.clone(),()=>g.clone());e.waitUntil(viva.catch(()=>{}));
  return Promise.race([viva,new Promise(k=>setTimeout(()=>k(g.clone()),prazo))])})();
 e.respondWith(p.catch(()=>new Response('',{status:504})))}
/* cópia primeiro: o que tem impressão digital não muda; o resto é renovado a cada versão nova */
function copiaOuRede(e,chave){e.respondWith((async()=>{const c=await caches.open(V),g=await c.match(chave);if(g)return g;
  try{const r=await fetch(e.request);if(inteira(r)){const k=r.clone();e.waitUntil((async()=>{
     if(marca(chave)){const d=new Uint8Array(await crypto.subtle.digest('SHA-256',await k.clone().arrayBuffer()));if(![...d].map(n=>n.toString(16).padStart(2,'0')).join('').startsWith(marca(chave)))return}
     await c.put(chave,k)})().catch(()=>{}))}return r}
  catch(x){return await c.match(chave,{ignoreSearch:true})||new Response('',{status:504})}})())}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method==='GET'&&q.url.startsWith(RAIZ+'hd-fluxo/')){e.respondWith(hdFluxo(e));return}if(q.method!=='GET'||q.headers.has('range'))return;const u=new URL(q.url);if(u.origin!==location.origin)return;
 const p=limpo(q.url);if(p===RAIZ+'sw.js'||p.startsWith(RAIZ+'baixar/'))return;
 if(q.mode==='navigate'&&(p===RAIZ||p===PAG)){e.respondWith((async()=>await(await caches.open(V)).match(PAG)||fetch(q))());if(andamento||Date.now()-quando>3000)e.waitUntil(confere().catch(()=>{}));return}
 if(!p.startsWith(RAIZ)){if(p.includes(ARQS)){if(p.includes('/img/'))copiaOuRede(e,p);/* figura de questão não muda */else redeOuCopia(e,p,6000)}return}
 if(p.endsWith('/sistema/links.dat')){redeOuCopia(e,p,8000);return}
 if(p.endsWith('/sistema/just.dat')){redeOuCopia(e,p,4000);return}
 if(p.endsWith('/sistema/podcasts.js')){redeOuCopia(e,p,2500);return}
 if(p.endsWith('/note.html')||p.endsWith('/sistema/tela.html')){redeOuCopia(e,p,4000);return}
 copiaOuRede(e,q.url)});
