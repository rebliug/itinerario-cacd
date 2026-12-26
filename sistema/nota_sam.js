/* nota_sam.js: abre nas Anotações as notas do Samsung Notes, com cada traço editável.
   Aceita o arquivo .sdocx e o "PDF editável": esse PDF leva o .sdocx inteiro dentro dele (PieceInfo / SPenSDK_PAGE_LIST), em pedaços Bin0, Bin1...
   O .sdocx é um ZIP: pageIdInfo.dat diz a ordem das páginas, e cada .page guarda os objetos (1 = traço, 2 = caixa de texto, 3 = imagem, 7 = forma).
   Um traço tem o primeiro ponto em número grande e os outros como diferença (1/32 da medida da página), a pressão do mesmo jeito (1/4096), e depois cor, espessura e caneta.
   A página da Samsung mede 1600 de largura; a das Anotações mede 1000. */
window.__ns=(function(){
const I=()=>window.__ntI,W=1000,H=1414,de8=new TextDecoder(),de16=new TextDecoder('utf-16le');
const infla=async(u,t)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream(t))).arrayBuffer());
const bys=t=>Uint8Array.from(t,c=>c.charCodeAt(0));
function acha(u,t,i,fim){const b=bys(t),n=b.length;fim=Math.min(fim||u.length,u.length)-n;for(let k=u.indexOf(b[0],i||0);k>=0&&k<=fim;k=u.indexOf(b[0],k+1)){let j=1;while(j<n&&u[k+j]===b[j])j++;if(j===n)return k}return-1}
/* ---------- PDF: tira o .sdocx de dentro ---------- */
function objeto(u,n){for(let i=acha(u,n+' 0 obj',0);i>=0;i=acha(u,n+' 0 obj',i+1))if(!i||u[i-1]<48||u[i-1]>57)return i;return-1}
async function fluxoDe(u,n){const i=objeto(u,n);if(i<0)throw new Error('objeto '+n);const s=acha(u,'stream',i,i+4000),d=de8.decode(u.subarray(i,s));let l=/\/Length\s+(\d+)\s+0\s+R/.exec(d),t;if(l){const j=objeto(u,+l[1]);t=+/obj\s*(\d+)/.exec(de8.decode(u.subarray(j,j+60)))[1]}else t=+/\/Length\s+(\d+)/.exec(d)[1];
 let a=s+6;if(u[a]===13)a++;if(u[a]===10)a++;const b=u.subarray(a,a+t);return/FlateDecode/.test(d)?infla(b,'deflate'):b}
async function doPDF(u){const i=acha(u,'SPenSDK_PAGE_LIST');if(i<0)return null;const t=de8.decode(u.subarray(i,i+3000)),R=[...t.matchAll(/\/Bin(\d+)\s+(\d+)\s+0\s+R/g)].sort((a,b)=>a[1]-b[1]);if(!R.length)return null;const L=[];for(const r of R)L.push(await fluxoDe(u,+r[2]));let n=0;for(const b of L)n+=b.length;const o=new Uint8Array(n);n=0;for(const b of L){o.set(b,n);n+=b.length}return o}
/* ---------- ZIP ---------- */
function zip(u){const v=new DataView(u.buffer,u.byteOffset,u.length);let e=u.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('zip');const M=new Map();let p=v.getUint32(e+16,true);for(let k=v.getUint16(e+10,true);k--;){const a=v.getUint16(p+28,true),b=v.getUint16(p+30,true),c=v.getUint16(p+32,true);M.set(de8.decode(u.subarray(p+46,p+46+a)),{m:v.getUint16(p+10,true),t:v.getUint32(p+20,true),o:v.getUint32(p+42,true)});p+=46+a+b+c}
 return{nomes:[...M.keys()],tem:n=>M.has(n),pega:async n=>{const x=M.get(n);if(!x)return null;const a=x.o+30+v.getUint16(x.o+26,true)+v.getUint16(x.o+28,true),b=u.subarray(a,a+x.t);return x.m?infla(b,'deflate-raw'):b}}}
