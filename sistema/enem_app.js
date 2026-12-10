/* Módulo Enem: banco de questões + Teste de nota (CACD ou Enem) */
(function(){
const EQ=(window.ENEM&&window.ENEM.q)||[],EC=window.ENEM_C||{};
const eById=Object.fromEntries(EQ.map(q=>[q.id,q]));
S.er=S.er||{};S.etests=S.etests||[];S.eview=S.eview||{};S.esim=S.esim||null;
const AREAS=['Linguagens','Ciências Humanas','Ciências da Natureza','Matemática'];
const LET=['A','B','C','D','E'];
const IMG=q=>'https://rebliug.github.io/itinerario-cacd-arquivos/enem/img/'+q.img;
const EF={pv:'',area:'',st:'',pg:0,lang:'en'};
let ETICK=null,EMAPA=false;
const view=q=>S.eview[q.id]||((q.fig||!q.altok)?'img':'txt');
const nome=q=>q.prova==='Encceja'?`Encceja ${q.ano} · Ensino Médio`:`Enem ${q.ano} · ${q.dia}º dia`;
const LETS=q=>LET.slice(0,q.na||5),pvk=q=>(q.prova||'Enem')+'|'+q.ano;
const PVSall=[...new Set(EQ.map(pvk))].sort((a,b)=>{const[pa,ya]=a.split('|'),[pb,yb]=b.split('|');return pa===pb?yb-ya:(pa==='Enem'?-1:1)}).map(k=>{const[p,a]=k.split('|');return[k,p==='Encceja'?`Encceja ${a} (ensino médio)`:`Enem ${a}`]});
const PVSf=()=>PVSall.filter(([k])=>!window.fonteOk||fonteOk(k.split('|')[0].toLowerCase()));
const ORDX=['Ciências da Natureza','Matemática','Linguagens','Ciências Humanas'];
const ref=q=>`questão ${q.n}${q.n<=5&&q.dia==1?(q.lang==='es'?' (espanhol)':' (inglês)'):''}`;
const exTxt=q=>{const x=EC[q.id];return x?String(typeof x==='string'?x:x.c).replace(/^Gabarito [A-EX]\.\s*/,''):''};
const est=(q,l,r,mostra)=>mostra&&q.g!=='X'?(l===q.g?'ok':l===r?'bad':''):(l===r?'sel':'');

/* ---------- estilo do módulo ---------- */
if(!document.getElementById('eqcss')){const s=document.createElement('style');s.id='eqcss';s.textContent=`
.eq{padding:18px 22px}
.eq-hd{display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap;font-size:13px;color:var(--mut);margin-bottom:14px}
.eq-sp{flex:1}
.eq-tog{font:inherit;font-size:13px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:20px;padding:5px 13px;cursor:pointer;transition:border-color .15s,color .15s}
.eq-tog:hover{border-color:var(--acc);color:var(--acc)}
.eq-body{display:flex;gap:26px;align-items:flex-start}
.eq-main{flex:0 1 auto;min-width:0;max-width:640px}
.eq-side{flex:1 1 280px;min-width:260px;position:sticky;top:16px;display:flex;flex-direction:column;gap:12px}
.eq.wide .eq-body,.eq.txt .eq-body{flex-direction:column;gap:14px}
.eq.wide .eq-main{max-width:100%}.eq.txt .eq-main{max-width:780px}
.eq.wide .eq-side,.eq.txt .eq-side{position:static;width:100%;min-width:0;max-width:780px}
.eq-img{display:block;width:540px;max-width:100%;height:auto;border:1px solid var(--line);border-radius:10px;background:#fff;cursor:zoom-in}
.eq.wide .eq-img{width:auto}
.eq-txt{white-space:pre-wrap;font-size:16px;line-height:1.7}
.eq-alts{display:flex;flex-direction:column;gap:8px;margin:16px 0 8px}
.eq-alt{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;font:inherit;font-size:15px;line-height:1.5;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 14px;cursor:pointer;transition:border-color .15s,background .15s}
.eq-alt:hover:not(:disabled){border-color:var(--acc)}
.eq-alt:disabled{cursor:default}
.eq-alt .l{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:13px;border:1.5px solid var(--line);margin-top:-2px}
.eq-nota{font-size:12px;color:var(--mut);margin-top:6px}
.eq-lbl{font-size:13px;font-weight:600;color:var(--mut)}
.eq-letras{display:flex;gap:8px;flex-wrap:wrap}
.eq-letras button{width:46px;height:46px;border-radius:50%;font:600 17px/1 var(--num,inherit);border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;transition:border-color .15s,color .15s,background .15s}
.eq-letras button:hover:not(:disabled){border-color:var(--acc);color:var(--acc)}
.eq-letras button:disabled{cursor:default}
.eq-letras button.sel,.eq-alt.sel .l{background:var(--acc);border-color:var(--acc);color:#fff}
.eq-alt.sel{border-color:var(--acc);background:var(--acc2)}
.eq-letras button.ok,.eq-alt.ok .l{background:var(--ok);border-color:var(--ok);color:#fff}
.eq-alt.ok{border-color:var(--ok);background:var(--okb)}
.eq-letras button.bad,.eq-alt.bad .l{background:var(--bad);border-color:var(--bad);color:#fff}
.eq-alt.bad{border-color:var(--bad);background:var(--badb)}
.eq-link{align-self:flex-start;border:0;background:none;color:var(--mut);font:inherit;font-size:13px;cursor:pointer;padding:0;text-decoration:underline}
.eq-link:hover{color:var(--acc)}
.eq-fb{border-radius:12px;padding:12px 16px;font-size:14.5px;line-height:1.6;border-left:4px solid var(--line)}
.eq-fb.ok{background:var(--okb);border-left-color:var(--ok)}
.eq-fb.bad{background:var(--badb);border-left-color:var(--bad)}
.eq-fb.nul{background:var(--warnb);border-left-color:var(--warn)}
.eq-fb .res{font-weight:700;font-size:15px}
.eq-fb .eq-lbl{margin:10px 0 3px}
.eq-fb .ex{white-space:pre-wrap}
.eq-prog{display:flex;align-items:center;gap:6px 12px;flex-wrap:wrap;margin-top:14px;color:var(--mut);font-size:14px}
.eq-prog b{color:var(--ink)}
.eq-mapa{display:none;flex-wrap:wrap;gap:6px;margin-top:10px;max-height:150px;overflow:auto}
.eq-mapa.on{display:flex}
.eq-mapa button{width:40px;height:30px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:12.5px;cursor:pointer}
.eq-mapa button:hover{border-color:var(--acc)}
.eq-mapa button.on{background:var(--acc);border-color:var(--acc);color:#fff}
#ezoom{position:fixed;inset:0;background:rgba(8,14,11,.86);z-index:1000;display:none;overflow:auto;padding:28px 16px;cursor:zoom-out}
#ezoom.on{display:block}
#ezoom img{display:block;margin:0 auto;max-width:96vw;height:auto;background:#fff;border-radius:8px;box-shadow:0 10px 40px #0008}
#ezoom span{display:block;text-align:center;color:#cfe0d6;font-size:13px;margin-top:12px}
.eq .sel{outline:none}
@media (prefers-color-scheme:dark){:root:not([data-tema=claro]) .eq-letras button.sel,:root:not([data-tema=claro]) .eq-letras button.ok,:root:not([data-tema=claro]) .eq-letras button.bad,:root:not([data-tema=claro]) .eq-alt.sel .l,:root:not([data-tema=claro]) .eq-alt.ok .l,:root:not([data-tema=claro]) .eq-alt.bad .l,:root:not([data-tema=claro]) .eq-mapa button.on{color:#0f1512}}:root[data-tema=escuro] .eq-letras button.sel,:root[data-tema=escuro] .eq-letras button.ok,:root[data-tema=escuro] .eq-letras button.bad,:root[data-tema=escuro] .eq-alt.sel .l,:root[data-tema=escuro] .eq-alt.ok .l,:root[data-tema=escuro] .eq-alt.bad .l,:root[data-tema=escuro] .eq-mapa button.on{color:#0f1512}
@media(max-width:1050px){.eq-body{flex-direction:column}.eq-side{position:static;width:100%;min-width:0}.eq-main{max-width:100%}}
`;document.head.appendChild(s)}

/* ---------- cartão de questão ---------- */
function eFb(q,r){const t=exTxt(q);
 const ex=`<div class="eq-lbl">Explicação</div><div class="ex">${t?esc(t):'<span style="color:var(--mut)">Ainda não escrita para esta questão.</span>'}</div>`;
 let c,h;
 if(q.g==='X'){c='nul';h='⚠️ Questão anulada pelo Inep (não conta ponto)'}
 else if(!r){c='nul';h=`Em branco · gabarito ${q.g}`}
 else if(r===q.g){c='ok';h=`✔ Você acertou · gabarito ${q.g}`}
 else{c='bad';h=`✘ Você marcou ${r} · gabarito ${q.g}`}
 return `<div class="eq-fb ${c}"><div class="res">${h}</div>${ex}</div>`}
function eCard(q,modo){
 const r=modo==='teste'?(S.esim&&S.esim.r[q.id]):modo==='rev'?(window.EREV&&window.EREV[q.id]):(S.er[q.id]&&S.er[q.id].r);
 const mostra=modo==='rev'||(modo==='banco'&&!!r),dis=modo==='rev',v=view(q);
 const sc=q.s||1,dw=q.w?Math.round(q.w/sc):0,dh=q.h?Math.round(q.h/sc):0,clic=v==='txt'&&q.altok,cls=v==='txt'?'txt':(dw>600?'wide':'');
 let main;
 if(v==='img')main=`<img class="eq-img" src="${IMG(q)}" ${dw?`width="${dw}" height="${dh}"`:''} alt="${esc(nome(q))}, ${ref(q)}" loading="lazy" title="Clique para ampliar" onclick="eZoom(this.src,${sc})">`;
 else main=`<div class="eq-txt">${esc(q.t)}</div>`+(q.altok?`<div class="eq-alts">${LETS(q).map(l=>`<button class="eq-alt ${est(q,l,r,mostra)}" ${dis?'disabled':''} onclick="eResp('${q.id}','${l}')"><span class="l">${l}</span><span>${esc(q.alt[l])}</span></button>`).join('')}</div>`:`<div class="fb nul" style="margin:12px 0">As alternativas desta questão só aparecem direito na imagem. Use o botão 🖼️ Ver imagem.</div>`)+`<div class="eq-nota">Texto extraído automaticamente da prova. Se algo parecer estranho (fórmulas, símbolos), confira na imagem.</div>`;
 const letras=clic?'':`<div class="eq-lbl">${modo==='banco'&&!r?'Responda':'Sua resposta'}</div><div class="eq-letras">${LETS(q).map(l=>`<button class="${est(q,l,r,mostra)}" ${dis?'disabled':''} aria-label="Alternativa ${l}" onclick="eResp('${q.id}','${l}')">${l}</button>`).join('')}</div>`;
 const limpa=r&&!dis?`<button class="eq-link" onclick="eLimpa('${q.id}')">↺ Limpar resposta</button>`:'';
 const side=letras||limpa||mostra?`<div class="eq-side">${letras}${limpa}${mostra?eFb(q,r):''}</div>`:'';
 return `<div class="q eq ${cls}" id="eq${q.id}" data-modo="${modo}"><div class="eq-hd"><span class="tag">${q.area}</span><span>${nome(q)} · ${ref(q)}</span><span class="eq-sp"></span><button class="eq-tog" onclick="eAlterna('${q.id}')">${v==='img'?'📝 Ver como texto':'🖼️ Ver imagem'}</button></div><div class="eq-body"><div class="eq-main">${main}</div>${side}</div></div>`}
function eCont(){const T=S.esim;if(!T)return;const n=Object.keys(T.r).length,c=document.getElementById('ecnt'),m=document.getElementById('emet');
 if(c)c.textContent=`${n} de ${T.ids.length} respondidas`;if(m)m.style.width=(n/Math.max(1,T.ids.length)*100)+'%'}
const eMapaBtn=id=>{const b=document.querySelector('#emapa [data-id="'+id+'"]');if(b)b.classList.toggle('on',!!(S.esim&&S.esim.r[id]))};
window.eAlterna=id=>{const q=eById[id];S.eview[id]=view(q)==='img'?'txt':'img';save();const el=document.getElementById('eq'+id);if(el)el.outerHTML=eCard(q,el.dataset.modo)};
window.eResp=(id,l)=>{const q=eById[id],el=document.getElementById('eq'+id),modo=el?el.dataset.modo:'banco';if(!el)return;
 if(modo==='teste'){if(S.esim.r[id]===l)delete S.esim.r[id];else S.esim.r[id]=l;save();el.outerHTML=eCard(q,'teste');eCont();eMapaBtn(id);return}
 if(modo==='rev')return;
 window.PIN.add(id);S.er[id]={r:l,ok:q.g==='X'?null:l===q.g,t:Date.now(),n:(S.er[id]?.n||0)+1};if(!S.dias.includes(hoje()))S.dias.push(hoje());save();el.outerHTML=eCard(q,'banco')};
window.eLimpa=id=>{const el=document.getElementById('eq'+id),q=eById[id];if(el&&el.dataset.modo==='teste'){delete S.esim.r[id];save();el.outerHTML=eCard(q,'teste');eCont();eMapaBtn(id)}else{delete S.er[id];save();el.outerHTML=eCard(q,'banco')}};
window.eZoom=(src,s)=>{let z=document.getElementById('ezoom');
 if(!z){z=document.createElement('div');z.id='ezoom';z.onclick=()=>z.classList.remove('on');document.body.appendChild(z);document.addEventListener('keydown',e=>{if(e.key==='Escape')z.classList.remove('on')})}
 z.innerHTML=`<img src="${src}" alt="Questão ampliada" onload="this.style.width=Math.min(this.naturalWidth*${2/(s||1)},innerWidth*.96)+'px'"><span>Clique em qualquer lugar ou aperte Esc para fechar</span>`;z.classList.add('on')};

/* ---------- banco ---------- */
const NOMEP=()=>{const a=fonteOk('enem'),b=fonteOk('encceja');return a&&b?'Enem e Encceja':a?'Enem':'Encceja'};
const NQ=()=>EQ.filter(q=>fonteOk((q.prova||'Enem').toLowerCase())).length;
const DET=()=>{const a=fonteOk('enem'),b=fonteOk('encceja');if(!(a&&b))return'';const nX=EQ.filter(q=>q.prova==='Encceja').length;return`: ${EQ.length-nX} do Enem e ${nX} do Encceja`};
function eFiltra(){return EQ.filter(q=>(!window.fonteOk||fonteOk((q.prova||'Enem').toLowerCase()))&&!(q.n<=5&&q.dia==1&&q.lang!==EF.lang)&&(!EF.pv||pvk(q)===EF.pv)&&(!EF.area||q.area===EF.area)&&(!EF.st||window.PIN.has(q.id)||(EF.st==='fei'?!!S.er[q.id]:EF.st==='nao'?!S.er[q.id]:EF.st==='err'?S.er[q.id]&&S.er[q.id].ok===false:EF.st==='ok'?S.er[q.id]&&S.er[q.id].ok===true:true)))}
function eStats(L){let c=0,e=0;for(const q of L){const r=S.er[q.id];if(!r||r.ok===null)continue;r.ok?c++:e++}return{c,e,tot:c+e,taxa:c+e?c/(c+e):0}}
window.enemBanco=function(){const L=eFiltra(),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));EF.pg=Math.min(EF.pg,pgs-1);const s=eStats(L),nr=L.filter(q=>S.er[q.id]).length;
 const o=(v,t,c)=>`<option value="${v}" ${String(c)===String(v)?'selected':''}>${t}</option>`;
 const pager=pgs>1?`<div class="pager"><button class="b" ${EF.pg?'':'disabled'} onclick="PIN.clear();EF.pg--;enemBanco();scrollTo(0,0)">‹ Anterior</button><span>Página ${EF.pg+1} de ${pgs}</span><button class="b" ${EF.pg<pgs-1?'':'disabled'} onclick="PIN.clear();EF.pg++;enemBanco();scrollTo(0,0)">Próxima ›</button></div>`:'';
 const nX=EQ.filter(q=>q.prova==='Encceja').length;
 app.innerHTML=`<h1>${NOMEP()}</h1><p class="sub">${NQ()} questões oficiais do Inep com gabarito${DET()}. Cada questão abre como imagem da prova ou como texto, e clicar na imagem amplia.</p>
 <div class="card" style="margin-bottom:16px"><div class="bar" style="margin:0"><select onchange="EFset('pv',this.value)">${o('','Todas as provas',EF.pv)}${PVSf().map(([k,t])=>o(k,t,EF.pv)).join('')}</select>
 <select onchange="EFset('area',this.value)">${o('','Todas as áreas',EF.area)}${AREAS.map(a=>o(a,a,EF.area)).join('')}</select>
 <select onchange="EFset('lang',this.value)">${o('en','Língua estrangeira: inglês',EF.lang)}${o('es','Língua estrangeira: espanhol',EF.lang)}</select></div>
 <div class="bar" style="margin:12px 0 0;flex-wrap:wrap">${(()=>{const sv=EF.st;EF.st='';const B=eFiltra();EF.st=sv;const R=q=>S.er[q.id],cn={'':B.length,fei:B.filter(R).length,ok:B.filter(q=>R(q)&&R(q).ok===true).length,err:B.filter(q=>R(q)&&R(q).ok===false).length,nao:B.filter(q=>!R(q)).length};return [['','Todas'],['fei','✋ Marcadas'],['ok','✅ Que acertei'],['err','❌ Que errei'],['nao','Não respondidas']].map(([v,t])=>`<button class="b" style="${EF.st===v?'outline:2px solid var(--gold);font-weight:700':''}" onclick="EFset('st','${v}')">${t} (${cn[v]})</button>`).join('')})()}</div>
 <div class="eq-prog"><span><b>${L.length}</b> questões</span><span><b>${nr}</b> respondidas</span><span>${s.tot?`<b>${pct(s.taxa)}</b> de acerto (${s.c} de ${s.tot})`:'nenhuma respondida neste filtro'}</span><div class="meter" style="flex:1;min-width:120px;max-width:260px"><i style="width:${L.length?nr/L.length*100:0}%"></i></div></div></div>
 ${pager}${L.slice(EF.pg*POR,EF.pg*POR+POR).map(q=>eCard(q,'banco')).join('')||'<div class="empty">Nada neste filtro.</div>'}${pager}`};
