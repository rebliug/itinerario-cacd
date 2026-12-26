/* Câmera do Note: enquanto a nota está aberta na tela, a câmera da frente confere de tempos em tempos se você está olhando para ela.
   Olhar conta como presença, igual a escrever (notas.js, conta). A imagem fica no aparelho: vira números e é descartada (olho1/fio.js), nada é gravado nem enviado. */
(function(){'use strict';
const CADA=1500,LADO=320,MEM='itin_nt_olhar';
let on=false,V=null,St=null,F=null,pronto=false,tm=0,ocup=0,ult=[],cb=null,est='',rosto=0;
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
function chegou(r){ocup=0;if(!on)return;const I=window.__ntI;if(!I)return;
 if(r&&I.escreveu()<2500)aprende(r);
 ult.push(olha(r)?1:0);if(ult.length>3)ult.shift();rosto=r?1:0;
 const sim=ult.reduce((a,b)=>a+b,0)>=2;if(sim)I.conta(15000);diz(sim?'sim':r?'nao':'sem')}
async function passo(){clearTimeout(tm);if(!on)return;tm=setTimeout(passo,CADA);
 if(!pronto||document.hidden||!V||V.readyState<2||ocup&&Date.now()-ocup<15000)return;
 /* com a caneta no papel a máquina é toda da escrita */const I=window.__ntI;if(I&&I.G)return;
 ocup=Date.now();try{const w=V.videoWidth,h=V.videoHeight,k=Math.min(1,LADO/Math.max(w,h)),b=await createImageBitmap(V,{resizeWidth:Math.round(w*k),resizeHeight:Math.round(h*k)});if(!on||!F){b.close();ocup=0;return}F.postMessage({b},[b])}catch(e){ocup=0}}
function fio(){if(F)return;F=new Worker(new URL('sistema/olho1/fio.js',document.baseURI).href);F.onmessage=e=>{const d=e.data;if(d.ok)pronto=true;else if(d.erro){console.warn('câmera do Note:',d.erro);para();diz('erro')}else chegou(d.r)};F.onerror=()=>{para();diz('erro')};F.postMessage({ini:1})}
async function camera(){if(St||!on||document.hidden)return;
 try{const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:5,max:15}}});
  if(!on||document.hidden||St){s.getTracks().forEach(t=>t.stop());return}
  St=s;s.getVideoTracks()[0].onended=()=>{if(St===s){solta();if(on)setTimeout(camera,4000)}};V=document.createElement('video');V.muted=true;V.playsInline=true;V.srcObject=s;await V.play().catch(()=>{});fio();diz('sem')}
 catch(e){const n=e&&e.name;diz(n==='NotAllowedError'||n==='SecurityError'?'negada':n==='NotFoundError'?'falta':'erro');if(n==='NotAllowedError')on=false;else if(n==='NotReadableError'||n==='AbortError')setTimeout(camera,20000)}}
function solta(){const s=St;St=null;if(s)s.getTracks().forEach(t=>t.stop());if(V){V.srcObject=null;V=null}ult=[]}
async function liga(f){cb=f;if(on)return;if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){diz('falta');return}on=true;est='';diz('abre');await camera();passo()}
function para(){on=false;clearTimeout(tm);solta();if(F){F.terminate();F=null}pronto=false;ocup=0;try{localStorage.setItem(MEM,JSON.stringify(A))}catch(e){}est=''}
document.addEventListener('visibilitychange',()=>{if(!on)return;if(document.hidden){solta();diz('abre')}else camera()});
window.__olhar={liga,para,get on(){return on},get est(){return est},teste:{olha,aprende,get A(){return A},set A(v){A=v}}};
})();
