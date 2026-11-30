/* Minhas aulas na versão online: cada videoaula abre no YouTube */
(function(){
const nomeAula=n=>n.replace(/\.mp4$/i,'');
const cod=k=>encodeURIComponent(k).replace(/'/g,'%27');
window.__ytMarca=(k,v)=>{S.aulaOk[decodeURIComponent(k)]=v;save();render()};
let LV=[];
const vid=u=>{const m=String(u).match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);return m?m[1]:''};
const bot=(u,t,k)=>{const i=LV.push({u,t,k})-1;return`<button class="b p" type="button" onclick="__ytVer(${i})" style="white-space:nowrap">▶️ Assistir</button>`};
const pcss=document.createElement('style');pcss.textContent=`#ytPlayer{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px}
#ytPlayer .yt-box{width:min(980px,100%);max-height:100%;overflow:auto;background:var(--card);color:var(--ink);border-radius:14px}
#ytPlayer .yt-hd{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 12px}
#ytPlayer .yt-hd b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#ytPlayer .yt-v{position:relative;aspect-ratio:16/9;background:#000}#ytPlayer iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#ytPlayer .yt-ft{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:10px 12px;font-size:14px}
#ytPlayer .yt-ft a{color:var(--mut);font-size:13px}
body.yt-on{overflow:hidden}
@media(max-width:760px){#ytPlayer{padding:0;align-items:center}#ytPlayer .yt-box{border-radius:0}}`;document.head.appendChild(pcss);
window.__ytFecha=()=>{const o=document.getElementById('ytPlayer');if(o)o.remove();document.body.classList.remove('yt-on')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')__ytFecha()});
window.__ytVer=i=>{const v=LV[i];if(!v)return;const id=vid(v.u);__ytFecha();
 const o=document.createElement('div');o.id='ytPlayer';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',v.t);
 o.innerHTML=`<div class="yt-box"><div class="yt-hd"><b>${esc(v.t)}</b><button class="b" type="button" onclick="__ytFecha()">✕ Fechar</button></div>
 <div class="yt-v">${id?`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:''}</div>
 <div class="yt-ft">${v.k?`<label><input type="checkbox" ${S.aulaOk[v.k]?'checked':''} onchange="__ytMarca('${cod(v.k)}',this.checked)"> marcar como vista</label>`:'<span></span>'}<a href="${esc(v.u)}" target="_blank" rel="noopener">O vídeo não abriu aqui? Abrir no YouTube</a></div></div>`;
 o.onclick=e=>{if(e.target===o)__ytFecha()};document.body.appendChild(o);document.body.classList.add('yt-on');o.querySelector('.yt-hd button').focus()};
const busca=(ph)=>`<div class="bar" style="margin-top:8px"><input id="aq" placeholder="${ph}" value="${esc(AQ)}" oninput="AQ=this.value;render();const e=document.getElementById('aq');e.focus();e.setSelectionRange(e.value.length,e.value.length)" style="width:280px;max-width:100%"></div>`;
const vista=k=>`<td style="white-space:nowrap"><label><input type="checkbox" ${S.aulaOk[k]?'checked':''} onchange="__ytMarca('${cod(k)}',this.checked)"> vista</label></td>`;
window.EXTRA=window.EXTRA||{};
window.EXTRA.aulas=function(){LV=[];const Y=window.YT||{},EX=window.YT_EXTRA||{},CN=window.YT_CANAL||[];const A=D.aulas||[],q=String(AQ||'').toLowerCase();
 if(AC==='canal'){const L=CN.filter(x=>x.t.toLowerCase().includes(q));
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button><b>Canal do Instituto Diplomacia</b><span class="pill">${CN.length} vídeos públicos</span></div>${busca('Buscar vídeo...')}
  <div class="card" style="margin-top:10px"><table>${L.map(x=>`<tr><td>${esc(x.t)}</td><td style="text-align:right">${bot(x.u,x.t,'')}</td></tr>`).join('')||'<tr><td class="sub">Nenhum vídeo com esse nome.</td></tr>'}</table></div>`;return}
 if(AC!==null&&A[AC]){const c=A[AC],v=c.arqs.filter(a=>/\.mp4$/i.test(a.n)),f=v.filter(a=>S.aulaOk[c.pasta+'/'+a.n]).length;
  const rows=v.filter(a=>a.n.toLowerCase().includes(q)).map(a=>{const k=c.pasta+'/'+a.n,u=Y[k];
   return`<tr><td>${esc(nomeAula(a.n))}</td><td style="text-align:right">${u?bot(u,nomeAula(a.n),k):'<span class="sub">Só no PC</span>'}</td>${vista(k)}</tr>`}).join('');
  const ex=(EX[c.pasta]||[]).filter(x=>x.t.toLowerCase().includes(q)).map(x=>`<tr><td>${esc(x.t)} <span class="sub">(só no YouTube)</span></td><td style="text-align:right">${bot(x.u,x.t,c.pasta+'/yt:'+x.u)}</td>${vista(c.pasta+'/yt:'+x.u)}</tr>`).join('');
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button><b>${esc(c.nome)}</b><span class="pill">${f}/${v.length} vistas</span></div>${busca('Buscar aula...')}
  <div class="card" style="margin-top:10px"><table>${rows+ex||'<tr><td class="sub">Nenhuma aula com esse nome.</td></tr>'}</table></div>`;return}
 app.innerHTML=`<h1>Minhas aulas</h1><p class="sub">As videoaulas abrem no YouTube. Os PDFs e os vídeos baixados continuam no seu PC.</p>
 <div class="grid">${A.map((c,i)=>{const v=c.arqs.filter(a=>/\.mp4$/i.test(a.n)),l=v.filter(a=>Y[c.pasta+'/'+a.n]).length,f=v.filter(a=>S.aulaOk[c.pasta+'/'+a.n]).length;
  return`<div class="card" style="cursor:pointer" onclick="AC=${i};AQ='';render()"><b>${esc(c.nome)}</b><div class="sub" style="margin:6px 0">${l} de ${v.length} com link no YouTube</div><div class="sub" style="margin:0">${f}/${v.length} vistas</div></div>`}).join('')}
 <div class="card" style="cursor:pointer" onclick="AC='canal';AQ='';render()"><b>Canal do Instituto Diplomacia</b><div class="sub" style="margin:6px 0">${CN.length} vídeos públicos</div></div></div>`};
})();
