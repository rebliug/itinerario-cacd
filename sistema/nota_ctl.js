/* Celular como barra de ferramentas: com a mesma nota aberta no celular e no tablet, o celular vira o painel da caneta.
   Os comandos andam pela sala cifrada da própria nota e só valem entre aparelhos da mesma pessoa. */
window.__nctl=(function(){
const I=window.__ntI,NR=window.__nr;if(!I||!NR||window.__conv)return null;
const CEL=Math.min(screen.width,screen.height)<600&&matchMedia('(pointer:coarse)').matches,ic=I.ic,E=I.E;
const manda=o=>{if(NR.SN)NR.SN.vivo(o,1)};

/* ---------- aparelho onde se escreve ---------- */
let quem='',ouviu=0,rel=0,ult='';
const estado=()=>{const C=I.C,l=I.lados();return{a:'ce',f:C.f,ci:C.cx?-1:C.ci,li:C.wx?-1:C.li,cs:C.cores,ls:C.largs.map(w=>Math.round(w*10)/10),mc:C.mc,lc:C.lc||'#ff2d2d',pg:I.N.pg||0,np:I.P.length,d:l[0]?1:0,r:l[1]?1:0}};
const conta=t=>{if(!I.N||!quem)return;const e=estado(),j=JSON.stringify(e);if(t||j!==ult){ult=j;manda(e)}};
function liga(p){quem=p.id;ouviu=Date.now();if(!rel){rel=setInterval(()=>{if(!I.N||Date.now()-ouviu>26000){desliga();return}conta()},250);barra(true)}conta(1)}
function desliga(){clearInterval(rel);rel=0;quem='';barra(false)}
/* com a barra no celular, a do tablet sai da frente e sobra mais folha */
function barra(on){const r=I.raiz;if(!r)return;r.classList.toggle('ctl',on);let e=r.querySelector('.nt-cta');if(on&&!e){e=I.cria('button','nt-cta',`${ic('ctl')}<span>Barra no celular</span><i aria-hidden="true">×</i>`);e.type='button';e.setAttribute('aria-label','Trazer a barra de volta');e.onclick=()=>{manda({a:'cm',k:'fim'});desliga()};r.appendChild(e)}else if(!on&&e)e.remove();requestAnimationFrame(()=>I.mede())}
const FER=['can','mar','bor','laco','las','txt'];
function faz(m){const C=I.C,N=I.N;if(!N)return;/* no meio de um traço, espera a caneta levantar */if(I.G){setTimeout(()=>faz(m),50);return}
 const v=m.v;I.fechaPop();if(m.k==='f'&&FER.includes(v)){I.ferr(v);I.barra()}
 else if(m.k==='c'&&C.cores[v]){C.ci=v;C.cx=null;if(!['can','txt','for'].includes(C.f))I.ferr('can');I.cfg();I.barra()}
 else if(m.k==='l'&&C.largs[v]){C.li=v;C.wx=null;I.cfg();I.barra()}
 else if(m.k==='des')I.desfaz();else if(m.k==='ref')I.refaz();else if(m.k==='enc')I.enche();
 else if(m.k==='pg')I.irPg((N.pg||0)+(v>0?1:-1));else if(m.k==='nov')I.novaPg((N.pg||0)+1);
 conta(1)}

/* ---------- celular ---------- */
let painel=null,alvo='',pulso=0,L=null,cai=0;
const outros=()=>NR.meus().filter(p=>p.ap&&p.ap!=='celular'&&p.ap!=='iPhone');
let some=0;
function gente(){const r=I.raiz;if(!r)return;/* o celular saiu da nota: a barra volta logo */if(quem&&!NR.meus().some(p=>p.id===quem)){clearTimeout(some);some=setTimeout(()=>{if(quem&&!NR.meus().some(p=>p.id===quem))desliga()},2500)}
 const o=outros();if(painel&&!o.length){clearTimeout(cai);cai=setTimeout(()=>{if(painel&&!outros().length)fecha()},6000)}
 if(!CEL)return;let b=r.querySelector('.nt-ctb');if(!o.length){if(b)b.remove();return}if(!b){b=I.cria('button','nt-b nt-ctb',ic('ctl'));b.type='button';b.setAttribute('aria-label','Usar o celular como barra de ferramentas');b.title='Usar como barra de ferramentas';b.onclick=e=>{e.stopPropagation();abre()};const t=r.querySelector('.nt-top [data-a=com]')||r.querySelector('.nt-top').lastElementChild;t.parentNode.insertBefore(b,t)}}
const pede=(k,v)=>{manda({a:'cm',k,v});try{navigator.vibrate&&navigator.vibrate(9)}catch(e){}};
function abre(){const o=outros();if(!o.length)return;alvo=o[0].ap||'outro aparelho';fecha();painel=I.cria('div','nt-ctl');painel.setAttribute('role','dialog');painel.setAttribute('aria-label','Barra de ferramentas');I.raiz.appendChild(painel);L=null;desenha();manda({a:'cm',k:'oi'});pulso=setInterval(()=>manda({a:'cm',k:'oi'}),8000);
 painel.addEventListener('pointerdown',e=>e.stopPropagation());painel.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,v=b.dataset.v;if(k==='x'){manda({a:'cm',k:'tchau'});fecha();return}
  /* responde na hora; o tablet confirma em seguida */if(L){if(k==='f')L.f=v;else if(k==='c'){L.ci=+v;if(!['can','txt','for'].includes(L.f))L.f='can'}else if(k==='l')L.li=+v;desenha()}pede(k,/^-?\d+$/.test(v||'')?+v:v)})}
