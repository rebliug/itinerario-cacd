/* Wiki: uma enciclopédia só, no lugar de Resumos, Glossário e das páginas do dicionário.
   Junta os artigos próprios (wiki_art), os temas do CACD (resumos.js) e os termos dos dois dicionários.
   Fotos em wiki_foto.js: {título:[arquivo,legenda,autor,licença,página]} */
(function(){
const nk=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),es=s=>esc(String(s));
const CAT=[['Goiás e São Luís','GO'],['Legislação','LG'],['Fiscal de Tributos','TR'],['Português','LP'],['Raciocínio Lógico','RL'],['Informática','IN'],['Direito'],['História do Brasil'],['História Mundial'],['Política Internacional'],['Economia'],['Geografia'],['Línguas'],['Outros termos']];
const SL=new Set(CAT.slice(0,6).map(c=>c[0]));
/* assunto dos termos do dicionário, pela ordem em que estão escritos */
const FX=[[0,19,'Legislação'],[20,51,'Direito'],[52,77,'Fiscal de Tributos'],[78,93,'Economia'],[94,102,'História Mundial'],[103,115,'História do Brasil'],[116,126,'Política Internacional'],[127,140,'Português'],[141,142,'Economia'],[143,154,'História Mundial'],[155,157,'História do Brasil'],[158,161,'História Mundial'],[162,164,'Economia'],[165,174,'Política Internacional'],[175,177,'Economia'],[178,184,'História do Brasil'],[185,185,'História Mundial'],[186,198,'Direito'],[199,199,'Legislação'],[200,200,'Fiscal de Tributos'],[211,223,'Economia'],[224,236,'Fiscal de Tributos'],[237,240,'Direito'],[241,267,'Política Internacional'],[268,275,'Economia'],[276,299,'Política Internacional'],[300,300,'Geografia'],[301,304,'Economia'],[305,306,'Geografia'],[307,313,'História do Brasil'],[317,317,'Legislação'],[324,326,'Informática'],[332,332,'História do Brasil'],[333,345,'Direito'],[346,351,'Legislação'],[352,355,'História do Brasil'],[356,361,'Português'],[363,366,'Política Internacional'],[367,371,'Geografia'],[372,379,'Economia'],[380,393,'Português'],[394,395,'Economia']];
const DM={'Língua Portuguesa':'Português','Língua Inglesa':'Línguas','Língua Espanhola':'Línguas','Língua Francesa':'Línguas'};
const A=[],PT=new Map(),NOME=new Map();
const poe=(c,t,l,b,x)=>{const k=nk(t),a=PT.get(k);if(a){if(b&&!a.b)a.b=b;return a}const o=Object.assign({c,t,l,b:b||'',k},x||{});A.push(o);PT.set(k,o);NOME.set(k,o);return o};
(window.__wa||[]).forEach(([c,t,al,l,b])=>{const o=poe(c,t,l,b,{g:1});al.split(';').filter(Boolean).forEach(n=>{if(!NOME.has(nk(n)))NOME.set(nk(n),o)});if(window.__wiki)__wiki[t]=__wiki[t]||b});
const tb=L=>L.map(r=>'| '+r.map(x=>String(x).replace(/\|/g,'/')).join(' | ')).join('\n');
if(window.__rs)__rs.T.forEach(t=>poe(DM[t.m]||t.m,t.t,t.i[0][1],'## Ideias principais\n'+t.i.map(([a,b])=>`- **${a}** ${b}`).join('\n')+`\n## ${t.d[0]}\n`+t.d[1].map((x,i)=>`${i+1}. ${x}`).join('\n')+`\n${t.d[2]}\n## ${t.lt||'Linha do tempo'}\n`+tb(t.l)+'\n## Não confunda\n'+tb([['Errado','Certo'],...t.x]).replace('| Errado | Certo','|! Errado | Certo')+'\n## Termos\n'+tb(t.g),{g:1,f:t.f,rs:t}));
if(window.__glos)__glos.termosT.forEach(([t,x,f],i)=>{const r=FX.find(r=>i>=r[0]&&i<=r[1]),o=poe(r?r[2]:'Outros termos',t,x,(window.__wiki||{})[t]||'');f.forEach(n=>{if(!NOME.has(nk(n)))NOME.set(nk(n),o)})});
if(window.__rs)__rs.TERMOS.forEach(x=>poe(DM[x.m]||x.m,x.n,x.d,'',{te:1}));
A.forEach(a=>a.n=nk(a.t+' '+a.l+' '+a.b));
/* ligações dentro do texto: a primeira vez que o nome de outro artigo aparece */
const rx=s=>s.replace(/[.*+?^${}()[\]\\|]/g,'\\$&');let RE=null;const FORA=new Set(['estado','media','a','direito','dados','limitacoes','improbidade']);
const re=()=>RE||(RE=new RegExp('(?<![\\p{L}\\p{N}])(?:'+[...new Set(A.flatMap(a=>[a.t]).concat(__glos.termosT.flatMap(x=>x[2]),(window.__wa||[]).flatMap(x=>x[2].split(';'))))].filter(n=>n.length>2&&!FORA.has(nk(n))).sort((a,b)=>b.length-a.length).map(rx).join('|')+')(?![\\p{L}\\p{N}])','giu'));
const sig=s=>s.length<7&&s===s.toUpperCase();
function rico(txt,eu,ja){let o='',de=0,m;const r=re();r.lastIndex=0;while((m=r.exec(txt))){const a=NOME.get(nk(m[0]));if(!a||a===eu||ja.has(a)||(sig(a.t)&&a.t.toLowerCase()===m[0].toLowerCase()&&!sig(m[0])))continue;ja.add(a);o+=es(txt.slice(de,m.index))+`<a href="#" data-w="${es(a.t)}">${es(m[0])}</a>`;de=m.index+m[0].length}return o+es(txt.slice(de))}
const ln=(s,eu,ja)=>s.split('**').map((p,i)=>i%2?`<b>${es(p)}</b>`:rico(p,eu,ja)).join('');
function corpo(a,ja){let h='',L='',T=[],n=0;const S=[];const fl=()=>{if(L){h+=L==='ul'?'</ul>':'</ol>';L=''}},ft=()=>{if(!T.length)return;h+=`<div class="wi-tb"><table>${T.map(({c,h})=>`<tr>${c.map((x,j)=>h?`<th scope="col">${es(x)}</th>`:j?`<td>${ln(x,a,ja)}</td>`:`<th scope="row">${ln(x,a,ja)}</th>`).join('')}</tr>`).join('')}</table></div>`;T=[]};
 for(const l of a.b.split('\n')){const v=l.trim();if(!v){fl();ft();continue}
  if(v[0]==='|'){fl();const c=v.replace(/^\|!?\s*/,'').split(' | ').map(x=>x.trim());T.push({c,h:v[1]==='!'||(!T.length&&/^(Conta|Imposto)$/.test(c[0])&&c.length>2)});continue}ft();
  if(v.startsWith('## ')){fl();const t=v.slice(3);S.push(t);h+=`<h2 id="wi-${n++}">${es(t)}</h2>`}
  else if(v.startsWith('- ')){if(L!=='ul'){fl();h+='<ul>';L='ul'}h+=`<li>${ln(v.slice(2),a,ja)}</li>`}
  else if(/^\d+\. /.test(v)){if(L!=='ol'){fl();h+='<ol>';L='ol'}h+=`<li>${ln(v.replace(/^\d+\. /,''),a,ja)}</li>`}
  else{fl();h+=`<p>${ln(v,a,ja)}</p>`}}
 fl();ft();return{h,S}}
const FT=t=>(window.__wf||{})[t];
const foto=(a,cl)=>{const f=FT(a.t);return f?`<figure class="${cl}"><img src="fotos/${f[0]}" alt="${es(f[1])}" loading="lazy" decoding="async"><figcaption>${es(f[1])}<small><a href="${es(f[4])}" target="_blank" rel="noopener">Foto: ${es(f[2])}, ${es(f[3])}</a></small></figcaption></figure>`:''};
let AT=null,CT='',BQ='',Y=0,QE=null,qeOk=false;const pilha=[];
/* Questões explicadas: cada questão do simulado de São Luís com a certa, as erradas, o porquê de cada uma e os artigos que ensinam a base. QE={m:matéria,a:assunto} */
const semTag=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/&\w+;/g,' ');
function base(txt){const r=re(),V=new Set();r.lastIndex=0;let m;while((m=r.exec(txt))&&V.size<8){const a=NOME.get(nk(m[0]));if(a&&(a.b||a.l)&&!(sig(a.t)&&!sig(m[0])))V.add(a)}return[...V]}
const chips=L=>L.length?`<div class="wi-v"><b>Base:</b>${L.map(x=>`<a href="#" data-w="${es(x.t)}">${es(x.t)}</a>`).join('')}</div>`:'';
function questao(id,q,n){const W=__ss.motivo(id,q),tx=q[5]&&__ss.textos[q[5]];
 return`<section class="wi-qq" id="qe-${es(id)}"><h2>Questão ${n}</h2>${q[6]?`<small>${es(q[6])}</small>`:''}${tx?`<details><summary>Texto da questão</summary>${tx}</details>`:''}<div class="wi-en">${q[2]}</div>
 ${q[3].map((o,i)=>`<div class="wi-al ${i?'no':'ok'}"><b>${i?'Errada':'Certa'}</b><div>${o}</div>${W&&W[i]?`<div class="wi-pq">${W[i]}</div>`:''}</div>`).join('')}
 ${q[4]&&!(W&&W[0]===q[4])?`<div class="wi-ex">${q[4]}</div>`:''}${chips(base(semTag(q[2]+' '+q[3][0]+' '+(q[4]||'')+' '+((W&&W[0])||''))))}</section>`}
