/* Câmera das Anotações: enquanto a nota está aberta na tela, a câmera da frente confere de tempos em tempos se você está olhando para ela.
   Olhar conta como presença, igual a escrever (notas.js, conta). A imagem fica no aparelho: vira números e é descartada (olho2/fio.js), nada é gravado nem enviado. */
(function(){'use strict';
const CADA=1500,LADO=384,MEM='itin_nt_olhar';
let sumido=0;const lim=(v,a,b)=>Math.max(a,Math.min(b,v));let on=false,V=null,St=null,F=null,pronto=false,tm=0,ocup=0,ult=[],cb=null,est='',rosto=0;
const diz=e=>{if(e!==est){est=e;cb&&cb(e)}};
/* o jeito dele de olhar para a folha é aprendido enquanto escreve: quem está escrevendo está olhando. Um por posição da tela, porque a câmera muda de lado */
let A={};try{A=JSON.parse(localStorage.getItem(MEM)||'{}')}catch(e){}
const pos=()=>String((screen.orientation&&screen.orientation.angle)||0);
const dir=r=>[r.x+28*r.ox,r.y+22*r.oy];
function aprende(r){const [x,y]=dir(r),k=pos(),a=A[k]||(A[k]={n:0,x,y,p:r.p});a.n=Math.min(400,a.n+1);const f=Math.max(.02,1/a.n);a.x+=(x-a.x)*f;a.y+=(y-a.y)*f;a.p+=(r.p-a.p)*f;if(a.n%10===0)try{localStorage.setItem(MEM,JSON.stringify(A))}catch(e){}}
function olha(r){if(!r)return false;const a=A[pos()],[x,y]=dir(r);
 /* de olho fechado não conta. Olhando para baixo a pálpebra desce, então a medida é contra a dele mesmo escrevendo */
 if(r.p>Math.max(.72,a&&a.n>=8?Math.min(.93,a.p+.3):0))return false;
 return a&&a.n>=8?Math.abs(x-a.x)<24&&Math.abs(y-a.y)<22:Math.abs(x)<30&&Math.abs(y)<38}
/* de longe o rosto é um pedacinho da imagem e o leitor não o vê. Então, sem rosto na imagem inteira, procura por pedaços ampliados; achou, segue só aquele pedaço */
const PED=[[0,0,1]];for(const[t,n]of[[.56,2],[.36,4]])for(let j=0;j<n;j++)for(let i=0;i<n;i++)PED.push([i*(1-t)/(n-1),j*(1-t)/(n-1),t]);
let alvo=null,perdeu=0,iP=0,resta=0,achou=null,rP=null,inf={};
function chegou(r){ocup=0;if(!on)return;
 if(r){const[a,b,c]=rP,x=a+(r.c[0]+r.c[2])/2*c,y=b+(r.c[1]+r.c[3])/2*c,w=Math.max(r.c[2]-r.c[0],r.c[3]-r.c[1])*c,t=lim(w*2.4,.12,1);alvo=[lim(x-t/2,0,1-t),lim(y-t/2,0,1-t),t];perdeu=0;inf.n=(inf.n||0)+1;inf.w=Math.round(w*100);resta=0}
 else if(resta-->1){manda1();return}
 else if(alvo&&++perdeu>1){alvo=null;iP=0}
 julga(r)}
function julga(r){const I=window.__olhaDe||window.__ntI;/* o simulado também usa a câmera */if(!I)return;
 if(r&&I.escreveu()<2500)aprende(r);
 ult.push(olha(r)?1:0);if(ult.length>3)ult.shift();rosto=r?1:0;if(r)sumido=0;else sumido++;
 const sim=ult.reduce((a,b)=>a+b,0)>=2;if(sim)I.conta(15000);diz(sim?'sim':r?'nao':'sem')}
async function passo(){clearTimeout(tm);if(!on)return;tm=setTimeout(passo,CADA);
 if(!pronto||document.hidden||!V||V.readyState<2||ocup&&Date.now()-ocup<15000)return;
 /* com a caneta no papel a máquina é toda da escrita */const I=window.__olhaDe||window.__ntI;if(I&&I.G)return;
 /* seguindo o rosto, um pedaço por vez; procurando, até 4. Muito tempo sem ninguém: procura mais devagar */if(!alvo&&sumido>20&&sumido%4){sumido++;return}
 resta=alvo?1:4;manda1()}
async function manda1(){ocup=Date.now();try{const w=V.videoWidth,h=V.videoHeight;let R;if(alvo){const t=perdeu?Math.min(1,alvo[2]*1.8):alvo[2],d=(t-alvo[2])/2;R=[lim(alvo[0]-d,0,1-t),lim(alvo[1]-d,0,1-t),t]}else R=PED[iP++%PED.length];rP=R;
  const sw=Math.round(w*R[2]),sh=Math.round(h*R[2]),k=Math.min(1.6,LADO/Math.max(sw,sh)),b=await createImageBitmap(V,Math.round(w*R[0]),Math.round(h*R[1]),sw,sh,{resizeWidth:Math.round(sw*k),resizeHeight:Math.round(sh*k),resizeQuality:'medium'});if(!on||!F){b.close();ocup=0;return}F.postMessage({b},[b])}catch(e){ocup=0}}
function fio(){if(F)return;F=new Worker(new URL('sistema/olho2/fio.js',document.baseURI).href);F.onmessage=e=>{const d=e.data;if(d.ok)pronto=true;else if(d.erro){console.warn('câmera das Anotações:',d.erro);para();diz('erro')}else chegou(d.r)};F.onerror=()=>{para();diz('erro')};F.postMessage({ini:1})}
async function camera(){if(St||!on||document.hidden)return;
 try{const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:1920},height:{ideal:1440},frameRate:{ideal:5,max:15}}});
  if(!on||document.hidden||St){s.getTracks().forEach(t=>t.stop());return}
  St=s;/* a lente mais aberta que a câmera tiver: pega quem está longe ou de lado */{const t=s.getVideoTracks()[0];try{const c=t.getCapabilities?t.getCapabilities():{},g=t.getSettings();inf={l:g.width+'x'+g.height,z:c.zoom?c.zoom.min+'-'+c.zoom.max+' '+g.zoom:''};if(c.zoom&&c.zoom.min<(g.zoom||1))t.applyConstraints({advanced:[{zoom:c.zoom.min}]}).catch(()=>{})}catch(x){}}alvo=null;iP=0;sumido=0;s.getVideoTracks()[0].onended=()=>{if(St===s){solta();if(on)setTimeout(camera,4000)}};V=document.createElement('video');V.muted=true;V.playsInline=true;V.srcObject=s;await V.play().catch(()=>{});fio();diz('sem')}
 catch(e){const n=e&&e.name;diz(n==='NotAllowedError'||n==='SecurityError'?'negada':n==='NotFoundError'?'falta':'erro');if(n==='NotAllowedError')on=false;else if(n==='NotReadableError'||n==='AbortError')setTimeout(camera,20000)}}
function solta(){const s=St;St=null;if(s)s.getTracks().forEach(t=>t.stop());if(V){V.srcObject=null;V=null}ult=[]}
async function liga(f){cb=f;if(on)return;if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){diz('falta');return}on=true;est='';diz('abre');await camera();passo()}
function para(){on=false;clearTimeout(tm);solta();if(F){F.terminate();F=null}pronto=false;ocup=0;try{localStorage.setItem(MEM,JSON.stringify(A))}catch(e){}est=''}
document.addEventListener('visibilitychange',()=>{if(!on)return;if(document.hidden){solta();diz('abre')}else camera()});
window.__olhar={liga,para,get on(){return on},get est(){return est},get inf(){return inf},teste:{olha,aprende,get A(){return A},set A(v){A=v}}};
})();
