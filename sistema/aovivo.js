/* Aulas ao vivo (agenda do Instituto): links ficam criptografados e abrem com a senha */
(function(){
window.AGENDA_INST=window.AGENDA_INST||null;
const DIAS=['Seg','Ter','Qua','Qui','Sex','Sáb'],NOMES={Seg:'Segunda',Ter:'Terça',Qua:'Quarta',Qui:'Quinta',Sex:'Sexta','Sáb':'Sábado'};
let NV='Iniciante';
const H=document.createElement('style');H.textContent=`.av-n{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.av-n button{flex:0 0 auto}
.av-d{margin:14px 0 6px;font-weight:600}.av-l{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:10px 0;border-top:1px solid var(--line)}
.av-l .t{min-width:0;flex:1 1 220px}.av-l .h{color:var(--mut);font-size:13px}.av-l .b{white-space:nowrap}.av-sem{color:var(--mut);font-size:13px}`;document.head.appendChild(H);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.__avNv=n=>{NV=n;render()};
function pagina(){const A=window.AGENDA_INST;
 if(!A){app.innerHTML='<h1>Aulas ao vivo</h1><div class="card">Sem dados.</div>';return}
 const L=A.niveis[NV]||[];
 let h=`<h1>Aulas ao vivo</h1><div class="sub">Grade do Instituto · aulas desde ${E(A.inicio)} · atualizada em ${E(A.atualizado)}. Toque em “Entrar na sala” na hora da aula.</div>
 <div class="av-n">${Object.keys(A.niveis).map(n=>`<button class="b ${n==NV?'p':''}" onclick="__avNv('${n}')">${n}</button>`).join('')}</div><div class="card">`;
 for(const d of DIAS){const it=L.filter(x=>x[0]===d);if(!it.length)continue;
  h+=`<div class="av-d">${NOMES[d]}</div>`+it.map(x=>`<div class="av-l"><div class="t"><b>${E(x[2])}</b><div class="h">${E(x[1])} · ${E(x[3])}</div></div>${x[4]?`<a class="b p" href="${E(x[4])}" target="_blank" rel="noopener">Entrar na sala</a>`:'<span class="av-sem">link ainda não publicado</span>'}</div>`).join('')}
 h+='</div>';
 if((A.avisos||[]).length)h+=`<h2 style="margin-top:18px">Avisos e grupos</h2><div class="card">${A.avisos.map(x=>`<div class="av-l"><div class="t">${E(x[0])}</div><a class="b" href="${E(x[1])}" target="_blank" rel="noopener">Abrir</a></div>`).join('')}</div>`;
 if((A.datas||[]).length)h+=`<h2 style="margin-top:18px">Datas</h2><div class="card">${A.datas.map(x=>`<div class="av-l"><div class="t"><b>${E(x[0])}</b> · ${E(x[1])}</div></div>`).join('')}</div>`;
 app.innerHTML=h}
window.EXTRA=Object.assign(window.EXTRA||{},{aovivo:pagina});
if(typeof DESC!=='undefined')DESC.aovivo='Links das aulas ao vivo do Instituto, por nível.';
})();