/* texto com o tamanho na frente, em letras de 2 bytes */
const txt=(u,v,o)=>{const n=v.getUint16(o,true);return[de16.decode(u.slice(o+2,o+2+n*2)),o+2+n*2]};
/* ---------- menos pontos, mesmo desenho ----------
   A Samsung guarda centenas de pontos por letra. Fica só o que muda o traço em mais de 0,2 da folha (0,03 mm no tablet) (na posição ou na grossura) */
function poda(p,w){const n=p.length/3;if(n<3)return p;const m=new Uint8Array(n),kz=w*.21,E2=.2*.2,P=[0,n-1];m[0]=m[n-1]=1;while(P.length){const b=P.pop(),a=P.pop();let k=-1,d=E2;const x=p[a*3],y=p[a*3+1],z=p[a*3+2]*kz,u=p[b*3]-x,v=p[b*3+1]-y,s=p[b*3+2]*kz-z,l=u*u+v*v+s*s||1e-9;
  for(let i=a+1;i<b;i++){const q=p[i*3]-x,r=p[i*3+1]-y,h=p[i*3+2]*kz-z,t=Math.max(0,Math.min(1,(q*u+r*v+h*s)/l)),e=(q-t*u)**2+(r-t*v)**2+(h-t*s)**2;if(e>d){d=e;k=i}}if(k>0){m[k]=1;P.push(a,k,k,b)}}
 const o=[];for(let i=0;i<n;i++)if(m[i])o.push(p[i*3],p[i*3+1],p[i*3+2]);return o}
const hex=(u,o)=>'#'+[u[o+2],u[o+1],u[o]].map(x=>x.toString(16).padStart(2,'0')).join('');
/* ---------- uma página ---------- */
function pagina(u,ID,falta){const v=new DataView(u.buffer,u.byteOffset,u.length),U=o=>v.getUint32(o,true),S=o=>v.getUint16(o,true),F=o=>v.getFloat32(o,true),D=o=>v.getFloat64(o,true),lg=U(0x16)||1600,K=W/lg,EL=[];let o=U(0);const nc=S(o);o+=4;const sg=w=>w&0x8000?-(w&0x7fff):w;
 for(let c=0;c<nc;c++){const no=U(o+98);let q=o+102;for(let i=0;i<no;i++){const ty=u[q],sz=U(q+3),fim=q+7+sz-32,R={};let e=q+7;while(e<fim){const l=U(e);if(l<6)break;R[S(e+4)]=e;e+=l}q+=7+sz;
   try{if(ty===1&&R[1]!=null)EL.push(...traco(R[1]));else if((ty===7||ty===2)&&R[7]!=null)EL.push(...forma(R,ty));else falta.n++}catch(z){falta.n++}}
  o=q+32}
 function traco(e){const vo=U(e+6),m=S(e+14)|S(e+16)<<16,n=S(e+18);if(!n)return[];const p=new Array(n*3);let x=D(e+20),y=D(e+28),k=e+36;p[0]=x*K;p[1]=y*K;for(let i=1;i<n;i++,k+=4){x+=sg(S(k))/32;y+=sg(S(k+2))/32;p[i*3]=x*K;p[i*3+1]=y*K}let z=F(k);k+=4;p[2]=z;for(let i=1;i<n;i++,k+=2){z+=sg(S(k))/4096;p[i*3+2]=z}
  for(let i=2;i<p.length;i+=3)p[i]=Math.max(.02,Math.min(1,p[i]));
  let a=e+vo,cor='#000000',tam=4.45,can='';for(let b=1;b<14;b++)if(m>>b&1){if(b===2)cor=hex(u,a);else if(b===3)tam=F(a);else if(b===7)can=ID[U(a)]||'';a+=4}
  const mar=/marker|highlight/i.test(can),k2=mar?'m':/pencil/i.test(can)?'l':/brush/i.test(can)?'p':/oblique|calli/i.test(can)?'g':/ink|ball/i.test(can)?'c':'t',w=tam*K;return[{k:k2,c:cor,w:Math.round(w*100)/100,p:mar?poda(p.map((q,i)=>i%3===2?.5:q),1):poda(p,w),r:1}]}
 /* forma: caminho com pontos retos e curvas; caixa de texto: o texto, quando tem */
 function forma(R,ty){const e=R[7],L=[],n=U(e+61);let k=e+65,cor='#000000',w=0,at=null;if(R[6]!=null){const a=R[6]+U(R[6]+6);cor=hex(u,a+7);w=F(a+23)*K}const pt=()=>{const a=[D(k)*K,D(k+8)*K];k+=16;return a};
  if(n<4000)for(let i=0;i<n;i++){const t=U(k);k+=4;if(t===1){at=[pt()];L.push(at)}else if(t===2)at.push(pt());else if(t===3){const a=at[at.length-1],b=pt(),c=pt();for(let j=1;j<=10;j++){const s=j/10,r=1-s;at.push([r*r*a[0]+2*r*s*b[0]+s*s*c[0],r*r*a[1]+2*r*s*b[1]+s*s*c[1]])}}else if(t===4){const a=at[at.length-1],b=pt(),c=pt(),d=pt();for(let j=1;j<=14;j++){const s=j/14,r=1-s;at.push([0,1].map(q=>r*r*r*a[q]+3*r*r*s*b[q]+3*r*s*s*c[q]+s*s*s*d[q]))}}else if(t===6){if(at)at.push(at[0].slice())}else break}
  const o=[];if(w>.05)for(const l of L)if(l.length>1)o.push({k:'c',c:cor,w:Math.round(w*100)/100,p:I().polil(l,.5),r:1});
  const fim=e+U(e),bl=de16.decode(u.slice(k+(k-e&1?1:0),fim-(fim-k&1))),b2=de16.decode(u.slice(k+1,fim-1)),mx=[bl,b2].flatMap(s=>s.match(/[\p{L}\p{N}\p{P}\p{Zs}\n]{3,}/gu)||[]).filter(s=>/[a-zà-ü]{2}/i.test(s)&&!/^[\u4e00-\uffff]/.test(s)).sort((a,b)=>b.length-a.length)[0];
  if(mx){const x=D(e+21)*K,y=D(e+29)*K,g=D(e+37)*K-x;o.push({k:'x',x,y,w:Math.max(120,g),z:26,t:mx.trim(),c:'#252525'})}
  return o}
 return EL}
