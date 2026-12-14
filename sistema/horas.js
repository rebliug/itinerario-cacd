/* Horas de estudo: quanto você estudou por dia — aulas, simulados, questões, leitura e redação —
   com cronômetro, lançamento à mão, meta por dia e gráfico. Vai junto com o progresso online. */
(function(){
const CAT=[
 {k:'aula',n:'Aulas',ic:'🎬'},
 {k:'sim',n:'Simulados',ic:'⏱️'},
 {k:'quest',n:'Questões',ic:'📚'},
 {k:'leit',n:'Leitura',ic:'📖'},
 {k:'red',n:'Redação',ic:'✍️'}];
const CK=Object.fromEntries(CAT.map(c=>[c.k,c]));
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=()=>{if(!S.horas||typeof S.horas!=='object'||Array.isArray(S.horas))S.horas={};return S.horas};
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const DEV=(()=>{let d=ls.get('itinerario_dev');if(!d){d=Math.random().toString(36).slice(2);ls.set('itinerario_dev',d)}return d})();

/* ---------- formatos ---------- */
const hm=s=>{s=Math.max(0,Math.round(s||0));let h=Math.floor(s/3600),m=Math.round(s%3600/60);if(m===60){h++;m=0}return h?(m?`${h}h ${m}min`:`${h}h`):`${m}min`};
const hk=s=>{s=Math.max(0,Math.round(s||0));let h=Math.floor(s/3600),m=Math.round(s%3600/60);if(m===60){h++;m=0}return h?(m?`${h}h${String(m).padStart(2,'0')}`:`${h}h`):(m?`${m}min`:'–')};
const rel=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,'0');return(h?h+':'+p(m):m)+':'+p(x)};
const fh=h=>{const i=Math.floor(h),m=Math.round((h-i)*60);return m?`${i}h${String(m).padStart(2,'0')}`:`${i}h`};
const dataDe=d=>{const[y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd,12)};
const ontem=()=>{const x=new Date();x.setDate(x.getDate()-1);return dstr(x)};
const rotDia=d=>d===hoje()?'Hoje':d===ontem()?'Ontem':dataDe(d).toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'}).replace('.','');
const hora=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const ultDias=n=>{const L=[],b=new Date();b.setHours(12,0,0,0);for(let i=n-1;i>=0;i--){const x=new Date(b);x.setDate(b.getDate()-i);L.push(dstr(x))}return L};

/* ---------- meta e cronômetro ---------- */
const meta=()=>{const m=H()._meta,h=m&&+m.h;return h>0?h:4};
const crono=()=>{const c=H()._crono;return c&&c.on&&c.i&&CK[c.c]?c:null};
let catSel=CK[ls.get('itinerario_hr_cat')]?ls.get('itinerario_hr_cat'):'leit';
/* um período pode passar da meia-noite: cada dia fica com a sua parte */
function lancaPeriodo(cat,ini,fim,o){let a=ini;while(a<fim){const z=new Date(a);z.setHours(24,0,0,0);const b=Math.min(fim,z.getTime());
 if(b-a>=1000)H()[(o==='crono'?'cr_':'m_')+a+'_'+DEV]={d:dstr(a),c:cat,s:Math.round((b-a)/1000),o,i:a,f:b,t:Date.now()};a=b}}
