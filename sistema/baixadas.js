/* Aulas baixadas: o que está guardado neste aparelho para ver sem internet; dá para assistir e apagar.
   No tablet, também mostra o download automático (tablet_baixa.js) e deixa pausar ou puxar agora. */
(function(){
const CX='itin-aulas',MEU='itin_tab_baixadas',NAO='itin_tab_nao',PAUSA='itin_tab_pausa';
const es=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mb=n=>n>=1e9?(n/1e9).toFixed(2).replace('.',',')+' GB':Math.round(n/1e6)+' MB';
const le=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}},gr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const chave=id=>new URL('__aula/'+id,location.href).href;
const css=document.createElement('style');css.textContent=`.bxp-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}.bxp-top button,.bxp-i button{min-height:44px}
.bxp-i{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}
.bxp-i .bxp-n{flex:1 1 220px;min-width:0;overflow-wrap:anywhere}.bxp-i small{display:block;color:var(--mut)}
.bxp-v{width:100%;max-height:70vh;background:#000;border-radius:10px;margin-bottom:10px}`;document.head.appendChild(css);
const info=id=>{try{return window.__aulaInfo&&window.__aulaInfo(id.startsWith('gran:')?id:'yt:'+id)}catch(e){return null}};
async function junta(){const c=await caches.open(CX),L=[];
 for(const q of await c.keys()){const i=q.url.indexOf('__aula/');if(i<0)continue;let id=q.url.slice(i+7);try{id=decodeURIComponent(id)}catch(e){}
  const r=await c.match(q);let tam=+r.headers.get('Content-Length')||0;if(!tam)tam=(await r.blob()).size;
  let arq='';try{arq=decodeURIComponent(r.headers.get('X-Nome')||'')}catch(e){}
  const a=info(id);L.push({id,url:q.url,tam,curso:a&&a.curso||'Outras',n:a&&+a.n||0,nome:a&&a.t?(a.n?a.n+'. ':'')+a.t:(arq.replace(/\.(mp4|webm|mkv|m4v)$/i,'')||id),
   vista:!!(window.__aulaVista&&a&&a.u&&window.__aulaVista(a.u))||!!(window.S&&S.aulaOk&&S.aulaOk[id.startsWith('gran:')?id:'yt:'+id])})}
 return L.sort((a,b)=>a.curso.localeCompare(b.curso,'pt')||a.n-b.n||a.nome.localeCompare(b.nome,'pt',{numeric:true}))}
let vez=0;
async function desenha(){const minha=++vez;
 if(!window.caches){app.innerHTML='<h2>Aulas baixadas</h2><p>Este navegador não deixa guardar aulas.</p>';return}
 const L=await junta();let livre='';try{const e=await navigator.storage.estimate();if(e.quota)livre=' · cabem mais '+mb(e.quota-e.usage)}catch(e){}
 if(minha!==vez||page!=='baixadas')return;
 const total=L.reduce((s,x)=>s+x.tam,0),auto=!!window.__tabBaixa,parado=!!le(PAUSA,0),nao=Object.keys(le(NAO,{})).length,vistas=L.filter(x=>x.vista).length;
 let h=`<h2>Aulas baixadas</h2><p><b>${L.length}</b> ${L.length===1?'aula':'aulas'} neste aparelho · <b>${mb(total)}</b>${livre}</p>`;
 if(auto)h+=`<div class="card"><b>Download automático: ${parado?'pausado':'ligado'}</b><div id="bxpSt">${es(window.__tabStatus||'')}</div><div class="bxp-top">${parado?'':'<button class="b" data-a="agora">⬇️ Baixar agora</button>'}<button class="b" data-a="pausa">${parado?'▶️ Continuar':'⏸️ Pausar'}</button></div></div>`;
 h+='<div class="bxp-top">'+(vistas?`<button class="b" data-a="vistas">🗑️ Apagar as ${vistas} já vistas</button>`:'')+(auto&&nao?`<button class="b" data-a="voltar">↩️ Deixar baixar de novo as ${nao} apagadas</button>`:'')+'</div><div id="bxpTv"></div>';
 if(!L.length)h+='<p>Nenhuma aula guardada neste aparelho.</p>';
 let cu=null;for(const x of L){if(x.curso!==cu){cu=x.curso;const g=L.filter(y=>y.curso===cu);h+=`<h3>${es(cu)} <small>${g.length} · ${mb(g.reduce((s,y)=>s+y.tam,0))}</small></h3>`}
  h+=`<div class="bxp-i" data-id="${es(x.id)}"><div class="bxp-n">${es(x.nome)}<small>${mb(x.tam)}${x.vista?' · ✓ vista':''}</small></div><button class="b" data-a="ver">▶️ Assistir</button><button class="b" data-a="apaga">🗑️ Apagar</button></div>`}
 const d=document.createElement('div');d.innerHTML=h;app.replaceChildren(d);
 d.onclick=async e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a,row=b.closest('.bxp-i'),x=row&&L.find(y=>y.id===row.dataset.id);
  if(a==='agora'){window.__tabBaixa(true)}
  else if(a==='pausa'){gr(PAUSA,parado?0:1);if(parado)window.__tabBaixa();desenha()}
  else if(a==='voltar'){gr(NAO,{});window.__tabBaixa();desenha()}
  else if(a==='ver'){const u=await window.__bxUrl(x.id).catch(()=>null),tv=d.querySelector('#bxpTv');if(!u)return;
   const v=document.createElement('video');v.className='bxp-v';v.controls=true;v.autoplay=true;v.playsInline=true;v.dataset.vk=x.id;v.src=u;tv.replaceChildren(v);v.scrollIntoView({block:'center'})}
  else if(a==='apaga'){if(confirm('Apagar deste aparelho a aula "'+x.nome+'"?'))apaga([x])}
  else if(a==='vistas'){const V=L.filter(y=>y.vista);if(confirm('Apagar deste aparelho '+V.length+' aulas já vistas?'))apaga(V)}}}
/* o que a pessoa apaga não volta sozinho no download automático */
async function apaga(itens){const c=await caches.open(CX),meu=le(MEU,{}),nao=le(NAO,{});
 for(const x of itens){await c.delete(x.url);delete meu[x.id];if(!x.vista)nao[x.id]=1}gr(MEU,meu);gr(NAO,nao);desenha()}
addEventListener('tabstatus',()=>{if(typeof page==='undefined'||page!=='baixadas')return;const s=document.getElementById('bxpSt');if(s)s.textContent=window.__tabStatus||''});
addEventListener('tabmudou',()=>{if(typeof page!=='undefined'&&page==='baixadas'&&!document.querySelector('.bxp-v'))desenha()});
(window.EXTRA=window.EXTRA||{}).baixadas=()=>{app.innerHTML='<h2>Aulas baixadas</h2><p>Procurando…</p>';desenha()};
})();
