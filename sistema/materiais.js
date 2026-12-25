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
/* qual PDF é de qual aula: curso (10 primeiras letras) → código do material → números das aulas.
   Ligado pela data e pelo tema; o que não tem aula certa fica só na lista do curso */
const LIG={cacdpilula:{'01':[1],'02':[1]},
 linguaingl:{'01':[2],'02':[2],'03':[4],'05':[6],'06':[8],'07':[10],'08':[11],'11':[13]},
 linguafran:{'01':[1],'02':[1],'03':[1],'04':[2],'05':[3],'06':[1],'07':[4],'08':[5],'09':[5],'10':[6],'11':[7],'12':[8],'13':[9],'14':[10],'15':[11],'16':[12],'17':[12],'18':[13],'19':[14]},
 linguaespa:{'02':[1],'04':[2],'06':[5],'09':[9],'10':[10],'11':[11]},
 capacitaca:{'01':[1],'05':[9],'07':[10],'15':[17,19],'16':[17,19],'17':[17,19],'26':[10],'28':[10],'29':[10],'31':[10],'34':[18],'39':[21],'40':[23],'42':[22],'47':[18,24],'48':[24],'50':[24]},
 geografia:{'01':[1,5],'02':[3],'06':[14],'07':[13]},
 economia:{'01':[2,3],'02':[5],'07':[6]},
 linguaport:{'01':[2],'02':[2],'03':[4],'04':[6],'05':[8,10],'06':[9],'08':[11],'09':[12],'11':[14]},
 aulasmagna:{'02':[5]},
 historiado:{'01':[1],'02':[3],'04':[5],'06':[7],'07':[8],'09':[9],'11':[10],'12':[11],'13':[12]},
 direitoint:{'01':[2,3],'02':[2,3],'04':[5],'06':[20,22],'07':[8],'08':[14],'09':[17],'10':[13],'12':[24],'13':[26],'DIP 01':[2,3],'DIP 03':[9],'DIP 05':[11,12]},
 politicain:{'PEB 01':[2],'PEB 02':[5],'PEB 03':[8],'PEB 04':[11],'PEB 06':[14],'PEB 07':[17],'PEB 08':[19],'PEB 09':[21],'PEB 10':[23],'PEB 11':[25],'PEB 12':[27],'PI 01':[3],'PI 02':[3],'PI 03':[6],'PI 05':[9],'PI 06':[15],'PI 08':[20],'PI 09':[20],'PI 10':[22],'PI 11':[26],'PI 12':[28]},
 historiamu:{'01':[1],'03':[3],'04':[5],'05':[7],'07':[9],'08':[10],'09':[8],'12':[11],'13':[12],'14':[13]},
 granslmbli:{'01':[1]}};
const ck=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,10);
const codM=n=>(/Material ((?:DIP |PEB |PI )?\d+)/.exec(n)||[])[1]||'';
/* a aula n do curso tem PDF? (sem precisar baixar a lista) */
window.__matTem=(curso,n)=>{const L=LIG[ck(curso)];return!!L&&Object.keys(L).some(c=>L[c].includes(+n))};
/* PDFs do curso, separados: os desta aula e os outros */
window.__matDe=(ix,curso,n)=>{const c=ck(curso),L=LIG[c]||{},a=[],o=[];ix.forEach((m,i)=>{const mc=/^gran/i.test(m[0])?ck(m[0]+String(m[1]).split('/')[0]):ck(m[0]);if(mc!==c)return;((L[codM(m[1])]||[]).includes(+n)?a:o).push({i,m})});return{a,o}};
window.__matNome=n=>String(n).split(' / ').pop().replace(/^Material (?:DIP |PEB |PI )?\d+ - /,'').replace(/_/g,' ').trim();
window.__matIdx=()=>idx?Promise.resolve(idx):(carr=carr||carrega()).then(()=>{carr=null;return idx},e=>{carr=null;throw e});
window.__matFiltro=v=>{filtro=v;lista();const i=document.getElementById('matQ');if(i){i.focus();i.setSelectionRange(v.length,v.length)}};
const TXM=it=>it[0]+' '+it[1];
function lista(){if(!idx)return'';const q=__fz.acha(idx,TXM,filtro),g={};
 idx.forEach((it,i)=>{if(q&&!q.m.has(it))return;(g[it[0]]=g[it[0]]||[]).push(i)});
 const h=Object.keys(g).map(c=>`<h2>${esc(c)} <span class="sub" style="font-weight:400">· ${g[c].length}</span></h2><table>${g[c].map(i=>`<tr><td><a href="#" onclick="__matAbre(${i});return false">${esc(idx[i][1])}</a></td><td class="sub" style="white-space:nowrap">${(idx[i][3]/1048576).toFixed(1)} MB</td></tr>`).join('')}</table>`).join('');
 document.getElementById('matL').innerHTML=h||'<p class="sub">Nenhum PDF encontrado.</p>'}
X.materiais=function(){
 app.innerHTML=`<h1>Materiais em PDF</h1><input id="matQ" type="search" placeholder="Buscar por matéria ou aula" style="width:100%;max-width:460px" oninput="__matFiltro(this.value)" value="${esc(filtro)}"><div id="matM" class="sub"></div><div id="matL"><p class="sub">⏳ Carregando…</p></div>`;
 if(idx)return lista();
 (carr=carr||carrega()).then(()=>{carr=null;if(page==='materiais')lista()}).catch(e=>{carr=null;const l=document.getElementById('matL');if(l)l.innerHTML='<p class="sub">⚠️ Não consegui abrir a lista. Confira a internet ou saia e entre de novo com a senha.</p>'})};
})();
