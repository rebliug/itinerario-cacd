/* nota_rede.js: mantém as notas iguais nos aparelhos da pessoa e com quem foi convidado.
   Cada traço, foto ou texto tem u (nome único), e (hora da última mudança), a (aparelho que mudou), o (ordem na folha) e j (parte em que é guardado).
   Juntar: de cada elemento vale a versão mais nova; o que foi apagado deixa uma marca com a hora. Cada aparelho grava só as partes dele, então um nunca apaga o que o outro guardou.
   Caderno = a lista das notas da pessoa, com a chave de cada uma e o registro de atividade. */
window.__nr=(function(){
const I=window.__ntI,RD=window.__rede,ls=I.ls,CONV=window.__conv||null,ME=(ls.get('itinerario_dev')||Math.random().toString(36).slice(2)).slice(0,6),UA=navigator.userAgent,DD=matchMedia('(pointer:coarse)').matches,MN=Math.min(screen.width,screen.height);
const AP=/iPhone/.test(UA)?'iPhone':/iPad/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1?'iPad':/Macintosh/.test(UA)?'Mac':/Android|Linux/.test(UA)&&DD?(MN>=600?'tablet':'celular'):'computador',NO=ap=>({tablet:'no tablet',computador:'no computador',celular:'no celular'}[ap]||'no '+(ap||'outro aparelho'));
const quem=()=>CONV&&ls.get('itin_nt_nome')||(CONV?'Convidado':window.__eu&&__eu()||'Eu'),DN=new Set([ME]),HI=()=>CONV?null:window.__nh;
let ul=0,cu=0;const st=()=>ul=Math.max(Date.now(),ul+1),uid=()=>ME.slice(0,4)+(++cu).toString(36)+Math.random().toString(36).slice(2,7),KN=new WeakSet(),J=JSON.stringify;
/* ida e volta dos traços: números inteiros e só a diferença entre um ponto e o próximo, que comprime muito */
const P0=s=>{const o={};for(const k in s)if(k[0]!=='_'&&k!=='b'&&k!=='j')o[k]=s[k];if(s.p){const a=[],p=s.p;let x=0,y=0,z=0;for(let i=0;i<p.length;i+=3){const u=Math.round(p[i]*10),v=Math.round(p[i+1]*10),w=Math.round(p[i+2]*100);a.push(u-x,v-y,w-z);x=u;y=v;z=w}o.p=a}return o};
const D0=o=>{const s=Object.assign({},o);if(o.p){const a=[],p=o.p;let x=0,y=0,z=0;for(let i=0;i<p.length;i+=3){x+=p[i];y+=p[i+1];z+=p[i+2];a.push(x/10,y/10,z/100)}s.p=a}return I.fecho(s)};
const peso=s=>40+(s.p?s.p.length*1.3:(s.t||'').length+40);
let SN=null,SC=null,abrindo=null,LV=new Map(),FI=[];

/* ---------- página ---------- */
function parte(q,s){if(q.hc==null){q.hc=0;q.hn=0;for(const x of q.s)if(x.a===ME&&x.j!=null){if(x.j>q.hc){q.hc=x.j;q.hn=0}if(x.j===q.hc)q.hn+=peso(x)}}const w=peso(s);if(q.hn&&q.hn+w>23000){q.hc++;q.hn=0}q.hn+=w;return q.hc}
function prep(q){if(q.z)return q;q.z=new Map();q.del=q.del||{};q.dm=q.dm||{};q.sh=new Set(q.sj||[]);let i=0;for(const s of q.s){i++;if(!s.u||q.z.has(s.u)){s.u=uid();s.e=st();s.a=ME;s.o=s.o||(I.N&&I.N.c||1)+i;s.j=parte(q,s);q.sh.add(s.j)}q.z.set(s.u,s);KN.add(s);if(s.o>(q.uo||0))q.uo=s.o}return q}
const MUD=new Set();let mt=0;
function mudou(q){if(!I.N||I.N.ver)return;if(q)MUD.add(q);if(!mt){mt=1;queueMicrotask(()=>{mt=0;const L=[...MUD];MUD.clear();for(const q of L)difere(q);metas()})}}
/* compara a folha com a última versão conhecida e manda só a diferença */
function difere(q){prep(q);const vi=new Set(),add=[],sai=[],DE=[];let T=null;
 for(const s of q.s){if(s.u&&!vi.has(s.u)&&q.z.get(s.u)===s){vi.add(s.u);continue}const an=s.u&&!vi.has(s.u)?q.z.get(s.u):null,volta=KN.has(s)&&s.u&&!vi.has(s.u)&&!an;
  if(an&&!(T=T||new Set(q.s)).has(an)){s.j=an.a===ME&&an.j!=null?an.j:parte(q,s)}else{if(!volta){s.u=uid();s.o=q.uo=Math.max(Date.now(),(q.uo||0)+1)}s.j=parte(q,s)}
  /* a mudança tem de ser mais nova que a versão anterior, mesmo que ela venha de um aparelho com o relógio adiantado */
  s.e=Math.max(st(),(an&&an.e||0)+1,(s.e||0)+1,(q.del[s.u]||0)+1);s.a=ME;q.sh.add(s.j);KN.add(s);vi.add(s.u);q.z.set(s.u,s);delete q.del[s.u];delete q.dm[s.u];add.push(s);DE.push([s,an])}
 for(const[u,s]of q.z)if(!vi.has(u))sai.push([u,s]);for(const[u,s]of sai){q.z.delete(u);q.del[u]=q.dm[u]=Math.max(st(),(s.e||0)+1);q.sh.add('x');if(s.a===ME&&s.j!=null)q.sh.add(s.j)}
 if(!add.length&&!sai.length)return;SS.n+=add.length;SS.a+=sai.length;SS.t=Date.now();if(!SS.i)SS.i=SS.t;
 const pk=add.map(P0),fo=sai.map(([u])=>[u,q.del[u]]);if(HI())HI().muda(I.N,q,pk,fo,DE);
 if(SN){SN.vivo({a:'op',g:q.id,de:ME,L:pk,x:fo});for(const s of add)if(s.k==='i')mandaFoto(s.id)}agenda(q)}
/* o que veio de outro aparelho */
function funde(q,L,x,de,nt){prep(q);const sai=new Set(),ent=[],cx=[],hs=[],hx=[];
 for(const o of L||[]){const c=q.z.get(o.u);if(c&&c.e>=o.e||(q.del[o.u]||0)>=o.e)continue;const s=D0(o);if(c&&c.a===ME&&s.a===ME)s.j=c.j;KN.add(s);if(c){sai.add(c);cx.push(c.b)}delete q.del[o.u];delete q.dm[o.u];q.z.set(o.u,s);ent.push(s);if(!DN.has(o.a))hs.push(o);cx.push(s.b);ul=Math.max(ul,Math.min(o.e,Date.now()+6e4))}
 for(const[u,e]of x||[]){const c=q.z.get(u);if((q.del[u]||0)>=e||c&&c.e>e)continue;q.del[u]=e;if(de&&!DN.has(de))hx.push([u,e]);if(c){q.z.delete(u);sai.add(c);cx.push(c.b)}}
 /* o que um convidado fez entra no histórico por aqui: ele não tem a conta */
 if((hs.length||hx.length)&&HI()&&(nt||I.N))HI().muda(nt||I.N,q,hs,hx);
 if(!sai.size&&!ent.length)return false;let n=sai.size?q.s.filter(s=>!sai.has(s)):q.s.slice();if(ent.length){ent.sort((a,b)=>a.o-b.o);const u=n.length?n[n.length-1].o||0:0;n=n.concat(ent);if(ent[0].o<u)n=n.map((s,i)=>[s,i]).sort((a,b)=>(a[0].o||0)-(b[0].o||0)||a[1]-b[1]).map(a=>a[0]);q.uo=Math.max(q.uo||0,n[n.length-1].o||0)}
 q.s=n;const sl=I.sel;if(sl&&sl.q===q&&sl.L.some(s=>sai.has(s)))I.fechaSel();if(q.el)I.pinta(q,I.soma(cx));I.suja(q,1);for(const s of ent)if(s.k==='i')pedeFoto(s.id);return true}
/* enquanto a borracha ou a seleção está em uso, o que chega espera um instante */
const preso=()=>{const g=I.G;return g&&(g.t==='bor'||g.t==='esp')||I.apagando||I.sel&&I.sel.m};
function solta(){if(FI.length&&!preso()){const L=FI;FI=[];for(const f of L)f()}}setInterval(()=>{if(FI.length)solta()},120);
const quando2=f=>{if(preso())FI.push(f);else f()};

/* ---------- nota: nome, matéria, modelo, páginas ---------- */
const CP=['t','mt','mod','cor','x','dl','fav','mk','tg','lb','lk','cp'],PX=q=>J([q.pdf||0,q.bk||0]);
function prepN(n){if(n.mz)return n;if(!n.me){n.me={};for(const k of CP)if(n[k])n.me[k]=n.c||1}n.pm=n.pm||{};n.mz={};for(const k of CP)n.mz[k]=J(n[k]==null?null:n[k]);let i=0;for(const id of n.pgs||[]){i++;if(!n.pm[id])n.pm[id]={o:i*1024,e:n.c||1,mod:'',cor:''}}return n}
function metas(){const n=I.N;if(!n)return;if(difN(n,I.P))saiuMeta(n)}
/* o que mudou na nota desde a última vez */
function difN(n,P){prepN(n);let m=false;for(const k of CP){const v=J(n[k]==null?null:n[k]);if(v!==n.mz[k]){n.mz[k]=v;n.me[k]=st();m=true}}
 if(P){const vi=new Set();let a=0;P.forEach((q,i)=>{if(q.prov){if(!q.s.length)return;delete q.prov}vi.add(q.id);let r=n.pm[q.id];const mo=q.mod||'',co=q.cor||'';if(!r||r.x){r=n.pm[q.id]={o:0,e:0,mod:mo,cor:co}}let nv=!r.e||r.mod!==mo||r.cor!==co||PX(r)!==PX(q);if(r.o<=a){let b=0;for(let j=i+1;j<P.length&&!b;j++){const z=n.pm[P[j].id];if(z&&!z.x&&z.o>a)b=z.o}r.o=b?(a+b)/2:a+1024;nv=true}if(nv){r.mod=mo;r.cor=co;r.pdf=q.pdf;r.bk=q.bk;r.e=st();m=true}a=r.o});
  for(const id in n.pm)if(!vi.has(id)&&!n.pm[id].x){n.pm[id].x=1;n.pm[id].e=st();m=true}}
 return m}
const meta=n=>{const o={};for(const k of CP)if(n.me[k])o[k]=[n[k]==null?null:n[k],n.me[k]];return{f:o,p:n.pm,c:n.c,m:n.m}};
function fundeN(n,m){prepN(n);let mu=false;for(const k in m.f){const[v,e]=m.f[k];if(e>(n.me[k]||0)){if(J(v)!==n.mz[k])mu=true;n[k]=v;n.me[k]=e;n.mz[k]=J(v)}}let pg=false;for(const id in m.p){const r=m.p[id],a=n.pm[id];if(!a||r.e>a.e){n.pm[id]=Object.assign({},r);pg=true}}
 if(m.m>(n.m||0)){n.m=m.m;mu=true}if(pg)n.pgs=Object.keys(n.pm).filter(id=>!n.pm[id].x).sort((a,b)=>n.pm[a].o-n.pm[b].o||(a<b?-1:1));return pg?2:mu?1:0}
function saiuMeta(n){if(HI())HI().meta(n);if(SN&&I.N===n)SN.vivo({a:'mt',m:meta(n)});n.sm=1;agendaM(n);indice(n)}
/* páginas da nota aberta seguem a lista que chegou */
function arrumaP(){const n=I.N,P=I.P,M=new Map(P.map(q=>[q.id,q]));if(!n.pgs.length)return;const L=n.pgs.map(id=>{const q=M.get(id)||{id,n:n.id,s:[]};M.delete(id);const r=n.pm[id];q.mod=r.mod||undefined;q.cor=r.cor||undefined;q.pdf=r.pdf;q.bk=r.bk;return prep(q)});for(const q of M.values())I.soltaPg(q);const au=P.auto;P.splice(0,P.length,...L);P.auto=au;for(const q of P){const o=ORF.get(q.id);if(o){ORF.delete(q.id);for(const c of o)funde(q,c.L,c.x,c.de)}}I.arruma();I.vista(true)}
const ORF=new Map();

/* ---------- guardar nos servidores ---------- */
const TP=new Map();let tM=0;
function agenda(q,ja){const n=I.N;let t=TP.get(q);if(!t)TP.set(q,t={a:Date.now()});clearTimeout(t.h);t.h=setTimeout(()=>{TP.delete(q);pubPg(n,q)},ja?0:Math.max(300,Math.min(2200,9000-(Date.now()-t.a))));if(n&&(!indice.u||Date.now()-indice.u>15000))indice(n)}
async function pubPg(n,q){if(!SN||!SN.K.sk||!n||I.N!==n&&!q.fora)return;const s=SN,L=[...q.sh];if(!L.length)return;estado(1);/* nota grande vai aos poucos, para os servidores não recusarem */await aosPoucos(L,4,async h=>{q.sh.delete(h);const c=h==='x'?{g:q.id,x:Object.entries(q.dm)}:{g:q.id,L:q.s.filter(s=>s.a===ME&&(s.j||0)===h).map(P0)};const ok=await s.guarda('p'+q.id+'.'+ME+'.'+h,c);if(!ok&&!q.sh.has(h)&&s.on)return;if(!ok)q.sh.add(h)});estado(-1);I.suja(q,1)}
const VEZ=[];let nV=0;async function aosPoucos(L,n,f){await Promise.all(L.map(x=>new Promise(ok=>{VEZ.push([f,x,ok]);roda(n)})))}
function roda(n){while(nV<n&&VEZ.length){const[f,x,ok]=VEZ.shift();nV++;Promise.race([f(x),new Promise(r=>setTimeout(r,9000))]).catch(()=>{}).then(()=>{nV--;ok();roda(n)})}}
function agendaM(n){clearTimeout(tM);tM=setTimeout(async()=>{if(SN&&SN.K.sk&&I.N===n){estado(1);if(await SN.guarda('m.'+ME,meta(n)))n.sm=0;estado(-1)}},700)}
/* chegou algo guardado por outro aparelho */
/* os links antigos foram cancelados: o convidado sai da nota e a cópia dele some */
function fimLink(){if(!CONV||fimLink.f)return;fimLink.f=1;const s=SN;SN=null;if(s)s.fecha();if(window.__convFim)window.__convFim()}
function guardado(x){const n=I.N;if(!n)return;if(x.d==='fim'){fimLink();return}if(x.d[0]==='m'){quando2(()=>{if(I.N!==n)return;const r=fundeN(n,x.c);if(r===2)arrumaP();if(r){I.mudaN();if(x.d!=='m.'+ME)avisaFim(n)}});return}
 if(x.d[0]==='p'){quando2(()=>{if(I.N!==n)return;const q=I.P.find(p=>p.id===x.c.g);const de=x.c.de=x.d.split('.')[1];if(q){if(funde(q,x.c.L,x.c.x,de)&&SN)estado(0)}else if(!((n.pm||{})[x.c.g]||{}).x){const o=ORF.get(x.c.g)||[];o.push(x.c);ORF.set(x.c.g,o)}});return}
 if(x.d[0]==='b')parteFoto(x.c)}

/* ---------- fotos ---------- */
const FT=new Map(),PD=new Set();
async function mandaFoto(id){const b=await I.pega('b',id);if(!b||!SN)return;const s=SN,u=new Uint8Array(await b.arrayBuffer()),T=30000,n=Math.ceil(u.length/T);for(let i=0;i<n;i++){const c={id,i,n,ty:b.type,s:RD.b64(u.subarray(i*T,(i+1)*T))};s.vivo(Object.assign({a:'ft'},c),n>40);s.guarda('b'+id+'.'+i,c,[['b',id]])}}
async function parteFoto(c){if(await I.pega('b',c.id)){FT.delete(c.id);return}let a=FT.get(c.id);if(!a)FT.set(c.id,a=[]);a[c.i]=c.s;let k=0;for(const x of a)if(x)k++;if(k<c.n)return;FT.delete(c.id);PD.delete(c.id);const L=a.map(RD.ub);let t=0;for(const u of L)t+=u.length;const u=new Uint8Array(t);t=0;for(const x of L){u.set(x,t);t+=x.length}await I.poe('b',new Blob([u],{type:c.ty}),c.id);I.fotoPronta(c.id)}
async function pedeFoto(id){if(PD.has(id)||await I.pega('b',id))return;PD.add(id);setTimeout(async()=>{if(!PD.has(id)||!SN)return;for(const x of await SN.busca({'#b':[id]}))await parteFoto(x.c);PD.delete(id)},1500)}

/* ---------- ao vivo ---------- */
function chega(m,p){const n=I.N;if(!n)return;if(m.a==='cu'){cursor(p,m);return}
 if(m.a==='cm'||m.a==='ce'){if(meu(p)&&window.__nctl)__nctl.veio(m,p);return}
 if(!p.ed)return; /* quem só pode ver não muda nada */
 if(m.a==='fim'){fimLink();return}
 if(m.a==='tr'){risca(p,m);return}if(m.a==='tf'){somR(p,m.i,m.l);return}if(m.a==='mv'){movR(p,m);return}if(m.a==='mf'){fimMov(p);return}
 if(m.a==='op')quando2(()=>{const q=I.P.find(x=>x.id===m.g);if(q)funde(q,m.L,m.x,m.de);else{const o=ORF.get(m.g)||[];o.push(m);ORF.set(m.g,o)}});
 else if(m.a==='mt')guardado({d:'m.'+p.id,c:m.m});else if(m.a==='ft')parteFoto(m)}
/* traço que a outra pessoa está fazendo agora: linha simples, trocada pela tinta de verdade quando ela levanta a caneta */
const RI=new Map(),NSV='http://www.w3.org/2000/svg';
function camada(){let g=I.mundo&&I.mundo.querySelector('.nt-rs');if(!g&&I.mundo){g=document.createElementNS(NSV,'svg');g.setAttribute('class','nt-rs');I.mundo.appendChild(g)}return g}
/* O traço chega aos pedaços, no ritmo da rede. Para não andar aos pulos, os pontos entram numa fila e a linha anda em velocidade constante, um quadro de cada vez, pelo tempo que o próximo pedaço costuma demorar.
   O desenho é feito pela mesma tinta de quem escreve (I.desenha), do começo até onde a linha já andou: chega liso, e não muda nada quando o traço fica pronto */
let rqR=0,tRq=0;
function entraP(r,x,y,q){const p=r.p,n=p.length/3;if(n){const l=Math.hypot(x-p[n*3-3],y-p[n*3-2]);if(l<.05)return;r.L.push(r.L[n-1]+l)}else r.L.push(0);p.push(x,y,q)}
function andaP(r,ate){const p=r.p,N=p.length/3;if(!N)return;while(r.i<N&&r.L[r.i]<=ate)r.i++;const n=Math.max(1,r.i),v=p.slice(0,n*3);let x=v[n*3-3],y=v[n*3-2];
 if(r.i<N){const k=(ate-r.L[n-1])/(r.L[r.i]-r.L[n-1]||1);x+=(p[r.i*3]-x)*k;y+=(p[r.i*3+1]-y)*k;v.push(x,y,v[n*3-1]+(p[r.i*3+2]-v[n*3-1])*k)}r.tx=x;r.ty=y;r.v3=v;pintaR(r)}
/* cada traço tem a sua folhinha transparente, do tamanho dele, que cresce com folga */
function pintaR(r){const v=r.v3,ip=I.P.findIndex(q=>q.id===r.g);if(!v||ip<0)return;const Z=I.Z,m=r.w*2.6+6;let b=r.cb,novo=!b||r.cz!==Z;if(!b)b=r.cb=[1e9,1e9,-1e9,-1e9];for(let i=r.bi||0;i<v.length;i+=3){const x=v[i],y=v[i+1];if(x-m<b[0]){b[0]=x-m-60;novo=1}if(x+m>b[2]){b[2]=x+m+140;novo=1}if(y-m<b[1]){b[1]=y-m-60;novo=1}if(y+m>b[3]){b[3]=y+m+80;novo=1}}r.bi=Math.max(0,v.length-6);
 if(novo){/* casada com os pontos da tela, para sair nítida */const g=Z*I.DP;b[0]=Math.floor(b[0]*g)/g;b[1]=Math.floor(b[1]*g)/g;b[2]=b[0]+Math.ceil((b[2]-b[0])*g)/g;b[3]=b[1]+Math.ceil((b[3]-b[1])*g)/g}
 const w=b[2]-b[0],h=b[3]-b[1],e=Math.min(Z*I.DP,3600/w,3600/h),c=r.e;if(novo){r.cz=Z;c.width=Math.round(w*e);c.height=Math.round(h*e);c.style.width=w*Z+'px';c.style.height=h*Z+'px';c.style.left=b[0]*Z+'px'}c.style.top=I.topoPg(ip)+b[1]*Z+'px';
 const x=r.cx||(r.cx=c.getContext('2d'));x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(e,0,0,e,-b[0]*e,-b[1]*e);I.desenha(x,{k:r.k,c:r.c0,w:r.w,p:v,fr:r.fr},I.corPg(I.P[ip]))}
function quadroR(){rqR=0;const n=performance.now(),d=Math.min(60,n-tRq);tRq=n;let mais=0;for(const r of RI.values()){if(!r.fila)continue;const f=r.L[r.L.length-1]||0;if(r.at<f){r.at=Math.min(f,r.at+r.v*d);andaP(r,r.at);const c=CU.get(r.de);if(c&&c.ri){c.n=r.n;c.x=r.tx;c.y=r.ty;poeCu(c)}if(r.at<f)mais=1}}if(mais)rqR=requestAnimationFrame(quadroR)}
function filaR(r,p,m,n){const a=m.P,ag=performance.now();let X=0,Y=0;for(let i=0,j=0;i<a.length;i+=2,j++){X+=a[i];Y+=a[i+1];if(j||!r.p.length)entraP(r,X/(m.e||10),Y/(m.e||10),m.q&&m.q[j]!=null?m.q[j]/(m.e?200:100):.5)}
 if(r.ch){const g=Math.min(400,ag-r.ch);r.iv=r.iv?r.iv*.75+g*.25:g}r.ch=ag;const falta=(r.L[r.L.length-1]||0)-r.at;r.v=falta/Math.max(30,Math.min(320,(r.iv||30)*1.25));r.n=n;if(!r.i)andaP(r,0);if(!rqR){tRq=ag;rqR=requestAnimationFrame(quadroR)}r.x=X;r.y=Y}
function risca(p,m){const n=I.P.findIndex(q=>q.id===m.g),c=camada();if(n<0||!c)return;let r=RI.get(m.i);/* se o aviso do fim se perder, o traço não fica preso na tela */if(!r)for(const[k,o]of RI)if(Date.now()-o.t>20000)somR(p,k);if(m.k==='las'){if(!r)RI.set(m.i,r={p:[],g:m.g,x:0,y:0});const a=m.P||[];r.x=r.y=0;if(m.z)r.p=[];for(let i=0;i<a.length;i+=2){r.x+=a[i];r.y+=a[i+1];r.p.push(r.x/10,r.y/10,.5)}if(r.p.length)I.laser('r'+m.i,I.P[n],r.p,m.c,m.w,m.c==='arco'?m.h||1:0,m.z);r.t=Date.now();segue(p,n,r.x/10,r.y/10);return}if(!r){if(!m.w)return;const e=document.createElementNS(NSV,'path');e.setAttribute('fill','none');e.setAttribute('stroke-linecap','round');e.setAttribute('stroke-linejoin','round');e.setAttribute('stroke',I.tinta(m.c,I.corPg(I.P[n])));e.setAttribute('stroke-width',m.k==='m'?m.w:m.w*.92);if(m.k==='m')e.setAttribute('opacity','.4');if(!m.z&&m.P&&m.k!=='f'){const g=I.cria('canvas','nt-rc');I.mundo.appendChild(g);RI.set(m.i,r={e:g,c0:m.c,fila:1,g:m.g,k:m.k,w:m.w,fr:m.fr,cor:I.tinta(m.c,I.corPg(I.P[n])),p:[],L:[],i:0,at:0,v:0,s:{},de:p.id,x:0,y:0})}else{c.appendChild(e);RI.set(m.i,r={e,d:'',g:m.g,x:0,y:0})}}
 if(r.fila&&m.z){/* virou forma: a linha solta sai e entra a forma */r.e.remove();RI.delete(m.i);risca(p,m);return}
 if(r.fila){filaR(r,p,m,n);r.t=Date.now();segue(p,n,r.x/(m.e||10),r.y/(m.e||10));return}
 /* P: cada pedaço começa com a posição inteira; z: troca tudo (formas) */const a=m.P||m.p||[];if(m.P)r.x=r.y=0;if(m.z)r.d='';for(let i=0;i<a.length;i+=2){r.x+=a[i];r.y+=a[i+1];r.d+=(r.d?'L':'M')+(r.x/10)+' '+(r.y/10)}r.e.setAttribute('d',r.d+(r.d.indexOf('L')<0?'l.1 0':''));r.e.setAttribute('transform',`translate(0 ${I.topoPg(n)}) scale(${I.Z})`);r.t=Date.now();segue(p,n,r.x/10,r.y/10)}
const somR=(p,i,l)=>{const r=RI.get(i);if(!r)return;RI.delete(i);if(r.e)r.e.remove();else I.soltaL('r'+i)};
/* seleção que a outra pessoa está arrastando: uma imagem anda, e a folha só é redesenhada quando ela solta */
const MO=new Map();
function movR(p,m){const n=I.P.findIndex(q=>q.id===m.g);if(n<0||!I.mundo)return;let v=MO.get(p.id);const ch=m.u.join();if(v&&v.ch!==ch){fimMov(p);v=null}
 if(!v){const q=I.P[n],U=new Set(m.u),L=q.s.filter(s=>U.has(s.u));if(!L.length)return;const b=I.soma(L.map(s=>s.b)),el=I.cria('div','nt-mv');el.appendChild(I.figSel(q,L,b));I.mundo.appendChild(el);I.semEles(q,L,b);MO.set(p.id,v={ch,q,b,el})}
 v.n=n;v.m=m.m;poeMov(v);clearTimeout(v.h);v.h=setTimeout(()=>fimMov(p),6000)}
const poeMov=v=>{const b=v.b,[dx,dy,k,g,ox,oy]=v.m,Z=I.Z,s=v.el.style;s.left=b[0]*Z+'px';s.top=I.topoPg(v.n)+b[1]*Z+'px';s.width=(b[2]-b[0])*Z+'px';s.height=(b[3]-b[1])*Z+'px';s.transformOrigin=`${(ox-b[0])*Z}px ${(oy-b[1])*Z}px`;s.transform=`translate(${dx*Z}px,${dy*Z}px) rotate(${g}rad) scale(${k})`};
function fimMov(p){const v=MO.get(p.id);if(!v)return;MO.delete(p.id);clearTimeout(v.h);v.el.remove();if(v.q.el)I.pinta(v.q,v.b)}
let tM2=0,mvU=null;
function movendo(s){if(!SN||!SN.K.sk||!SN.pares().length||!s.m)return;const ag=performance.now();if(ag-tM2<33)return;tM2=ag;const f=(v,c)=>Math.round(v*c)/c,m=s.m;mvU=1;SN.vivo({a:'mv',g:s.q.id,u:s.L.map(x=>x.u).filter(Boolean),m:[f(m.dx,10),f(m.dy,10),f(m.k||1,1000),f(m.g||0,1000),f(m.ox||0,10),f(m.oy||0,10)]},1)}
/* depois da mudança de verdade (que sai no próximo instante), a imagem some do outro lado */
function moveu(){if(!mvU||!SN)return;mvU=null;const s=SN;queueMicrotask(()=>queueMicrotask(()=>s.vivo({a:'mf'})))}
/* rolou ou mudou o zoom: os traços em andamento acompanham */
function mexeu(){for(const r of RI.values()){if(!r.e)continue;if(r.fila){pintaR(r);continue}const n=I.P.findIndex(q=>q.id===r.g);if(n>=0)r.e.setAttribute('transform',`translate(0 ${I.topoPg(n)}) scale(${I.Z})`)}for(const c of CU.values())poeCu(c);for(const v of MO.values())poeMov(v)}
const CU=new Map(),CORP=['#0e7490','#b45309','#7c3aed','#be123c','#15803d','#1d4ed8'];const corDe=p=>CORP[parseInt(p.id.slice(0,4),16)%CORP.length];
function cursor(p,m){const n=I.P.findIndex(q=>q.id===m.g);if(n<0||!I.mundo)return;let c=CU.get(p.id);if(!c||!c.el.isConnected){const el=I.cria('div','nt-cu',`<i></i><span></span>`);el.style.setProperty('--c',corDe(p));I.mundo.appendChild(el);CU.set(p.id,c={el,p})}c.el.lastChild.textContent=rotulo(p);c.n=n;c.x=m.x/10;c.y=m.y/10;poeCu(c);c.el.hidden=false;clearTimeout(c.h);c.h=setTimeout(()=>{c.el.hidden=true},2600)}
const poeCu=c=>{c.el.style.transform=`translate(${c.x*I.Z}px,${I.topoPg(c.n)+c.y*I.Z}px)`};
/* este aparelho está parado e a outra caneta foi para fora da tela: a folha vai atrás (é o que faz o tablet servir de mesa digitalizadora) */
function segue(p,n,x,y){if(I.G||Date.now()-I.ultimo<5000||I.sel)return;const Y=I.vy+I.topoPg(n)+y*I.Z;if(Y<30||Y>I.AH-40)I.vai(n,x,y)}
let tR=0;
/* manda o traço enquanto ele é feito */
function risco(g,ja){if(!SN||!SN.K.sk||g.mudo||!SN.pares().length)return;const ag=performance.now(),F=g.t==='for'||g.fo||g.reta||g.po,p=g.s.p,n=!F&&!ja&&g.b?Math.max(1,Math.min(g.ok,p.length/3)):p.length/3;if(!g.ri){g.ri=uid();g.rn=0}if(!ja&&g.rn&&ag-tR<(F?40:18)||!F&&g.rn>=n)return;tR=ag;
 const a=[],qs=[],pas=F?Math.max(1,Math.floor(n/150)):1;let X=0,Y=0;/* posição em 1/40 da folha: com 1/10 a linha chegava com degraus */const E=F||g.t==='las'?10:40,poe=i=>{const x=Math.round(p[i*3]*E),y=Math.round(p[i*3+1]*E);a.push(x-X,y-Y);X=x;Y=y;if(!F)qs.push(Math.round(p[i*3+2]*(E>10?200:100)))};for(let i=F?0:Math.max(0,g.rn-1);i<n;i+=pas)poe(i);if(F&&(n-1)%pas)poe(n-1);
 g.rn=n;SN.vivo({a:'tr',g:g.q.id,i:g.ri,P:a,k:g.t==='las'?'las':g.s.k,c:g.s.c,w:g.s.w,...(g.t==='las'&&g.a0?{h:Math.round(g.a0)}:{}),...(F?{z:1}:g.t==='las'?{}:{e:E,q:qs,...(g.s.fr?{fr:g.s.fr}:{})})},1)}
/* sai depois do traço pronto, para não piscar do outro lado */
const fimRisco=g=>{if(!g.ri||!SN)return;const s=SN,l=g.t==='las';if(l)risco(g,1);queueMicrotask(()=>queueMicrotask(()=>s.vivo({a:'tf',i:g.ri,...(l?{l:1}:{})})))};
/* borracha: o que ela apaga some do outro lado na hora, sem esperar levantar a caneta */
let tA=0;function apagando(q,ms){if(!SN||!SN.K.sk||!SN.pares().length)return;const ag=performance.now();if(ag-tA<ms)return;tA=ag;difere(q)}
let tC=0;function ponta(g,x,y){if(!SN||!SN.pares().length)return;const ag=performance.now();if(ag-tC<70)return;tC=ag;SN.vivo({a:'cu',g,x:Math.round(x*10),y:Math.round(y*10)},1)}

/* ---------- abrir e fechar ---------- */
const SS={n:0,a:0,i:0,t:0},meu=p=>!CONV&&p.ed&&p.nm===quem();
/* enquanto não chega o que foi feito em outro aparelho, a folha fica coberta: ninguém escreve por cima de uma cópia velha */
let CG=null;const tiraCarga=()=>{if(CG){CG.remove();CG=null}};
function poeCarga(){tiraCarga();if(!I.raiz||!I.area||!navigator.onLine||!(semente()||CONV))return;const e=CG=document.createElement('div');e.className='nt-cg';e.setAttribute('role','status');
 e.style.cssText=`position:fixed;left:0;right:0;bottom:0;top:${I.area.getBoundingClientRect().top}px;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(236,240,242,.82);color:#1d2427;font:650 16px var(--ui);text-align:center;padding:24px;touch-action:none`;
 e.innerHTML='<i style="width:36px;height:36px;border-radius:50%;border:4px solid #c3cdd1;border-top-color:#e8871e"></i><span>Carregando o que mudou nos outros aparelhos…</span>';
 e.firstChild.animate({transform:['rotate(0deg)','rotate(360deg)']},{duration:800,iterations:Infinity});
 for(const k of['pointerdown','pointermove','pointerup','touchstart','touchmove','mousedown','click','contextmenu','wheel'])e.addEventListener(k,v=>{v.stopPropagation();if(k==='contextmenu')v.preventDefault()});I.raiz.appendChild(e)}
function falhaCarga(){const e=CG;if(!e)return;e.firstChild.hidden=true;e.querySelector('span').textContent='Não consegui conferir se há coisa nova. Escrever agora pode misturar.';const b=document.createElement('button');b.type='button';b.className='b p';b.textContent='Escrever assim mesmo';b.onclick=tiraCarga;e.appendChild(b)}
/* o telefone dormiu com a nota aberta: confere de novo antes de deixar escrever */
let tSumiu=0;document.addEventListener('visibilitychange',async()=>{if(document.hidden){tSumiu=Date.now();return}const s=SN,n=I.N;if(!tSumiu||Date.now()-tSumiu<15000||!s||!n)return;tSumiu=0;poeCarga();let L=await s.busca();if(!L.resp)L=await s.busca();if(SN!==s||I.N!==n)return;L.sort((a,b)=>(a.d[0]==='m'?0:1)-(b.d[0]==='m'?0:1));for(const x of L)guardado(x);L.resp?tiraCarga():falhaCarga()});
async function abriu(){const n=I.N;tiraCarga();if(n.k&&!n.novo&&Date.now()-(n.c||0)>20000)poeCarga();caderno();SS.n=SS.a=SS.i=0;for(const r of RI.values())if(r.e)r.e.remove();RI.clear();CU.clear();MO.clear();ORF.clear();prepN(n);I.P.forEach(prep);/* páginas que este aparelho ainda não baixou entram vazias e se enchem quando o conteúdo chega */if((n.pgs||[]).some(id=>!I.P.some(q=>q.id===id)))arrumaP();if(!n.k){n.k=RD.nova();n.novo=1;I.sujaN()}if(HI()&&!n.hb&&!I.P.some(q=>q.prov)){HI().base(n,I.P);I.sujaN()}
 try{const K=await RD.chave(n.k),s=await RD.sala(K,{nome:quem,ap:AP,confere:true,chega:(m,p)=>{if(I.N===n)chega(m,p)},pares:gente,entrou:p=>{if(meu(p))return;I.aviso(rotulo(p)+' entrou');reg('entrou',n,{q:rotulo(p)})},saiu:p=>{if(meu(p))return;I.aviso(rotulo(p)+' saiu');reg('saiu',n,{q:rotulo(p)})},ligou:()=>gente()});if(I.N!==n){s.fecha();return}SN=s;gente();estado(0);
  /* o que estava guardado nos servidores e o que ficou faltando subir */
  let L=await s.busca();if(!L.resp&&I.N===n)L=await s.busca();if(I.N!==n)return;if(CONV&&L.some(x=>x.d==='fim')){fimLink();return}L.sort((a,b)=>(a.d[0]==='m'?0:1)-(b.d[0]==='m'?0:1));for(const x of L)guardado(x);L.resp?tiraCarga():falhaCarga();/* esta sala só mexe na nota dela: a de uma nota que acabou de fechar ainda ouve por um instante */s.acompanha(x=>{if(I.N===n&&SN===s)guardado(x)});if(s.K.sk){if(n.novo||!L.length){for(const q of I.P){for(const e of q.s)if(e.a===ME)q.sh.add(e.j||0);for(const e of q.s)if(e.k==='i')mandaFoto(e.id)}delete n.novo}for(const q of I.P)if(q.sh.size)agenda(q,1);if(difN(n,I.P)||n.sm||!L.some(x=>x.d==='m.'+ME))agendaM(n)}
  if(!CONV)indice(n);if(CONV&&!L.length){if(window.__convVazia)window.__convVazia();I.aviso('Ainda não encontrei esta nota. Confira a internet.')}}catch(e){console.warn('nota ao vivo',e);estado(0);if(I.N===n)falhaCarga()}}
async function fechou(n,P){const s=SN;SN=null;for(const t of TP.values())clearTimeout(t.h);TP.clear();clearTimeout(tM);sessao(n);if(s){if(s.K.sk){difN(n,P);for(const q of P)for(const h of[...(q.sh||[])]){const c=h==='x'?{g:q.id,x:Object.entries(q.dm)}:{g:q.id,L:q.s.filter(s=>s.a===ME&&(s.j||0)===h).map(P0)};s.guarda('p'+q.id+'.'+ME+'.'+h,c).then(ok=>{if(ok)q.sh.delete(h)})}s.guarda('m.'+ME,meta(n))}setTimeout(()=>s.fecha(),1500)}if(HI())HI().fechou();gente();indice(n,1)}
let nE=0;const estado=d=>{nE=Math.max(0,nE+d);const e=document.querySelector('.nt-rd0');if(e){const on=RD.abertos();e.dataset.e=!on?'off':nE?'indo':'ok';e.title=!on?'Sem internet: fica guardado neste aparelho e sobe depois':nE?'Guardando…':'Guardado online'}};RD.ouve(()=>estado(0));
const rotulo=p=>meu(p)||!p.nm?p.ap||'outro aparelho':p.nm;
function gente(){if(window.__nctl)__nctl.gente();const e=document.querySelector('.nt-ge');if(!e)return;const L=SN?SN.pares().filter(p=>p.nm!=null):[];e.innerHTML=L.slice(0,5).map(p=>`<span style="--c:${corDe(p)}" title="${I.E(rotulo(p))}${p.dc?'':' (pela internet)'}">${I.E(rotulo(p).slice(0,16))}</span>`).join('')+(L.length>5?`<span>+${L.length-5}</span>`:'')}

/* ---------- caderno: a lista de notas em todos os aparelhos ---------- */
const semente=()=>CONV?'':ls.get('itinerario_gh_gist');let cad=null;
/* a letra da pessoa, que a calculadora usa para escrever, anda pelo mesmo caderno */
const letraV=c=>{if(window.__nc)__nc.veio(c);else(window.__letraV=window.__letraV||[]).push(c)};
async function caderno(){if(cad||!semente())return cad;return cad=(async()=>{const K=await RD.chave(await RD.deSemente(semente()));SC=await RD.sala(K,{nome:()=>AP,ap:AP,chega:(m,p)=>{if(m.a==='ix'){if(m.i.me)DN.add(m.i.me);item(m.i,m.ap)}else if(m.a==='lg')poeLog(m.r);else if(m.a==='hs'&&HI())HI().pedido();else if(m.a==='hr'&&HI())HI().feito(p)},pares:()=>I.lista()});const L=await SC.busca();const M=new Set();for(const x of L)if(x.d[0]==='i'||x.d[0]==='l')DN.add(x.d.split('.')[1]);for(const x of L)if(x.d[0]==='g')letraV(x.c);if(window.__nc&&!L.some(x=>x.d.startsWith('g.'+ME)))__nc.manda();for(const x of L)if(x.d[0]==='i'){M.add(x.c.id+(x.d.endsWith('.'+ME)?'*':''));await item(x.c,x.c.ap,1)}else if(x.d[0]==='l')await poeLog(x.c,1);
  SC.acompanha(x=>{DN.add(x.d.split('.')[1]);if(x.d[0]==='i')item(x.c,x.c.ap);else if(x.d[0]==='l')poeLog(x.c);else if(x.d[0]==='g')letraV(x.c)});
  /* notas deste aparelho que ainda não estão na lista */
  for(const n of await I.todos('n'))if(!M.has(n.id+'*')&&!(M.has(n.id)&&n.vd))await indiceJa(n);I.lista();baixaTudo()})().catch(e=>{console.warn('caderno',e);cad=null})}
let tI=0;function indice(n,ja){indice.u=Date.now();clearTimeout(tI);tI=setTimeout(()=>indiceJa(n),ja?50:1200)}
async function indiceJa(n){if(CONV)return;prepN(n);if(!n.k){n.k=RD.nova();n.novo=1}if(HI()&&n.hb)HI().meta(n);const i={id:n.id,me:ME,k:n.k,kt:n.kt||0,mt:meta(n),mini:(n.mini||'').length<16000?n.mini:'',ap:AP,t:Date.now()};if(I.N===n)i.nt=I.P.reduce((a,q)=>a+q.s.length,0);if(I.N!==n)await I.poe('n',limpa(n));if(SC){SC.vivo({a:'ix',i,ap:AP});SC.guarda('i'+n.id+'.'+ME,i)}}
const limpa=n=>{const o=Object.assign({},n);delete o.mz;return o};
const BX=new Map();
const NTQ=new Map();async function item(i,ap,quieto){if(i.nt!=null)NTQ.set(i.id,[i.nt,0]);let n=I.N&&I.N.id===i.id?I.N:await I.pega('n',i.id),novo=false;if(!n){if(((i.mt.f.dl||[])[0]))return;novo=true;n={id:i.id,k:i.k,t:'Nota',c:i.mt.c,m:0,mt:'',mod:'pautado',cor:'#ffffff',pgs:[],pg:0,x:0,mini:i.mini||'',vd:1,me:{}}}
 const ax=n.x,ad=n.dl,at=n.t,m0=n.m||0,r=fundeN(n,i.mt);if(i.mini&&i.mt.m>=m0)n.mini=i.mini;if(!n.k||(i.kt||0)>(n.kt||0)){const era=n.k;n.k=i.k;n.kt=i.kt||0;if(era){n.novo=1;if(I.N===n&&SN){const s=SN;SN=null;s.fecha();abriu()}}}if(I.N===n){if(r===2)arrumaP();if(r)I.mudaN();if((!ax&&n.x)||(!ad&&n.dl))apagada(n,ap);return}
 if(n.dl&&!ad){await I.some(n,1);if(!quieto)I.lista();return}
 const mais=n.vd&&i.nt>(n.nt0||0);if(novo||r||mais){if(mais||i.mt.m>(n.bx||0))BX.set(n.id,1);await I.poe('n',limpa(n));if(!quieto){I.lista();baixaTudo()}}}
/* traz o conteúdo das notas que mudaram em outro aparelho, uma por vez */
let bxd=false;async function baixaTudo(){if(bxd)return;bxd=true;try{for(const id of[...BX.keys()]){BX.delete(id);const n=await I.pega('n',id);if(!n||I.N&&I.N.id===id||!n.k)continue;await baixa(n)}}finally{bxd=false}if(BX.size)setTimeout(baixaTudo,400);else I.lista()}
async function baixa(n){const m=n.m,K=await RD.chave(n.k),L=await RD.le(K);let nt=0;for(const x of L)if(x.d[0]==='m')fundeN(n,x.c);const G=new Map();for(const x of L)if(x.d[0]==='p')x.c.de=x.d.split('.')[1],(G.get(x.c.g)||G.set(x.c.g,[]).get(x.c.g)).push(x.c);for(const x of L)if(x.d[0]==='b')await parteFoto(x.c);
 for(const id of n.pgs){let q=await I.pega('p',id);q=q||{id,n:n.id,s:[]};q.s=(q.s||[]).map(I.abrePac);for(const s of q.s)if(!s.b)I.fecho(s);prep(q);for(const c of G.get(id)||[])funde(q,c.L,c.x,c.de,n);const r=n.pm[id]||{};q.mod=r.mod||undefined;q.cor=r.cor||undefined;q.pdf=r.pdf;q.bk=r.bk;nt+=q.s.length;await I.gravaPg(q,n)}
 /* veio menos do que o outro aparelho tem: ele ainda estava guardando. Tenta de novo daqui a pouco */
 const qt=NTQ.get(n.id);if(qt&&nt<qt[0]&&qt[1]<6){qt[1]++;setTimeout(()=>{BX.set(n.id,1);baixaTudo()},3000*qt[1])}
 const n2=I.N&&I.N.id===n.id?null:await I.pega('n',n.id);if(n2){n2.bx=m;n2.nt0=nt;fundeN(n2,meta(prepN(n)));await I.poe('n',limpa(n2))}}
/* a nota que está aberta aqui foi apagada em outro lugar */
function apagada(n,ap){const h=new Date(n.x||n.dl||Date.now()).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),j=I.janela(`<div class="nt-jc" style="max-width:440px" role="alertdialog"><h2>Esta nota foi apagada ${I.E(NO(ap))}</h2><p class="sub" style="margin:0 0 16px">“${I.E(n.t)}”, às ${h}.</p><div class="nt-jr"><button type="button" class="b" data-x>Fechar a nota</button><button type="button" class="b p" data-v>Recuperar</button></div></div>`);j.onclick=e=>{const b=e.target.closest('button');if(!b)return;j.remove();if('v'in b.dataset){n.x=0;n.dl=0;I.marca();setTimeout(()=>indiceJa(n),0);reg('voltou',n)}else I.sair()}}
function avisaFim(n){if(!CONV||!n.x&&!n.dl)return;I.janela(`<div class="nt-jc" style="max-width:420px" role="alertdialog"><h2>Esta nota foi apagada</h2><p class="sub" style="margin:0">Quem criou a nota apagou “${I.E(n.t)}”.</p></div>`)}

/* ---------- registro de tudo o que acontece ---------- */
const dia=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};let tL=0,LH=null;
async function reg(tp,n,x){if(CONV)return;const t=Date.now(),id=dia(t)+'.'+ME;if(!LH||LH.id!==id)LH=await I.pega('l',id)||{id,d:dia(t),ap:AP,L:[]};LH.L.push([t,tp,n?n.id:'',n?n.t:'',...(x?[x]:[])]);await I.poe('l',LH);if(SC)SC.vivo({a:'lg',r:{id,d:LH.d,ap:AP,L:LH.L.slice(-1),p:1}});clearTimeout(tL);const r=LH;tL=setTimeout(()=>{if(SC)for(let i=0;i*350<r.L.length;i++)if((i+1)*350>=r.L.length-3||!r.e||!r.e[i]){SC.guarda('l'+r.id+'.'+i,{id:r.id,d:r.d,ap:r.ap,i,L:r.L.slice(i*350,(i+1)*350)});(r.e=r.e||{})[i]=1}},3500)}
async function poeLog(r){if(r.id.endsWith('.'+ME)&&LH)return;const a=await I.pega('l',r.id)||{id:r.id,d:r.d,ap:r.ap,L:[]},V=new Set(a.L.map(x=>x[0]+x[1]));let n=0;for(const x of r.L)if(!V.has(x[0]+x[1])){a.L.push(x);n++}if(n){a.L.sort((p,q)=>p[0]-q[0]);await I.poe('l',a)}}
/* uma sessão de escrita vira uma linha só */
function sessao(n){if(SS.n||SS.a)reg('escreveu',n,{n:SS.n,a:SS.a,m:Math.max(1,Math.round((SS.t-SS.i)/60000))});SS.n=SS.a=SS.i=0}
setInterval(()=>{if(I.N&&SS.i&&Date.now()-SS.t>300000)sessao(I.N)},60000);
/* a tela apagou ou o site vai fechar: manda já o que falta */
function descarrega(){for(const[q,t]of[...TP]){clearTimeout(t.h);TP.delete(q);pubPg(I.N,q)}if(I.N&&SS.t>Date.now()-60000)indiceJa(I.N)}
/* links antigos deixam de valer: a nota ganha chaves novas, e só os aparelhos da pessoa recebem */
async function troca(){const n=I.N;if(!n)return;n.k=RD.nova();n.kt=Date.now();n.novo=1;I.marca();/* o que os convidados escreveram passa a ser guardado por este aparelho, na sala nova */for(const q of I.P){prep(q);for(const e of q.s){if(e.a!==ME){e.a=ME;e.j=parte(q,e)}q.sh.add(e.j||0)}q.dm=Object.assign({},q.del);q.sh.add('x');I.suja(q,1)}const s=SN;SN=null;if(s){s.vivo({a:'fim'});await s.guarda('fim',{t:n.kt});setTimeout(()=>s.fecha(),900);/* o conteúdo que estava na sala antiga é trocado por nada */const K=s.K;setTimeout(async()=>{try{const L=await RD.le(K);await aosPoucos(L.filter(x=>x.d!=='fim'&&Object.keys(x.c).length),3,x=>RD.poe(K,x.d,{}))}catch(e){console.warn('troca',e)}},6000)}await abriu();await indiceJa(n);reg('troca',n)}
const link=(n,ed)=>{const b=(window.__SITE||'https://rebliug.github.io/itinerario-cacd/')+'note.html#';return RD.chave(n.k).then(K=>ed&&n.k.sk?b+'e.'+n.k.sk+'.'+n.k.ak:b+'v.'+RD.pkCurta(K)+'.'+n.k.ak)};
return{meus:()=>SN&&!CONV?SN.pares().filter(meu):[],pedeFoto,mandaFoto,ME,AP,mudou,descarrega,troca,abriu,fechou,risco,fimRisco,apagando,movendo,moveu,ponta,mexeu,caderno,indiceJa,reg,link,rotulo,prep,prepN,solta,estado,gente,get SN(){return SN},get SC(){return SC},semente,meta,difN,funde,P0,D0,NO,quem}
})();
