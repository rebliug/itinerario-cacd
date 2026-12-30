/* Escolher prova: CACD, Enem, Encceja, CPA Bahia */
(function(){
const EQ=(window.ENEM&&window.ENEM.q)||[];
const cont=(prova)=>{const m={};EQ.filter(q=>(q.prova||'Enem')===prova).forEach(q=>{m[q.ano]=(m[q.ano]||0)+1});return Object.entries(m).sort((a,b)=>b[0]-a[0])};
const CPA=[['linguagens','Linguagens'],['matematica','Matemática'],['natureza','Ciências da Natureza'],['humanas','Ciências Humanas']];
const CPAF=[['linguagens','Linguagens'],['matematica','Matemática'],['natureza','Ciências da Natureza'],['humanas','Ciências Humanas']];
window.hubVai=function(pv){window.enemEscolher(pv);go('enem')};
window.hubCacd=function(p){go(p)};
const chip=(t,on)=>`<button class="eq-tog" onclick="${on}">${t}</button>`;
const sec=(ic,tit,sub,corpo)=>`<div class="card" style="margin-bottom:16px"><h2 style="margin:0 0 4px">${ic} ${tit}</h2><p class="sub" style="margin:0 0 12px">${sub}</p><div style="display:flex;flex-wrap:wrap;gap:8px">${corpo}</div></div>`;
const hub=function(){const ok=window.fonteOk;
 const en=cont('Enem'),ec=cont('Encceja');
 const nEn=en.reduce((a,[,n])=>a+n,0),nEc=ec.reduce((a,[,n])=>a+n,0);
 app.innerHTML=`<h1>Simulados do CPA Bahia</h1>`
+(false?sec('🎯','CACD',`${Q.length} questões do Cebraspe`,chip('Banco de questões',"go('questoes')")+chip('Simulados',"go('simulado')")+chip('Caderno de erros',"go('erros')")+chip('Redação e discursivas',"go('discursivas')")):'')
+(false?sec('📝','Enem',`${nEn} questões · escolha o ano`,chip('Todos os anos',"hubVai('')")+en.map(([a,n])=>chip(`${a} <small>(${n})</small>`,`hubVai('Enem|${a}')`)).join('')+chip('Teste de nota',"go('teste')")):'')
+(false?sec('📘','Encceja',`${nEc} questões do ensino médio · escolha o ano`,ec.map(([a,n])=>chip(`${a} <small>(${n})</small>`,`hubVai('Encceja|${a}')`)).join('')):'')
 +(ok('cpa')?sec('🏫','CPA Bahia · Ensino Médio','Simulados do AVA da Bahia (abrem em outra aba, sem gabarito)',CPA.map(([k,t])=>`<a class="eq-tog" style="text-decoration:none" target="_blank" href="CPA Bahia/Simulados/Ensino Medio/CPA_Simulado_${k}_EM.html">${t}</a>`).join('')):'')
 +(ok('cpa')?sec('🏫','CPA Bahia · Ensino Fundamental','Simulados do AVA da Bahia (abrem em outra aba, sem gabarito)',CPAF.map(([k,t])=>`<a class="eq-tog" style="text-decoration:none" target="_blank" href="CPA Bahia/Simulados/Ensino Fundamental/CPA_Simulado_ef_${k}.html">${t}</a>`).join('')):'');
};
window.EXTRA=Object.assign(window.EXTRA||{},{hub});

if(typeof DESC!=='undefined')DESC.hub='Questões dos simulados do AVA da Bahia.';
/* ---------- seletor de provas (canto superior direito) ---------- */
const FT=[['cacd','CACD'],['enem','Enem'],['encceja','Encceja'],['cpa','CPA Bahia']];
S.fontes=S.fontes||{};
window.fonteOk=k=>S.fontes[k]!==false;
const f0=window.filtra;if(typeof f0==='function')window.filtra=function(){return fonteOk('cacd')?f0():[]};
if(!document.getElementById('fontecss')){const st=document.createElement('style');st.id='fontecss';st.textContent=`
#fonteBtn{position:fixed;top:12px;right:18px;z-index:60;font:inherit;font-size:14px;font-weight:600;border:1px solid var(--acc);background:var(--acc);color:#fff;border-radius:22px;padding:8px 16px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18)}
#fonteBox{position:fixed;top:54px;right:18px;z-index:60;width:250px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:12px 14px;box-shadow:0 8px 24px rgba(0,0,0,.2);display:none}
#fonteBox.on{display:block}
#fonteBox label{display:flex;align-items:center;gap:10px;padding:7px 2px;cursor:pointer;font-size:15px}
#fonteBox .row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
#fonteBox .row button{font:inherit;font-size:12.5px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:16px;padding:4px 10px;cursor:pointer}
#fonteBox .row button:hover{border-color:var(--acc);color:var(--acc)}`;document.head.appendChild(st)}
const btn=document.createElement('button');btn.id='fonteBtn';const box=document.createElement('div');box.id='fonteBox';
document.body.appendChild(btn);document.body.appendChild(box);
function fdraw(){const on=FT.filter(([k])=>fonteOk(k));btn.innerHTML=__ico('chapeu')+' Provas: '+(on.length===FT.length?'todas':on.length?on.map(x=>x[1]).join(' + '):'nenhuma')+' ▾';
 box.innerHTML=`<b style="font-size:13px;color:var(--mut)">Quais provas mostrar</b>`+FT.map(([k,t])=>`<label><input type="checkbox" ${fonteOk(k)?'checked':''} onchange="fonteSet('${k}',this.checked)"> ${t}</label>`).join('')+`<div class="row"><button onclick="fonteTodas()">Todas</button>`+FT.map(([k,t])=>`<button onclick="fonteSo('${k}')">Só ${t}</button>`).join('')+`</div>`}

/* ---------- tema por prova ---------- */
const TH={
 enem:{n:'Enem',side:'#10234a',side2:'#1a3466',acc:'#1d4fb8',acc2:'#e3ebfa',gold:'#f2b33d',h1:'#0f2b63',h2:'#2557c4',dacc:'#7aa6ff',dacc2:'#17223a',selo:'ENEM',fs:20},
 encceja:{n:'Encceja',side:'#2b1645',side2:'#3c2060',acc:'#6b3fb0',acc2:'#efe8fa',gold:'#e8b4ff',h1:'#36195c',h2:'#7a45c4',dacc:'#b894ff',dacc2:'#251b38',selo:'ENCCEJA',fs:15},
 multi:{n:'Misto',side:'#1d2a33',side2:'#2a3b47',acc:'#2f7d8c',acc2:'#e2f1f3',gold:'#e0b04a',h1:'#1b2d38',h2:'#2f6f7d',dacc:'#7fd0de',dacc2:'#17292d',selo:'MIX',fs:16},
 cpa:{n:'CPA Bahia',side:'#5a1414',side2:'#7a1d1d',acc:'#b8322a',acc2:'#fbe8e6',gold:'#4f8fe0',h1:'#6e1515',h2:'#1f4f9a',dacc:'#ff8a7d',dacc2:'#3a1b19',selo:'CPA·BA',fs:17}};
{const st=document.createElement('style');st.id='temacss';st.textContent=Object.entries(TH).map(([k,t])=>`
html.th-${k}{--side:${t.side};--side2:${t.side2};--acc:${t.acc};--acc2:${t.acc2};--gold:${t.gold}}
@media (prefers-color-scheme:dark){html:not([data-tema=claro]).th-${k}{--acc:${t.dacc};--acc2:${t.dacc2}}}
html[data-tema=escuro].th-${k}{--acc:${t.dacc};--acc2:${t.dacc2}}
html.th-${k} .hero{background:repeating-radial-gradient(circle at 104% -12%,rgba(255,255,255,.08) 0 1px,transparent 1.6px 11px),linear-gradient(125deg,${t.h1} 0%,${t.h2} 100%)!important}
html.th-${k} #side .grp{color:${t.gold}}
html.th-${k} .hero::after{content:"${t.selo}";font-size:${t.fs}px;color:${t.gold};border-color:${t.gold};box-shadow:inset 0 0 0 7px transparent,inset 0 0 0 8.5px ${t.gold}88}`).join('')+`
html[class*="th-"] body,html[class*="th-"] #side,html[class*="th-"] .hero,html[class*="th-"] #fonteBtn{transition:background .35s,color .35s}
#temaTag{display:inline-block;margin-left:6px;font-size:12px;font-weight:700;padding:2px 9px;border-radius:12px;background:var(--gold);color:#111;vertical-align:middle}`;document.head.appendChild(st)}

/* ---------- menu conforme a prova ---------- */
const M0=JSON.parse(JSON.stringify(MENU));
const DONO={questoes:'cacd',salvas:'cacd',flash:'cacd',discursivas:'cacd',simulado:'cacd',erros:'cacd',trilha:'cacd',desempenho:'cacd',mapa:'cacd',aulas:'cacd',provas:'cacd',enem:'inep',teste:'inep'};
function menuFiltra(){const vale=k=>{const d=DONO[k];if(!d)return true;if(d==='inep')return fonteOk('enem')||fonteOk('encceja');return fonteOk(d)};
 const novo=M0.map(([g,it])=>[g,it.filter(([k])=>vale(k))]);
 const inep=[fonteOk('enem')&&'Enem',fonteOk('encceja')&&'Encceja'].filter(Boolean).join(' e ');
 novo.forEach(g=>{if(g[0]==='Provas do Inep'){g[1].forEach(x=>{if(x[0]==='enem')x[2]=inep||'Enem e Encceja'})}});
 if(typeof DESC!=='undefined')DESC.enem=inep&&inep.indexOf(' e ')<0?`Questões oficiais do ${inep}, com gabarito.`:'Questões oficiais do Enem e do Encceja, com gabarito.';
 if(typeof DESC!=='undefined'){const nm=[fonteOk('cacd')&&'CACD',fonteOk('enem')&&'Enem',fonteOk('encceja')&&'Encceja'].filter(Boolean);DESC.teste=nm.length?`Faça uma prova do ${nm.join(', ').replace(/, ([^,]+)$/,' ou $1')} e veja sua nota.`:DESC.teste}
 {const gg=[];if(fonteOk('cpa'))gg.push(['hub',__ico('prova'),'Questões do CPA']);if(fonteOk('cpa')||fonteOk('encceja'))gg.push(['ssol',__ico('maos'),'Simulado Solidário']);if(fonteOk('cpa'))gg.push(['vcpa',__ico('aula'),'Videoaulas do CPA']);if(gg.length)novo.splice(novo.length-1,0,[fonteOk('cpa')?'CPA Bahia':'Simulado Solidário',gg])}
 MENU.length=0;novo.filter(g=>g[1].length).forEach(g=>MENU.push(g));if(window.__tiraPC)__tiraPC();
 if(typeof page!=='undefined'&&page!=='inicio'&&page!=='boletim'&&!MENU.some(g=>g[1].some(x=>x[0]===page)))page='inicio'}

/* ---------- números e foco por prova ---------- */
function painelProva(on){if(on.includes('cacd'))return;const EQ2=(window.ENEM&&window.ENEM.q)||[];
 const grid=[...app.children].find(e=>e.classList&&e.classList.contains('grid'));const card=(t,v,sub,cor)=>`<div class="card kpi" style="border-top:4px solid ${cor}"><small>${t}</small><b>${v}</b><small>${sub}</small></div>`;
 const est=p=>{const L=EQ2.filter(q=>(q.prova||'Enem')===p);let c=0,e=0;L.forEach(q=>{const r=S.er[q.id];if(r&&r.ok===true)c++;else if(r&&r.ok===false)e++});return{n:L.length,c,e,L}};
 const cards=[],fracas=[];
 for(const p of ['enem','encceja']){if(!on.includes(p))continue;const P=p==='enem'?'Enem':'Encceja',x=est(P),f=x.c+x.e,cor=TH[p].acc;
  cards.push(card(`${P} · respondidas`,f,`de ${x.n} · ${Math.round(f/x.n*100)}% feito`,cor),card(`${P} · acerto`,f?Math.round(x.c/f*100)+'%':'–',`${x.c} certas · ${x.e} erradas`,cor));
  const ar={};x.L.forEach(q=>{const r=S.er[q.id];ar[q.area]=ar[q.area]||{c:0,t:0};if(r&&r.ok!=null){ar[q.area].t++;if(r.ok)ar[q.area].c++}});
  const w=Object.entries(ar).sort((a,b)=>(a[1].t?a[1].c/a[1].t:-1)-(b[1].t?b[1].c/b[1].t:-1))[0];if(w)fracas.push(`<span class="tag">${P} · ${w[0]}</span> ${w[1].t?`${Math.round(w[1].c/w[1].t*100)}% de acerto`:'ainda sem questões feitas'}`)}
 if(on.includes('cpa')){cards.push(card('CPA Bahia · simulados','8','4 do médio · 4 do fundamental',TH.cpa.acc),card('CPA Bahia · para passar','5,0','em cada área e na redação',TH.cpa.acc));fracas.push(`<span class="tag">CPA Bahia</span> faça 1 simulado do médio e anote a nota`)}
 cards.push(card('Dias seguidos','🔥 '+seguidos(),S.dias.length+(S.dias.length===1?' dia':' dias')+' de estudo no total','var(--gold)'));
 if(grid)grid.innerHTML=cards.join('');
 const hp=document.getElementById('heroPor');if(hp){hp.innerHTML=fracas.join('<br>');return}
 const foco=[...app.querySelectorAll('.card')].find(c=>/Foco de hoje/.test(c.textContent));if(foco){const pf=foco.querySelector('p');if(pf)pf.innerHTML=fracas.join('<br>')}}
function tema(){const on=FT.filter(([k])=>fonteOk(k)).map(x=>x[0]);const k=on.length===1&&TH[on[0]]?on[0]:(on.length>1&&on.length<FT.length?'multi':'');const SH={cacd:'CACD',enem:'ENEM',encceja:'ENC',cpa:'CPA'},NM={cacd:'CACD',enem:'Enem',encceja:'Encceja',cpa:'CPA Bahia'};
 if(k==='multi'){const sel=on.map(x=>SH[x]).join('·');let st=document.getElementById('temamulti');if(!st){st=document.createElement('style');st.id='temamulti';document.head.appendChild(st)}st.textContent=`html.th-multi .hero::after{content:"${sel}";font-size:${sel.length>8?12:14}px}`}
 const nomeK=k==='multi'?on.map(x=>NM[x]).join(' + '):(k?TH[k].n:'');
 const R=document.documentElement;Object.keys(TH).forEach(x=>R.classList.remove('th-'+x));if(k)R.classList.add('th-'+k);
 const lg=document.querySelector('#side .logo i');if(lg)lg.textContent=k?nomeK:'CACD';
 const h=document.querySelector('.hero h1,.hero h2');if(h){const old=h.querySelector('#temaTag');if(old)old.remove();if(k)h.insertAdjacentHTML('beforeend',`<span id="temaTag">Modo ${nomeK}</span>`)}
 if(k&&page==='inicio'){const hero=document.querySelector('.hero');if(hero){const EQ2=(window.ENEM&&window.ENEM.q)||[];
  const anos=p=>[...new Set(EQ2.filter(q=>(q.prova||'Enem')===p).map(q=>q.ano))].sort((a,b)=>b-a);
  const dt=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
  const b=(t,on,g)=>`<button class="b${g?' g':''}" onclick="${on}">${t}</button>`;
  let txt='',bt='';
  if(k==='enem'){const a=anos('Enem'),n=EQ2.filter(q=>(q.prova||'Enem')==='Enem').length;txt=`${dt} · ${n} questões oficiais do Enem (${a.join(', ')}) com gabarito.`;bt=b('📝 Banco do Enem',"hubVai('')",1)+a.map(y=>b('Enem '+y,`hubVai('Enem|${y}')`)).join('')+b('🎯 Teste de nota',"go('teste')")}
  if(k==='encceja'){const a=anos('Encceja'),n=EQ2.filter(q=>q.prova==='Encceja').length;txt=`${dt} · ${n} questões do Encceja ensino médio (${a.join(', ')}) com gabarito.`;bt=b('📘 Banco do Encceja',"hubVai('')",1)+a.map(y=>b('Encceja '+y,`hubVai('Encceja|${y}')`)).join('')}
  if(k==='cpa'){txt=`${dt} · 8 simulados do AVA da Bahia (4 do ensino médio, 4 do fundamental). Nota mínima 5 em cada área e na redação.`;bt=[['linguagens','Linguagens'],['matematica','Matemática'],['natureza','Natureza'],['humanas','Humanas']].map(([x,t],i)=>`<button class="b${i?'':' g'}" onclick="cpaVai('em','${({linguagens:'Linguagens',matematica:'Matemática',natureza:'Ciências da Natureza',humanas:'Ciências Humanas'})[x]}')">${t} EM</button>`).join('')+b('🏫 Todas as questões',"cpaVai('','')")}
  if(k==='multi'){const pt=[],grp=(ic,t,cor,html)=>`<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.08);border-left:4px solid ${cor}"><b style="min-width:110px;color:#fff">${ic} ${t}</b>${html}</div>`;
   const CPAL=[['linguagens','Linguagens'],['matematica','Matemática'],['natureza','Natureza'],['humanas','Humanas']].map(([x,t])=>`<button class="b" onclick="cpaVai('em','${({linguagens:'Linguagens',matematica:'Matemática',natureza:'Ciências da Natureza',humanas:'Ciências Humanas'})[x]}')">${t}</button>`).join('');
   if(on.includes('cacd')){pt.push(Q.length+' itens do CACD');bt+=grp('🎯','CACD',TH.cacdc||'#c9973a',b('Banco',"go('questoes')")+b('Simulado',"go('simulado')"))}
   if(on.includes('enem')){pt.push(EQ2.filter(q=>(q.prova||'Enem')==='Enem').length+' do Enem');bt+=grp('📝','Enem',TH.enem.gold,anos('Enem').map(y=>b(''+y,`hubVai('Enem|${y}')`)).join('')+b('Teste de nota',"go('teste')"))}
   if(on.includes('encceja')){pt.push(EQ2.filter(q=>q.prova==='Encceja').length+' do Encceja');bt+=grp('📘','Encceja',TH.encceja.gold,anos('Encceja').map(y=>b(''+y,`hubVai('Encceja|${y}')`)).join(''))}
   if(on.includes('cpa')){pt.push('8 simulados do CPA Bahia');bt+=grp('🏫','CPA Bahia',TH.cpa.gold,CPAL+b('Fundamental',"cpaVai('ef','')"))}
   txt=`${dt} · ${pt.join(' · ')}.`}
  const p=hero.querySelector('p');if(p)p.textContent=txt;const bar=hero.querySelector('.bar');if(bar){bar.innerHTML=bt;if(k==='multi')bar.style.display='block'}
  painelProva(on)}}
}
const r0=window.render;window.PIN=window.PIN||new Set();window.render=function(){try{const sg=page+'|'+JSON.stringify([F.ano,F.mat,F.turno,F.st,F.busca,F.pg]);if(sg!==window.__sg){window.PIN.clear();window.__sg=sg}}catch(e){}menuFiltra();r0.apply(this,arguments);tema()};
const s0=window.side;window.side=function(){menuFiltra();s0.apply(this,arguments);tema()};
function faplica(){save();fdraw();menuFiltra();try{side();render()}catch(e){}tema()}
window.fonteSet=(k,v)=>{S.fontes[k]=v;faplica()};
window.fonteTodas=()=>{S.fontes={};faplica()};
window.fonteSo=k=>{S.fontes={};FT.forEach(([x])=>{S.fontes[x]=x===k});faplica()};
btn.onclick=e=>{e.stopPropagation();box.classList.toggle('on')};
document.addEventListener('click',e=>{if(!box.contains(e.target)&&e.target!==btn)box.classList.remove('on')});
fdraw();menuFiltra();tema();

/* ---------- voltar / avançar com as setas do navegador ---------- */
{let volta=false;const g0=window.go;
 window.go=function(p,f){const antes=page;g0.apply(this,arguments);if(volta||page===antes&&!f)return;
  try{history.pushState({p:page,F:JSON.parse(JSON.stringify(F))},'')}catch(e){}};
 try{history.replaceState({p:page,F:JSON.parse(JSON.stringify(F))},'')}catch(e){}
 addEventListener('popstate',e=>{const st=e.state;if(!st||!st.p)return;volta=true;try{if(window.MENU&&!MENU.some(g=>g[1].some(x=>x[0]===st.p))&&st.p!=='inicio'&&st.p!=='hub'&&st.p!=='boletim')go('inicio');else go(st.p,st.F)}finally{volta=false}});}
})();
