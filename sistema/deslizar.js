/* Modo deslizar: questões Certo/Errado uma por vez, no estilo Tinder, feito para o celular.
   Arrastar para a direita = Certo, para a esquerda = Errado. Tocar no texto mostra o ajuste do tamanho da letra. */
(function(){
const LS='itinerario_dz',LF='itinerario_dz_fs';
const ler=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const grava=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const CF=Object.assign({banco:'cacd',mat:'',st:'nao',n:20},ler(LS,{}));
let FS=Math.max(14,Math.min(32,+ler(LF,18)||18));
let R=null,chute=false,barra=false,anda=false;
const LT={C:'Certo',E:'Errado'};
const chave=s=>window.__materiaChave?window.__materiaChave(s):String(s).toLowerCase();
const calmo=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* junta as linhas quebradas no meio da frase dos textos das provas */
const arruma=t=>String(t||'').replace(/([^.!?:;”"\)])\n(?=[a-zà-úç(“"—–\-])/g,'$1 ');
const embaralha=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- bancos ---------- */
const inst=()=>{const o=window.INST||{};return window.__privOk&&Array.isArray(o.q)&&o.q.length?o:null};
function itens(banco){
 if(banco==='inst'){const o=inst();if(!o)return[];const P=o.p||[];
  return o.q.filter(x=>!x.d&&(x.g==='C'||x.g==='E')).map(x=>({id:x.id,b:'inst',m:x.m,g:x.g,t:x.t,txt:x.x!=null?(P[x.x]||''):'',ex:x.e||'',rv:!!x.rv,meta:'Instituto · questão '+x.n}))}
 return Q.filter(q=>q.g==='C'||q.g==='E').map(q=>({id:q.id,b:'cacd',m:q.materia,g:q.g,t:q.t,txt:arruma(BL[q.b]||''),ex:q.c||'',meta:`CACD ${q.ano} · ${q.turno} · ${q.ref}`}))}
function resp(x){if(x.b==='inst'){const r=S.inst&&S.inst[x.id];return r?{r,ok:r===x.g}:null}const r=S.resp[x.id];return r?{r:r.r,ok:r.ok}:null}
const filtra=L=>L.filter(x=>(!CF.mat||x.m===CF.mat)&&(CF.st==='tudo'||(CF.st==='nao'?!resp(x):!!(resp(x)&&resp(x).ok===false))));

/* ---------- telas ---------- */
const op=(v,t,sel)=>`<option value="${esc(v)}"${String(v)===String(sel)?' selected':''}>${esc(t)}</option>`;
function inicio(){
 if(CF.banco==='inst'&&!inst())CF.banco='cacd';
 const L=itens(CF.banco),mats=[...new Set(L.map(x=>x.m))].sort((a,b)=>a.localeCompare(b,'pt'));
 if(CF.mat&&!mats.includes(CF.mat))CF.mat='';
 const f=window.__fraca&&window.__fraca(),sug=f&&mats.find(m=>chave(m)===chave(f.mat)),n=filtra(L).length;
 app.innerHTML=`<div class="dz dz-ini"><h1>Modo deslizar</h1>
 <p class="sub">Uma questão por vez. Arraste o cartão: <b>para a direita é Certo</b>, <b>para a esquerda é Errado</b>.</p>
 <div class="card dz-cfg">
  <label>Banco<select onchange="__dzCfg('banco',this.value)">${op('cacd','Provas do CACD',CF.banco)}${inst()?op('inst','Questões do Instituto',CF.banco):''}</select></label>
  ${inst()?'':'<p class="sub dz-obs">Para usar os simulados do Instituto, abra a aba Instituto uma vez.</p>'}
  <label>Matéria<select onchange="__dzCfg('mat',this.value)">${op('','Todas',CF.mat)}${mats.map(m=>op(m,m,CF.mat)).join('')}</select></label>
  ${sug&&CF.mat!==sug?`<button type="button" class="b dz-sug" onclick="__dzCfg('mat',this.dataset.m)" data-m="${esc(sug)}">Sugestão: ${esc(sug)}, sua matéria mais fraca</button>`:''}
  <label>Quais questões<select onchange="__dzCfg('st',this.value)">${op('nao','Só as que nunca respondi',CF.st)}${op('err','Só as que errei',CF.st)}${op('tudo','Todas',CF.st)}</select></label>
  <label>Quantas por rodada<select onchange="__dzCfg('n',this.value)">${op(10,'10',CF.n)}${op(20,'20',CF.n)}${op(30,'30',CF.n)}${op(0,'Todas',CF.n)}</select></label>
  <p class="sub dz-obs">${n?`${n} ${n===1?'questão':'questões'} com esse filtro.`:'Nenhuma questão com esse filtro. Troque a matéria ou escolha “Todas”.'}</p>
  <button type="button" class="b p dz-go"${n?'':' disabled'} onclick="__dzComeca()">Começar</button>
 </div></div>`}

function topo(){const tot=R.L.length;
 return`<div class="dz-topo"><button type="button" class="b" onclick="__dzSair()">‹ Sair</button><div class="meter"><i style="width:${Math.round(R.i/tot*100)}%"></i></div><span class="dz-n">${Math.min(R.i+1,tot)} de ${tot}</span></div>`}
function fonte(){return`<div class="dz-fonte${barra?' on':''}" role="group" aria-label="Tamanho da letra"><span>Letra</span>
 <button type="button" class="b" onclick="__dzFonte(-2)" aria-label="Diminuir a letra">A−</button><output>${FS}</output>
 <button type="button" class="b" onclick="__dzFonte(2)" aria-label="Aumentar a letra">A+</button>
 <button type="button" class="b" onclick="__dzBarra(false)" aria-label="Fechar ajuste da letra">✕</button></div>`}
function cartao(){const x=R.L[R.i];
 app.innerHTML=`<div class="dz" style="--dz-fs:${FS}px">${topo()}
 <article class="dz-carta" id="dzCarta" aria-label="Questão ${R.i+1} de ${R.L.length}">
  <span class="dz-selo dz-c" aria-hidden="true">Certo ✓</span><span class="dz-selo dz-e" aria-hidden="true">✗ Errado</span>
  <div class="meta"><span class="tag">${esc(x.m)}</span><span>${esc(x.meta)}</span></div>
  ${x.txt?`<details class="dz-texto"${R.abre?' open':''} ontoggle="__dzTexto(this.open)"><summary>📖 Texto da questão</summary><div class="dz-ler dz-base">${esc(x.txt)}</div></details>`:''}
  <div class="dz-ler dz-item">${esc(x.t)}</div>
  <p class="dz-dica">Toque no texto para mudar o tamanho da letra.</p>
 </article>
 <div class="dz-rodape">${fonte()}
  <div class="dz-acoes"><button type="button" class="b dz-bt dz-bt-e" onclick="__dzResp('E')">✗ Errado</button>
  ${x.b==='cacd'?`<button type="button" class="b dz-chute${chute?' on':''}" aria-pressed="${chute}" onclick="__dzChute(this)">🤔 Chute</button>`:'<span></span>'}
  <button type="button" class="b dz-bt dz-bt-c" onclick="__dzResp('C')">Certo ✓</button></div>
  <button type="button" class="dz-pular" onclick="__dzPula()">Pular esta questão</button></div></div>`;
 liga(document.getElementById('dzCarta'),false)}
function retorno(){const x=R.L[R.i],u=R.res[R.res.length-1];
 app.innerHTML=`<div class="dz" style="--dz-fs:${FS}px">${topo()}
 <article class="dz-carta dz-fb ${u.ok?'ok':'bad'}" id="dzCarta" aria-live="polite">
  <div class="dz-veredito">${u.ok?'✅ Você acertou':'❌ Você errou'}</div>
  <p class="dz-gab">Você marcou <b>${LT[u.r]}</b>${u.chute?' (chute)':''}. Gabarito: <b>${LT[x.g]}</b>.</p>
  ${x.rv?'<p class="dz-aviso">⚠️ O gabarito desta matéria está em revisão. Confie mais na explicação.</p>':''}
  <div class="dz-ler dz-item dz-mini">${esc(x.t)}</div>
  ${x.ex?`<div class="dz-ex"><b>Explicação</b><div class="dz-ler">${esc(x.ex)}</div></div>`:'<p class="sub">Esta questão ainda não tem explicação escrita.</p>'}
  <p class="dz-dica">Arraste para qualquer lado ou toque em Próxima.</p>
 </article>
 <div class="dz-rodape">${fonte()}<div class="dz-acoes dz-acoes2"><button type="button" class="b" onclick="__dzDesfaz()">↩ Desfazer</button>
 <button type="button" class="b p dz-prox" onclick="__dzProx()">${R.i+1<R.L.length?'Próxima ›':'Ver resultado ›'}</button></div></div></div>`;
 liga(document.getElementById('dzCarta'),true)}
function fim(){const n=R.res.length,ok=R.res.filter(r=>r.ok).length,er=R.res.filter(r=>!r.ok).length,pul=R.L.length-n;
 app.innerHTML=`<div class="dz dz-fim"><h1>Rodada concluída</h1><div class="card">
 <p class="dz-placar">${n?`<b>${ok}</b> de ${n} certas (${Math.round(ok/n*100)}%)`:'Nenhuma questão respondida.'}</p>
 ${pul>0?`<p class="sub">${pul} ${pul===1?'questão pulada':'questões puladas'}.</p>`:''}
 <div class="bar" style="margin:0">${er?`<button type="button" class="b p" onclick="__dzRevisa()">Refazer as ${er} que errei</button>`:''}
 <button type="button" class="b${er?'':' p'}" onclick="__dzNova()">Nova rodada</button><button type="button" class="b" onclick="go('inicio')">Voltar ao Painel</button></div></div></div>`}
function pagina(){if(!R)return inicio();if(R.fase==='q'&&R.i>=R.L.length)R.fase='fim';
 if(R.fase==='fim')return fim();if(R.fase==='fb')return retorno();return cartao()}

/* ---------- gesto de arrastar ---------- */
function liga(el,fb){if(!el)return;let ativo=false,x0=0,y0=0,dx=0,arr=false,dec=false;
 const sC=el.querySelector('.dz-c'),sE=el.querySelector('.dz-e');
 const selos=a=>{if(sC)sC.style.opacity=dx>0?a:0;if(sE)sE.style.opacity=dx<0?a:0};
 const volta=()=>{el.classList.remove('arrasta');el.classList.add('volta');el.style.transform='';selos(0);setTimeout(()=>el.classList.remove('volta'),260)};
 const ini=(x,y,t)=>{if(anda||t.closest('button,summary,a,select,input,textarea,output'))return false;if(ativo&&arr)volta();ativo=true;x0=x;y0=y;dx=0;arr=false;dec=false;return true};
 /* devolve true quando o gesto é horizontal (aí a página não deve rolar) */
 const move=(x,y)=>{if(!ativo)return false;const mx=x-x0,my=y-y0;
  if(!dec){if(Math.abs(mx)<8&&Math.abs(my)<8)return false;dec=true;
   if(Math.abs(mx)>Math.abs(my)){arr=true;el.classList.add('arrasta');try{getSelection().removeAllRanges()}catch(e){}}else{ativo=false;return false}}
  if(!arr)return false;dx=mx;el.style.transform=`translateX(${dx}px) rotate(${dx/26}deg)`;if(!fb)selos(Math.min(1,Math.abs(dx)/110));return true};
 const fim=t=>{if(!ativo)return;ativo=false;
  if(!arr){if(!dec&&t&&t.closest&&t.closest('.dz-ler'))__dzBarra(!barra);return}
  arr=false;const lim=Math.min(100,el.offsetWidth*.25);
  if(Math.abs(dx)<lim)return volta();
  const d=dx>0?1:-1;anda=true;el.classList.remove('arrasta');el.classList.add('sai');el.style.transform=`translateX(${d*innerWidth*1.1}px) rotate(${d*20}deg)`;
  setTimeout(()=>{anda=false;fb?__dzProx():grava1(d>0?'C':'E')},calmo()?0:200)};
 const cancela=()=>{if(!ativo)return;ativo=false;if(arr){arr=false;volta()}};
 el.style.touchAction='pan-y';
 if('ontouchstart' in window){ /* iPhone/Android: eventos de toque, que o Safari entrega sem cancelar */
  el.addEventListener('touchstart',e=>{if(e.touches.length>1){cancela();return}const t=e.touches[0];ini(t.clientX,t.clientY,e.target)},{passive:true});
  el.addEventListener('touchmove',e=>{const t=e.touches[0];if(move(t.clientX,t.clientY)&&e.cancelable)e.preventDefault()},{passive:false});
  el.addEventListener('touchend',e=>fim(e.target));
  el.addEventListener('touchcancel',cancela);
 }else{
  let pid=null;
  el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(ini(e.clientX,e.clientY,e.target))pid=e.pointerId});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;if(move(e.clientX,e.clientY)){try{el.setPointerCapture(pid)}catch(x){}}});
  el.addEventListener('pointerup',e=>{if(e.pointerId!==pid)return;pid=null;fim(e.target)});
  el.addEventListener('pointercancel',e=>{if(e.pointerId!==pid)return;pid=null;cancela()});
 }}

