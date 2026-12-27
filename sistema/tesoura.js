/* Tesourinha: apaga uma alternativa só para os olhos. Não responde e não muda a nota. Vale em toda tela com alternativas. */
(function(){
const SEL='.ss-al,.eq-alt',CORT=new Set();
/* a chave identifica a questão inteira: texto de apoio, enunciado e figuras. Só o começo do enunciado não basta, porque várias começam igual */
const tudo=el=>el?el.textContent+[...el.querySelectorAll('img')].map(i=>i.getAttribute('src')).join():'';
const chave=b=>{const q=b.closest('.ss-q,.q,.erz,.card')||b.parentElement,t=b.querySelector('.tx')||b.querySelector('span:not(.l):not(.eq-cut)');
 const en=[...q.querySelectorAll('.ss-tx,.ss-e,.eq-txt')].map(tudo).join('§');
 return(q.dataset.tent?'t:'+q.dataset.tent:'')+'|'+(q.dataset.duv||q.id||'')+'|'+(en||String(q.textContent).slice(0,160))+'|'+tudo(t)};
const poe=b=>{let s=b.querySelector('.eq-cut');
 if(!s){if(b.disabled)return;s=document.createElement('span');s.className='eq-cut';s.textContent='✂️';b.appendChild(s)}
 if(s.dataset.ts)return;s.dataset.ts='1';s.setAttribute('role','button');s.setAttribute('tabindex','0');s.title='Riscar esta alternativa';s.setAttribute('aria-label',s.title);
 const c=CORT.has(chave(b));b.classList.toggle('cut',c);s.setAttribute('aria-pressed',c)};
/* "Chutei": uma marca por questão, para revisar depois. S.duv = {questão: {v:'c'|'', a: tentativa, t}} */
const CAIXA='.ss-q,.q,.erz',h=t=>{let n=5381;for(let i=0;i<t.length;i++)n=(n*33^t.charCodeAt(i))>>>0;return n.toString(36)};
const qk=q=>{if(q.dataset.duv)return q.dataset.duv;if(q.id)return q.id;const e=q.querySelector('.ss-e,.eq-txt');return'h'+h(String((e||q).textContent).slice(0,300))};
const marcaDe=q=>{const r=typeof S==='object'&&S.duv&&S.duv[qk(q)];return r&&(!q.dataset.tent||String(r.a)===q.dataset.tent)?r.v:''};
const pinta=(q,l)=>{const v=marcaDe(q);l.querySelectorAll('button').forEach(b=>{const on=!!v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
const linha=b=>{const q=b.closest(CAIXA);if(!q||q.querySelector('.duv'))return;const a=b.parentElement,ult=[...a.querySelectorAll(':scope>'+SEL.split(',').join(',:scope>'))].pop()||b;
 const l=document.createElement('div');l.className='duv';l.innerHTML='<button type="button" data-duv="c">Chutei</button>';ult.insertAdjacentElement('afterend',l);pinta(q,l)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.duv button');if(!b||typeof S!=='object')return;const q=b.closest(CAIXA);e.preventDefault();e.stopPropagation();
 const v=marcaDe(q)?'':'c';(S.duv=S.duv||{})[qk(q)]={v,a:q.dataset.tent||'',t:Date.now()};if(typeof save==='function')save();pinta(q,b.parentElement)},true);
/* o risco vale só agora: no simulado, até a tentativa acabar (a chave leva a tentativa); fora dele, enquanto a questão está na tela */
const varre=()=>{const bs=document.querySelectorAll(SEL);bs.forEach(b=>{poe(b);linha(b)});if(!CORT.size)return;const tela=new Set([...bs].map(chave));for(const k of CORT)if(!k.startsWith('t:')&&!tela.has(k))CORT.delete(k)};
/* na captura: o toque na tesoura não chega na alternativa */
const toca=e=>{const s=e.target.closest&&e.target.closest('.eq-cut');if(!s)return;if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;const b=s.closest(SEL);if(!b)return;
 e.preventDefault();e.stopPropagation();const k=chave(b),c=!CORT.has(k);if(c)CORT.add(k);else CORT.delete(k);b.classList.toggle('cut',c);s.setAttribute('aria-pressed',c)};
document.addEventListener('click',toca,true);document.addEventListener('keydown',toca,true);
new MutationObserver(varre).observe(document.documentElement,{childList:true,subtree:true});varre();
const st=document.createElement('style');st.textContent=`:root .ss-al,:root .eq-alt{position:relative;padding-right:52px}:root .eq-alt .tx{padding-right:0}
:root .ss-al .eq-cut,:root .eq-alt .eq-cut{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:0;background:none;font-size:16px;font-style:normal;opacity:.5;cursor:pointer;border-radius:10px}
:root .ss-al .eq-cut:hover,:root .eq-alt.cut .eq-cut,:root .ss-al.cut .eq-cut{opacity:1}
:root .ss-al.cut>i,:root .ss-al.cut>span:not(.eq-cut),:root .eq-alt.cut .l,:root .eq-alt.cut .tx{opacity:.35;text-decoration:line-through}:root .ss-al.cut>i{text-decoration:none}
.duv{display:flex;gap:8px;margin:2px 0 14px}:root .duv button{min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:999px;background:none;box-shadow:none;color:var(--mut);font:600 14.5px var(--ui);cursor:pointer}
:root .duv button.on{background:#ffb300;border-color:#ffb300;color:#2a1c00}`;document.head.appendChild(st);
})();
