/* Sem internet: toca a cópia que foi baixada no próprio site. O HD não entra. */
(function(){
const idDe=fr=>{const m=String(fr.src||'').match(/\/embed\/([\w-]{11})/);return m?m[1]:''};
/* o vídeo do YouTube está tocando? então não mexe nele */
const tocando=fr=>{const a=window.__ytAtual;return !!a&&a.ifr===fr&&a.st===1&&Date.now()-(a.msg||0)<4000};
const troca=(fr,id,src)=>{const box=fr.parentElement;if(!box||tocando(fr))return;const v=document.createElement('video');
 const at=window.__ytAtual;if(at&&at.ifr===fr&&at.t>5)v.dataset.t0=String(at.t);
 v.controls=true;v.autoplay=true;v.playsInline=true;v.preload='metadata';v.dataset.vk='yt:'+id;v.src=src;
 v.style.cssText=getComputedStyle(box).position!=='static'?'position:absolute;inset:0;width:100%;height:100%;background:#000':'display:block;width:100%;aspect-ratio:16/9;background:#000';
 box.replaceChild(v,fr)};
const semNet=()=>{if(navigator.onLine===false)return Promise.resolve(true);const ct=new AbortController(),to=setTimeout(()=>ct.abort(),3500);
 return fetch('https://www.youtube-nocookie.com/favicon.ico',{mode:'no-cors',cache:'no-store',signal:ct.signal}).then(()=>false,()=>true).then(x=>{clearTimeout(to);return x})};
const trata=fr=>{if(fr.dataset.off)return;fr.dataset.off='1';const id=idDe(fr);if(!id)return;
 semNet().then(async sem=>{if(!sem||!fr.isConnected)return;const bx=window.__bxUrl&&await window.__bxUrl(id).catch(()=>null);if(bx&&fr.isConnected)troca(fr,id,bx)})};
const varre=n=>{if(n.nodeType!==1)return;if(n.tagName==='IFRAME'&&/youtube-nocookie\.com\/embed\//.test(n.src||''))trata(n);else if(n.querySelectorAll)n.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach(trata)};
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(varre)}).observe(document.documentElement,{childList:true,subtree:true});
let esperaOff=null;const semRede=()=>{clearTimeout(esperaOff);if(navigator.onLine!==false)return;document.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach(fr=>{if(tocando(fr)){esperaOff=setTimeout(semRede,3000);return}delete fr.dataset.off;trata(fr)})};
window.addEventListener('offline',()=>{esperaOff=setTimeout(semRede,8000)});
})();