const artDe=a=>{const M=window.__waQ||{},t=M[a]||M[String(a).split(':')[0]];return t&&PT.get(nk(t))};
function explicadas(){if(!window.__ss){app.innerHTML='<h1>Questões explicadas</h1><div class="empty">Abrindo as questões…</div>';__pgPronto('simsl').then(()=>{if(page==='wiki')explicadas()},()=>{});return}
 if(!qeOk){app.innerHTML='<h1>Questões explicadas</h1><div class="empty">Abrindo as questões…</div>';__ss.traz().finally(()=>{qeOk=true;if(page==='wiki'&&QE)render()});return}
 const G=new Map();__ss.Q.forEach((q,id)=>{if(!G.has(q[0]))G.set(q[0],new Map());const M=G.get(q[0]),k=String(q[1]);if(!M.has(k))M.set(k,[]);M.get(k).push([id,q])});
 const nome=k=>((__ss.mats.find(m=>m[0]===k)||[])[1])||k;
 if(QE.a!=null){const L=(G.get(QE.m)||new Map()).get(QE.a)||[];
  app.innerHTML=`<div class="bar wi-nav"><button type="button" class="b" onclick="__wk.qe()">‹ Assuntos</button></div><article class="wi"><h1 class="wi-h">${es(QE.a)}</h1><p>${es(nome(QE.m))}, ${L.length} ${L.length===1?'questão':'questões'}</p>${artDe(QE.a)?`<div class="wi-q"><button type="button" class="b p" data-w="${es(artDe(QE.a).t)}">Aprender antes: ${es(artDe(QE.a).t)}</button></div>`:chips(base(QE.a))}${L.map(([id,q],i)=>questao(id,q,i+1)).join('')}</article>`;return}
 app.innerHTML=`<h1>Questões explicadas</h1><div class="wi-t"><button type="button" class="b" onclick="__wk.ini()">‹ Wiki</button></div>${__ss.mats.map(([k,n])=>{const M=G.get(k);if(!M)return'';const t=[...M.values()].reduce((s,l)=>s+l.length,0);return`<details class="wi-md"><summary>${n} <small>${t} questões</small></summary><ul class="wi-az">${[...M.keys()].sort((a,b)=>a.localeCompare(b,'pt')).map(a=>`<li><a href="#" data-qm="${k}" data-qa="${es(a)}">${es(a)} (${M.get(a).length})</a></li>`).join('')}</ul></details>`}).join('')}`}
