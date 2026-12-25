/* Lista de estudos: temas do caderno, com marcação de "já estudei" (sincroniza com o resto do progresso) */
(function(){
const BASE=[
{id:'kongo',t:'História do Kongo (Congo)',ok:1},
{id:'belgica',t:'História da Bélgica',ok:1},
{id:'otomano',t:'Império Otomano'},
{id:'marrocos',t:'História de Marrocos'},
{id:'americana',t:'História americana'},
{id:'inglesa',t:'História inglesa'},
{id:'hamas',t:'História do Hamas'},
{id:'malvinas',t:'História das Ilhas Malvinas'},
{id:'westfalia',t:'Soberania de Westfália',ok:1},
{id:'carta-onu',t:'Carta de São Francisco (ONU)',ir:['documentos','Abrir a Carta']},
{id:'3poderes',t:'Os 3 poderes'},
{id:'cpi',t:'O que é uma CPI'},
{id:'comuna',t:'Comuna de Paris',ok:1},
{id:'verger',t:'Filosofia de Verger',nota:'leitura da letra incerta no caderno'},
{id:'subprime',t:'Subprime',ok:1},
{id:'vietna',t:'Guerra do Vietnã',ok:1},
{id:'intenso',t:'Filme “Intenso Agora” (2017)'},
{id:'conc-perfeita',t:'Concorrência perfeita',ok:1},
{id:'receita-marg',t:'Receita marginal',ok:1},
{id:'abissinia',t:'Abissínia'},
{id:'etiopia',t:'Etiópia'},
{id:'berlim',t:'Conferência de Berlim'},
{id:'liberia',t:'História da Libéria'},
{id:'golfo',t:'Guerra do Golfo'},
{id:'zimbabue',t:'História do Zimbábue'},
{id:'tanzania',t:'História da Tanzânia'}];
const H=document.createElement('style');H.textContent=`.ls-bar{height:10px;border-radius:6px;background:var(--line);overflow:hidden;margin:8px 0 14px}.ls-bar i{display:block;height:100%;background:var(--gold,#c9a227)}
.ls-add{display:flex;gap:8px;margin:0 0 14px}.ls-add input{flex:1;min-width:0;padding:11px 12px;border-radius:10px;border:1px solid var(--line);background:transparent;color:inherit;font-size:16px}
.ls-r{display:flex;align-items:center;gap:12px;padding:12px 4px;border-top:1px solid var(--line)}.ls-r:first-child{border-top:0}
.ls-c{flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:2px solid var(--mut);background:transparent;color:inherit;font-size:16px;line-height:1;cursor:pointer;padding:0}
.ls-r.ok .ls-c{background:var(--gold,#c9a227);border-color:var(--gold,#c9a227);color:#111}.ls-r.ok .ls-t b{font-weight:500;color:var(--mut);text-decoration:line-through}
.ls-t{flex:1;min-width:0}.ls-t .n{color:var(--mut);font-size:13px}.ls-x{flex:0 0 auto}`;document.head.appendChild(H);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st=()=>{S.lista=S.lista||{};S.lista.ok=S.lista.ok||{};S.lista.extra=S.lista.extra||[];return S.lista};
/* os temas do caderno são do Guilber; as outras contas começam com a lista vazia */
const todos=()=>(!window.__dono||__dono()?BASE:[]).concat(st().extra.map(e=>({id:e.id,t:e.t,custom:1})));
const feito=x=>{const L=st();return x.id in L.ok?!!L.ok[x.id]:!!x.ok};
window.__lsT=id=>{const x=todos().find(y=>y.id===id);if(!x)return;st().ok[id]=!feito(x);save();render()};
window.__lsAdd=()=>{const i=document.getElementById('lsIn'),t=(i&&i.value||'').trim();if(!t)return;st().extra.push({id:'x'+Date.now(),t});save();render()};
window.__lsDel=id=>{if(!confirm('Apagar este tema da lista?'))return;const L=st();L.extra=L.extra.filter(e=>e.id!==id);delete L.ok[id];save();render()};
function linha(x){const ok=feito(x);
 return`<div class="ls-r ${ok?'ok':''}"><button class="ls-c" aria-label="${ok?'Desmarcar':'Marcar como estudado'}" onclick="__lsT('${x.id}')">${ok?'✓':''}</button>
 <div class="ls-t"><b>${E(x.t)}</b>${x.nota?`<div class="n">${E(x.nota)}</div>`:''}</div>
 ${x.ir?`<button class="b ls-x" onclick="go('${x.ir[0]}')">${E(x.ir[1])}</button>`:''}${x.custom?`<button class="b ls-x" aria-label="Apagar" onclick="__lsDel('${x.id}')">🗑</button>`:''}</div>`}
function pagina(){const L=todos(),f=L.filter(feito),p=L.filter(x=>!feito(x)),pc=L.length?Math.round(f.length/L.length*100):0;
 app.innerHTML=`<h1>Lista de estudos</h1>
 <div class="card"><b>${f.length} de ${L.length} estudados</b> · ${pc}%<div class="ls-bar"><i style="width:${pc}%"></i></div>
 <div class="ls-add"><input id="lsIn" placeholder="Novo tema para estudar" enterkeyhint="done" onkeydown="if(event.key==='Enter')__lsAdd()"><button class="b p" onclick="__lsAdd()">Adicionar</button></div></div>
 <h2 style="margin-top:18px">Falta estudar (${p.length})</h2><div class="card">${p.length?p.map(linha).join(''):'Nada pendente. 🎉'}</div>
 <h2 style="margin-top:18px">Já estudados (${f.length})</h2><div class="card">${f.length?f.map(linha).join(''):'Ainda nenhum.'}</div>`}
window.EXTRA=Object.assign(window.EXTRA||{},{lista:pagina});
if(typeof DESC!=='undefined')DESC.lista='Temas do caderno para estudar, com os que você já estudou marcados.';
})();
