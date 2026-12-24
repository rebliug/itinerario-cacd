/* Módulo CPA Bahia: banco de questões dos simulados do AVA */
(function(){
const CQ=(window.CPA&&window.CPA.q)||[];const G=()=>window.CPA_G||{};
S.cpa=S.cpa||{};
const NIV={em:'Ensino Médio',ef:'Ensino Fundamental'},AREAS=['Linguagens','Matemática','Ciências da Natureza','Ciências Humanas'];
const CF={niv:'em',area:'',st:'',pg:0};
const IMG=f=>'https://rebliug.github.io/itinerario-cacd-arquivos/cpa/img/'+f;
const LET=['A','B','C','D','E'];
const cById=Object.fromEntries(CQ.map(q=>[q.id,q]));
function cFiltra(){return CQ.filter(q=>(!CF.niv||q.nivel===CF.niv)&&(!CF.area||q.area===CF.area)&&(!CF.st||window.PIN.has(q.id)||(CF.st==='nao'?!S.cpa[q.id]:CF.st==='err'?(S.cpa[q.id]&&G()[q.id]&&S.cpa[q.id]!==G()[q.id].g):CF.st==='ok'?(S.cpa[q.id]&&G()[q.id]&&S.cpa[q.id]===G()[q.id].g):!!S.cpa[q.id])))}
window.cpaSet=(k,v)=>{window.PIN.clear();CF[k]=v;CF.pg=0;render()};
window.cpaPg=n=>{window.PIN.clear();CF.pg=n;render();scrollTo(0,0)};
window.cpaVai=(niv,area)=>{CF.niv=niv||'';CF.area=area||'';CF.st='';CF.pg=0;go('hub')};
window.cpaResp=(id,l)=>{window.PIN.add(id);const g=G()[id];S.hist=S.hist.filter(h=>h[4]!=='p:'+id||Date.now()-h[0]>864e5);if(S.cpa[id]===l)delete S.cpa[id];else{S.cpa[id]=l;S.hist.push([Date.now(),g?(g.g===l?1:0):2,window.__matCod?__matCod(cById[id].area):'',0,'p:'+id]);if(!S.dias.includes(hoje()))S.dias.push(hoje())}save();const y=scrollY;render();scrollTo(0,y)};
window.cpaLimpa=id=>{delete S.cpa[id];save();const y=scrollY;render();scrollTo(0,y)};
function fb(q,r){const g=G()[q.id];
 if(!g)return `<div class="eq-fb nul"><div class="res">Resposta ${r} registrada.</div>O gabarito desta questão ainda não foi cadastrado, então não dá para corrigir. A prova da Bahia não divulga o gabarito dos simulados.</div>`;
 const ok=r===g.g;return `<div class="eq-fb ${ok?'ok':'bad'}"><div class="res">${ok?'Você acertou! ✅':`Você marcou ${r}. A correta é ${g.g}. ❌`}</div>${g.e?`<div class="eq-lbl">Explicação · gabarito não oficial, feito por Claude</div><div class="ex">${esc(g.e)}</div>`:''}</div>`}
function card(q){const r=S.cpa[q.id],g=G()[q.id],mostra=!!r;
 const st=l=>mostra&&g?(l===g.g?'ok':l===r?'bad':''):(l===r?'sel':'');
 const alts=Object.keys(q.alt).map(l=>{const a=q.alt[l];return `<button class="eq-alt ${st(l)}" onclick="cpaResp('${q.id}','${l}')"><span class="l">${l}</span><span class="tx">${esc(a.t)}${a.i?`<br><img src="${IMG(a.i)}" style="max-width:100%;height:auto;margin-top:6px;border-radius:8px">`:''}</span><span class="eq-cut" role="button" title="Riscar esta alternativa" onclick="event.stopPropagation();cpaCut(this)">✂️</span></button>`}).join('');
 const figs=q.fig.map(f=>`<img class="eq-img" style="width:auto;max-width:100%;cursor:default;margin:0 0 12px" src="${IMG(f)}" loading="lazy" alt="Figura da questão ${q.n}">`).join('');
 const side=mostra?`<div class="eq-side">${fb(q,r)}<button class="eq-link" onclick="cpaLimpa('${q.id}')">↺ Limpar resposta</button></div>`:'';
 return `<div class="q eq txt" id="eq${q.id}"><div class="eq-hd"><span class="tag">${q.area}</span><span>CPA Bahia · ${NIV[q.nivel]} · questão ${q.n}${q.cod?` (${q.cod})`:''}</span></div><div class="eq-body"><div class="eq-main">${q.ap?`<div class="eq-txt" style="color:var(--mut);margin-bottom:12px">${esc(q.ap)}</div>`:''}${figs}<div class="eq-txt"><b>${esc(q.q)}</b></div><div class="eq-alts">${alts}</div></div>${side}</div></div>`}
function pagina(){const L=cFiltra(),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));CF.pg=Math.min(CF.pg,pgs-1);
 const feitas=L.filter(q=>S.cpa[q.id]).length,corr=L.filter(q=>G()[q.id]&&S.cpa[q.id]).length,ac=L.filter(q=>G()[q.id]&&S.cpa[q.id]&&S.cpa[q.id]===G()[q.id].g).length;
 const o=(v,t,c)=>`<option value="${v}" ${v==c?'selected':''}>${t}</option>`;
 const B0=CQ.filter(q=>(!CF.niv||q.nivel===CF.niv)&&(!CF.area||q.area===CF.area)),R=q=>!!S.cpa[q.id],OK=q=>R(q)&&G()[q.id]&&S.cpa[q.id]===G()[q.id].g,ER=q=>R(q)&&G()[q.id]&&S.cpa[q.id]!==G()[q.id].g;
 const cnt={'':B0.length,nao:B0.filter(q=>!R(q)).length,fei:B0.filter(R).length,ok:B0.filter(OK).length,err:B0.filter(ER).length};
 const chips=[['','Todas'],['fei','✋ Marcadas'],['ok','✅ Certas'],['err','❌ Erradas'],['nao','Não respondidas']].map(([k,t])=>`<button type="button" class="chip${CF.st===k?' on':''}" ${CF.st===k?'aria-pressed="true"':''} onclick="cpaSet('st','${k}')">${t} <span class="chip-n">${cnt[k]}</span></button>`).join('');
 const temG=L.some(q=>G()[q.id]);
 app.innerHTML=`<h1>Questões do CPA Bahia</h1><p class="sub">${L.length} questões dos simulados do AVA · ${feitas} respondidas${corr?` · ${ac} certas de ${corr} corrigidas`:''}</p>
 <div class="card" style="margin-bottom:16px"><div class="bar" style="margin:0"><select onchange="cpaSet('niv',this.value)">${o('','Médio e Fundamental',CF.niv)}${o('em','Ensino Médio',CF.niv)}${o('ef','Ensino Fundamental',CF.niv)}</select>
 <select onchange="cpaSet('area',this.value)">${o('','Todas as áreas',CF.area)}${AREAS.map(a=>o(a,a,CF.area)).join('')}</select>
 </div>
 <div class="chips rolo">${chips}</div></div>
 ${temG?'':`<div class="fb nul" style="margin:0 0 14px">Gabarito e explicações ainda não cadastrados para estas questões. Você pode responder e a resposta fica salva.</div>`}
 ${L.slice(CF.pg*POR,CF.pg*POR+POR).map(card).join('')||'<p class="sub">Nenhuma questão com esses filtros.</p>'}
 <div class="bar" style="justify-content:center;margin-top:14px"><button class="b" ${CF.pg?'':'disabled'} onclick="cpaPg(${CF.pg-1})">← Anterior</button><span style="align-self:center">Página ${CF.pg+1} de ${pgs}</span><button class="b" ${CF.pg<pgs-1?'':'disabled'} onclick="cpaPg(${CF.pg+1})">Próxima →</button></div>`}