(window.__onde=window.__onde||{}).wiki={le:()=>AT?AT.t:QE&&{qe:QE},poe:t=>{if(t&&t.qe){QE=t.qe;AT=null}else AT=PT.get(nk(t||''))||null}};
const mp=window.__matPg;window.__matPg=()=>{if(typeof page!=='undefined'&&page==='wiki'&&AT&&window.__matCod){const c=(CAT.find(c=>c[0]===AT.c)||[])[1];return __matCod({GO:'Goiás e São Luís',LG:'Legislação',TR:'Direito Tributário',LP:'Língua Portuguesa',RL:'Raciocínio Lógico',IN:'Informática'}[c]||(AT.c==='Línguas'?'Língua Inglesa':AT.c))||''}return mp?mp():''};
const abre=(t,volta)=>{const a=PT.get(nk(t))||NOME.get(nk(t));if(!a)return;if(AT&&!volta)pilha.push([AT.t,scrollY]);AT=a;if(page!=='wiki'){Y=0;go('wiki')}else{render();scrollTo(0,0)}};
const folha=t=>{const a=PT.get(nk(t))||NOME.get(nk(t));return a?miolo(a):''};
window.__wk={abre,A,folha,tem:t=>PT.has(nk(t))||NOME.has(nk(t)),
 volta(){const p=pilha.pop();if(p){AT=PT.get(nk(p[0]));render();scrollTo(0,p[1])}else{AT=null;render();scrollTo(0,0)}},
 ini(){AT=null;QE=null;CT='';BQ='';pilha.length=0;render();scrollTo(0,0)},qe(m,a){AT=null;pilha.length=0;QE={m,a};render();scrollTo(0,0)},cat(c){CT=c;QE=null;AT=null;BQ='';pilha.length=0;render();scrollTo(0,0)},
 busca(v){BQ=v;const e=document.getElementById('wiL');if(e)e.innerHTML=lista()},sorte(){const G=A.filter(a=>a.g);abre(G[Math.floor(Math.random()*G.length)].t)},
 ir(i){const e=document.getElementById('wi-'+i);if(!e)return;const tp=document.getElementById('topo'),h=tp&&getComputedStyle(tp).display!=='none'?tp.getBoundingClientRect().height:0;scrollTo({top:e.getBoundingClientRect().top+scrollY-h-12,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},
 treina(c){go('simsl');__pgPronto('simsl').then(()=>{if(!__ss.estado().anda)__ss.mat(c)}).catch(()=>{})}};
const cart=a=>{const f=FT(a.t);return`<button type="button" class="wi-k" data-w="${es(a.t)}">${f?`<img src="fotos/${f[0]}" alt="" loading="lazy" decoding="async">`:`<i aria-hidden="true">${es(a.t[0])}</i>`}<span><b>${es(a.t)}</b><small>${es(a.l)}</small></span></button>`};
const lin=L=>`<ul class="wi-az">${L.map(a=>`<li><a href="#" data-w="${es(a.t)}">${es(a.t)}</a></li>`).join('')}</ul>`;
const pt=(a,b)=>a.t.localeCompare(b.t,'pt');
function lista(){const q=nk(BQ);
 if(q){const P=q.split(/\s+/),L=A.filter(a=>P.every(p=>a.n.includes(p))).map(a=>[a,nk(a.t)===q?0:nk(a.t).startsWith(q)?1:nk(a.t).includes(q)?2:a.g?3:4]).sort((x,y)=>x[1]-y[1]||pt(x[0],y[0])).slice(0,40).map(x=>x[0]);
  return L.length?`<div class="wi-g">${L.map(cart).join('')}</div>`:'<div class="empty">Nenhum artigo com essas palavras.</div>'}
 if(CT){const L=A.filter(a=>a.c===CT),G=L.filter(a=>a.g),T=L.filter(a=>!a.g).sort(pt);return`<h2>${es(CT)}</h2>${G.length?`<div class="wi-g">${G.map(cart).join('')}</div>`:''}${T.length?`<h3>Termos</h3>${lin(T)}`:''}`}
 return`<div class="wi-cs">${CAT.map(([c])=>{const L=A.filter(a=>a.c===c),f=L.map(a=>FT(a.t)).find(Boolean);return L.length?`<button type="button" class="wi-c" onclick="__wk.cat('${c}')">${f?`<img src="fotos/${f[0]}" alt="" loading="lazy" decoding="async">`:''}<span><b>${c}</b><small>${L.length} artigos</small></span></button>`:''}).join('')}</div>`}
function wiki(){if(AT)return artigo(AT);if(QE)return explicadas();
 app.innerHTML=`<h1>Wiki</h1><div class="wi-t">${CT?'<button type="button" class="b" onclick="__wk.cat(\'\')">‹ Assuntos</button>':''}<input type="search" placeholder="Buscar na Wiki" aria-label="Buscar na Wiki" autocomplete="off" value="${es(BQ)}" oninput="__wk.busca(this.value)"><button type="button" class="b" onclick="__wk.sorte()">Artigo ao acaso</button><button type="button" class="b p" onclick="__wk.qe()">Questões explicadas</button></div><div id="wiL">${lista()}</div>`}
function miolo(a){const ja=new Set(),l=rico(a.l,a,ja),{h,S}=corpo(a,ja);
 const m=A.filter(x=>x!==a&&!ja.has(x)&&(x.b||x.l).length&&x.n.includes(a.k)&&a.k.length>3).slice(0,8),V=[...ja,...m].slice(0,16);
 return`<article class="wi"><h1 class="wi-h">${es(a.t)}</h1>${foto(a,'wi-f')}<p class="wi-l">${l}</p>
 ${S.length>2?`<nav class="wi-s" aria-label="Nesta página"><b>Nesta página</b><ol>${S.map((s,i)=>`<li><a href="#" data-i="${i}">${es(s)}</a></li>`).join('')}</ol></nav>`:''}${h}
 ${a.f?`<h2>Fontes</h2><ul>${a.f.map(([n,u])=>`<li><a href="${es(u)}" target="_blank" rel="noopener">${es(n)}</a></li>`).join('')}</ul>`:''}
 ${V.length?`<h2>Veja também</h2><div class="wi-v">${V.map(x=>`<a href="#" data-w="${es(x.t)}">${es(x.t)}</a>`).join('')}</div>`:''}</article>`}
function artigo(a){const cod=(CAT.find(c=>c[0]===a.c)||[])[1];
 app.innerHTML=`<div class="bar wi-nav"><button type="button" class="b" onclick="__wk.volta()">‹ Voltar</button><button type="button" class="b" onclick="__wk.cat('${a.c}')">${a.c}</button><button type="button" class="b" onclick="print()">Salvar PDF</button></div>${miolo(a)}
 ${cod?`<div class="wi-q"><button type="button" class="b p" onclick="__wk.treina('${cod}')">Fazer questões de ${a.c}</button></div>`:a.rs?`<div class="wi-q"><button type="button" class="b p" onclick="__rsAbre('${a.rs.id}');setTimeout(()=>__rsVai('q'),60)">Fazer questões deste tema</button></div>`:''}`}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('#app [data-w],#app .wi-s [data-i],#app [data-qa]');if(!x)return;e.preventDefault();if(x.dataset.qa!=null){__wk.qe(x.dataset.qm,x.dataset.qa);return}x.dataset.w!=null?abre(x.dataset.w):__wk.ir(x.dataset.i)});
