/* controle.js: a barra de espaço (no tablet, no telefone e no computador) ou a tecla de pausa pausa ou continua o vídeo que está tocando em outro aparelho da mesma conta (o computador, por exemplo).
   Os aparelhos da pessoa ficam numa sala só deles (a mesma chave da conta, como no Meu HD), já ligados antes de a tecla ser apertada, para a ordem chegar na hora:
   1º ligação direta pela rede de casa (WebRTC; vale com um no Wi-Fi 5 GHz e outro no 2,4 GHz do mesmo roteador),
   2º ligação direta pela internet (WebRTC com STUN), 3º pelo servidor (MQTT) e, por último, pelos servidores Nostr. Um caminho caindo, entra o próximo sozinho.
   Vai para o aparelho que está tocando vídeo; se nenhum estiver, para o que foi usado por último (parado há mais de 10 minutos não conta).
   No programa do Windows, quem recebe pode pausar outra aba do programa ou mandar a tecla de mídia ao Windows (pausa o que estiver tocando no computador). */
(function(){if(window.__soLe||window.__conv)return;
const UA=navigator.userAgent,WV=window.chrome&&chrome.webview,ls=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}};
const tipo=WV?'computador':/Android|iPad|iPhone/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1?(Math.min(screen.width,screen.height)>=600?'tablet':'celular'):'computador';
const MANDA=tipo!=='computador',OCIOSO=10*60e3;
let uIn=Date.now(),pc=null,SL=null,entrando=null,uSt=0,stAnt='',parei=null;
/* ---------- o que este aparelho está fazendo ---------- */
const yt=()=>{const a=window.__ytAtual;return a&&a.ifr&&a.ifr.isConnected?a:null};
const vids=()=>[...document.querySelectorAll('video')];
const tocaAqui=()=>{const a=yt();return !!(a&&a.st===1||vids().some(v=>!v.paused&&!v.ended))};
const ocioso=()=>Math.min(Date.now()-uIn,pc&&Date.now()-pc.em<10000?pc.o+(Date.now()-pc.em):Infinity);
const estado=()=>({t:tipo,o:Math.min(ocioso(),9e8),v:tocaAqui()||!!(pc&&pc.v)?1:0,ap:ls('itin_ap')});
const avisa=forca=>{if(!SL)return;const e=estado(),k=e.v+'|'+(e.o<OCIOSO?1:0);if(!forca&&k===stAnt&&Date.now()-uSt<20000)return;stAnt=k;uSt=Date.now();try{SL.vivo({a:'st',...e})}catch(x){}};
for(const n of['pointerdown','keydown','wheel','touchstart'])addEventListener(n,()=>{const volta=Date.now()-uIn>60000;uIn=Date.now();if(volta)avisa(true)},{capture:true,passive:true});
/* tocando de novo (mesmo que a pessoa tenha dado play com a mão): o que a tecla tinha pausado já não vale */
setInterval(()=>{if(tocaAqui())parei=null;if(SL)avisa(false)},2000);
/* o programa do Windows conta quanto tempo o computador está parado e se alguma aba toca som */
/* no programa só a aba que fica acordada entra na sala (o programa avisa qual é com eu:1): as outras abas não gastam rede */
if(WV)try{WV.addEventListener('message',e=>{const d=e.data;if(d&&d.itin==='pc'){pc={o:+d.o||0,v:!!d.v,em:Date.now()};if(d.eu&&!SL&&!entrando)vai();avisa(false)}})}catch(e){}
/* ---------- pausa ou continua aqui ---------- */
const cmd=(a,f)=>{try{a.ifr.contentWindow.postMessage(JSON.stringify({event:'command',func:f,args:[],id:1,channel:'widget'}),'*')}catch(e){}};
/* semPrograma: quem chama é o próprio programa (outra aba dele), então não devolve o pedido */
function alternaAqui(semPrograma){const a=yt();
 if(a&&a.st===1){parei={a};cmd(a,'pauseVideo');return 'pausou'}
 const v=vids().find(v=>!v.paused&&!v.ended);if(v){parei={v};v.pause();return 'pausou'}
 /* só volta a tocar o que esta tecla mesma pausou */
 const p=window.__fora?null:parei;if(p){parei=null;if(p.a&&p.a===yt()){cmd(p.a,'playVideo');return 'tocou'}if(p.v&&p.v.isConnected&&p.v.paused){p.v.play().catch(()=>{});return 'tocou'}}
 if(WV&&!semPrograma){try{WV.postMessage({itin:'midia'})}catch(e){}return 'programa'}
 return ''}
window.__ctlAqui=alternaAqui;
/* ---------- a sala dos aparelhos ---------- */
function entra(){if(SL)return Promise.resolve(SL);if(entrando)return entrando;const g=ls('itinerario_gh_gist');if(!g||!window.RTCPeerConnection&&!window.WebSocket)return Promise.resolve(null);
 return entrando=(async()=>{if(!window.__rede)await(window.__trazRede?window.__trazRede():Promise.reject(new Error('sem rede')));const R=window.__rede,K=await R.chave(await R.deSemente(g,'-ctl'));
  SL=await R.sala(K,{nome:()=>tipo,ap:tipo,x:estado,chega:recebe,pares:()=>{},saiu:()=>{}});setTimeout(()=>avisa(true),400);return SL})().catch(e=>{console.warn('controle',e);entrando=null;return null})}