/* ---------- ações ---------- */
function grava1(r){if(!R||R.fase!=='q')return;const x=R.L[R.i],ok=r===x.g;let u;
 if(x.b==='cacd'){const prev=S.resp[x.id]?JSON.parse(JSON.stringify(S.resp[x.id])):null;marca(x.id,r,chute);u={id:x.id,r,ok,chute,t:S.resp[x.id].t,prev}}
 else{S.inst=S.inst||{};const prev=S.inst[x.id],T=Date.now();S.inst[x.id]=r;const mc=window.__matCod?__matCod(x.m):'';S.hist.push(mc?[T,ok?1:0,mc]:[T,ok?1:0]);if(!S.dias.includes(hoje()))S.dias.push(hoje());save();u={id:x.id,r,ok,t:T,prev}}
 R.res.push(u);R.fase='fb';chute=false;try{side()}catch(e){}render();scrollTo(0,0)}
window.__dzResp=r=>{if(anda||!R||R.fase!=='q')return;const el=document.getElementById('dzCarta');
 if(!el||calmo())return grava1(r);const d=r==='C'?1:-1;anda=true;el.classList.add('sai');el.style.transform=`translateX(${d*innerWidth*1.1}px) rotate(${d*20}deg)`;
 const s=el.querySelector(d>0?'.dz-c':'.dz-e');if(s)s.style.opacity=1;setTimeout(()=>{anda=false;grava1(r)},200)};