function fecha(){clearInterval(pulso);pulso=0;if(painel)painel.remove();painel=null}
const NOM={can:'Caneta',mar:'Marca-texto',bor:'Borracha',laco:'Seleção',las:'Laser',txt:'Texto'};
function desenha(){if(!painel)return;const C=L,arco='conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)';
 painel.innerHTML=`<header><b>Barra do ${E(alvo)}</b><button type="button" data-k="x" aria-label="Fechar a barra">×</button></header>${!C?'<div class="espera" role="status"><i></i><i></i><i></i><p>Ligando…</p></div>':`
 <div class="nqc-f">${FER.map(k=>`<button type="button" data-k="f" data-v="${k}" aria-pressed="${C.f===k}" style="--t:${k==='mar'?C.mc:k==='las'?'#ff2d2d':C.cs[Math.max(0,C.ci)]};--lz:${C.lc==='arco'?'#ff2d2d':C.lc};--lb:${C.lc==='arco'?arco:C.lc}">${ic(k)}<span>${NOM[k]}</span></button>`).join('')}</div>
 <div class="nqc-c">${C.cs.map((c,i)=>`<button type="button" data-k="c" data-v="${i}" style="--c:${E(c)}" aria-label="Cor ${i+1}" aria-pressed="${C.ci===i}"></button>`).join('')}</div>
 <div class="nqc-l">${C.ls.map((w,i)=>`<button type="button" data-k="l" data-v="${i}" aria-label="Espessura ${i+1}" aria-pressed="${C.li===i}"><i style="height:${Math.max(3,Math.min(22,w*1.7)).toFixed(1)}px"></i></button>`).join('')}</div>
 <div class="nqc-u"><button type="button" data-k="des"${C.d?'':' disabled'}>${ic('des')}<span>Desfazer</span></button><button type="button" data-k="ref"${C.r?'':' disabled'}>${ic('ref')}<span>Refazer</span></button></div>
 <div class="nqc-p"><button type="button" data-k="pg" data-v="-1" aria-label="Página anterior"${C.pg>0?'':' disabled'}>‹</button><b>${C.pg+1} de ${C.np}</b><button type="button" data-k="pg" data-v="1" aria-label="Próxima página"${C.pg<C.np-1?'':' disabled'}>›</button><button type="button" data-k="nov">Página nova</button><button type="button" data-k="enc">Preencher</button></div>`}`}
