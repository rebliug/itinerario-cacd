/* porta.js: pedidos para entrar nas notas. Quem recebe um link "com permissão" bate na porta, e o pedido aparece ao mesmo tempo em todos os aparelhos da pessoa,
   em qualquer página do site. O primeiro que responder resolve, e o cartão some dos outros. Só liga quando existe algum link desse tipo (S.porta). */
(function(){
const ls=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let SL=null,K=null,indo=null,cx=null;const AB=new Map(),FEITO=new Set();
const script=n=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=__arq(n);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)});
const chaves=async()=>window.__rede.chave(await window.__rede.deSemente(ls('itinerario_gh_gist'),'-porta'));
/* endereço que pede permissão; p = o que a pessoa pede: v (ler) ou e (ler e editar) */
window.__portaLink=async(id,p)=>{const k=await window.__rede.deSemente(ls('itinerario_gh_gist'),'-porta'),q=await window.__rede.chave(k);if(!S.porta||!S.porta.on){S.porta={on:1,t:Date.now()};save()}liga();return(window.__SITE||'https://rebliug.github.io/itinerario-cacd/')+'note.html#p.'+window.__rede.pkCurta(q)+'.'+k.ak+'.'+id+'.'+p};
/* a nota, direto do banco deste aparelho; se ainda não chegou aqui, busca o caderno */
const nota=async id=>{const le=()=>new Promise(ok=>{const r=indexedDB.open('itin-notas'+(window.__contaSuf||''));r.onupgradeneeded=()=>{r.transaction.abort()};r.onerror=()=>ok(null);r.onsuccess=()=>{const d=r.result;try{const q=d.transaction('n').objectStore('n').get(id);q.onsuccess=()=>{ok(q.result||null);d.close()};q.onerror=()=>{ok(null);d.close()}}catch(e){ok(null);d.close()}}});
 let n=await le();if(!n&&window.__noteCarga){try{await window.__noteCarga();await window.__nr.caderno()}catch(e){}for(let i=0;i<8&&!n;i++){n=await le();if(!n)await new Promise(r=>setTimeout(r,500))}}return n};
function liga(){if(indo||!ls('itinerario_gh_gist'))return indo;return indo=(async()=>{if(!window.__rede)await(window.__trazRede?window.__trazRede():script('rede.js'));K=await chaves();
 SL=await window.__rede.sala(K,{nome:()=>window.__eu&&__eu()||'Eu',ap:'',confere:true,chega:(m,p)=>{if(m.a==='quer'&&!p.ed)pedido(m.p);else if(m.a==='resp'&&p.ed)some(m.r.id,m.r)}});
 const R=new Set();for(const x of await SL.busca())if(x.d[0]==='r'){R.add(x.c.id);FEITO.add(x.c.id+x.c.t)}
 for(const x of await window.__rede.pedidos(K))if(!R.has(x.c.id)||![...FEITO].some(f=>f===x.c.id+x.c.t))pedido(x.c);
 SL.acompanha(x=>{if(x.d[0]==='r')some(x.c.id,x.c)})})().catch(e=>{console.warn('porta',e);indo=null})}
