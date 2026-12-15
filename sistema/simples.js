/* Painel simples: mostra só o essencial; números e gráfico ficam guardados em "Meus números" */
(function(){
let liga=true;try{liga=localStorage.getItem('painel_simples')!=='0'}catch(e){}
window.__painelSimples=v=>{try{localStorage.setItem('painel_simples',v?'1':'0')}catch(e){}liga=v;try{render()}catch(e){location.reload()}};
const css=document.createElement('style');css.textContent=`
body.simples #app > .hero > p{display:none}
body.simples #app > .hero .bar{margin-top:8px;display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px;scrollbar-width:none}
body.simples #app > .hero .bar::-webkit-scrollbar{display:none}
body.simples #app > .hero .bar > *{flex:0 0 auto;white-space:nowrap;padding:8px 12px;font-size:13px}
body.simples #app > .hero{padding-bottom:12px}
body.simples #app > .hero h1{font-size:22px;margin-bottom:0}
body.simples details.mais{margin:12px 0}
body.simples details.mais > summary{cursor:pointer;padding:12px 14px;border:1px solid var(--line,#8884);border-radius:12px;font-weight:600;list-style:none}
body.simples details.mais > summary::-webkit-details-marker{display:none}
body.simples details.mais[open] > summary{margin-bottom:10px}
body.simples .at-wrap{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
body.simples .at-wrap .atalhos{display:contents}
body.simples .at-wrap .atalhos h3,body.simples .at-wrap .at .ds{display:none}
body.simples .at-wrap .at-grid{display:contents}
body.simples .at-wrap .at{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;padding:12px 6px;min-height:84px}
body.simples .at-wrap .at .ic{font-size:22px}
body.simples .at-wrap .at .nm{font-size:12.5px;line-height:1.25}
body.simples #app > h2{margin-top:16px}
@media(min-width:760px){body.simples .at-wrap{grid-template-columns:repeat(6,1fr)}}
.troca-painel{display:block;text-align:center;margin:18px 0 6px;font-size:13px;color:var(--mut,#888)}`;
document.head.appendChild(css);
const arruma=()=>{document.body.classList.toggle('simples',liga);const app=document.getElementById('app');if(!app)return;
 const hero=app.querySelector(':scope > .hero');if(!hero||!app.querySelector(':scope > .at-wrap'))return; /* só no painel */
 if(!app.querySelector('.troca-painel'))app.insertAdjacentHTML('beforeend',`<a href="#" class="troca-painel" onclick="__painelSimples(${!liga});return false">${liga?'Ver painel completo':'Ver painel simples'}</a>`);
 if(!liga||app.querySelector('details.mais'))return;
 const grid=app.querySelector(':scope > .grid'),g2=app.querySelector(':scope > .g2'),foco=g2&&g2.querySelector('.foco-mat');
 if(foco)hero.insertAdjacentElement('afterend',foco);
 const d=document.createElement('details');d.className='mais';d.innerHTML='<summary>📊 Meus números e gráfico</summary>';
 if(grid)d.appendChild(grid);if(g2)d.appendChild(g2);
 const depois=app.querySelector('#painelAula')||foco||hero;depois.insertAdjacentElement('afterend',d)};
const r=window.render;if(typeof r==='function')window.render=function(){const x=r.apply(this,arguments);try{arruma()}catch(e){}return x};
new MutationObserver(()=>{try{arruma()}catch(e){}}).observe(document.documentElement,{childList:true,subtree:true});
arruma();
})();
