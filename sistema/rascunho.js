/* Notas: o caderno (notas.js) só é baixado quando a página abre, para não pesar no resto do site */
(function(){
(window.__onde=window.__onde||{}).rascunho={v:null,le(){return this.v},poe(id){this.v=id}};
let indo=null;const app=document.getElementById('app');
window.EXTRA=Object.assign(window.EXTRA||{},{rascunho:()=>{app.innerHTML='<h1>Note</h1><div class="espera" role="status"><i></i><i></i><i></i><p>Carregando…</p></div>';if(indo)return;
 const traz=n=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=__arq(n);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)});
 indo=Promise.all([traz('notas.js'),traz('rede.js').catch(()=>{})]).then(()=>window.__rede?traz('nota_rede.js').then(()=>traz('nota_hist.js')).catch(()=>{}):0);
 indo.then(()=>{if(page==='rascunho')render()},()=>{indo=null;if(page==='rascunho')app.innerHTML='<h1>Note</h1><div class="card" role="alert"><b>As notas ainda não foram baixadas neste aparelho.</b><p class="sub">Confira a internet.</p><button type="button" class="b p" onclick="render()">Tentar de novo</button></div>'})}});
if(typeof DESC!=='undefined')DESC.rascunho='Caderno para escrever com a caneta.';
})();