const eu=()=>window.__rede&&__rede.eu;
function recebe(m,p){if(!m||typeof m!=='object')return;
 if(m.a==='st'){p.cx={t:String(m.t||''),o:+m.o||0,v:m.v?1:0,ap:String(m.ap||''),em:Date.now()};return}
 if(m.a==='al'||m.a==='papel'||m.a==='acordou'){for(const f of window.__ctlOuve||[])try{f(m,p)}catch(e){}return}
 if(m.para!==eu())return;
 if(m.a==='pp'){const r=alternaAqui();try{SL.vivo({a:'ok',para:p.id,t:m.t,r,dc:!!(p.dc&&p.dc.readyState==='open')})}catch(e){}return}
 if(m.a==='ok'&&m.t){const ms=Date.now()-m.t;window.__ctlUlt={ms,r:m.r,dc:m.dc,para:p.cx&&p.cx.t};aviso(m.r?`${m.r==='tocou'?'▶':m.r==='pausou'?'⏸':'⏯'} ${p.cx&&p.cx.t||'outro aparelho'} · ${ms} ms`:'Nada tocando lá')}}
/* estado que chegou no "oi" da sala (a cada 28 s) também vale, mas o mais novo ganha */
const cx=p=>{if(p.x&&p.x.t&&p.xt&&(!p.cx||p.xt>p.cx.em))p.cx={t:p.x.t,o:+p.x.o||0,v:p.x.v?1:0,ap:String(p.x.ap||''),em:p.xt};return p.cx};
function alvo(){if(!SL)return null;const meu=ls('itin_ap'),ag=Date.now(),L=SL.pares().filter(p=>p.nm!=null&&cx(p)&&(!meu||p.cx.ap!==meu));
 /* estado de mais de 45 s é de aba que dormiu: não conta. Tocando vídeo ganha; depois o computador; depois quem foi usado por último */
 const o=p=>p.cx.o+(ag-p.cx.em),V=L.filter(p=>ag-p.cx.em<45000&&(p.cx.v||o(p)<OCIOSO));V.sort((a,b)=>(b.cx.v-a.cx.v)||((b.cx.t==='computador')-(a.cx.t==='computador'))||(o(a)-o(b)));return V[0]||null}
async function pausa(){const s=await entra();const p=s&&alvo();if(!p){const r=alternaAqui();aviso(r?'⏯ aqui mesmo':'Nenhum outro aparelho ligado agora');return}
 s.vivo({a:'pp',para:p.id,t:Date.now()})}
window.__ctlPausa=pausa;window.__ctl={entra,alvo,pausa,get sala(){return SL},estado};
/* ---------- tecla ---------- */
/* barra de espaço também, mas só quando não está digitando: fora de campo de texto e fora das Notas (lá o espaço segura para arrastar a folha) */
const digitando=()=>{const f=document.activeElement;return !!(f&&(/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)||f.isContentEditable))||!!document.getElementById('rsc')||e2()};
const e2=()=>!!document.querySelector('#lt.on,.nt-jan,dialog[open]');
/* no computador o espaço só é tomado quando há vídeo para pausar ou continuar (aqui ou em outro aparelho); sem vídeo, continua rolando a página */
let uFora=0;/* última ordem mandada a outro aparelho: o mesmo espaço continua o que pausou */
const foraToca=()=>{if(!SL)return false;const meu=ls('itin_ap'),ag=Date.now();return SL.pares().some(p=>p.nm!=null&&cx(p)&&p.cx.v&&ag-p.cx.em<45000&&(!meu||p.cx.ap!==meu))};
addEventListener('keydown',e=>{if(e.repeat)return;const esp=e.key===' '&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey;
 const come=()=>{e.preventDefault();e.stopPropagation()};
 if(!MANDA){if(!esp||digitando())return;
  if(tocaAqui()||parei||pc&&pc.v){come();alternaAqui()}else if(foraToca()||Date.now()-uFora<30*60e3){come();uFora=Date.now();pausa()}return}
 if(e.key==='MediaPlayPause'||e.key==='Pause'||e.code==='Pause'||esp&&!digitando()){come();pausa()}},true);
/* aviso curto no canto */
let tA=0;function aviso(t){let d=document.getElementById('ctlAv');if(!d){d=document.createElement('div');d.id='ctlAv';d.setAttribute('role','status');d.style.cssText='position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;background:#13261f;color:#fff;padding:8px 14px;border-radius:20px;font:600 14px system-ui,sans-serif;box-shadow:0 4px 18px #0005;pointer-events:none;transition:opacity .25s';document.body.appendChild(d)}
 d.textContent=t;d.style.opacity='1';clearTimeout(tA);tA=setTimeout(()=>{d.style.opacity='0'},1600)}
/* entra na sala logo depois de abrir, sem atrapalhar a abertura */
const vai=()=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(()=>entra(),{timeout:6000});
if(ls('itinerario_gh_gist')&&!WV)setTimeout(vai,4000);
})();
