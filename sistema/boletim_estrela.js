/* Boletim: só a estrela do Painel. A página e as edições (boletim.js) vêm quando a pessoa abre;
   window.__bolTopo é calculado pelo monta.mjs a partir da lista de edições. */
(function(){
const lg=()=>{try{return localStorage.getItem('itin_boletim')||''}catch(e){return''}};
const r=window.render;window.render=function(){const o=r.apply(this,arguments);if(page==='inicio'&&(!window.__dono||__dono())&&!document.getElementById('bolEst')){const b=document.createElement('button');b.type='button';b.id='bolEst';b.className=lg()===window.__bolTopo?'':'nova';b.setAttribute('aria-label','Boletim');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>';b.onclick=()=>go('boletim');app.appendChild(b)}return o};
const st=document.createElement('style');st.textContent=`:root #bolEst{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:26px auto 0;padding:0;border:0;background:none;box-shadow:none;color:var(--mut);opacity:.45}:root #bolEst:hover,:root #bolEst:focus-visible{opacity:1;background:none;color:var(--acc)}#bolEst svg{width:14px;height:14px;fill:currentColor}
#bolEst.nova{color:#c98a12;opacity:.95}#bolEst.nova svg{animation:bolB 2.6s ease-in-out infinite}@keyframes bolB{50%{transform:scale(1.35) rotate(45deg)}}@media(prefers-reduced-motion:reduce){#bolEst.nova svg{animation:none}}`;document.head.appendChild(st);
})();