/* nomes das canetas usadas na nota */
function canetas(u){const T={},s=[];for(let i=0;i<u.length-40;i++)if(u[i]===99&&u[i+2]===111&&u[i+4]===109&&u[i+6]===46){const n=u[i-2]|u[i-1]<<8;if(n>20&&n<120){const t=de16.decode(u.slice(i,i+n*2));if(/pen\.preload/.test(t))s.push([u[i-6]|u[i-5]<<8|u[i-4]<<16,t.split('.').pop()])}}for(const[i,t]of s)if(!(i in T))T[i]=t;return T}
/* linhas do papel, medidas na imagem da página que vem no PDF */
async function papel(pdf){try{const L=await __nm.pdfDoc(pdf),pg=await L.getPage(1),v0=pg.getViewport({scale:1}),v=pg.getViewport({scale:W/v0.width}),c=document.createElement('canvas');c.width=W;c.height=Math.round(v.height);const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,W,c.height);await pg.render({canvasContext:x,viewport:v}).promise;const d=x.getImageData(0,0,W,c.height).data,h=c.height,Y=i=>.3*d[i]+.59*d[i+1]+.11*d[i+2],bg=new Uint32Array(256);for(let i=0;i<d.length;i+=164)bg[Y(i)|0]++;let b=0;for(let i=1;i<256;i++)if(bg[i]>bg[b])b=i;
  const li=(n,m,f)=>{const o=[];for(let a=0;a<n;a++){let c=0,s=0;for(let k=2;k<m;k+=3){const q=b-Y(f(a,k));c++;if(q>5&&q<90)s++}if(s/c>.72)o.push(a)}const g=[];for(const a of o)if(g.length&&a-g[g.length-1][1]<=2)g[g.length-1][1]=a;else g.push([a,a]);return g.map(q=>(q[0]+q[1]+1)/2)};
  const ps=L=>{if(L.length<5)return 0;const D=L.slice(1).map((a,i)=>a-L[i]).sort((a,b)=>a-b),m=D[D.length>>1];return D.filter(q=>Math.abs(q-m)<2).length>D.length*.6?m:0},hs=li(h,W,(a,k)=>(a*W+k)*4),vs=li(W,h,(a,k)=>(k*W+a)*4),eh=ps(hs),ev=ps(vs),fz=(L,e)=>{let e2=(L[L.length-1]-L[0])/Math.round((L[L.length-1]-L[0])/e);return[L[0],e2]},r=q=>Math.round(q*100)/100;
  if(eh&&ev){const[y,e]=fz(hs,eh),[x0]=fz(vs,ev);return`q_${r(x0)}_${r(y)}_${r(e)}`}if(eh){const[y,e]=fz(hs,eh);return Math.abs(e-45)<.4?'medio':`p_${r(y)}_${r(e)}`}return'branco'}catch(e){console.warn('papel da nota',e);return'medio'}}
