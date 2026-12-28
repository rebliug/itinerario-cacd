/* Simulado de São Luís: a prova do edital 01/2026 (Verbena/UFG), com 40 questões e pesos por matéria */
(function(){
const MT=[['LP','Língua Portuguesa',10,3,'#2f6fb0'],['RL','Raciocínio Lógico',5,1,'#8a4fb5'],['GO','Goiás e São Luís',5,2,'#2c8a4b'],['IN','Informática',5,1,'#0f8a99'],['LG','Legislação',5,2,'#b7791f'],['TR','Fiscal de Tributos',10,4,'#c2453a']],
 MM=Object.fromEntries(MT.map(m=>[m[0],m])),COD={LP:'LP',RL:'RL',GO:'GE',IN:'IN',LG:'DI',TR:'DI'},L='ABCDE',B=window.__slB,H4=4*3600;
/* banco: as questões daqui e as do Treino de Português, no mesmo formato */
const Q=new Map();B.Q.forEach((q,i)=>Q.set('s'+i,q));(window.__tpQ||[]).forEach((q,i)=>Q.set('t'+i,['LP',q[0],q[1],q[2],q[3]]));
/* provas anteriores da prefeitura e questões das aulas do Gran: chegam protegidas, depois da página. A certa vem primeiro e a ordem do original fica em OR */
const OR=new Map(),MAT={'Língua Portuguesa':'LP','Raciocínio Lógico':'RL','Informática':'IN','Legislação':'LG','Legislação do Município':'LG','Direito Constitucional':'LG','Direito Administrativo':'LG','Fiscal de Tributos':'TR','Goiás e São Luís':'GO','Direito Tributário':'TR','Contabilidade Pública':'TR'};
let banco=0,indo=null;
/* versões 2 e 3 (sl_versoes.js): chegam só quando for usar, ficam fora da prova e dos sorteios, e cada uma só aparece depois que a original foi respondida */
let VOK=0,vind=null;
const carregaV=()=>VOK?Promise.resolve():vind||(vind=new Promise((ok,no)=>{const s=document.createElement('script');s.src=__arq('sl_versoes.js');s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)}).then(()=>{const V=window.__slV||{Q:{},J:{}};for(const k in V.Q)Q.set(k,V.Q[k]);window.__slJ=Object.assign(window.__slJ||{},V.J);VOK=1}).finally(()=>{vind=null}));
const traz=()=>banco===1||!window.__slmb?Promise.resolve():indo||(indo=__slmb.traz().then(()=>{const D=__slmb.dados(),P=__slmb.pinta;D.q.forEach(q=>{const m=MAT[q.m];if(!m||Q.has(q.id)||!(q.g>=0))return;if(q.x)B.T['x'+q.x]=P(D.p[q.x]);
 Q.set(q.id,[m,q.s||q.m,P(q.t),[q.a[q.g],...q.a.filter((x,i)=>i!==q.g)].map(P),q.k||'',q.x?'x'+q.x:0,q.f?q.f+(q.y?', '+q.y:''):'ITAME, '+q.y]);OR.set(q.id,q.a.map((x,i)=>i===q.g?0:i<q.g?i+1:i));const r=S.slmb&&S.slmb[q.id];if(r!=null)FE.set(q.id,r===q.g?1:0)});banco=1}).catch(()=>{banco=-1}).finally(()=>{indo=null}));
/* o que já foi respondido fora do simulado também conta como visto */
const FE=new Map();for(const i in S.tpt||{})FE.set('t'+i,S.tpt[i]===0?1:0);
const vi=(v,i)=>v[i]!=null?v[i]:FE.get(i);
const ordem=id=>OR.get(id)||mistura([0,1,2,3]);
/* a prova em andamento fica neste aparelho; o que já foi feito vai junto com o progresso para os outros */
let AT=null;const KA='itin_ss_at';try{AT=JSON.parse(localStorage.getItem(KA)||'null')}catch(e){}
const D=()=>({get v(){return S.sslv=S.sslv||{}},get h(){S.sslh=S.sslh||[];return S.sslh.sort((a,b)=>a.d-b.d)},get at(){return AT},set at(x){AT=x;guarda()}});
const guarda=()=>{try{AT?localStorage.setItem(KA,JSON.stringify(AT)):localStorage.removeItem(KA)}catch(e){}};
const mistura=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* primeiro as que nunca viu, depois as que errou, por fim as que já acertou */
const fila=ids=>{const v=D().v,n=i=>{const x=vi(v,i);return x==null?0:x?2:1};return mistura(ids.slice()).sort((a,b)=>n(a)-n(b))};
const ehV=i=>/-v\d$/.test(i),da=m=>[...Q.keys()].filter(i=>!ehV(i)&&Q.get(i)[0]===m),q4=l=>l.filter(i=>Q.get(i)[3].length===4);
/* sem repetir assunto enquanto houver outro */
function tira(ids,n){const f=fila(ids),o=[],as=new Map();while(o.length<n&&f.length){let k=0,mn=1e9;f.slice(0,60).forEach((i,x)=>{const c=as.get(Q.get(i)[1])||0;if(c<mn){mn=c;k=x}});const i=f.splice(k,1)[0];as.set(Q.get(i)[1],(as.get(Q.get(i)[1])||0)+1);o.push(i)}return o}
const juntaTx=l=>{const c=l.filter(i=>Q.get(i)[5]).sort((a,b)=>Q.get(a)[5]<Q.get(b)[5]?-1:1);return[...c,...l.filter(i=>!Q.get(i)[5])]};
function prova(){const lp=da('LP').filter(i=>/^[st]\d/.test(i)),tx=lp.filter(i=>Q.get(i)[5]),ks=[...new Set(tx.map(i=>Q.get(i)[5]))],kt=ks[Math.floor(Math.random()*ks.length)];
 const a=[...tx.filter(i=>Q.get(i)[5]===kt).slice(0,4)],r=tira(lp.filter(i=>!Q.get(i)[5]&&i[0]==='s'),2);const g=tira(lp.filter(i=>i[0]==='t'),10-a.length-r.length);
 return[...juntaTx([...a,...mistura([...r,...g])]),...MT.slice(1).flatMap(m=>tira(q4(da(m[0])),m[2]))]}
/* quantas de cada matéria: na proporção da prova, sem passar do que existe */
function reparte(ms,n){const c=ms.map(m=>({m,p:MM[m][2],t:da(m).length,q:0}));for(let k=0;k<n;k++){const l=c.filter(x=>x.q<x.t);if(!l.length)break;l.sort((a,b)=>(a.q+.5)/a.p-(b.q+.5)/b.p)[0].q++}return c}
/* o que a pessoa escolheu da última vez */
let M={n:10,m:[],a:'',fim:0};try{M=Object.assign(M,JSON.parse(localStorage.getItem('itin_ss_m')||'{}'))}catch(e){}
const doA=()=>da(M.m[0]).filter(i=>Q.get(i)[1]===M.a),tem=()=>M.a?doA().length:(M.m.length?M.m:MT.map(m=>m[0])).reduce((s,m)=>s+da(m).length,0);
const VB='https://sistemas.institutoverbena.ufg.br/',PV=[["Fiscal de Tributos, Posse, 2024","2024/concurso-posse/sistema/provas_gabaritos/prova/FISCAL%20DE%20TRIBUTOS%20MUNICIPAIS%20%20MEDIO%20E%20TECNICO.pdf","2024/concurso-posse/sistema/provas_gabaritos/gabarito_final/fiscal%20de%20tributos%20municipais%20medio%20e%20tecnico.pdf"],["Fiscal de Tributos, Padre Bernardo, 2024","2024/concurso-padre-bernardo/sistema/provas_gabaritos/prova/Fiscal%20de%20Tributos.pdf","2024/concurso-padre-bernardo/sistema/provas_gabaritos/gabarito_final/fiscal%20de%20tributos%20medio%20e%20tecnico%20final.pdf"],["Fiscal de Tributos, Carmo do Rio Verde, 2024","2024/concurso-carmo-de-rio-verde/sistema/provas_gabaritos/prova/CARMO%20DO%20RV%20%20Fiscal%20de%20Tributos.pdf","2024/concurso-carmo-de-rio-verde/sistema/provas_gabaritos/gabarito_final/fiscal%20de%20tributos%20superior%20final.pdf"],["Fiscal de Tributos, Senador Canedo, 2026","2025/prefeitura-senador-canedo/sistema/provas_gabaritos/provas_14-06-26/Fiscal%20de%20Tributos%20Municipais_Superior.pdf","2025/prefeitura-senador-canedo/sistema/provas_gabaritos/gabaritos_finais_14-06-26/fiscal%20de%20tributos%20municipais%20-%20gabarito%20final.pdf"],["Executor Administrativo, Posse, 2024","2024/concurso-posse/sistema/provas_gabaritos/prova/EXECUTOR%20ADMINISTRATIVO%20%20MEDIO%20E%20TECNICO.pdf","2024/concurso-posse/sistema/provas_gabaritos/gabarito_final/executor%20administrativo%20medio%20e%20tecnico.pdf"],["Agente Administrativo, Padre Bernardo, 2024","2024/concurso-padre-bernardo/sistema/provas_gabaritos/prova/Agente%20Administrativo.pdf","2024/concurso-padre-bernardo/sistema/provas_gabaritos/gabarito_final/agente%20administrativo%20medio%20e%20tecnico%20final.pdf"],["Agente Administrativo, Carmo do Rio Verde, 2024","2024/concurso-carmo-de-rio-verde/sistema/provas_gabaritos/prova/CARMO%20DO%20RV%20%20Agente%20Administrativo.pdf","2024/concurso-carmo-de-rio-verde/sistema/provas_gabaritos/gabarito_final/agente%20administrativo%20medio%20e%20tecnico%20final.pdf"],["Assistente Administrativo, Senador Canedo, 2026","2025/prefeitura-senador-canedo/sistema/provas_gabaritos/provas_14-06-26/Assistente%20Administrativo_medio.pdf","2025/prefeitura-senador-canedo/sistema/provas_gabaritos/gabaritos_finais_14-06-26/assistente%20administrativo%20%20gabarito%20final.pdf"],["Escriturário, GoiásFomento, 2025","2025/concurso-goiasfomento/sistema/provas_gabaritos/prova/Escriturario.pdf","2025/concurso-goiasfomento/sistema/provas_gabaritos/gabarito_final/escriturario_gabarito%20final.pdf"]];
const PC=h=>h.tipo==='Prova completa';
function comeca(ids,tipo,op){D().at={ids,o:ids.map(ordem),r:{},t:{},mk:{},i:0,tipo,ini:Date.now(),lim:op&&op.lim||0,ja:!!(op&&op.ja)};render();scrollTo(0,0)}
window.__ss={
 monta(){const n=Math.min(M.n,tem()),ms=M.m.length?M.m:MT.map(m=>m[0]);if(!n)return;const l=M.a?tira(doA(),n):reparte(ms,n).flatMap(x=>juntaTx(tira(da(x.m),x.q)));comeca(l,ms.length===1?MM[ms[0]][1]:'Simulado de '+n+(n===1?' questão':' questões'),{ja:!M.fim})},
 cfg(k,v){if(k==='m'){M.m=v?M.m.includes(v)?M.m.filter(x=>x!==v):[...M.m,v]:[];if(M.m.length===MT.length)M.m=[];M.a=''}else if(k==='n')M.n=Math.max(1,Math.min(100,Math.round(+v)||10));else M[k]=v;try{localStorage.setItem('itin_ss_m',JSON.stringify(M))}catch(e){}const y=scrollY;render();scrollTo(0,y)},
 prova:()=>comeca(prova(),'Prova completa',{lim:H4}),
 rapido:()=>comeca(juntaTx(mistura(MT.flatMap((m,k)=>tira(da(m[0]),k===0||k===5?3:1)))),'Treino rápido',{ja:1}),
 mat:m=>comeca(juntaTx(tira(da(m),10)),MM[m][1],{ja:1}),
 versoes:()=>carregaV().then(()=>{const l=filaV().slice(0,20);if(l.length)comeca(juntaTx(l),'Versões 2 e 3',{ja:1});else render()}).catch(()=>{app.innerHTML='<div class="card ss-es" role="alert"><b>Não consegui abrir as versões das questões</b><p class="sub">Confira a internet.</p><div class="bar"><button type="button" class="b p" onclick="__ss.versoes()">Tentar de novo</button><button type="button" class="b" onclick="__ss.sai()">Voltar</button></div></div>'}),
 erros:()=>{const e=lista(D().v);if(e.length)comeca(juntaTx(mistura(e).slice(0,20)),'Só as erradas',{ja:1})},
 vai:n=>{const a=D().at;a.i=Math.max(0,Math.min(a.ids.length-1,n));guarda();render();const c=document.querySelector('.ss-q');if(c&&c.getBoundingClientRect().top<0)c.scrollIntoView({block:'start'})},
 resp:o=>{const a=D().at,i=a.i;if(a.r[i]===o){/* clicar de novo na marcada desmarca */
   if(a.ja){const id=a.ids[i],k=S.hist.findIndex(h=>h[0]===a.t[i]&&h[2]===COD[Q.get(id)[0]]);if(k>=0)S.hist.splice(k,1);const v=(a.ant||{})[i];if(v==null)delete D().v[id];else D().v[id]=v}
   delete a.r[i];delete a.t[i];guarda();if(a.ja)save();render();return}
  if(a.ja&&a.r[i]!=null)return;a.r[i]=o;if(a.ja)(a.ant=a.ant||{})[i]=D().v[a.ids[i]];if(!a.t[i])a.t[i]=Date.now();guarda();if(a.ja){conta(a,i);save()}render()},
 cam:()=>{try{localStorage.setItem('itin_ss_cam',quer()?'0':'1')}catch(e){}camera();rotulo()},
 marca:()=>{const a=D().at;a.mk[a.i]=a.mk[a.i]?0:1;guarda();render()},
 entrega(ja){const a=D().at,f=a.ids.length-Object.keys(a.r).length;if(!ja&&f){pede=1;render();const e=document.querySelector('.ss-fim');if(e)e.scrollIntoView({block:'center',behavior:'smooth'});return}fecha()},
 volta:()=>{pede=0;const a=D().at;a.i=Math.max(0,a.ids.findIndex((x,i)=>a.r[i]==null));guarda();render()},
 sai:()=>{pede=0;D().at=null;ver=null;render();scrollTo(0,0)},
 /* para o Painel: o que já foi feito e o que está em andamento */
 estado(){const d=D(),a=d.at,v=d.v;return{anda:a?{t:a.tipo,i:a.i+1,n:a.ids.length,f:Object.keys(a.r).length}:null,erros:lista(v).length,mats:MT.map(m=>{const l=da(m[0]),f=l.filter(i=>vi(v,i)!=null);return{k:m[0],nome:m[1],pt:m[2]*m[3],q:m[2],n:l.length,f:f.length,c:f.filter(i=>vi(v,i)).length}}),prova:d.h.filter(PC).map(h=>h.d).pop()||null,fim:d.h.slice(-12).map(h=>({d:h.d,t:h.tipo,m:(MT.find(m=>m[1]===h.tipo)||[])[0]}))}},
 abre:k=>{ver=k;fil='err';render();scrollTo(0,0)},fil:k=>{fil=k;render()},denovo:()=>{banco=0;render()},fecha:()=>{ver=null;render();scrollTo(0,0)},Q,traz,motivo:(id,q)=>motivo(id,q),textos:B.T,mats:MT};
let pede=0,ver=null,fil='err',tk=0;
/* ---------- presença no simulado: a câmera das Anotações (olhar.js) e o seu tempo médio por questão ---------- */
let camOn=false,olhou=0,camEst='',tocou=0,carga=null,parado=false;
addEventListener('pointerdown',()=>{tocou=Date.now()},{capture:true,passive:true});
const quer=()=>{try{return localStorage.getItem('itin_ss_cam')!=='0'}catch(e){return true}},
 anfitriao={conta:()=>{olhou=Date.now()},escreveu:()=>Date.now()-tocou};
/* quanto tempo sem tocar ainda é leitura: a sua média por questão nos últimos simulados, com metade de folga */
const limite=()=>{let s=0,n=0;for(const h of D().h.slice(-20)){s+=h.s||0;n+=h.n||0}return n?Math.max(45,Math.min(240,s/n*1.5)):120};
window.__ssPresente=(ag,mexeu)=>{if(!document.querySelector('.ss-top'))return null;let v;
 /* escrevendo no tablet (neste ou em outro aparelho) não é parado */
 if(window.__escrevendo&&__escrevendo()<90000)v=true;
 else if(camOn&&(camEst==='sim'||ag-olhou<15000))v=true;
 else if(camOn&&(camEst==='nao'||camEst==='sem'))v=ag-Math.max(mexeu,olhou)<30000;
 else v=ag-mexeu<limite()*1000;
 parado=!v;return v};
const ROT={sim:'Câmera: olhando',nao:'Câmera: fora da tela',sem:'Câmera: sem rosto',abre:'Câmera: abrindo',negada:'Câmera sem permissão',falta:'Sem câmera',erro:'Câmera com erro'};
const rotulo=()=>{const e=document.querySelector('.ss-olho');if(!e)return;const t=(quer()?ROT[camEst]||'Câmera ligada':'Câmera desligada')+(parado?' · parado':'');if(e.textContent!==t)e.textContent=t;e.classList.toggle('fim',parado)};
async function camera(){const na=!!(page==='simsl'&&document.querySelector('.ss-top')),nota=!!document.getElementById('rsc');
 if(na&&!nota&&quer()&&!window.__conv&&!window.__soLe){window.__olhaDe=anfitriao;if(camOn)return;camOn=true;camEst='abre';
  try{if(!window.__olhar){carga=carga||new Promise((ok,no)=>{const s=document.createElement('script');s.src=__arq('olhar.js');s.onload=ok;s.onerror=()=>{carga=null;s.remove();no()};document.head.appendChild(s)});await carga}if(camOn)await __olhar.liga(e=>{camEst=e;rotulo()})}catch(e){camEst='erro'}}
 else if(camOn){camOn=false;camEst='';window.__olhaDe=null;let daNota=false;try{daNota=!!JSON.parse(localStorage.getItem('itin_nt')||'{}').cam}catch(e){}if(window.__olhar&&!(nota&&daNota))__olhar.para()}}
setInterval(()=>{camera();rotulo()},1000);
/* para refazer: o que errou e o que marcou como chute ou não sabia */
const duvida=id=>!!(S.duv&&S.duv['ss:'+id]&&S.duv['ss:'+id].v),lista=v=>[...new Set([...Object.keys(v).filter(i=>v[i]===0),...Object.keys(S.duv||{}).filter(k=>k.startsWith('ss:')).map(k=>k.slice(3)).filter(duvida)])].filter(i=>!ehV(i)&&Q.has(i));
const orig=()=>{const v=D().v,o=[];for(const i of Q.keys())if(/^[st]\d+$/.test(i)&&vi(v,i)!=null)o.push(i);return o};
const pendV=()=>{const v=D().v;let n=0,e=0;for(const i of orig()){if(v[i+'-v2']==null)n+=2;else if(v[i+'-v3']==null)n++;for(const k of ['-v2','-v3'])if(v[i+k]===0)e++}return{n,e}};
function filaV(){const v=D().v,nv=[],er=[];for(const i of orig()){const a=i+'-v2',b=i+'-v3';if(!Q.has(a))continue;if(v[a]==null)nv.push([a,vi(v,i)]);else if(v[b]==null&&Q.has(b))nv.push([b,vi(v,i)]);for(const x of [a,b])if(v[x]===0)er.push(x)}
 return nv.length?mistura(nv).sort((x,y)=>x[1]-y[1]).map(x=>x[0]):mistura(er)}
function conta(a,i){const id=a.ids[i],q=Q.get(id),ok=a.r[i]===0?1:0;D().v[id]=ok;const d=S.duv&&S.duv['ss:'+id];if(d&&d.v&&String(d.a)!==String(a.ini))S.duv['ss:'+id]={v:'',t:Date.now()};S.hist.push([a.t[i]||Date.now(),ok,COD[q[0]]]);if(!S.dias.includes(hoje()))S.dias.push(hoje())}
function fecha(){const a=D().at;pede=0;if(!a)return;if(!a.ja)a.ids.forEach((x,i)=>{if(a.r[i]!=null)conta(a,i)});
 const p={};let pt=0,mx=0;a.ids.forEach((id,i)=>{const m=Q.get(id)[0],w=MM[m][3],k=p[m]=p[m]||[0,0];k[1]++;mx+=w;if(a.r[i]===0){k[0]++;pt+=w}});
 D().h.push({d:Date.now(),tipo:a.tipo,n:a.ids.length,c:a.ids.filter((x,i)=>a.r[i]===0).length,pt,mx,p,s:Math.round((Date.now()-a.ini)/1000),ids:a.ids,r:a.r,o:a.o});
 D().at=null;save();ver=D().h[D().h.length-1].d;fil='err';render();scrollTo(0,0)}
const st=document.createElement('style');st.textContent=`
:root .ss-al.dp{align-items:flex-start;cursor:default;padding:15px 16px;margin:0 0 10px;transform:none}:root .ss-al.dp[role=button]{cursor:pointer}:root .ss-al.dp .eq-cut{display:none}:root .ss-al.dp.cut>i{opacity:1}
.ss-ct{flex:1;min-width:0}.ss-op{padding-top:4px;font-weight:600}.ss-tg{display:block;margin:5px 0 0;font:700 14px var(--ui)}.ss-al.ok .ss-tg{color:color-mix(in srgb,#128a4c 72%,var(--ink))}.ss-al.no .ss-tg{color:color-mix(in srgb,#dc4437 76%,var(--ink))}
.ss-pq{margin:7px 0 0;max-width:62ch;font-size:17px;line-height:1.6;font-weight:400;color:var(--ink)}
.ss-vd{margin:0 0 12px;font:700 19px/1.3 var(--ui)}.ss-vd.ok{color:color-mix(in srgb,#128a4c 72%,var(--ink))}.ss-vd.no{color:color-mix(in srgb,#dc4437 76%,var(--ink))}
.ss-als.pop .ss-pq,.ss-als.pop .ss-tg{animation:ssx .25s ease-out}
.ss-olho{border:1px solid var(--line);border-radius:999px;background:none;color:var(--mut);font:600 12.5px var(--ui);padding:5px 10px;cursor:pointer}.ss-olho.fim{color:#d1443a;border-color:#d1443a}
.ss-go{display:grid;grid-template-columns:1.5fr 1fr;gap:14px;margin:0 0 26px}
.ss-p{position:relative;overflow:hidden;border:0;border-radius:18px;padding:22px 24px;text-align:left;cursor:pointer;font:inherit;color:#fff;background:#14304a;min-height:190px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px}
.ss-p b{font:750 clamp(23px,3.2vw,31px)/1.1 var(--ui)}.ss-p small{font-size:15.5px;color:#cfdde8}
.ss-p svg{position:absolute;right:18px;top:16px;width:min(48%,230px);height:auto}
.ss-p .ss-bt{align-self:flex-start;margin-top:12px;background:#ffd24a;color:#241b00;font-weight:750;border-radius:999px;padding:12px 22px}
.ss-pv{display:grid;margin:0 0 24px}.ss-pv>div{display:flex;flex-wrap:wrap;align-items:center;gap:4px 18px;padding:6px 0;border-bottom:1px solid var(--line)}.ss-pv b{flex:1 1 230px;font-weight:600;font-size:16px}.ss-pv a{display:inline-flex;align-items:center;min-height:44px;font-weight:650;color:var(--acc)}
.ss-p.r{background:#0d6b57;min-height:96px}.ss-p.r small{color:#cfeae2}.ss-p:focus-visible,.ss-m:focus-visible,.ss-al:focus-visible{outline:3px solid var(--acc);outline-offset:3px}
.ss-go{align-items:start}.ss-la{display:grid;gap:14px}.ss-mo{margin:0;padding:22px 24px}.ss-mo h2{margin:0 0 4px}.ss-mo h3{margin:18px 0 9px;font:650 15.5px var(--ui);color:var(--mut)}
.ss-qt{display:flex;flex-wrap:wrap;gap:8px}.ss-qt button,.ss-qt input{min-width:54px;min-height:48px;padding:0 15px;border:2px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:650 17px var(--ui);cursor:pointer}.ss-qt input{width:92px;cursor:text;text-align:center}.ss-qt .on{border-color:var(--acc);background:var(--acc);color:var(--card)}
.ss-ms{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,190px),1fr));gap:8px}
.ss-m{display:flex;flex-direction:column;justify-content:center;gap:2px;border:2px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);padding:9px 13px;font:inherit;text-align:left;cursor:pointer;min-height:54px}.ss-m b::before{content:"";display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--c);margin-right:8px}
.ss-m:hover{border-color:var(--c)}.ss-m b{font-size:16px}.ss-m small{color:var(--mut);font-size:13.5px}.ss-la .ss-p svg{position:static;width:min(100%,190px);margin:0 0 14px}.ss-m.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 15%,var(--card))}
.ss-qt input{appearance:textfield;-moz-appearance:textfield}.ss-qt input::-webkit-inner-spin-button,.ss-qt input::-webkit-outer-spin-button{appearance:none;margin:0}
.ss-as2{width:100%;margin:10px 0 0;min-height:48px}.ss-ir{width:100%;min-height:56px;margin:22px 0 0;font-size:18px}
.ss-fo{margin-left:10px;color:var(--mut);font-size:14px}.ss-e p{margin:0 0 .6em}.ss-e p:last-child{margin:0}.ss-q img{display:block;max-width:100%;height:auto;margin:8px 0;border-radius:8px;background:#fff}
.ss-g.mt{flex-wrap:wrap}.ss-g.mt button{flex:0 0 calc(2.5% - 4px);height:18px;padding:4px 0}
.ss-top{position:sticky;top:0;z-index:5;background:var(--bg);padding:10px 0 12px;margin:0 0 6px}
.ss-l1{display:flex;align-items:center;gap:12px;margin:0 0 9px}.ss-l1 b{font-size:17px}.ss-l1 .ss-t{margin-left:auto;font:700 18px var(--ui);font-variant-numeric:tabular-nums}.ss-t.fim{color:#c2453a}
.ss-g{display:flex;gap:4px}.ss-g button{flex:1;min-width:0;height:30px;border:0;padding:10px 0;background:none;cursor:pointer}.ss-g i{display:block;height:10px;border-radius:5px;background:var(--line)}
.ss-g .f i{background:var(--c)}.ss-g .ok i{background:#1f9d57}.ss-g .no i{background:#d1443a}.ss-g .m i{box-shadow:0 0 0 2px #ffb300}.ss-g .on i{height:16px;margin-top:-3px;outline:2px solid var(--ink)}
.ss-q{scroll-margin-top:90px;max-width:820px}.ss-as{display:inline-block;padding:5px 12px;border-radius:999px;background:var(--c);color:#fff;font:650 14px var(--ui);margin:6px 0 12px}
.ss-tx{border-left:4px solid var(--c);padding:4px 0 4px 18px;margin:0 0 18px;font-size:17.5px;line-height:1.65}.ss-tx p{margin:0}
.ss-e{font-size:19.5px;line-height:1.5;font-weight:600;margin:0 0 16px}
.ss-al{display:flex;gap:14px;align-items:center;width:100%;text-align:left;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font:inherit;font-size:17.5px;line-height:1.4;padding:13px 15px;margin:0 0 10px;min-height:58px;cursor:pointer;transition:transform .12s,border-color .12s}
.ss-al:active{transform:scale(.985)}.ss-al i{flex:none;width:32px;height:32px;border-radius:50%;border:2px solid currentColor;display:grid;place-items:center;font:700 15px var(--ui)}
.ss-al.on{border-color:var(--c)}.ss-al.on i{background:var(--c);border-color:var(--c);color:#fff}.ss-al.ok{border-color:#1f9d57;background:rgba(31,157,87,.13)}.ss-al.ok i{background:#1f9d57;border-color:#1f9d57;color:#fff}.ss-al.no{border-color:#d1443a;background:rgba(209,68,58,.12)}.ss-al.no i{background:#d1443a;border-color:#d1443a;color:#fff}.ss-al:disabled{cursor:default;opacity:1}
.ss-x{border-radius:14px;padding:14px 18px;margin:4px 0 14px;font-size:17px;line-height:1.55;background:var(--hov)}.ss-x.pop{animation:ssx .25s ease-out}@keyframes ssx{from{transform:translateY(8px);opacity:0}}
.ss-n{display:flex;gap:10px;margin:16px 0 40px}.ss-n .b{min-height:52px;font-size:16.5px;padding:0 18px}.ss-n .p{flex:1}
.ss-r{display:grid;grid-template-columns:auto 1fr;gap:26px;align-items:center;margin:0 0 20px}.ss-nt{width:168px;height:168px;border-radius:50%;background:conic-gradient(var(--c) var(--v),var(--line) 0);display:grid;place-items:center}.ss-nt>div{width:134px;height:134px;border-radius:50%;background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center}.ss-nt b{font:800 42px/1 var(--ui)}.ss-nt small{color:var(--mut)}
.ss-b{display:grid;grid-template-columns:minmax(110px,170px) 1fr auto;gap:12px;align-items:center;margin:0 0 9px;font-size:15.5px}.ss-b div{height:12px;border-radius:6px;background:var(--line);overflow:hidden}.ss-b div i{display:block;height:100%;background:var(--c);border-radius:6px}.ss-b span:last-child{font-variant-numeric:tabular-nums;font-weight:650}
.ss-h{display:flex;width:100%;gap:12px;align-items:center;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;text-align:left;padding:13px 4px;min-height:58px;cursor:pointer}.ss-h b:last-child{margin-left:auto;font-size:19px}.ss-h small{display:block;color:var(--mut)}
.ss-fim{border:2px solid #ffb300;border-radius:14px;padding:16px 18px;margin:0 0 14px;max-width:820px}.ss-fim .bar{margin:12px 0 0}
@media(max-width:700px){.ss-go{grid-template-columns:1fr}.ss-p{min-height:150px}.ss-p.r{min-height:88px}.ss-mo{padding:18px 16px}.ss-ms{grid-template-columns:1fr 1fr}.ss-m{padding:7px 10px}.ss-m b{font-size:15px;line-height:1.2}.ss-la .ss-p svg{display:none}.ss-qt{gap:6px}.ss-qt button{flex:1}.ss-qt input{width:76px;padding:0 6px}.ss-qt button{padding:0 4px;min-width:36px}.ss-p svg{width:104px;top:auto;bottom:18px}.ss-r{grid-template-columns:1fr;justify-items:center}.ss-r>div:last-child{width:100%}.ss-b{grid-template-columns:104px 1fr auto}.ss-g{gap:2px}.ss-e{font-size:18.5px}}
@media(prefers-reduced-motion:reduce){.ss-x.pop,.ss-als.pop .ss-pq,.ss-als.pop .ss-tg{animation:none}.ss-al{transition:none}}`;document.head.appendChild(st);
const F1='<svg viewBox="0 0 230 130" aria-hidden="true"><g fill="none" stroke="#5f88a8" stroke-width="3">'+[0,1,2,3].map(l=>[0,1,2,3].map(c=>`<circle cx="${62+c*42}" cy="${20+l*30}" r="10"/>`).join('')).join('')+'</g><g fill="#ffd24a"><circle cx="104" cy="20" r="10"/><circle cx="188" cy="50" r="10"/><circle cx="62" cy="80" r="10"/><circle cx="146" cy="110" r="10"/></g></svg>';
const hm=s=>{s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s/60)%60,z=x=>String(x).padStart(2,'0');return h?h+':'+z(m)+':'+z(s%60):z(m)+':'+z(s%60)};
const dur=s=>s<60?s+' s':s<3600?Math.round(s/60)+' min':Math.floor(s/3600)+'h'+String(Math.round(s%3600/60)).padStart(2,'0');
function inicio(){const d=D(),er=lista(d.v).length,pv=pendV(),dias=Math.ceil((new Date(2027,0,24)-Date.now())/864e5);
 const n=Math.min(M.n,tem()),as=M.m.length===1?[...da(M.m[0]).reduce((c,i)=>c.set(Q.get(i)[1],(c.get(Q.get(i)[1])||0)+1),new Map())].sort((a,b)=>a[0].localeCompare(b[0],'pt')):[];
 app.innerHTML=`<h1>Simulado São Luís</h1>
 <div class="ss-go"><section class="card ss-mo"><h2>Montar simulado</h2>
 <h3 id="ssQ">Quantas questões</h3><div class="ss-qt" role="group" aria-labelledby="ssQ">${[5,10,20,30,40,60].map(x=>`<button type="button" class="${M.n===x?'on':''}" aria-pressed="${M.n===x}" onclick="__ss.cfg('n',${x})">${x}</button>`).join('')}<input type="number" inputmode="numeric" min="1" max="100" aria-label="Outra quantidade" placeholder="Outra" class="${[5,10,20,30,40,60].includes(M.n)?'':'on'}" value="${[5,10,20,30,40,60].includes(M.n)?'':M.n}" onchange="__ss.cfg('n',this.value)"></div>
 <h3 id="ssM">Matérias</h3><div class="ss-ms" role="group" aria-labelledby="ssM"><button type="button" class="ss-m${M.m.length?'':' on'}" style="--c:var(--acc)" aria-pressed="${!M.m.length}" onclick="__ss.cfg('m','')"><b>Todas</b></button>${MT.map(m=>{const l=da(m[0]),f=l.filter(i=>vi(d.v,i)!=null),c=f.filter(i=>vi(d.v,i)).length,on=M.m.includes(m[0]);return`<button type="button" class="ss-m${on?' on':''}" style="--c:${m[4]}" aria-pressed="${on}" onclick="__ss.cfg('m','${m[0]}')"><b>${m[1]}</b><small>${f.length} de ${l.length}${f.length?`, ${Math.round(c/f.length*100)}% certas`:''}</small></button>`}).join('')}</div>
 ${as.length?`<select class="ss-as2" aria-label="Assunto" onchange="__ss.cfg('a',this.value)"><option value="">Todos os assuntos</option>${as.map(([a,k])=>`<option value="${esc(a)}"${M.a===a?' selected':''}>${esc(a)} (${k})</option>`).join('')}</select>`:''}
 <h3 id="ssC">Correção</h3><div class="ss-qt" role="group" aria-labelledby="ssC">${[[0,'Na hora'],[1,'Só no final']].map(([v,t])=>`<button type="button" class="${M.fim===v?'on':''}" aria-pressed="${M.fim===v}" onclick="__ss.cfg('fim',${v})">${t}</button>`).join('')}</div>
 <button type="button" class="b p ss-ir" onclick="__ss.monta()">Começar ${n} ${n===1?'questão':'questões'}</button></section>
 <div class="ss-la"><button type="button" class="ss-p" onclick="__ss.prova()">${F1}<b>Prova completa</b><small>40 questões, 4 horas, 100 pontos${dias>0?`<br>Faltam ${dias} dias para a de verdade`:''}</small><span class="ss-bt">Começar</span></button>
 ${er?`<button type="button" class="ss-p r" onclick="__ss.erros()"><b>Refazer erradas e chutes</b><small>${er} ${er===1?'questão':'questões'}${er>20?', 20 por vez':''}</small></button>`:''}
 ${pv.n||pv.e?`<button type="button" class="ss-p r" style="background:#5a3d8a" onclick="__ss.versoes()"><b>Versões 2 e 3</b><small>${pv.n?`${pv.n} ${pv.n===1?'versão':'versões'} das questões que você já respondeu${pv.n>20?', 20 por vez':''}`:`Refazer ${pv.e} ${pv.e===1?'versão errada':'versões erradas'}`}</small></button>`:''}</div></div>
 ${d.h.length?`<h2>Resultados</h2>${d.h.map((h,k)=>`<button type="button" class="ss-h" onclick="__ss.abre(${h.d})"><span><b>${esc(h.tipo)}</b><small>${new Date(h.d).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}, ${dur(h.s)}</small></span><b>${PC(h)?h.pt+' pts':h.c+' de '+h.n}</b></button>`).reverse().join('')}`:''}
 <h2>Provas e leis</h2><div class="ss-pv"><div><b>Lei Orgânica de São Luís de Montes Belos</b><a target="_blank" rel="noopener" href="https://acessoainformacao.saoluisdemontesbelos.go.leg.br/legislacao/lei/id=1">Abrir</a></div><div><b>Código do Meio Ambiente, Lei 1.624/2006</b><a target="_blank" rel="noopener" href="https://nucleogov.s3.us-east-2.amazonaws.com/cm_saoluisdemontesbelos/outros/0199c0f9f962821221af013200000342.pdf">Abrir</a></div><div><b>Mudança no Código do Meio Ambiente, Lei 2.006/2012</b><a target="_blank" rel="noopener" href="https://nucleogov.s3.us-east-2.amazonaws.com/cm_saoluisdemontesbelos/outros/1e3f554106659a1d3ba1c7f0fe039360.pdf">Abrir</a></div>${PV.map(p=>`<div><b>${p[0]}</b><a target="_blank" rel="noopener" href="${VB+p[1]}">Prova</a><a target="_blank" rel="noopener" href="${VB+p[2]}">Gabarito</a></div>`).join('')}</div>`}
