/* Tesourinha: apaga uma alternativa só para os olhos. Não responde e não muda a nota. Vale em toda tela com alternativas. */
(function(){
const SEL='.ss-al,.eq-alt',CORT=new Set();
const chave=b=>{const q=b.closest('.ss-q,.q,.erz,.card')||b.parentElement,e=q.querySelector('.ss-e,.eq-txt'),t=b.querySelector('.tx')||b.querySelector('span:not(.l):not(.eq-cut)');
 return(q.id||'')+'|'+String((e||q).textContent).slice(0,160)+'|'+(t?t.innerHTML:'')};
const poe=b=>{let s=b.querySelector('.eq-cut');
 if(!s){if(b.disabled)return;s=document.createElement('span');s.className='eq-cut';s.textContent='✂️';b.appendChild(s)}
 if(s.dataset.ts)return;s.dataset.ts='1';s.setAttribute('role','button');s.setAttribute('tabindex','0');s.title='Riscar esta alternativa';s.setAttribute('aria-label',s.title);
 const c=CORT.has(chave(b));b.classList.toggle('cut',c);s.setAttribute('aria-pressed',c)};
const varre=()=>document.querySelectorAll(SEL).forEach(poe);
/* na captura: o toque na tesoura não chega na alternativa */
const toca=e=>{const s=e.target.closest&&e.target.closest('.eq-cut');if(!s)return;if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;const b=s.closest(SEL);if(!b)return;
 e.preventDefault();e.stopPropagation();const k=chave(b),c=!CORT.has(k);if(c)CORT.add(k);else CORT.delete(k);b.classList.toggle('cut',c);s.setAttribute('aria-pressed',c)};
document.addEventListener('click',toca,true);document.addEventListener('keydown',toca,true);
new MutationObserver(varre).observe(document.documentElement,{childList:true,subtree:true});varre();
const st=document.createElement('style');st.textContent=`:root .ss-al,:root .eq-alt{position:relative;padding-right:52px}:root .eq-alt .tx{padding-right:0}
:root .ss-al .eq-cut,:root .eq-alt .eq-cut{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:0;background:none;font-size:16px;font-style:normal;opacity:.5;cursor:pointer;border-radius:10px}
:root .ss-al .eq-cut:hover,:root .eq-alt.cut .eq-cut,:root .ss-al.cut .eq-cut{opacity:1}
:root .ss-al.cut>i,:root .ss-al.cut>span:not(.eq-cut),:root .eq-alt.cut .l,:root .eq-alt.cut .tx{opacity:.35;text-decoration:line-through}:root .ss-al.cut>i{text-decoration:none}`;document.head.appendChild(st);
})();
