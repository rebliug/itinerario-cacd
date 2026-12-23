/* Lembra até que minuto você assistiu cada videoaula. Várias formas de conferir:
   1) onde parou (último minuto), 2) ponto mais longe, 3) trechos realmente vistos (% da aula),
   4) histórico de sessões (dia, de-até), 5) marcação manual "parei aqui", 6) estimativa pelo relógio
   quando o player não informa o minuto. Vai junto com o progresso (sincroniza site e app do PC). */
(function(){
const ks=k=>String(k).split('\n').filter(Boolean);
const hm=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,'0');return h?h+':'+p(m)+':'+p(x):m+':'+p(x)};
window.__vtHm=hm;
const B=30; /* tamanho de cada trecho, em segundos */
const bits={nov:n=>'0'.repeat(Math.ceil(n/4)),
 get:(c,i)=>{const h=parseInt(c[i>>2]||'0',16);return (h>>(i&3))&1},
 set:(c,i)=>{let a=c.split('');while(a.length<=(i>>2))a.push('0');a[i>>2]=(parseInt(a[i>>2],16)|(1<<(i&3))).toString(16);return a.join('')},
 or:(x,y)=>{x=x||'';y=y||'';let o='';for(let i=0;i<Math.max(x.length,y.length);i++)o+=(parseInt(x[i]||'0',16)|parseInt(y[i]||'0',16)).toString(16);return o},
 conta:c=>{let n=0;for(const ch of c||'')n+=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4][parseInt(ch,16)];return n}};
window.__vtBits=bits;
const visto=k=>{try{return ks(k).some(x=>(S.aulaOk&&S.aulaOk[x])||(S.vt&&S.vt[x]&&S.vt[x].ok))}catch(e){return false}};
window.__vtVisto=visto;
/* registro completo (mesmo de aula já vista) */
const rec=k=>{try{const v=S.vt||{};let b=null;for(const x of ks(k)){const r=v[x];if(r&&(!b||(r.ts||0)>(b.ts||0)))b=r}return b}catch(e){return null}};
window.__vtRec=rec;
const pct=r=>{if(!r||!r.d)return 0;const n=Math.ceil(r.d/B);return Math.min(100,Math.round(bits.conta(r.c)/n*100))};
window.__vtPct=pct;
window.__vtGet=k=>{try{if(visto(k))return null;const b=rec(k);return b&&b.t>=5?b:null}catch(e){return null}};
const grava=lento=>{window.__ghLento=!!lento;try{save()}catch(e){}finally{window.__ghLento=false}};
/* sessão aberta de cada vídeo neste aparelho */
const ses={};
window.__vtSet=(k,t,d,lento,o)=>{try{o=o||{};if(!S.vt)S.vt={};t=Math.floor(t||0);d=Math.floor(d||0)||((rec(k)||{}).d||0);
 const p=rec(k)||{},c0=p.c||'';let c=c0;
 if(o.de!=null&&d){for(let i=Math.floor(o.de/B);i<=Math.floor(t/B);i++)c=bits.set(c,i)}
 const fimReal=d>60&&t>=d-15,cob=d?bits.conta(c)/Math.ceil(d/B):0,fim=fimReal||cob>=0.9;
 const r={t:fimReal?0:t,d,ts:Date.now(),m:Math.max(p.m||0,t),c,l:(p.l||[]).slice(-19)};
 if(p.z)r.z=p.z;
 if(o.manual)r.man=Date.now();else if(p.man)r.man=p.man;
 if(o.est)r.e=t;else if(p.e&&!o.manual)r.e=p.e;
 const s=ses[k];if(s){const ult=r.l[r.l.length-1];const it={i:s.i,de:s.de,ate:t,dev:(navigator.userAgent.match(/Android|iPhone|iPad|Windows|Mac/)||['?'])[0]};
  if(ult&&ult.i===s.i)r.l[r.l.length-1]=it;else r.l.push(it)}
 if(fim)r.ok=1;
 for(const x of ks(k))S.vt[x]=r;if(fim&&S.aulaOk&&!navigator.webdriver)for(const x of ks(k))S.aulaOk[x]=true;
 grava(lento&&!fim)}catch(e){}};