const alts=(q,o,r,f,volta,id,pop)=>{if(!f)return`<div class="ss-als">${o.map((x,p)=>`<button type="button" class="ss-al${x===r?' on':''}" onclick="__ss.resp(${x})"${x===r?' aria-pressed="true"':''}><i>${L[p]}</i><span>${q[3][x]}</span></button>`).join('')}</div>`;
 const W=motivo(id,q);return`<p class="ss-vd ${r===0?'ok':'no'}" role="status">${r==null?'Em branco':r===0?'Você acertou':'Você errou'}${r===0?'':`. A resposta é ${L[o.indexOf(0)]}`}</p><div class="ss-als dp${pop?' pop':''}">${o.map((x,p)=>{const c=x===0?'ok':x===r?'no':'',v=volta&&x===r;
  return`<div class="ss-al dp ${c}"${v?` role="button" tabindex="0" title="Desmarcar" onclick="__ss.resp(${x})" onkeydown="if(event.key==='Enter')this.click()"`:''}><i>${L[p]}</i><div class="ss-ct"><div class="ss-op">${q[3][x]}</div>${c?`<b class="ss-tg">${x===0?(r===0?'Sua resposta, certa':'Resposta certa'):'Sua resposta'}</b>`:''}${W&&W[x]?`<div class="ss-pq">${W[x]}</div>`:''}</div></div>`}).join('')}</div>`};
