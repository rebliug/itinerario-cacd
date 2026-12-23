/* Partida: todos os módulos já carregaram, então menu e tela são montados uma vez só.
   Antes de mostrar, espera o sw.js dizer se saiu versão nova (ele confere na internet enquanto o site carrega):
   se saiu, recarrega já na nova, sem mostrar a antiga. Com internet ruim não espera: abre com o que está guardado. */
(function(){
const VK='itin_volta',TK='itin_troca',ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
const SW=navigator.serviceWorker,TEM=!!SW&&(location.protocol==='https:'||/^(localhost|127\.)/.test(location.hostname));
const MINHA=(document.querySelector('meta[name=versao]')||{}).content||'';
let mostrou=false,nova=false,alvo='',mexeu=false,saiu=0,pediu=0,segue=null;
/* recarregou por causa de versão nova: volta para a mesma tela, no mesmo ponto */
let volta=null;try{volta=JSON.parse(ss.get(VK)||'null')}catch(e){}ss.set(VK,null);
if(volta&&Date.now()-volta.t<60000&&volta.p){page=volta.p;if(volta.F)F=Object.assign(F,volta.F)}else volta=null;
function mostra(){if(mostrou)return;mostrou=true;clearTimeout(segue);window.__arranque=false;
 try{side()}catch(e){console.error(e);window.__erroGuarda&&__erroGuarda('partida, menu',e)}
 render();const q=document.getElementById('esq');if(q)q.remove();
 try{history.replaceState({p:page,F:JSON.parse(JSON.stringify(F))},'')}catch(e){}
 if(volta&&volta.y)requestAnimationFrame(()=>scrollTo(0,volta.y));
 /* com a tela pronta: primeiro as aulas (já pedidas), depois os textos das questões do CACD, sem atrapalhar */
 Promise.resolve(window.__privCarga).catch(()=>{}).then(()=>(window.requestIdleCallback||(f=>setTimeout(f,200)))(()=>__traz('cacd').catch(()=>{}),{timeout:1500}))}
/* nada tocando, nada sendo escrito, nenhuma rodada, simulado ou janela aberta */
const livre=()=>{if(!mostrou)return true;const f=document.activeElement;
 if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox')return false;
 if(document.querySelector('#salaFr,#ytPlayer,#app iframe,#app video,#rpBarra:not([hidden]),#lt.on,#pomoAviso,body.menu-on,.dz-q'))return false;
 try{if(page==='teste'||page==='simulado'&&SIM&&!SIM.fim||page==='flash'&&FCI||page==='discursivas'&&DI!=null||page==='deslizar'&&!document.querySelector('.dz-ini'))return false}catch(e){}return true};
/* só tenta uma vez cada versão, para nunca ficar recarregando em círculo */
function troca(){if(!nova||!livre()||ss.get(TK)===alvo)return false;ss.set(TK,alvo);
 ss.set(VK,JSON.stringify(mostrou?{p:page,F,y:Math.round(scrollY),t:Date.now()}:Object.assign(volta||{p:page,F,y:0},{t:Date.now()})));location.reload();return true}
if(!TEM){mostra();return}
const ate=ms=>{clearTimeout(segue);segue=setTimeout(mostra,Math.max(0,ms-performance.now()))};
SW.addEventListener('message',e=>{const d=e.data||{};
 if(d.itin==='baixando'){if(!mostrou){ate(8000);const q=document.getElementById('esq');if(q)q.classList.add('nova')}return}
 if(d.itin!=='versao'||!d.v)return;nova=!!MINHA&&d.v!==MINHA;alvo=d.v;
 if(!mostrou){if(!(nova&&troca()))mostra()}
 else if(nova&&!mexeu&&performance.now()<20000)troca()});
if(SW.startMessages)SW.startMessages();
const pede=x=>{pediu=Date.now();const m={itin:'confere',extras:!!x};if(SW.controller)SW.controller.postMessage(m);else SW.ready.then(r=>r.active&&r.active.postMessage(m)).catch(()=>{})};
for(const n of['pointerdown','keydown','wheel','touchmove'])addEventListener(n,()=>{mexeu=true},{capture:true,passive:true,once:true});
/* primeira visita (ainda sem cópia) ou sem internet: mostra direto; senão espera a resposta por até 1 segundo desde o começo */
if(SW.controller&&navigator.onLine!==false){pede(false);ate(1000)}else{mostra();if(navigator.onLine!==false)pede(false)}
SW.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
/* daqui a pouco adianta o que ainda não foi baixado (vídeos, imagem em imagem) */
setTimeout(()=>pede(true),6000);
/* ao sair, já confere: se tiver versão nova, ela entra na volta */
document.addEventListener('visibilitychange',()=>{if(document.hidden){saiu=Date.now();if(Date.now()-pediu>60000)pede(false);return}
 if(nova&&Date.now()-saiu>5000)troca();else if(Date.now()-pediu>300000)pede(false)});
window.__versaoNova=()=>nova;
})();