window.__dzDesfaz=()=>{if(!R||R.fase!=='fb')return;const u=R.res.pop(),x=R.L[R.i],i=S.hist.findIndex(h=>h[0]===u.t);if(i>=0)S.hist.splice(i,1);
 if(x.b==='cacd'){if(u.prev)S.resp[x.id]=u.prev;else delete S.resp[x.id]}else{if(u.prev)S.inst[x.id]=u.prev;else delete S.inst[x.id]}
 save();try{side()}catch(e){}R.fase='q';render()};
window.__dzProx=()=>{if(!R||R.fase!=='fb'||anda)return;R.i++;R.fase=R.i>=R.L.length?'fim':'q';render();scrollTo(0,0)};
window.__dzPula=()=>{if(!R||R.fase!=='q'||anda)return;R.i++;if(R.i>=R.L.length)R.fase='fim';chute=false;render();scrollTo(0,0)};
window.__dzComeca=ids=>{const L=itens(CF.banco);let c=ids?L.filter(x=>ids.includes(x.id)):filtra(L);embaralha(c);if(!ids&&+CF.n)c=c.slice(0,+CF.n);
 if(!c.length)return render();R={L:c,i:0,res:[],fase:'q',abre:R?R.abre:false};chute=false;render();scrollTo(0,0)};
