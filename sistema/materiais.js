/* Materiais em PDF dos cursos: cada PDF fica criptografado no site e só abre depois da senha */
(function(){
const X=window.EXTRA=window.EXTRA||{};const ARQ='https://rebliug.github.io/itinerario-cacd-arquivos/';
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
let idx=null,key=null,carr=null,filtro='';
const senha=()=>{try{return localStorage.getItem('itinerario_priv')||''}catch(e){return ''}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function carrega(){
 const r=await fetch(ARQ+'materiais/idx.dat',{cache:'no-cache'});if(!r.ok)throw new Error('idx');
 const b=new Uint8Array(await r.arrayBuffer());if(String.fromCharCode(...b.slice(0,4))!=='ICM1')throw new Error('formato');
 const salt=b.slice(4,20),iv=b.slice(20,32),ct=b.slice(32);
 const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(senha())),'PBKDF2',false,['deriveKey']);
 key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,ct);
 idx=JSON.parse(await new Response(new Response(pt).body.pipeThrough(new DecompressionStream('gzip'))).text())}
window.__matAbre=async(i,el)=>{const it=idx[i];const w=window.open('','_blank');
 const m=document.getElementById('matM');if(m)m.textContent='⏳ Abrindo "'+it[1]+'"…';
 try{const r=await fetch(ARQ+'materiais/'+it[2]);if(!r.ok)throw new Error('arq');const b=new Uint8Array(await r.arrayBuffer());
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12));
  const u=URL.createObjectURL(new Blob([pt],{type:'application/pdf'}));
  if(w)w.location=u;else location.href=u;if(m)m.textContent=''}
 catch(e){if(w)w.close();if(m)m.textContent='⚠️ Não consegui abrir esse PDF agora. Confira a internet.'}};
window.__matIdx=()=>idx?Promise.resolve(idx):(carr=carr||carrega()).then(()=>{carr=null;return idx},e=>{carr=null;throw e});
window.__matFiltro=v=>{filtro=v;lista();const i=document.getElementById('matQ');if(i){i.focus();i.setSelectionRange(v.length,v.length)}};
function lista(){const q=filtro.trim().toLowerCase();const g={};
 idx.forEach((it,i)=>{if(q&&!(it[0]+' '+it[1]).toLowerCase().includes(q))return;(g[it[0]]=g[it[0]]||[]).push(i)});
 const h=Object.keys(g).map(c=>`<h2>${esc(c)} <span class="sub" style="font-weight:400">· ${g[c].length}</span></h2><table>${g[c].map(i=>`<tr><td><a href="#" onclick="__matAbre(${i});return false">${esc(idx[i][1])}</a></td><td class="sub" style="white-space:nowrap">${(idx[i][3]/1048576).toFixed(1)} MB</td></tr>`).join('')}</table>`).join('');
 document.getElementById('matL').innerHTML=h||'<p class="sub">Nenhum PDF encontrado.</p>'}
X.materiais=function(){
 app.innerHTML=`<h1>Materiais em PDF</h1><p class="sub">PDFs dos cursos, protegidos por senha.</p><input id="matQ" type="search" placeholder="Buscar por matéria ou aula" style="width:100%;max-width:460px" oninput="__matFiltro(this.value)" value="${esc(filtro)}"><div id="matM" class="sub"></div><div id="matL"><p class="sub">⏳ Carregando…</p></div>`;
 if(idx)return lista();
 (carr=carr||carrega()).then(()=>{carr=null;if(page==='materiais')lista()}).catch(e=>{carr=null;const l=document.getElementById('matL');if(l)l.innerHTML='<p class="sub">⚠️ Não consegui abrir a lista. Confira a internet ou saia e entre de novo com a senha.</p>'})};
})();
