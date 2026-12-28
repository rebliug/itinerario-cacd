/* Deixa tudo das questões no aparelho: com internet, baixa o que falta (textos, gabaritos, figuras e fotos da Wiki).
   Se o site for fechado no meio, continua de onde parou na próxima vez. */
(function(){
if(!('serviceWorker'in navigator)||!window.caches)return;
let indo=false,el=null,some=0;
const diz=(t,dur)=>{if(!el){el=document.createElement('div');el.id='offAviso';el.setAttribute('role','status');document.body.appendChild(el)}
 el.textContent=t;el.hidden=!t||page==='rascunho';clearTimeout(some);if(dur)some=setTimeout(()=>{el.hidden=true},dur)};
async function lista(){const r=await fetch(__arq('offline.json'));if(!r.ok)throw new Error('lista '+r.status);const L=await r.json();
 const u=[...L.arquivos,...L.fotos].map(a=>new URL(a,location.href).href);
 for(const[pasta,nomes]of Object.entries(L.figuras))for(const n of nomes)u.push(new URL('../itinerario-cacd-arquivos/'+pasta+n,location.href).href);
 return u}
async function baixa(){if(indo||navigator.onLine===false||!navigator.serviceWorker.controller)return;indo=true;
 try{const c=await caches.open('itin-v2'),tem=new Set((await c.keys()).map(q=>q.url.split('?')[0])),todos=await lista(),falta=todos.filter(u=>!tem.has(u));
  if(!falta.length){window.__offline={falta:0,total:todos.length};return}
  try{navigator.storage&&navigator.storage.persist&&await navigator.storage.persist()}catch(e){}
  let i=0,ok=0,ruim=0;
  const um=async()=>{while(i<falta.length&&ruim<25){const u=falta[i++];
    try{const r=await fetch(u);if(!r.ok)throw 0;await r.arrayBuffer();if(!await c.match(u,{ignoreSearch:true}))await c.put(u,await fetch(u));ok++;ruim=0}catch(e){ruim++}
    window.__offline={falta:falta.length-ok,total:todos.length};
    diz('Baixando para usar sem internet: '+Math.floor((todos.length-falta.length+ok)/todos.length*100)+'%')}};
  await Promise.all([um(),um(),um(),um(),um(),um()]);
  if(ok===falta.length)diz('Pronto para usar sem internet ✓',6000);else diz('Faltou baixar '+(falta.length-ok)+' arquivos. Continua com internet.',8000)
 }catch(e){console.warn('offline',e.message);if(el)el.hidden=true}finally{indo=false}}
window.__baixaTudo=baixa;
setTimeout(baixa,9000);
addEventListener('online',()=>setTimeout(baixa,3000));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(baixa,3000)});
navigator.serviceWorker.addEventListener('controllerchange',()=>setTimeout(baixa,9000));
})();