window.__dzRevisa=()=>{if(!R)return;const ids=R.res.filter(r=>!r.ok).map(r=>r.id);__dzComeca(ids)};
window.__dzNova=()=>{R=null;render();scrollTo(0,0)};
window.__dzSair=()=>{R=null;render();scrollTo(0,0)};
window.__dzCfg=(k,v)=>{CF[k]=k==='n'?+v:v;if(k==='banco')CF.mat='';grava(LS,CF);render()};
window.__dzChute=b=>{chute=!chute;if(b){b.classList.toggle('on',chute);b.setAttribute('aria-pressed',chute)}};
window.__dzTexto=v=>{if(R)R.abre=v};
window.__dzFonte=d=>{FS=Math.max(14,Math.min(32,FS+d));grava(LF,FS);const z=document.querySelector('.dz');if(z)z.style.setProperty('--dz-fs',FS+'px');
 const o=document.querySelector('.dz-fonte output');if(o)o.textContent=FS};
window.__dzBarra=v=>{barra=!!v;const b=document.querySelector('.dz-fonte');if(b)b.classList.toggle('on',barra)};
window.__dzDe=b=>{CF.banco=b==='inst'?'inst':'cacd';CF.mat='';grava(LS,CF);R=null;go('deslizar')};

/* setas do teclado no computador: → Certo, ← Errado; na explicação, qualquer seta passa para a próxima */
document.addEventListener('keydown',e=>{if(typeof page==='undefined'||page!=='deslizar'||!R||e.altKey||e.ctrlKey||e.metaKey)return;
 const t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT|BUTTON|SUMMARY)$/.test(t.tagName))return;
 if(R.fase==='q'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();__dzResp(e.key==='ArrowRight'?'C':'E')}
 else if(R.fase==='fb'&&(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.key==='Enter')){e.preventDefault();__dzProx()}});

/* os simulados do Instituto abriram depois: atualiza a tela inicial */
const ir=window.__instRecarrega;window.__instRecarrega=function(){if(ir)ir.apply(this,arguments);if(typeof page!=='undefined'&&page==='deslizar'&&!R)setTimeout(render,0)};

/* atalho nas telas de questões */
const r0=window.render;window.render=function(){const r=r0.apply(this,arguments);try{atalho()}catch(e){}return r};
function atalho(){if(page!=='questoes'&&page!=='inst')return;const ap=document.getElementById('app');if(!ap||document.getElementById('dzAtalho'))return;
 const b=document.createElement('button');b.type='button';b.id='dzAtalho';b.className='b dz-atalho';b.textContent='👆 Modo deslizar';b.onclick=()=>__dzDe(page);
 const h=ap.querySelector('h1');if(h)h.after(b);else ap.prepend(b)}

if(typeof DESC!=='undefined')DESC.deslizar='Uma questão por vez: arraste para a direita se for Certo, para a esquerda se for Errado.';
window.EXTRA=Object.assign(window.EXTRA||{},{deslizar:pagina});
})();