let ulR='';
/* depois de responder: por que a marcada está certa ou errada, e as outras */
/* cada alternativa traz o próprio motivo; esta caixa só aparece quando a questão não tem os motivos separados */
const motivo=(id,q)=>{const J=(window.__slJ||{})[id];return J&&J.length?[((window.__slJ||{})['c'+id]||[q[4]])[0],...J]:null};
const sobra=(id,q,pop)=>motivo(id,q)||!q[4]?'':`<div class="ss-x${pop?' pop':''}">${q[4]}</div>`;
function corre(a){const n=a.ids.length,i=a.i,q=Q.get(a.ids[i]);if(!q){D().at=null;return inicio()}const m=MM[q[0]],r=a.r[i],f=a.ja&&r!=null,nr=Object.keys(a.r).length,k=a.ini+'.'+i,pop=f&&ulR!==k;if(f)ulR=k;const g=(x,j)=>{const z=a.r[j];return(z==null?'':a.ja?z===0?'ok':'no':'f')+(j===i?' on':'')+(a.mk[j]?' m':'')};
 app.innerHTML=`<h1>${esc(a.tipo)}</h1><div class="ss-top" style="--c:${m[4]}"><div class="ss-l1"><b>${i+1} de ${n}</b><span class="sub" style="margin:0">${nr} ${nr===1?'respondida':'respondidas'}</span><button type="button" class="ss-olho" onclick="__ss.cam()"></button><span class="ss-t"></span></div><div class="ss-g${n>40?' mt':''}">${a.ids.map((x,j)=>`<button type="button" class="${g(x,j)}" style="--c:${MM[Q.get(x)?Q.get(x)[0]:'LP'][4]}" aria-label="Questão ${j+1}" onclick="__ss.vai(${j})"><i></i></button>`).join('')}</div></div>
 ${pede?`<div class="ss-fim" role="alert"><b>${n-nr===1?'Falta 1 questão':`Faltam ${n-nr} questões`} sem resposta.</b><div class="bar"><button type="button" class="b p" onclick="__ss.volta()">Responder</button><button type="button" class="b" onclick="__ss.entrega(1)">Entregar assim</button></div></div>`:''}
 <div class="ss-q" data-duv="ss:${a.ids[i]}" data-tent="${a.ini}" data-mat="${COD[q[0]]}" style="--c:${m[4]}"><span class="ss-as">${m[1]}${a.ja?': '+esc(q[1]):''}</span>${q[6]?`<small class="ss-fo">${esc(q[6])}</small>`:''}${q[5]?`<div class="ss-tx">${B.T[q[5]]}</div>`:''}<div class="ss-e">${q[2]}</div>${alts(q,a.o[i],r,f,1,a.ids[i],pop)}
 ${f?sobra(a.ids[i],q,pop):''}
 <div class="ss-n"><button type="button" class="b" ${i?'':'disabled'} onclick="__ss.vai(${i-1})">Anterior</button>${a.ja?'':`<button type="button" class="b" aria-pressed="${!!a.mk[i]}" onclick="__ss.marca()">${a.mk[i]?'Desmarcar':'Rever depois'}</button>`}${i<n-1?`<button type="button" class="b p" onclick="__ss.vai(${i+1})">Próxima</button>`:`<button type="button" class="b p" onclick="__ss.entrega()">Ver resultado</button>`}</div>
 <div class="bar" style="margin:0 0 40px">${i<n-1&&!a.ja?`<button type="button" class="b" onclick="__ss.entrega()">Entregar prova</button>`:''}<button type="button" class="b" onclick="__ss.sai()">Desistir</button></div></div>`;tique()}