window.EF=EF;window.EFset=(k,v)=>{window.PIN.clear();EF[k]=v;EF.pg=0;enemBanco()};

/* ---------- teste ---------- */
const PARTES={d1:['Dia 1 completo (Linguagens + Ciências Humanas)',q=>q.dia==1,19800],d2:['Dia 2 completo (Natureza + Matemática)',q=>q.dia==2,18000],full:['Prova inteira (dias 1 e 2, 180 questões)',q=>true,37800],
 ling:['Só Linguagens',q=>q.area==='Linguagens'],ch:['Só Ciências Humanas',q=>q.area==='Ciências Humanas'],cn:['Só Ciências da Natureza',q=>q.area==='Ciências da Natureza'],mat:['Só Matemática',q=>q.area==='Matemática']};
const PARTESX={full:['Prova inteira (4 áreas, 120 questões)',q=>true],man:['Manhã (Ciências da Natureza + Matemática)',q=>q.area==='Ciências da Natureza'||q.area==='Matemática'],tar:['Tarde (Linguagens + Ciências Humanas)',q=>q.area==='Linguagens'||q.area==='Ciências Humanas'],ling:PARTES.ling,ch:PARTES.ch,cn:PARTES.cn,mat:PARTES.mat};
window.eParts=()=>{const x=eta.value.startsWith('Encceja'),P=x?PARTESX:PARTES;etp.innerHTML=Object.entries(P).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');etl.style.display=x?'none':''};
window.enemTesteStart=function(){const[prova,ano]=eta.value.split('|'),x=prova==='Encceja',P=x?PARTESX:PARTES,pt=P[etp.value]||Object.values(P)[0],lang=etl.value;
 let L=EQ.filter(q=>(q.prova||'Enem')===prova&&(!ano||q.ano==ano)&&pt[1](q)&&!(q.n<=5&&q.dia==1&&q.lang!==lang)).sort((a,b)=>a.ano-b.ano||(x?ORDX.indexOf(a.area)-ORDX.indexOf(b.area):0)||a.n-b.n);
 if(!L.length)return alert('Não há questões para essa escolha.');
 const lim=ete.checked?(!x&&pt[2]&&ano?pt[2]:L.length*180):0;
 S.esim={ids:L.map(q=>q.id),r:{},ini:Date.now(),lim,tipo:(x?`Encceja ${ano}`:ano?`Enem ${ano}`:'Enem (todos os anos)')+' · '+pt[0]};save();page='teste';side();enemTeste()};
window.cacdTesteStart=function(){const a=cta.value,t=ctt.value,L=Q.filter(q=>q.ano==a&&q.turno===t);if(!L.length)return alert('Sem itens para essa escolha.');
 page='simulado';side();novoSim(L,`CACD ${a} · ${t}`,ctm.checked)};
window.enemTeste=function(){clearInterval(ETICK);if(S.esim)return eRun();
 const turnos=[...new Set(Q.map(q=>q.turno))];
 const hist=[...S.sims.map(s=>({d:s.d,tipo:s.tipo||'CACD',txt:`${s.c} certos, ${s.e} errados, ${s.b} em branco`,nota:`${fmt(s.nota)} pontos (edital: +1/−0,25)`})),...S.etests.map(t=>({d:t.d,tipo:t.tipo,txt:`${t.c} de ${t.n} (${pct(t.c/Math.max(1,t.n))}), ${t.b} em branco`,nota:`${fmt(t.nota10)} de 10`}))].sort((a,b)=>b.d-a.d);
 app.innerHTML=`<h1>Teste de nota</h1><p class="sub">Escolha uma prova, faça sem gabarito e veja a nota no fim. O histórico fica na mesma tabela.</p>
 <div class="g2"><div class="card"><b>🎓 Enem e Encceja</b><p class="sub" style="margin:4px 0 12px">Provas oficiais do Inep. A nota de 0 a 10 é acertos ÷ total válido × 10, boa para comparar com a média 5,0 que a CPA pede por matéria.</p>
 <div class="bar"><select id="eta" onchange="eParts()">${PVSf().filter(([k])=>k.startsWith('Enem')).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}${fonteOk("enem")?'<option value="Enem|">Todos os Enem</option>':''}${PVSf().filter(([k])=>k.startsWith('Encceja')).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select>
 <select id="etp">${Object.entries(PARTES).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select>
 <select id="etl"><option value="en">Língua estrangeira: inglês</option><option value="es">Língua estrangeira: espanhol</option></select></div>
 <div class="bar" style="margin:0"><label><input type="checkbox" id="ete" checked> com cronômetro</label><button class="b p" onclick="enemTesteStart()">Começar teste</button></div></div>
 ${fonteOk("cacd")?`<div class="card"><b>🏛️ CACD</b><p class="sub" style="margin:4px 0 12px">Primeira fase, um turno inteiro. A nota sai pela regra do edital (+1 certo, −0,25 errado).</p>
 <div class="bar"><select id="cta">${ANOS.map(a=>`<option>${a}</option>`).join('')}</select><select id="ctt">${turnos.map(t=>`<option>${t}</option>`).join('')}</select></div>
 <div class="bar" style="margin:0"><label><input type="checkbox" id="ctm" checked> com tempo (5 h por turno)</label><button class="b p" onclick="cacdTesteStart()">Começar prova</button></div></div>`:''}</div>
 <h2>Histórico de testes</h2>${hist.length?`<table><tr><th>Data</th><th>Prova</th><th>Resultado</th><th>Nota</th></tr>${hist.map(h=>`<tr><td>${new Date(h.d).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</td><td>${esc(h.tipo)}</td><td>${h.txt}</td><td><b>${h.nota}</b></td></tr>`).join('')}</table>`:'<div class="empty">Nenhum teste feito ainda.</div>'}`};
window.eMapa=()=>{EMAPA=!EMAPA;const m=document.getElementById('emapa');if(m)m.classList.toggle('on',EMAPA)};
window.eVai=id=>{const el=document.getElementById('eq'+id),st=document.querySelector('.eq-stick');if(!el)return;scrollTo({top:el.getBoundingClientRect().top+scrollY-(st?st.offsetHeight:0)-12,behavior:'smooth'})};
function eRun(){clearInterval(ETICK);const T=S.esim;
 app.innerHTML=`<div class="stick eq-stick"><div class="bar" style="margin:0"><span class="timer" id="etm"></span><div class="meter" style="width:150px"><i id="emet"></i></div><span id="ecnt" class="sub" style="margin:0"></span><span style="flex:1"></span><button class="b" onclick="eMapa()">🗺️ Questões</button><button class="b" onclick="if(confirm('Descartar este teste?'))eDescarta()">Descartar</button><button class="b p" onclick="if(confirm('Entregar o teste agora?'))eEnd()">Entregar</button></div>
 <div id="emapa" class="eq-mapa ${EMAPA?'on':''}">${T.ids.map((id,i)=>`<button data-id="${id}" class="${T.r[id]?'on':''}" title="${eById[id].area}" onclick="eVai('${id}')">${eById[id].prova==='Encceja'?i+1:eById[id].n}</button>`).join('')}</div></div>
 <h1 style="margin-top:10px">${esc(T.tipo)}</h1><p class="sub">${T.ids.length} questões · o gabarito e as explicações aparecem depois de entregar.</p>${T.ids.map(id=>eCard(eById[id],'teste')).join('')}
 <div class="bar" style="justify-content:center;margin-top:20px"><button class="b p" onclick="if(confirm('Entregar o teste agora?'))eEnd()">Entregar teste</button></div>`;
 const t=()=>{if(!document.getElementById('etm'))return clearInterval(ETICK);const s=Math.round((Date.now()-T.ini)/1000),r=T.lim?T.lim-s:s;if(T.lim&&r<=0){alert('Tempo esgotado!');return eEnd()}
  const h=Math.floor(r/3600),m=Math.floor(r%3600/60),se=r%60;etm.textContent=(T.lim?'⏳ ':'⏱️ ')+[h,m,se].map(x=>String(x).padStart(2,'0')).join(':')};t();eCont();ETICK=setInterval(t,1000)}
/* o botão Descartar chama esta função: o ETICK só existe aqui dentro */
window.eDescarta=function(){clearInterval(ETICK);S.esim=null;save();enemTeste()};
window.eEnd=function(){clearInterval(ETICK);const T=S.esim;if(!T)return enemTeste();let c=0,e=0,b=0,anul=0;const pa={};
 for(const id of T.ids){const q=eById[id];pa[q.area]=pa[q.area]||{c:0,e:0,b:0,n:0};if(q.g==='X'){anul++;continue}pa[q.area].n++;const r=T.r[id];
  if(!r){b++;pa[q.area].b++}else if(r===q.g){c++;pa[q.area].c++;}else{e++;pa[q.area].e++}
  if(r){S.er[id]={r,ok:r===q.g,t:Date.now(),n:(S.er[id]?.n||0)+1}}}
 const n=c+e+b,nota10=n?c/n*10:0;
 S.etests.push({d:Date.now(),tipo:T.tipo,n,c,e,b,nota10,dur:Math.round((Date.now()-T.ini)/1000),pa});if(!S.dias.includes(hoje()))S.dias.push(hoje());
 window.EREV=Object.assign({},T.r);const ids=T.ids;S.esim=null;save();
 app.innerHTML=`<h1>Resultado do teste</h1><p class="sub">${esc(T.tipo)}</p><div class="grid"><div class="card kpi"><small>Nota (0 a 10)</small><b>${fmt(nota10)}</b><small>${nota10>=5?'acima':'abaixo'} da média 5,0 da CPA</small></div>
 <div class="card kpi"><small>Acertos</small><b style="color:var(--ok)">${c}</b><small>de ${n} válidas · ${pct(c/Math.max(1,n))}</small></div><div class="card kpi"><small>Erros</small><b style="color:var(--bad)">${e}</b></div><div class="card kpi"><small>Em branco</small><b>${b}</b>${anul?`<small>${anul} anulada(s) fora da conta</small>`:''}</div></div>
 ${T.tipo.startsWith('Encceja')?'<p class="sub" style="margin-top:14px">No Encceja oficial, para passar é preciso 100 pontos em cada área e 5,0 na redação. A nota daqui é só a proporção de acertos, para treino.</p>':''}<h2>Por área</h2><table><tr><th>Área</th><th>Acertos</th><th>Erros</th><th>Branco</th><th>Nota (0–10)</th></tr>${Object.entries(pa).map(([a,v])=>`<tr><td>${a}</td><td>${v.c}</td><td>${v.e}</td><td>${v.b}</td><td><b>${fmt(v.n?v.c/v.n*10:0)}</b></td></tr>`).join('')}</table>
 <h2>Correção</h2>${ids.map(id=>eCard(eById[id],'rev')).join('')}<div class="bar" style="justify-content:center;margin-top:20px"><button class="b p" onclick="enemTeste()">Novo teste</button></div>`};
window.enemEscolher=function(pv){EF.pv=pv||'';EF.area='';EF.st='';EF.pg=0};
window.EXTRA=Object.assign(window.EXTRA||{},{enem:window.enemBanco,teste:window.enemTeste});
})();