function some(id,r){if(r)FEITO.add(id+r.t);const c=AB.get(id);if(!c)return;AB.delete(id);c.classList.add('sai');setTimeout(()=>{c.remove();if(cx&&!cx.children.length){cx.remove();cx=null}},260)}
async function pedido(p){if(!p||!p.id||!p.n||!p.dh||FEITO.has(p.id+p.t)||AB.has(p.id))return;AB.set(p.id,document.createElement('div'));const n=await nota(p.n);if(!AB.has(p.id))return;if(!n||!n.k||!n.k.sk||n.dl){AB.delete(p.id);return}
 if(!cx){cx=document.createElement('div');cx.className='pt-cx';cx.setAttribute('aria-live','assertive');document.body.appendChild(cx)}
 const c=document.createElement('div'),nm=String(p.nm||'Alguém').slice(0,30),ini=nm.split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join('');c.className='pt-c';c.setAttribute('role','alertdialog');c.setAttribute('aria-label',nm+' quer entrar em uma nota');
 c.innerHTML=`<span class="pt-i" aria-hidden="true">${E(ini)}</span><p><b>${E(nm)}</b> quer ${p.p==='e'?'editar':'ler'} “${E(n.t)}”<small>${E(p.ap||'')}${p.lg?' · '+E(p.lg):''}</small></p><div class="pt-b"><button type="button" class="b" data-r="n">Recusar</button><button type="button" class="b${p.p==='e'?'':' p'}" data-r="v">Só ler</button><button type="button" class="b${p.p==='e'?' p':''}" data-r="e">Ler e editar</button></div>`;
 AB.set(p.id,c);cx.appendChild(c);c.onclick=async e=>{const b=e.target.closest('button');if(!b||c.classList.contains('indo'))return;c.classList.add('indo');try{await responde(p,n,b.dataset.r)}catch(x){console.warn('porta',x);c.classList.remove('indo')}};
 try{if(document.hidden&&window.Notification&&Notification.permission==='granted')new Notification(nm+' quer entrar na nota',{body:n.t,tag:p.id})}catch(e){}}
async function responde(p,n,q){const RD=window.__rede,r={id:p.id,t:p.t,ok:q==='n'?0:1};if(q!=='n'){const kk=await RD.chave(n.k);r.v=await RD.fechaEnv(p.dh,{t:n.t,ed:q==='e',k:q==='e'?{sk:n.k.sk,ak:n.k.ak}:{pk:RD.pkCurta(kk),ak:n.k.ak}})}
 SL.vivo({a:'resp',r});some(p.id,r);await SL.guarda('r.'+p.id,r);if(window.__nr)window.__nr.reg(q==='n'?'recusou':'permitiu',n,{q:p.nm,e:q==='e'})}
const st=document.createElement('style');st.textContent=`.pt-cx{position:fixed;right:18px;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);z-index:640;display:grid;gap:12px;width:min(390px,calc(100vw - 24px));visibility:visible}.pt-c{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px 13px;align-items:center;padding:16px;border-radius:20px;background:var(--card,#fff);color:var(--ink,#13232a);box-shadow:0 14px 44px rgba(8,28,36,.34);border:1px solid var(--line,#d6dddf);animation:ptE .42s cubic-bezier(.2,1.3,.35,1)}
.pt-c p{margin:0;font-size:15.5px;line-height:1.35}.pt-c small{display:block;margin-top:3px;color:var(--mut,#56676e);font-size:13px}.pt-i{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#e4572e;color:#fff;font-weight:750;font-size:17px;animation:ptT 1.1s .3s ease-in-out 2}.pt-b{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pt-b .b{min-height:44px;padding:0 6px}.pt-c.indo{opacity:.6;pointer-events:none}.pt-c.sai{animation:ptS .24s ease-in forwards}
@keyframes ptE{from{transform:translateY(26px) scale(.94);opacity:0}}@keyframes ptS{to{transform:translateX(40px);opacity:0}}@keyframes ptT{0%,100%{transform:none}25%{transform:rotate(-13deg)}75%{transform:rotate(13deg)}}@media(max-width:900px){.pt-cx{right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 82px)}}@media(max-width:620px){.pt-cx{left:12px;width:auto}}@media(prefers-reduced-motion:reduce){.pt-c,.pt-i{animation:none!important}}`;document.head.appendChild(st);
/* aparelho que ainda não sabia do link recebe o aviso pelo progresso */
const vê=()=>{if(!SL&&typeof S!=='undefined'&&S.porta&&S.porta.on)liga()};setTimeout(vê,2500);setInterval(vê,4000);
window.__porta={get abertos(){return[...AB.keys()]},liga};
})();