function tique(){clearTimeout(tk);const a=D().at,e=document.querySelector('.ss-t');if(!a||!e)return;const s=Math.floor((Date.now()-a.ini)/1000);if(a.lim){const f=a.lim-s;if(f<=0){fecha();return}e.textContent=hm(f);e.classList.toggle('fim',f<600)}else e.textContent=hm(s);tk=setTimeout(tique,1000)}
function result(h){const pc=Math.round(h.pt/h.mx*100),ok=pc>=50,w=h.ids.map((id,i)=>i).filter(i=>Q.has(h.ids[i])&&(fil==='tudo'||h.r[i]!==0||duvida(h.ids[i]))),ne=h.ids.filter((x,i)=>h.r[i]!==0||duvida(x)).length;
 app.innerHTML=`<h1>${esc(h.tipo)}</h1><div class="card ss-r"><div class="ss-nt" style="--c:${ok?'#1f9d57':'#d1443a'};--v:${pc}%"><div><b>${PC(h)?h.pt:h.c}</b><small>${PC(h)?'de 100 pontos':'de '+h.n}</small></div></div>
 <div><p style="font-size:18px;margin:0 0 14px"><b>${PC(h)?ok?'Acima do mínimo de 50 pontos.':`Faltaram ${50-h.pt} pontos para o mínimo de 50.`:`${h.c} ${h.c===1?'certa':'certas'} em ${h.n}.`}</b> Tempo: ${dur(h.s)}.</p>
 ${MT.filter(m=>h.p[m[0]]).map(m=>{const[c,n]=h.p[m[0]];return`<div class="ss-b" style="--c:${m[4]}"><span>${m[1]}</span><div><i style="width:${c/n*100}%"></i></div><span>${c}/${n}</span></div>`}).join('')}</div></div>
 <div class="bar" style="margin:0 0 20px"><button type="button" class="b p" onclick="__ss.fecha()">Fazer outro</button>${ne?`<button type="button" class="b" onclick="__ss.erros()">Refazer erradas e chutes</button>`:''}</div>
 <div class="chips" style="margin:0 0 14px">${[['err',`Para revisar <span class="chip-n">${ne}</span>`],['tudo',`Todas <span class="chip-n">${h.n}</span>`]].map(([k,t])=>`<button type="button" class="chip${fil===k?' on':''}" aria-pressed="${fil===k}" onclick="__ss.fil('${k}')">${t}</button>`).join('')}</div>
 ${w.map(i=>{const q=Q.get(h.ids[i]),m=MM[q[0]];return`<div class="ss-q" data-duv="ss:${h.ids[i]}" style="--c:${m[4]};margin:0 0 30px"><span class="ss-as">${i+1}. ${m[1]}: ${q[1]}</span>${q[5]?`<details class="ss-tx"><summary>Texto</summary>${B.T[q[5]]}</details>`:''}<div class="ss-e">${q[2]}</div>${alts(q,h.o[i],h.r[i],1,0,h.ids[i])}${sobra(h.ids[i],q)}</div>`}).join('')||'<p class="sub">Nenhuma errada.</p>'}`}
