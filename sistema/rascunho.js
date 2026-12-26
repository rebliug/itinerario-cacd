/* Notas: o caderno (notas.js) só é baixado quando a página abre, para não pesar no resto do site */
(function(){
(window.__onde=window.__onde||{}).rascunho={v:null,le(){return this.v},poe(id){this.v=id}};
let indo=null,car=null;const app=document.getElementById('app');
window.EXTRA=Object.assign(window.EXTRA||{},{rascunho:()=>{app.innerHTML='<h1>Anotações</h1><div class="espera" role="status"><i></i><i></i><i></i><p>Carregando…</p></div>';if(indo)return;indo=carrega();
 indo.then(()=>{if(page==='rascunho')render()},()=>{indo=null;if(page==='rascunho')app.innerHTML='<h1>Anotações</h1><div class="card" role="alert"><b>As notas ainda não foram baixadas neste aparelho.</b><p class="sub">Confira a internet.</p><button type="button" class="b p" onclick="render()">Tentar de novo</button></div>'})}});
/* os arquivos das Anotações: baixados ao entrar na página, ou antes, quando chega um pedido para entrar numa nota (porta.js) */
const traz=n=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=__arq(n);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)});
let rd=null;window.__trazRede=()=>rd||(rd=window.__rede?Promise.resolve():traz('rede.js'),rd.catch(()=>{rd=null}),rd);
function carrega(){if(car)return car;
 car=Promise.all([Promise.all([traz('nota_folhas.js'),traz('nota_tinta.js')]).then(()=>traz('notas.js')).then(()=>traz('nota_mais.js').catch(()=>{})).then(()=>traz('nota_mouse.js').catch(()=>{}).then(()=>traz('nota_capa.js').catch(()=>{})).then(()=>traz('nota_calc.js').catch(()=>{}))),window.__trazRede().catch(()=>{})]).then(()=>window.__rede?traz('nota_rede.js').then(()=>traz('nota_hist.js')).then(()=>traz('nota_ctl.js')).catch(()=>{}):0);
 car.catch(()=>{car=null});return car}
window.__noteCarga=carrega;
/* lembretes marcados nas notas: avisa na hora, em qualquer página do site */
const G=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},P=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toca([t,id,nome]){const o=document.createElement('div');o.className='card';o.setAttribute('role','alertdialog');o.setAttribute('aria-label','Lembrete');o.style.cssText='position:fixed;right:16px;bottom:16px;z-index:620;width:min(360px,calc(100vw - 32px));display:grid;gap:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);visibility:visible';o.innerHTML=`<b>Lembrete: ${esc(nome)}</b><div class="bar" style="margin:0"><button type="button" class="b p" data-a>Abrir a nota</button><button type="button" class="b" data-m>Daqui a 10 min</button><button type="button" class="b" data-f>Fechar</button></div>`;document.body.appendChild(o);
 o.onclick=e=>{const b=e.target.closest('button');if(!b)return;o.remove();if('a'in b.dataset){if(window.__nt&&document.getElementById('rsc'))__nt.abre(id);else{__onde.rascunho.poe(id);if(typeof go==='function')go('rascunho')}}else if('m'in b.dataset){let L=[];try{L=JSON.parse(G('itin_nt_lb')||'[]')}catch(x){}L.push([Date.now()+6e5,id,nome]);P('itin_nt_lb',JSON.stringify(L))}};
 try{if(window.Notification&&Notification.permission==='granted'){const n={body:nome,icon:'icone-180.png',tag:'note'+id};navigator.serviceWorker&&navigator.serviceWorker.getRegistration().then(r=>r?r.showNotification('Lembrete',n):new Notification('Lembrete',n)).catch(()=>{})}}catch(e){}}
setInterval(()=>{let L;try{L=JSON.parse(G('itin_nt_lb')||'[]')}catch(e){L=[]}const ag=Date.now(),V=L.filter(x=>x[0]<=ag);if(!V.length)return;P('itin_nt_lb',JSON.stringify(L.filter(x=>x[0]>ag)));P('itin_nt_lbv',(G('itin_nt_lbv')+' '+V.map(x=>x[0]+x[1]).join(' ')).slice(-900));V.forEach(toca)},15000);
if(typeof DESC!=='undefined')DESC.rascunho='Caderno para escrever com a caneta.';
})();
