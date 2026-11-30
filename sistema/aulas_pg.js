/* Minhas aulas na versão online: cada videoaula abre no YouTube */
(function(){
const nomeAula=n=>n.replace(/\.mp4$/i,'');
const cod=k=>encodeURIComponent(k).replace(/'/g,'%27');
let LV=[];
const vid=u=>{const m=String(u).match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);return m?m[1]:''};
const bot=(u,t,k)=>{const i=LV.push({u,t,k})-1,r=window.__vtGet&&window.__vtGet(k||('yt:'+vid(u)));return`<button class="b p" type="button" onclick="__ytVer(${i})" style="white-space:nowrap">${r?'⏱️ Continuar '+__vtHm(r.t):'▶️ Assistir'}</button>`};
const pcss=document.createElement('style');pcss.textContent=`#ytPlayer{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px}
#ytPlayer .yt-box{width:min(980px,100%);max-height:100%;overflow:auto;background:var(--card);color:var(--ink);border-radius:14px}
#ytPlayer .yt-hd{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 12px}
#ytPlayer .yt-hd b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#ytPlayer .yt-v{position:relative;aspect-ratio:16/9;background:#000}#ytPlayer iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#ytPlayer .yt-ft{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:10px 12px;font-size:14px}
#ytPlayer .yt-ft a{color:var(--mut);font-size:13px}
body.yt-on{overflow:hidden}
@media(max-width:760px){#ytPlayer{padding:0;align-items:center}#ytPlayer .yt-box{border-radius:0}}`;document.head.appendChild(pcss);
window.__ytFecha=()=>{const at=window.__ytAtual;if(at&&window.__vtTick)window.__vtTick(at.k,at.t,at.d,true);window.__ytAtual=null;const o=document.getElementById('ytPlayer');if(o)o.remove();document.body.classList.remove('yt-on')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')__ytFecha()});
window.__ytVer=i=>{const v=LV[i];if(!v)return;const id=vid(v.u);__ytFecha();const vk=v.k||('yt:'+id),vr=window.__vtGet&&window.__vtGet(vk);window.__ytAtual={k:vk,t:vr?vr.t:0,d:vr?vr.d:0};
 const o=document.createElement('div');o.id='ytPlayer';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',v.t);
 o.innerHTML=`<div class="yt-box"><div class="yt-hd"><b>${esc(v.t)}</b><button class="b" type="button" onclick="__ytFecha()">✕ Fechar</button></div>
 <div class="yt-v">${id?`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1${vr?'&start='+vr.t:''}&origin=${encodeURIComponent(location.origin)}" onload="try{this.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(e){}" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:''}</div>
 <div class="yt-ft">${v.k?`<label><input type="checkbox" ${vistaK(v.k)?'checked':''} onchange="__ytMarca('${cod(v.k)}',this.checked)"> marcar como vista</label>`:'<span></span>'}<a href="${esc(v.u)}" target="_blank" rel="noopener">O vídeo não abriu aqui? Abrir no YouTube</a></div></div>`;
 o.onclick=e=>{if(e.target===o)__ytFecha()};document.body.appendChild(o);document.body.classList.add('yt-on');o.querySelector('.yt-hd button').focus()};
const busca=(ph)=>`<div class="bar" style="margin-top:8px"><input id="aq" placeholder="${ph}" value="${esc(AQ)}" oninput="AQ=this.value;render();const e=document.getElementById('aq');e.focus();e.setSelectionRange(e.value.length,e.value.length)" style="width:280px;max-width:100%"></div>`;
const vista=k=>`<td style="white-space:nowrap"><label><input type="checkbox" ${vistaK(k)?'checked':''} onchange="__ytMarca('${cod(k)}',this.checked)"> vista</label></td>`;
const SEP='\n',chaves=k=>String(k).split(SEP).filter(Boolean),vistaK=k=>chaves(k).some(x=>S.aulaOk[x]);
window.__ytMarca=(k,v)=>{for(const x of chaves(decodeURIComponent(k))){if(v)S.aulaOk[x]=true;else delete S.aulaOk[x]}save();render()};
let MAPA=null;const mapa=()=>{if(MAPA)return MAPA;MAPA={};const Y=window.YT||{};for(const f in Y){const id=vid(Y[f]);if(id)(MAPA[id]=MAPA[id]||[]).push(f)}return MAPA};
const kaula=u=>{const id=vid(u);return['yt:'+id,...(mapa()[id]||[])].join(SEP)};
window.EXTRA=window.EXTRA||{};
window.EXTRA.aulas=function(){LV=[];const AI=window.AULAS_INST||[],CN=window.YT_CANAL||[],q=String(AQ||'').toLowerCase();
 if(AC==='canal'){const L=CN.filter(x=>x.t.toLowerCase().includes(q));
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button><b>Canal do Instituto Diplomacia</b><span class="pill">${CN.length} vídeos públicos</span></div>${busca('Buscar vídeo...')}
  <div class="card" style="margin-top:10px"><table>${L.map(x=>`<tr><td>${esc(x.t)}</td><td style="text-align:right">${bot(x.u,x.t,'')}</td></tr>`).join('')||'<tr><td class="sub">Nenhum vídeo com esse nome.</td></tr>'}</table></div>`;return}
 if(AC!==null&&AI[AC]){const c=AI[AC],L=c.aulas.filter(a=>a.t.toLowerCase().includes(q)),com=c.aulas.filter(a=>a.u),f=com.filter(a=>vistaK(kaula(a.u))).length;
  const rows=L.map(a=>{const tt=`Aula ${a.n} · ${a.t}`;if(!a.u)return`<tr><td>${esc(tt)}</td><td style="text-align:right"><span class="sub">Só no site do curso</span></td><td></td></tr>`;
   const k=kaula(a.u);return`<tr><td>${esc(tt)}</td><td style="text-align:right">${bot(a.u,tt,k)}</td>${vista(k)}</tr>`}).join('');
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button><b>${esc(c.nome)}</b><span class="pill">${f}/${com.length} vistas</span></div>${busca('Buscar aula...')}
  <div class="card" style="margin-top:10px"><table>${rows||'<tr><td class="sub">Nenhuma aula com esse nome.</td></tr>'}</table></div>`;return}
 const tot=AI.reduce((n,c)=>n+c.aulas.filter(a=>a.u).length,0);
 app.innerHTML=`<h1>Minhas aulas</h1><p class="sub">${tot} videoaulas do Instituto Diplomacia. Elas tocam aqui mesmo, sem abrir o app do YouTube.</p>
 <div class="grid">${AI.map((c,i)=>{const com=c.aulas.filter(a=>a.u),f=com.filter(a=>vistaK(kaula(a.u))).length,sem=c.aulas.length-com.length;
  return`<div class="card" style="cursor:pointer" onclick="AC=${i};AQ='';render()"><b>${esc(c.nome)}</b><div class="sub" style="margin:6px 0">${com.length} vídeos${sem?` · ${sem} só no site do curso`:''}</div><div class="sub" style="margin:0">${f}/${com.length} vistas</div></div>`}).join('')}
 <div class="card" style="cursor:pointer" onclick="AC='canal';AQ='';render()"><b>Canal do Instituto Diplomacia</b><div class="sub" style="margin:6px 0">${CN.length} vídeos públicos</div></div></div>`};
})();
