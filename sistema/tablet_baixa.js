/* Tablet: guarda sozinho até 20 GB das próximas aulas, tiradas do Meu HD, para ver sem internet.
   Ordem (pedido de 01/01): São Luís primeiro, repartido pelo peso de cada matéria na prova; o que sobrar vai para os outros cursos.
   Aula vista sai do aparelho e dá lugar à próxima. A lista do que há no HD é Itinerario/tablet_videos.json. */
(function(){
const UA=navigator.userAgent,lado=Math.min(screen.width,screen.height);
const tablet=/Android/.test(UA)&&lado>=600||/iPad/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1;
const MAN='Itinerario/tablet_videos.json',LIM=20e9,CX='itin-aulas',MEU='itin_tab_baixadas';
const chave=id=>new URL('__aula/'+id,location.href).href;
const le=()=>{try{return JSON.parse(localStorage.getItem(MEU))||{}}catch(e){return{}}},gr=o=>{try{localStorage.setItem(MEU,JSON.stringify(o))}catch(e){}};
const PESO=[[/espec/i,40],[/portugu/i,30],[/goi|realidade|munic/i,10],[/legisla/i,10],[/racioc/i,5],[/inform/i,5],[/./,1]];
const gb=n=>(n/1e9).toFixed(1).replace('.',',');
let pilula=null,calada=false;
const diz=t=>{window.__tabStatus=t;dispatchEvent(new Event('tabstatus'));if(calada)return;if(!t){pilula&&pilula.remove();pilula=null;return}
 if(!pilula){pilula=document.createElement('button');pilula.type='button';pilula.id='tabBx';pilula.onclick=()=>{calada=true;pilula.remove();pilula=null};
  pilula.style.cssText='position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60;max-width:80vw;padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 13px/1.3 var(--ui);box-shadow:0 2px 10px rgba(0,0,0,.25);text-align:left';
  document.body.appendChild(pilula)}
 pilula.textContent=t};
/* o que baixar, na ordem: {id,rel,tam,curso} */
const K=u=>{const k=String(window.__aulaK(u)),p=k.split('\n')[0];
 return{id:p.replace(/^yt:/,''),visto:!!(window.__aulaVista&&__aulaVista(u))||!!(window.__aulaOculta&&__aulaOculta(k)),meio:!!(window.__vtRec&&(__vtRec(k)||{}).t>=5)}};
function escolhe(cursos,arquivos,tenho){const hd=window.__hd;
 const nao=(()=>{try{return JSON.parse(localStorage.getItem('itin_tab_nao'))||{}}catch(e){return{}}})();   /* apagadas à mão */
 const filas=cursos.map((c,i)=>{const slm=/^SLMB\b/i.test(c.nome),q=[];
  for(const a of c.aulas||[]){if(!a.u)continue;const k=K(a.u);if(!k.id||k.id==='gran:'||k.visto||nao[k.id])continue;const f=hd.acha(arquivos,hd.infoDe(c,a));if(f)q.push({id:k.id,rel:f.rel,tam:f.tam,curso:c.nome,meio:k.meio})}
  return{i,slm,q,peso:slm?PESO.find(p=>p[0].test(c.nome))[1]:1,soma:0,n:0}});
 const L=[],ja=new Set();let total=0;
 /* primeiro as que a pessoa está no meio */
 for(const fi of filas)fi.q=fi.q.filter(x=>{if(!x.meio||ja.has(x.id)||total+x.tam>LIM)return true;ja.add(x.id);ja.add(x.rel);total+=x.tam;L.push(x);return false});
 const enche=(grupo,max)=>{for(;;){let m=null;for(const f of grupo)if(f.q.length&&f.n<max&&(!m||f.soma/f.peso<m.soma/m.peso))m=f;if(!m)return;
   const x=m.q.shift();if(ja.has(x.id)||ja.has(x.rel))continue;const custa=tenho[x.id]===false?0:x.tam;if(total+custa>LIM){m.q.length=0;continue}
   ja.add(x.id);ja.add(x.rel);total+=custa;m.soma+=x.tam;m.n++;L.push(x)}};
 enche(filas.filter(f=>f.slm),1e9);enche(filas.filter(f=>!f.slm),15);return L}
window.__tabEscolhe=escolhe;
if(!tablet||!window.caches)return;   /* só o tablet baixa */
let indo=false,trava=null;
const acorda=async()=>{try{trava=await navigator.wakeLock.request('screen')}catch(e){}};
const pausado=()=>{try{return !!+localStorage.getItem('itin_tab_pausa')}catch(e){return false}};
async function roda(ja){if(ja===true)calada=false;if(indo||pausado()||navigator.onLine===false)return;const AI=window.AULAS_INST;if(!AI||!AI.length||!window.__aulaK||!window.__hd||!window.__hdArquivo)return;
 indo=true;
 try{
  const man=await(await window.__hdArquivo(MAN)).json();
  const arquivos=window.__hd.lista(man.a.map(x=>x[0]));arquivos.forEach((f,i)=>f.tam=man.a[i][1]);
  const c=await caches.open(CX),meu=le();
  /* vistas saem do aparelho (só as que este módulo guardou) */
  const vistas=new Set();for(const cu of AI)for(const a of cu.aulas||[]){if(!a.u)continue;const k=K(a.u);if(k.visto)vistas.add(k.id)}
  for(const id in meu)if(vistas.has(id)){await c.delete(chave(id));delete meu[id]}
  gr(meu);
  /* false = já está no aparelho por conta da pessoa: não conta nos 20 GB */
  const tenho={};for(const cu of AI)for(const a of cu.aulas||[]){if(!a.u)continue;const id=K(a.u).id;if(!meu[id]&&await c.match(chave(id)))tenho[id]=false}
  const L=escolhe(AI,arquivos,tenho);
  /* o que saiu da lista e era deste módulo vai embora, para os 20 GB valerem */
  const quero=new Set(L.map(x=>x.id));for(const id in meu)if(!quero.has(id)){await c.delete(chave(id));delete meu[id]}
  gr(meu);
  try{navigator.storage&&navigator.storage.persist&&await navigator.storage.persist()}catch(e){}
  const meta=L.reduce((s,x)=>s+(tenho[x.id]===false?0:x.tam),0);
  let feito=0,n=0;
  for(const x of L){n++;if(pausado()){diz('⏸️ Pausado com '+gb(feito)+' GB');return}if(tenho[x.id]===false)continue;if(meu[x.id]&&await c.match(chave(x.id))){feito+=x.tam;continue}
   const e=navigator.storage&&navigator.storage.estimate?await navigator.storage.estimate():null;
   if(e&&e.quota&&e.quota-e.usage<x.tam+5e8){diz('⚠️ O tablet encheu com '+gb(feito)+' GB de aulas');return}
   if(!trava||trava.released)await acorda();
   const r=await window.__hdArquivo(man.base+'/'+x.rel),tot=+r.headers.get('Content-Length')||x.tam;let lido=0,ult=0;
   const conta=new TransformStream({transform(ch,ct){lido+=ch.byteLength;if(Date.now()-ult>800){ult=Date.now();diz('⬇️ Aula '+n+' de '+L.length+' · '+gb(feito+lido)+' de '+gb(meta)+' GB')}ct.enqueue(ch)}});
   await c.put(chave(x.id),new Response(r.body.pipeThrough(conta),{status:200,headers:{'Content-Type':/\.webm$/i.test(x.rel)?'video/webm':'video/mp4','Content-Length':String(tot),'X-Nome':encodeURIComponent(x.rel.split('/').pop())}}));
   if(lido<tot){await c.delete(chave(x.id));throw new Error('o download parou no meio')}
   meu[x.id]=x.tam;gr(meu);feito+=x.tam;dispatchEvent(new Event('tabmudou'))}
  diz(feito?'✅ '+gb(feito)+' GB de aulas no tablet':'');setTimeout(()=>diz(''),15000)}
 catch(e){diz('⚠️ Aulas: '+(e.message||e))}
 finally{indo=false;try{trava&&trava.release()}catch(e){}}}
window.__tabBaixa=roda;
setTimeout(roda,20000);setInterval(roda,10*60e3);addEventListener('online',()=>setTimeout(roda,5000));
/* aula que não está no YouTube e já está guardada: toca a cópia na própria sala */
const toca=async box=>{if(box.dataset.tb)return;const s=box.closest('.sala'),g=s&&s.dataset.g;if(!g)return;box.dataset.tb='1';
 const k=decodeURIComponent(g);if(!/^gran:/.test(k))return;const u=window.__bxUrl&&await window.__bxUrl(k).catch(()=>null);if(!u||!box.isConnected)return;
 const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.dataset.vk=k;v.src=u;box.classList.remove('sala-fora');box.replaceChildren(v)};
const varre=n=>{if(n.nodeType!==1)return;const b=n.matches('.sala-v.sala-fora')?n:n.querySelector('.sala-v.sala-fora');if(b)toca(b)};
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(varre)}).observe(document.documentElement,{childList:true,subtree:true});
})();
