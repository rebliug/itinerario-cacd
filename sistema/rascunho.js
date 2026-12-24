/* Rascunho: folha para escrever com a caneta do tablet (ou com o dedo ou o mouse). As folhas ficam só neste aparelho.
   O tempo escrevendo é anotado em S.horas como presença (c:'pres'), de 5 em 5 minutos, e o horas.js usa isso como prova de estudo */
(function(){
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const DEV=ls.get('itinerario_dev')||(()=>{const d=Math.random().toString(36).slice(2);ls.set('itinerario_dev',d);return d})();
const CORES=['#1b1f24','#1557c0','#c0392b','#14804a'],W=1000,PENSA=90000; /* parou de escrever há até 90 s: ainda está pensando na conta */
let P=[[]],pg=Math.max(0,+ls.get('itinerario_rsc_pg')||0),cor=CORES[0],borr=false,temCaneta=ls.get('itinerario_rsc_pen')==='1',tr=null,pid=null,cv=null,cx=null,esc=1,dpr=1,ult=0,acum={},rel=null,trava=null,suja=false,pronta=false,lixo=[];
/* folhas guardadas no aparelho */
const banco=()=>new Promise((ok,no)=>{const r=indexedDB.open('itin-rascunho',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const le=async()=>{try{const d=await banco();return await new Promise(ok=>{const q=d.transaction('f').objectStore('f').get('p');q.onsuccess=()=>{ok(q.result||null);d.close()};q.onerror=()=>{ok(null);d.close()}})}catch(e){return null}};
const guarda=async()=>{if(!suja||!pronta)return;suja=false;try{const d=await banco(),t=d.transaction('f','readwrite');t.objectStore('f').put(P,'p');t.oncomplete=()=>d.close()}catch(e){}};
const larg=(t,p)=>t.b?26:2.2*(t.k?.55+p*1.1:1);
function traco(t,de){const p=t.p;if(!p.length)return;cx.save();cx.lineCap=cx.lineJoin='round';cx.globalCompositeOperation=t.b?'destination-out':'source-over';cx.strokeStyle=cx.fillStyle=t.c;
 if(p.length===1){cx.beginPath();cx.arc(p[0][0]*esc,p[0][1]*esc,larg(t,p[0][2])*dpr/2,0,7);cx.fill()}
 for(let i=Math.max(1,de||1);i<p.length;i++){const a=p[i-1],b=p[i],z=p[i-2]||a;cx.lineWidth=Math.max(.6,larg(t,(a[2]+b[2])/2)*dpr);cx.beginPath();cx.moveTo((z[0]+a[0])/2*esc,(z[1]+a[1])/2*esc);cx.quadraticCurveTo(a[0]*esc,a[1]*esc,(a[0]+b[0])/2*esc,(a[1]+b[1])/2*esc);if(i===p.length-1&&t.f)cx.lineTo(b[0]*esc,b[1]*esc);cx.stroke()}
 cx.restore()}
function redesenha(){if(!cx)return;cx.clearRect(0,0,cv.width,cv.height);for(const t of P[pg]||[])traco(t)}
function mede(){if(!cv)return;const q=cv.parentNode.getBoundingClientRect();dpr=Math.min(2.5,devicePixelRatio||1);cv.width=Math.round(q.width*dpr);cv.height=Math.round(q.height*dpr);esc=cv.width/W;redesenha()}
const ponto=e=>{const q=cv.getBoundingClientRect();return[Math.round((e.clientX-q.left)*dpr/esc*10)/10,Math.round((e.clientY-q.top)*dpr/esc*10)/10,Math.round((e.pressure||.5)*100)/100]};

/* ---------- presença ---------- */
const cinco=t=>{const x=new Date(t);return x.getHours()*12+Math.floor(x.getMinutes()/5)};
const chave=()=>'pr_'+hoje()+'_'+DEV;
function anota(){let n=0;for(const k in acum)n+=acum[k];if(n<1)return;const h=S.horas=S.horas||{},k=chave(),r=h[k]||(h[k]={c:'pres',d:hoje(),h5:{}});for(const j in acum)r.h5[j]=Math.min(300,Math.round((+r.h5[j]||0)+acum[j]));acum={};r.m=ls.get('itinerario_rsc_m');r.t=Date.now();window.__ghLento=true;try{save()}finally{window.__ghLento=false}}
const minutos=()=>{const r=(S.horas||{})[chave()];let s=0;if(r)for(const k in r.h5)s+=+r.h5[k]||0;for(const k in acum)s+=acum[k];return Math.floor(s/60)};
function relogio(){let u=Date.now(),g=u;clearInterval(rel);rel=setInterval(()=>{const ag=Date.now(),dt=Math.min(5000,ag-u)/1000;u=ag;if(!document.getElementById('rsc')){sai();return}
  const on=!document.hidden&&ult&&ag-ult<PENSA;if(on){const k=cinco(ag);acum[k]=(acum[k]||0)+dt}
  const e=document.getElementById('rscT');if(e){const m=minutos(),t=(on?'● ':'')+(m>=60?Math.floor(m/60)+'h'+String(m%60).padStart(2,'0'):m+' min');if(e.textContent!==t)e.textContent=t;e.classList.toggle('on',!!on)}
  if(ag-g>30000){g=ag;anota();guarda()}},1000)}
function sai(){clearInterval(rel);rel=null;anota();guarda();if(trava){try{trava.release()}catch(e){}trava=null}cv=cx=null;tr=null}
const acorda=async()=>{try{if(!trava&&navigator.wakeLock&&!document.hidden){trava=await navigator.wakeLock.request('screen');trava.onrelease=()=>{trava=null}}}catch(e){}};

/* ---------- caneta ---------- */
function liga(){cv.addEventListener('pointerdown',e=>{if(e.pointerType==='pen'&&!temCaneta){temCaneta=true;ls.set('itinerario_rsc_pen','1')}
   if(pid!=null||(e.pointerType==='touch'&&temCaneta)||(e.pointerType==='mouse'&&e.button))return;e.preventDefault();pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(x){}
   tr={c:cor,b:borr||(e.buttons&32)||(e.pointerType==='pen'&&(e.buttons&2))?1:0,k:e.pointerType==='pen'?1:0,p:[ponto(e)]};P[pg].push(tr);lixo=[];ult=Date.now();traco(tr);acorda()});
 cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid||!tr)return;const L=e.getCoalescedEvents?e.getCoalescedEvents():[],n=tr.p.length;for(const x of L.length?L:[e]){const q=ponto(x),a=tr.p[tr.p.length-1];if(Math.hypot(q[0]-a[0],q[1]-a[1])>=.8)tr.p.push(q)}if(tr.p.length>n)traco(tr,n);ult=Date.now()});
 const fim=e=>{if(e.pointerId!==pid)return;pid=null;if(tr){tr.f=1;if(tr.p.length>1)traco(tr,tr.p.length-1);if(e.type==='pointercancel'&&tr.p.length<4)P[pg].pop(),redesenha()}tr=null;suja=true;ult=Date.now();barra()};
 cv.addEventListener('pointerup',fim);cv.addEventListener('pointercancel',fim);
 for(const n of['touchstart','touchmove','contextmenu'])cv.addEventListener(n,e=>e.preventDefault(),{passive:false})}
function barra(){const b=document.getElementById('rscB');if(!b)return;const q=(k,v)=>{const e=b.querySelector(`[data-a="${k}"]`);if(e)v(e)};
 b.querySelectorAll('[data-c]').forEach(e=>e.setAttribute('aria-pressed',!borr&&e.dataset.c===cor));q('borr',e=>e.setAttribute('aria-pressed',borr));q('volta',e=>{e.disabled=!P[pg].length});q('refaz',e=>{e.disabled=!lixo.length});q('ant',e=>{e.disabled=!pg});q('n',e=>{e.textContent=(pg+1)+' / '+P.length});q('prox',e=>{e.textContent=pg<P.length-1?'›':'+';e.setAttribute('aria-label',pg<P.length-1?'Próxima folha':'Folha nova')})}
window.__rscA=(a,v)=>{const F=P[pg];if(a==='cor'){cor=v;borr=false}else if(a==='borr')borr=!borr;
 else if(a==='volta'){const t=F.pop();if(t)lixo.push(t);suja=true;redesenha()}else if(a==='refaz'){const t=lixo.pop();if(t)F.push(t);suja=true;redesenha()}
 else if(a==='limpa'){if(F.length&&confirm('Apagar tudo desta folha?')){P[pg]=[];lixo=[];if(P.length>1){P.splice(pg,1);pg=Math.min(pg,P.length-1)}suja=true;redesenha()}}
 else if(a==='pg'){if(v>0&&pg===P.length-1){if(!F.length)return;P.push([])}pg=Math.max(0,Math.min(P.length-1,pg+v));lixo=[];ls.set('itinerario_rsc_pg',String(pg));suja=true;redesenha()}
 else if(a==='mat')ls.set('itinerario_rsc_m',v);barra();ult=ult&&Date.now()};
window.__rscSai=()=>{sai();const e=document.getElementById('rsc');if(e)e.remove();if(history.length&&page==='rascunho')go('inicio')};
function pagina(){if(document.getElementById('rsc'))return; /* a sincronização redesenha a página: a folha aberta não pode sumir no meio da escrita */
 const m=ls.get('itinerario_rsc_m'),MT=[['','Matéria automática'],['MA','Matemática'],['RL','Raciocínio Lógico'],['EC','Economia'],['LP','Língua Portuguesa'],['RD','Redação'],['HB','História do Brasil'],['HM','História Mundial'],['GE','Geografia'],['PI','Política Internacional'],['DI','Direito'],['LG','Legislação'],['LI','Língua Inglesa'],['LF','Língua Francesa'],['LE','Língua Espanhola'],['IN','Informática']];
 app.innerHTML=`<div id="rsc"><div id="rscB"><button type="button" onclick="__rscSai()" aria-label="Sair">‹ Sair</button><span id="rscT" aria-label="Tempo de hoje"></span>
 <span class="rsc-g">${CORES.map((c,i)=>`<button type="button" class="rsc-c" data-c="${c}" style="--c:${c}" aria-label="Caneta ${['preta','azul','vermelha','verde'][i]}" onclick="__rscA('cor','${c}')"></button>`).join('')}<button type="button" data-a="borr" onclick="__rscA('borr')">Borracha</button></span>
 <span class="rsc-g"><button type="button" data-a="volta" aria-label="Desfazer" onclick="__rscA('volta')">↶</button><button type="button" data-a="refaz" aria-label="Refazer" onclick="__rscA('refaz')">↷</button><button type="button" aria-label="Apagar a folha" onclick="__rscA('limpa')">🗑</button></span>
 <span class="rsc-g"><button type="button" data-a="ant" aria-label="Folha anterior" onclick="__rscA('pg',-1)">‹</button><b data-a="n"></b><button type="button" data-a="prox" onclick="__rscA('pg',1)">›</button></span>
 <select aria-label="Matéria" onchange="__rscA('mat',this.value)">${MT.map(([k,n])=>`<option value="${k}"${k===m?' selected':''}>${n}</option>`).join('')}</select></div><div id="rscF"><canvas aria-label="Folha de rascunho"></canvas></div></div>`;
 cv=document.querySelector('#rscF canvas');cx=cv.getContext('2d',{desynchronized:true});ult=0;liga();mede();barra();relogio();acorda();
 if(!pronta)le().then(L=>{const novo=P[0]&&P[0].length?P[0]:null;if(Array.isArray(L)&&L.length)P=novo?[...L,novo]:L;pronta=true;pg=novo?P.length-1:Math.min(pg,P.length-1);redesenha();barra()})}
addEventListener('resize',()=>mede());
document.addEventListener('visibilitychange',()=>{if(!cv)return;if(document.hidden){anota();guarda()}else acorda()});addEventListener('pagehide',()=>{if(cv){anota();guarda()}});
const css=document.createElement('style');css.textContent=`#rsc{position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;background:#fff;color:#1b1f24;overscroll-behavior:none;-webkit-user-select:none;user-select:none}
#rscB{display:flex;align-items:center;gap:6px 14px;flex-wrap:wrap;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:#eef1f1;border-bottom:1px solid #cdd5d6}.rsc-g{display:flex;align-items:center;gap:4px}
#rscB button{min-width:44px;min-height:44px;padding:0 12px;border:1px solid #c3cccd;border-radius:12px;background:#fff;color:#1b1f24;font:600 16px/1 var(--ui);cursor:pointer}#rscB button:disabled{opacity:.35}#rscB button[aria-pressed=true]{border-color:#0f5f73;box-shadow:inset 0 0 0 2px #0f5f73}
#rscB .rsc-c{padding:0}#rscB .rsc-c::before{content:'';display:block;width:22px;height:22px;margin:auto;border-radius:50%;background:var(--c)}#rscB b{min-width:44px;text-align:center;font:600 15px/1 var(--ui)}
#rscB select{min-height:44px;max-width:210px;padding:0 10px;border:1px solid #c3cccd;border-radius:12px;background:#fff;color:#1b1f24;font:500 15px/1 var(--ui)}#rscT{font:650 15px/1 var(--ui);color:#5b6769;min-width:64px}#rscT.on{color:#14804a}
#rscF{flex:1;min-height:0;position:relative;background:#fff linear-gradient(#e8eef0 1px,transparent 1px) 0 0/100% 34px}#rscF canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}#rscF canvas:focus-visible{outline:none}`;document.head.appendChild(css);
window.EXTRA=Object.assign(window.EXTRA||{},{rascunho:pagina});
if(typeof DESC!=='undefined')DESC.rascunho='Folha para escrever com a caneta do tablet.';
})();