window.__hrSel=k=>{if(!CK[k])return;catSel=k;ls.set('itinerario_hr_cat',k);document.querySelectorAll('.hr-cats .chip').forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
window.__hrCrono=()=>{if(crono())return;grava();H()._crono={on:1,c:catSel,i:Date.now(),t:Date.now()};save();render()};
window.__hrPara=descarta=>{const c=crono();if(!c)return;const fim=Date.now(),s=(fim-c.i)/1000;
 if(!descarta&&s>8*3600&&!confirm(`O cronômetro ficou ligado ${hm(s)}. Lançar esse tempo todo? (Se não, toque em Descartar e lance o tempo certo à mão.)`))return;
 H()._crono={on:0,t:fim};if(!descarta&&s>=30)lancaPeriodo(c.c,c.i,fim,'crono');
 aviso=descarta?'Cronômetro descartado.':s>=30?`Lançado: ${CK[c.c].n}, ${hm(s)}.`:'Menos de 30 segundos: não lancei.';save();render()};
window.__hrMeta=d=>{const v=Math.max(.5,Math.min(14,Math.round((meta()+d)*2)/2));H()._meta={h:v,t:Date.now()};save();render()};

/* ---------- aulas: conta sozinho o tempo em que um vídeo está tocando no site ---------- */
let ultMsg=0;
addEventListener('message',e=>{const a=window.__ytAtual;if(a&&a.ifr&&e.source===a.ifr.contentWindow)ultMsg=Date.now()});
const tocando=()=>{const a=window.__ytAtual;if(a&&a.ifr&&a.ifr.isConnected&&a.st===1&&Date.now()-ultMsg<15000)return true;
 for(const v of document.querySelectorAll('video'))if(!v.paused&&!v.ended&&v.readyState>2)return true;return false};
let ult=Date.now(),tocava=false,pend=0,ultGrava=Date.now();
function grava(){if(pend<1)return;const h=H(),k='au_'+hoje()+'_'+DEV;let r=h[k];if(!r||r.x)r=h[k]={d:hoje(),c:'aula',s:0,o:'auto'};
 r.s=Math.round((r.s||0)+pend);r.t=Date.now();pend=0;ultGrava=Date.now();window.__ghLento=true;try{save()}catch(e){}finally{window.__ghLento=false}}
setInterval(()=>{const ag=Date.now(),dt=Math.min(ag-ult,60000);ult=ag;const t=tocando();
 /* com o cronômetro ligado o tempo já está sendo contado nele */
 if(t&&tocava&&!crono())pend+=dt/1000;tocava=t;
 if(pend>0&&(!t||ag-ultGrava>30000))grava()},5000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')grava()});
addEventListener('pagehide',grava);

/* ---------- total de cada dia ---------- */
function calcula(dias){const h=H(),set=new Set(dias),out={};for(const d of dias)out[d]={aula:0,sim:0,quest:0,leit:0,red:0,tot:0};
 const iv=[];
 for(const k in h){const r=h[k];if(k[0]==='_'||!r||typeof r!=='object'||r.x)continue;
  if(r.o==='crono'&&r.i&&r.f)iv.push([r.i,r.f]);
  if(set.has(r.d)&&CK[r.c])out[r.d][r.c]+=r.s||0}
 const c=crono();if(c)iv.push([c.i,Date.now()]);
 const dentro=t=>iv.some(([a,b])=>t>=a&&t<=b);
 /* simulados e testes de nota feitos no site: a duração de cada um, no dia em que foi entregue */
 const fins=[];
 for(const s of [].concat(S.sims||[],S.etests||[])){if(!s||!s.d)continue;fins.push(s.d);const d=dstr(s.d);
  if(set.has(d)&&s.dur>0&&!dentro(s.d))out[d].sim+=Math.min(s.dur,6*3600)}
 /* questões: o tempo entre uma resposta e a seguinte (pausa de mais de 6 min conta como 2 min); as respostas
    lançadas de uma vez na entrega de um simulado ficam de fora, porque o simulado já conta */
 const pd={};const add=t=>{if(!t)return;const d=dstr(t);if(!set.has(d)||dentro(t)||fins.some(f=>t<=f&&t>=f-15000))return;(pd[d]=pd[d]||[]).push(t)};
 for(const x of S.hist||[])if(x)add(x[0]);
 for(const k in S.er||{}){const r=S.er[k];if(r&&r.t)add(r.t)}
 for(const d in pd){const L=pd[d].sort((a,b)=>a-b);let s=0,p=0;for(const t of L){s+=p&&t-p<=6*60000?(t-p)/1000:120;p=t}out[d].quest+=s}
 for(const d of dias){const o=out[d];o.tot=o.aula+o.sim+o.quest+o.leit+o.red}
 return out}
window.__hrDiaTotal=d=>calcula([d])[d];

/* ---------- pedaços da página ---------- */
const cor=k=>`var(--h-${k})`;
/* barra da meta: cada matéria com sua cor; o que falta fica em cinza */
function barraMeta(o,m){const esc_=Math.max(m,o.tot)||1,falta=Math.max(0,m-o.tot);
 const seg=CAT.filter(c=>o[c.k]>=30).map(c=>`<i style="flex-grow:${o[c.k]/esc_};background:${cor(c.k)}"></i>`).join('')+(falta>0?`<i class="falta" style="flex-grow:${falta/esc_}"></i>`:'');
 return`<div class="hr-meta-bar" role="img" aria-label="${hm(o.tot)} de ${fh(meta())} de meta">${seg}</div>`}
function legenda(o){return`<ul class="hr-leg">${CAT.map(c=>`<li class="${o[c.k]>=30?'':'zero'}"><i style="background:${cor(c.k)}"></i><span>${c.n}</span><b>${hm(o[c.k])}</b></li>`).join('')}</ul>`}
function detalhe(d,o){const it=CAT.filter(c=>o[c.k]>=30);
 return`<b>${rotDia(d)}</b> · ${o.tot>=30?hm(o.tot):'nada registrado'}${it.length?`<span class="hr-det-l">${it.map(c=>`<span><i style="background:${cor(c.k)}"></i>${c.n} ${hm(o[c.k])}</span>`).join('')}</span>`:''}`}
let GD={};
window.__hrDia=d=>{const o=GD[d];if(!o)return;const el=document.getElementById('hrDet');if(el)el.innerHTML=detalhe(d,o);
 document.querySelectorAll('.hr-col').forEach(b=>b.classList.toggle('hr-on',b.dataset.d===d));
 document.querySelectorAll('.hr-x span').forEach(s=>s.classList.toggle('hr-on',s.dataset.d===d))};
function grafico(dias,T){GD={};for(const d of dias)GD[d]=T[d];
 const m=meta()*3600,mx=Math.max(m,...dias.map(d=>T[d].tot)),passo=mx<=5*3600?3600:mx<=10*3600?2*3600:4*3600,topo=Math.ceil(mx*1.1/passo)*passo,y=v=>(v/topo*100).toFixed(2)+'%';
 const ticks=[];for(let v=0;v<=topo;v+=passo)ticks.push(v);
 const cols=dias.map(d=>{const o=T[d],it=CAT.filter(c=>o[c.k]>=30);
  const lab=`${rotDia(d)}: ${o.tot>=30?hm(o.tot):'nada registrado'}${it.length?'. '+it.map(c=>`${c.n} ${hm(o[c.k])}`).join(', '):''}`;
  return`<button type="button" class="hr-col${d===hoje()?' hr-on':''}" data-d="${d}" aria-label="${E(lab)}" onclick="__hrDia('${d}')" onmouseenter="__hrDia('${d}')" onfocus="__hrDia('${d}')"><span class="hr-pilha" style="height:${y(o.tot)}">${it.map(c=>`<i style="flex-grow:${o[c.k]};background:${cor(c.k)}"></i>`).join('')}</span></button>`}).join('');
 const xs=dias.map(d=>`<span data-d="${d}" class="${d===hoje()?'hr-on':''}">${+d.slice(8)}</span>`).join('');
 return`<div class="hr-graf" role="group" aria-label="Horas de estudo por dia nos últimos ${dias.length} dias, com a meta de ${fh(meta())}">
  <div class="hr-y" aria-hidden="true">${ticks.map(v=>`<span style="bottom:${y(v)}">${v?Math.round(v/3600)+'h':'0'}</span>`).join('')}</div>
  <div class="hr-plot">${ticks.slice(1).map(v=>`<i class="hr-gl" style="bottom:${y(v)}"></i>`).join('')}
   <div class="hr-cols" style="grid-template-columns:repeat(${dias.length},minmax(0,1fr))">${cols}</div>
   <div class="hr-metal" style="bottom:${y(m)}" aria-hidden="true"></div></div>
  <div class="hr-mlab" aria-hidden="true"><span style="bottom:${y(m)}">Meta<br>${fh(meta())}</span></div>
  <div class="hr-x" aria-hidden="true" style="grid-template-columns:repeat(${dias.length},minmax(0,1fr))">${xs}</div></div>`}

let aviso='',todosRegs=false;
window.__hrTodos=()=>{todosRegs=true;render()};
function pagina(){grava();const dias=ultDias(30),T=calcula(dias),hj=hoje(),o=T[hj],m=meta()*3600,c=crono();
 const d7=dias.slice(-7),a7=dias.slice(-14,-7),soma=L=>L.reduce((s,d)=>s+T[d].tot,0),s7=soma(d7),sA=soma(a7),dif=s7-sA;
 const naMeta=d7.filter(d=>T[d].tot>=m).length,melhor=dias.reduce((b,d)=>T[d].tot>T[b].tot?d:b,dias[dias.length-1]);
 const d14=dias.slice(-14),t14={};for(const k of CAT)t14[k.k]=d14.reduce((s,d)=>s+T[d][k.k],0);
 const regs=Object.entries(H()).filter(([k,r])=>k[0]!=='_'&&r&&typeof r==='object'&&!r.x&&CK[r.c]&&r.d>=dias[16]).sort((a,b)=>((b[1].i||b[1].t||0)-(a[1].i||a[1].t||0)));
 const orig=r=>r.o==='auto'?'contado no player do site':r.o==='crono'?`cronômetro, ${hora(r.i)}–${hora(r.f)}`:'lançado à mão';
 const linhas=dias.slice().reverse().filter(d=>T[d].tot>=30);
 const av=aviso;aviso='';
 app.innerHTML=`<h1>Horas de estudo</h1><p class="sub">Aulas no player do site, simulados e questões entram sozinhos. O que você estudar fora do site (livro, caderno, PDF, redação no papel, simulado em outro site), marque no cronômetro ou lance à mão.</p>
 <div class="card hr-hoje"><div class="hr-topo"><span class="hr-lab">Hoje</span>
   <span class="hr-meta">Meta por dia <button type="button" class="b hr-mm" onclick="__hrMeta(-.5)" aria-label="Diminuir a meta">−</button><b>${fh(meta())}</b><button type="button" class="b hr-mm" onclick="__hrMeta(.5)" aria-label="Aumentar a meta">+</button></span></div>
  <div class="hr-big">${hm(o.tot)}</div>${barraMeta(o,m)}
  <p class="sub hr-falta">${o.tot>=m?'✅ Meta de hoje batida.':`Faltam ${hm(m-o.tot)} para a meta de ${fh(meta())}.`}</p>${legenda(o)}</div>
 <div class="card hr-crono${c?' on':''}" id="hrCrono">${c?`<span class="hr-lab">⏱️ Cronômetro ligado · ${E(CK[c.c].n)}</span>
   <div class="hr-big hr-crono-t">${rel((Date.now()-c.i)/1000)}</div><p class="sub">Começou às ${hora(c.i)}${dstr(c.i)!==hj?' de '+rotDia(dstr(c.i)).toLowerCase():''}. Ele continua contando mesmo se você fechar o site.</p>
   <div class="bar" style="margin:0"><button type="button" class="b p" onclick="__hrPara()">■ Parar e lançar</button><button type="button" class="b" onclick="if(confirm('Descartar o tempo deste cronômetro?'))__hrPara(1)">Descartar</button></div>`
  :`<span class="hr-lab">⏱️ Cronômetro</span><p class="sub">Escolha o que vai estudar e toque em Começar. Ele continua contando mesmo se você fechar o site.</p>
   <div class="chips hr-cats">${CAT.map(k=>`<button type="button" class="chip${k.k===catSel?' on':''}" data-k="${k.k}" aria-pressed="${k.k===catSel}" onclick="__hrSel('${k.k}')">${k.ic} ${k.n}</button>`).join('')}</div>
   <button type="button" class="b p hr-go" onclick="__hrCrono()">▶ Começar</button>`}
  ${av?`<p class="hr-aviso" role="status">${E(av)}</p>`:''}</div>
 <div class="grid hr-kpis">
  <div class="card kpi"><small>Últimos 7 dias</small><b>${hk(s7)}</b><small>${sA>=60?`${dif>=0?'↑':'↓'} ${hk(Math.abs(dif))} ${dif>=0?'a mais':'a menos'} que na semana antes`:'nada na semana antes'}</small></div>
  <div class="card kpi"><small>Média por dia</small><b>${hk(s7/7)}</b><small>nos últimos 7 dias</small></div>
  <div class="card kpi"><small>Dias na meta</small><b>${naMeta} de 7</b><small>meta de ${fh(meta())} por dia</small></div>
  <div class="card kpi"><small>Melhor dia</small><b>${hk(T[melhor].tot)}</b><small>${T[melhor].tot>=30?rotDia(melhor)+', nos últimos 30 dias':'nos últimos 30 dias'}</small></div></div>
 <div class="card hr-gcard"><b>Últimos 14 dias</b><p class="sub" style="margin:2px 0 12px">De ${rotDia(d14[0]).replace(/^\w+, /,'')} a hoje. Toque num dia para ver quanto foi de cada coisa.</p>
  ${grafico(d14,T)}<div class="hr-det" id="hrDet" aria-live="polite">${detalhe(hj,o)}</div>
  <ul class="hr-leg hr-leg14">${CAT.map(k=>`<li class="${t14[k.k]>=30?'':'zero'}"><i style="background:${cor(k.k)}"></i><span>${k.n}</span><b>${hm(t14[k.k])}</b></li>`).join('')}</ul>
  <p class="sub" style="margin:6px 0 0;font-size:13px">Totais dos 14 dias. Questões: tempo estimado entre uma resposta e a seguinte.</p></div>
 <div class="card hr-lanca" id="hrLanca"><b>Lançar tempo à mão</b><p class="sub" style="margin:2px 0 10px">Para o que você estudou sem o cronômetro, inclusive em dias anteriores.</p>
  <div class="hr-form">
   <label class="hr-f-o">O que<select id="hrC">${CAT.map(k=>`<option value="${k.k}"${k.k===catSel?' selected':''}>${k.n}</option>`).join('')}</select></label>
   <label class="hr-f-d">Dia<input type="date" id="hrD" value="${hj}" max="${hj}"></label>
   <label>Horas<input type="number" id="hrH" min="0" max="16" step="1" inputmode="numeric" value="0"></label>
   <label>Minutos<input type="number" id="hrM" min="0" max="59" step="5" inputmode="numeric" value="30"></label>
   <label class="hr-f-n">Anotação (opcional)<input id="hrN" maxlength="120" placeholder="Ex.: simulado no site do Instituto"></label></div>
  <div class="chips hr-rap" aria-label="Tempos prontos">${[[0,15],[0,30],[1,0],[2,0],[4,0]].map(([h,mm])=>`<button type="button" class="chip" onclick="__hrRap(${h},${mm})">${h?h+'h':''}${mm?mm+'min':''}</button>`).join('')}</div>
  <button type="button" class="b p" onclick="__hrLanca()">Lançar</button></div>
 <h2>Registros</h2><div class="card hr-regs">${regs.length?(todosRegs?regs:regs.slice(0,8)).map(([k,r])=>`<div class="hr-r"><i class="hr-sw" style="background:${cor(r.c)}"></i><div class="hr-r-t"><b>${E(CK[r.c].n)} · ${hm(r.s)}</b><small>${rotDia(r.d)} · ${orig(r)}${r.n?' · '+E(r.n):''}</small></div><button type="button" class="b hr-del" aria-label="Apagar este registro" onclick="__hrDel('${E(k)}')">🗑</button></div>`).join('')+(!todosRegs&&regs.length>8?`<button type="button" class="b hr-mais" onclick="__hrTodos()">Mostrar todos os ${regs.length} registros</button>`:''):'<p class="sub" style="margin:0">Nenhum registro nos últimos 14 dias. Os vídeos assistidos aqui, o cronômetro e o que você lançar aparecem nesta lista.</p>'}
  <p class="sub hr-regs-n">Questões e simulados feitos no site entram sozinhos no total e não aparecem aqui.</p></div>
 <details class="card hr-tab"><summary><b>Tabela por dia</b> <span class="sub">últimos 30 dias</span></summary>
  ${linhas.length?`<div class="sem-cartao"><table><tr><th>Dia</th>${CAT.map(k=>`<th>${k.n}</th>`).join('')}<th>Total</th></tr>${linhas.map(d=>`<tr><td>${rotDia(d)}</td>${CAT.map(k=>`<td>${hk(T[d][k.k])}</td>`).join('')}<td><b>${hk(T[d].tot)}</b></td></tr>`).join('')}</table></div>`:'<p class="sub">Nada registrado nos últimos 30 dias.</p>'}</details>`;
}
window.__hrRap=(h,m)=>{const a=document.getElementById('hrH'),b=document.getElementById('hrM');if(a)a.value=h;if(b)b.value=m};
window.__hrLanca=()=>{const v=id=>(document.getElementById(id)||{}).value||'';const c=v('hrC'),d=v('hrD')||hoje(),s=Math.round(((+v('hrH')||0)*60+(+v('hrM')||0))*60),n=v('hrN').trim();
 if(!CK[c])return;if(s<60){alert('Coloque quanto tempo você estudou.');return}if(s>16*3600){alert('No máximo 16 horas por lançamento.');return}
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||d>hoje()){alert('Escolha um dia até hoje.');return}
 const k='m_'+Date.now()+'_'+DEV;H()[k]={d,c,s,o:'man',t:Date.now()};if(n)H()[k].n=n.slice(0,120);
 aviso='';save();render();const el=document.getElementById('hrLanca');if(el){el.insertAdjacentHTML('afterbegin',`<p class="hr-aviso" role="status">✓ Lançado: ${E(CK[c].n)}, ${hm(s)} (${rotDia(d).toLowerCase()}).</p>`);el.scrollIntoView({block:'nearest'})}};
window.__hrDel=k=>{const r=H()[k];if(!r)return;if(!confirm(`Apagar ${CK[r.c]?CK[r.c].n:'registro'}, ${hm(r.s)} (${rotDia(r.d).toLowerCase()})?`))return;H()[k]=Object.assign({},r,{x:1,t:Date.now()});save();render()};

/* ---------- painel: horas de hoje, com o cronômetro ---------- */
function painelHoras(){if(document.getElementById('painelHoras'))return;const hero=document.querySelector('#app > .hero');if(!hero)return;
 const hj=hoje(),o=calcula([hj])[hj],m=meta()*3600,c=crono(),it=CAT.filter(k=>o[k.k]>=30);
 const ap=document.getElementById('painelAula')||hero;
 ap.insertAdjacentHTML('afterend',`<div class="card hr-painel" id="painelHoras">
  <div class="hr-topo"><span class="hr-lab">⏳ Horas de estudo hoje</span><button type="button" class="b" onclick="go('horas')">Ver tudo</button></div>
  <div class="hr-p-n"><b>${hm(o.tot)}</b><span class="sub">de ${fh(meta())}</span></div>${barraMeta(o,m)}
  <p class="sub hr-p-it">${it.length?it.map(k=>`${k.n} ${hm(o[k.k])}`).join(' · '):'Nada registrado ainda hoje.'}</p>
  ${c?`<div class="hr-p-cr"><span>⏱️ ${E(CK[c.c].n)} · <b class="hr-crono-t">${rel((Date.now()-c.i)/1000)}</b></span><button type="button" class="b p" onclick="__hrPara()">■ Parar</button></div>`
   :`<button type="button" class="b hr-p-go" onclick="go('horas');setTimeout(()=>{const e=document.getElementById('hrCrono');e&&e.scrollIntoView({block:'center'})},60)">▶ Cronômetro</button>`}</div>`)}
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);try{if(page==='inicio')painelHoras()}catch(e){console.error(e)}return o};
/* o relógio do cronômetro anda sozinho na tela */
setInterval(()=>{const c=crono();if(!c)return;const t=rel((Date.now()-c.i)/1000);document.querySelectorAll('.hr-crono-t').forEach(e=>{if(e.textContent!==t)e.textContent=t})},1000);

