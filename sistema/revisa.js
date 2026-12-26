/* Revisão dos erros: junta o que foi errado em todas as provas. Dois jeitos: revisar com intervalo (nível de certeza, como no Anki)
   ou refazer as erradas até não sobrar nenhuma. S.rv = {chave: {iv: dias, ef: facilidade, d: dia da próxima revisão, t, n, f: dia do último erro}} */
(function(){
if(!S.rv||typeof S.rv!=='object')S.rv={};
const F={pv:'',m:'',g:'hoje',pg:0},LET=['A','B','C','D','E'];let R=null,abriu=false;
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const tx=t=>`<div class="erz-tx">${esc(t)}</div>`,liga=t=>String(t||'').replace(/([^.!?:;”"\)])\n(?=[a-zà-úç(“"—–\-])/g,'$1 '),pode=k=>!window.fonteOk||fonteOk(k);
const hist=(m,ok)=>{const c=window.__matCod?__matCod(m):'';S.hist.push(c?[Date.now(),ok?1:0,c]:[Date.now(),ok?1:0]);if(!S.dias.includes(hoje()))S.dias.push(hoje())};
const CE=['Certo','Errado'],CEL=['C','E'];

/* ---------- bancos: cada um diz o que foi respondido, o que está errado e como mostrar e gravar ---------- */
const BANCOS={
 c:{n:'CACD',on:()=>pode('cacd'),precisa:'cacd',L:()=>Q,id:q=>q.id,
  r:q=>S.resp[q.id]&&S.resp[q.id].ok!==null?S.resp[q.id]:null,ruim:q=>S.resp[q.id].ok===false,foi:q=>!!S.resp[q.id].errou,
  pv:q=>String(q.ano),m:q=>q.materia,meta:q=>`CACD ${q.ano} · ${q.ref}`,res:q=>q.t,g:q=>CEL.indexOf(q.g),
  ver:q=>({t:tx(q.t),ap:BL[q.b]?tx(liga(BL[q.b])):'',al:CE,ce:true,ex:q.c?tx(q.c):''}),poe:(q,i)=>marca(q.id,CEL[i],false)},
 s:{n:'São Luís',on:()=>true,L:()=>{const D=window.__slmb&&__slmb.dados();return D?D.q:[]},id:q=>q.id,
  r:q=>S.slmb&&S.slmb[q.id]!=null?1:null,ruim:q=>S.slmb[q.id]!==q.g,foi:()=>false,
  pvs:q=>q.c,m:q=>q.m,meta:q=>q.l?`São Luís · ${q.f}`:`São Luís · ITAME ${q.y}`,res:q=>q.t.replace(/<[^>]+>/g,' '),g:q=>q.g,
  ver:q=>({cls:'sl-q',t:__slmb.pinta(q.t),ap:q.x?__slmb.pinta(__slmb.dados().p[q.x]):'',al:q.a.map(__slmb.pinta),ex:''}),
  poe:(q,i)=>{S.slmb[q.id]=i;S.hist.push([Date.now(),i===q.g?1:0,__slmb.cod(q.m)]);if(!S.dias.includes(hoje()))S.dias.push(hoje());save()}},
 i:{n:'Instituto',on:()=>true,L:()=>((window.INST||{}).q||[]).filter(x=>!x.d&&(x.g==='C'||x.g==='E')),id:q=>q.id,
  r:q=>S.inst&&S.inst[q.id]!=null?1:null,ruim:q=>S.inst[q.id]!==q.g,foi:()=>false,
  m:q=>q.m,meta:q=>`Instituto · questão ${q.n}`,res:q=>q.t,g:q=>CEL.indexOf(q.g),
  ver:q=>({t:tx(q.t),ap:q.x!=null?tx((INST.p||[])[q.x]||''):'',al:CE,ce:true,ex:(q.rv?'<p>⚠️ Gabarito em revisão</p>':'')+(q.e?tx(q.e):'')}),poe:(q,i)=>{S.inst[q.id]=CEL[i];hist(q.m,CEL[i]===q.g);save()}},
 e:{n:'Enem e Encceja',on:()=>pode('enem')||pode('encceja'),precisa:'enem',L:()=>ENEM.q.filter(q=>pode((q.prova||'Enem').toLowerCase())),id:q=>q.id,
  r:q=>S.er&&S.er[q.id]&&S.er[q.id].ok!==null?S.er[q.id]:null,ruim:q=>S.er[q.id].ok===false,foi:()=>false,
  pv:q=>(q.prova||'Enem')+' '+q.ano,m:q=>q.area,meta:q=>`${q.prova||'Enem'} ${q.ano} · questão ${q.n}`,res:q=>q.t||'',g:q=>LET.indexOf(q.g),
  ver:q=>window.__eVer(q),poe:(q,i)=>{const l=LET[i];S.er[q.id]={r:l,ok:l===q.g,t:Date.now(),n:((S.er[q.id]||{}).n||0)+1};if(!S.dias.includes(hoje()))S.dias.push(hoje());save()}},
 p:{n:'CPA Bahia',on:()=>pode('cpa'),precisa:'cpa',L:()=>((window.CPA||{}).q||[]).filter(q=>window.CPA_G&&CPA_G[q.id]),id:q=>q.id,
  r:q=>S.cpa&&S.cpa[q.id]?1:null,ruim:q=>S.cpa[q.id]!==CPA_G[q.id].g,foi:()=>false,
  m:q=>q.area,meta:q=>`CPA Bahia · questão ${q.n}`,res:q=>q.q||'',g:q=>Object.keys(q.alt||{}).indexOf(CPA_G[q.id].g),
  ver:q=>{const I=f=>`<img src="https://rebliug.github.io/itinerario-cacd-arquivos/cpa/img/${f}" alt="Figura da questão">`;return{t:(q.ap?tx(q.ap):'')+(q.fig||[]).map(I).join('')+tx(q.q),al:Object.values(q.alt).map(a=>esc(a.t)+(a.i?I(a.i):'')),ex:CPA_G[q.id].e?tx(CPA_G[q.id].e):''}},
  poe:(q,i)=>{const l=Object.keys(q.alt)[i];S.cpa[q.id]=l;hist(q.area,l===CPA_G[q.id].g);save()}},
 o:{n:'Simulado Solidário',on:()=>pode('cpa')||pode('encceja'),L:()=>(window.SSOL||[]).filter(q=>q.c>=0),id:q=>q.id,
  r:q=>S.ssol&&S.ssol[q.id]!=null?1:null,ruim:q=>S.ssol[q.id]!==q.c,foi:()=>false,
  m:q=>q.m,meta:q=>`Simulado Solidário · ${q.p}`,res:q=>q.q,g:q=>q.c,ver:q=>({t:tx(q.q),al:q.a.map(esc),ex:q.e?tx(q.e):''}),poe:(q,i)=>{S.ssol[q.id]=i;hist(q.m,i===q.c);save()}}};

BANCOS.r={n:'Resumos',on:()=>!!window.__rs,L:()=>__rs.TODAS,id:q=>q.id,r:q=>S.rsq&&S.rsq[q.id]!=null?1:null,ruim:q=>S.rsq[q.id]!==q.g,foi:()=>false,
 m:q=>q.m,meta:q=>'Resumo · '+q.tt,res:q=>q.t,g:q=>CEL.indexOf(q.g),ver:q=>({t:tx(q.t),al:CE,ce:true,ex:tx(q.e)}),poe:(q,i)=>{(S.rsq=S.rsq||{})[q.id]=CEL[i];hist(q.m,CEL[i]===q.g);save()}};

/* ---------- domínio: só conta como dominada com 3 acertos em dias diferentes; um erro zera ----------
   S.dm = {chave: {d: dias com acerto (até 3), e: já errou, t}} */
const DOM=3,dmDe=k=>(S.dm||{})[k],nDom=k=>{const v=dmDe(k);return v?v.d.length:0};
window.__dom=(k,ok)=>{const M=S.dm=S.dm||{},v=M[k],h=hoje();if(!ok){M[k]={d:[],e:1,t:Date.now()};return}const d=v?v.d.slice():[];if(d.length<DOM&&!d.includes(h))d.push(h);M[k]={d,...(v&&v.e?{e:1}:{}),t:Date.now()}};
/* vale para a resposta dada em qualquer página, não só aqui */
for(const[f,b]of[['marca','c'],['instResp','i'],['slResp','s'],['cpaResp','p'],['ssResp','o'],['eResp','e']]){const f0=window[f];if(typeof f0!=='function')continue;
 window[f]=function(id){const r=f0.apply(this,arguments);try{const B=BANCOS[b],q=b==='c'?byId[id]:B.L().find(q=>B.id(q)===id);if(q&&q.g!=='X'&&B.r(q)){__dom(b+':'+id,!B.ruim(q));save()}}catch(e){}return r}}
const bolas=k=>{const n=nDom(k);return`<i class="erz-b" title="${n} de ${DOM} dias com acerto" aria-label="${n} de ${DOM} dias com acerto">${'●'.repeat(n)}${'○'.repeat(DOM-n)}</i>`};

/* ---------- o que entra na revisão ---------- */
const itens=()=>{const o=[],hj=hoje();for(const b in BANCOS){const B=BANCOS[b];if(!B.on())continue;for(const q of B.L()){const id=B.id(q),k=b+':'+id,rv=S.rv[k],r=B.r(q);if(!r&&!rv)continue;const ruim=!!r&&B.ruim(q),dm=dmDe(k),nd=dm?dm.d.length:0,dom=!ruim&&nd>=DOM,foi=B.foi(q)||!!(dm&&dm.e);if(!ruim&&!rv&&!foi&&!dom)continue;
  o.push({k,b,q,ruim,rv,m:B.m(q),pvs:B.pvs?B.pvs(q):B.pv?[B.pv(q)]:[],dom,hoje:ruim||!dom&&(rv?rv.d<=hj:nd>0&&dm.d[nd-1]<hj)})}}return o};
const noFiltro=(L,semM)=>{const[b,p]=F.pv.split('|');return L.filter(x=>(!b||x.b===b)&&(!p||x.pvs.includes(p))&&(semM||!F.m||x.m===F.m))};
const GR={hoje:x=>x.hoje,err:x=>x.ruim,ok:x=>!x.ruim&&!x.dom,dom:x=>x.dom};
window.__errosN=()=>{let n=0;for(const b in BANCOS){const B=BANCOS[b];if(!B.on())continue;if(b==='s'){if(!(window.__slmb&&__slmb.dados())){n+=Object.keys(S.slmb||{}).length?+ls.get('itinerario_rv_s')||0:0;continue}}
  let m=0;for(const q of B.L())if(B.r(q)&&B.ruim(q))m++;n+=m;if(b==='s')ls.set('itinerario_rv_s',String(m))}return n};

/* ---------- intervalo de cada resposta ---------- */
const NOTAS=[['De novo','r0'],['Difícil','r1'],['Bom','r2'],['Fácil','r3']];
function dias(rv,n){if(!n)return 0;const iv=rv&&rv.iv||0,ef=rv&&rv.ef||2.5;if(iv<1)return rv&&rv.f===hoje()?[0,1,2,4][n]:[0,1,3,7][n];
 return Math.min(120,Math.max(iv+n,Math.round(iv*(n===1?1.2:n===2?ef:ef*1.3))))}
const rotIv=d=>d<1?'agora':d===1?'1 dia':d<30?d+' dias':d<45?'1 mês':Math.round(d/30)+' meses';
const diaMais=n=>{const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()+n);return dstr(x)};
function agenda(k,n){const v=S.rv[k],d=dias(v,n),ef=Math.max(1.3,Math.min(3,((v&&v.ef)||2.5)+[-.2,-.15,0,.15][n]));S.rv[k]={iv:d,ef:Math.round(ef*100)/100,d:diaMais(d),t:Date.now(),n:((v&&v.n)||0)+1,...(n?(v&&v.f?{f:v.f}:{}):{f:hoje()})};save()}
const quandoVolta=x=>{if(x.dom)return'';if(x.hoje)return'hoje';if(!x.rv)return'';const d=Math.round((new Date(x.rv.d+'T12:00')-new Date(hoje()+'T12:00'))/864e5);return d===1?'amanhã':'em '+rotIv(d)};

/* ---------- tela inicial ---------- */
const op=(v,t,s)=>`<option value="${esc(v)}"${v===s?' selected':''}>${esc(t)}</option>`;
function inicio(){const T=itens();if(F.pv&&!noFiltro(T,true).length&&!F.pv.startsWith('s'))F.pv='';const P=noFiltro(T,true);if(F.m&&!P.some(x=>x.m===F.m))F.m='';
 const L=noFiltro(T),nh=L.filter(GR.hoje).length,ne=L.filter(GR.err).length,nk=L.filter(GR.ok).length,nm=L.filter(GR.dom).length;
 let sel=op('',`Todas as provas (${T.length})`,F.pv);for(const b in BANCOS){const B=BANCOS[b],X=T.filter(x=>x.b===b);if(!X.length&&b!=='s'&&F.pv!==b)continue;const c={};X.forEach(x=>x.pvs.forEach(p=>c[p]=(c[p]||0)+1));
  const ps=Object.keys(c).sort((a,b2)=>b==='s'?(b2==='Fiscal de Tributos Municipais')-(a==='Fiscal de Tributos Municipais')||a.localeCompare(b2,'pt'):b2.localeCompare(a,'pt',{numeric:true}));
  sel+=`<optgroup label="${B.n}">${op(b,`${B.n}: tudo (${X.length})`,F.pv)}${ps.map(p=>op(b+'|'+p,`${b==='c'?'CACD ':''}${p} (${c[p]})`,F.pv)).join('')}</optgroup>`}
 const ms=[...new Set(P.map(x=>x.m))].sort((a,b)=>a.localeCompare(b,'pt')),V=L.filter(GR[F.g]),POR=15,pgs=Math.max(1,Math.ceil(V.length/POR));F.pg=Math.min(F.pg,pgs-1);
 app.innerHTML=`<h1>Revisão dos erros</h1>
 <div class="bar erz-f"><select aria-label="Prova" onchange="__rvF('pv',this.value)">${sel}</select><select aria-label="Matéria" onchange="__rvF('m',this.value)">${op('','Todas as matérias',F.m)}${ms.map(m=>op(m,`${m} (${P.filter(x=>x.m===m).length})`,F.m)).join('')}</select></div>
 <div class="er-abas" role="group" aria-label="Situação">${[['hoje','Para hoje',nh,'ch'],['err','Erradas',ne,'conv'],['ok','Já acertei',nk,'rec'],['dom','Dominadas',nm,'dom']].map(([k,t,n,c])=>`<button type="button" class="er-${c}${F.g===k?' on':''}" aria-pressed="${F.g===k}" onclick="__rvF('g','${k}')"><b>${n}</b><span>${t}</span></button>`).join('')}</div>
 <div class="bar erz-go"><button type="button" class="b p" ${nh?'':'disabled'} onclick="__rvVai('rev')">🧠 Revisar${nh?` ${nh}`:''}</button><button type="button" class="b" ${ne?'':'disabled'} onclick="__rvVai('zera')">🔁 Refazer até zerar${ne?` (${ne})`:''}</button><button type="button" class="b" onclick="go('salvas')">${__ico('estrela')} Salvas</button></div>
 ${V.length?`<div class="card erz-lista">${V.slice(F.pg*POR,F.pg*POR+POR).map(x=>{const B=BANCOS[x.b];return`<button type="button" class="erz-l" onclick="__rvUma('${esc(x.k)}')"><span class="erz-l-t">${esc(B.res(x.q).replace(/\s+/g,' ').trim().slice(0,170)||B.meta(x.q))}</span><small><b>${esc(x.m)}</b> · ${esc(B.meta(x.q))}</small><em>${quandoVolta(x)}${bolas(x.k)}</em></button>`}).join('')}</div>${pgs>1?`<div class="pager"><button class="b" ${F.pg?'':'disabled'} onclick="__rvPg(-1)">‹ Anterior</button><span>${F.pg+1} / ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="__rvPg(1)">Próxima ›</button></div>`:''}`
  :`<div class="empty">${{hoje:'Nada para revisar hoje.',err:'Nenhuma errada.',ok:'Nada aqui ainda.',dom:'Nenhuma dominada ainda.'}[F.g]}</div>${L.length?'':`<div class="bar" style="justify-content:center"><button type="button" class="b" onclick="__rvResponder()">Responder questões</button></div>`}`}`}

/* ---------- rodada ---------- */
function rodada(){const x=R.f[0];if(!x)return fim();const B=BANCOS[x.b],v=B.ver(x.q),g=B.g(x.q),f=R.r!=null,ok=f&&R.r===g,rv=S.rv[x.k];
 const alts=v.al.map((a,i)=>`<button type="button" class="eq-alt ${f?(i===g?'ok':i===R.r?'bad':''):''}" ${f?'disabled':''} onclick="__rvResp(${i})"><span class="l">${v.ce?CEL[i]:LET[i]}</span><span class="tx">${a}</span></button>`).join('');
 app.innerHTML=`<div class="erz"><div class="dz-topo erz-topo"><button type="button" class="b" onclick="__rvSai()">‹ Sair</button><div class="meter"><i style="width:${Math.round(R.ok/(R.ok+R.f.length)*100)}%"></i></div><span class="dz-n">${R.f.length===1?'falta 1':'faltam '+R.f.length}</span></div>
 <div class="q eq txt ${v.cls||''}" data-mat="${esc(x.q.hu&&x.q.hu[0]?x.q.hu[0][0]:x.m)}"><div class="eq-hd"><span class="tag">${esc(x.m)}</span><span>${esc(B.meta(x.q))}</span></div>
 ${v.ap?`<details class="erz-ap"${R.ap===false?'':' open'} ontoggle="__rvAp(this.open)"><summary>Texto da questão</summary><div class="eq-txt">${v.ap}</div></details>`:''}
 <div class="eq-txt erz-en">${v.t}</div><div class="eq-alts${v.ce?' erz-ce':''}">${alts}</div>
 ${f?`<div class="eq-fb ${ok?'ok':'bad'}" aria-live="polite"><div class="res">${ok?'Você acertou! ✅':`Você marcou ${v.ce?CE[R.r]:LET[R.r]}. A correta é ${v.ce?CE[g]:LET[g]}. ❌`}${bolas(x.k)}</div>${v.ex?`<div class="ex">${v.ex}</div>`:''}</div>`:''}</div>
 ${f?`<div class="erz-pe">${R.modo==='zera'?`<button type="button" class="b p erz-prox" onclick="__rvNota(${ok?1:0})">Próxima ›</button>`
  :`<span>Nível de certeza</span><div class="erz-ns">${NOTAS.map(([t,c],n)=>!ok&&n?'':`<button type="button" class="b ${c}" onclick="__rvNota(${n})"><b>${t}</b><small>${rotIv(dias(rv,n))}</small></button>`).join('')}</div>`}</div>`:''}</div>`}
function fim(){const am=itens().filter(x=>!x.hoje&&x.rv).map(x=>x.rv.d).sort()[0];
 app.innerHTML=`<div class="erz"><div class="card erz-fim"><div class="erz-zero">0</div><b>${R.modo==='zera'?'Zerou! Nenhuma errada nesta rodada.':'Revisão de hoje concluída.'}</b><p class="sub">${R.tot} ${R.tot===1?'questão':'questões'} · ${R.pri} ${R.pri===1?'certa':'certas'} de primeira${am?` · próxima revisão ${am===diaMais(1)?'amanhã':'em '+am.slice(8)+'/'+am.slice(5,7)}`:''}</p><div class="bar" style="justify-content:center;margin:0"><button type="button" class="b p" onclick="__rvSai()">Voltar</button></div></div></div>`}
function pagina(){
 if(window.__slmb&&!__slmb.dados()&&!abriu){abriu=true;__slmb.traz().then(()=>{if(page==='erros'&&!R)render();side()}).catch(()=>{})}
 const quer=R?R.f.slice(0,1).map(x=>x.b):Object.keys(BANCOS).filter(b=>BANCOS[b].precisa&&itens().some(x=>x.b===b));
 for(const b of quer){const k=BANCOS[b].precisa;if(k&&window.__tem&&!__tem(k)){app.innerHTML='<div class="espera" role="status"><i></i><i></i><i></i><p>Carregando…</p></div>';__traz(k).then(()=>{if(page==='erros')render()},()=>{if(page==='erros')app.innerHTML='<div class="card" role="alert"><b>Não consegui carregar as questões</b><p class="sub">Confira a internet.</p><button type="button" class="b p" onclick="render()">Tentar de novo</button></div>'});return}}
 return R?rodada():inicio()}

/* ---------- ações ---------- */
window.__rvF=(k,v)=>{F[k]=v;F.pg=0;if(k==='pv')F.m='';const y=scrollY;render();scrollTo(0,y)};
window.__rvPg=d=>{F.pg+=d;render();scrollTo(0,0)};
window.__rvAp=v=>{if(R)R.ap=v};
const mistura=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const comeca=(modo,L)=>{if(!L.length)return;for(const x of L)if(x.ruim&&S.rv[x.k])S.rv[x.k].iv=0; /* errou de novo em outro lugar: recomeça o intervalo */
 R={modo,f:L,tot:L.length,ok:0,pri:0,viu:new Set(),r:null,ap:true};render();scrollTo(0,0)};
window.__rvVai=modo=>comeca(modo,mistura(noFiltro(itens()).filter(modo==='zera'?GR.err:GR.hoje)));
window.__rvUma=k=>{const x=itens().find(x=>x.k===k);if(x)comeca('rev',[x])};
window.__rvSai=()=>{R=null;try{side()}catch(e){}render();scrollTo(0,0)};
window.__rvResp=i=>{if(!R||R.r!=null||!R.f[0])return;const x=R.f[0],B=BANCOS[x.b],ok=i===B.g(x.q);B.poe(x.q,i);__dom(x.k,ok);save();R.r=i;if(!R.viu.has(x.k)){R.viu.add(x.k);if(ok)R.pri++}if(!ok)agenda(x.k,0);try{side()}catch(e){}const y=scrollY;render();scrollTo(0,y);
 const p=document.querySelector('.erz-pe');if(p&&p.getBoundingClientRect().bottom>innerHeight)document.querySelector('.erz .eq-fb').scrollIntoView({block:'center'})};
/* acertou com certeza: sai da rodada e volta no dia marcado; "De novo" ou erro: volta daqui a pouco, até não sobrar nenhuma */
window.__rvNota=n=>{if(!R||R.r==null)return;const x=R.f.shift(),ok=R.r===BANCOS[x.b].g(x.q);R.r=null;if(!ok)n=0;
 if(n){agenda(x.k,n);R.ok++}else{if(ok)agenda(x.k,0);R.f.splice(R.modo==='zera'?R.f.length:Math.min(5,R.f.length),0,x)}render();scrollTo(0,0)};
window.__rvResponder=()=>{const[b,p]=F.pv.split('|');if(b==='s'||!b){go('slmb');if(p)slSet('c',p)}else go({c:'questoes',i:'inst',e:'enem',p:'hub',o:'ssol',r:'vespera'}[b])};
document.addEventListener('keydown',e=>{if(typeof page==='undefined'||page!=='erros'||!R||!R.f[0]||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;const k=e.key.toUpperCase(),B=BANCOS[R.f[0].b];
 if(R.r==null){const ce=['c','i','r'].includes(R.f[0].b),i=(ce?CEL:LET).indexOf(k);if(i>=0&&document.querySelectorAll('.erz .eq-alt')[i]){e.preventDefault();__rvResp(i)}}
 else if(R.modo==='rev'&&/^[1-4]$/.test(k)){const ok=R.r===B.g(R.f[0].q);if(ok||k==='1'){e.preventDefault();__rvNota(+k-1)}}
 else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();__rvNota(R.r===B.g(R.f[0].q)?(R.modo==='zera'?1:2):0)}});
const ir=window.__instRecarrega;window.__instRecarrega=function(){if(ir)ir.apply(this,arguments);setTimeout(()=>{if(typeof page!=='undefined'&&page==='erros'&&!R&&!window.__arranque)render()},0)};
const css=document.createElement('style');css.textContent=`.erz-f select{flex:1 1 230px;min-width:0;max-width:100%}
.erz-b{font-style:normal;letter-spacing:2px;color:var(--ok);font-size:13px}.erz-l em{display:flex;flex-direction:column;align-items:flex-end;gap:2px}.erz .res .erz-b{margin-left:10px}.er-abas:has(.er-dom){grid-template-columns:repeat(4,minmax(0,1fr))}.er-dom b{color:var(--acc)}.erz-go .b{flex:1 1 180px;min-height:48px}.erz-go{margin-bottom:18px}
.erz-lista{padding:4px 0}.erz-l{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 14px;width:100%;padding:13px 18px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}.erz-l:last-child{border-bottom:0}.erz-l:hover{background:var(--hov)}
.erz-l-t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:15px;line-height:1.45}.erz-l small{color:var(--mut);font-size:13px;grid-column:1}.erz-l small b{display:inline;font-size:inherit}.erz-l em{grid-column:2;grid-row:1/3;align-self:center;font-style:normal;font-weight:650;font-size:13.5px;color:var(--mut);white-space:nowrap}
.erz{max-width:820px}.erz-topo{margin-bottom:14px}.erz-tx{white-space:pre-wrap}.erz .eq-txt{white-space:normal}.erz-en{font-weight:600}.erz .eq-txt img,.erz .eq-alt img{max-width:100%;height:auto;border-radius:8px;background:#fff}
.erz-ap{margin:0 0 14px}.erz-ap summary{cursor:pointer;font-weight:600;color:var(--acc);min-height:44px;display:flex;align-items:center}.erz-ce{flex-direction:row}.erz-ce .eq-alt{align-items:center}.erz-ce .eq-alt .l{margin-top:0}
.erz-pe{position:sticky;bottom:calc(var(--erz-b,0px) + 10px);z-index:5;margin-top:14px;padding:12px;border:1px solid var(--line);border-radius:16px;background:var(--card);box-shadow:0 8px 24px rgba(0,0,0,.14)}.erz-pe>span{display:block;margin:0 0 8px;font-size:13.5px;font-weight:600;color:var(--mut)}
.erz-ns{display:flex;gap:8px}.erz-ns .b{flex:1 1 0;min-width:0;min-height:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:6px 4px;border-width:2px}.erz-ns b{font-size:15px}.erz-ns small{font-size:12.5px;color:var(--mut);font-weight:500}
.erz-ns .r0{border-color:var(--bad)}.erz-ns .r1{border-color:var(--warn)}.erz-ns .r2{border-color:var(--ok)}.erz-ns .r3{border-color:var(--acc)}.erz-prox{width:100%;min-height:48px}
.erz-fim{text-align:center;padding:34px 20px}.erz-zero{font:700 64px/1 var(--ui);color:var(--ok);margin-bottom:10px}
@media(max-width:760px){.erz-pe{--erz-b:84px}#app .bar.erz-f{display:flex;flex-direction:column;align-items:stretch}#app .bar.erz-f select{flex:none;width:100%}}`;document.head.appendChild(css);
window.EXTRA=Object.assign(window.EXTRA||{},{erros:pagina});
if(typeof DESC!=='undefined')DESC.erros='O que você errou em todas as provas, para revisar ou refazer até zerar.';
})();
