/* Painel: a próxima aula da prova que vem aí, as horas de hoje e da semana, o andamento por matéria e o treino do CACD */
(function(){
/* prova em contagem: quando a data passa, o Painel volta sozinho a mostrar só o CACD */
const PROVA={re:/\bSLMB\s*·\s*/,nome:'São Luís de Montes Belos',data:'2027-01-24'};
const E=s=>esc(String(s==null?'':s)),pl=(n,s,p)=>n+' '+(n===1?s:p);
const dia0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const faltam=()=>Math.round((new Date(PROVA.data+'T00:00:00')-dia0())/864e5);
const relog=t=>{t=Math.floor(t);const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=String(t%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+s:m+':'+s};
const vista=a=>window.__aulaVista&&__aulaVista(a.u),fora=a=>window.__aulaOculta&&__aulaOculta(__aulaK(a.u));
const reg=a=>window.__vtRec?__vtRec(__aulaK(a.u)):null;
const curto=n=>String(n).replace(/^\s*Gran\s*[—–-]\s*/i,'').replace(PROVA.re,'').replace(/^\s*20\d\d-20\d\d\s*·\s*/,'').replace(/^INICIANTES\s*-\s*/i,'');
function dados(){const AI=window.__privOk&&window.__aulaK?(window.AULAS_INST||[]):[],n=faltam(),hoje=dstr(new Date()),R={mats:[],tot:0,vistas:0,hoje:0,prox:null,outra:null,dias:n};
 let and=null,pri=null;
 AI.forEach((c,ci)=>{const da=n>=0&&PROVA.re.test(c.nome),m={ci,n:curto(c.nome),t:0,v:0};
  c.aulas.forEach((a,ai)=>{if(!a.u||fora(a))return;const v=vista(a),r=reg(a),x={c,a,ci,ai,r};
   if(da){m.t++;if(v){m.v++;if(r&&r.ts&&dstr(r.ts)===hoje)R.hoje++}else{if(!pri)pri=x;if(r&&r.t>=60&&(!and||r.ts>and.r.ts))and=x}}
   else if(!v&&r&&r.t>=60&&(!R.outra||r.ts>R.outra.r.ts))R.outra=x});
  if(da&&m.t){R.mats.push(m);R.tot+=m.t;R.vistas+=m.v}});
 R.prox=and||pri;if(!R.prox){R.prox=R.outra;R.outra=null}
 return R}
const botao=(x,cls)=>{const g=!/youtu\.?be/.test(x.a.u),c=x.r&&x.r.t>=60;return`<button type="button" class="b ${cls}" onclick="__salaIr(${x.ci},${x.ai})">${__ico('tocar')} ${c?'Continuar em '+relog(x.r.t):'Assistir aula '+E(x.a.n)}${g?' (Gran)':''}</button>`};
function pagina(){
 const f=S.fontes||{},on=Object.keys(f).filter(k=>f[k]);
 if(on.length&&!(on.length===1&&on[0]==='cacd')&&on.length<Object.keys(f).length)return inicio(); /* outra prova escolhida no menu: painel dela */
 const D=dados(),x=D.prox,[foco,porq]=focoDoDia(),st=stats(Q),resp=Object.keys(S.resp).length,er=window.__errosN?__errosN():0,fc=fcDue().length,ag=S.agenda[new Date().getDay()]||[];
 const temP=D.mats.length>0,rest=D.tot-D.vistas,ritmo=temP&&rest?Math.ceil(rest/Math.max(1,D.dias)):0;
 const data=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}),dp=PROVA.data.slice(8)+'/'+PROVA.data.slice(5,7);
 app.innerHTML=`<section class="hm-topo"><div class="hm-agora"><p class="hm-oi">${window.__ola?__ola():'Olá!'} Hoje é ${data}${window.__festa&&__festa()?`, <b>${E(__festa().n)}</b>`:''}.</p>
  ${x?`<h1>${E(x.a.t)}</h1><p class="hm-de">${E(curto(x.c.nome))}, aula ${E(x.a.n)}</p>${x.r&&x.r.t>=60&&x.r.d?`<div class="meter"><i style="width:${Math.min(100,Math.round(x.r.t/x.r.d*100))}%"></i></div>`:''}
  <div class="hm-bt">${botao(x,'g')}<button type="button" class="b hm-lista" onclick="go('aulas');__aulasAbre(${x.ci})">Ver a lista</button></div>`
  :`<h1>Praticar ${E(foco)}</h1><p class="hm-de">${E(porq)}</p><div class="hm-bt"><button type="button" class="b g" onclick="go('questoes',{mat:'${foco}',st:'nao'})">Começar</button></div>`}</div>
  ${temP?`<div class="hm-conta"><b>${D.dias||'Hoje'}</b><span>${D.dias?(D.dias===1?'dia':'dias')+' para a prova':'é a prova'} de ${E(PROVA.nome)}${D.dias?', prevista para '+dp:''}</span></div>`:''}</section>
 <div class="hm-duas${temP?'':' hm-uma'}"><div class="hm-col"><i id="hmHoras" hidden></i></div>
  ${temP?`<section class="card hm-curso"><h2>São Luís: ${D.vistas} de ${D.tot} aulas</h2>
   ${ritmo?`<p class="sub">Hoje você viu <b>${D.hoje}</b>. Para terminar até a véspera, são <b>${ritmo} por dia</b>.</p>`:'<p class="sub">Você terminou todas as aulas do curso.</p>'}
   <div class="hm-mats">${D.mats.map(m=>`<button type="button" onclick="go('aulas');__aulasAbre(${m.ci})"><span>${E(m.n)}</span><em>${m.v} de ${m.t}</em><span class="meter"><i style="width:${(m.v/m.t*100).toFixed(1)}%"></i></span></button>`).join('')}</div></section>`:''}</div>
 ${ag.length?`<div class="card ag-hoje"><b>Agenda de hoje</b>${ag.map(b=>`<div class="blk ${b.ok?'done':''}"><span>${E(b.h)} · ${E(b.m)} · ${b.n} itens</span></div>`).join('')}</div>`:''}
 <section class="card hm-cacd"><div><h2>Treino do CACD: ${E(foco)}</h2><p class="sub">${E(porq)}</p></div>
  <div class="hm-bt"><button type="button" class="b p" onclick="go('questoes',{mat:'${foco}',st:'nao'})">Praticar</button><button type="button" class="b" onclick="go('simulado')">Fazer simulado</button>${er?`<button type="button" class="b" onclick="go('erros')">Rever ${pl(er,'erro','erros')}</button>`:''}${fc?`<button type="button" class="b" onclick="go('flash')">Revisar ${pl(fc,'flashcard','flashcards')}</button>`:''}</div>
  ${D.outra?`<div class="hm-outra"><span>Aula parada: <b>${E(D.outra.a.t)}</b></span>${botao(D.outra,'')}</div>`:''}</section>
 <details class="mais" open><summary>${__ico('grafico')} Meus números e gráfico</summary><div class="grid">
  <div class="card kpi"><small>Itens respondidos</small><b>${resp}</b><small>de ${Q.length} · ${pct(resp/Q.length)} do acervo</small></div>
  <div class="card kpi"><small>Taxa de acerto</small><b>${st.tot?pct(st.taxa):'–'}</b><small>${st.c} certos · ${st.e} errados</small></div>
  <div class="card kpi"><small>Nota líquida (+1 / −0,25)</small><b>${fmt(st.nota)}</b><small>regra rigorosa (+1/−1): ${fmt(st.c-st.e)}</small></div>
  <div class="card kpi"><small>Dias seguidos</small><b>${seguidos()}</b><small>${pl(S.dias.length,'dia','dias')} de estudo no total</small></div></div>
  <div class="card" style="margin-top:14px"><b>Últimos 30 dias</b>${chartDias()}</div></details>`}
/* a semana entra dentro do cartão de horas, que é do horas.js */
function semana(){const c=document.getElementById('painelHoras');if(!c||!document.getElementById('hmHoras')||!window.__hrDias||c.querySelector('.hm-sem'))return;
 const ds=[];for(let i=6;i>=0;i--){const d=dia0();d.setDate(d.getDate()-i);ds.push(d)}
 const {meta,tot}=__hrDias(ds.map(d=>dstr(d))),mx=Math.max(meta,...tot),hm=s=>{const m=Math.round(s/60);return m<60?m+'min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'')};
 const el=document.createElement('div');el.className='hm-sem';el.setAttribute('role','img');el.setAttribute('aria-label','Horas nos últimos 7 dias: '+ds.map((d,i)=>d.toLocaleDateString('pt-BR',{weekday:'long'})+' '+hm(tot[i])).join(', '));
 el.innerHTML=ds.map((d,i)=>`<div class="${tot[i]>=meta?'ok':''}${i===6?' hoje':''}" title="${hm(tot[i])}"><em>${tot[i]>=60?hm(tot[i]):''}</em><i style="height:${Math.max(3,Math.round(tot[i]/mx*56))}px"></i><span>${i===6?'hoje':d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','')}</span></div>`).join('');
 const p=c.querySelector('.hr-p-cr,.hr-p-go');p?c.insertBefore(el,p):c.appendChild(el)}
window.EXTRA=window.EXTRA||{};EXTRA.inicio=pagina;
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);try{if(page==='inicio')semana()}catch(e){console.error(e)}return o};
const st=document.createElement('style');st.textContent=`
.hm-topo{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px 40px;align-items:center;padding:28px 30px 58px;border-radius:var(--r);background:var(--side);color:#fff}
:root[data-tema=escuro] .hm-topo{background:#0f2a33}
@media(prefers-color-scheme:dark){:root:not([data-tema=claro]) .hm-topo{background:#0f2a33}}
.hm-topo::after{content:"";position:absolute;left:0;right:0;bottom:0;height:30px;pointer-events:none;background:radial-gradient(circle at 50% 100%,transparent 12px,var(--arco) 12.8px,var(--arco) 14.4px,transparent 15.2px) 0 0/30px 15px repeat-x,linear-gradient(90deg,var(--arco) 1.6px,transparent 1.6px) 0 15px/30px 15px repeat-x}
.hm-topo p{margin:0;color:#cfe0e4}.hm-oi{font-size:14.5px}
.hm-topo h1{margin:14px 0 4px;color:#fff;font-size:30px;line-height:1.15;text-wrap:balance;overflow-wrap:anywhere}
.hm-de{font-size:15.5px}.hm-topo .meter{max-width:420px;margin-top:14px;background:rgba(255,255,255,.22)}.hm-topo .meter i{background:var(--ipe)}
.hm-bt{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.hm-bt .b{margin:0}
.hm-topo .hm-lista{background:transparent;color:#fff;border-color:rgba(255,255,255,.45)}.hm-topo .hm-lista:hover{background:rgba(255,255,255,.1)}
.hm-conta{display:flex;flex-direction:column;align-items:flex-end;text-align:right;max-width:190px}
.hm-conta b{font-size:84px;line-height:.9;font-weight:750;font-stretch:115%;letter-spacing:-.04em;color:var(--ipe)}
.hm-conta span{margin-top:10px;font-size:14px;line-height:1.35;color:#e4eef0}
.hm-duas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:14px}.hm-uma{grid-template-columns:1fr}
.hm-col{display:flex;min-width:0}.hm-col .hr-painel{margin:0;flex:1;min-width:0;display:flex;flex-direction:column}.hm-col .hr-p-go,.hm-col .hr-p-cr{margin-top:auto}
.hm-sem{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;margin:16px 0}
.hm-sem div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;color:var(--mut)}
.hm-sem em{font-style:normal;font-size:11.5px;min-height:16px;white-space:nowrap}.hm-sem i{width:100%;max-width:30px;border-radius:4px 4px 0 0;background:var(--acc);opacity:.45}
.hm-sem .ok i{opacity:1}.hm-sem .hoje span{font-weight:700;color:var(--ink)}
.hm-curso h2,.hm-cacd h2{margin:0;font-size:18px;line-height:1.3}.hm-curso .sub,.hm-cacd .sub{margin:4px 0 0;font-size:14px}.hm-curso .sub b{color:var(--ink)}
.hm-mats{margin:10px -10px -8px}
.hm-mats button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px 12px;width:100%;min-height:48px;padding:8px 10px;border:0;border-radius:10px;background:none;color:inherit;font:inherit;font-size:14.5px;text-align:left;cursor:pointer}
.hm-mats button:hover{background:var(--hov)}.hm-mats button:focus-visible{outline:3px solid var(--acc);outline-offset:-3px}
.hm-mats em{font-style:normal;font-size:13px;color:var(--mut)}.hm-mats .meter{grid-column:1/-1;display:block;height:6px}
.hm-cacd{margin-top:14px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px 24px;align-items:center}.hm-cacd .hm-bt{margin:0}
.hm-outra{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding-top:12px;border-top:1px solid var(--line);font-size:14px;color:var(--mut)}.hm-outra span{flex:1 1 220px;min-width:0}.hm-outra b{color:var(--ink);font-weight:600}
#app>details.mais{margin-top:14px}
@media(max-width:1000px){.hm-cacd{grid-template-columns:1fr}}
@media(max-width:760px){.hm-topo{grid-template-columns:minmax(0,1fr);padding:20px 18px 48px;gap:18px}.hm-topo h1{font-size:25px}
 .hm-conta{order:-1;flex-direction:row;align-items:center;gap:14px;max-width:none;text-align:left}.hm-conta b{font-size:52px}.hm-conta span{margin:0;max-width:210px}
 .hm-duas{grid-template-columns:1fr}.hm-bt .b{flex:1 1 40%}}`;document.head.appendChild(st);
})();
