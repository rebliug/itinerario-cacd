/* acha o rosto numa imagem da câmera e devolve só números: para onde a cabeça e os olhos apontam. A imagem é descartada aqui */
let L=null;
const G=180/Math.PI,lim=(v,a,b)=>Math.max(a,Math.min(b,v));
onmessage=async e=>{const d=e.data;
 if(d.ini){try{const V=await import('./vision.mjs');
   const o={baseOptions:{modelAssetPath:new URL('rosto.task',location.href).href,delegate:'CPU'},runningMode:'IMAGE',numFaces:1,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true};
   L=await V.FaceLandmarker.createFromOptions({wasmLoaderPath:new URL('vision_wasm_internal.js',location.href).href,wasmBinaryPath:new URL('vision_wasm_internal.wasm',location.href).href},o);postMessage({ok:1})}catch(x){postMessage({erro:String(x&&x.message||x).slice(0,200)})}return}
 if(!d.b)return;let r=null;try{const q=L.detect(d.b),m=q.facialTransformationMatrixes[0],P=q.faceLandmarks[0],s=q.faceBlendshapes[0];
   if(m&&s&&P){let c=[1,1,0,0];for(const p of P){if(p.x<c[0])c[0]=p.x;if(p.y<c[1])c[1]=p.y;if(p.x>c[2])c[2]=p.x;if(p.y>c[3])c[3]=p.y}const M=m.data,B={};for(const c of s.categories)B[c.categoryName]=c.score;
    /* olhos: para o lado e para cima ou para baixo, de -1 a 1 (média dos dois) */
    const ox=((B.eyeLookOutLeft-B.eyeLookInLeft)+(B.eyeLookInRight-B.eyeLookOutRight))/2,oy=((B.eyeLookUpLeft-B.eyeLookDownLeft)+(B.eyeLookUpRight-B.eyeLookDownRight))/2;
    r={c,x:Math.atan2(M[8],M[10])*G,y:Math.asin(lim(M[9],-1,1))*G,ox,oy,p:Math.min(B.eyeBlinkLeft,B.eyeBlinkRight)}}
 }catch(x){}finally{d.b.close()}postMessage({r})};
