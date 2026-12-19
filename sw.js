/* Deixa o site abrir sem internet: guarda cada arquivo do site e usa a cópia quando a rede falha */
const V='itin-v1';
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
 try{const r=await fetch('./index.html',{cache:'reload'});await c.put('./index.html',r.clone());await c.put('./',r.clone());
  const t=await r.text(),us=new Set((t.match(/(?:src|href)="([^"#]+)"/g)||[]).map(s=>s.slice(s.indexOf('"')+1,-1)).filter(u=>!/^(https?:|\/\/|data:|mailto:)/.test(u)));
  await Promise.all([...us].map(u=>c.add(u).catch(()=>{})))}catch(x){}
 self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k!=='itin-aulas')await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);
  try{const r=await fetch(q);if(r&&r.ok)c.put(q,r.clone());return r}
  catch(x){const m=await c.match(q,{ignoreSearch:false})||(q.mode==='navigate'?await c.match('./index.html'):null)||await c.match(q,{ignoreSearch:true});
   return m||new Response('',{status:504})}})())});
