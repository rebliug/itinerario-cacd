/* Busca que perdoa erro de digitação, usada em todas as pesquisas do site.
   1) procura as palavras como foram escritas (sem ligar para acento, maiúscula e ordem);
   2) se não achar, troca cada palavra pela mais parecida que existe naquela lista. Trocas comuns custam menos: s/ç/z/x/ss, i/e, o/u, g/j, m/n, h mudo, letra dobrada, letra vizinha no teclado.
   __fz.acha(lista, textoDoItem, digitado) devolve null (nada digitado) ou {m: Map(item → custo), ap: foi aproximado?, ws: palavras para destacar} */
(function(){
const nk=s=>String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),limpo=s=>nk(s).replace(/[^a-z0-9]+/g,' ').trim();
const VZ=new Set('a o e as os de da do das dos em no na nos nas um uma para por com que ao aos'.split(' ')),palavras=q=>{const w=limpo(q).split(' ').filter(Boolean),u=w.filter(x=>!VZ.has(x));return u.length?u:w};
/* ---------- custo de trocar uma letra pela outra ---------- */
const A=26,SUB=new Float32Array(A*A).fill(1),ix=c=>c.charCodeAt(0)-97;
const par=(a,b,v)=>{const i=ix(a),j=ix(b);SUB[i*A+j]=Math.min(SUB[i*A+j],v);SUB[j*A+i]=Math.min(SUB[j*A+i],v)};
for(const l of['qwertyuiop','asdfghjkl','zxcvbnm'])for(let i=1;i<l.length;i++)par(l[i-1],l[i],.8);for(const[a,b]of['qaz','wsx','edc','rfv','tgb','yhn','ujm','ik','ol'].flatMap(l=>[[l[0],l[1]],[l[1],l[2]]]))if(a&&b)par(a,b,.8);
for(const g of['sczx','eiy','ou','gj','mn','kqc','vwb','lu'])for(const a of g)for(const b of g)if(a!==b)par(a,b,.5);for(let i=0;i<A;i++)SUB[i*A+i]=0;
/* letras parecidas contam como a mesma nesta conferência rápida, que descarta quase tudo antes da conta demorada */
const CL='a:0 b:1 c:2 s:2 z:2 x:2 k:2 q:2 d:3 e:4 i:4 y:4 f:5 g:6 j:6 h:7 l:8 u:8 o:8 m:9 n:9 p:10 r:11 t:12 v:1 w:1'.split(' ').reduce((o,t)=>(o[ix(t)]=1<<+t.slice(2),o),new Int32Array(A)),mapa=w=>{let m=0;for(let i=0;i<w.length;i++){const c=w.charCodeAt(i)-97;if(c>=0&&c<26&&c!==7)m|=CL[c]}return m},bits=n=>{let c=0;while(n){n&=n-1;c++}return c};
const lim=n=>n<3?0:n===3?.5:n<6?1:n<8?1.5:n<11?2:2.6,num=w=>/\d/.test(w);
/* distância entre a palavra digitada e a palavra da lista; se a digitada for só o começo, também vale */
const LN=[new Float32Array(40),new Float32Array(40),new Float32Array(40)];
function custo(w,t,mx){const n=w.length,m=Math.min(t.length,n+4);if(n>36||t.length>38)return 9;let[p2,p,c]=LN;p[0]=0;const ins=j=>t.charCodeAt(j)===104||j&&t[j]===t[j-1]?.4:1,del=i=>w.charCodeAt(i)===104||i&&w[i]===w[i-1]?.4:1;for(let j=1;j<=m;j++)p[j]=p[j-1]+ins(j-1);
 for(let i=1;i<=n;i++){const a=w.charCodeAt(i-1)-97;c[0]=p[0]+del(i-1);let me=c[0];for(let j=1;j<=m;j++){const b=t.charCodeAt(j-1)-97;let v=p[j-1]+(a===b?0:a>=0&&a<26&&b>=0&&b<26?SUB[a*A+b]:1);if(p[j]+del(i-1)<v)v=p[j]+del(i-1);if(c[j-1]+ins(j-1)<v)v=c[j-1]+ins(j-1);if(i>1&&j>1&&w[i-1]===t[j-2]&&w[i-2]===t[j-1]&&p2[j-2]+.6<v)v=p2[j-2]+.6;c[j]=v;if(v<me)me=v}if(me>mx)return 9;const z=p2;p2=p;p=c;c=z}
 let r=t.length<=m?p[t.length]:9;if(n>=5)for(let j=n-2;j<=m;j++)if(j>0&&p[j]+.35<r)r=p[j]+.35;return r}
/* singular, plural e terminações próximas */
const raiz=w=>w.length<5?w:w.replace(/(oes|aes|aos)$/,'ao').replace(/ns$/,'m').replace(/([aeo])is$/,'$1l').replace(/(r|z|s)es$/,'$1').replace(/s$/,'');
/* ---------- vocabulário de cada lista, montado uma vez ---------- */
const TX=new WeakMap(),VC=new WeakMap(),UL=new WeakMap();
const textos=(L,f,v)=>{let o=TX.get(L);if(!o||o.f!==f||o.n!==L.length||o.v!==v){o={f,v,n:L.length,t:L.map(x=>' '+limpo(f(x))+' ')};TX.set(L,o);VC.delete(L)}return o.t};
const vocab=(L,T)=>{let v=VC.get(L);if(!v){const s=new Set();for(const t of T)for(const w of t.split(' '))if(w.length>2)s.add(w);v=[...s].map(w=>[w,mapa(w),raiz(w)]);VC.set(L,v)}return v};
/* palavras da lista parecidas com a digitada: [palavra, custo] */
function parecidas(w,V){const mx=lim(w.length);if(!mx||num(w))return[];const mw=mapa(w),r=raiz(w),o=[];for(const[t,mt,rt]of V){if(t.length<w.length-3)continue;if(rt===r&&t!==w){o.push([t,.1]);continue}if(bits(mw&~mt)>mx||num(t))continue;const c=custo(w,t,mx);if(c<=mx)o.push([t,c])}return o.sort((a,b)=>a[1]-b[1]||a[0].length-b[0].length).slice(0,40)}
/* "riobranco" → rio + branco */
function separa(w,V){if(w.length<7||num(w))return null;const S=V.s||(V.s=new Set(V.map(v=>v[0])));for(let i=3;i<=w.length-3;i++)if(S.has(w.slice(0,i))&&S.has(w.slice(i)))return[w.slice(0,i),w.slice(i)];return null}
function acha(L,f,q,o){o=o||{};let w=palavras(q);if(!w.length||w.join('').length<(o.min||1))return null;const k=w.join(' ')+'|'+(o.exato?1:0),u=UL.get(L);if(u&&u.f===f&&u.k===k&&u.n===L.length&&u.v===o.v)return u.r;const T=textos(L,f,o.v),m=new Map();let r;
 L.forEach((x,i)=>{const t=T[i];if(w.every(p=>t.includes(p)))m.set(x,0)});
 if(m.size||o.exato)r={m,ap:false,ws:w,top:w};
 else{const V=vocab(L,T);w=w.flatMap(p=>T.some(t=>t.includes(p))||(parecidas(p,V)[0]||[0,9])[1]<=1?[p]:separa(p,V)||[p]);const C=w.map(p=>parecidas(p,V)),US=new Map();
  for(const falta of w.length>3?[0,1,2]:w.length===3?[0,1]:[0]){L.forEach((x,i)=>{const t=T[i];let c=0,z=0;const us=[];for(let j=0;j<w.length;j++){if(t.includes(w[j])){us.push(w[j]);continue}const g=C[j].find(g=>t.includes(' '+g[0]+' '));if(g){c+=g[1];us.push(g[0])}else if(++z>falta)return}m.set(x,c+z*1.5);US.set(x,us)});if(m.size)break}
  /* duas palavras e nenhum item com as duas ("convenção de viena" numa lista que só diz "Viena 1969"): fica a mais rara, se ela apontar para poucos */
  if(!m.size&&w.length===2){let b=null;for(let j=0;j<2;j++){const o=new Map();L.forEach((x,i)=>{const t=T[i],g=t.includes(w[j])?[w[j],0]:C[j].find(g=>g[1]<=.6&&t.includes(' '+g[0]+' '));if(g)o.set(x,g)});if(o.size&&w[j].length>3&&(!b||o.size<b.size))b=o}if(b&&b.size<=Math.max(12,L.length*.05))for(const[x,g]of b){m.set(x,1.5+g[1]);US.set(x,[g[0]])}}
  /* fica só com o que chegou perto do melhor */
  let top=[];if(m.size){let b=1e9;for(const[x,c]of m)if(c<b){b=c;top=US.get(x)}const fg=w.length>1?.6:.35;for(const[x,c]of m)if(c>b+fg)m.delete(x)}
  r={m,ap:true,ws:[...new Set([...m.keys()].flatMap(x=>US.get(x)))],top}}
 UL.set(L,{f,k,n:L.length,v:o.v,r});return r}
/* a palavra que a lista tem, no lugar da digitada: “abolissao” → “abolição” */
const dica=(L,f,q,o)=>{const r=acha(L,f,q,o);if(!r||!r.ap||!r.m.size)return'';let x=null,b=1e9;for(const[k,c]of r.m)if(c<b){b=c;x=k}return original(r.top,f(x)).join(' ')};
/* filtra e, se foi aproximado, põe o mais parecido primeiro */
const filtra=(L,f,q,v)=>{const r=acha(L,f,q,v);if(!r)return L;const o=L.filter(x=>r.m.has(x));return r.ap?o.map((x,i)=>[x,i]).sort((a,b)=>r.m.get(a[0])-r.m.get(b[0])||a[1]-b[1]).map(x=>x[0]):o};
/* o texto como ele aparece na lista, com acento, para "Resultados para …" */
const original=(ws,txt)=>{const t=String(txt||''),n=nk(t);if(n.length!==t.length)return ws;return ws.map(w=>{const i=(' '+n.replace(/[^a-z0-9]/g,' ')+' ').indexOf(' '+w);return i<0?w:t.slice(i,i+w.length).toLowerCase()})};
window.__fz={nk,limpo,palavras,custo,acha,filtra,original,dica};
})();