const nome=f=>{const t=f.replace(/\.(pdf|sdocx)$/i,'').replace(/\s*\(\d+\)$/,''),m=/^(.*?)_?(\d\d)(\d\d)(\d\d)_(\d\d)(\d\d)\d*$/.exec(t);const b=(m?m[1]:t).replace(/_+/g,' ').trim();if(m&&/^(notes?|notas?|sem t[ií]tulo|untitled)?$/i.test(b))return`Nota de ${m[4]}/${m[3]}/20${m[2]} ${m[5]}:${m[6]}`;return b||'Nota da Samsung'};
/* é uma nota da Samsung com os traços? devolve o .sdocx ou null */
async function dentro(u){if(u[0]===80&&u[1]===75){try{const z=zip(u);return z.tem('pageIdInfo.dat')?u:null}catch(e){return null}}return u[0]===37?doPDF(u):null}
async function le(u,mod,diz){const z=zip(u),pi=await z.pega('pageIdInfo.dat'),v=new DataView(pi.buffer,pi.byteOffset,pi.length),L=[];let o=34;for(let k=v.getUint16(32,true);k--;){let t;[t,o]=txt(pi,v,o);o+=32;L.push(t)}const nn=await z.pega('note.note'),ID=nn?canetas(nn):{},falta={n:0},P=[];
 for(let i=0;i<L.length;i++){diz&&diz(i+1,L.length);const b=await z.pega(L[i]+'.page');if(b)P.push(pagina(b,ID,falta));await new Promise(r=>setTimeout(r))}
 while(P.length>1&&!P[P.length-1].length)P.pop();return{P,falta:falta.n,mod}}
/* põe a nota no caderno e abre */
async function importa(arq,u0){const u=u0||new Uint8Array(await arq.arrayBuffer()),s=await dentro(u);if(!s)return false;const N=I(),pdf=u[0]===37;N.aviso('Nota do Samsung Notes: abrindo os traços…');const mod=pdf&&window.__nm&&__nm.pdfDoc?await papel(u.slice()):'medio',r=await le(s,mod,(i,n)=>{if(n>1)N.aviso(`Abrindo os traços: página ${i} de ${n}`)});
 const id=N.nid(),d=Date.now(),n={id,t:nome(arq.name||''),c:d,m:d,mt:'',mod:r.mod,cor:'#ffffff',pgs:[],pg:0,x:0,mini:''};let nt=0;for(const L of r.P){const q={id:N.nid(),n:id,s:L.map(e=>N.fecho(e))};nt+=L.length;n.pgs.push(q.id);await N.gravaPg(q,n)}
 await N.mudaNota(n,'nova');await __nt.abre(id,1);N.aviso(`Nota editável: ${n.pgs.length} ${n.pgs.length===1?'página':'páginas'}, ${nt.toLocaleString('pt-BR')} traços`+(r.falta?`. ${r.falta} ${r.falta===1?'item não veio':'itens não vieram'}`:''));return id}
/* com uma nota aberta: as páginas entram nela, depois da página atual */
async function junta(arq){const u=new Uint8Array(await arq.arrayBuffer()),s=await dentro(u);if(!s)return false;const N=I();N.aviso('Nota do Samsung Notes: abrindo os traços…');const mod=u[0]===37?await papel(u.slice()):'medio',r=await le(s,mod),i0=N.N.pg;r.P.forEach((L,k)=>{const q=N.novaPg(i0+1+k,1);q.mod=mod;q.s=L.map(e=>N.fecho(e));N.marca(q);N.pinta(q)});N.arruma();N.irPg(i0+1);return true}
return{dentro,le,importa,junta,papel,nome,poda}})();