const st=document.createElement('style');st.textContent=`.wi-t{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 20px}.wi-t input{flex:1 1 220px;min-width:0;min-height:48px;font-size:17px}
.wi-cs{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
.wi-c{position:relative;display:flex;align-items:flex-end;min-height:150px;padding:0;border:0;border-radius:16px;overflow:hidden;background:#0e4a52;color:#fff;font:inherit;text-align:left;cursor:pointer}.wi-c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.wi-c span{position:relative;width:100%;padding:48px 16px 13px;background:linear-gradient(transparent,rgba(5,20,26,.78) 45%,rgba(5,20,26,.92))}.wi-c b{display:block;font-size:18.5px;line-height:1.2}.wi-c small{font-size:14px;opacity:.92}
.wi-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.wi-k{display:grid;grid-template-columns:104px minmax(0,1fr);align-items:stretch;padding:0;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--card);color:inherit;font:inherit;text-align:left;cursor:pointer;min-height:104px}.wi-k{position:relative}.wi-k img{position:absolute;left:0;top:0;width:104px;height:100%;object-fit:cover}.wi-k img+span{grid-column:2}.wi-k i{display:grid;place-items:center;background:var(--hov);color:var(--acc);font:700 34px var(--ui);font-style:normal}.wi-k span{padding:11px 14px;min-width:0}.wi-k b{display:block;font-size:17px;line-height:1.25}.wi-k small{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px;color:var(--mut);font-size:14.5px;line-height:1.4}
.wi-k:hover{border-color:var(--acc)}.wi-c:focus-visible,.wi-k:focus-visible,.wi a:focus-visible,.wi-az a:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.wi-az{list-style:none;margin:0;padding:0;columns:230px;column-gap:24px}.wi-az a{display:flex;align-items:center;min-height:44px;color:var(--acc);text-decoration:none}.wi-az a:hover{text-decoration:underline}
.wi{max-width:820px;font-size:17.5px;line-height:1.65}.wi:after{content:"";display:block;clear:both}#app .wi h1.wi-h{position:static;width:auto;height:auto;clip-path:none;white-space:normal;font-size:clamp(27px,5.6vw,38px);line-height:1.12;margin:6px 0 12px;padding-bottom:10px;border-bottom:1px solid var(--line);text-wrap:balance}
.wi h2{font-size:24px;margin:30px 0 8px;padding-bottom:5px;border-bottom:1px solid var(--line)}.wi p{margin:0 0 10px}.wi-l{font-size:19px}.wi a{color:var(--acc);text-underline-offset:3px;text-decoration-thickness:1px}.wi ul,.wi>ol{margin:0 0 12px;padding-left:22px}.wi li{margin:4px 0}
.wi-f{float:right;width:min(46%,340px);margin:4px 0 14px 22px;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--card)}.wi-f img{display:block;width:100%;height:auto}.wi-f figcaption{padding:9px 12px;font-size:14.5px;line-height:1.4}.wi-f small{display:block;margin-top:2px;font-size:12.5px}.wi-f small a{color:var(--mut)}
.wi-s{display:inline-block;padding:12px 18px;margin:4px 0 6px;border:1px solid var(--line);border-radius:12px;background:var(--card);font-size:16px}.wi-s ol{margin:4px 0 0;padding-left:20px}.wi-s li{margin:0}.wi-s a{display:inline-block;padding:7px 0;text-decoration:none}
.wi-tb{overflow-x:auto;margin:6px 0 14px;clear:none}.wi table{border-collapse:collapse;min-width:min(100%,340px)}.wi th,.wi td{border:1px solid var(--line);padding:8px 12px;text-align:left;vertical-align:top;font-size:16.5px;line-height:1.45}.wi th{background:var(--hov);font-weight:650}
.wi-md summary{cursor:pointer;min-height:52px;display:flex;align-items:center;gap:10px;font-size:19px;font-weight:650;border-bottom:1px solid var(--line)}.wi-md small{font-weight:400;color:var(--mut);font-size:14.5px}
.wi-qq>small{color:var(--mut)}.wi-qq img{max-width:100%;height:auto}.wi-en{margin:8px 0 12px;overflow-x:auto}.wi-al{border:1px solid var(--line);border-left:6px solid #c2453a;border-radius:12px;padding:10px 14px;margin:0 0 8px;background:var(--card)}.wi-al.ok{border-left-color:#2c8a4b}.wi-al>b{font-size:14px;color:#c2453a}.wi-al.ok>b{color:#2c8a4b}.wi-al p,.wi-en p{margin:0 0 6px}.wi-pq{margin-top:6px;color:var(--mut);font-size:16px}.wi-ex{margin:10px 0;padding:12px 14px;border-radius:12px;background:var(--hov)}.wi-v b{align-self:center}
.wi-v{display:flex;flex-wrap:wrap;gap:4px 20px}.wi-v a{display:inline-flex;align-items:center;min-height:44px}.wi-q{margin:22px 0 0}.wi-q .b{min-height:50px}
@media(max-width:640px){.wi-f{float:none;width:100%;margin:0 0 14px}.wi-f img{max-height:250px;object-fit:cover}.wi-cs{grid-template-columns:1fr 1fr;gap:10px}.wi-c{min-height:128px}.wi-c b{font-size:16.5px}.wi-c span{padding:34px 12px 10px}.wi-g{grid-template-columns:1fr}}
@media(max-width:640px){.wi table.cartoes th,.wi table.cartoes td{background:none;border:0;padding:2px 0}}
@media print{#side,#topo,#abas,#abasFundo,.sub-abas,.wi-nav,.wi-q,.wi-s,.wi-v{display:none!important}.wi{max-width:none}}`;document.head.appendChild(st);
/* tocar em Wiki já estando nela volta para o começo; vindo de outra página, volta para onde estava, na mesma altura */
const g0=window.go;window.go=function(p){const ja=typeof page!=='undefined'&&page==='wiki',a=typeof p==='string'?p:'';
 if(ja&&a==='wiki'){__wk.ini();return}if(ja)Y=scrollY;const r=g0.apply(this,arguments);
 if(a==='wiki'&&page==='wiki'){const y=Y;scrollTo(0,y);requestAnimationFrame(()=>{if(page==='wiki')scrollTo(0,y)})}return r};
window.EXTRA=Object.assign(window.EXTRA||{},{wiki});
/* quem tinha a lista de Resumos aberta cai na Wiki; as questões de cada tema continuam na página do tema */
const v0=EXTRA.vespera;EXTRA.vespera=function(){if(__onde.vespera.le())return v0.apply(this,arguments);AT=null;return wiki()};
})();
