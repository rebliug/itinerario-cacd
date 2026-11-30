/* Minhas aulas na versão online: cada videoaula abre no YouTube */
(function(){
const nomeAula=n=>n.replace(/\.mp4$/i,'');
const cod=k=>encodeURIComponent(k).replace(/'/g,'%27');
window.__ytMarca=(k,v)=>{S.aulaOk[decodeURIComponent(k)]=v;save();render()};
const bot=u=>`<a class="b p" href="${esc(u)}" target="_blank" rel="noopener" style="text-decoration:none;white-space:nowrap;display:inline-block">▶️ YouTube</a>`;
const busca=(ph)=>`<div class="bar" style="margin-top:8px"><input id="aq" placeholder="${ph}" value="${esc(AQ)}" oninput="AQ=this.value;render();const e=document.getElementById('aq');e.focus();e.setSelectionRange(e.value.length,e.value.length)" style="width:280px;max-width:100%"></div>`;
const vista=k=>`<td style="white-space:nowrap"><label><input type="checkbox" ${S.aulaOk[k]?'checked':''} onchange="__ytMarca('${cod(k)}',this.checked)"> vista</label></td>`;
window.EXTRA=window.EXTRA||{};
window.EXTRA.aulas=function(){const Y=window.YT||{},EX=window.YT_EXTRA||{},CN=window.YT_CANAL||[];const A=D.aulas||[],q=String(AQ||'').toLowerCase();
 if(AC==='canal'){const L=CN.filter(x=>x.t.toLowerCase().includes(q));
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button><b>Canal do Instituto Diplomacia</b><span class="pill">${CN.length} vídeos públicos</span></div>${busca('Buscar vídeo...')}
  <div class="card" style="margin-top:10px"><table>${L.map(x=>`<tr><td>${esc(x.t)}</td><td style="text-align:right">${bot(x.u)}</td></tr>`).join('')||'<tr><td class="sub">Nenhum vídeo com esse nome.</td></tr>'}</table></div>`;return}
 if(AC!==null&&A[AC]){const c=A[AC],v=c.arqs.filter(a=>/\.mp4$/i.test(a.n)),f=v.filter(a=>S.aulaOk[c.pasta+'/'+a.n]).length;
  const rows=v.filter(a=>a.n.toLowerCase().includes(q)).map(a=>{const k=c.pasta+'/'+a.n,u=Y[k];
   return`<tr><td>${esc(nomeAula(a.n))}</td><td style="text-align:right">${u?bot(u):'<span class="sub">Só no PC</span>'}</td>${vista(k)}</tr>`}).join('');
  const ex=(EX[c.pasta]||[]).filter(x=>x.t.toLowerCase().includes(q)).map(x=>`<tr><td>${esc(x.t)} <span class="sub">(só no YouTube)</span></td><td style="text-align:right">${bot(x.u)}</td>${vista(c.pasta+'/yt:'+x.u)}</tr>`).join('');
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button><b>${esc(c.nome)}</b><span class="pill">${f}/${v.length} vistas</span></div>${busca('Buscar aula...')}
  <div class="card" style="margin-top:10px"><table>${rows+ex||'<tr><td class="sub">Nenhuma aula com esse nome.</td></tr>'}</table></div>`;return}
 app.innerHTML=`<h1>Minhas aulas</h1><p class="sub">As videoaulas abrem no YouTube. Os PDFs e os vídeos baixados continuam no seu PC.</p>
 <div class="grid">${A.map((c,i)=>{const v=c.arqs.filter(a=>/\.mp4$/i.test(a.n)),l=v.filter(a=>Y[c.pasta+'/'+a.n]).length,f=v.filter(a=>S.aulaOk[c.pasta+'/'+a.n]).length;
  return`<div class="card" style="cursor:pointer" onclick="AC=${i};AQ='';render()"><b>${esc(c.nome)}</b><div class="sub" style="margin:6px 0">${l} de ${v.length} com link no YouTube</div><div class="sub" style="margin:0">${f}/${v.length} vistas</div></div>`}).join('')}
 <div class="card" style="cursor:pointer" onclick="AC='canal';AQ='';render()"><b>Canal do Instituto Diplomacia</b><div class="sub" style="margin:6px 0">${CN.length} vídeos públicos</div></div></div>`};
})();
