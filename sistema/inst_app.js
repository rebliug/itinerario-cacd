/* Questões do Instituto Diplomacia: itens Certo/Errado por matéria (dados protegidos por senha) */
(function(){
let I=[],P=[];window.__instRecarrega=()=>{const o=window.INST||{};I=o.q||[];P=o.p||[]};window.__instRecarrega();
S.inst=S.inst||{};
const F={m:'',st:'',pg:0,b:''},LT={C:'Certo',E:'Errado'};
const R=x=>S.inst[x.id]!=null,OK=x=>R(x)&&x.g&&S.inst[x.id]===x.g,ER=x=>R(x)&&x.g&&S.inst[x.id]!==x.g;
const NOTA=x=>!!(x.ec&&x.ev&&x.ev!==x.g);
const est=(x,k)=>k==='nota'?NOTA(x):k==='nao'?!R(x):k==='fei'?R(x):k==='ok'?OK(x):ER(x);
function fil(){const q=F.b.trim().toLowerCase();return I.filter(x=>(!F.m||x.m===F.m)&&(!q||x.t.toLowerCase().includes(q)||(x.x!=null&&(P[x.x]||'').toLowerCase().includes(q)))&&(!F.st||window.PIN.has(x.id)||est(x,F.st)))}
window.instSet=(k,v)=>{window.PIN.clear();F[k]=v;F.pg=0;render()};
window.instPg=n=>{window.PIN.clear();F.pg=n;render();scrollTo(0,0)};
window.instResp=(id,r)=>{window.PIN.add(id);const x=I.find(i=>i.id===id);
 if(S.inst[id]===r)delete S.inst[id];else{S.inst[id]=r;if(x&&x.g){const mc=window.__matCod?__matCod(x.m):'';S.hist.push(mc?[Date.now(),r===x.g?1:0,mc]:[Date.now(),r===x.g?1:0])}if(!S.dias.includes(hoje()))S.dias.push(hoje())}
 save();const y=scrollY;render();scrollTo(0,y)};
const css=document.createElement('style');css.textContent='.inst-q .txt{white-space:pre-wrap}.inst-q details{margin:4px 0 10px}.inst-q summary{cursor:pointer;font-weight:600;color:var(--acc);padding:6px 0}.inst-q details .txt{max-height:60vh;overflow:auto;padding:10px 12px;border:1px solid var(--line);border-radius:10px;margin-top:6px}';document.head.appendChild(css);
function card(x){const r=S.inst[x.id];
 const tx=x.x!=null?`<details><summary>📖 Ler o texto</summary><div class="txt">${esc(P[x.x]||'')}</div></details>`:'';
 const meta=`<div class="meta"><span class="tag">${esc(x.m)}</span><span>Instituto Diplomacia · questão ${x.n}${x.d?' · discursiva':''}</span>${x.rv?'<span class="tag" style="background:#fef3c7;color:#92400e" title="O gabarito desta questão veio com erro no arquivo e será conferido no site do Instituto">⚠️ gabarito em revisão</span>':''}</div>`;
 if(x.d)return`<div class="q inst-q">${meta}${tx}<div class="txt">${esc(x.t)}</div></div>`;
 const fb=r?`<div class="fb ${r===x.g?'ok':'bad'}"><b>${r===x.g?'✔ Você acertou.':'✘ Você errou.'} Gabarito: ${LT[x.g]}.</b>${x.rv?'<div class="eq-lbl" style="margin:6px 0 2px;color:#b45309">⚠️ Gabarito em revisão: o gabarito desta matéria veio embaralhado no arquivo. Até a conferência no site do Instituto, confie mais na explicação abaixo.</div>':''}${x.e?(x.ec?(NOTA(x)?`<div class="eq-lbl" style="margin:6px 0 2px">📝 Nota do Claude (não oficial): eu marcaria ${LT[x.ev]}</div>`:'<div class="eq-lbl" style="margin:6px 0 2px">Explicação feita por Claude (não oficial)</div>'):'')+esc(x.e):''}</div>`:'';
 return`<div class="q inst-q" id="i${x.id}">${meta}${tx}<div class="txt">${esc(x.t)}</div>
 <div class="ans"><button class="b ${r==='C'?'sel'+(x.g?(x.g==='C'?' acerto':' erro'):''):(r&&x.g==='C'?'gab':'')}" title="Clique de novo para desmarcar" onclick="instResp('${x.id}','C')">Certo</button><button class="b ${r==='E'?'sel'+(x.g?(x.g==='E'?' acerto':' erro'):''):(r&&x.g==='E'?'gab':'')}" title="Clique de novo para desmarcar" onclick="instResp('${x.id}','E')">Errado</button></div>${fb}</div>`}
function pagina(){const L=fil(),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));F.pg=Math.min(F.pg,pgs-1);
 const B0=I.filter(x=>!F.m||x.m===F.m),cnt={'':B0.length,fei:B0.filter(R).length,ok:B0.filter(OK).length,err:B0.filter(ER).length,nao:B0.filter(x=>!R(x)).length,nota:B0.filter(NOTA).length};
 const ce=B0.filter(x=>R(x)&&x.g),ac=ce.filter(OK).length,ms=[...new Set(I.map(x=>x.m))];
 const o=(v,t,c)=>`<option value="${esc(v)}" ${v===c?'selected':''}>${esc(t)}</option>`;
 const chips=[['','Todos'],['fei','✋ Marcados'],['ok','✅ Certos'],['err','❌ Errados'],['nao','Não respondidos'],['nota','📝 Com nota do Claude']].map(([k,t])=>`<button type="button" class="chip${F.st===k?' on':''}" ${F.st===k?'aria-pressed="true"':''} onclick="instSet('st','${k}')">${t} <span class="chip-n">${cnt[k]}</span></button>`).join('');
 app.innerHTML=`<h1>Questões do Instituto</h1><p class="sub">${L.length} itens · ${cnt.fei} respondidos${ce.length?` · ${ac} certos de ${ce.length}`:''}</p>
 <div class="filtros${window.__filtOn?' on':''}"><button class="b filtros-bt" type="button" aria-expanded="${window.__filtOn?'true':'false'}" onclick="const f=this.parentNode;f.classList.toggle('on');window.__filtOn=f.classList.contains('on');this.setAttribute('aria-expanded',window.__filtOn)">Filtros${(()=>{const n=[F.m,F.b].filter(Boolean).length;return n?` <span class="filtros-n">${n}</span>`:''})()}</button>
 <div class="bar filtros-c"><select onchange="instSet('m',this.value)">${o('','Todas as matérias',F.m)}${ms.map(m=>o(m,m,F.m)).join('')}</select>
 <input placeholder="Buscar palavra" value="${esc(F.b)}" onchange="instSet('b',this.value)" style="flex:1;min-width:160px"></div></div>
 <div class="chips rolo">${chips}</div>
 ${L.slice(F.pg*POR,F.pg*POR+POR).map(card).join('')||'<p class="sub">Nenhum item com esses filtros.</p>'}
 <div class="pager"><button class="b" ${F.pg?'':'disabled'} onclick="instPg(${F.pg-1})">‹ Anterior</button><span>${F.pg+1} / ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="instPg(${F.pg+1})">Próxima ›</button></div>`}
window.EXTRA=Object.assign(window.EXTRA||{},{inst:pagina});
if(typeof DESC!=='undefined')DESC.inst='Itens Certo/Errado do banco de questões do Instituto Diplomacia, por matéria.';
})();
