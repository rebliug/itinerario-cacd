/* Simulado Solidário e links das aulas: ficam criptografados no site e abrem com a senha */
(function(){
const PK='itinerario_priv',ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
window.__privOk=false;let carregando=null,ruim='';
/* links novos das aulas em tempo real: o PC publica sistema/links.dat e o site confere sozinho */
let chaveLinks='',ultimo='',lendo=false;
async function atualiza(){if(!chaveLinks||lendo||!window.__privOk||document.hidden)return;lendo=true;
 try{const r=await fetch('sistema/links.dat?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const b=new Uint8Array(await r.arrayBuffer());
  const marca=b.length+':'+String(b.slice(4,16));if(marca===ultimo||String.fromCharCode(...b.slice(0,4))!=='ICL1')return;
  const k=await crypto.subtle.importKey('raw',Uint8Array.from(atob(chaveLinks),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
  const L=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(4,16)},k,b.slice(16))));ultimo=marca;
  let n=0;for(const c of window.AULAS_INST||[])for(const a of c.aulas||[]){const m=/^https:\/\/www\.grancursosonline\.com\.br\/aluno\/.*\/v\/([^\/?#]+)$/.exec(a.u||'');if(!m)continue;const g=decodeURIComponent(m[1]);if(/^https:\/\/youtu\.be\/[\w-]{11}$/.test(L[g]||'')){a.g=g;a.u=L[g];n++}}
  if(!n)return;window.__aulasZera&&__aulasZera();
  /* não redesenha em cima de um vídeo tocando nem de quem está digitando */
  const f=document.activeElement;if((page==='aulas'||page==='inicio')&&!document.querySelector('#salaFr,#ytPlayer')&&!(f&&f.tagName==='INPUT'&&f.type!=='checkbox')){const y=scrollY;render();scrollTo(0,y)}
 }catch(e){}finally{lendo=false}}
window.__linksAtualiza=atualiza;
/* o mesmo, para arquivo inteiro (PDF das aulas) */
window.__privAbre=async bf=>{const b=new Uint8Array(bf);if(!chaveLinks||String.fromCharCode(...b.slice(0,4))!=='ICL1')throw new Error('chave');const k=await crypto.subtle.importKey('raw',Uint8Array.from(atob(chaveLinks),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);return crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(4,16)},k,b.slice(16))};
/* outros arquivos protegidos com a mesma chave (questões de São Luís) */
window.__privTraz=async n=>{const r=await fetch(__arq(n));if(!r.ok)throw new Error(n);const b=new Uint8Array(await r.arrayBuffer());if(!chaveLinks||String.fromCharCode(...b.slice(0,4))!=='ICL1')throw new Error('chave');
 const k=await crypto.subtle.importKey('raw',Uint8Array.from(atob(chaveLinks),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(4,16)},k,b.slice(16));return JSON.parse(await new Response(new Response(pt).body.pipeThrough(new DecompressionStream('gzip'))).text())};setInterval(atualiza,60000);document.addEventListener('visibilitychange',atualiza);
/* a chave tirada da senha fica guardada neste aparelho (não dá para copiar nem ler), para não refazer a conta pesada a cada abertura */
const banco=()=>new Promise((ok,no)=>{const r=indexedDB.open('itin-chave',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const kPega=async id=>{try{const d=await banco();return await new Promise(ok=>{const q=d.transaction('k').objectStore('k').get(id);q.onsuccess=()=>{ok(q.result||null);d.close()};q.onerror=()=>{ok(null);d.close()}})}catch(e){return null}};
const kPoe=async(id,k)=>{try{const d=await banco(),t=d.transaction('k','readwrite'),o=t.objectStore('k');o.clear();o.put(k,id);t.oncomplete=()=>d.close()}catch(e){}};
async function abre(senha){const r=await fetch(__arq('privado.dat'));if(!r.ok)throw new Error('arquivo');
 const b=new Uint8Array(await r.arrayBuffer());if(String.fromCharCode(...b.slice(0,4))!=='ICP1')throw new Error('formato');
 const salt=b.slice(4,20),iv=b.slice(20,32),ct=b.slice(32);
 const sb=new TextEncoder().encode(norm(senha)),id=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new Uint8Array([...salt,...sb])))].join('.');
 let pt=null;const kg=await kPega(id);if(kg)try{pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},kg,ct)}catch(e){}
 if(!pt){const km=await crypto.subtle.importKey('raw',sb,'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
  try{pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},k,ct)}catch(e){const er=new Error('senha');er.senha=true;throw er}
  kPoe(id,k)}
 const txt=await new Response(new Response(pt).body.pipeThrough(new DecompressionStream('gzip'))).text();const o=JSON.parse(txt);
 window.SSOL=o.ssol||[];window.INST=o.inst||{};window.__instRecarrega&&window.__instRecarrega();window.YT=o.yt||{};window.YT_EXTRA=o.ytx||{};window.AULAS_INST=o.ai||[];window.YT_CANAL=o.canal||[];window.AGENDA_INST=o.ag||null;window.__privOk=true;chaveLinks=o.lk||'';ultimo='';setTimeout(atualiza,300);
 window.__ssolRecarrega&&window.__ssolRecarrega()}
