/* Simulado Solidário e links das aulas: ficam criptografados no site e abrem com a senha */
(function(){
const PK='itinerario_priv',ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
window.__privOk=false;let carregando=null,ruim='';
async function abre(senha){const r=await fetch('sistema/privado.dat',{cache:'no-cache'});if(!r.ok)throw new Error('arquivo');
 const b=new Uint8Array(await r.arrayBuffer());if(String.fromCharCode(...b.slice(0,4))!=='ICP1')throw new Error('formato');
 const salt=b.slice(4,20),iv=b.slice(20,32),ct=b.slice(32);
 const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(senha)),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 let pt;try{pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},k,ct)}catch(e){const er=new Error('senha');er.senha=true;throw er}
 const txt=await new Response(new Response(pt).body.pipeThrough(new DecompressionStream('gzip'))).text();const o=JSON.parse(txt);
 window.SSOL=o.ssol||[];window.INST=o.inst||{};window.__instRecarrega&&window.__instRecarrega();window.YT=o.yt||{};window.YT_EXTRA=o.ytx||{};window.AULAS_INST=o.ai||[];window.YT_CANAL=o.canal||[];window.AGENDA_INST=o.ag||null;window.__privOk=true;
 window.__ssolRecarrega&&window.__ssolRecarrega()}
const X=window.EXTRA=window.EXTRA||{},orig={ssol:X.ssol,aulas:X.aulas,inst:X.inst,aovivo:X.aovivo,materiais:X.materiais},TIT={ssol:'Simulado Solidário',aulas:'Minhas aulas',inst:'Simulados do Instituto',aovivo:'Aulas ao vivo',materiais:'Materiais em PDF'};
function tranca(k){app.innerHTML=`<h1>${TIT[k]}</h1><div class="card" style="max-width:460px;display:flex;flex-direction:column;gap:10px">
 <div>🔒 Este conteúdo fica protegido por senha, porque o site é público.</div>
 <input id="pvS" type="password" placeholder="Senha" autocomplete="off" style="width:100%" onkeydown="if(event.key==='Enter')__pvAbre()">
 <button class="b p" id="pvB" onclick="__pvAbre()">Abrir</button><div id="pvM" class="sub" style="margin:0"></div></div>`;
 if(carregando){document.getElementById('pvM').textContent='⏳ Abrindo…'}}
const lembra=v=>{ls.set(PK,v);try{if(S._pv!==v){S._pv=v;save()}}catch(e){}};
function tenta(){const sv=ls.get(PK)||(typeof S!=='undefined'&&S&&S._pv)||'';if(!sv||carregando||window.__privOk||sv===ruim)return;
 carregando=abre(sv).then(()=>lembra(sv)).catch(e=>{if(e&&e.senha){ruim=sv;if(ls.get(PK)===sv)ls.set(PK,'')}})
  .finally(()=>{carregando=null;if(TIT[page])render()})}
for(const k of ['ssol','aulas','inst','aovivo','materiais'])if(orig[k])X[k]=function(){if(window.__privOk)return orig[k].apply(this,arguments);tenta();tranca(k)};
window.__pvAbre=async()=>{const i=document.getElementById('pvS'),m=document.getElementById('pvM'),bt=document.getElementById('pvB');const v=i&&i.value;if(!norm(v)){i&&i.focus();return}
 bt.disabled=true;m.textContent='⏳ Abrindo…';
 try{await abre(v);lembra(norm(v));render()}
 catch(e){bt.disabled=false;m.textContent=e.senha?'❌ Senha errada. Confira e tente de novo.':'⚠️ Não consegui abrir agora. Confira a internet.'}};
tenta();
})();
