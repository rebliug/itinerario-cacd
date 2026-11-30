/* Lembra até que minuto você assistiu cada videoaula; vai junto com o progresso (sincroniza site e app do PC) */
(function(){
const ks=k=>String(k).split('\n').filter(Boolean);
const hm=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,'0');return h?h+':'+p(m)+':'+p(x):m+':'+p(x)};
window.__vtHm=hm;
window.__vtGet=k=>{try{const v=S.vt||{};let b=null;for(const x of ks(k)){const r=v[x];if(r&&(!b||(r.ts||0)>(b.ts||0)))b=r}return b&&b.t>=5?b:null}catch(e){return null}};
window.__vtSet=(k,t,d)=>{try{if(!S.vt)S.vt={};t=Math.floor(t||0);d=Math.floor(d||0);
 const fim=d>60&&t>=d-15,r={t:fim?0:t,d,ts:Date.now()};if(fim)r.ok=1;
 for(const x of ks(k))S.vt[x]=r;if(fim&&S.aulaOk)for(const x of ks(k))S.aulaOk[x]=true;
 save()}catch(e){}};
/* contagem a cada ~15 s, para não encher a internet */
const ult={};
window.__vtTick=(k,t,d,forca)=>{const a=ult[k]||0,agora=Date.now();if(!forca&&agora-a<15000)return;if(t<5&&!forca)return;ult[k]=agora;window.__vtSet(k,t,d)};
/* vídeos locais do PC: qualquer <video> com data-vk (ou o nome do arquivo) */
const chave=v=>v.dataset.vk||('v:'+decodeURIComponent((v.currentSrc||v.src||'').split('?')[0].split('/').pop()));
document.addEventListener('loadedmetadata',e=>{const v=e.target;if(!v||v.tagName!=='VIDEO'||v.dataset.vtOk)return;v.dataset.vtOk='1';
 const r=window.__vtGet(chave(v));if(r&&r.t<(v.duration||1e9)-15){try{v.currentTime=r.t}catch(x){}}},true);
document.addEventListener('timeupdate',e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.dataset.vtOk)window.__vtTick(chave(v),v.currentTime,v.duration)},true);
['pause','ended'].forEach(n=>document.addEventListener(n,e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.dataset.vtOk)window.__vtTick(chave(v),v.currentTime,v.duration,true)},true));
/* vídeos do YouTube no site: o player manda o minuto atual por mensagem */
window.__ytAtual=null;
window.addEventListener('message',e=>{if(!/youtube(-nocookie)?\.com$/.test(String(e.origin).replace(/^https?:\/\//,'')))return;
 let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(x){return}
 const i=d&&d.info;if(!i||!window.__ytAtual||typeof i.currentTime!=='number')return;
 const a=window.__ytAtual;a.t=i.currentTime;if(i.duration)a.d=i.duration;
 if(i.playerState===1)window.__vtTick(a.k,a.t,a.d);else if(i.playerState===2||i.playerState===0)window.__vtTick(a.k,a.t,a.d,true)});
window.addEventListener('pagehide',()=>{const a=window.__ytAtual;if(a)window.__vtTick(a.k,a.t,a.d,true)});
})();
