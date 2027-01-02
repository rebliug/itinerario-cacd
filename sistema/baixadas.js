/* Aulas baixadas: o que está guardado neste aparelho para ver sem internet; dá para assistir e apagar.
   No tablet, também mostra o download automático (tablet_baixa.js) e deixa pausar e continuar. */
(function(){
const CX='itin-aulas',MEU='itin_tab_baixadas',NAO='itin_tab_nao',PAUSA='itin_tab_pausa',ULT='itin_tab_ultima';
const es=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mb=n=>n>=1e9?(n/1e9).toFixed(2).replace('.',',')+' GB':Math.round(n/1e6)+' MB';
const le=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}},gr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const chave=id=>new URL('__aula/'+id,location.href).href;
const css=document.createElement('style');css.textContent=`.bxp-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}.bxp-top button,.bxp-i button{min-height:44px}
.bxp-i{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}
.bxp-i .bxp-n{flex:1 1 220px;min-width:0;overflow-wrap:anywhere}.bxp-i small{display:block;color:var(--mut)}
.bxp-v{width:100%;max-height:70vh;background:#000;border-radius:10px;margin-bottom:10px}
.bx-tag{display:inline-block;margin:0 4px;font:600 16px/1.4 var(--ui);white-space:nowrap;vertical-align:middle}
/* só o emoji (pedido de 02/01) */.bx-q{min-width:44px;min-height:44px;padding:0;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);font:18px/1 var(--ui);cursor:pointer}.bx-ver{min-height:44px;margin:10px 0 0}
.vt-bx{position:absolute;left:6px;bottom:8px;z-index:2;padding:2px 6px;border-radius:8px;background:rgba(0,0,0,.65);font:16px/1.4 var(--ui)}`;document.head.appendChild(css);
const vk=id=>id.startsWith('gran:')?id:'yt:'+id,vistaId=id=>!!(typeof S!=='undefined'&&S.aulaOk&&S.aulaOk[vk(id)]);
const info=id=>{try{return window.__aulaInfo&&window.__aulaInfo(id.startsWith('gran:')?id:'yt:'+id)}catch(e){return null}};
async function junta(){const c=await caches.open(CX),L=[];
 for(const q of await c.keys()){const i=q.url.indexOf('__aula/');if(i<0)continue;let id=q.url.slice(i+7);try{id=decodeURIComponent(id)}catch(e){}
  const r=await c.match(q);let tam=+r.headers.get('Content-Length')||0;if(!tam)tam=(await r.blob()).size;
  let arq='';try{arq=decodeURIComponent(r.headers.get('X-Nome')||'')}catch(e){}
  const a=info(id);L.push({id,url:q.url,tam,curso:a&&a.curso||'Outras',n:a&&+a.n||0,nome:a&&a.t?(a.n?a.n+'. ':'')+a.t:(arq.replace(/\.(mp4|webm|mkv|m4v)$/i,'')||id),
   vista:!!(window.__aulaVista&&a&&a.u&&window.__aulaVista(a.u))||vistaId(id)})}
 return L.sort((a,b)=>a.curso.localeCompare(b.curso,'pt')||a.n-b.n||a.nome.localeCompare(b.nome,'pt',{numeric:true}))}
