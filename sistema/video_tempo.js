/* Lembra até que minuto você assistiu cada videoaula; vai junto com o progresso (sincroniza site e app do PC) */
(function(){
const ks=k=>String(k).split('\n').filter(Boolean);
const hm=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,'0');return h?h+':'+p(m)+':'+p(x):m+':'+p(x)};
window.__vtHm=hm;
/* aula já vista: não guarda nem retoma o minuto */
const visto=k=>{try{return ks(k).some(x=>(S.aulaOk&&S.aulaOk[x])||(S.vt&&S.vt[x]&&S.vt[x].ok))}catch(e){return false}};
window.__vtVisto=visto;
window.__vtGet=k=>{try{if(visto(k))return null;const v=S.vt||{};let b=null;for(const x of ks(k)){const r=v[x];if(r&&(!b||(r.ts||0)>(b.ts||0)))b=r}return b&&b.t>=5?b:null}catch(e){return null}};
/* lento: grava neste aparelho na hora e manda para a internet junto com o próximo envio (até 30 s) */
const grava=lento=>{window.__ghLento=!!lento;try{save()}catch(e){}finally{window.__ghLento=false}};
window.__vtSet=(k,t,d,lento)=>{try{if(!S.vt)S.vt={};t=Math.floor(t||0);d=Math.floor(d||0);
 const fim=d>60&&t>=d-15,r={t:fim?0:t,d,ts:Date.now()};if(fim)r.ok=1;
 for(const x of ks(k))S.vt[x]=r;if(fim&&S.aulaOk)for(const x of ks(k))S.aulaOk[x]=true;
 grava(lento&&!fim)}catch(e){}};
/* durante o vídeo, grava a cada 15 s; ao pausar, fechar ou sair da página, grava na hora */
const ult={};
window.__vtTick=(k,t,d,forca)=>{if(!k)return;if(visto(k))return;const agora=Date.now(),u=ult[k]||(ult[k]={l:0,t:-1});
 if(!forca&&(agora-u.l<15000||t<5))return;
 if(forca&&Math.abs(t-u.t)<1)return;
 u.l=agora;u.t=t;window.__vtSet(k,t,d,!forca)};

/* vídeos do computador (app do PC): qualquer <video> com data-vk (ou o nome do arquivo) */
const chave=v=>v.dataset.vk||('v:'+decodeURIComponent((v.currentSrc||v.src||'').split('?')[0].split('/').pop()));
const tocou=v=>v.played&&v.played.length>0;
document.addEventListener('loadedmetadata',e=>{const v=e.target;if(!v||v.tagName!=='VIDEO'||v.dataset.vtOk)return;v.dataset.vtOk='1';v.dataset.vtAt=String(Date.now());
 const r=window.__vtGet(chave(v));if(r&&r.t<(v.duration||1e9)-15){try{v.currentTime=r.t}catch(x){}}
 if(window.__ghAgora)window.__ghAgora()},true);
document.addEventListener('timeupdate',e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.dataset.vtOk&&!v.paused)window.__vtTick(chave(v),v.currentTime,v.duration)},true);
['pause','ended'].forEach(n=>document.addEventListener(n,e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.dataset.vtOk&&tocou(v))window.__vtTick(chave(v),v.currentTime,v.duration,true)},true));

/* vídeos do YouTube no site: o player avisa o minuto atual por mensagem */
window.__ytAtual=null;
window.__ytOuvir=fr=>{const a=window.__ytAtual;if(!a||!fr)return;a.ifr=fr;a.aberto=Date.now();a.ok=false;let n=0;
 const chama=()=>{if(window.__ytAtual!==a||a.ok||n++>40)return;try{fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(e){}setTimeout(chama,500)};
 fr.addEventListener('load',()=>{n=0;chama()});chama();
 if(window.__ghAgora)window.__ghAgora()};
window.addEventListener('message',e=>{const a=window.__ytAtual;if(!a||!a.ifr||e.source!==a.ifr.contentWindow)return;
 let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(x){return}if(!d||typeof d!=='object')return;a.ok=true;
 let i=d.info;if(d.event==='onStateChange'&&typeof i==='number')i={playerState:i};if(!i||typeof i!=='object')return;
 if(typeof i.duration==='number'&&i.duration>0)a.d=i.duration;
 if(typeof i.currentTime==='number')a.t=i.currentTime;
 if(typeof i.playerState==='number'&&i.playerState!==a.st){a.st=i.playerState;if(a.st===1)a.tocou=true;else if((a.st===2||a.st===0)&&a.tocou)window.__vtTick(a.k,a.t,a.d,true)}
 if(a.st===1)window.__vtTick(a.k,a.t,a.d)});

/* trocou de app, bloqueou a tela ou fechou a aba: grava o minuto antes de sair */
const salvaTudo=()=>{const a=window.__ytAtual;if(a&&a.tocou)window.__vtTick(a.k,a.t,a.d,true);
 document.querySelectorAll('video[data-vt-ok]').forEach(v=>{if(tocou(v))window.__vtTick(chave(v),v.currentTime,v.duration,true)})};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')salvaTudo()});
window.addEventListener('pagehide',salvaTudo);

/* chegou o minuto de outro aparelho logo depois de abrir o vídeo: pula para lá */
window.addEventListener('progresso-sync',()=>{const ag=Date.now(),a=window.__ytAtual;
 if(a&&a.ifr&&ag-(a.aberto||0)<30000){const r=window.__vtGet(a.k);if(r&&r.t>(a.t||0)+5){a.t=r.t;
  try{a.ifr.contentWindow.postMessage(JSON.stringify({event:'command',func:'seekTo',args:[r.t,true],id:1,channel:'widget'}),'*')}catch(e){}}}
 document.querySelectorAll('video[data-vt-ok]').forEach(v=>{if(ag-(+v.dataset.vtAt||0)>30000)return;const r=window.__vtGet(chave(v));
  if(r&&r.t>v.currentTime+5&&r.t<(v.duration||1e9)-15){try{v.currentTime=r.t}catch(e){}}})});
})();

/* Aba "Minhas aulas": o menu sempre abre a lista de cursos, e o botão voltar do celular sai do curso para a lista */
(function(){
if(typeof window.go!=='function'||typeof window.render!=='function'||typeof AC==='undefined')return;
let visto=history.state;
for(const m of ['pushState','replaceState']){const o=history[m];history[m]=function(){const r=o.apply(this,arguments);visto=history.state;return r}}
const g=window.go;
window.go=function(p,f){if(p==='aulas'&&!f){AC=null;AQ=''}return g.apply(this,arguments)};
const r=window.render;
window.render=function(){
 if(page==='aulas'){const s=history.state;
  if(s!==visto){visto=s;if(s&&s.p==='aulas'){AC=s.ac==null?null:s.ac;AQ=''}}
  else{const atual=s&&s.p==='aulas'&&s.ac!=null?s.ac:null;
   if(AC!==atual)try{
    if(AC==null)history.back();
    else{const ns=Object.assign({},s||{},{p:'aulas',ac:AC});if(atual==null)history.pushState(ns,'');else history.replaceState(ns,'')}}catch(e){}}}
 return r.apply(this,arguments)};
})();