/* o que chega: comandos no tablet, situação no celular */
function veio(m,p){if(m.a==='ce'){if(!painel)return;if(p.ap)alvo=p.ap;L=m;desenha();return}
 if(m.k==='fim'){if(painel){fecha();I.aviso('A barra voltou para o outro aparelho')}return}
 if(m.k==='tchau'){if(p.id===quem)desliga();return}if(m.k==='oi'){liga(p);return}if(p.id!==quem)liga(p);ouviu=Date.now();faz(m)}

const st=document.createElement('style');st.textContent=`
#rsc.ctl .nt-bar{display:none}
:root #rsc .nt-cta{position:absolute;right:calc(env(safe-area-inset-right,0px) + 14px);bottom:calc(env(safe-area-inset-bottom,0px) + 14px);z-index:30;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 12px;border:0;border-radius:999px;background:#22292e;color:#fff;font:600 14px/1 var(--ui);box-shadow:0 4px 16px rgba(0,0,0,.28);cursor:pointer}.nt-cta svg{width:20px;height:20px}.nt-cta i{font-style:normal;font-size:20px;opacity:.75}
.nt-ctl{position:absolute;inset:0;z-index:60;display:flex;flex-direction:column;gap:16px;padding:calc(env(safe-area-inset-top,0px) + 10px) 16px calc(env(safe-area-inset-bottom,0px) + 16px);--acc:#0f6273;--acc2:#dcecef;background:#eceeee;color:#14262b;overflow:auto;touch-action:manipulation;-webkit-user-select:none;user-select:none}
.nt-ctl header{display:flex;align-items:center;justify-content:space-between;font-size:18px}
:root .nt-ctl button{border:1px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);font:600 14px/1.2 var(--ui);cursor:pointer;-webkit-tap-highlight-color:transparent}.nt-ctl button:active{transform:scale(.97)}.nt-ctl button:disabled{opacity:.35}
:root .nt-ctl header button{width:48px;height:48px;border:0;background:none;font-size:28px;font-weight:400}
.nqc-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;flex:1 1 200px;min-height:176px;max-height:300px}.nqc-f button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px 4px}.nqc-f svg{width:34px;height:34px}:root .nt-ctl .nqc-f button[aria-pressed=true]{border-color:var(--acc);background:var(--acc2);box-shadow:inset 0 0 0 2px var(--acc)}
.nqc-c{display:grid;grid-template-columns:repeat(auto-fit,minmax(52px,1fr));gap:10px;justify-items:center}:root .nt-ctl .nqc-c button{width:52px;height:52px;border-radius:50%;background:var(--c);border:1px solid rgba(0,0,0,.18)}:root .nt-ctl .nqc-c button[aria-pressed=true]{box-shadow:0 0 0 3px #eceeee,0 0 0 6px var(--acc)}
.nqc-l{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:10px}.nqc-l button{height:54px;display:grid;place-items:center;padding:0 16px}.nqc-l i{display:block;width:100%;border-radius:99px;background:currentColor}:root .nt-ctl .nqc-l button[aria-pressed=true]{border-color:var(--acc);background:var(--acc2);box-shadow:inset 0 0 0 2px var(--acc)}
.nqc-u{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nqc-u button{display:flex;align-items:center;justify-content:center;gap:10px;height:62px;font-size:16px!important}.nqc-u svg{width:26px;height:26px}
.nqc-p{display:grid;grid-template-columns:56px minmax(0,1fr) 56px;gap:10px;align-items:center;text-align:center}.nqc-p button{height:54px}.nqc-p [data-k=pg]{font-size:26px!important}.nqc-p b{font-size:16px;font-variant-numeric:tabular-nums}.nqc-p [data-k=nov]{grid-column:1/3}.nqc-p [data-k=enc]{grid-column:3/4;font-size:0!important;position:relative}.nqc-p [data-k=enc]::after{content:'↔';font-size:22px}
@media(orientation:landscape) and (max-height:520px){.nt-ctl{display:grid;grid-template-columns:1.2fr 1fr;grid-auto-rows:min-content;gap:10px 16px}.nt-ctl header{grid-column:1/3}.nqc-f{grid-row:2/6;max-height:none}}`;document.head.appendChild(st);
gente();
return{veio,gente,abre,get ligado(){return quem},get painel(){return painel}};
})();