/* durante o vídeo: grava a cada 5 s; ao pausar, fechar ou sair: na hora */
const ult={};
const trava={}; /* logo depois de apagar, ignora os avisos atrasados do player */
window.__vtTick=(k,t,d,forca)=>{if(!k)return;const agora=Date.now();if(trava[k]>agora)return;const u=ult[k]||(ult[k]={l:0,t:-1,w:0,de:null});
 if(!ses[k])ses[k]={i:agora,de:Math.floor(t||0)};
 /* trecho contínuo desde o último aviso: conta como assistido */
 let de=null;if(u.t>=0&&t>u.t&&t-u.t<=((agora-u.w)/1000)*2.2+3)de=u.de!=null?u.de:u.t;
 if(de==null)u.de=t;else u.de=de;
 u.w=agora;
 if(!forca&&(agora-u.l<5000||t<5)){u.t=t;return}
 if(forca&&Math.abs(t-u.t)<1&&agora-u.l<5000)return;
 u.l=agora;u.t=t;window.__vtSet(k,t,d,!forca,{de:u.de});u.de=t};
window.__vtFimSes=k=>{delete ses[k];delete ult[k]};

/* vídeos do computador (app do PC) */
const chave=v=>v.dataset.vk||('v:'+decodeURIComponent((v.currentSrc||v.src||'').split('?')[0].split('/').pop()));
const tocou=v=>v.played&&v.played.length>0;
document.addEventListener('loadedmetadata',e=>{const v=e.target;if(!v||v.tagName!=='VIDEO'||v.dataset.vtOk)return;v.dataset.vtOk='1';v.dataset.vtAt=String(Date.now());
 const r=window.__vtGet(chave(v));if(r&&r.t<(v.duration||1e9)-15){try{v.currentTime=r.t}catch(x){}}
 if(window.__ghAgora)window.__ghAgora()},true);
document.addEventListener('timeupdate',e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.dataset.vtOk&&!v.paused)window.__vtTick(chave(v),v.currentTime,v.duration)},true);
['pause','ended'].forEach(n=>document.addEventListener(n,e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.dataset.vtOk&&tocou(v))window.__vtTick(chave(v),v.currentTime,v.duration,true)},true));