/* ---------- visual ---------- */
const st=document.createElement('style');st.textContent=`
:root{--h-aula:#257de0;--h-sim:#f47230;--h-quest:#00b894;--h-leit:#f2a600;--h-red:#ee7fac}
:root[data-tema=escuro]{--h-aula:#338ced;--h-sim:#e76624;--h-quest:#00a888;--h-leit:#d28e05;--h-red:#e24d8b}
@media (prefers-color-scheme:dark){:root:not([data-tema=claro]){--h-aula:#338ced;--h-sim:#e76624;--h-quest:#00a888;--h-leit:#d28e05;--h-red:#e24d8b}}
.hr-topo{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.hr-lab{font-weight:650;font-size:14.5px;color:var(--mut)}
.hr-meta{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;color:var(--mut)}.hr-meta b{color:var(--ink);font-size:15px;min-width:38px;text-align:center}
:root .hr-meta .hr-mm{min-height:34px;min-width:34px;padding:0;border-radius:50%;font-size:18px;line-height:1}
.hr-big{font-weight:700;font-size:50px;line-height:1.05;letter-spacing:-.02em;margin:8px 0 12px;font-variant-numeric:normal}
.hr-meta-bar{display:flex;gap:2px;height:10px;border-radius:999px;overflow:hidden;background:var(--card)}
.hr-meta-bar i{display:block;flex-basis:0;min-width:3px}.hr-meta-bar i.falta{background:var(--line);min-width:0}
.hr-falta{margin:8px 0 12px}
.hr-leg{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px 16px}
.hr-leg li{display:flex;align-items:center;gap:8px;font-size:14px;min-width:0}.hr-leg li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hr-leg li i,.hr-det-l i{flex:none;width:10px;height:10px;border-radius:3px;display:inline-block}
.hr-leg li b{font-weight:650;white-space:nowrap}.hr-leg li.zero{color:var(--mut)}.hr-leg li.zero b{font-weight:500}
.hr-crono{margin-top:14px}.hr-crono .hr-big{margin:4px 0 6px}.hr-crono.on{border-color:var(--acc);box-shadow:inset 0 0 0 1px var(--acc)}
.hr-cats{margin:4px 0 12px}.hr-go{min-width:140px}
.hr-aviso{margin:10px 0 0;padding:8px 12px;border-radius:10px;background:var(--okb);color:var(--ok);font-weight:600;font-size:14px}
.hr-lanca .hr-aviso{margin:0 0 10px}
.hr-kpis{margin:14px 0}
.hr-kpis .kpi b{font-variant-numeric:normal}
.hr-gcard{margin-bottom:14px}
.hr-graf{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:190px auto;column-gap:8px}
.hr-y{position:relative;min-width:22px;font-size:11.5px;color:var(--mut);font-variant-numeric:tabular-nums}
.hr-y span{position:absolute;right:0;transform:translateY(50%);line-height:1}
.hr-plot{position:relative;border-bottom:1px solid var(--mut)}
.hr-gl{position:absolute;left:0;right:0;height:0;border-top:1px solid var(--line)}
.hr-cols{position:absolute;inset:0;display:grid;align-items:end}
.hr-col{height:100%;display:flex;align-items:flex-end;justify-content:center;border:0;background:none;padding:0;margin:0;cursor:pointer;min-width:0;border-radius:6px 6px 0 0}
.hr-col:focus-visible{outline:2px solid var(--acc);outline-offset:1px}
.hr-col.hr-on{background:var(--hov)}
.hr-pilha{display:flex;flex-direction:column-reverse;gap:2px;width:min(20px,72%);border-radius:4px 4px 0 0;overflow:hidden}
.hr-pilha i{display:block;flex-basis:0;min-height:2px}
.hr-metal{position:absolute;left:0;right:0;height:0;border-top:1.5px dashed var(--mut);pointer-events:none;z-index:2}
.hr-mlab{position:relative;min-width:34px}.hr-mlab span{position:absolute;left:0;transform:translateY(50%);font-size:11px;font-weight:650;line-height:1.15;color:var(--mut);white-space:nowrap}
.hr-x{grid-column:2;display:grid;margin-top:6px;font-size:11px;color:var(--mut);text-align:center;font-variant-numeric:tabular-nums}
.hr-x span{white-space:nowrap;overflow:visible}.hr-x span.hr-on{color:var(--ink);font-weight:700}
.hr-det{margin:12px 0 10px;padding:10px 12px;border-radius:12px;background:var(--hov);font-size:14.5px;line-height:1.5;min-height:46px}
.hr-det-l{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:2px;color:var(--mut);font-size:13.5px}.hr-det-l span{display:inline-flex;align-items:center;gap:6px}
.hr-lanca{margin-top:14px}
.hr-form{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:10px}
.hr-form label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600;color:var(--mut);min-width:0}
.hr-form select,.hr-form input{width:100%;min-width:0;color:var(--ink);font-weight:400}
.hr-f-n{grid-column:1/-1}
.hr-rap{margin:0 0 12px}
.hr-regs{padding-top:6px;padding-bottom:10px}
.hr-r{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}
.hr-sw{flex:none;width:10px;height:30px;border-radius:4px}
.hr-r-t{flex:1;min-width:0}.hr-r-t b{display:block;font-size:15px}.hr-r-t small{display:block;color:var(--mut);font-size:13px;line-height:1.35}
:root .hr-del{flex:none;min-height:38px;min-width:38px;padding:0;border-radius:10px}
.hr-regs-n{margin:10px 0 0;font-size:13px}.hr-mais{margin-top:10px;width:100%}
.hr-tab{margin-top:14px}.hr-tab summary{cursor:pointer;padding:4px 0;list-style-position:inside}.hr-tab table{margin-top:10px;width:100%}
.hr-tab td,.hr-tab th{white-space:nowrap;font-variant-numeric:tabular-nums}
.hr-painel{margin-top:14px}
.hr-p-n{display:flex;align-items:baseline;gap:8px;margin:6px 0 10px}.hr-p-n b{font-size:34px;line-height:1.05;letter-spacing:-.02em}
.hr-p-it{margin:8px 0 10px;font-size:13.5px}
.hr-p-cr{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px 8px 12px;border-radius:12px;background:var(--acc2);font-size:14.5px}
.hr-p-cr b{font-variant-numeric:tabular-nums}
.hr-p-go{width:100%}
@media(max-width:760px){
 .hr-big{font-size:48px}
 .hr-graf{grid-template-rows:170px auto}
 .hr-form{grid-template-columns:repeat(2,minmax(0,1fr))}
 .hr-f-o,.hr-f-d{grid-column:span 1}
 .hr-leg{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 12px}
 .hr-leg li{font-size:13.5px}
}`;document.head.appendChild(st);

window.EXTRA=Object.assign(window.EXTRA||{},{horas:pagina});
if(typeof DESC!=='undefined')DESC.horas='Quantas horas você estudou por dia: aulas, simulados, questões, leitura e redação, com meta e cronômetro.';
})();
