/* Documentos de referência (texto oficial), com leitura feita para o celular */
(function(){
window.DOCS=window.DOCS||[];
const X=window.EXTRA=window.EXTRA||{};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nk=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
let DA=null,DQ='';
const css=document.createElement('style');css.textContent=`
.doc-lista{display:grid;gap:12px}.doc-lista .card{text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:4px;font:inherit;color:inherit;-webkit-appearance:none;appearance:none}
.doc-top{position:-webkit-sticky;position:sticky;top:var(--doc-t,0px);z-index:20;background:var(--bg);margin:0 -14px;padding:8px 14px;display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line,rgba(127,127,127,.25))}
.doc-top select,.doc-top input{flex:1 1 0;min-width:0;width:100%;font-size:16px;padding:9px 10px;border-radius:10px;-webkit-appearance:none;appearance:none}
.doc-top select{background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 16px) 50%,calc(100% - 11px) 50%;background-size:5px 5px;background-repeat:no-repeat;padding-right:28px;text-overflow:ellipsis}
.doc-fs{flex:none;display:flex;gap:4px}.doc-fs button{min-width:40px;padding:8px 0;font-size:15px}
.doc-prog{position:absolute;left:0;bottom:-1px;height:2px;background:var(--acc,#2a7);width:0}
.doc-ler{max-width:68ch;margin:0 auto;font-size:var(--doc-fs,18px);line-height:1.7;-webkit-text-size-adjust:100%;text-size-adjust:100%;overflow-wrap:break-word;word-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}
.doc-ler h2{font-size:1.12em;line-height:1.3;margin:1.8em 0 .4em;scroll-margin-top:calc(var(--doc-t,0px) + 70px)}.doc-ler h2 small{display:block;font-size:.72em;font-weight:500;opacity:.7}
.doc-ler h3{font-size:.82em;margin:1.4em 0 .2em;opacity:.75;font-weight:600}
.doc-art{margin:0 0 1.1em;scroll-margin-top:calc(var(--doc-t,0px) + 70px)}.doc-art b{display:block;font-size:.85em;margin-bottom:.15em}
.doc-art p{margin:0 0 .45em}.doc-pre{font-style:italic}
.doc-sub{opacity:.75;font-size:15px}
.doc-topo{position:fixed;right:calc(14px + env(safe-area-inset-right));bottom:calc(var(--doc-b,0px) + 16px);z-index:30;border-radius:50% !important;width:48px !important;height:48px !important;min-height:0 !important;padding:0 !important;font-size:20px;box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:opacity .2s}
.doc-topo.on{opacity:1;pointer-events:auto}
.doc-ler mark{background:#f5d76e;color:#111;border-radius:3px;padding:0 2px}
@media(max-width:430px){.doc-top{flex-wrap:wrap}.doc-top input{flex-basis:100%;order:3}}
@media(max-width:760px){.doc-ler{font-size:var(--doc-fs,17.5px);line-height:1.72;padding:0 env(safe-area-inset-right) 0 env(safe-area-inset-left)}}`;document.head.appendChild(css);
const ps=x=>x.split('\n').map(p=>`<p>${p}</p>`).join('');
const AC={a:'aáàâã',e:'eéê',i:'ií',o:'oóôõ',u:'uúü',c:'cç'},hl=(h,ws)=>{if(!ws||!ws.length)return h;const r=new RegExp('('+ws.map(w=>w.replace(/[^a-z0-9]/g,'').replace(/[aeiouc]/g,c=>'['+AC[c]+']')).filter(Boolean).join('|')+')','gi');return h.replace(/>([^<]+)</g,(m,t)=>'>'+t.replace(r,'<mark>$1</mark>')+'<')};
const TXD=x=>x.x;const ARTS=new WeakMap();
function corpo(d){let A=ARTS.get(d);if(!A)ARTS.set(d,A=d.caps.flatMap(c=>c.a));const q=DQ.trim(),num=/^(art(igo)?\.?\s*)?(\d{1,3})$/i.exec(q);
 const ac=q&&!num?__fz.acha(A,TXD,q):null;let h='',n=0;
 if(!q)h+=`<h2 id="dc-pre">Preâmbulo</h2><p class="doc-pre">${esc(d.pre)}</p>`;
 d.caps.forEach(c=>{let a='';c.a.forEach(x=>{const ok=!q||(num?x.n==+num[3]:!ac||ac.m.has(x));if(!ok)return;n++;
   a+=(x.s&&!q?`<h3>${esc(x.s)}</h3>`:'')+`<div class="doc-art" id="dc-a${x.n}"><b>Artigo ${x.n}</b>${hl(ps(esc(x.x)),ac&&ac.ws)}</div>`});
  if(a)h+=`<h2 id="dc-c${c.c}"><small>Capítulo ${c.c}</small>${esc(c.t)}</h2>`+a});
 if(q&&!n)h='<p class="sub">Nenhum artigo encontrado.</p>';
 if(q&&n)h=`<p class="doc-sub">${n} artigo${n>1?'s':''} encontrado${n>1?'s':''}</p>`+h;
 return h}
const FS='itinerario_docfs',lsg=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lss=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function ajusta(){const r=document.documentElement,tp=document.getElementById('topo'),ab=document.getElementById('abas');
 const vis=e=>e&&getComputedStyle(e).display!=='none';
 r.style.setProperty('--doc-t',(vis(tp)?tp.getBoundingClientRect().height:0)+'px');
 r.style.setProperty('--doc-b',(vis(ab)?Math.max(0,Math.round(innerHeight-ab.getBoundingClientRect().top)):0)+'px');
 const f=lsg(FS);if(f)r.style.setProperty('--doc-fs',f+'px')}
function rola(){const bt=document.querySelector('.doc-topo'),pr=document.querySelector('.doc-prog');if(!bt)return;const y=window.pageYOffset||document.documentElement.scrollTop,h=document.documentElement.scrollHeight-window.innerHeight;bt.classList.toggle('on',y>600);if(pr)pr.style.width=(h>0?Math.min(100,y/h*100):0)+'%'}
addEventListener('scroll',rola,{passive:true});addEventListener('resize',()=>{if(document.querySelector('.doc-ler'))ajusta()});addEventListener('orientationchange',()=>setTimeout(ajusta,300));
window.__docFonte=d=>{const cur=parseFloat(lsg(FS))||(innerWidth<=760?17.5:18),n=Math.max(14,Math.min(26,cur+d));lss(FS,n);document.documentElement.style.setProperty('--doc-fs',n+'px')};
const vaiPara=el=>{if(!el)return;const t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--doc-t'))||0;window.scrollTo(0,el.getBoundingClientRect().top+(window.pageYOffset||0)-t-64)};
window.__docBusca=v=>{DQ=v;const el=document.getElementById('docCorpo');if(el)el.innerHTML=corpo(DOCS[DA])};
window.__docVai=v=>{if(!v)return;DQ='';const i=document.getElementById('docQ');if(i)i.value='';const el=document.getElementById('docCorpo');el.innerHTML=corpo(DOCS[DA]);vaiPara(document.getElementById(v))};
(window.__onde=window.__onde||{}).documentos={le:()=>DA,poe:i=>{DA=i}};
window.__docAbre=i=>{DA=i;DQ='';render();window.scrollTo(0,0)};
X.documentos=function(){
 if(DA!==null&&DOCS[DA]){const d=DOCS[DA];
  app.innerHTML=`<div class="bar"><button class="b" onclick="DA=null;render()">‹ Documentos</button></div>
  <h1>${esc(d.t)}</h1><p class="doc-sub">${esc(d.alt)} · ${esc(d.sub)}</p>
  <div class="doc-top"><select onchange="__docVai(this.value);this.value=''" aria-label="Ir para capítulo"><option value="">📑 Capítulos</option><option value="dc-pre">Preâmbulo</option>${d.caps.map(c=>`<option value="dc-c${c.c}">${c.c} · ${esc(c.t)}</option>`).join('')}</select>
  <input id="docQ" type="search" placeholder="Buscar artigo ou palavra" enterkeyhint="search" autocomplete="off" autocorrect="off" value="${esc(DQ)}" oninput="__docBusca(this.value)" aria-label="Buscar artigo"><span class="doc-fs"><button class="b" onclick="__docFonte(-1)" aria-label="Diminuir letra">A−</button><button class="b" onclick="__docFonte(1)" aria-label="Aumentar letra">A+</button></span><i class="doc-prog"></i></div>
  <article lang="pt-BR" class="doc-ler" id="docCorpo">${corpo(d)}</article>
  <p class="doc-sub" style="max-width:68ch;margin:2em auto">Fonte: <a href="${d.fonte}" target="_blank" rel="noopener">texto oficial no Planalto</a></p>
  <button class="b p doc-topo" onclick="window.scrollTo(0,0)" aria-label="Voltar ao topo">↑</button>`;ajusta();rola();return}
 app.innerHTML=`<h1>Documentos</h1>
 <div class="doc-lista">${DOCS.map((d,i)=>`<button class="card" onclick="__docAbre(${i})"><b>${__ico('prova')} ${esc(d.t)}</b><span class="doc-sub">${esc(d.alt)} · ${d.caps.reduce((n,c)=>n+c.a.length,0)} artigos</span></button>`).join('')}</div>${window.__fontesOf?__fontesOf():''}`};
window.DA=null;Object.defineProperty(window,'DA',{get:()=>DA,set:v=>{DA=v}});
})();