/* vídeos do YouTube: o player avisa o minuto por mensagem; reforça o pedido a cada 5 s */
window.__ytAtual=null;
const yt=(fr,func,args)=>{try{fr.contentWindow.postMessage(JSON.stringify({event:'command',func,args:args||[],id:1,channel:'widget'}),'*')}catch(e){}};
window.__ytOuvir=fr=>{const a=window.__ytAtual;if(!a||!fr)return;a.ifr=fr;a.aberto=Date.now();window.__vtFimSes(a.k);a.ok=false;a.msg=0;a.t0=a.t||0;
 const chama=()=>{if(window.__ytAtual!==a)return;try{fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(e){}
  setTimeout(chama,a.ok?5000:700)};
 fr.addEventListener('load',chama);chama();
 if(window.__ghAgora)window.__ghAgora()};
window.addEventListener('message',e=>{const a=window.__ytAtual;if(!a||!a.ifr||e.source!==a.ifr.contentWindow)return;
 let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(x){return}if(!d||typeof d!=='object')return;a.ok=true;a.msg=Date.now();
 let i=d.info;if(d.event==='onStateChange'&&typeof i==='number')i={playerState:i};if(!i||typeof i!=='object')return;
 if(typeof i.duration==='number'&&i.duration>0)a.d=i.duration;
 if(typeof i.currentTime==='number')a.t=i.currentTime;
 if(typeof i.playerState==='number'&&i.playerState!==a.st){a.st=i.playerState;if(a.st===1){a.tocou=true;a.tocWall=Date.now()}else if((a.st===2||a.st===0)&&a.tocou)window.__vtTick(a.k,a.t,a.d,true)}
 if(a.st===1)window.__vtTick(a.k,a.t,a.d)});
/* estimativa pelo relógio: se o player não informar nada por 15 s, conta o tempo de tela aberta */
setInterval(()=>{const a=window.__ytAtual;if(!a||!a.ifr)return;const ag=Date.now();
 if(document.visibilityState!=='visible'){a.vis=null;return}
 if(!a.ok||ag-(a.msg||0)>15000){a.sem=true;if(a.vis==null)a.vis=ag;a.estT=(a.estT||0)+5;
  const t=(a.t0||0)+a.estT;if(a.estT%30===0)window.__vtSet(a.k,t,a.d||0,true,{est:1})}else a.sem=false},5000);

const salvaTudo=()=>{const a=window.__ytAtual;if(a&&a.tocou)window.__vtTick(a.k,a.t,a.d,true);
 document.querySelectorAll('video[data-vt-ok]').forEach(v=>{if(tocou(v))window.__vtTick(chave(v),v.currentTime,v.duration,true)})};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')salvaTudo()});
window.addEventListener('pagehide',salvaTudo);window.addEventListener('blur',salvaTudo);document.addEventListener('freeze',salvaTudo);

window.addEventListener('progresso-sync',()=>{const ag=Date.now(),a=window.__ytAtual;
 if(a&&a.ifr&&ag-(a.aberto||0)<30000){const r=window.__vtGet(a.k);if(r&&r.t>(a.t||0)+5){a.t=r.t;yt(a.ifr,'seekTo',[r.t,true])}}
 document.querySelectorAll('video[data-vt-ok]').forEach(v=>{if(ag-(+v.dataset.vtAt||0)>30000)return;const r=window.__vtGet(chave(v));
  if(r&&r.t>v.currentTime+5&&r.t<(v.duration||1e9)-15){try{v.currentTime=r.t}catch(e){}}})});

/* painel "Onde eu parei" embaixo do vídeo aberto */
const lerHM=s=>{const p=String(s).trim().split(':').map(Number);if(p.some(isNaN)||!p.length)return null;return p.reduce((a,b)=>a*60+b,0)};
window.__vtIr=t=>{const a=window.__ytAtual;if(!a||!a.ifr)return;a.t=t;yt(a.ifr,'seekTo',[t,true]);yt(a.ifr,'playVideo')};
window.__vtAqui=()=>{const a=window.__ytAtual;if(!a)return;const inp=document.getElementById('vtMan');let t=inp&&inp.value?lerHM(inp.value):a.t;
 if(t==null){alertaVT('Escreva assim: 1:05:30');return}
 window.__vtSet(a.k,t,a.d||0,false,{manual:1});a.t=t;a.t0=t;a.estT=0;if(inp)inp.value='';alertaVT('📌 Guardado: parei em '+hm(t));pinta()};
const alertaVT=m=>{const el=document.getElementById('vtMsg');if(el){el.textContent=m;setTimeout(()=>{if(el.textContent===m)el.textContent=''},4000)}};
const dia=ts=>{try{return new Date(ts).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
/* trechos assistidos viram faixas na barra (cada trecho = 30 s) */
const faixas=(r,d)=>{if(!d||!r||!r.c)return'';const n=Math.ceil(d/B),out=[];let ini=-1;
 for(let i=0;i<=n;i++){const on=i<n&&bits.get(r.c,i);if(on&&ini<0)ini=i;if(!on&&ini>=0){out.push([ini,i]);ini=-1}}
 return out.slice(0,80).map(([x,y])=>`<i style="left:${(x/n*100).toFixed(2)}%;width:${((y-x)/n*100).toFixed(2)}%"></i>`).join('')};
const pinta=()=>{const a=window.__ytAtual;const lugar=document.querySelector('.sala-bar')||document.querySelector('#ytPlayer .yt-ft');
 let p=document.getElementById('vtInfo');
 if(!a||!lugar){if(p)p.remove();return}
 if(!p){p=document.createElement('div');p.id='vtInfo';p.className='vt-info';lugar.insertAdjacentElement('afterend',p)}
 const r=rec(a.k)||{},d=a.d||r.d||0,pc=pct(Object.assign({},r,{d})),longe=d?Math.min(100,(r.m||0)/d*100):0;
 const ses=(r.l||[]).slice(-6).reverse().map(s=>`<li>${dia(s.i)}: de ${hm(s.de)} até ${hm(s.ate)} <small>(${s.dev})</small></li>`).join('');
 const conexao=a.ok&&!a.sem?'🟢 Player conectado: o minuto é guardado a cada 5 segundos.':(a.sem?'🟡 O player não está avisando o minuto.':'⏳ Conectando ao player…');
 const det=p.querySelector('details'),aberto=det?det.open:false;
 const html=`<div class="vt-top"><div class="vt-bar" title="Faixas verdes: trechos que você assistiu. Risco amarelo: ponto mais longe.">${faixas(r,d)}${r.m?`<b style="left:${longe.toFixed(2)}%"></b>`:''}</div><button type="button" class="b vt-ap-b" onclick="__vtApAbre(this)">🗑 Apagar</button></div><details class="vt-det"${aberto?' open':''}><summary>
  <span class="vt-txt">${r.t>=5||r.m>=5?`Parou em <b>${hm(r.t||0)}</b>`:'Ainda não começou'}${d?` <span class="vt-de">de ${hm(d)}</span>`:''}<span class="vt-pc"> · <b>${pc}%</b> assistido</span></span>
  <span class="vt-mais">Detalhes</span></summary>
  <div class="vt-corpo">
   <div class="vt-l3"><button class="b" type="button" onclick="__vtIr(${r.t||0})">⏪ Voltar para onde parei (${hm(r.t||0)})</button><button class="b" type="button" onclick="__vtIr(${r.m||0})">⏩ Ir para o ponto mais longe (${hm(r.m||0)})</button></div>
   <div class="vt-l3"><label for="vtMan">Parei em</label><input id="vtMan" placeholder="1:05:30" inputmode="numeric" size="8"><button class="b p" type="button" onclick="__vtAqui()">📌 Guardar</button><span id="vtMsg" role="status"></span></div>
   <p class="vt-nota">Deixe em branco e toque em Guardar para salvar o minuto atual do vídeo.</p>
   <p class="vt-nota">${conexao}${r.man?` · Última marcação manual: ${dia(r.man)}`:''}${r.e?` · Estimativa pelo tempo de tela: ${hm(r.e)}`:''}</p>
   ${ses?`<div><b class="vt-sub">Últimas vezes que você assistiu</b><ul>${ses}</ul></div>`:''}
  </div></details>
  ${a.sem?`<div class="vt-aviso">🟡 O player não está avisando o minuto. Estou guardando uma estimativa pelo tempo de tela. Para ter certeza, abra Detalhes e marque "Parei em".</div>`:''}`;
 const foco=document.activeElement&&p.contains(document.activeElement);
 const chave=html.replace(/<details class="vt-det"( open)?>/,'');
 if(!foco&&p.dataset.h!==chave){p.innerHTML=html;p.dataset.h=chave}};
/* ---------- apagar o progresso: tudo ou só uma faixa ---------- */
/* z = hora da última limpeza: na junção com outro aparelho, vale quem apagou por último (senão as faixas voltariam) */
let desf=null;
const regrava=(k,n)=>{const g=Date.now();n=Object.assign(n,{z:g,ts:g});if(!S.vt)S.vt={};for(const x of ks(k))S.vt[x]=n;delete ses[k];delete ult[k];trava[k]=g+2500;grava(false)};
const cobre=(c,d)=>d?bits.conta(c)/Math.ceil(d/B):0;
window.__vtApaga=(k,de,ate)=>{const r=rec(k);if(!r)return false;desf={k,r:JSON.parse(JSON.stringify(r))};const n=JSON.parse(JSON.stringify(r)),a=window.__ytAtual;
 if(de==null){n.t=0;n.m=0;n.c='';n.l=[];delete n.ok;delete n.man;delete n.e;regrava(k,n);
  if(a&&a.k===k){a.t=0;a.t0=0;a.estT=0;a.tocou=false;if(a.ifr){yt(a.ifr,'pauseVideo');yt(a.ifr,'seekTo',[0,true])}}return true}
 const i0=Math.floor(de/B),i1=Math.ceil(ate/B),h=(n.c||'').split('');
 for(let i=i0;i<i1;i++)if(h[i>>2])h[i>>2]=(parseInt(h[i>>2],16)&~(1<<(i&3))).toString(16);
 n.c=h.join('');let u=0;for(let i=0;i<n.c.length*4;i++)if(bits.get(n.c,i))u=i+1;
 const ini=i0*B,fim=i1*B;if((n.m||0)>ini&&n.m<=fim)n.m=Math.min(u*B,n.d||1e9);if((n.t||0)>ini&&n.t<=fim)n.t=ini;
 if(cobre(n.c,n.d)<.9)delete n.ok;regrava(k,n);return true};
window.__vtDesfaz=()=>{if(!desf)return;regrava(desf.k,desf.r);desf=null;pinta();painelAp('↩️ Voltou como estava.')};
let AP=null;
const faixaEm=(r,d,t)=>{const n=Math.ceil(d/B);let i=Math.min(n-1,Math.floor(t/B));if(!r.c||!bits.get(r.c,i))return null;let x=i,y=i+1;while(x>0&&bits.get(r.c,x-1))x--;while(y<n&&bits.get(r.c,y))y++;return[x*B,Math.min(d,y*B)]};
function painelAp(msg){const a=window.__ytAtual,vi=document.getElementById('vtInfo');let p=document.getElementById('vtApaga');if(!a||!vi){if(p)p.remove();AP=null;return}
 const r=rec(a.k)||{},d=Math.floor(a.d||r.d||0),tem=(r.c&&bits.conta(r.c)>0)||r.t||r.m;
 if(!AP||AP.k!==a.k){const f=d&&r.c?faixaEm(r,d,[...Array(Math.ceil(d/B)).keys()].find(i=>bits.get(r.c,i))*B||0):null;AP={k:a.k,de:f?f[0]:0,ate:f?f[1]:d}}
 if(!p){p=document.createElement('div');p.id='vtApaga';p.className='vt-info vt-ap';vi.insertAdjacentElement('afterend',p)}
 p.innerHTML=`<div class="vt-ap-h"><b>Apagar progresso</b><button type="button" class="b" onclick="__vtApFecha()">Fechar</button></div>
  ${msg?`<p class="vt-ap-m" role="status">${msg}${desf&&desf.k===a.k?' <button type="button" class="b" onclick="__vtDesfaz()">Desfazer</button>':''}</p>`:''}
  ${tem?`${d?`<div class="vt-bar vt-bar2" onclick="__vtApToca(event)">${faixas(r,d)}<u id="vtSel"></u></div>
   ${[['de','De'],['ate','Até']].map(([c,n])=>`<div class="vt-ap-l"><label for="vtA_${c}">${n}</label><input id="vtA_${c}" inputmode="numeric" onchange="__vtApTxt('${c}',this.value)"><input type="range" aria-label="${n}" id="vtR_${c}" min="0" max="${d}" step="${B}" oninput="__vtApSet('${c}',+this.value)"></div>`).join('')}
   <button type="button" class="b p" id="vtApF" onclick="__vtApVai()"></button>`:''}
   <button type="button" class="b vt-ap-t" onclick="__vtApVai(1)">🗑 Apagar tudo</button>`:'<p class="vt-nota">Nada marcado neste vídeo.</p>'}`;
 if(tem&&d)apPinta(d)}
const apPinta=d=>{const e=i=>document.getElementById(i);if(!e('vtSel'))return;
 for(const c of['de','ate']){e('vtA_'+c).value=hm(AP[c]);e('vtR_'+c).value=AP[c]>=d-B&&c==='ate'?d:AP[c]}
 e('vtSel').style.cssText=`left:${AP.de/d*100}%;width:${Math.max(.6,(AP.ate-AP.de)/d*100)}%`;const f=e('vtApF');f.textContent=`Apagar de ${hm(AP.de)} até ${hm(AP.ate)}`;f.disabled=AP.ate<=AP.de};
const apD=()=>{const a=window.__ytAtual;return a?Math.floor(a.d||(rec(a.k)||{}).d||0):0};
window.__vtApSet=(c,v)=>{const d=apD();if(!AP||!d)return;v=Math.max(0,Math.min(d,v));if(d-v<B&&c==='ate')v=d;AP[c]=v;if(AP.ate<AP.de)AP[c==='de'?'ate':'de']=v;apPinta(d)};
window.__vtApTxt=(c,v)=>{const t=lerHM(v);if(t!=null)window.__vtApSet(c,t);else apPinta(apD())};
window.__vtApToca=e=>{const a=window.__ytAtual,d=apD();if(!a||!d||!AP)return;const q=e.currentTarget.getBoundingClientRect(),f=faixaEm(rec(a.k)||{},d,Math.max(0,(e.clientX-q.left)/q.width*d));if(f){AP.de=f[0];AP.ate=f[1];apPinta(d)}};
window.__vtApVai=tudo=>{const a=window.__ytAtual;if(!a||!AP)return;if(tudo&&!confirm('Apagar todo o progresso deste vídeo?'))return;
 const x=AP.de,y=AP.ate;if(!tudo&&y<=x)return;if(!window.__vtApaga(a.k,tudo?null:x,y))return;AP=null;pinta();painelAp(tudo?'✓ Progresso apagado.':`✓ Apagado de ${hm(x)} até ${hm(y)}.`)};
window.__vtApFecha=()=>{const p=document.getElementById('vtApaga');if(p)p.remove();AP=null};
window.__vtApAbre=b=>{if(b)b.blur();if(document.getElementById('vtApaga'))window.__vtApFecha();else painelAp()};
setInterval(()=>{const p=document.getElementById('vtApaga');if(p&&(!AP||!window.__ytAtual||window.__ytAtual.k!==AP.k||!document.getElementById('vtInfo')))window.__vtApFecha()},1000);
setInterval(pinta,2000);
const css=document.createElement('style');css.textContent=`.vt-info{margin:12px 0 4px;padding:12px 14px;background:var(--card);border:1px solid var(--line);border-radius:12px;font-size:14px;line-height:1.45}
.vt-info summary{display:flex;align-items:center;gap:10px;cursor:pointer;list-style:none;min-height:28px}
.vt-info summary::-webkit-details-marker{display:none}
.vt-info .vt-txt{min-width:0}.vt-info .vt-de{color:var(--mut)}
.vt-info .vt-mais{margin-left:auto;flex:none;font-size:13px;font-weight:650;color:var(--acc)}
.vt-info .vt-mais::after{content:"";display:inline-block;width:6px;height:6px;margin-left:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-3px)}
.vt-info details[open] .vt-mais::after{transform:rotate(-135deg) translateY(-1px)}
.vt-bar{position:relative;height:8px;border-radius:99px;background:var(--line);margin:4px 0 10px}
.vt-bar i{position:absolute;top:0;bottom:0;min-width:2px;background:var(--ok,#1f7a45);border-radius:99px}
.vt-bar b{position:absolute;top:-4px;width:3px;height:16px;margin-left:-1px;background:var(--gold,#c9973a);border-radius:2px}
.vt-top{display:flex;align-items:center;gap:14px;margin-bottom:6px}.vt-top .vt-bar{flex:1;margin:0}:root .vt-ap-b{flex:none;min-height:36px;padding:0 12px;font-size:13px}
.vt-ap{display:flex;flex-direction:column;gap:12px}.vt-ap-h{display:flex;align-items:center;justify-content:space-between}
.vt-ap-m{margin:0;font-weight:600;color:var(--ok)}.vt-ap-m .b{margin-left:8px}
.vt-bar2{height:22px;border-radius:7px;margin:4px 0;cursor:pointer;overflow:hidden}.vt-bar2 i{border-radius:0}
.vt-bar2 u{position:absolute;top:0;bottom:0;background:rgba(214,48,49,.5);border:2px solid #d63031;box-sizing:border-box;pointer-events:none}
.vt-ap-l{display:grid;grid-template-columns:2.2em 6em minmax(0,1fr);gap:10px;align-items:center}.vt-ap-l label{font-weight:600}.vt-info .vt-ap-l input{width:100%;min-width:0;box-sizing:border-box}.vt-info .vt-ap-l input[type=range]{padding:0;border:0;min-height:36px;accent-color:#d63031}
:root .vt-ap .vt-ap-t{color:#c62828}:root[data-tema=escuro] .vt-ap .vt-ap-t{color:#ff8a80}
.vt-corpo{display:flex;flex-direction:column;gap:10px;margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}
.vt-l3{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.vt-l3 label{font-weight:600}
.vt-info input{width:7.5em;padding:8px 10px;border-radius:9px;border:1px solid var(--line);background:transparent;color:inherit;font:inherit}
.vt-nota{margin:0;font-size:13px;color:var(--mut)}
.vt-sub{font-size:13px}
.vt-info ul{margin:4px 0 0 18px;padding:0;font-size:13px}
.vt-aviso{margin-top:10px;padding:8px 10px;border-radius:9px;background:var(--warnb,#fff3d6);color:var(--warn,#9a6400);font-size:13px}
#vtMsg{font-weight:600;font-size:13px}
@media(max-width:760px){.vt-l3 .b{flex:1 1 auto}}`;document.head.appendChild(css);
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