let vez=0;
async function desenha(){const minha=++vez;
 if(!window.caches){app.innerHTML='<h2>Downloads</h2><p>Este navegador não deixa guardar aulas.</p>';return}
 const L=await junta();let livre='';try{const e=await navigator.storage.estimate();if(e.quota)livre=' · cabem mais '+mb(e.quota-e.usage)}catch(e){}
 if(minha!==vez||page!=='baixadas')return;
 const total=L.reduce((s,x)=>s+x.tam,0),auto=!!window.__tabBaixa,parado=!!le(PAUSA,0),nao=Object.keys(le(NAO,{})).length,ult=!parado&&!!le(ULT,0),vistas=L.filter(x=>x.vista).length;
 let h=`<h2>Downloads</h2><p><b>${L.length}</b> ${L.length===1?'aula':'aulas'} neste aparelho · <b>${mb(total)}</b>${livre}</p>`;
 if(auto)h+=`<div class="card"><b>Download automático: ${parado?'pausado':ult?'para depois desta aula':'ligado'}</b><div id="bxpSt">${es(window.__tabStatus||'')}</div><div class="bxp-top"><button class="b" data-a="pausa">${parado?'▶️ Continuar':'⏸️ Pausar'}</button>${parado?'':`<button class="b" data-a="ultima">${ult?'↩️ Não parar':'⏹️ Parar depois desta aula'}</button>`}</div></div>`;
 h+='<div class="bxp-top">'+(vistas?`<button class="b" data-a="vistas">🗑️ Apagar as ${vistas} já vistas</button>`:'')+(auto&&nao?`<button class="b" data-a="voltar">↩️ Deixar baixar de novo as ${nao} apagadas</button>`:'')+'</div><div id="bxpTv"></div>';
 if(!L.length)h+='<p>Nenhuma aula guardada neste aparelho.</p>';
 let cu=null;for(const x of L){if(x.curso!==cu){cu=x.curso;const g=L.filter(y=>y.curso===cu);h+=`<h3>${es(cu)} <small>${g.length} · ${mb(g.reduce((s,y)=>s+y.tam,0))}</small></h3>`}
  h+=`<div class="bxp-i" data-id="${es(x.id)}"><div class="bxp-n">${es(x.nome)}<small>${mb(x.tam)}${x.vista?' · ✓ vista':''}</small></div><button class="b" data-a="ver">▶️ Assistir</button><button class="b" data-a="apaga">🗑️ Apagar</button></div>`}
 const d=document.createElement('div');d.innerHTML=h;app.replaceChildren(d);
 d.onclick=async e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a,row=b.closest('.bxp-i'),x=row&&L.find(y=>y.id===row.dataset.id);
  if(a==='ultima'){gr(ULT,ult?0:1);if(!ult)window.__tabBaixa(true);desenha()}
  else if(a==='pausa'){gr(ULT,0);gr(PAUSA,parado?0:1);if(parado)window.__tabBaixa(true);desenha()}
  else if(a==='voltar'){gr(NAO,{});window.__tabBaixa();desenha()}
  else if(a==='ver'){const u=await window.__bxUrl(x.id).catch(()=>null),tv=d.querySelector('#bxpTv');if(!u)return;
   const v=document.createElement('video');v.className='bxp-v';v.controls=true;v.autoplay=true;v.playsInline=true;v.dataset.vk=vk(x.id);v.src=u;tv.replaceChildren(v);v.scrollIntoView({block:'center'})}
  else if(a==='apaga'){if(confirm('Apagar deste aparelho a aula "'+x.nome+'"?'))apaga([x])}
  else if(a==='vistas'){const V=L.filter(y=>y.vista);if(confirm('Apagar deste aparelho '+V.length+' aulas já vistas?'))apaga(V)}}}
/* o que a pessoa apaga não volta sozinho no download automático */
async function apaga(itens){const c=await caches.open(CX),meu=le(MEU,{}),nao=le(NAO,{});
 for(const x of itens){await c.delete(x.url);delete meu[x.id];if(!x.vista)nao[x.id]=1}gr(MEU,meu);gr(NAO,nao);desenha()}
