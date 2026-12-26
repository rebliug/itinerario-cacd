/* tela_fundo.js: manda o andamento do dia para a tela do segundo monitor (sistema/tela.html), que só desenha.
   As duas janelas conversam por um canal do navegador. Sem tela aberta, nada roda */
(function(){
const K=window.__hrK;if(!K||!window.BroadcastChannel)return;
const c=new BroadcastChannel('itin_tela'+(window.__contaSuf||''));let vista=0,rel=0,ult=-1,tC=0,tP=0;/* cada janela do site fala por si: a tela junta todas, senão a janela da nota apagava a aula da janela do vídeo */const ID=Math.random().toString(36).slice(2,9);
const E=s=>String(s==null?'':s);
function aulaAgora(){const v=window.__aulaViva?__aulaViva():null;if(v&&v.on&&!v.aqui)return deFora();const a=window.__ytAtual;if(!a||!a.k)return deFora();if(window.__aulaFeita&&__aulaFeita(a.k,!!(K.video()||{}).toc))return null;let n='',m='';try{const i=window.__aulaInfo&&__aulaInfo(a.k);if(i){n=i.t||i.n||'';m=i.m||i.cod||''}}catch(e){}return{n:E(n),m:E(m),t:+a.t||0,d:+a.d||0}}
/* a aula que está sendo vista em outro aparelho (tablet, celular): o tempo dela chega de tempos em tempos */
function deFora(){const v=window.__aulaViva?__aulaViva():null;const nome=n=>{const q=E(n).split(' · ');return q.length>3?q.slice(3).join(' · '):q[q.length-1]};if(v&&v.f)return null;if(v&&!v.aqui&&(v.on||Date.now()-v.ts<330000))return v.on?{n:nome(v.n),m:v.m,t:v.t,d:v.d,f:1}:null;
 const h=S.horas||{},ag=Date.now();let m=null;for(const k in h){const r=h[k];if(r&&r.c==='aula'&&!r.x&&r.d===hoje()&&ag-(r.t||0)<330000&&(!m||r.t>m.t))m=r}if(!m||window.__aulaFeita&&m.k&&__aulaFeita(m.k,false))return null;const n=E(m.n).split(' · ');return{n:n.length>3?n.slice(3).join(' · '):n[n.length-1],m:E(m.m),t:+m.s||0,d:+m.dur||0,f:1}}
/* cada cor é uma coisa só: aula, pela matéria; o resto (Anotações, questões, redação), pelo tipo */const CT={note:'#b79bff',leit:'#ff8f57',quest:'#2fd6ae',sim:'#f2b632',red:'#f79ac4',rev:'#63d66b'};
function legenda(d,I,o){const A={};let t=0;for(const r of I.rec[d]||[])if(!r.x&&r.c==='aula'&&r.s>0){A[r.m]=(A[r.m]||0)+r.s;t+=r.s}const L=o.L||{},k=t?(+L.aula||0)/t:0,R=Object.entries(A).map(([m,v])=>[K.MN[m]||'Aulas',Math.round(v*k),K.mc(m)]);for(const c in CT)if(L[c]>0)R.push([K.CR[c].n,Math.round(L[c]),CT[c]]);return R.filter(r=>r[1]>=60).sort((a,b)=>b[1]-a[1]).slice(0,7)}
function estado(){const d=hoje(),I=K.indice(),o=K.dia(d,I),ag=Date.now();if(o.tot>ult+.5){if(ult>=0)tC=ag;ult=o.tot}
 const mm={};for(const r of I.rec[d]||[]){if(r.x)continue;const g=K.h5De(r);if(g)for(const k in g)if(+g[k]>0&&(!mm[k]||mm[k][1]<+g[k]))mm[k]=[r.c&&CT[r.c]||K.mc(r.m),+g[k]]}
 const F=[];o.H.h.forEach((s,k)=>{if(s>=20)F.push([k,Math.round(s),mm[k]?mm[k][0]:K.mc('')])});
 let nq=0,cq=0;for(const x of I.hist[d]||[]){nq++;if(x[1]===1)cq++}
 let seq=0;for(let i=1;i<400;i++){const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()-i);const y=dstr(x);if(!(I.rec[y]||I.pres[y]||I.hist[y]))break;if(K.dia(y,I).tot<900)break;seq++}
 const[hi,hf]=K.horario(),a=aulaAgora();try{const v=K.video();if(v&&v.toc)tP=ag}catch(e){}
 return{tot:o.tot,meta:K.meta()*3600,F,M:legenda(d,I,o),nq,cq,seq:seq+(o.tot>=900?1:0),hi,hf,aula:a&&a.n?a:null,conta:ag-tC<150000||ag-tP<8000||!!(a&&a.f),id:ID,lg:2,tp:tP,ts:ag}}
addEventListener('aula-agora',()=>{if(Date.now()-vista<40000)manda()});window.__telaViva=()=>Date.now()-vista<40000;window.__telaManda=()=>manda();
const manda=()=>{try{c.postMessage(estado())}catch(e){}};
c.onmessage=e=>{if(e.data!=='oi')return;vista=Date.now();manda();if(!rel)rel=setInterval(()=>{if(Date.now()-vista>40000){clearInterval(rel);rel=0;return}manda()},5000)};
/* abre no outro monitor quando o navegador deixa; se não, abre numa janela que dá para arrastar */
window.__abreTela=async()=>{let p='popup,width=1280,height=720';try{if(window.getScreenDetails&&screen.isExtended){const s=await getScreenDetails(),o=s.screens.find(x=>x!==s.currentScreen);if(o)p=`popup,fullscreen,left=${o.availLeft},top=${o.availTop},width=${o.availWidth},height=${o.availHeight}`}}catch(e){}
 const w=window.open('sistema/tela.html?v='+((document.querySelector('meta[name=versao]')||{}).content||'')+(window.__contaSuf?'&c='+encodeURIComponent(window.__contaSuf):''),'itinTela',p);if(w)w.focus()};
})();
