/* Minhas aulas na versão online: cada videoaula abre no YouTube */
(function(){
const nomeAula=n=>n.replace(/\.mp4$/i,'');
const cod=k=>encodeURIComponent(k).replace(/'/g,'%27');
let LV=[];
const vid=u=>{const m=String(u).match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);return m?m[1]:''};
/* de qual escola é o curso: Instituto Diplomacia ou Gran Cursos Online */
const ehGran=c=>!!c&&(c.fonte==='gran'||/^\s*Gran\b/i.test(c.nome||''));
const nomeC=c=>ehGran(c)?String(c.nome).replace(/^\s*Gran\s*[—–-]\s*/i,''):c.nome;
/* cada curso do Gran é um bloco só dele; as matérias ficam dentro (a ordem aqui é a ordem na tela) */
const GRUPOS=[{k:'slmb',re:/^SLMB\s*·\s*/,n:'Concurso de São Luís de Montes Belos',c:'São Luís',s:'Prefeitura, nível médio',u:['matéria','matérias']},
 {k:'red',re:/^(?=Redação Sob Medida|Análise por Bancas)/,n:'Curso de Redação',c:'Redação',s:'Treino de discursivas',u:['módulo','módulos']},
 {k:'out',re:/^/,n:'Outros cursos do Gran',c:'Gran',s:'',u:['curso','cursos']}];
const grupoDe=c=>GRUPOS.find(g=>g.re.test(nomeC(c)));
const matDe=c=>nomeC(c).replace(grupoDe(c).re,'');
const escola=c=>ehGran(c)?'Gran · '+grupoDe(c).n:'Instituto Diplomacia';
const rotulo=c=>ehGran(c)?grupoDe(c).c+' · '+matDe(c):c.nome;
const pl=(n,s,p)=>n+' '+(n===1?s:p);
const bot=(u,t,k)=>{const i=LV.push({u,t,k})-1,r=window.__vtGet&&window.__vtGet(k||('yt:'+vid(u)));return`<button class="b p" type="button" onclick="__ytVer(${i})" style="white-space:nowrap">${r?__ico('relogio')+' Continuar '+__vtHm(r.t):__ico('tocar')+' Assistir'}</button>`};
const pcss=document.createElement('style');pcss.textContent=`#ytPlayer{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px}
#ytPlayer .yt-box{width:min(980px,100%);max-height:100%;overflow:auto;background:var(--card);color:var(--ink);border-radius:14px}
#ytPlayer .yt-hd{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 12px}
#ytPlayer .yt-hd b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#ytPlayer .yt-v{position:relative;aspect-ratio:16/9;background:#000}#ytPlayer iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#ytPlayer .yt-ft{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:10px 12px;font-size:14px}
#ytPlayer .yt-ft a{color:var(--mut);font-size:13px}
body.yt-on{overflow:hidden}
@media(max-width:760px){#ytPlayer{padding:0;align-items:center}#ytPlayer .yt-box{border-radius:0}}
.aulas-grupo-h{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 12px;margin:32px 0 12px}
.aulas-grupo-h h2{margin:0}
.aulas-grupo-h .sub{margin:0;font-size:14px}
.aulas-esc{margin:18px 0 0}
.aulas-esc .chip{font-size:14px;padding:7px 14px}
p.aulas-escola{margin:-4px 0 10px;font-size:14px}
.sala-v.sala-fora{aspect-ratio:auto;height:auto;background:var(--hov);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:28px 16px;text-align:center;border-radius:12px}
.sala-v.sala-fora p{margin:0}.sala-v.sala-fora{aspect-ratio:16/9}.sala-v>video{position:absolute;inset:0;width:100%;height:100%;background:#000}.hd-pr{display:flex;align-items:center;gap:12px;font-weight:600}.hd-pr i{width:20px;height:20px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--acc);animation:hdG .8s linear infinite}@keyframes hdG{to{transform:rotate(1turn)}}
#hdSelo{margin-left:auto}:root .hd-s{display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:6px 14px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--mut);font:600 14px/1 var(--ui);box-shadow:none;cursor:pointer}.hd-s i{width:9px;height:9px;border-radius:50%;background:#a5b0b4}.hd-s.aqui i,.hd-s.longe i{background:#1f9d55}.hd-s.aqui,.hd-s.longe{color:var(--ink)}.hd-s.pend i{background:#e6a100}
.gran-lista{display:grid;gap:24px;margin-top:20px}
.card.gran-curso{padding:0;overflow:hidden;margin:0}
.gran-curso header{padding:18px 20px 14px;background:var(--gc);color:var(--gt)}
.gran-curso header h2{margin:0;color:inherit;font-size:21px;line-height:1.25;text-wrap:balance}
.gran-curso header p{margin:4px 0 10px;font-size:14px;color:inherit}
.gran-curso header .aulas-prog{color:inherit;margin:0}
.gran-curso header .meter{background:var(--gm)}.gran-curso header .meter i{background:var(--gt)}
.gran-slmb{--gc:#0f3742;--gt:#fff;--gm:rgba(255,255,255,.25)}
.gran-red{--gc:#f2b705;--gt:#2a1f00;--gm:rgba(42,31,0,.2)}
.gran-out{--gc:var(--hov);--gt:var(--ink);--gm:var(--line)}
.gran-mat{display:grid;grid-template-columns:minmax(0,1fr) minmax(120px,260px) 14px;align-items:center;gap:4px 18px;width:100%;min-height:56px;padding:10px 20px;border:0;border-radius:0;border-top:1px solid var(--line);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.gran-mat:first-child{border-top:0}.gran-mat:hover{background:var(--hov)}.gran-mat:focus-visible{outline:3px solid var(--acc);outline-offset:-3px}
.gran-mat b{font-size:16px;line-height:1.3}.gran-mat .aulas-prog{margin:0}.gran-mat .aulas-prog span{min-width:86px;text-align:right;font-variant-numeric:tabular-nums}
.gran-ir{font-size:20px;color:var(--mut)}
.gran-nota{margin:0;padding:10px 20px 12px;border-top:1px solid var(--line);font-size:13px;color:var(--mut)}
@media(max-width:620px){.gran-curso header{padding:16px 16px 12px}.gran-mat{grid-template-columns:minmax(0,1fr) 14px;padding:10px 16px}.gran-mat .aulas-prog{grid-column:1;grid-row:2}.gran-ir{grid-column:2;grid-row:1/3}.gran-nota{padding:10px 16px 12px}}`;document.head.appendChild(pcss);
window.__ytFecha=()=>{if(window.__pipFecha)__pipFecha(true);const at=window.__ytAtual;if(at&&at.tocou&&window.__vtTick)window.__vtTick(at.k,at.t,at.d,true);window.__ytAtual=null;const o=document.getElementById('ytPlayer');if(o)o.remove();document.body.classList.remove('yt-on')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')__ytFecha()});
window.__ytVer=i=>{const v=LV[i];if(!v)return;const id=vid(v.u);__ytFecha();const vk=v.k||('yt:'+id),vr=ondeP(vk);window.__ytAtual={k:vk,t:vr?vr.t:0,d:vr?vr.d:0};
 const o=document.createElement('div');o.id='ytPlayer';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',v.t);
 o.innerHTML=`<div class="yt-box"><div class="yt-hd"><b>${esc(v.t)}</b><button class="b" type="button" onclick="__ytFecha()">✕ Fechar</button></div>
 <div class="yt-v">${id?`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1${vr?'&start='+vr.t:''}&origin=${encodeURIComponent(location.origin)}" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:''}</div>
 <div class="yt-ft">${v.k?`<label><input type="checkbox" ${vistaK(v.k)?'checked':''} onchange="__ytMarca('${cod(v.k)}',this.checked,this)"> marcar como vista</label>`:'<span></span>'}<a href="${esc(v.u)}" target="_blank" rel="noopener">O vídeo não abriu aqui? Abrir no YouTube</a></div></div>`;
 o.onclick=e=>{if(e.target===o)__ytFecha()};document.body.appendChild(o);document.body.classList.add('yt-on');const fr=o.querySelector('iframe');if(fr&&window.__ytOuvir)__ytOuvir(fr);o.querySelector('.yt-hd button').focus()};
const busca=(ph)=>`<div class="bar" style="margin-top:8px"><input id="aq" placeholder="${ph}" value="${esc(AQ)}" oninput="AQ=this.value;window.__aulasFiltra&&__aulasFiltra()" style="width:280px;max-width:100%"></div>`;
const vista=k=>`<td style="white-space:nowrap"><label><input type="checkbox" ${vistaK(k)?'checked':''} onchange="__ytMarca('${cod(k)}',this.checked,this)"> vista</label></td>`;
const SEP='\n',chaves=k=>String(k).split(SEP).filter(Boolean),vistaK=k=>chaves(k).some(x=>S.aulaOk[x]);
const oculta=k=>{try{return chaves(k).some(x=>S.aulaNao&&S.aulaNao[x])}catch(e){return false}};
/* minuto para abrir o vídeo: vale também para a aula que já contou como vista (aos 90%), senão ela reabria no começo */
const ondeP=k=>{const r=window.__vtRec&&__vtRec(k);return r&&r.t>=5?r:null};
const TXA=a=>'aula '+a.n+' '+a.t;
let SHOWO=false,AV=null,LADO=false,VTD=0;try{LADO=localStorage.getItem('sala_lado')==='0'}catch(e){}
/* escola escolhida na lista de cursos (fica guardada neste aparelho) */
let ESC='inst';try{const e=localStorage.getItem('aulas_escola');ESC=['gran','ld'].includes(e)?e:'inst'}catch(e){}
const guardaEsc=e=>{ESC=e;try{localStorage.setItem('aulas_escola',e)}catch(x){}};
window.__aulasAbre=i=>{AC=i;AV=null;AQ='';render();window.scrollTo(0,0)};
window.__aulasEsc=e=>{guardaEsc(['gran','ld'].includes(e)?e:'inst');render();window.scrollTo(0,0)};
const botSala=(ci,ai,k)=>{const r=window.__vtGet&&window.__vtGet(k);return`<button class="b p" type="button" onclick="__salaIr(${ci},${ai})" style="white-space:nowrap">${r?__ico('relogio')+' Continuar '+__vtHm(r.t):__ico('tocar')+' Assistir'}</button>`};
window.__ytOculta=(k,v)=>{if(!S.aulaNao)S.aulaNao={};for(const x of chaves(decodeURIComponent(k))){if(v)S.aulaNao[x]=true;else delete S.aulaNao[x]}save();render()};
window.__ytMostraO=()=>{SHOWO=!SHOWO;render()};
window.__salaIr=(ci,ai)=>{if(page!=='aulas')go('aulas');AC=ci;AV=ai;AQ='';render();window.scrollTo(0,0)};
(window.__onde=window.__onde||{}).aulas={le:()=>AC==null?null:[AC,AV],poe:v=>{AC=v[0];AV=v[1]}};window.__salaVai=i=>{AV=i;render();window.scrollTo(0,0)};
window.__salaLado=()=>{LADO=!LADO;try{localStorage.setItem('sala_lado',LADO?'0':'1')}catch(e){}const sl=document.querySelector('.sala'),tg=document.getElementById('salaTg');if(sl)sl.classList.toggle('fechada',LADO);if(tg)tg.setAttribute('aria-expanded',LADO?'false':'true')};
window.__salaSai=()=>{window.__ytFecha&&__ytFecha();AV=null;render()};
window.__salaMarca=(k,i,v,el)=>{if(!window.__okMarca(v,el))return;for(const x of chaves(decodeURIComponent(k))){if(v)S.aulaOk[x]=true;else delete S.aulaOk[x]}save();const b=document.getElementById('si'+i);if(b){b.classList.toggle('vista',v);const n=b.querySelector('.n');if(n){const a=(window.AULAS_INST||[])[AC];n.textContent=v?'✓':(a&&a.aulas[i]?a.aulas[i].n:'')}}};
window.__aulaOculta=oculta;window.__aulaK=u=>kaula(u);
window.__aulasZera=()=>{MAPA=null;MI=null;window.__aulasV=(window.__aulasV||0)+1};
window.__ytMarca=(k,v,el)=>{if(!window.__okMarca(v,el))return;for(const x of chaves(decodeURIComponent(k))){if(v)S.aulaOk[x]=true;else delete S.aulaOk[x]}save();render()};
let MAPA=null;const mapa=()=>{if(MAPA)return MAPA;MAPA={};const Y=window.YT||{};for(const f in Y){const id=vid(Y[f]);if(id)(MAPA[id]=MAPA[id]||[]).push(f)}
 /* aula do Gran que ganhou cópia no YouTube: a marca de vista feita antes continua valendo */
 for(const c of window.AULAS_INST||[])for(const a of c.aulas||[]){if(!a.g||!a.u)continue;const id=vid(a.u);if(id)(MAPA[id]=MAPA[id]||[]).push('gran:'+a.g)}return MAPA};
/* aula que abre no site do Gran (sem cópia no YouTube): chave própria, para a marca de vista */
const gid=u=>{const m=/^https:\/\/www\.grancursosonline\.com\.br\/aluno\/.*\/v\/([^\/?#]+)$/.exec(String(u||''));if(!m)return'';try{return decodeURIComponent(m[1])}catch(e){return m[1]}};
const kaula=u=>{if(/^hd:/.test(u||''))return u;const id=vid(u),g=id?'':gid(u);if(g)return'gran:'+g;return['yt:'+id,...(mapa()[id]||[])].join(SEP)};
/* para as Horas de estudo: o vídeo pertence a qual curso, qual é o número e o título da aula */
let MI=null,MIn=-1;window.__aulaInfo=k=>{const id=(String(k||'').match(/yt:([\w-]{11})/)||[])[1]||(String(k||'').match(/gran:[^\n]+/)||String(k||'').match(/^hd:[^\n]+/)||[])[0];if(!id)return null;const AI=window.AULAS_INST||[];
 if(!MI||MIn!==AI.length){MI={};MIn=AI.length;for(const c of AI)for(const a of c.aulas||[]){if(!a.u)continue;const v=vid(a.u)||(gid(a.u)?'gran:'+gid(a.u):/^hd:/.test(a.u)?a.u:'');if(v&&!MI[v])MI[v]={curso:c.nome,n:a.n,t:a.t}}}
 return MI[id]||null};
window.EXTRA=window.EXTRA||{};
window.EXTRA.aulas=function(){LV=[];window.__aulasFiltra=null;const AI=window.AULAS_INST||[],CN=window.YT_CANAL||[],qq=()=>String(AQ||'').toLowerCase();
 /* a busca só troca a lista (sem redesenhar a página), para o teclado do iPhone não bagunçar a tela */
 const liga=f=>{window.__aulasFiltra=()=>{const el=document.getElementById('aulasLista');if(el)el.innerHTML=f()};return`<div class="aulas-lista" id="aulasLista">${f()}</div>`};
 const vt=k=>window.__vtGet?window.__vtGet(k):null,
hm=window.__vtHm||(x=>x);
 const prog=(f,t)=>`<div class="aulas-prog"><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${f}"><i style="width:${t?Math.round(f/t*100):0}%"></i></div><span>${f}/${t} vistas</span></div>`;
 const botGran=(u,sl)=>`<a class="b p" href="${esc(u)}"${sl?` onclick="setTimeout(()=>__salaIr(${sl[0]},${sl[1]}),80)"`:''} target="_blank" rel="noopener" style="white-space:nowrap;text-decoration:none" title="Abre no site do Gran, com a sua conta">${__ico('tocar')} Assistir no Gran</a>`;
 const pdf=(c,n)=>window.__matTem&&__matTem(c.nome,n)||window.__gp&&__gp.selo(c,c.aulas.find(a=>a.n===n))?' <span class="tem-pdf">'+__ico('arquivo')+' PDF</span>':'';
 const dur=k=>{const v=(window.__durAula&&__durAula(k))||(vt(k)||{}).d||0;return v?`<span class="aula-d">${window.__durTxt(v)}</span> `:''};
 const linha=(n,tt,u,k,sl,px)=>{if(!u)return`<div class="aula fora"><span class="aula-n">${n}</span><span class="aula-t">${esc(tt)}<small>Só no site do curso</small></span></div>`;
  const v=vistaK(k),r=vt(k);
  return`<div class="aula${v?' vista':''}${oculta(k)?' oculta':''}"><span class="aula-n">${v?'✓':n}</span><span class="aula-t">${dur(k)}${esc(tt)}${px||''} ${window.__bxTag?__bxTag(k):''}${r?`<small>Parou em ${hm(r.t)}${r.d?` de ${hm(r.d)}`:''}</small>`:''}</span>
  <span class="aula-a">${window.__bxTag&&!window.__bxTem(k)?__bxTag(k,true):''}${!vid(u)&&gid(u)?botGran(u,sl):sl?botSala(sl[0],sl[1],k):bot(u,n?`Aula ${n} · ${tt}`:tt,k)}<label class="aula-v"><input type="checkbox" ${v?'checked':''} onchange="__ytMarca('${cod(k)}',this.checked,this)"> vista</label>${k.indexOf('yt:')===0||k?(oculta(k)?`<button type="button" class="aula-x rest" title="Mostrar de novo" aria-label="Mostrar de novo" onclick="__ytOculta('${cod(k)}',false)">↩</button>`:`<button type="button" class="aula-x" title="Não quero mais ver esta aula" aria-label="Não quero mais ver esta aula" onclick="__ytOculta('${cod(k)}',true)">✕</button>`):''}</span></div>`};
 if(AC==='canal'){
  app.innerHTML=`<div class="bar"><button class="b" onclick="__aulasAbre(null)">‹ Voltar</button></div><h1 class="aulas-h">Canal do Instituto Diplomacia</h1><p class="sub">${CN.length} vídeos públicos</p>${busca('Buscar vídeo...')}
  ${liga(()=>__fz.filtra(CN,x=>x.t,AQ).map(x=>linha('',x.t,x.u,'yt:'+vid(x.u))).join('')||'<p class="empty">Nenhum vídeo com esse nome.</p>')}`;return}

 if(AC!==null&&AI[AC]&&AV!==null&&AI[AC].aulas[AV]&&AI[AC].aulas[AV].u){const c=AI[AC],a=c.aulas[AV],k=kaula(a.u),id=vid(a.u),vr=ondeP(k);
  const com=c.aulas.map((x,i)=>x.u&&(i===AV||!oculta(kaula(x.u)))?{x,i}:null).filter(Boolean),pos=com.findIndex(o=>o.i===AV),ant=com[pos-1],prox=com[pos+1],nv=com.filter(o=>vistaK(kaula(o.x.u))).length;
  const itens=()=>c.aulas.map((x,i)=>{if(!x.u)return`<div class="sala-it fora"><span class="n">${x.n}</span><span class="t">${esc(x.t)}<small>Só no site do curso</small></span></div>`;
    const kk=kaula(x.u),v=vistaK(kk),r=vt(kk);return`<button type="button" class="sala-it${i===AV?' atual':''}${v?' vista':''}" id="si${i}" onclick="__salaVai(${i})"${i===AV?' aria-current="true"':''}><span class="n">${v?'✓':x.n}</span><span class="t">${dur(kk)}${esc(x.t)}${pdf(c,x.n)} ${window.__bxTag?__bxTag(kk):''}${r&&!v?`<small>Parou em ${hm(r.t)}</small>`:''}</span></button>`}).join('');
  /* esta aula já está aberta: só atualiza a lista. O player nunca é recriado, para o vídeo não parar nem voltar */
  const viva=id&&document.querySelector('#app .sala[data-id="'+id+'"]');
  if((viva||!id&&document.querySelector('#app .sala[data-g="'+cod(k)+'"]'))&&window.__salaOn&&document.querySelector('#app .sala-v iframe,#app .sala-v video')){const LL=document.getElementById('salaLista'),ck=document.getElementById('salaCk');if(LL){const y=LL.scrollTop;LL.innerHTML=itens();LL.scrollTop=y}if(ck)ck.checked=vistaK(k);return}
  /* o vídeo vem só do YouTube; aula sem cópia lá abre no Gran */
  const ifr=t=>`<iframe id="salaFr" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1${t?'&start='+t:''}&origin=${encodeURIComponent(location.origin)}" title="${esc(a.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  window.__ytFecha&&__ytFecha();window.__ytAtual={k,t:vr?vr.t:0,d:vr?vr.d:0};window.__salaOn=true;
  app.innerHTML=`<div class="bar"><button class="b" type="button" onclick="__salaSai()">‹ ${esc(rotulo(c))}</button><button class="b sala-tg" type="button" id="salaTg" onclick="__salaLado()" title="Mostrar ou esconder a lista de aulas" aria-label="Mostrar ou esconder a lista de aulas" aria-expanded="${LADO?'false':'true'}">☰</button></div>
  <div class="sala${LADO?' fechada':''}" data-id="${id||''}" data-g="${id?'':cod(k)}"><div class="sala-main">
   <div class="sala-v${id?'':' sala-fora'}">${id?ifr(vr?vr.t:0):botGran(a.u)}</div>
   <h1 class="aulas-h sala-t">Aula ${a.n} · ${esc(a.t)}</h1>
   <div class="sala-bar"><label class="aula-v"><input type="checkbox" id="salaCk" ${vistaK(k)?'checked':''} onchange="__salaMarca('${cod(k)}',${AV},this.checked,this)"> marcar como vista</label>${window.__bxTag?__bxTag(k,true):''}
    <span>${ant?`<button class="b" type="button" onclick="__salaVai(${ant.i})">‹ Anterior</button>`:''}${prox?`<button class="b p" type="button" onclick="__salaVai(${prox.i})">Próxima ›</button>`:''}</span>
    ${id?`<a href="${esc(a.u)}" target="_blank" rel="noopener">Não abriu? Abrir no YouTube</a>`:''}</div>
   <div class="card sala-mat" id="salaMat"><p class="sub">⏳ PDFs…</p></div>
  </div><div class="sala-lat"><h2>Aulas do curso</h2>${prog(nv,com.length)}<div class="sala-lista" id="salaLista">${itens()}</div></div></div>`;
  const fr=document.getElementById('salaFr');if(fr&&window.__ytOuvir)__ytOuvir(fr);if(!id)window.__ytAtual=null;
  const at=document.getElementById('si'+AV),LL=document.getElementById('salaLista');if(at&&LL)LL.scrollTop=Math.max(0,at.offsetTop-LL.clientHeight/3);window.scrollTo(0,0);
  const meu=AV;
  window.__matIdx&&Promise.all([ehGran(c)?__matIdx().catch(()=>[]):__matIdx(),window.__gp?__gp.html(c,a).catch(()=>''):'']).then(([ix,gp])=>{const el=document.getElementById('salaMat');if(!el||AV!==meu)return;
   const{a:d,o:res}=__matDe(ix,c.nome,a.n);if(!d.length&&!res.length&&!gp){el.remove();return}
   const li=o=>`<li><a href="#" onclick="__matAbre(${o.i});return false">${__ico('arquivo')} ${esc(__matNome(o.m[1]))}</a> <span class="sub">${(o.m[3]/1048576).toFixed(1)} MB</span></li>`;
   el.innerHTML=gp+(d.length?`<h2>PDF desta aula</h2><div class="mat-bt">${d.map(o=>`<button type="button" class="b p" onclick="__matAbre(${o.i})">${__ico('arquivo')} ${esc(__matNome(o.m[1]))}</button>`).join('')}</div>`:'')+(res.length?`<details><summary>Outros PDFs do curso (${res.length})</summary><ul class="sala-ul">${res.map(li).join('')}</ul></details>`:'')+'<div id="matM" class="sub"></div>'}).catch(()=>{const el=document.getElementById('salaMat');if(el)el.innerHTML='<p class="sub">⚠️ Não consegui carregar os PDFs agora.</p>'});
  return}
 if(AC!==null&&AI[AC]){const c=AI[AC],com=c.aulas.filter(a=>a.u&&!oculta(kaula(a.u))),f=com.filter(a=>vistaK(kaula(a.u))).length,nO=c.aulas.filter(a=>a.u&&oculta(kaula(a.u))).length;guardaEsc(ehGran(c)?'gran':'inst');
  app.innerHTML=`<div class="bar"><button class="b" onclick="__aulasAbre(null)">‹ Voltar</button></div><h1 class="aulas-h">${esc(ehGran(c)?matDe(c):c.nome)}</h1><p class="sub aulas-escola">${escola(c)}</p>${prog(f,com.length)}${busca('Buscar aula...')}
  ${liga(()=>__fz.filtra(c.aulas,TXA,AQ).filter(a=>SHOWO||!a.u||!oculta(kaula(a.u))).map(a=>linha(a.n,a.t,a.u,a.u?kaula(a.u):'',[AC,c.aulas.indexOf(a)],pdf(c,a.n))).join('')||'<p class="empty">Nenhuma aula com esse nome.</p>')}${nO?`<p class="aulas-oc"><button type="button" class="b" onclick="__ytMostraO()">${SHOWO?'Esconder':'Mostrar'} ocultas (${nO})</button></p>`:''}`;return}
 /* cursos separados por escola, sem perder o índice de cada um em AULAS_INST */
 const ins=[],gra=[];AI.forEach((c,i)=>(ehGran(c)?gra:ins).push(i));
 const nVid=L=>L.reduce((n,i)=>n+AI[i].aulas.filter(a=>a.u).length,0),tI=nVid(ins),tG=nVid(gra);
 const E=ESC==='ld'&&window.__ldLista?'ld':gra.length&&ESC==='gran'?'gran':'inst',daE=c=>(ehGran(c)?'gran':'inst')===E;
 const abas=gra.length?`<div class="chips aulas-esc" role="group" aria-label="Escolher a escola">${[['inst','Instituto Diplomacia',tI],['gran','Gran Cursos Online',tG],...(window.__ldLista?[['ld','Linguagem Diplomática',__ldN]]:[])].map(([v,t,n])=>`<button type="button" class="chip${E===v?' on':''}" aria-pressed="${E===v}" onclick="__aulasEsc('${v}')">${t} <span class="chip-n">${n}</span></button>`).join('')}</div>`:'';
 /* aulas começadas e não terminadas, da mais recente para a mais antiga (só da escola escolhida) */
 const cont=[],visto=new Set();AI.forEach(c=>{if(!daE(c))return;c.aulas.forEach(a=>{if(!a.u)return;const id=vid(a.u);if(visto.has(id))return;const k=kaula(a.u),r=vt(k);if(oculta(k))return;if(r&&!vistaK(k)){visto.add(id);cont.push({c,a,k,r})}})});
 cont.sort((x,y)=>(y.r.ts||0)-(x.r.ts||0));
 const blocoCont=cont.length?`<h2>Continuar</h2><div class="aulas-cont">${cont.slice(0,3).map(x=>`<div class="card aula-cont"><span class="sub">${esc(rotulo(x.c))}</span><b>Aula ${x.a.n} · ${esc(x.a.t)}</b>
  <div class="meter"><i style="width:${x.r.d?Math.min(100,Math.round(x.r.t/x.r.d*100)):0}%"></i></div>${botSala(AI.indexOf(x.c),x.c.aulas.indexOf(x.a),x.k)}</div>`).join('')}</div>`:'';
 const nbx=i=>{const n=window.__bxTem?AI[i].aulas.filter(a=>a.u&&__bxTem(kaula(a.u))).length:0;return n?`<span class="bx-tag">⬇ ${n} ${n===1?'baixada':'baixadas'}</span>`:''};
 const cartao=i=>{const c=AI[i],com=c.aulas.filter(a=>a.u&&!oculta(kaula(a.u))),f=com.filter(a=>vistaK(kaula(a.u))).length,sem=c.aulas.filter(a=>!a.u).length;
  return`<button type="button" class="card aulas-curso" onclick="__aulasAbre(${i})"><b>${esc(nomeC(c))}</b><span class="sub">${pl(com.length,'vídeo','vídeos')}${(n=>n?` · ${n===com.length?'abre':pl(n,'abre','abrem')} no site do Gran`:'')(com.filter(a=>!vid(a.u)).length)}${sem?` · ${sem} só no site do curso`:''}</span>${nbx(i)}${prog(f,com.length)}</button>`};
 const grupo=(cls,tit,info,itens)=>`<section class="aulas-grupo ${cls}"><div class="aulas-grupo-h"><h2>${tit}</h2><span class="sub">${info}</span></div><div class="aulas-cursos">${itens}</div></section>`;
 const conta=i=>{const com=AI[i].aulas.filter(a=>a.u&&!oculta(kaula(a.u)));return[com.filter(a=>vistaK(kaula(a.u))).length,com.length,com.filter(a=>!vid(a.u)).length]};
 const blocoGran=g=>{const L=gra.filter(i=>grupoDe(AI[i])===g);if(!L.length)return'';const N=L.map(conta),f=N.reduce((s,x)=>s+x[0],0),t=N.reduce((s,x)=>s+x[1],0),fora=N.reduce((s,x)=>s+x[2],0);
  return`<section class="card gran-curso gran-${g.k}" aria-labelledby="gran-${g.k}"><header><h2 id="gran-${g.k}">${g.n}</h2><p>${[g.s,pl(L.length,...g.u),pl(t,'aula','aulas')].filter(Boolean).join(', ')}</p>${prog(f,t)}</header>
  <div class="gran-mats">${L.map((i,j)=>{const[a,b]=N[j];return`<button type="button" class="gran-mat" onclick="__aulasAbre(${i})"><b>${esc(matDe(AI[i]))} ${nbx(i)}</b>${prog(a,b)}<span class="gran-ir" aria-hidden="true">›</span></button>`}).join('')}</div></section>`};
 const nT=window.__bxQtd?__bxQtd():0,verBx=window.__bxTag?`<button type="button" class="b bx-ver" onclick="go('baixadas')">⬇️ Downloads${nT?` · ${nT} ${nT===1?'aula':'aulas'}`:''}</button>`:'';
 if(E==='ld'){app.innerHTML=`<h1>Minhas aulas</h1>${abas}${verBx}${blocoCont}${__ldLista()}`;return}
 /* vitrine: um destaque grande e, embaixo, uma fileira de capas por curso */
 const itens=i=>{const L=AI[i].aulas.map((a,j)=>({a,j})).filter(o=>o.a.u&&!oculta(kaula(o.a.u)));/* sempre na ordem da aula (só quando a numeração não se repete) */return new Set(L.map(o=>+o.a.n)).size===L.length?L.sort((x,y)=>x.a.n-y.a.n):L};
 /* no Gran, a pessoa escolhe qual curso ver (ex.: só o do concurso de São Luís) */
 const grs=E==='gran'?GRUPOS.filter(g=>gra.some(i=>grupoDe(AI[i])===g&&itens(i).length)):[],gk=grs.find(g=>g.k===cursoGran()),ids=E==='inst'?ins:(gk?[gk]:GRUPOS).flatMap(g=>gra.filter(i=>grupoDe(AI[i])===g));
 const cursos=grs.length>1?`<div class="chips vt-gk" role="group" aria-label="Escolher o curso">${[{k:'',n:'Todos os cursos'},...grs].map(g=>`<button type="button" class="chip${(gk?gk.k:'')===g.k?' on':''}" aria-pressed="${(gk?gk.k:'')===g.k}" onclick="__granCurso('${g.k}')">${g.n}</button>`).join('')}</div>`:'';
 if(gk)for(let n=cont.length-1;n>=0;n--)if(grupoDe(cont[n].c)!==gk)cont.splice(n,1);
 const capa=(i,o,rot)=>{const c=AI[i],a=o.a,k=kaula(a.u),id=vid(a.u),v=vistaK(k),r=vt(k),pc=r&&r.d?Math.min(100,Math.round(r.t/r.d*100)):0;
  return`<button type="button" class="vt-c${v?' visto':''}" onclick="__salaIr(${i},${o.j})"><span class="vt-img"><em>${a.n}</em>${id?`<img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}${v?'<b class="vt-ok">✓ vista</b>':''}${window.__bxTem&&__bxTem(k)?'<b class="vt-bx">⬇ Baixada</b>':''}${pc&&!v?`<i class="vt-pc"><u style="width:${pc}%"></u></i>`:''}</span><span class="vt-t">${a.n}. ${esc(a.t)}</span>${rot?`<small>${esc(rot)}</small>`:''}</button>`};
 const fila=(t,cards,i,ini)=>`<section class="vt-s"><h2>${i==null?t:`<button type="button" onclick="__aulasAbre(${i})">${t} <span aria-hidden="true">›</span></button>`}</h2><div class="vt-w"><button type="button" class="vt-seta e" aria-label="Voltar na fileira" onclick="__vtRola(this,-1)">‹</button><div class="vt-f" data-ini="${ini||0}">${cards}</div><button type="button" class="vt-seta d" aria-label="Avançar na fileira" onclick="__vtRola(this,1)">›</button></div></section>`;
 /* destaque: a aula parada mais recente; sem nenhuma, a primeira ainda não vista */
 let d=cont[0]?{i:AI.indexOf(cont[0].c),a:cont[0].a,j:cont[0].c.aulas.indexOf(cont[0].a),r:cont[0].r}:null;
 if(!d)for(const i of ids){const o=itens(i).find(o=>!vistaK(kaula(o.a.u)));if(o){d={i,a:o.a,j:o.j};break}}
 const did=d&&vid(d.a.u);
 /* até três destaques: a aula parada e o começo pendente de outros cursos */
 const dests=d?[d]:[];for(const i of ids){if(dests.length>=3)break;if(dests.some(x=>x.i===i))continue;const o=itens(i).find(o=>!vistaK(kaula(o.a.u)));if(o)dests.push({i,a:o.a,j:o.j})}
 if(VTD>=dests.length)VTD=0;d=dests[VTD]||null;
 const nomeCapa=i=>E==='inst'?nomeC(AI[i]):matDe(AI[i]);
 const etq=i=>{const L=itens(i),f=L.filter(o=>vistaK(kaula(o.a.u))).length;return`<span class="vt-e"><i>${pl(L.length,'aula','aulas')}</i><i>${f?pl(f,'vista','vistas'):'Nova'}</i></span>`};
 /* capas em pé, uma por curso: cor própria e o nome grande */
 /* fundo de cada matéria: fotos livres do Wikimedia Commons; as de fotos/ trazem o crédito em __wf */
const CAPAS=[[/portugu/i,'capas/port'],[/ingl[eê]s|inglesa|english/i,'capas/ingl'],[/franc[eê]/i,'capas/fran'],[/espanh/i,'esp0'],[/matem|estat[ií]st/i,'rl40'],[/racioc|l[óo]gic/i,'rl11'],[/inform[áa]t/i,'in22'],[/econom/i,'real0'],[/hist[óo]ria.*(brasil)|brasil.*hist/i,'capas/hisb'],[/hist[óo]ria/i,'capas/hism'],[/geograf/i,'cer0'],[/direito internacional/i,'haia0'],[/direito|constitu|legisla/i,'stf0'],[/pol[íi]tica (externa|internacional)|rela[çc][õo]es internac/i,'itam2'],[/capacita|atua[çc][ãa]o internacional|munic[íi]p/i,'onu1'],[/pol[íi]tic/i,'bras1'],[/reda[çc]/i,'lp30'],[/emocion/i,'rl30']],RESTO=['versa0','genebra0','unesco2','con0'];
const CRED={'capas/fran':['Benh Lieu Song','domínio público','https://commons.wikimedia.org/wiki/Special:Search?search=Tour+Eiffel+Benh+Lieu+Song'],'capas/port':['Instituto Moreira Salles','domínio público','https://commons.wikimedia.org/wiki/File:Real_Gabinete_Portugu%C3%AAs_de_Leitura.jpg'],'capas/ingl':['Colin','CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Big_Ben_at_sunset_-_2014-10-27_17-30.jpg'],'capas/hisb':['Rodrigo Tetsuo Argenton','domínio público','https://commons.wikimedia.org/wiki/File:Igreja_de_S%C3%A3o_Francisco_de_Assis_(Ouro_Preto,_MG)_por_Rodrigo_Tetsuo_Argenton.jpg'],'capas/hism':['Jebulon','CC0','https://commons.wikimedia.org/wiki/File:Cross_Colosseum_Rome_Italy.jpg']};
const fotoDe=(nome,n)=>(CAPAS.find(c=>c[0].test(nome))||[0,RESTO[n%RESTO.length]])[1];
const credDe=f=>{if(CRED[f])return CRED[f];const w=Object.values(window.__wf||{}).find(v=>v[0]===f+'.jpg');return w&&[w[2],w[3],w[4]]};
const creditos=ns=>{const L=[...new Set(ns)].map(f=>[f,credDe(f)]).filter(x=>x[1]);return L.length?`<details class="vt-cr"><summary>Créditos das fotos</summary>${L.map(([f,c])=>`<a href="${c[2]}" target="_blank" rel="noopener">${esc(c[0])}, ${esc(c[1])}</a>`).join('')}</details>`:''};
const poster=(i,n)=>{const L=itens(i),f=L.filter(o=>vistaK(kaula(o.a.u))).length;return`<button type="button" class="vt-p" style="--h:${(188+n*47)%360}" onclick="__aulasAbre(${i})"><img src="fotos/${fotoDe(nomeCapa(i),n)}.jpg" alt="" loading="lazy" decoding="async" onerror="this.remove()"><strong>${esc(nomeCapa(i))}</strong><small>${f}/${L.length} vistas</small><i class="vt-pc"><u style="width:${L.length?Math.round(f/L.length*100):0}%"></u></i></button>`};
 const comAula=ids.filter(i=>itens(i).length);
 const escolha=dests.length>1?`<div class="vt-d">${dests.map((x,n)=>`<button type="button"${n===VTD?' class="on" aria-current="true"':''} onclick="__vtDest(${n})">${esc(nomeCapa(x.i))}</button>`).join('')}</div>`:'';
 const hero=d?`<div class="vt-h">${did?`<img src="https://i.ytimg.com/vi/${did}/maxresdefault.jpg" alt="" onload="if(this.naturalWidth<200)this.src='https://i.ytimg.com/vi/${did}/hqdefault.jpg'" onerror="this.remove()">`:''}<div><small>${esc(rotulo(AI[d.i]))}</small><strong>Aula ${d.a.n} · ${esc(d.a.t)}</strong>${etq(d.i)}<span class="vt-bt"><button type="button" class="vt-play" onclick="__salaIr(${d.i},${d.j})">${__ico('tocar')} ${d.r?'Continuar '+hm(d.r.t):'Assistir'}</button><button type="button" class="vt-mais" onclick="__aulasAbre(${d.i})">Ver o curso</button></span>${escolha}</div></div>`:'';
 let ug=null;const filas=ids.map(i=>{const L=itens(i);if(!L.length)return'';const n=L.findIndex(o=>!vistaK(kaula(o.a.u))),f=L.filter(o=>vistaK(kaula(o.a.u))).length;let g='';if(E==='gran'&&grupoDe(AI[i])!==ug){ug=grupoDe(AI[i]);g=`<h3 class="vt-g">${ug.n}</h3>`}return g+fila(esc(E==='inst'?nomeC(AI[i]):matDe(AI[i]))+` <em>${f}/${L.length}</em>`,L.map(o=>capa(i,o)).join(''),i,Math.max(0,n))}).join('');
 app.innerHTML=`<h1>Minhas aulas</h1>${abas}${verBx}${cursos}<div class="vt">${hero}${comAula.length>1?fila(E==='inst'?'Seus cursos':'Suas matérias',comAula.map(poster).join('')):''}${cont.length?fila('Continuar assistindo',cont.slice(0,12).map(x=>capa(AI.indexOf(x.c),{a:x.a,j:x.c.aulas.indexOf(x.a)},rotulo(x.c))).join('')):''}${filas}${comAula.length>1?creditos(comAula.map((i,n)=>fotoDe(nomeCapa(i),n))):''}${E==='inst'?`<button type="button" class="b" onclick="__aulasAbre('canal')">Canal do Instituto Diplomacia (${CN.length} vídeos públicos)</button>`:''}</div>`;
 /* cada fileira já começa na próxima aula a ver */
 document.body.classList.add('vt-pg'); app.querySelectorAll('.vt-f[data-ini]').forEach(f=>{const c=f.children[+f.dataset.ini];if(c&&+f.dataset.ini)f.scrollLeft=c.offsetLeft-f.firstElementChild.offsetLeft})};
window.__vtDest=n=>{VTD=n;render()};
window.__vtRola=(b,s)=>{const f=b.parentElement.querySelector('.vt-f');f.scrollBy({left:s*(f.clientWidth+10),behavior:'smooth'})};
const cursoGran=()=>{try{return localStorage.getItem('itinerario_gran_curso')||''}catch(e){return''}};
window.__granCurso=k=>{try{localStorage.setItem('itinerario_gran_curso',k)}catch(e){}VTD=0;render();window.scrollTo(0,0)};
const vcss=document.createElement('style');vcss.textContent=`.vt{background:var(--bg);color:var(--ink);border-radius:14px;padding:0 0 22px;margin:14px 0 40px;overflow:hidden}
.vt>.b{margin:22px 16px 0}
.vt-h{color:#fff;border-radius:14px;overflow:hidden;position:relative;display:flex;align-items:flex-end;min-height:min(62vw,440px);background:linear-gradient(135deg,#12505a,#0e1416)}
.vt-h>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vt-h>div{position:relative;width:100%;padding:90px 22px 18px;background:linear-gradient(transparent,rgba(14,20,22,.82) 55%,#0e1416)}
.vt-h small{display:block;font-size:14px;opacity:.85}.vt-h strong{display:block;max-width:640px;font-size:clamp(21px,4.6vw,34px);line-height:1.15;margin:4px 0 14px;text-wrap:balance}
.vt-bt{display:flex;flex-wrap:wrap;gap:10px}.vt-e{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.vt-e i{padding:4px 10px;border:1px solid rgba(255,255,255,.3);border-radius:7px;font:600 12px var(--ui);font-style:normal}
.vt-d{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,220px);gap:12px;margin-top:18px}.vt-d button{min-height:44px;padding:8px 0 0;border:0;border-top:3px solid rgba(255,255,255,.25);background:none;color:rgba(255,255,255,.65);font:600 12px var(--ui);text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}.vt-d button.on{border-color:#fff;color:#fff}
.vt-p{scroll-snap-align:start;position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;aspect-ratio:2/3;min-width:0;padding:14px 14px 18px;border:0;border-radius:12px;overflow:hidden;color:#fff;text-align:left;cursor:pointer;font:inherit;background:radial-gradient(120% 70% at 80% 0%,hsl(var(--h) 75% 55%),transparent 70%),linear-gradient(165deg,hsl(var(--h) 55% 30%),hsl(var(--h) 60% 9%))}
.vt-p>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.vt-p::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,10,14,.08) 30%,rgba(6,10,14,.6) 60%,rgba(6,10,14,.94))}.vt-p>:is(strong,small){position:relative;z-index:1;text-shadow:0 1px 3px #000}.vt-p>.vt-pc{z-index:1}.vt-cr{margin:18px 14px 0;font-size:12px;opacity:.65}.vt-cr a{display:inline-block;margin:6px 12px 0 0;color:inherit}.vt-p strong{font:800 clamp(17px,4.4vw,22px)/1.15 var(--ui);overflow-wrap:break-word;hyphens:auto}.vt-p small{font-size:12px;opacity:.8}
body.vt-pg main{max-width:none}
.vt-play,.vt-mais{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:8px 22px;border:0;border-radius:8px;font:700 16px var(--ui);cursor:pointer}.vt-play{background:#fff;color:#0e1416}.vt-mais{background:rgba(255,255,255,.22);color:#fff}
.vt-s{margin:22px 0 0}.vt-s h2{margin:0 16px 10px;font-size:19px;color:var(--ink);border:0}.vt-s h2 button{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.vt-s h2 em{font:500 13px var(--ui);font-style:normal;opacity:.65}.vt .vt-g{margin:30px 16px 0;padding-top:16px;border-top:1px solid var(--line);font-size:15px;color:var(--acc)}
.vt-w{position:relative}.vt-f{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - (var(--n) - 1)*10px)/var(--n));--n:2;gap:10px;overflow-x:auto;margin-inline:16px;padding:4px 0 6px;scroll-snap-type:x mandatory;scrollbar-width:none}@media(min-width:600px){.vt-f{--n:3}}@media(min-width:1100px){.vt-f{--n:4}}@media(min-width:1500px){.vt-f{--n:6}}.vt-gk{margin:14px 0 12px;padding-top:12px;border-top:1px solid var(--line)}.vt-f::-webkit-scrollbar{display:none}
.vt-c{scroll-snap-align:start;display:flex;flex-direction:column;gap:6px;min-width:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.vt-img{color:#fff;position:relative;display:grid;place-items:center;aspect-ratio:16/9;border-radius:8px;overflow:hidden;background:linear-gradient(135deg,#1c6570,#172a30)}.vt-img em{font:700 30px var(--ui);font-style:normal;opacity:.75}.vt-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.visto .vt-img img{opacity:.45}.vt-ok{position:absolute;right:6px;top:6px;padding:2px 7px;border-radius:6px;background:#1f7a45;color:#fff;font-size:12px}.vt-pc{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(255,255,255,.35)}.vt-pc u{display:block;height:100%;background:#f2b705}
.vt-t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14px;line-height:1.3}.vt-c small{font-size:12px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(hover:hover){.vt-c,.vt-p{transition:transform .18s}.vt-p:hover{filter:brightness(1.12)}.vt-f{padding-block:10px}}.vt-c:hover .vt-img{outline:3px solid var(--acc);outline-offset:-3px}.vt button:focus-visible{outline:3px solid #f2b705;outline-offset:2px}
.vt-seta{display:none;position:absolute;top:4px;bottom:44px;width:40px;z-index:2;border:0;background:rgba(10,15,17,.75);color:#fff;font-size:26px;cursor:pointer;opacity:0}.vt-seta.e{left:0}.vt-seta.d{right:0}
@media(hover:hover){.vt-seta{display:block}.vt-w:hover .vt-seta,.vt-seta:focus-visible{opacity:1}}`;document.head.appendChild(vcss);
/* Painel: a última aula começada e não terminada */
function painelAula(){if(document.getElementById('painelAula'))return;const hero=document.querySelector('#app > .hero');if(!hero)return;
 const AI=window.AULAS_INST||[];let x=null;
 AI.forEach(c=>c.aulas.forEach(a=>{if(!a.u)return;const k=kaula(a.u),r=window.__vtGet&&window.__vtGet(k);if(r&&!oculta(k)&&!vistaK(k)&&(!x||(r.ts||0)>(x.r.ts||0)))x={c,a,k,r}}));
 if(!x)return;LV=[];const pc=x.r.d?Math.min(100,Math.round(x.r.t/x.r.d*100)):0;
 hero.insertAdjacentHTML('afterend',`<div class="card aula-cont painel-aula" id="painelAula"><span class="painel-aula-l">Continuar assistindo</span><b>Aula ${x.a.n} · ${esc(x.a.t)}</b><span class="sub">${esc(rotulo(x.c))}</span><div class="meter"><i style="width:${pc}%"></i></div>${botSala(AI.indexOf(x.c),x.c.aulas.indexOf(x.a),x.k)}</div>`)}
const rp=window.render;window.render=function(){document.body.classList.remove('vt-pg');if(window.__salaOn&&!(page==='aulas'&&AC!==null&&AV!==null)){if(!(window.__pipAberto&&__pipAberto()))window.__ytFecha&&__ytFecha();window.__salaOn=false;if(page!=='aulas')AV=null}const o=rp.apply(this,arguments);try{if(page==='inicio'&&window.__privOk)painelAula()}catch(e){}return o};
window.__aulaVista=u=>{try{return vistaK(kaula(u))}catch(e){return false}};
})();
