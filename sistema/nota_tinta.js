/* nota_tinta.js: a conta da tinta das Anotações, sem tela e sem estado global (dá para testar fora do navegador).
   O caminho de um traço:
     filtra   cada ponto que a caneta manda: devagar, tira o tremor; depressa, não segura nada
     preve    para onde a ponta vai nos próximos ms, para descontar o atraso da tela
     sentida  quanta força ele está fazendo, comparada com a mão dele: mais força, linha mais grossa
     curva    liga os pontos com curvas, nunca com retas emendadas
     acaba    ao levantar a caneta, passa o traço a limpo: solta as curvas e guarda os cantos das letras
   Os números de AJ saíram da escrita dele: 7 mil traços de três cadernos do Samsung Notes. */
window.__tn=(function(){
const lim=(v,a,b)=>v<a?a:v>b?b:v,PI2=6.28319,volta=a=>a>3.14159?a-PI2:a<-3.14159?a+PI2:a;
const AJ={/* filtro: corte parado (Hz), quanto abre com a velocidade (Hz por px/ms), corte da medida de velocidade */fc:11.7,fb:186,fv:6,
 /* acabamento: alcance mínimo e máximo (unidades da folha), fração do raio da curva, ângulo que já é canto */s0:.45,s1:2.95,sr:.45,ca:1.28,cd:1.6,/* quanto do fim do traço espera pela curva */fr:2.4};

/* ---------- curva entre pontos ---------- */
/* passa pelos pontos i-1 e i, guiada pelos vizinhos (Catmull-Rom centrípeta, que não faz laço nem passa do canto). Dá os dois pontos de controle e em quantos pedaços ela precisa ser dividida para parecer curva */
function curva(p,i,n){
 const a=i*3-3,b=i*3,z=Math.max(0,i-2)*3,w=Math.min(n-1,i+1)*3,x1=p[a],y1=p[a+1],x2=p[b],y2=p[b+1];
 const ux=x1-p[z],uy=y1-p[z+1],vx=x2-x1,vy=y2-y1,qx=p[w]-x2,qy=p[w+1]-y2,A=Math.hypot(ux,uy),B=Math.hypot(vx,vy),C=Math.hypot(qx,qy);
 if(B<.35)return[x1,y1,x2,y2,1];
 const g=(ax,ay,A,bx,by,B)=>A<.05||B<.05?0:Math.abs(Math.atan2(ax*by-ay*bx,ax*bx+ay*by));
 const k=Math.min(10,Math.max(1,Math.ceil(Math.sqrt(B*Math.max(g(ux,uy,A,vx,vy,B),g(vx,vy,B,qx,qy,C))*2.6))));
 if(k<2)return[x1,y1,x2,y2,1];
 const e=Math.sqrt(A),f=Math.sqrt(B),h=Math.sqrt(C);let c1=x1,d1=y1,c2=x2,d2=y2;
 if(A>.05){const m=3*e*(e+f),o=2*A+3*e*f+B;c1=(A*x2-B*p[z]+o*x1)/m;d1=(A*y2-B*p[z+1]+o*y1)/m}
 if(C>.05){const m=3*h*(h+f),o=2*C+3*h*f+B;c2=(C*x1-B*p[w]+o*x2)/m;d2=(C*y1-B*p[w+1]+o*y2)/m}
 return[c1,d1,c2,d2,k]}
const naCurva=(a,b,c,d,t)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d};
function fino(p){const n=p.length/3;if(n<3)return p;const o=[p[0],p[1],p[2]];
 for(let i=1;i<n;i++){const a=i*3-3,b=i*3,c=curva(p,i,n),k=c[4];
  for(let j=1;j<k;j++){const t=j/k;o.push(naCurva(p[a],c[0],c[2],p[b],t),naCurva(p[a+1],c[1],c[3],p[b+1],t),p[a+2]+(p[b+2]-p[a+2])*t)}
  o.push(p[b],p[b+1],p[b+2])}
 return o}

/* ---------- filtro ao vivo ---------- */
/* x e y em px da tela, t em ms. est é o "Estabilizar" da caneta (0 a 90; 30 é o normal). O corte depende do tempo, e não de quantos pontos chegam: dá o mesmo traço a 120 e a 240 pontos por segundo */
const novoF=()=>({n:0,x:0,y:0,q:0,t:0,v:0,ex:0,ey:0});
function filtra(o,x,y,q,t,est){
 if(!o.n){o.n=1;o.x=o.cx=x;o.y=o.cy=y;o.q=q;o.t=t;return o}
 const d=lim(t-o.t,1,40),al=f=>1-Math.exp(-PI2*f*d/1000),vx=(x-o.cx)/d,vy=(y-o.cy)/d,kv=al(AJ.fv);
 o.ex+=(vx-o.ex)*kv;o.ey+=(vy-o.ey)*kv;o.v=Math.hypot(o.ex,o.ey);
 const k=est<1?1:al((AJ.fc+AJ.fb*o.v)*30/est);
 o.x+=(x-o.x)*k;o.y+=(y-o.y)*k;o.q+=(q-o.q)*al(24);o.cx=x;o.cy=y;o.t=t;o.n++;return o}

/* ---------- força ---------- */
/* Cada pessoa aperta de um jeito, e a mesma pessoa muda (nos três cadernos dele a força do meio foi 0,30, 0,34 e 0,44). Por isso as Anotações observa a mão de quem escreve: m é a força de sempre, d o quanto ela costuma variar, n quantos traços já viu.
   O que fica guardado no traço vai de 0 a 1, com 0,5 na força de sempre, e não muda mais quando a observação anda */
const MAO={m:.36,d:.12,n:0,p:0};
/* p é a força dos últimos traços: metade da comparação é com ela, para a letra não ir engrossando ou afinando de uma palavra para a outra. mais e menos dizem quanto ela pode engrossar e afinar */
const sentida=(h,q,mais=1,menos=1)=>{const v=.5*Math.tanh((q-(h.p?(h.m+h.p)/2:h.m)-h.d*.3)/(Math.max(.05,h.d)*1.4)*.55);return lim(.5+v*(v>0?mais:menos),0,1)};
function observa(h,L){const c=L.slice(5,-5);if(c.length<12)return h;const a=Math.max(.012,1/(h.n+12)),b=c.slice().sort((x,y)=>x-y)[c.length>>1];h.m+=(b-h.m)*a;h.p=h.p?h.p+(b-h.p)*.14:b;let s=0;for(const q of c)s+=Math.abs(q-h.m);h.d+=(s/c.length-h.d)*a;h.n++;return h}
/* quantas vezes a linha engrossa ou afina. fr é o ajuste Força da caneta (1 é o normal) */
const engrossa=(q,fr)=>Math.exp(fr*1.9*(q-.5));
/* ---------- pena da caneta-tinteiro ---------- */
/* Ajustada até a folha desenhada aqui ficar igual à imagem da mesma folha no Samsung Notes: 0,33 da espessura quando sobe, 0,4 de lado, 0,63 quando desce. A grossura não muda na hora: leva umas 8 unidades de caminho para chegar lá, e é isso que faz a perna do p engrossar aos poucos.
   A força entra por cima, com embalo mais curto. e é o estado da pena; ds o caminho desde o ponto anterior. Devolve a largura em relação à espessura escolhida */
const novaPena=()=>({d:.348,e:0});
function pena(e,ds,an,q,fr){const s=Math.sin(an),c=Math.cos(an),alvo=Math.exp(-.837+.331*s-.065*c-.049*(c*c-s*s)+.064*s*c),f=Math.exp(fr?fr*1.35*(q-.5):.547*(q-.35));
 if(!e.e)e.e=f;else e.e+=(f-e.e)*(1-Math.exp(-ds/1.8));if(ds>0)e.d+=(alvo-e.d)*(1-Math.exp(-ds/7.8));return e.d*e.e}
/* pingo e risquinho: a caneta mal encosta e a força não chega a subir. Não podem sumir */
function pingo(p){let d=0;const n=p.length;for(let i=3;i<n;i+=3)d+=Math.hypot(p[i]-p[i-3],p[i+1]-p[i-2]);if(d<5)for(let i=2;i<n;i+=3)p[i]=Math.max(p[i],.55);return p}

/* ---------- previsão da ponta ---------- */
/* A velocidade vem de duas médias, uma curta e uma mais longa. Quando elas discordam (freada, virada de letra) a previsão encolhe, e o giro recente curva a ponta */
const novaP=()=>({n:0,vx:0,vy:0,lx:0,ly:0,w:0});
function sente(v,X,Y,T){v.x=X;v.y=Y;if(!v.n){v.n=1;v.a=X;v.b=Y;v.t=T;return}
 const d=T-v.t;if(d<1)return;
 const ux=(X-v.a)/d,uy=(Y-v.b)/d,k=1-Math.exp(-d/5.1),j=1-Math.exp(-d/11.3),g0=Math.atan2(v.vy,v.vx);
 v.vx+=(ux-v.vx)*k;v.vy+=(uy-v.vy)*k;v.lx+=(ux-v.lx)*j;v.ly+=(uy-v.ly)*j;
 v.w+=(volta(Math.atan2(v.vy,v.vx)-g0)/d-v.w)*(1-Math.exp(-d/22));v.a=X;v.b=Y;v.t=T;v.n++}
function preve(v){if(v.n<4)return null;
 const s=Math.hypot(v.vx,v.vy),l=Math.hypot(v.lx,v.ly);if(s<.03||l<.03)return null;
 const c=(v.vx*v.lx+v.vy*v.ly)/(s*l);let h=15.5*lim((c-.05)/.95,0,1)*Math.min(1,Math.pow(s/l,2.8));h=Math.min(h,18/s);if(h*s<.7)return null;
 const b=lim(v.w*1.5,-.5,.5),g=b+lim(v.w*h*.22,-.7,.7),f=(t,a)=>[(v.vx*Math.cos(a)-v.vy*Math.sin(a))*t,(v.vx*Math.sin(a)+v.vy*Math.cos(a))*t];
 return[...f(h*.5,(b+g)/2),...f(h,g)]}

/* ---------- acabamento ao levantar a caneta ---------- */
/* em cada ponto, a parábola que melhor passa pela vizinhança (não encolhe as voltas das letras). O alcance cresce nas curvas abertas e diminui nas fechadas, e nenhuma vizinhança atravessa um canto */
function acaba(p,esc=1){let n=p.length/3;const cd=AJ.cd*esc,perto=.15*esc;if(n<5)return p;
 const X=[],Y=[],Q=[],S=[];for(let i=0;i<n;i++){const x=p[i*3],y=p[i*3+1],m=X.length-1,d=m<0?0:Math.hypot(x-X[m],y-Y[m]);if(m>=0&&d<perto){if(i<n-1)continue;if(m>0){X[m]=x;Y[m]=y;S[m]=S[m-1]+Math.hypot(x-X[m-1],y-Y[m-1]);continue}}X.push(x);Y.push(y);Q.push(p[i*3+2]);S.push(m<0?0:S[m]+d)}
 n=X.length;if(n<5||S[n-1]<3*esc)return p;
 /* quanto a direção muda em volta de cada ponto */
 const em=(i,d)=>{let k=i;const s=lim(S[i]+d,0,S[n-1]);if(d>0){while(k<n-1&&S[k+1]<s)k++;if(k>=n-1)return[X[n-1],Y[n-1]]}else{while(k>0&&S[k]>s)k--;if(k>=n-1)k=n-2}const u=(s-S[k])/((S[k+1]-S[k])||1);return[X[k]+(X[k+1]-X[k])*u,Y[k]+(Y[k+1]-Y[k])*u]};
 const giro=(i,d)=>{if(S[i]<d*.5||S[n-1]-S[i]<d*.5)return 0;const a=em(i,-d),b=em(i,d);return Math.abs(volta(Math.atan2(b[1]-Y[i],b[0]-X[i])-Math.atan2(Y[i]-a[1],X[i]-a[0])))};
 const G=new Float64Array(n),K=new Float64Array(n);for(let i=1;i<n-1;i++){G[i]=giro(i,cd);K[i]=giro(i,cd*1.6)}
 const C=[0];for(let i=1;i<n-1;i++)if(G[i]>AJ.ca){let m=1;for(let j=i-1;j>0&&S[i]-S[j]<cd;j--)if(G[j]>=G[i])m=0;for(let j=i+1;j<n-1&&S[j]-S[i]<cd;j++)if(G[j]>G[i])m=0;if(m)C.push(i)}C.push(n-1);
 const o=new Array(n*3);for(let c=1;c<C.length;c++){const i0=C[c-1],i1=C[c];
  for(let i=i0;i<=i1;i++){o[i*3+2]=Q[i];if(i===i0||i===i1){o[i*3]=X[i];o[i*3+1]=Y[i];continue}
   const s=lim(AJ.sr*cd*1.6/Math.max(.02,K[i]),AJ.s0*esc,AJ.s1*esc),R=s*2.6;let a=0,b=0,g=0,d=0,e=0,x0=0,x1=0,x2=0,y0=0,y1=0,y2=0,m=0;
   const poe=j=>{const t=S[j]-S[i],l=(S[Math.min(i1,j+1)]-S[Math.max(i0,j-1)])*.5+.05,w=Math.exp(-t*t/(2*s*s))*l*(j===i0||j===i1?4:1),x=(X[j]-X[i])*w,y=(Y[j]-Y[i])*w,q=t*t;a+=w;b+=w*t;g+=w*q;d+=w*q*t;e+=w*q*q;x0+=x;x1+=x*t;x2+=x*q;y0+=y;y1+=y*t;y2+=y*q;m++};
   for(let j=i;j>=i0&&S[i]-S[j]<=R;j--)poe(j);for(let j=i+1;j<=i1&&S[j]-S[i]<=R;j++)poe(j);
   const u=g*e-d*d,v=b*e-d*g,r=b*d-g*g,D=a*u-b*v+g*r;let nx=0,ny=0;if(m>3&&Math.abs(D)>1e-9){nx=(x0*u-x1*v+x2*r)/D;ny=(y0*u-y1*v+y2*r)/D}
   o[i*3]=X[i]+nx;o[i*3+1]=Y[i]+ny}}
 /* pressão: média curta, para a espessura não pulsar */
 for(let v=0;v<2;v++){let a=o[2];for(let i=1;i<n-1;i++){const q=o[i*3+2];o[i*3+2]=(a+2*q+o[i*3+5])/4;a=q}}
 return o}
/* o mesmo acabamento, só no fim do traço, enquanto ele ainda está sendo feito. b são os pontos filtrados e p os acertados; os primeiros `feito` já estão na tela e não mudam mais.
   Devolve quantos pontos já podem ir para a tela: os que têm caminho suficiente à frente para a curva não mudar */
function ajeita(b,p,feito,esc=1){const n=b.length/3;let i0=Math.max(0,feito-1),d=0;while(i0>0&&d<8*esc){d+=Math.hypot(b[i0*3]-b[i0*3-3],b[i0*3+1]-b[i0*3-2]);i0--}
 const c=b.slice(i0*3),a=acaba(c,esc),o=a.length===c.length?a:c;for(let i=Math.max(feito,i0)*3;i<n*3;i++)p[i]=o[i-i0*3];
 let k=n-1;d=0;while(k>0&&k>=feito&&d<AJ.fr*esc){d+=Math.hypot(b[k*3]-b[k*3-3],b[k*3+1]-b[k*3-2]);k--}return k+1}
/* perto da folha, a letra é menor e o tremor também: os alcances acompanham o zoom */
const escala=z=>lim(1.28/z,.35,1.25);
return{AJ,MAO,sentida,observa,engrossa,pingo,novaPena,pena,ajeita,escala,curva,naCurva,fino,novoF,filtra,novaP,sente,preve,acaba}})();