/* telas que mudam quando as aulas ficam disponíveis; não redesenha em cima de quem está digitando ou vendo aula */
const redesenha=()=>{const f=document.activeElement;if(window.__arranque||!(TIT[page]||page==='inicio'||page==='horas')||document.querySelector('#salaFr,#ytPlayer')||(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox'&&f.id!=='pvS'))return;const y=scrollY;render();if(Math.abs(scrollY-y)>1)scrollTo(0,y)};
const X=window.EXTRA=window.EXTRA||{},orig={ssol:X.ssol,aulas:X.aulas,inst:X.inst,aovivo:X.aovivo,materiais:X.materiais,slmb:X.slmb},TIT={ssol:'Simulado Solidário',aulas:'Minhas aulas',inst:'Questões do Instituto',aovivo:'Aulas ao vivo',materiais:'Materiais em PDF',slmb:'São Luís de Montes Belos'};
function tranca(k){/* com a senha já guardada neste aparelho não há o que pedir: só espera abrir */
 if(carregando){app.innerHTML=`<h1>${TIT[k]}</h1><style>@keyframes pvesp{to{opacity:1}}</style><div class="sub" id="pvE" style="opacity:0;animation:pvesp .3s 1.5s forwards">Abrindo…</div>`;return}
 app.innerHTML=`<h1>${TIT[k]}</h1><div class="card" style="max-width:460px;display:flex;flex-direction:column;gap:10px">
 <div>🔒 Protegido por senha</div>
 <input id="pvS" type="password" placeholder="Senha" autocomplete="off" style="width:100%" onkeydown="if(event.key==='Enter')__pvAbre()">
 <button class="b p" id="pvB" onclick="__pvAbre()">Abrir</button><div id="pvM" class="sub" style="margin:0"></div></div>`;}
const lembra=v=>{ls.set(PK,v);try{if(S._pv!==v){S._pv=v;save()}}catch(e){}};
function tenta(){const sv=ls.get(PK)||(typeof S!=='undefined'&&S&&S._pv)||'';if(!sv||carregando||window.__privOk||sv===ruim)return;
 carregando=abre(sv).then(()=>lembra(sv)).catch(e=>{if(e&&e.senha){ruim=sv;if(ls.get(PK)===sv)ls.set(PK,'')}})
  .finally(()=>{carregando=null;redesenha()});window.__privCarga=carregando}
for(const k of ['ssol','aulas','inst','aovivo','materiais','slmb'])if(orig[k])X[k]=function(){if(window.__privOk)return orig[k].apply(this,arguments);tenta();tranca(k)};
window.__pvAbre=async()=>{const i=document.getElementById('pvS'),m=document.getElementById('pvM'),bt=document.getElementById('pvB');const v=i&&i.value;if(!norm(v)){i&&i.focus();return}
 bt.disabled=true;m.textContent='⏳ Abrindo…';
 try{await abre(v);lembra(norm(v));render()}
 catch(e){bt.disabled=false;m.textContent=e.senha?'❌ Senha errada. Confira e tente de novo.':'⚠️ Não consegui abrir agora. Confira a internet.'}};
tenta();
})();
