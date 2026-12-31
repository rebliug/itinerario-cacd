/* Corpo em 3D do Treino: modelo Écorché (CC BY-SA 4.0), músculos pintados conforme o uso. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
const GR={peito:/pectoralis (major|minor)/,ombant:/clavicular part of .*deltoid/,omblat:/acromial part of .*deltoid|supraspinatus/,ombpos:/spinal part of .*deltoid|infraspinatus|teres minor/,
 triceps:/triceps brachii|anconeus/,biceps:/biceps brachii|brachialis|coracobrachialis/,
 antebraco:/brachioradialis|carpi|palmaris longus|pronator|supinator|flexor digitorum (superficialis|profundus)|^extensor digitorum$|extensor digiti minimi|pollicis longus|extensor indicis/,
 costas:/latissimus dorsi|teres major|rhomboid|serratus posterior/,trapezio:/trapezius|levator scapulae/,
 lombar:/iliocostalis|longissimus thoracis|spinalis|multifidus lumborum|quadratus lumborum|thoracolumbar/,
 abdomen:/rectus abdominis|oblique|transversus abdominis|linea alba/,quadriceps:/rectus femoris|vastus/,posterior:/biceps femoris|semitendinosus|semimembranosus/,
 gluteos:/gluteus maximus/,abdutores:/gluteus (medius|minimus)|tensor fasciae latae/,adutores:/adductor (longus|brevis|magnus|minimus)|gracilis|pectineus/,
 panturrilha:/gastrocnemius|soleus|plantaris|calcaneal/};
const limpa=n=>n.replace(/\b(left|right) /i,'').replace(/ of (left|right) /i,' of ').toLowerCase();
const grupo=n=>{const s=limpa(n);for(const k in GR)if(GR[k].test(s))return k;return null};
let cache=null;
function carrega(url){if(!cache)cache=new Promise((ok,erro)=>new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(url,g=>ok(g.scene),undefined,erro));return cache}
/* cores: {grupo:'#hex'}; o resto fica claro. Devolve {fecha} */
export async function abre(el,{url,cores={},escuro=false,aoCarregar}){
 const W=()=>el.clientWidth||300,H=()=>el.clientHeight||400;
 const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(W(),H());r.outputColorSpace=THREE.SRGBColorSpace;el.appendChild(r.domElement);
 const cena=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W()/H(),.05,20);cam.position.set(0,1.0,3.1);
 cena.add(new THREE.HemisphereLight(0xffffff,escuro?0x223333:0x8899aa,1.6));const sol=new THREE.DirectionalLight(0xffffff,1.6);sol.position.set(1.5,3,3);cena.add(sol);const sol2=new THREE.DirectionalLight(0xffffff,.8);sol2.position.set(-2,2,-3);cena.add(sol2);
 const ctl=new OrbitControls(cam,r.domElement);ctl.target.set(0,.95,0);ctl.enableDamping=true;ctl.enablePan=false;ctl.minDistance=1.2;ctl.maxDistance=6;ctl.autoRotate=true;ctl.autoRotateSpeed=1.2;
 ctl.addEventListener('start',()=>{ctl.autoRotate=false});
 let vivo=true;const loop=()=>{if(!vivo)return;ctl.update();r.render(cena,cam);requestAnimationFrame(loop)};
 const base=await carrega(url);if(!vivo)return {fecha(){}};const obj=base.clone(true);
 const neutro=new THREE.MeshStandardMaterial({color:escuro?0x5b6b70:0xd9cfc4,roughness:.75}),osso=new THREE.MeshStandardMaterial({color:escuro?0x3e4a4e:0xf1ece3,roughness:.9});
 const M={};const mat=c=>M[c]||(M[c]=new THREE.MeshStandardMaterial({color:new THREE.Color(c),roughness:.6}));
 obj.traverse(o=>{if(!o.isMesh)return;const u=(o.userData&&o.userData.name)||o.name||'',lay=(o.userData&&o.userData.layer)||'';
  if(lay==='skeleton'){o.material=osso;return}const g=grupo(u);o.material=g&&cores[g]?mat(cores[g]):neutro});
 cena.add(obj);aoCarregar&&aoCarregar();loop();
 const rs=new ResizeObserver(()=>{r.setSize(W(),H());cam.aspect=W()/H();cam.updateProjectionMatrix()});rs.observe(el);
 return {fecha(){vivo=false;rs.disconnect();ctl.dispose();r.dispose();M&&Object.values(M).forEach(m=>m.dispose());r.domElement.remove()},vira(){ctl.autoRotate=false;const a=Math.atan2(cam.position.x-ctl.target.x,cam.position.z-ctl.target.z)+Math.PI,d=Math.hypot(cam.position.x-ctl.target.x,cam.position.z-ctl.target.z);cam.position.x=ctl.target.x+d*Math.sin(a);cam.position.z=ctl.target.z+d*Math.cos(a)}};
}