function pagina(){const d=D();if(!banco)traz().then(()=>{if(page==='simsl'&&(!D().at||document.querySelector('.espera,.ss-es')))render()});
 const hv=ver!=null&&d.h.find(x=>x.d===ver),pre=(d.at&&d.at.ids.some(ehV))||(hv&&hv.ids&&hv.ids.some(ehV));
 if(pre&&!VOK){carregaV().then(()=>{if(page==='simsl')render()}).catch(()=>{app.innerHTML='<div class="card ss-es" role="alert"><b>Não consegui abrir as versões das questões</b><p class="sub">Confira a internet.</p><div class="bar"><button type="button" class="b p" onclick="__ss.denovo()">Tentar de novo</button><button type="button" class="b" onclick="__ss.sai()">Sair do simulado</button></div></div>'});app.innerHTML='<div class="espera" role="status"><i></i><i></i><i></i><p>Carregando…</p></div>';return}
 if(d.at){if(d.at.ids.every(i=>Q.has(i)))return corre(d.at);
  if(banco===1){d.at=null;return inicio()}
  if(banco<0){app.innerHTML='<div class="card ss-es" role="alert"><b>Não consegui abrir as questões deste simulado</b><p class="sub">Confira a internet.</p><div class="bar"><button type="button" class="b p" onclick="__ss.denovo()">Tentar de novo</button><button type="button" class="b" onclick="__ss.sai()">Sair do simulado</button></div></div>';return}
  app.innerHTML='<div class="espera" role="status"><i></i><i></i><i></i><p>Carregando…</p></div>';return}
 const h=ver!=null&&d.h.find(x=>x.d===ver);if(h)return result(h);inicio()}
window.EXTRA=Object.assign(window.EXTRA||{},{simsl:pagina});
})();
