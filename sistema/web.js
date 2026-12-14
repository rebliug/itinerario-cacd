/* Versão site: esconde o que fica só no PC e avisa quando falta uma imagem */
(function(){
const SO_PC=new Set(['provas','vcpa']);window.__soPC=SO_PC;
const s1=window.side;
/* tira essas páginas também do MENU, para não aparecerem nas Ferramentas do painel */
const tira=()=>{if(window.MENU)for(const g of MENU)g[1]=g[1].filter(x=>!SO_PC.has(x[0]))};
window.side=function(){s1.apply(this,arguments);tira();document.querySelectorAll('#side button').forEach(b=>{const m=(b.getAttribute('onclick')||'').match(/go\('(\w+)'/);if(m&&SO_PC.has(m[1]))b.remove()})};
try{window.side();if(typeof page!=='undefined'&&page==='inicio')render()}catch(e){}
const falta=(el,txt)=>{if(!el||el.dataset.wFalta)return;el.dataset.wFalta=1;const d=document.createElement('div');d.textContent=txt;
 d.style.cssText='padding:14px;border:1px dashed #8a9a90;border-radius:10px;margin:8px 0;font-size:15px';el.replaceWith(d)};
document.addEventListener('error',e=>{const el=e.target;if(!el||!el.tagName)return;
 if(el.tagName==='IMG')falta(el,'🖼️ A imagem desta questão ainda não foi enviada para o site.');
 else if(el.tagName==='VIDEO')falta(el,'🎬 Este vídeo fica só no seu PC.');
 else if(el.tagName==='SOURCE')falta(el.parentElement,'🎬 Este vídeo fica só no seu PC.')},true);
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href')||'';
 if(/^(https?:|#|mailto:|tel:|blob:|data:)/i.test(h))return;e.preventDefault();alert('📁 Esse arquivo fica só no seu PC.')},true);
})();