window.EXTRA=Object.assign(window.EXTRA||{},{hub:pagina});
if(typeof DESC!=='undefined')DESC.hub='Questões dos simulados do AVA da Bahia (médio e fundamental), com explicações.';
})();

(function(){
 if(window.__cpaZoom)return;window.__cpaZoom=1;
 const st=document.createElement('style');
 st.textContent='.eq img{cursor:zoom-in}#cpaLb{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.92);display:none;overflow:auto;-webkit-overflow-scrolling:touch}#cpaLb.on{display:block}#cpaLb .w{min-width:100%;min-height:100%;display:flex;align-items:center;justify-content:center;padding:48px 16px}#cpaLb img{max-width:96vw;max-height:92vh;cursor:zoom-in;background:#fff;border-radius:6px;transition:none}#cpaLb img.z{max-width:none;max-height:none;cursor:zoom-out}#cpaLb .x{position:fixed;top:10px;right:14px;z-index:2;background:#fff;color:#000;border:0;border-radius:20px;padding:8px 16px;font:600 15px system-ui;cursor:pointer}#cpaLb .h{position:fixed;top:14px;left:16px;color:#fff;font:13px system-ui;opacity:.8}';
 document.head.appendChild(st);
 const lb=document.createElement('div');lb.id='cpaLb';
 lb.innerHTML='<button class="x">✕ Fechar</button><div class="h">Clique na imagem para ampliar · Esc fecha</div><div class="w"><img alt=""></div>';
 document.body.appendChild(lb);
 const im=lb.querySelector('img'),w=lb.querySelector('.w');
 const fecha=()=>{lb.classList.remove('on');im.classList.remove('z');im.style.width='';document.body.style.overflow=''};
 let zoom=1;
 const aplica=()=>{if(zoom<=1){im.classList.remove('z');im.style.width='';zoom=1}else{im.classList.add('z');im.style.width=(im.naturalWidth*zoom*2)+'px'}};
 document.addEventListener('click',e=>{
  const t=e.target;
  if(t.tagName==='IMG'&&t.closest&&t.closest('.eq')){e.stopPropagation();e.preventDefault();im.src=t.src;zoom=1;aplica();lb.classList.add('on');document.body.style.overflow='hidden';lb.scrollTop=0}
 },true);
 im.addEventListener('click',e=>{e.stopPropagation();zoom=zoom>1?1:1.5;aplica()});
 lb.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.shiftKey)return;e.preventDefault();zoom=Math.max(1,Math.min(5,zoom+(e.deltaY<0?.5:-.5)));aplica()},{passive:false});
 lb.querySelector('.x').onclick=fecha;
 w.addEventListener('click',e=>{if(e.target===w)fecha()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')fecha()});
})();

(function(){
 if(window.cpaCut)return;
 const st=document.createElement('style');
 st.textContent='.eq-alt{position:relative}.eq-alt .tx{flex:1;padding-right:34px}.eq-cut{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-size:16px;cursor:pointer;opacity:.55;padding:4px 6px;border-radius:6px;line-height:1}.eq-cut:hover{opacity:1;background:rgba(0,0,0,.08)}.eq-alt.cut .tx,.eq-alt.cut .l{text-decoration:line-through;opacity:.4}.eq-alt.cut .tx img{opacity:.4}.eq-alt.cut .eq-cut{opacity:1}';
 document.head.appendChild(st);
 window.cpaCut=el=>{const b=el.closest('.eq-alt');if(b)b.classList.toggle('cut')};
})();
