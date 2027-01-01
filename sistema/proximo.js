/* Painel: o que fazer agora. Monta um roteiro para o tempo que a pessoa tem, com o que mais rende neste momento. Tudo calculado aqui, sem internet */
(function(){
const E=s=>esc(String(s==null?'':s)),KP='itin_plano',HJ=()=>dstr(new Date());
let P=null;try{P=JSON.parse(localStorage.getItem(KP)||'null')}catch(e){}
const guarda=()=>{try{localStorage.setItem(KP,JSON.stringify(P))}catch(e){}};
const TEM=[[15,'15 min'],[30,'30 min'],[60,'1 hora'],[120,'2 horas'],[240,'4 horas']];
const falta=x=>{const d=(x.r&&x.r.d)||(window.__durAula&&__durAula(__aulaK(x.a.u)))||1800,t=x.r&&x.r.t>=60?x.r.t:0;return Math.max(3,Math.round((d-t)/60))};
/* tudo o que dá para fazer agora, com o quanto rende (v) e o porquê */
function opcoes(C){const o=[],s=window.__ss&&__ss.estado?__ss.estado():null,D=C.D,perto=D.dias>=0&&D.dias<=60;
 if(s&&s.anda)o.push({k:'anda',tp:'q',t:'Continuar: '+s.anda.t,p:`Você parou na questão ${s.anda.i} de ${s.anda.n}.`,m:Math.max(5,Math.round((s.anda.n-s.anda.f)*1.5)),v:98});
 if(s&&perto){
  if(s.erros>=3)o.push({k:'sserr',tp:'r',t:`Refazer ${Math.min(20,s.erros)} questões que você errou`,p:'Rever o erro logo depois fixa mais do que ver assunto novo.',m:Math.max(5,Math.round(Math.min(20,s.erros)*.8)),v:88});
  /* pontos que ainda estão em jogo em cada matéria: o peso na prova vezes o que falta dominar */
  for(const m of s.mats){const dom=m.f>=5?m.c/m.f*Math.min(1,m.f/m.n+.4):0,pj=m.pt*(1-dom);o.push({k:'ssm:'+m.k,tp:'q',t:'10 questões de '+m.nome,p:`${m.q} questões na prova. ${m.f?`Você acertou ${m.c} de ${m.f}.`:'Você ainda não treinou esta.'}`,m:12,v:44+pj})}
  const ult=s.prova?Math.floor((Date.now()-s.prova)/864e5):null;o.push({k:'prova',tp:'q',t:'Simulado completo de São Luís',p:ult==null?'Você ainda não fez nenhum. É ele que mostra onde estão os pontos.':`O último foi há ${ult===0?'menos de um dia':ult===1?'1 dia':ult+' dias'}.`,m:150,v:ult==null?90:ult>=7?86:30});
 }
 if(D.prox){const x=D.prox;o.push({k:'aula',tp:'a',t:x.a.t,p:`${C.curto(x.c.nome)}, aula ${x.a.n}.${x.r&&x.r.t>=60?' Você parou no meio dela.':''}`,m:falta(x),v:x.r&&x.r.t>=60?84:72,ci:x.ci,ai:x.ai})}
 if(D.outra){const x=D.outra;o.push({k:'outra',tp:'a',t:x.a.t,p:`${C.curto(x.c.nome)}, aula ${x.a.n}. Está parada no meio.`,m:falta(x),v:58,ci:x.ci,ai:x.ai})}
 if(C.er)o.push({k:'erros',tp:'r',t:`Rever ${C.er===1?'1 erro':Math.min(C.er,20)+' erros'} do CACD`,p:'São questões que você errou e ainda não acertou.',m:12,v:52});
 if(C.fc)o.push({k:'flash',tp:'r',t:`Revisar ${C.fc} ${C.fc===1?'flashcard':'flashcards'}`,p:'Estão no dia certo de voltar.',m:Math.max(3,Math.round(Math.min(C.fc,30)*.4)),v:60});
 o.push({k:'cacd',tp:'q',t:'Questões do CACD: '+C.foco,p:C.porq[0].toUpperCase()+C.porq.slice(1)+'.',m:15,v:46});
 /* para quem tem horas pela frente: as próximas aulas ainda não vistas entram na fila, uma depois da outra */
 const ja=new Set([D.prox,D.outra].filter(Boolean).map(x=>x.ci+'.'+x.ai)),A=window.AULAS_INST||[],fila=[];
 const cs=A.map((c,ci)=>({c,ci})).sort((x,y)=>(perto?/SLMB/.test(y.c.nome)-/SLMB/.test(x.c.nome):0)||(y.ci===(D.prox&&D.prox.ci))-(x.ci===(D.prox&&D.prox.ci)));
 for(const{c,ci}of cs){if(fila.length>=24)break;let n=0;c.aulas.forEach((a,ai)=>{if(n>=6||fila.length>=24||!a.u||ja.has(ci+'.'+ai)||window.__aulaVista&&__aulaVista(a.u))return;n++;const x={c,a,ci,ai,r:null};fila.push({k:'aula',tp:'a',t:a.t,p:`${C.curto(c.nome)}, aula ${a.n}.`,m:falta(x),v:40-fila.length*.1,ci,ai})})}
 return o.concat(fila).sort((a,b)=>b.v-a.v)}
/* roteiro: alterna aula e prática, e não passa do tempo */
function monta(C,T){const L=opcoes(C),r=[];let t=T,ant='';
 const pega=(f)=>{const i=L.findIndex(x=>x.m<=t+3&&f(x));if(i<0)return false;const x=L.splice(i,1)[0];r.push(x);t-=x.m;ant=x.tp;return true};
 while(t>=4&&r.length<40){if(!(pega(x=>x.tp!==ant)||pega(()=>1)))break}
 if(!r.length&&L.length)r.push(L.reduce((a,b)=>b.m<a.m?b:a));
 /* o roteiro fecha no tempo pedido: o que faltar vai para o bloco de questões, que não tem tamanho fixo */
 if(t>0&&r.length){const x=r.find(x=>x.k==='cacd')||r[r.length-1];if(x.tp!=='a')x.m+=t}
 return r}
const chave=x=>x.k+(x.ai!=null?':'+x.ci+'.'+x.ai:'');
/* feito sozinho: a aula ficou vista ou o treino foi entregue depois que o roteiro nasceu */
function feito(p){if(p.ok)return true;const s=window.__ss&&__ss.estado?__ss.estado():null;
 if(p.ai!=null){const c=(window.AULAS_INST||[])[p.ci],a=c&&c.aulas[p.ai];if(a&&window.__aulaVista&&__aulaVista(a.u))return true}
 if(s&&p.ini)return s.fim.some(f=>f.d>p.ini&&(p.k==='prova'?f.t==='Prova completa':p.k==='sserr'?f.t==='Só as erradas':p.k.startsWith('ssm:')?f.m===p.k.slice(4):p.k==='anda'));
 return false}
let C=null;
function plano(T){P={d:HJ(),T,n:3,au:!!C.D.prox,ps:monta(C,T).map(x=>({...x}))};guarda()}
const IC={a:'tocar',q:'questoes',r:'cerebro'};
const ico=k=>{try{return __ico(IC[k])||__ico('questoes')}catch(e){return''}};
const tempo=m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');
window.__px={
 html(c){C=c;if(!P||P.d!==HJ()||!P.ps||!P.ps.length)plano((P&&P.T)||60);
  /* as aulas abrem um instante depois da página: se nada começou, refaz já com elas */else if((!P.au&&c.D.prox||P.n!==3)&&!P.ps.some(p=>p.ok||p.ini))plano(P.T);
  /* roteiro que não enche o tempo pedido (feito pela regra antiga): completa sem apagar o que já foi feito */
  else if(P.n!==3){const u=new Set(P.ps.map(chave));let t=P.T-P.ps.reduce((a,p)=>a+p.m,0);for(const x of opcoes(C))if(t>=4&&x.m<=t+3&&!u.has(chave(x))){P.ps.push({...x});u.add(chave(x));t-=x.m}P.n=3;guarda()}
  const L=P.ps.map(feito),at=L.indexOf(false);P.ps.forEach((p,i)=>{if(L[i]&&!p.ok){p.ok=1;guarda()}});
  return`<div class="px"><p class="hm-oi">${c.oi}</p><div class="px-h"><h1>${at<0?'Roteiro feito.':'O que fazer agora'}</h1><div class="px-t" role="group" aria-label="Quanto tempo você tem">${TEM.map(([v,t])=>`<button type="button" class="${P.T===v?'on':''}" aria-pressed="${P.T===v}" onclick="__px.tempo(${v})">${t}</button>`).join('')}</div><b class="px-tot">Total: ${tempo(P.ps.reduce((a,p)=>a+p.m,0))}</b></div>
  <ol class="px-l">${P.ps.map((p,i)=>`<li class="${L[i]?'ok':i===at?'px-at':''} px-${p.tp}" style="--i:${i}"><button type="button" class="px-c" onclick="__px.marca(${i})" aria-label="${L[i]?'Desmarcar':'Marcar como feito'}">${L[i]?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>':ico(p.tp)}</button><div class="px-d"><b>${E(p.t)}</b><span>${E(p.p)}</span></div><em>${tempo(p.m)}</em>${L[i]?'':`<div class="px-b"><button type="button" class="b ${i===at?'g':''}" onclick="__px.vai(${i})">${i===at?'Começar':'Ir'}</button><button type="button" class="px-x" onclick="__px.troca(${i})">Trocar</button></div>`}</li>`).join('')}</ol>
  ${at<0?`<button type="button" class="b g" onclick="__px.tempo(${P.T})">Montar outro</button>`:''}</div>`},
 tempo(T){plano(T);nasce=1;render()},
 marca(i){const p=P.ps[i];p.ok=p.ok?0:1;if(!p.ok)p.ini=0;guarda();render()},
 troca(i){const u=new Set(P.ps.map(chave)),v=P.ps[i].ja||[],L=opcoes(C),T=P.T-P.ps.reduce((a,p,j)=>a+(j===i?0:p.m),0)+5;let L2=L.filter(x=>!u.has(chave(x))&&!v.includes(chave(x))&&x.m<=Math.max(T,15));if(!L2.length)L2=L.filter(x=>!u.has(chave(x))&&x.m<=Math.max(T,15));if(!L2.length)return;P.ps[i]={...L2[0],ja:[...v,chave(P.ps[i])].slice(-8)};guarda();render()},
 vai(i){const p=P.ps[i];p.ini=Date.now();guarda();const k=p.k;
  if(p.ai!=null)return __salaIr(p.ci,p.ai);if(k==='anda')return go('simsl');
  if(k==='prova'||k==='sserr'||k.startsWith('ssm:')){go('simsl');return __pgPronto('simsl').then(()=>{if(__ss.estado().anda)return;return k==='prova'?__ss.prova():k==='sserr'?__ss.erros():__ss.mat(k.slice(4))})}
  if(k==='erros')return go('erros');if(k==='flash')return go('flash');go('questoes',{mat:C.foco,st:'nao'})},
 get P(){return P}};
let nasce=1;
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);if(page==='inicio'){const l=document.querySelector('.px-l');if(l&&nasce){nasce=0;l.classList.add('nasce')}}return o};
const st=document.createElement('style');st.textContent=`
.px{min-width:0}.px-h{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px;margin:12px 0 16px}.hm-topo .px-h h1{margin:0}
.px-t{display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(9,38,49,.72)}
.px-t button{min-height:40px;padding:0 14px;border:0;border-radius:999px;background:none;color:#dbe8eb;font:600 14.5px var(--ui);cursor:pointer;white-space:nowrap}
.px-t button:hover{background:rgba(255,255,255,.12)}.px-t .on,.px-t .on:hover{background:var(--ipe);color:#241b00}.px button:focus-visible{outline:3px solid var(--ipe);outline-offset:2px}
.px-tot{color:#fff;font:700 15px var(--ui);white-space:nowrap;padding:8px 14px;border-radius:999px;background:rgba(9,38,49,.72)}
.px-l{list-style:none;margin:0;padding:8px 14px;position:relative;border-radius:16px;background:rgba(9,38,49,.86)}
.px-l li{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr) auto auto;gap:4px 14px;align-items:center;padding:9px 0}
.px-l li+li::before{content:"";position:absolute;left:21px;top:-13px;height:26px;width:3px;border-radius:2px;background:rgba(255,255,255,.2)}
.px-c{--c:#7fb4d8;position:relative;z-index:1;width:44px;height:44px;border-radius:50%;border:2px solid var(--c);background:#16404c;color:var(--c);display:grid;place-items:center;cursor:pointer;padding:0;font-size:19px;transition:transform .15s}
.px-c svg{width:20px;height:20px}.px-c:active{transform:scale(.9)}.px-a .px-c{--c:#f0a27c}.px-q .px-c{--c:#8fc7e6}.px-r .px-c{--c:#9fd8a8}
.px-l .px-at .px-c{background:var(--c);color:#0e2a33}.px-l .ok .px-c{--c:#55b884;background:#55b884;color:#07281a}
.px *{text-shadow:none}.px-d{min-width:0;text-align:left}.px-d b{display:block;font-size:16.5px;line-height:1.3;color:#fff;overflow-wrap:anywhere}.px-d span{display:block;font-size:14px;line-height:1.4;color:#c3d6db}
.px-l .ok .px-d b{text-decoration:line-through;color:#a9c0c6}.px-l .ok .px-d span{display:none}
.px-l em{font-style:normal;font-size:14px;color:#c3d6db;white-space:nowrap;font-variant-numeric:tabular-nums}
.px-b{display:flex;align-items:center;gap:6px}.px-b .b{margin:0;min-height:44px}.px-l li:not(.px-at) .px-b .b{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}
.px-x{min-height:44px;padding:0 10px;border:0;background:none;color:#c3d6db;font:600 14px var(--ui);cursor:pointer;border-radius:10px}.px-x:hover{color:#fff;background:rgba(255,255,255,.1)}
.nasce li{animation:pxi .32s calc(var(--i)*55ms) both cubic-bezier(.2,.8,.3,1)}@keyframes pxi{from{opacity:0;transform:translateX(-14px)}}
@media(max-width:760px){.px-t{overflow-x:auto;scrollbar-width:none;max-width:100%}.px-t button{padding:0 12px}.px-l li{grid-template-columns:44px minmax(0,1fr) auto;align-items:start;padding:10px 0}.px-b{grid-column:2/-1;margin-top:6px}.px-l li+li::before{top:-14px;height:24px}.px-l{padding:6px 12px}.px-b .b{flex:0 1 auto}}
@media(prefers-reduced-motion:reduce){.nasce li{animation:none}.px-c{transition:none}}`;document.head.appendChild(st);
})();
