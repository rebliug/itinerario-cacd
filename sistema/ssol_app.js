/* Módulo Simulado Solidário (questões do site, com gabarito e explicação do próprio site) + Videoaulas do CPA */
(function(){
let Q=window.SSOL||[];window.__ssolRecarrega=()=>{Q=window.SSOL||[]};S.ssol=S.ssol||{};
const F={n:'',m:'',p:'',st:'',pg:0};
const NIV={ef:'Ensino Fundamental',em:'Ensino Médio'},LET=['A','B','C','D','E'];
const cert=q=>q.c>=0;
function fil(){return Q.filter(q=>(!F.n||q.n===F.n)&&(!F.m||q.m===F.m)&&(!F.p||q.p===F.p)&&(!F.st||window.PIN.has(q.id)||(F.st==='nao'?S.ssol[q.id]==null:F.st==='fei'?S.ssol[q.id]!=null:F.st==='err'?(S.ssol[q.id]!=null&&cert(q)&&S.ssol[q.id]!==q.c):(S.ssol[q.id]!=null&&cert(q)&&S.ssol[q.id]===q.c))))}
window.ssSet=(k,v)=>{window.PIN.clear();F[k]=v;if(k==='n'){F.m=''}F.pg=0;render()};
window.ssPg=n=>{window.PIN.clear();F.pg=n;render();scrollTo(0,0)};
window.ssResp=(id,i)=>{window.PIN.add(id);const q=Q.find(x=>x.id===id);S.hist=S.hist.filter(h=>h[4]!=='o:'+id||Date.now()-h[0]>864e5);if(S.ssol[id]===i)delete S.ssol[id];else{S.ssol[id]=i;S.hist.push([Date.now(),q&&cert(q)?(q.c===i?1:0):2,window.__matCod&&q?__matCod(q.m):'',0,'o:'+id]);if(!S.dias.includes(hoje()))S.dias.push(hoje())}save();const y=scrollY;render();scrollTo(0,y)};
window.ssLimpa=id=>{delete S.ssol[id];save();const y=scrollY;render();scrollTo(0,y)};
function fb(q,r){if(!cert(q))return `<div class="eq-fb nul"><div class="res">Resposta ${LET[r]} registrada.</div>Sem gabarito para esta questão.</div>`;
 const ok=r===q.c;return `<div class="eq-fb ${ok?'ok':'bad'}"><div class="res">${ok?'Você acertou! ✅':`Você marcou ${LET[r]}. A correta é ${LET[q.c]}. ❌`}</div>${q.e?`<div class="eq-lbl">${q.x?'Gabarito feito por Claude (não oficial)':'Explicação do site'}</div><div class="ex">${esc(q.e)}</div>`:''}</div>`}
function card(q){const r=S.ssol[q.id],mostra=r!=null;
 const st=i=>mostra&&cert(q)?(i===q.c?'ok':i===r?'bad':''):(i===r?'sel':'');
 const alts=q.a.map((a,i)=>`<button class="eq-alt ${st(i)}" onclick="ssResp('${q.id}',${i})"><span class="l">${LET[i]}</span><span class="tx">${esc(a)}</span><span class="eq-cut" role="button" title="Riscar esta alternativa" onclick="event.stopPropagation();cpaCut(this)">✂️</span></button>`).join('');
 const side=mostra?`<div class="eq-side">${fb(q,r)}<button class="eq-link" onclick="ssLimpa('${q.id}')">↺ Limpar resposta</button></div>`:'';
 return `<div class="q eq txt" id="eq${q.id}"><div class="eq-hd"><span class="tag">${q.m}</span><span>Simulado Solidário · ${NIV[q.n]} · ${q.p}</span></div><div class="eq-body"><div class="eq-main"><div class="eq-txt"><b>${esc(q.q)}</b></div><div class="eq-alts">${alts}</div></div>${side}</div></div>`}
function pagina(){const L=fil(),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));F.pg=Math.min(F.pg,pgs-1);
 const feitas=L.filter(q=>S.ssol[q.id]!=null).length,corr=L.filter(q=>cert(q)&&S.ssol[q.id]!=null),ac=corr.filter(q=>S.ssol[q.id]===q.c).length;
 const B0=Q.filter(q=>(!F.n||q.n===F.n)&&(!F.m||q.m===F.m)&&(!F.p||q.p===F.p));const R=q=>S.ssol[q.id]!=null,OK=q=>R(q)&&cert(q)&&S.ssol[q.id]===q.c,ER=q=>R(q)&&cert(q)&&S.ssol[q.id]!==q.c;
 const cnt={'':B0.length,nao:B0.filter(q=>!R(q)).length,fei:B0.filter(R).length,ok:B0.filter(OK).length,err:B0.filter(ER).length};
 const chips=[['','Todas'],['fei','✋ Marcadas'],['ok','✅ Certas'],['err','❌ Erradas'],['nao','Não respondidas']].map(([k,t])=>`<button type="button" class="chip${F.st===k?' on':''}" ${F.st===k?'aria-pressed="true"':''} onclick="ssSet('st','${k}')">${t} <span class="chip-n">${cnt[k]}</span></button>`).join('');
 const o=(v,t,c)=>`<option value="${v}" ${v==c?'selected':''}>${t}</option>`;
 const base=Q.filter(q=>!F.n||q.n===F.n);const ms=[...new Set(base.map(q=>q.m))],ps=[...new Set(Q.map(q=>q.p))];
 app.innerHTML=`<h1>Simulado Solidário</h1><p class="sub">${L.length} questões não oficiais, no estilo Encceja · ${feitas} respondidas${corr.length?` · ${ac} certas de ${corr.length} corrigidas`:''}</p>
 <div class="card" style="margin-bottom:16px"><div class="bar" style="margin:0"><select onchange="ssSet('n',this.value)">${o('','Médio e Fundamental',F.n)}${o('em','Ensino Médio',F.n)}${o('ef','Ensino Fundamental',F.n)}</select>
 <select onchange="ssSet('m',this.value)">${o('','Todas as matérias',F.m)}${ms.map(a=>o(a,a,F.m)).join('')}</select>
 <select onchange="ssSet('p',this.value)">${o('','Todas as provas',F.p)}${ps.map(a=>o(a,a,F.p)).join('')}</select>
 </div>
 <div class="chips rolo">${chips}</div></div>
 ${L.slice(F.pg*POR,F.pg*POR+POR).map(card).join('')||'<p class="sub">Nenhuma questão com esses filtros.</p>'}
 <div class="bar" style="justify-content:center;margin-top:14px"><button class="b" ${F.pg?'':'disabled'} onclick="ssPg(${F.pg-1})">← Anterior</button><span style="align-self:center">Página ${F.pg+1} de ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="ssPg(${F.pg+1})">Próxima →</button></div>`}
function videos(){const V=window.VCPA||[];
 const tit=f=>f.replace(/\s*\[[^\]]+\]\.mp4$/i,'').replace(/\.mp4$/i,'');
 app.innerHTML=`<h1>Videoaulas do CPA Digital</h1><p class="sub">${V.length} vídeos</p>`+(V.length?V.map(f=>`<div class="card" style="margin-bottom:16px"><b>${esc(tit(f))}</b><video controls preload="metadata" style="width:100%;max-height:70vh;margin-top:10px;border-radius:10px;background:#000" src="CPA Bahia/Videoaulas/${encodeURIComponent(f)}"></video></div>`).join(''):'<p class="sub">Nenhum vídeo encontrado na pasta CPA Bahia\\Videoaulas.</p>');}
window.EXTRA=Object.assign(window.EXTRA||{},{ssol:pagina,vcpa:videos});
if(typeof DESC!=='undefined'){DESC.ssol='Questões do site Simulado Solidário (Encceja), com gabarito e explicação.';DESC.vcpa='Videoaulas do AVA CPA Digital sobre agendamento, exames e redação.'}
})();
