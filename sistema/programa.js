/* botão "Baixar programa": embaixo do nome, baixa direto o arquivo certo para o aparelho */
(function(){
const ua=navigator.userAgent,toque=navigator.maxTouchPoints>1;
if(window.ItinApp||/ItinApp/.test(ua))return;
/* o tablet Samsung se apresenta como computador Linux: o toque entrega que é Android */
const so=/Android/.test(ua)?'apk':/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&toque?'ipa':/Windows/.test(ua)?'exe':/Linux/.test(ua)&&navigator.maxTouchPoints>0?'apk':'';
if(!so)return;
const BK='itin_baixou',baixou=()=>{try{return!!localStorage.getItem(BK)}catch(e){return false}};
function baixa(){const a=document.createElement('a');a.href='baixar/Itinerario.'+so;a.download='Itinerario.'+so;document.body.appendChild(a);a.click();a.remove();try{localStorage.setItem(BK,'1')}catch(e){}poe()}
/* as configurações vão direto do site para o app, dentro do aparelho; nada disso fica no arquivo baixado */
function passa(){const d=((window.__ghLink&&__ghLink())||'').split('#entrar=')[1];if(!d)return;
 location.href=so==='apk'?'intent://entrar?d='+d+'#Intent;scheme=itinerario;package=br.guilber.itinerario;end':'itinerario://entrar?d='+d}
function caixa(){const c=document.createElement('div');c.className='prog';
 const b=(t,f,cl)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.className=cl;x.onclick=e=>{e.stopPropagation();f()};c.appendChild(x)};
 b('Baixar programa',baixa,'prog-b');if(baixou()&&window.__ghLink&&__ghLink())b('Levar minhas configurações',passa,'prog-c');return c}
const st=document.createElement('style');st.textContent=`.prog{display:grid;gap:6px;width:100%;order:3;flex-basis:100%;padding:6px 0 0}
.prog button{min-height:42px;border-radius:12px;border:1.5px solid currentColor;background:none;font:650 13.5px/1.2 var(--ui);cursor:pointer;padding:6px 10px}
.prog-c{font-weight:500!important;border-style:dashed!important}
#side .prog button{color:#fff;border-color:rgba(255,255,255,.35)}#side .prog button:hover{background:rgba(255,255,255,.12)}
@media(min-width:761px) and (max-width:1040px){body:not(.trilho-aberto) #side .prog{display:none}}
#sideFoot:has(.prog){flex-wrap:wrap}`;document.head.appendChild(st);
function poe(){const pe=document.getElementById('sideFoot');if(pe){const at=pe.querySelector('.prog'),n=caixa();if(!at)pe.appendChild(n);else if(at.textContent!==n.textContent)at.replaceWith(n)}
 const eu=document.querySelector('.ct-eu');if(eu){const at=eu.nextElementSibling,n=caixa();if(!at||!at.classList.contains('prog'))eu.after(n);else if(at.textContent!==n.textContent)at.replaceWith(n)}}
let t=0;new MutationObserver(()=>{if(!t)t=setTimeout(()=>{t=0;poe()},200)}).observe(document.body,{childList:true,subtree:true});poe();
})();