addEventListener('tabstatus',()=>{if(typeof page==='undefined'||page!=='baixadas')return;const s=document.getElementById('bxpSt');if(s)s.textContent=window.__tabStatus||''});
addEventListener('tabmudou',()=>{if(typeof page!=='undefined'&&page==='baixadas'&&!document.querySelector('.bxp-v'))desenha()});
/* terminou de ver uma aula guardada: pergunta se apaga, como na Netflix */
const MANTER='itin_tab_manter';let antes=null;const fila=[];
const videoDe=id=>[...document.querySelectorAll('video[data-vk]')].find(v=>v.dataset.vk===vk(id));
const tem=async id=>{const r=await(await caches.open(CX)).match(chave(id));return r?{tam:+r.headers.get('Content-Length')||0}:null};
async function mostra(){if(document.getElementById('bxpFim'))return;
 const i=fila.findIndex(id=>{const v=videoDe(id);return !v||v.paused||v.ended});if(i<0)return;const id=fila.splice(i,1)[0],r=await tem(id);if(!r||le(MANTER,{})[id])return mostra();
 const a=info(id),b=document.createElement('div');b.id='bxpFim';b.setAttribute('role','dialog');
 b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));z-index:90;width:min(94vw,440px);background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:14px;box-shadow:0 6px 30px rgba(0,0,0,.4)';
 b.innerHTML=`<div><b>Aula terminada.</b> Apagar o download${r.tam?' ('+mb(r.tam)+')':''}?</div><small style="display:block;color:var(--mut);overflow-wrap:anywhere">${es(a&&a.t||'')}</small><div class="bxp-top" style="margin-bottom:0"><button class="b" data-a="sim" style="min-height:44px">🗑️ Apagar</button><button class="b" data-a="nao" style="min-height:44px">Manter</button></div>`;
 b.onclick=async e=>{const t=e.target.closest('button');if(!t)return;b.remove();
  if(t.dataset.a==='sim'){const v=videoDe(id);if(v&&v.src.startsWith('blob:'))v.pause();await(await caches.open(CX)).delete(chave(id));const meu=le(MEU,{});delete meu[id];gr(MEU,meu);if(typeof page!=='undefined'&&page==='baixadas')desenha()}
  else{const m=le(MANTER,{});m[id]=1;gr(MANTER,m)}mostra()};
 document.body.appendChild(b)}
const poeNaFila=id=>{if(!fila.includes(id))fila.push(id)};
async function olha(){if(document.hidden||!window.caches)return;
 const agora={};for(const q of await(await caches.open(CX)).keys()){const i=q.url.indexOf('__aula/');if(i<0)continue;let id=q.url.slice(i+7);try{id=decodeURIComponent(id)}catch(e){}agora[id]=vistaId(id)}
 if(antes)for(const id in agora)if(agora[id]&&antes[id]===false)poeNaFila(id);
 antes=agora;mostra()}
setInterval(olha,4000);setTimeout(olha,1500);
document.addEventListener('ended',e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.dataset.vk){const id=v.dataset.vk.replace(/^yt:/,'');poeNaFila(id);setTimeout(mostra,300)}},true);
/* marca na parte de aulas o que já está no aparelho (pedido de 02/01) */
let GUARDADAS=new Set();
const ids=k=>String(k).split('\n').map(x=>x.replace(/^yt:/,'')).filter(x=>x&&x!=='gran:');
window.__bxTem=k=>ids(k).some(id=>GUARDADAS.has(id));
window.__bxQtd=()=>GUARDADAS.size;
window.__bxTag=(k,botao)=>{if(window.__bxTem(k))return'<span class="bx-tag" title="Baixada" aria-label="Baixada">📥</span>';
 const id=ids(k)[0];if(!botao||!id||!window.__tabQuero)return'';
 return le('itin_tab_quero',[]).includes(id)?'<span class="bx-tag fila" title="Na fila" aria-label="Na fila">⏳</span>':`<button type="button" class="bx-q" data-q="${es(id)}" title="Baixar" aria-label="Baixar">⬇️</button>`};
async function marca(){if(!window.caches||document.hidden)return;const novo=new Set();
 for(const q of await(await caches.open(CX)).keys()){const i=q.url.indexOf('__aula/');if(i<0)continue;let id=q.url.slice(i+7);try{id=decodeURIComponent(id)}catch(e){}novo.add(id)}
 if(novo.size===GUARDADAS.size&&[...novo].every(x=>GUARDADAS.has(x)))return;GUARDADAS=novo;
 const f=document.activeElement;if(typeof page!=='undefined'&&page==='aulas'&&!document.getElementById('ytPlayer')&&!(f&&f.tagName==='INPUT'&&f.type!=='checkbox')){const y=scrollY;render();scrollTo(0,y)}}
setTimeout(marca,800);setInterval(marca,5000);addEventListener('tabmudou',marca);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button.bx-q');if(!b)return;e.preventDefault();e.stopPropagation();window.__tabQuero(b.dataset.q);b.outerHTML='<span class="bx-tag fila" title="Na fila" aria-label="Na fila">⏳</span>'},true);
(window.EXTRA=window.EXTRA||{}).baixadas=()=>{app.innerHTML='<h2>Downloads</h2><p>Procurando…</p>';desenha()};
})();
