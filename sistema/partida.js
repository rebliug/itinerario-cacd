/* Partida: todos os módulos já carregaram, então menu e tela são montados uma vez só.
   Depois cuida da versão nova do site, que entra sozinha quando recarregar não atrapalha nada. */
(function(){
const VK='itin_volta',TK='itin_troca',ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
/* recarregou por causa de versão nova: volta para a mesma tela, no mesmo ponto */
let volta=null;try{volta=JSON.parse(ss.get(VK)||'null')}catch(e){}ss.set(VK,null);
if(volta&&Date.now()-volta.t<60000&&volta.p){page=volta.p;if(volta.F)F=Object.assign(F,volta.F)}else volta=null;
window.__arranque=false;
try{side()}catch(e){console.error(e);window.__erroGuarda&&__erroGuarda('partida, menu',e)}
render();
try{history.replaceState({p:page,F:JSON.parse(JSON.stringify(F))},'')}catch(e){}
if(volta&&volta.y)requestAnimationFrame(()=>scrollTo(0,volta.y));

const SW=navigator.serviceWorker;if(!SW||!(location.protocol==='https:'||/^(localhost|127\.)/.test(location.hostname)))return;
const MINHA=(document.querySelector('meta[name=versao]')||{}).content||'',T0=Date.now();
let nova=false,mexeu=false,saiu=0,pediu=0;
for(const n of['pointerdown','keydown','wheel','touchmove'])addEventListener(n,()=>{mexeu=true},{capture:true,passive:true,once:true});
/* nada tocando, nada sendo escrito, nenhuma rodada, simulado ou janela aberta */
const livre=()=>{const f=document.activeElement;
 if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox')return false;
 if(document.querySelector('#salaFr,#ytPlayer,#app iframe,#app video,#rpBarra:not([hidden]),#lt.on,#pomoAviso,body.menu-on,.dz-q'))return false;
 try{if(page==='teste'||page==='simulado'&&SIM&&!SIM.fim||page==='flash'&&FCI||page==='discursivas'&&DI!=null||page==='deslizar'&&!document.querySelector('.dz-ini'))return false}catch(e){}return true};
function troca(){if(!nova||!livre()||Date.now()-(+ss.get(TK)||0)<300000)return;ss.set(TK,String(Date.now()));
 ss.set(VK,JSON.stringify({p:page,F,y:Math.round(scrollY),t:Date.now()}));location.reload()}
SW.addEventListener('message',e=>{const d=e.data||{};if(d.itin!=='versao'||!d.v||!MINHA)return;nova=d.v!==MINHA;if(nova&&!mexeu&&Date.now()-T0<20000)troca()});
const pede=x=>{pediu=Date.now();SW.ready.then(r=>r.active&&r.active.postMessage({itin:'confere',extras:!!x})).catch(()=>{})};
SW.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
/* ao abrir confere já; daqui a pouco adianta o que ainda não foi baixado (vídeos, imagem em imagem) */
pede(false);setTimeout(()=>pede(true),6000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){saiu=Date.now();return}
 if(nova&&Date.now()-saiu>15000)troca();else if(Date.now()-pediu>600000)pede(false)});
window.__versaoNova=()=>nova;
})();
