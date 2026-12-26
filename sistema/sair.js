/* sair.js: saiu do site (outra aba, outro programa, tela apagada), a aula pausa sozinha e o relógio para; voltou, ela continua de onde estava.
   Outra janela do próprio site em uso (a das Anotações, a tela do outro monitor) não é sair: as janelas avisam umas às outras.
   Descanso e podcast ficam de fora: são feitos para ouvir fazendo outra coisa */
(function(){
const c=window.BroadcastChannel?new BroadcastChannel('itin_foco'+(window.__contaSuf||'')):null;let ult=0,des=0,parei=null;
if(c)c.onmessage=e=>{if(e.data==='aqui'){ult=Date.now();confere()}};
const eu=()=>!document.hidden&&document.hasFocus(),noSite=()=>eu()||Date.now()-ult<1600;
const cmd=(a,f)=>{try{a.ifr.contentWindow.postMessage(JSON.stringify({event:'command',func:f,args:[],id:1,channel:'widget'}),'*')}catch(e){}};
function pausa(){const a=window.__ytAtual;if(a&&a.leve)return;if(a&&a.ifr&&a.ifr.isConnected){if(a.st===1){parei={a};cmd(a,'pauseVideo')}return}
 const v=[...document.querySelectorAll('video[data-vt-ok],video[data-vk]')].find(v=>!v.paused&&!v.ended);if(v){parei={v};v.pause()}}
function volta(){const p=parei;parei=null;if(!p)return;if(p.a){if(window.__ytAtual===p.a&&p.a.ifr&&p.a.ifr.isConnected)cmd(p.a,'playVideo')}else if(p.v.isConnected&&p.v.paused)p.v.play().catch(()=>{})}
function confere(){if(eu()&&c)c.postMessage('aqui');
 if(noSite()){des=0;if(window.__fora){window.__fora=false;volta()}return}
 const ag=Date.now();if(!des)des=ag;/* um instante fora (trocar de janela, um aviso do sistema) não pausa */if(ag-des<(document.hidden?500:1500)||window.__fora)return;window.__fora=true;pausa()}
setInterval(confere,500);for(const n of['focus','blur'])addEventListener(n,()=>setTimeout(confere,30));document.addEventListener('visibilitychange',()=>{confere();/* escondida, a página quase não roda: garante a pausa já */if(document.hidden)setTimeout(confere,600)});
window.__sair={noSite,confere};
})();
