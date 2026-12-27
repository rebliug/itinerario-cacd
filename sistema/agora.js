/* agora.js: que aula está tocando agora, em qualquer aparelho da pessoa. Vai na hora, cifrado, direto entre os aparelhos dela (rede.js),
   sem esperar o progresso subir. Quem usa: a matéria automática das Anotações e a tela do outro monitor. Só liga quando há vídeo tocando, nota aberta ou a tela do monitor */
(function(){
const K=window.__hrK;if(!K)return;
const tem=()=>{try{return localStorage.getItem('itinerario_gh_gist')||''}catch(e){return''}};
let SL=null,indo=null,eu=null,ant='',tEnv=0;const PR=new Map();
/* caneta no tablet e questão que está sendo feita, neste aparelho e nos outros (hora local de cada uma) */
const VV=new Map();let penEu=0,qEu=null,antV='',tV=0;
const escrita=()=>{let t=penEu;for(const v of VV.values())t=Math.max(t,v.w);return t};
window.__escrevendo=()=>{const t=escrita();return t?Date.now()-t:1e9};
window.__qViva=(m)=>{if(m!==undefined){qEu={m,t:Date.now()};return}let b=qEu;for(const v of VV.values())if(v.q&&(!b||v.q.t>b.t))b=v.q;return b&&Date.now()-b.t<6e5?b:null};
const viu=p=>{const v=p.x&&p.x.v;if(!v||typeof v!=='object')return;const ag=Date.now(),ha=n=>ag-Math.min(864e5,Math.max(0,+n||0)),o=VV.get(p.id);if(o&&o.r===v.r)return;VV.set(p.id,{r:v.r,w:v.w==null?0:ha(v.w),q:v.q?{m:String(v.q.m||'').slice(0,4),t:ha(v.q.ha)}:null})};
const LIMITE=100000;
/* aula concluída sai da tela. Se ele abre de novo uma que já estava concluída, ela aparece enquanto toca */
let fK='',fI=false;const conc=k=>{try{return String(k).split('\n').some(x=>x&&(S.aulaOk&&S.aulaOk[x]||S.vt&&S.vt[x]&&S.vt[x].ok))}catch(e){return false}};
window.__aulaFeita=(k,toca)=>{if(!k)return false;const c=conc(k);if(k!==fK){fK=k;fI=c}else if(!c)fI=false;return c&&(!toca||!fI)};
/* a aula deste aparelho: guarda também a última que tocou, com a hora */
function minha(){const v=K.video(),a=window.__ytAtual;if(!v||!v.toc){if(eu&&eu.on)eu=Object.assign({},eu,{on:0});return}
 const i=K.info(v);if(!i||!i.m&&!i.n)return;eu={k:v.k,m:i.m||'',n:i.n||'',t:Math.round(a&&a.t||0),d:Math.round(v.dur||0),on:1,ts:Date.now()}}
const chegou=L=>{const ag=Date.now(),V=new Set();for(const p of L){V.add(p.id);viu(p);const l=p.x&&p.x.l;if(!l||typeof l!=='object')continue;const o=PR.get(p.id);if(!o||o.r!==l.r)PR.set(p.id,{m:String(l.m||'').slice(0,4),n:String(l.n||'').slice(0,160),t:+l.t||0,d:+l.d||0,on:l.on?1:0,f:l.f?1:0,r:l.r,ts:ag-Math.min(864e5,Math.max(0,+l.ha||0)),em:ag})}
 for(const[k,o]of PR)if(!V.has(k)&&o.on)o.on=0;window.dispatchEvent(new Event('aula-agora'))};
/* ha = há quanto tempo tocou: cada aparelho tem o seu relógio */
const x=()=>{const ag=Date.now(),o=eu?{l:{m:eu.m,n:eu.n,t:eu.t,d:eu.d,on:eu.on,f:__aulaFeita(eu.k,eu.on)?1:0,ha:ag-eu.ts,r:ag.toString(36)}}:{};if(penEu||qEu)o.v={r:ag.toString(36),...(penEu?{w:ag-penEu}:{}),...(qEu?{q:{m:qEu.m,ha:ag-qEu.t}}:{})};return o};
const traz=()=>window.__rede?Promise.resolve():window.__trazRede?window.__trazRede():new Promise((ok,no)=>{const s=document.createElement('script');s.src=__arq('rede.js');s.onload=ok;s.onerror=()=>{s.remove();no(new Error('rede'))};document.head.appendChild(s)});
function liga(){if(indo||!tem())return;indo=(async()=>{await traz();const R=window.__rede;SL=await R.sala(await R.chave(await R.deSemente(tem(),'-agora')),{nome:()=>'aula',ap:'',x,pares:chegou,chega(){}});ant='';})().catch(e=>{console.warn('agora',e);indo=null})}
function passo(){minha();const nota=window.__ntI&&__ntI.N,ag0=Date.now();if(window.__ntI&&__ntI.escreveu()<5000)penEu=ag0-__ntI.escreveu();
 const faz=qEu&&ag0-qEu.t<60000,escr=penEu&&ag0-penEu<60000;
 if(!SL){if(eu&&eu.on||nota||window.__soLe||faz||document.querySelector('.ss-top'))liga();return}
 /* avisa os outros aparelhos quando começa a escrever ou muda a questão, e de 15 em 15 s enquanto continua */
 const sv=(escr?'w':'')+(faz?qEu.m:'');if(sv&&(sv!==antV||ag0-tV>15000)){tV=ag0;try{SL.oi()}catch(e){}}antV=sv;
 const s=eu?eu.k+eu.m+eu.on+(__aulaFeita(eu.k,eu.on)?'f':''):'',ag=Date.now();if(s!==ant||eu&&eu.on&&ag-tEnv>25000){ant=s;tEnv=ag;try{SL.oi()}catch(e){}}}
setInterval(passo,1000);
/* a aula mais recente: a que está tocando ganha; se nenhuma toca, a última que tocou */
window.__aulaViva=()=>{const ag=Date.now();let b=null;for(const o of[eu,...PR.values()]){if(!o||!o.m)continue;const on=o.on&&(o===eu||ag-o.em<LIMITE)?1:0;if(!b||on>b.on||on===b.on&&o.ts>b.ts)b={m:o.m,n:o.n,t:o.t+(on&&o!==eu?Math.round((ag-o.em)/1000):0),d:o.d,on,ts:o.ts,aqui:o===eu,f:o===eu?(__aulaFeita(eu.k,eu.on)?1:0):o.f}}return b};
window.__agora={get on(){return!!SL},get PR(){return PR},passo};
})();
