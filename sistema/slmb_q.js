/* Provas anteriores da Prefeitura de São Luís de Montes Belos (ITAME): dados protegidos, em sistema/slmb.dat */
(function(){
let D=null,indo=null,falhou=false;S.slmb=S.slmb||{};
const F={c:'',m:'',st:'',b:'',l:'',pg:0},LET=['A','B','C','D','E'],MEU='Fiscal de Tributos Municipais';
const R=q=>S.slmb[q.id]!=null,OK=q=>R(q)&&S.slmb[q.id]===q.g,ER=q=>R(q)&&S.slmb[q.id]!==q.g,TESTE={fei:R,ok:OK,err:ER,nao:q=>!R(q)};
const COD={'Legislação':'DI','Legislação do Município':'LG','Fiscal de Tributos':'DI','Goiás e São Luís':'GE','Direito Tributário':'DI','Direito Administrativo':'DI','Direito Constitucional':'DI','Direito Urbanístico':'DI','Contabilidade Pública':'EC','Raciocínio Lógico':'RL','Matemática':'MA','Informática':'IN','Língua Portuguesa':'LP','Língua Inglesa':'LI','Redação Oficial':'RD','Geografia':'GE','História':'HB','Biologia':'CN','Medicina':'CN','Saúde Pública':'CN','Enfermagem':'CN','Odontologia':'CN','Farmácia':'CN','Fisioterapia':'CN','Fonoaudiologia':'CN','Nutrição':'CN'};
const puro=h=>h.replace(/<[^>]+>/g,' ').toLowerCase();
const TXS=q=>puro(q.t+' '+q.a.join(' ')+' '+(q.x?D.p[q.x]:''));
const base=()=>{const b=F.b.trim()?__fz.acha(D.q,TXS,F.b):null;return D.q.filter(q=>(!F.c||q.c.includes(F.c))&&(!F.m||q.m===F.m)&&(!F.l||q.l===F.l)&&(!b||b.m.has(q)))};
const mesmo=()=>{const y=scrollY;render();scrollTo(0,y)};
/* só as questões de uma aula do Gran */
window.slAula=k=>{window.PIN.clear();Object.assign(F,{c:'',m:'',st:'',b:'',l:k,pg:0});go('slmb');render();scrollTo(0,0)};
window.slVer=k=>{const p=window.__gp&&__gp.aula(k);if(p)__salaIr(p[0],p[1])};
window.slSet=(k,v)=>{window.PIN.clear();F[k]=v;if(k!=='st')F.l='';if(k==='c'&&F.m&&!D.q.some(q=>q.m===F.m&&(!v||q.c.includes(v))))F.m='';F.pg=0;render()};
window.slPg=n=>{window.PIN.clear();F.pg=n;render();scrollTo(0,0)};
window.slResp=(id,i)=>{const q=D.q.find(x=>x.id===id);if(!q)return;if(S.slmb[id]===i){S.hist=S.hist.filter(h=>h[4]!=='s:'+id||Date.now()-h[0]>864e5);slLimpa(id);return}if(R(q))return;window.PIN.add(id);S.slmb[id]=i;
 S.hist.push([Date.now(),i===q.g?1:0,COD[q.m]||'CU',0,'s:'+id]);if(!S.dias.includes(hoje()))S.dias.push(hoje());save();mesmo()};
window.slLimpa=id=>{window.PIN.add(id);delete S.slmb[id];save();mesmo()};
const css=document.createElement('style');css.textContent=`.sl-q .eq-txt p{margin:0 0 .7em}.sl-q .eq-txt p.dir{text-align:right;font-size:.88em;color:var(--mut)}
.sl-q img{display:block;max-width:100%;height:auto;margin:8px 0;border-radius:8px;background:#fff}.sl-q .eq-alt img{margin:2px 0}
.sl-k{grid-column:1/-1;margin:10px 0 0;padding:12px 16px;border-radius:12px;background:var(--hov);font-size:16px;line-height:1.55}.sl-q .tab{overflow-x:auto;margin:0 0 12px}.sl-q table{border-collapse:collapse}.sl-q td{border:1px solid var(--line);padding:6px 10px;vertical-align:top}.sl-q td p{margin:0}
:root .sl-q .eq-alts:has(.ss-pq) .eq-cut{display:none}:root .sl-q .eq-alts:has(.ss-pq) .eq-alt{padding-right:16px}.sl-q .tx:has(.ss-pq){font-weight:600;font-size:17px}
.sl-q details{margin:0 0 14px}.sl-q summary{cursor:pointer;font-weight:600;color:var(--acc);min-height:44px;display:flex;align-items:center}
.fra{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.86em;line-height:1.25;margin:0 .15em}.fra i{font-style:normal;padding:0 .2em}.fra i+i{border-top:1px solid currentColor}`;document.head.appendChild(css);
const pinta=h=>h.replace(/<img data-i="(\d+)">/g,(t,n)=>{const i=D.i[+n];return i?`<img src="${i[0]}" width="${i[1]}" height="${i[2]}" loading="lazy" alt="Figura da questão">`:''}).replace(/<table>/g,'<div class="tab"><table>').replace(/<\/table>/g,'</table></div>');
/* o motivo de cada alternativa, na ordem da prova: a certa em 'c'+id, as erradas em id */
const pq=(q,i)=>{const J=window.__slJ||{},e=J[q.id];return!e?'':i===q.g?(J['c'+q.id]||[q.k||''])[0]:e[i<q.g?i:i-1]||''};
function card(q){const r=S.slmb[q.id],f=r!=null,st=i=>!f?'':i===q.g?'ok':i===r?'bad':'';
 const alts=q.a.map((a,i)=>`<button class="eq-alt ${st(i)}" onclick="slResp('${q.id}',${i})"><span class="l">${LET[i]}</span><span class="tx">${pinta(a)}${f&&pq(q,i)?`<span class="ss-pq" style="display:block">${pq(q,i)}</span>`:''}</span><span class="eq-cut" role="button" title="Riscar esta alternativa" onclick="event.stopPropagation();cpaCut(this)">${__ico('tesoura')}</span></button>`).join('');
 const side=f?`<div class="eq-side"><div class="eq-fb ${r===q.g?'ok':'bad'}"><div class="res">${r===q.g?'Você acertou! ✅':`Você marcou ${LET[r]}. A correta é ${LET[q.g]}. ❌`}</div></div><button class="eq-link" onclick="slLimpa('${q.id}')">↺ Limpar resposta</button>${q.l&&window.__gp&&__gp.aula(q.l)?`<button class="eq-link" onclick="slVer('${q.l}')">${__ico('tocar')} ${esc(q.s)}</button>`:''}</div>${q.k&&!pq(q,q.g)?`<div class="sl-k">${q.k}</div>`:''}`:'';
 const cg=F.c||(q.c.includes(MEU)?MEU:q.c[0]);
 return `<div class="q eq txt sl-q" id="eq${q.id}"><div class="eq-hd"><span class="tag">${esc(q.m)}</span><span>${q.f?`${esc(q.f)}${q.y?' · '+q.y:''}`:`ITAME ${q.y} · ${esc(cg)}`}</span></div><div class="eq-body"><div class="eq-main">${q.x?`<details open><summary>Texto da questão</summary><div class="eq-txt">${pinta(D.p[q.x])}</div></details>`:''}<div class="eq-txt" style="font-weight:600">${pinta(q.t)}</div><div class="eq-alts">${alts}</div></div>${side}</div></div>`}
function pagina(){
 if(!D){app.innerHTML=`<h1>São Luís de Montes Belos</h1><p class="sub">${falhou?'Não consegui abrir as questões. Confira a internet.':'Abrindo as questões…'}</p>${falhou?'<button class="b p" onclick="slDenovo()">Tentar de novo</button>':''}`;if(!falhou)traz();return}
 const B=base(),L=B.filter(q=>!F.st||window.PIN.has(q.id)||TESTE[F.st](q)),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));F.pg=Math.min(F.pg,pgs-1);
 const fe=B.filter(R).length,ac=B.filter(OK).length,o=(v,t,c)=>`<option value="${esc(v)}" ${v===c?'selected':''}>${esc(t)}</option>`,n=(k,v)=>D.q.filter(q=>k==='c'?q.c.includes(v):q.m===v&&(!F.c||q.c.includes(F.c))).length;
 const cs=[...new Set(D.q.flatMap(q=>q.c))].sort((a,b)=>(b===MEU)-(a===MEU)||a.localeCompare(b,'pt')),ms=[...new Set(D.q.filter(q=>!F.c||q.c.includes(F.c)).map(q=>q.m))];
 const chips=[['','Todas',B.length],['fei',__ico('mao')+' Marcadas',fe],['ok',__ico('certo')+' Certas',ac],['err',__ico('errado')+' Erradas',fe-ac],['nao','Não respondidas',B.length-fe]].map(([k,t,c])=>`<button type="button" class="chip${F.st===k?' on':''}" ${F.st===k?'aria-pressed="true"':''} onclick="slSet('st','${k}')">${t} <span class="chip-n">${c}</span></button>`).join('');
 app.innerHTML=`<h1>São Luís de Montes Belos</h1>${F.l?`<div class="bar"><button type="button" class="b" onclick="slVer('${F.l}')">‹ Voltar à aula</button><button type="button" class="b" onclick="slSet('l','')">Todas as questões</button></div>`:''}<p class="sub">${L.length} questões · ${fe} ${fe===1?'respondida':'respondidas'}${fe?` · ${ac} ${ac===1?'certa':'certas'}`:''}</p>
 <div class="filtros${window.__filtOn?' on':''}"><div class="bar filtros-c"><select aria-label="Cargo" onchange="slSet('c',this.value)">${o('','Todos os cargos',F.c)}${cs.map(c=>o(c,`${c} (${n('c',c)})`,F.c)).join('')}</select>
 <select aria-label="Matéria" onchange="slSet('m',this.value)">${o('','Todas as matérias',F.m)}${ms.map(m=>o(m,`${m} (${n('m',m)})`,F.m)).join('')}</select>
 <input placeholder="Buscar palavra" value="${esc(F.b)}" onchange="slSet('b',this.value)" style="flex:1;min-width:160px"></div>
 <div class="chips rolo">${btFiltros([F.c,F.m,F.b].filter(Boolean).length)}${chips}</div></div>
 ${L.slice(F.pg*POR,F.pg*POR+POR).map(card).join('')||'<p class="sub">Nenhuma questão com esses filtros.</p>'}
 <div class="pager"><button class="b" ${F.pg?'':'disabled'} onclick="slPg(${F.pg-1})">‹ Anterior</button><span>${F.pg+1} / ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="slPg(${F.pg+1})">Próxima ›</button></div>`}
const busca=()=>D?Promise.resolve():indo||(indo=Promise.resolve(window.__privCarga).then(()=>Promise.all([window.__privTraz('slmb.dat'),window.__privTraz('gran_q.dat').catch(()=>null),window.__privTraz('just.dat').catch(()=>null)])).then(([o,g,j])=>{if(g)o.q=o.q.concat(g.q);if(j){const{fix,nov,...r}=j;if(nov)o.q=o.q.concat(nov);window.__slJ=Object.assign(window.__slJ||{},r);o.q.forEach(q=>Object.assign(q,(fix||{})[q.id]))}D=o}).finally(()=>{indo=null}));
function traz(){if(indo||D)return;busca().catch(()=>{falhou=true}).finally(()=>{if(page==='slmb')render()})}
/* a página de revisão usa as mesmas questões */
window.__slmb={dados:()=>D,traz:busca,pinta,cod:m=>COD[m]||'CU',cod0:m=>COD[m]||''};
window.slDenovo=()=>{falhou=false;render()};
window.EXTRA=Object.assign(window.EXTRA||{},{slmb:pagina});
if(typeof DESC!=='undefined')DESC.slmb='Provas anteriores do concurso da prefeitura, com gabarito.';
})();
