/* botão "Baixar programa": embaixo do nome, baixa direto o arquivo certo para o aparelho */
(function(){
const ua=navigator.userAgent,toque=navigator.maxTouchPoints>1;
const dentro=!!window.ItinApp||/ItinApp/.test(ua);
/* o tablet Samsung se apresenta como computador Linux: o toque entrega que é Android */
const so=/Android/.test(ua)?'apk':/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&toque?'ipa':/Windows/.test(ua)?'exe':/Linux/.test(ua)&&navigator.maxTouchPoints>0?'apk':'';
if(!so)return;
/* quem já tem o programa: o próprio programa anota na conta, e os navegadores ligados a ela param de oferecer */
const temNaConta=()=>{try{return!!(S.apps&&S.apps[so])}catch(e){return false}};
if(dentro){const anota=()=>{try{if(window.__ghLink&&__ghLink()&&!temNaConta()){S.apps={...S.apps,[so]:Date.now()};save()}}catch(e){}};setTimeout(anota,8000);setTimeout(anota,60000);window.addEventListener('progresso-sync',()=>setTimeout(anota,2000));return}
const BK='itin_baixou',baixou=()=>{try{return!!localStorage.getItem(BK)}catch(e){return false}};
function baixa(){const a=document.createElement('a');a.href='baixar/Itinerario.'+so;a.download='Itinerario.'+so;document.body.appendChild(a);a.click();a.remove();try{localStorage.setItem(BK,'1')}catch(e){}poe()}
/* as configurações vão direto do site para o app, dentro do aparelho; nada disso fica no arquivo baixado */
function passa(){const d=((window.__ghLink&&__ghLink())||'').split('#entrar=')[1];if(!d)return;
 location.href=so==='apk'?'intent://entrar?d='+d+'#Intent;scheme=itinerario;package=br.guilber.itinerario;end':'itinerario://entrar?d='+d}
function caixa(){const c=document.createElement('div');c.className='prog';
 const b=(t,f,cl)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.className=cl;x.onclick=e=>{e.stopPropagation();f()};c.appendChild(x)};
 if(!baixou()&&!temNaConta())b('Baixar programa',baixa,'prog-b');else if(!temNaConta()&&window.__ghLink&&__ghLink())b('Levar minhas configurações',passa,'prog-c');return c}
const st=document.createElement('style');st.textContent=`.prog{display:grid;gap:6px;width:100%;order:3;flex-basis:100%;padding:6px 0 0}
.prog button{min-height:42px;border-radius:12px;border:1.5px solid currentColor;background:none;font:650 13.5px/1.2 var(--ui);cursor:pointer;padding:6px 10px}
.prog-c{font-weight:500!important;border-style:dashed!important}
#side .prog button{color:#fff;border-color:rgba(255,255,255,.35)}#side .prog button:hover{background:rgba(255,255,255,.12)}
@media(min-width:761px) and (max-width:1040px){body:not(.trilho-aberto) #side .prog{display:none}}
#sideFoot:has(.prog){flex-wrap:wrap}`;document.head.appendChild(st);
function poe(){const pe=document.getElementById('sideFoot');if(pe){const at=pe.querySelector('.prog'),n=caixa();if(!n.firstChild){if(at)at.remove()}else if(!at)pe.appendChild(n);else if(at.textContent!==n.textContent)at.replaceWith(n)}
 const eu=document.querySelector('.ct-eu');if(eu){const at=eu.nextElementSibling,n=caixa();const meu=at&&at.classList.contains('prog');if(!n.firstChild){if(meu)at.remove()}else if(!meu)eu.after(n);else if(at.textContent!==n.textContent)at.replaceWith(n)}}
let t=0;new MutationObserver(()=>{if(!t)t=setTimeout(()=>{t=0;poe()},200)}).observe(document.body,{childList:true,subtree:true});poe();
})();
