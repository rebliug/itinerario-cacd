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
window.__ytFecha=()=>{const at=window.__ytAtual;if(at&&at.tocou&&window.__vtTick)window.__vtTick(at.k,at.t,at.d,true);window.__ytAtual=null;const o=document.getElementById('ytPlayer');if(o)o.remove();document.body.classList.remove('yt-on')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')__ytFecha()});
window.__ytVer=i=>{const v=LV[i];if(!v)return;const id=vid(v.u);__ytFecha();const vk=v.k||('yt:'+id),vr=window.__vtGet&&window.__vtGet(vk);window.__ytAtual={k:vk,t:vr?vr.t:0,d:vr?vr.d:0};
 const o=document.createElement('div');o.id='ytPlayer';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',v.t);
 o.innerHTML=`<div class="yt-box"><div class="yt-hd"><b>${esc(v.t)}</b><button class="b" type="button" onclick="__ytFecha()">✕ Fechar</button></div>
 <div class="yt-v">${id?`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1${vr?'&start='+vr.t:''}&origin=${encodeURIComponent(location.origin)}" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:''}</div>
 <div class="yt-ft">${v.k?`<label><input type="checkbox" ${vistaK(v.k)?'checked':''} onchange="__ytMarca('${cod(v.k)}',this.checked)"> marcar como vista</label>`:'<span></span>'}<a href="${esc(v.u)}" target="_blank" rel="noopener">O vídeo não abriu aqui? Abrir no YouTube</a></div></div>`;
 o.onclick=e=>{if(e.target===o)__ytFecha()};document.body.appendChild(o);document.body.classList.add('yt-on');const fr=o.querySelector('iframe');if(fr&&window.__ytOuvir)__ytOuvir(fr);o.querySelector('.yt-hd button').focus()};
const busca=(ph)=>`<div class="bar" style="margin-top:8px"><input id="aq" placeholder="${ph}" value="${esc(AQ)}" oninput="AQ=this.value;window.__aulasFiltra&&__aulasFiltra()" style="width:280px;max-width:100%"></div>`;
const vista=k=>`<td style="white-space:nowrap"><label><input type="checkbox" ${vistaK(k)?'checked':''} onchange="__ytMarca('${cod(k)}',this.checked)"> vista</label></td>`;
const SEP='\n',chaves=k=>String(k).split(SEP).filter(Boolean),vistaK=k=>chaves(k).some(x=>S.aulaOk[x]);
const oculta=k=>{try{return chaves(k).some(x=>S.aulaNao&&S.aulaNao[x])}catch(e){return false}};
let SHOWO=false;
window.__ytOculta=(k,v)=>{if(!S.aulaNao)S.aulaNao={};for(const x of chaves(decodeURIComponent(k))){if(v)S.aulaNao[x]=true;else delete S.aulaNao[x]}save();render()};
window.__ytMostraO=()=>{SHOWO=!SHOWO;render()};
window.__aulaOculta=oculta;
window.__ytMarca=(k,v)=>{for(const x of chaves(decodeURIComponent(k))){if(v)S.aulaOk[x]=true;else delete S.aulaOk[x]}save();render()};
let MAPA=null;const mapa=()=>{if(MAPA)return MAPA;MAPA={};const Y=window.YT||{};for(const f in Y){const id=vid(Y[f]);if(id)(MAPA[id]=MAPA[id]||[]).push(f)}return MAPA};
const kaula=u=>{const id=vid(u);return['yt:'+id,...(mapa()[id]||[])].join(SEP)};
window.EXTRA=window.EXTRA||{};
window.EXTRA.aulas=function(){LV=[];window.__aulasFiltra=null;const AI=window.AULAS_INST||[],CN=window.YT_CANAL||[],qq=()=>String(AQ||'').toLowerCase();
 /* a busca só troca a lista (sem redesenhar a página), para o teclado do iPhone não bagunçar a tela */
 const liga=f=>{window.__aulasFiltra=()=>{const el=document.getElementById('aulasLista');if(el)el.innerHTML=f()};return`<div class="aulas-lista" id="aulasLista">${f()}</div>`};
 const vt=k=>window.__vtGet?window.__vtGet(k):null,hm=window.__vtHm||(x=>x);
 const prog=(f,t)=>`<div class="aulas-prog"><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${f}"><i style="width:${t?Math.round(f/t*100):0}%"></i></div><span>${f}/${t} vistas</span></div>`;
 const linha=(n,tt,u,k)=>{if(!u)return`<div class="aula fora"><span class="aula-n">${n}</span><span class="aula-t">${esc(tt)}<small>Só no site do curso</small></span></div>`;
  const v=vistaK(k),r=vt(k);
  return`<div class="aula${v?' vista':''}${oculta(k)?' oculta':''}"><span class="aula-n">${v?'✓':n}</span><span class="aula-t">${esc(tt)}${r?`<small>Parou em ${hm(r.t)}${r.d?` de ${hm(r.d)}`:''}</small>`:''}</span>
  <span class="aula-a">${bot(u,n?`Aula ${n} · ${tt}`:tt,k)}<label class="aula-v"><input type="checkbox" ${v?'checked':''} onchange="__ytMarca('${cod(k)}',this.checked)"> vista</label>${k.indexOf('yt:')===0||k?(oculta(k)?`<button type="button" class="aula-x rest" title="Mostrar de novo" aria-label="Mostrar de novo" onclick="__ytOculta('${cod(k)}',false)">↩</button>`:`<button type="button" class="aula-x" title="Não quero mais ver esta aula" aria-label="Não quero mais ver esta aula" onclick="__ytOculta('${cod(k)}',true)">✕</button>`):''}</span></div>`};
 if(AC==='canal'){
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button></div><h1 class="aulas-h">Canal do Instituto Diplomacia</h1><p class="sub">${CN.length} vídeos públicos</p>${busca('Buscar vídeo...')}
  ${liga(()=>CN.filter(x=>x.t.toLowerCase().includes(qq())).map(x=>linha('',x.t,x.u,'yt:'+vid(x.u))).join('')||'<p class="empty">Nenhum vídeo com esse nome.</p>')}`;return}
 if(AC!==null&&AI[AC]){const c=AI[AC],com=c.aulas.filter(a=>a.u&&!oculta(kaula(a.u))),f=com.filter(a=>vistaK(kaula(a.u))).length,nO=c.aulas.filter(a=>a.u&&oculta(kaula(a.u))).length;
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button></div><h1 class="aulas-h">${esc(c.nome)}</h1>${prog(f,com.length)}${busca('Buscar aula...')}
  ${liga(()=>c.aulas.filter(a=>a.t.toLowerCase().includes(qq())&&(SHOWO||!a.u||!oculta(kaula(a.u)))).map(a=>linha(a.n,a.t,a.u,a.u?kaula(a.u):'')).join('')||'<p class="empty">Nenhuma aula com esse nome.</p>')}${nO?`<p class="aulas-oc"><button type="button" class="b" onclick="__ytMostraO()">${SHOWO?'Esconder':'Mostrar'} ocultas (${nO})</button></p>`:''}`;return}
 const tot=AI.reduce((n,c)=>n+c.aulas.filter(a=>a.u).length,0);
 /* aulas começadas e não terminadas, da mais recente para a mais antiga */
 const cont=[],visto=new Set();AI.forEach(c=>c.aulas.forEach(a=>{if(!a.u)return;const id=vid(a.u);if(visto.has(id))return;const k=kaula(a.u),r=vt(k);if(oculta(k))return;if(r&&!vistaK(k)){visto.add(id);cont.push({c,a,k,r})}}));
 cont.sort((x,y)=>(y.r.ts||0)-(x.r.ts||0));
 const blocoCont=cont.length?`<h2>Continuar</h2><div class="aulas-cont">${cont.slice(0,3).map(x=>`<div class="card aula-cont"><span class="sub">${esc(x.c.nome)}</span><b>Aula ${x.a.n} · ${esc(x.a.t)}</b>
  <div class="meter"><i style="width:${x.r.d?Math.min(100,Math.round(x.r.t/x.r.d*100)):0}%"></i></div>${bot(x.a.u,`Aula ${x.a.n} · ${x.a.t}`,x.k)}</div>`).join('')}</div><h2>Cursos</h2>`:'';
 app.innerHTML=`<h1>Minhas aulas</h1><p class="sub">${tot} videoaulas do Instituto Diplomacia. Elas tocam aqui mesmo, sem abrir o app do YouTube.</p>${blocoCont}
 <div class="aulas-cursos">${AI.map((c,i)=>{const com=c.aulas.filter(a=>a.u&&!oculta(kaula(a.u))),f=com.filter(a=>vistaK(kaula(a.u))).length,sem=c.aulas.filter(a=>!a.u).length;
  return`<button type="button" class="card aulas-curso" onclick="AC=${i};AQ='';render()"><b>${esc(c.nome)}</b><span class="sub">${com.length} vídeos${sem?` · ${sem} só no site do curso`:''}</span>${prog(f,com.length)}</button>`}).join('')}
 <button type="button" class="card aulas-curso" onclick="AC='canal';AQ='';render()"><b>Canal do Instituto Diplomacia</b><span class="sub">${CN.length} vídeos públicos</span></button></div>`};
/* Painel: a última aula começada e não terminada */
function painelAula(){if(document.getElementById('painelAula'))return;const hero=document.querySelector('#app > .hero');if(!hero)return;
 const AI=window.AULAS_INST||[];let x=null;
 AI.forEach(c=>c.aulas.forEach(a=>{if(!a.u)return;const k=kaula(a.u),r=window.__vtGet&&window.__vtGet(k);if(r&&!oculta(k)&&!vistaK(k)&&(!x||(r.ts||0)>(x.r.ts||0)))x={c,a,k,r}}));
 if(!x)return;LV=[];const pc=x.r.d?Math.min(100,Math.round(x.r.t/x.r.d*100)):0;
 hero.insertAdjacentHTML('afterend',`<div class="card aula-cont painel-aula" id="painelAula"><span class="painel-aula-l">Continuar assistindo</span><b>Aula ${x.a.n} · ${esc(x.a.t)}</b><span class="sub">${esc(x.c.nome)}</span><div class="meter"><i style="width:${pc}%"></i></div>${bot(x.a.u,`Aula ${x.a.n} · ${x.a.t}`,x.k)}</div>`)}
const rp=window.render;window.render=function(){const o=rp.apply(this,arguments);try{if(page==='inicio'&&window.__privOk)painelAula()}catch(e){}return o};
window.__aulaVista=u=>{try{return vistaK(kaula(u))}catch(e){return false}};
})();
