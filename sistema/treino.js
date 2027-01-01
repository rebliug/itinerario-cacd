/* Treino: escolhe os músculos, monta o melhor treino pela recuperação de cada um, lembra a carga da última vez e guarda o histórico.
   S.trs: uma série por chave {e:exercício,kg,r:'12' ou '8+4',d:quando,t}; apagada vira {x:1,t}. S.trp: escolhas {v,t}. As duas juntam sozinhas entre aparelhos (sync.js).
   As fotos dos aparelhos não ficam no site público: vêm do repositório privado rebliug/itinerario-privado (treino/fotos.json),
   lidas com a chave do GitHub da conta; se a chave não abrir esse repositório, vêm do HD (Meu HD). Depois da primeira vez ficam guardadas no aparelho. */
(function(){
const X=window.EXTRA=window.EXTRA||{},es=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),ic=n=>window.__ico?__ico(n):'',H36=36e5;
/* músculo: [nome, séries por semana] */
const MU={peito:['Peito',16],ombant:['Ombro (frente)',8],omblat:['Ombro (lado)',10],ombpos:['Ombro (trás)',8],triceps:['Tríceps',10],biceps:['Bíceps',10],antebraco:['Antebraço',4],costas:['Costas',14],trapezio:['Trapézio',6],lombar:['Lombar',4],abdomen:['Abdômen',12],quadriceps:['Quadríceps',10],posterior:['Posterior da coxa',10],gluteos:['Glúteos',8],adutores:['Adutores',4],abdutores:['Abdutores',4],panturrilha:['Panturrilha',8]};
const PRONTAS={Peito:['peito','ombant','omblat','triceps','abdomen'],Costas:['costas','trapezio','ombpos','biceps','antebraco','lombar'],Perna:['quadriceps','posterior','gluteos','adutores','abdutores','panturrilha']};
/* aparelhos Matrix: código em cada linha */
const LINHAS=['Ultra','Aura','Versa','Go','Magnum','Varsity'];
const MAQ={
 supino:['Supino',{Ultra:'g7-s13-converging-chest-press',Aura:'g3-s13-converging-chest-press',Versa:'vs-s13-converging-chest-press',Go:'go-s13-chest-press',Magnum:'mg-pl12-vertical-bench-press'}],
 supinc:['Supino inclinado',{Magnum:'mg-pl14-incline-bench-press'}],supdec:['Supino declinado',{Magnum:'mg-pl15-vertical-decline-bench-press'}],
 voador:['Voador',{Ultra:'g7-s22-pectoral-fly',Aura:'g3-s12-pectoral-fly',Versa:'vs-s22-pectoral-fly-rear-delt',Magnum:'mg-pl22-decline-pec-fly'}],
 voadinv:['Voador invertido',{Aura:'g3-s22-rear-delt-fly',Versa:'vs-s22-pectoral-fly-rear-delt'}],
 desenv:['Desenvolvimento',{Ultra:'g7-s23-converging-shoulder-press',Aura:'g3-s23-converging-shoulder-press',Versa:'vs-s23-converging-shoulder-press',Go:'go-s23-shoulder-press',Magnum:'mg-pl23-shoulder-press'}],
 lateral:['Elevação lateral',{Ultra:'g7-s21-lateral-raise',Aura:'g3-s21-lateral-raise',Magnum:'mg-pl21-seated-lateral-raise'}],
 puxada:['Puxada',{Ultra:'g7-s33-diverging-lat-pulldown',Aura:'g3-s33-diverging-lat-pulldown',Versa:'vs-s33-diverging-lat-pulldown',Go:'go-s33-lat-pulldown',Magnum:'mg-pl33-lat-pulldown'}],
 remada:['Remada',{Ultra:'g7-s34-diverging-seated-row',Aura:'g3-s34-diverging-seated-row',Versa:'vs-s34-diverging-seated-row',Go:'go-s34-seated-row',Magnum:'mg-pl34-seated-row'}],
 remalta:['Remada alta',{Magnum:'mg-pl37-high-row'}],rembaixa:['Remada baixa',{Magnum:'mg-pl38-low-row'}],
 assist:['Barra e paralela assistidas',{Aura:'g3-s60-dip-chin-assist',Versa:'vs-s601-chin-dip-assist'}],
 rosca:['Rosca de bíceps',{Ultra:'g7-s41-dependent-arm-curl',Aura:'g3-s40-arm-curl',Versa:'vs-s40-biceps-curl',Go:'go-s40-biceps-curl',Varsity:'vy-431-biceps-curl'}],
 tricext:['Extensão de tríceps',{Ultra:'g7-s45-triceps-extension',Aura:'g3-s45-triceps-extension',Varsity:'vy-432-triceps-extension'}],
 tricpre:['Mergulho sentado',{Ultra:'g7-s42-triceps-press',Aura:'g3-s42-triceps-press',Versa:'vs-s42-triceps-press',Go:'go-s42-seated-triceps-press'}],
 abdom:['Abdominal',{Ultra:'g7-s51-abdominal-crunch',Aura:'g3-s51-abdominal-crunch',Versa:'vs-s53-abdominal',Go:'go-s53-abdominal'}],
 lombar:['Extensão lombar',{Ultra:'g7-s52-back-extension',Aura:'g3-s52-back-extension',Versa:'vs-s52-back-extension'}],
 paralela:['Cadeira de elevação de pernas',{Magnum:'mg-a63c-vkr-with-chin'}],
 leg:['Leg press',{Ultra:'g7-s70-leg-press',Aura:'g3-s70-leg-press',Versa:'vs-s70-leg-press-calf-press',Go:'go-s70-leg-press'}],
 leg45:['Leg press 45°',{Magnum:'mg-pl70-45-degree-leg-press'}],hack:['Hack',{Magnum:'mg-pl71-hack-squat'}],pendulo:['Pêndulo',{Magnum:'mg-pl80-pendulum-squat'}],
 extensora:['Cadeira extensora',{Ultra:'g7-s71-leg-extension',Aura:'g3-s71-leg-extension',Versa:'vs-s71-leg-extension',Go:'go-s71-leg-extension',Magnum:'mg-pl73-reclining-leg-extension',Varsity:'vy-401-leg-extension'}],
 flexsent:['Cadeira flexora',{Ultra:'g7-s72-seated-leg-curl',Aura:'g3-s72-seated-leg-curl',Versa:'vs-s72-seated-leg-curl',Go:'go-s72-seated-leg-curl'}],
 flexdeit:['Mesa flexora',{Ultra:'g7-s73-prone-leg-curl',Aura:'g3-s73-prone-leg-curl',Varsity:'vy-402-prone-leg-curl'}],
 adutora:['Cadeira adutora',{Ultra:'g7-s74-hip-adduction',Aura:'g3-s74-hip-adductor',Versa:'vs-s74-hip-abductor-adductor'}],
 abdutora:['Cadeira abdutora',{Ultra:'g7-s75-hip-abduction',Aura:'g3-s75-hip-abductor',Versa:'vs-s74-hip-abductor-adductor'}],
 quadril:['Elevação de quadril',{Ultra:'g7-s79-hip-thrust'}],
 pantsent:['Panturrilha no leg',{Ultra:'g7-s77-calf-extension',Aura:'g3-s77-calf-press',Versa:'vs-s70-leg-press-calf-press',Magnum:'mg-pl77-seated-calf'}],pantpe:['Panturrilha em pé',{Magnum:'mg-pl76-standing-calf'}],
 polia:['Polia',{Aura:'g3-ms20-adjustable-cable-crossover',Versa:'vs-vft-functional-trainer-18'}]};
/* id, português, inglês, tipo (m máquina, c cabo, h halter, p peso do corpo), aparelho, principais, secundários, movimento, técnica 1 a 3 */
const EX=[
['supmaq','Supino na máquina','Machine Chest Press','m','supino','peito','triceps ombant','emp',1],
['supincmaq','Supino inclinado na máquina','Machine Incline Press','m','supinc','peito','ombant triceps','empi',1],
['supdecmaq','Supino declinado na máquina','Machine Decline Press','m','supdec','peito','triceps','emp',1],
['voador','Voador','Pec Deck','m','voador','peito','ombant','abre',1],
['cross','Crucifixo na polia','Cable Crossover','c','polia','peito','ombant','abre',1],
['crossbaixo','Crucifixo na polia baixa','Low-to-High Cable Fly','c','polia','peito','ombant','abrei',1],
['suphal','Supino reto com halteres','Dumbbell Bench Press','h','','peito','triceps ombant','emp',1],
['supinchal','Supino inclinado com halteres','Incline Dumbbell Press','h','','peito','ombant triceps','empi',1],
['crucihal','Crucifixo com halteres','Dumbbell Fly','h','','peito','ombant','abre',2],
['flexao','Flexão de braço','Push-Up','p','','peito','triceps ombant','emp',1],
['paralela','Paralela assistida','Assisted Dip','m','assist','triceps peito','ombant','merg',2],
['puxmaq','Puxada na máquina','Machine Lat Pulldown','m','puxada','costas','biceps','pux',1],
['puxcabo','Puxada alta na polia','Lat Pulldown','c','polia','costas','biceps','pux',1],
['pulldown','Pulldown com braços retos','Straight-Arm Pulldown','c','polia','costas','triceps','puxr',1],
['barraas','Barra fixa assistida','Assisted Pull-Up','m','assist','costas','biceps antebraco','pux',1],
['remmaq','Remada na máquina','Machine Seated Row','m','remada','costas trapezio','biceps ombpos','rem',1],
['remalta','Remada alta na máquina','Machine High Row','m','remalta','costas','biceps ombpos trapezio','rem',1],
['rembaixa','Remada baixa na máquina','Machine Low Row','m','rembaixa','costas','biceps trapezio','rem',1],
['remcabo','Remada baixa na polia','Seated Cable Row','c','polia','costas trapezio','biceps ombpos','rem',1],
['remhal','Remada com halteres apoiado no banco','Chest-Supported Dumbbell Row','h','','costas trapezio','biceps ombpos','rem',1],
['encolh','Encolhimento com halteres','Dumbbell Shrug','h','','trapezio','antebraco','enc',1],
['devmaq','Desenvolvimento na máquina','Machine Shoulder Press','m','desenv','ombant','omblat triceps','dev',1],
['devhal','Desenvolvimento com halteres','Dumbbell Shoulder Press','h','','ombant','omblat triceps','dev',1],
['latmaq','Elevação lateral na máquina','Machine Lateral Raise','m','lateral','omblat','','lat',1],
['lathal','Elevação lateral com halteres','Dumbbell Lateral Raise','h','','omblat','trapezio','lat',1],
['latcabo','Elevação lateral unilateral na polia','Cable One-Arm Lateral Raise','c','polia','omblat','','lat',1],
['voadinv','Voador invertido','Reverse Pec Deck','m','voadinv','ombpos','trapezio','inv',1],
['invcabo','Crucifixo invertido na polia','Cable Rear Delt Fly','c','polia','ombpos','trapezio','inv',1],
['facepull','Puxada para o rosto','Face Pull','c','polia','ombpos','trapezio','inv',1],
['invhal','Crucifixo invertido com halteres','Rear Delt Fly','h','','ombpos','trapezio','inv',1],
['roscamaq','Rosca na máquina','Machine Biceps Curl','m','rosca','biceps','antebraco','ros',1],
['roscacabo','Rosca direta na polia','Cable Curl','c','polia','biceps','antebraco','ros',1],
['roscahal','Rosca com halteres','Dumbbell Curl','h','','biceps','antebraco','ros',1],
['roscainc','Rosca inclinada com halteres','Incline Dumbbell Curl','h','','biceps','antebraco','rosi',1],
['scott','Rosca Scott com barra W','EZ-Bar Preacher Curl','h','','biceps','antebraco','ros',1],
['martelo','Rosca martelo','Hammer Curl','h','','biceps antebraco','','rosm',1],
['dedos','Rosca de dedos com halteres','Dumbbell Finger Curl','h','','antebraco','','pun',2],
['punho','Rosca de punho com halteres','Dumbbell Wrist Curl','h','','antebraco','','pun',1],
['trimaq','Extensão de tríceps na máquina','Machine Triceps Extension','m','tricext','triceps','','tri',1],
['mergmaq','Mergulho sentado na máquina','Seated Triceps Press','m','tricpre','triceps','peito','merg',1],
['tripolia','Tríceps na polia','Triceps Pushdown','c','polia','triceps','','tri',1],
['tricorda','Tríceps na corda','Rope Pushdown','c','polia','triceps','','tri',1],
['trifran','Tríceps francês com halter','Overhead Dumbbell Extension','h','','triceps','','trif',1],
['abdmaq','Abdominal na máquina','Machine Crunch','m','abdom','abdomen','','abd',1],
['abdcabo','Abdominal na polia','Cable Crunch','c','polia','abdomen','','abd',1],
['elevpern','Elevação de pernas na paralela','Captain’s Chair Leg Raise','m','paralela','abdomen','','abdi',1],
['infra','Abdominal infra no chão','Lying Leg Raise','p','','abdomen','','abdi',1],
['prancha','Prancha','Plank','p','','abdomen','lombar','iso',1],
['lombmaq','Extensão lombar na máquina','Machine Back Extension','m','lombar','lombar','gluteos','lom',1],
['leg','Leg press','Leg Press','m','leg','quadriceps gluteos','posterior adutores','agac',1],
['leg45','Leg press 45°','45-Degree Leg Press','m','leg45','quadriceps gluteos','posterior adutores','agac',1],
['legun','Leg press unilateral','Single-Leg Press','m','leg','quadriceps gluteos','posterior','agac',1],
['hack','Hack na máquina','Hack Squat Machine','m','hack','quadriceps','gluteos adutores','agac',1],
['pendulo','Agachamento no pêndulo','Pendulum Squat','m','pendulo','quadriceps','gluteos adutores','agac',2],
['extens','Cadeira extensora','Leg Extension','m','extensora','quadriceps','','ext',1],
['flexs','Cadeira flexora','Seated Leg Curl','m','flexsent','posterior','panturrilha','fle',1],
['flexd','Mesa flexora','Lying Leg Curl','m','flexdeit','posterior','panturrilha','fle',1],
['terramaq','Levantamento terra na máquina','Lever Deadlift','m','','posterior gluteos','lombar quadriceps','ter',2],
['stiff','Levantamento romeno com halteres','Dumbbell Romanian Deadlift','h','','posterior gluteos','lombar antebraco','qua',2],
['quadril','Elevação de quadril na máquina','Machine Hip Thrust','m','quadril','gluteos','posterior','qua',1],
['adut','Cadeira adutora','Hip Adduction','m','adutora','adutores','','adu',1],
['abdut','Cadeira abdutora','Hip Abduction','m','abdutora','abdutores gluteos','','abu',1],
['pants','Panturrilha na máquina','Machine Calf Press','m','pantsent','panturrilha','','pan',1],
['pantp','Panturrilha em pé','Standing Calf Raise','m','pantpe','panturrilha','','pan',1]
].map(a=>({id:a[0],pt:a[1],en:a[2],tp:a[3],mq:a[4],p:a[5].split(' ').filter(Boolean),s:a[6].split(' ').filter(Boolean),mov:a[7],tec:a[8]}));
const PE=Object.fromEntries(EX.map(e=>[e.id,e])),INC={m:5,c:2.5,h:2,p:0},nomeEx=e=>`${es(e.pt)} <i>(${es(e.en)})</i>`;
/* ---------- escolhas e séries ---------- */
const P=(k,d)=>{const x=(S.trp||{})[k];return x&&x.v!==undefined?x.v:d},poe=(k,v)=>{(S.trp=S.trp||{})[k]={v,t:Date.now()};save()};
const gosto=id=>P('g:'+id,0),inc=e=>P('i:'+e.id,INC[e.tp]),tempo=()=>P('tempo',60);
const linhaDe=q=>{const L=MAQ[q][1],v=P('m:'+q,null);if(v===''||v&&L[v])return v;const d=P('linha','Ultra');return L[d]?d:LINHAS.find(l=>L[l])};
const tem=e=>!e.mq||linhaDe(e.mq)!=='';
const series=()=>Object.entries(S.trs||{}).filter(([,s])=>s&&!s.x&&PE[s.e]).map(([k,s])=>({k,...s})).sort((a,b)=>a.d-b.d);
const reps=r=>(String(r).match(/\d+/g)||[]).map(Number),dia=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const pl=(n,a,b)=>n+' '+(n===1?a:b),n1=x=>String(Math.round(x*10)/10).replace('.',','),br=d=>d.slice(8)+'/'+d.slice(5,7);
/* cada série soma 1 no músculo principal e 0,5 no secundário; volta em 48 h mais 8 h por série, no máximo 144 h.
   A queda também depende do volume: 3 séries ou mais zeram o músculo; menos que isso (quase sempre como secundário) cansa em proporção */
function recupera(L=series(),agora=Date.now()){const D={};for(const s of L){if(agora-s.d>144*H36)continue;const e=PE[s.e],k=dia(s.d);for(const[ms,w]of[[e.p,1],[e.s,.5]])for(const m of ms){const c=((D[m]=D[m]||{})[k]=D[m][k]||{n:0,d:0});c.n+=w;c.d=Math.max(c.d,s.d)}}
 return Object.fromEntries(Object.keys(MU).map(m=>{let f=0;for(const c of Object.values(D[m]||{}))f+=Math.min(1,c.n/3)*Math.max(0,1-(agora-c.d)/H36/Math.min(144,48+8*c.n));return[m,Math.round(100*(1-Math.min(1,f)))]}))}
function semana(L=series(),ate=Date.now()){const o=Object.fromEntries(Object.keys(MU).map(m=>[m,0]));for(const s of L)if(s.d<=ate&&ate-s.d<7*24*H36){const e=PE[s.e];e.p.forEach(m=>o[m]+=1);e.s.forEach(m=>o[m]+=.5)}return o}
/* última vez, em qualquer treino; antes de hoje, para a meta não mudar no meio do treino */
function ultima(id,L=series()){const h=dia(Date.now()),A=L.filter(s=>s.e===id&&dia(s.d)!==h);if(!A.length)return null;const d=dia(A[A.length-1].d);return{d,s:A.filter(s=>dia(s.d)===d)}}
/* faixa de 8 a 12. Com pausa curta (8+4) vale a primeira parte: foi até a falha */
function meta(e,u){if(e.id==='prancha')return u?{kg:0,r:Math.max(...u.s.map(s=>reps(s.r)[0]||0))+5}:{kg:0,r:30};if(!u)return{kg:null,r:8};
 const kg=Math.max(...u.s.map(s=>+s.kg||0)),T=u.s.filter(s=>(+s.kg||0)===kg).map(s=>reps(s.r)),men=Math.min(...T.map(r=>r[0]||0)),i=inc(e);
 const topo=T.every(r=>(r[0]||0)>=(r.length>1?10:12));
 if(!topo)return{kg,r:men+1};
 if(!i||!kg)return{kg,r:men+1};
 if(i/kg>.1&&men<15)return{kg,r:men+1};
 return{kg:kg+i,r:8,sobe:1}}
/* ---------- gerador: testa todas as combinações dos 20 melhores exercícios ---------- */
function gera(ms,{forca=false}={}){const L=series(),R=recupera(L),W=semana(L),alvo=forca?ms:ms.filter(m=>R[m]>=50);if(!alvo.length)return{cansado:ms};
 const feitos=new Set(L.map(s=>s.e));
 const C=EX.filter(e=>tem(e)&&gosto(e.id)>-9&&e.tec<3&&e.p.some(m=>alvo.includes(m))&&(forca||e.p.every(m=>R[m]>=50)))
  .map(e=>({e,n:e.p.reduce((a,m)=>a+(alvo.includes(m)?R[m]/100:0),0)+e.s.reduce((a,m)=>a+(alvo.includes(m)?.3*R[m]/100:0),0)+gosto(e.id)*.6-(e.tec-1)*.4+(feitos.has(e.id)?.15:0)+(e.tp==='p'?-.3:0)})).sort((a,b)=>b.n-a.n);
 const V=[];for(const m of alvo)for(const c of C.filter(c=>c.e.p.includes(m)).slice(0,2))if(!V.includes(c)&&V.length<20)V.push(c);for(const c of C)if(V.length<20&&!V.includes(c))V.push(c);
 if(!V.length)return{vazio:1};
 const n=V.length,K=Object.keys(MU),M=K.length,w=new Float32Array(n*M),pr=new Uint8Array(n*M),mv=V.map(c=>c.e.mov);
 V.forEach((c,i)=>K.forEach((m,j)=>{if(c.e.p.includes(m)){w[i*M+j]=3;pr[i*M+j]=1}else if(c.e.s.includes(m))w[i*M+j]=1.5}));
 const A=K.map(m=>alvo.includes(m)),falta=K.map(m=>Math.max(3,Math.min(9,MU[m][1]-W[m]))),prio=K.map(m=>m==='peito'||m==='abdomen'?1.3:1),fraco=K.map(m=>R[m]<50&&!forca);
 const cabe=Math.max(1,Math.floor(tempo()/8)),min=Math.min(n,cabe,ms.length<2?3:ms.length<3?4:5),max=Math.min(n,cabe,ms.length<2?4:7);
 let melhor=-1e9,quem=null,testadas=0;const idx=[],so=new Float32Array(M*(max+1)),pc=new Uint8Array(M*(max+1));
 const nota=k=>{let s=0;const b=k*M;for(let j=0;j<M;j++){const v=so[b+j];if(A[j]){if(pc[b+j])s+=10*prio[j];const f=falta[j];s+=6*prio[j]*Math.min(v,f)/f;if(v>f)s-=(v-f)*.8}else if(v)s-=fraco[j]?v*1.5:v*.1}
  for(let a=0;a<k;a++){s+=V[idx[a]].n*1.2;for(let c=0;c<a;c++)if(mv[idx[a]]===mv[idx[c]])s-=5}return s-k*.6};
 const vai=(ini,k)=>{if(k>=min){testadas++;const s=nota(k);if(s>melhor){melhor=s;quem=idx.slice(0,k)}}if(k===max)return;
  for(let i=ini;i<n;i++){idx[k]=i;const a=k*M,b=a+M,c=i*M;for(let j=0;j<M;j++){so[b+j]=so[a+j]+w[c+j];pc[b+j]=pc[a+j]|pr[c+j]}vai(i+1,k+1)}};
 vai(0,0);
 const fim=['abdomen','lombar','panturrilha','antebraco'],ord=e=>(fim.includes(e.p[0])?10:0)+ms.indexOf(e.p.find(m=>ms.includes(m)))-(e.p.length+e.s.length)*.9;
 return{ex:quem.map(i=>V[i].e).sort((a,b)=>ord(a)-ord(b)).map(e=>e.id),testadas,fora:ms.filter(m=>!alvo.includes(m))}}
window.__treino={gera,recupera,meta,semana,EX,MAQ,MU};
/* ---------- fotos: vêm do repositório privado (ou do HD) uma vez e ficam no aparelho ---------- */
let FT=null,ftEst='';const bd=()=>new Promise((ok,no)=>{const q=indexedDB.open('itin_treino',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const dono=()=>{try{return !!localStorage.getItem('itinerario_gh_chave')}catch(e){return false}};
const PRIV='https://api.github.com/repos/rebliug/itinerario-privado/contents/treino/fotos.json',GHR='https://github.com/settings/tokens/new?scopes=gist,repo&description=Itiner%C3%A1rio%20CACD&default_expires_at=none';
let semAcesso=false;
async function doRepo(){const k=(localStorage.getItem('itinerario_gh_chave')||'').trim();
 const r=await fetch(PRIV,{headers:{Accept:'application/vnd.github.raw+json',Authorization:'Bearer '+k},cache:'no-store'});
 if(r.status===401||r.status===403||r.status===404){semAcesso=true;throw new Error('sem acesso')}if(!r.ok)throw new Error('O GitHub não entregou as fotos.');
 const j=await r.json();if(!j||!j.m||!j.w)throw new Error('As fotos ainda não foram enviadas ao GitHub.');semAcesso=false;return j}
async function fotos(rede){if(!dono())return;if(!FT&&!rede)try{const b=await bd();FT=await new Promise(ok=>{const q=b.transaction('f').objectStore('f').get('fotos');q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)});b.close()}catch(e){}
 if(FT&&!rede){desenha();return}if(!rede&&ftEst)return;ftEst='Buscando as fotos…';if(rede)desenha();
 let j=null,erro='';try{j=await doRepo()}catch(e){erro=e.message}
 if(!j&&window.__hdArquivo)try{j=await(await __hdArquivo('Itinerario/treino_fotos.json')).json();erro=''}catch(e){if(!semAcesso)erro=e.message||erro}
 if(j){FT=j;ftEst='ok';try{const b=await bd();b.transaction('f','readwrite').objectStore('f').put(j,'fotos');b.close()}catch(e){}}
 else ftEst=semAcesso?'A sua chave do GitHub não abre o repositório das fotos. Crie uma chave com acesso a repositórios e troque em Conta.':(erro||'Não consegui buscar as fotos.');
 desenha()}
const foto=e=>{const c=e.mq?MAQ[e.mq][1][linhaDe(e.mq)||LINHAS.find(l=>MAQ[e.mq][1][l])]:'',f=FT&&(FT.w[e.id]||FT.m[c]);
 return f?`<img class="tr-f" src="${f.i||f}" alt="" loading="lazy"${f.a?` title="Ilustração: ${es(f.a)}, wger, ${es(f.l)}"`:''}>`:`<span class="tr-f tr-sem">${ic('halter')}</span>`};
/* ---------- boneco ---------- */
const FR={peito:'M2 84Q20 75 35 84Q38 103 25 111Q9 114 2 106Z',ombant:'M34 78Q45 76 47 88Q46 99 38 101Q38 88 34 78Z',omblat:'M47 79Q57 84 56 99Q52 103 48 102Q50 90 47 79Z',biceps:'M46 104Q58 103 59 118Q60 138 54 143Q46 138 45 122Z',antebraco:'M53 147Q64 144 67 160Q70 180 66 194L60 194Q53 172 53 147Z',abdomen:'M1 113Q12 118 17 116L16 176Q9 190 1 192Z',abdutores:'M29 176Q38 184 37 206Q33 208 30 200Z',quadriceps:'M10 202Q22 190 31 206Q37 246 25 288Q19 293 14 287Q12 244 10 202Z',adutores:'M1 200L8 206Q11 238 8 262Q2 240 1 200Z',panturrilha:'M12 306Q24 300 27 320Q26 346 18 364L13 364Q9 332 12 306Z'};
const TR={trapezio:'M0 62L8 68L31 79Q20 96 10 122L0 136Z',ombpos:'M34 80Q50 76 55 93Q53 102 45 102Q40 90 34 80Z',triceps:'M46 104Q58 102 60 120Q60 139 54 143Q46 138 45 122Z',antebraco:FR.antebraco,costas:'M32 92Q38 104 36 122Q30 146 22 156L3 158L2 139L13 124Q24 104 32 92Z',lombar:'M1 160L22 158L23 180L1 184Z',gluteos:'M1 187Q24 178 32 196Q35 218 22 224L3 224Z',posterior:'M4 228L31 224Q35 256 25 288Q19 293 13 287Q5 258 4 228Z',panturrilha:'M9 304Q22 294 28 316Q28 342 19 362L13 362Q7 330 9 304Z'};
const CORPO='M0 58L9 60Q12 68 34 76Q57 78 58 100Q64 124 68 150Q74 182 71 208Q66 218 61 208L48 146L41 118L31 160Q40 190 38 216Q36 262 28 296Q32 326 21 372Q30 380 30 385L9 385L8 330L6 296Q4 250 0 214Z';
const lado=(G,x,R,sel,t)=>`<g transform="translate(${x} 0)" aria-label="${t}">${[1,-1].map(s=>`<g transform="scale(${s} 1)"><path class="tr-c" d="${CORPO}"/>${Object.entries(G).map(([m,d])=>`<path class="tr-m${sel.includes(m)?' on':''}" data-m="${m}" d="${d}" style="--k:${R[m]>0?corP(R[m]):'var(--line)'};--r:${35+Math.min(100,R[m])*.65}%"><title>${MU[m][0]}: ${R[m]}%</title></path>`).join('')}</g>`).join('')}<ellipse class="tr-c" cx="0" cy="40" rx="15" ry="19"/></g>`;
/* uma escala para todo o Treino: 85% ou mais = verde, 60 a 84 = amarelo, abaixo = vermelho */
const corP=v=>v>=85?'var(--ok)':v>=60?'#c9a227':'#c0533d',corH=v=>v>=85?'#2f9e44':v>=60?'#c9a227':'#c0533d';
const boneco=(R,sel)=>`<svg class="tr-b" viewBox="0 14 330 376" role="img" aria-label="Recuperação de cada músculo">${lado(FR,82,R,sel,'Frente')}${lado(TR,248,R,sel,'Costas')}</svg>`;
/* ---------- telas ---------- */
let aba='inicio',escolhendo=false,vsub='geral',per='3m',grf='dur',bib='rotinas',bBusca='',sel=null,aviso='',troca='',verEx='',ajBusca='';
const cols=()=>({...PRONTAS,...Object.fromEntries(Object.entries(S.trp||{}).filter(([k,x])=>k.startsWith('c:')&&x.v).map(([k,x])=>[x.v.n,x.v.m]))});
const hoje=()=>{const h=P('hoje',null);return h&&h.ex&&Date.now()-h.d<18*H36?h:null};
const sHoje=(id,L)=>L.filter(s=>s.e===id&&s.d>=(hoje()||{d:0}).d);
const txtS=s=>`${+s.kg?n1(s.kg)+' kg × ':''}${es(s.r)}${s.e==='prancha'?' s':''}`;
/* animação do movimento: duas imagens do banco livre alternando (início e fim) */
const INF=()=>window.__trInfo||{},anim=(id,g)=>{const f=INF()[id];if(!f||f.i.length<2)return '';return `<span class="tr-an${g?' g':''}" role="img" aria-label="Animação do movimento"><img src="fotos/exercicios/${f.i[0]}" alt="" loading="lazy" decoding="async"><img src="fotos/exercicios/${f.i[1]}" alt="" loading="lazy" decoding="async"></span>`};
const NS={};/* séries a mais pedidas hoje, por exercício (o padrão é 3) */
const alvoS=id=>3+(NS[id]||0);
/* corpo em 3D (Écorché, CC BY-SA 4.0): só baixa o modelo quando você pede */
function ver3d(qual){let cores={},tit='Músculos';
 if(qual.startsWith('ex:')){const e=PE[qual.slice(3)];if(!e)return;tit=e.pt;e.p.forEach(m=>cores[m]='#d9480f');e.s.forEach(m=>{if(!cores[m])cores[m]='#f5a524'})}
 else{tit='Esta semana';const W=semana(series());for(const m in MU){const f=Math.min(1,W[m]/MU[m][1]);if(f>0)cores[m]=corH(f*100)}}
 const j=document.createElement('div');j.className='tr-dj tr-3d';j.setAttribute('role','dialog');j.setAttribute('aria-label',tit+' em 3D');
 j.innerHTML=`<div class="tr-dc card"><button class="b tr-x" data-x="1" aria-label="Fechar">✕</button><h2>${es(tit)}</h2><div class="tr-3dv"><p class="tr-3dl">Carregando o corpo em 3D…</p></div>
 <div class="tr-3db"><button class="b" data-vira="1">↻ Frente / costas</button><span class="sub">Arraste para girar, pinça ou roda do mouse para aproximar.</span></div>
 <p class="tr-3dc">${qual.startsWith('ex:')?'<i style="background:#d9480f"></i> principal <i style="background:#f5a524"></i> ajuda':'<i style="background:#c0533d"></i> pouco <i style="background:#c9a227"></i> mais da metade <i style="background:#2f9e44"></i> meta da semana (100%)'}</p>
 <p class="sub">Modelo 3D: Écorché (github.com/Charleeh/ecorche), CC BY-SA 4.0, feito a partir de BodyParts3D (© Database Center for Life Science, CC BY 4.0) e Z-Anatomy (Gauthier Kervyn, CC BY-SA 4.0). Desenho com three.js (MIT).</p></div>`;
 document.body.appendChild(j);let v=null;const fecha=()=>{v&&v.fecha();j.remove();removeEventListener('keydown',esc,true)},esc=ev=>{if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();fecha()}};addEventListener('keydown',esc,true);
 j.onclick=ev=>{if(ev.target===j||ev.target.closest('[data-x]'))fecha();else if(ev.target.closest('[data-vira]'))v&&v.vira()};
 const box=j.querySelector('.tr-3dv'),escuro=matchMedia('(prefers-color-scheme: dark)').matches&&document.documentElement.dataset.tema!=='claro'||document.documentElement.dataset.tema==='escuro';
 import(new URL('sistema/corpo3d.js',location.href).href).then(M=>M.abre(box,{url:new URL('fotos/modelo/ecorche.meshopt.glb',location.href).href,cores,escuro,aoCarregar:()=>{const l=box.querySelector('.tr-3dl');l&&l.remove()}})).then(x=>{if(j.isConnected)v=x;else x&&x.fecha()}).catch(()=>{const l=box.querySelector('.tr-3dl');if(l)l.textContent='Não consegui abrir o 3D neste aparelho agora. Confira a internet e tente de novo.'})}
/* 1RM estimado (fórmula de Epley), pela melhor parte da série */
const rm1=(kg,rs)=>{kg=+kg||0;const r=Math.max(0,...(Array.isArray(rs)?rs:[rs]).map(Number));return kg&&r?Math.round(kg*(1+Math.min(r,12)/30)*10)/10:0};
/* aviso rápido (recorde etc.) */
function brinde(t){let b=document.getElementById('trBrinde');if(!b){b=document.createElement('div');b.id='trBrinde';b.setAttribute('role','status');document.body.appendChild(b)}b.textContent=t;b.classList.add('on');clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove('on'),4200)}
/* cronômetro de descanso entre séries: barra embaixo, com −15 s, +15 s e Pular; apita e vibra no fim */
let dsT=null;
function descansa(seg){if(!seg){paraDesc();return}const fim=Date.now()+seg*1000;try{sessionStorage.setItem('tr_desc',JSON.stringify({fim,tot:seg}))}catch(e){}mostraDesc()}
function paraDesc(){try{sessionStorage.removeItem('tr_desc')}catch(e){}clearInterval(dsT);dsT=null;const b=document.getElementById('trDesc');b&&b.remove()}
function apito(){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=880;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.001,a.currentTime);g.gain.exponentialRampToValueAtTime(.4,a.currentTime+.02);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.6);o.start();o.stop(a.currentTime+.65);setTimeout(()=>a.close(),900)}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
function mostraDesc(){let D;try{D=JSON.parse(sessionStorage.getItem('tr_desc')||'null')}catch(e){}if(!D)return;let b=document.getElementById('trDesc');
 if(!b){b=document.createElement('div');b.id='trDesc';b.setAttribute('role','timer');b.innerHTML='<i></i><span class="ds-t"></span><span class="ds-n">descansando</span><button type="button" data-ds="-15" aria-label="Menos 15 segundos">−15</button><button type="button" data-ds="15" aria-label="Mais 15 segundos">+15</button><button type="button" data-ds="0" class="p">Pular</button>';document.body.appendChild(b);
  b.onclick=e=>{const k=e.target.closest('[data-ds]');if(!k)return;const v=+k.dataset.ds;if(!v){paraDesc();return}let X;try{X=JSON.parse(sessionStorage.getItem('tr_desc'))}catch(_){}if(!X)return;X.fim=Math.max(Date.now()+1000,X.fim+v*1000);X.tot=Math.max(X.tot,Math.round((X.fim-Date.now())/1000));sessionStorage.setItem('tr_desc',JSON.stringify(X));tic()}}
 const tic=()=>{let X;try{X=JSON.parse(sessionStorage.getItem('tr_desc')||'null')}catch(e){}if(!X||!b.isConnected){clearInterval(dsT);return}const r=Math.max(0,Math.round((X.fim-Date.now())/1000));
  b.querySelector('.ds-t').textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0');b.style.setProperty('--p',(1-r/X.tot).toFixed(3));
  if(r<=0&&!b.classList.contains('fim')){b.classList.add('fim');b.querySelector('.ds-n').textContent='hora da próxima série';apito();setTimeout(()=>{if(b.classList.contains('fim'))paraDesc()},6000)}};
 clearInterval(dsT);dsT=setInterval(tic,250);tic()}
setTimeout(mostraDesc,0);
/* resumo ao terminar o treino */
function resumoFim(){const L=series(),u=sessoes(L).find(z=>z.d===dia(Date.now()));if(!u)return;const rec=recordes(u,L);
 const melhor=id=>{const A=u.a.filter(s=>s.e===id);return A.reduce((m,s)=>rm1(s.kg,reps(s.r))>rm1(m.kg,reps(m.r))?s:m,A[0])};
 const j=document.createElement('div');j.className='tr-dj';j.setAttribute('role','dialog');j.setAttribute('aria-label','Resumo do treino');
 j.innerHTML=`<div class="tr-dc card tr-fimc"><button class="b tr-x" data-x="1" aria-label="Fechar">✕</button><p class="tr-fimi">${rec?'🏆':'💪'}</p><h2>Treino concluído!</h2><p class="sub">${nomeDia(u.d)} · ${br(u.d)}</p>
 <div class="tr-rec"><div><small>Duração</small><b>${hm2(u.dur)}</b></div><div><small>Volume</small><b>${kgT(u.vol)}</b></div><div><small>Séries</small><b>${u.n}</b></div><div><small>Recordes</small><b>${rec}</b></div></div>
 <h3>Exercícios</h3><ul class="tr-hi">${u.ex.map(id=>{const A=u.a.filter(s=>s.e===id),m=melhor(id);return `<li><b>${es(PE[id].pt)}</b> ${pl(A.length,'série','séries')} · melhor ${txtS(m)}</li>`}).join('')}</ul>
 <p class="sub">Semana: ${pl(fatia(sessoes(L),domingo(Date.now()),domingo(Date.now())+SEM).n,'treino','treinos')} · sequência de ${pl(sequencia(sessoes(L)),'semana','semanas')}</p><p><button class="b p" data-x="1">Fechar</button></p></div>`;
 const fecha=()=>{j.remove();removeEventListener('keydown',esc,true)},esc=ev=>{if(ev.key==='Escape'){ev.preventDefault();fecha()}};
 j.onclick=ev=>{if(ev.target===j||ev.target.closest('[data-x]'))fecha()};addEventListener('keydown',esc,true);document.body.appendChild(j)}
/* peso do corpo e medidas: cada registro é uma chave 'm:<hora>' (junta entre aparelhos como o resto) */
const MED=[['peso','Peso','kg'],['gord','Gordura','%'],['cint','Cintura','cm'],['peit','Peito','cm'],['braco','Braço','cm'],['coxa','Coxa','cm'],['pant','Panturrilha','cm']];
const medidas=()=>Object.entries(S.trp||{}).filter(([k,x])=>k.startsWith('m:')&&x&&x.v&&typeof x.v==='object').map(([k,x])=>({k,...x.v})).sort((a,b)=>a.d-b.d);
function curva(A,un){if(A.length<2)return '';const W=640,Al=170,v=A.map(a=>a[1]),mi=Math.min(...v),ma=Math.max(...v),f=(ma-mi)||1,x=i=>46+i*(W-100)/(A.length-1),y=n=>Al-30-(n-mi)/f*(Al-64);
 return `<svg class="tr-gr" viewBox="0 0 ${W} ${Al}" role="img"><polyline points="${A.map((a,i)=>x(i)+','+y(a[1])).join(' ')}"/>${A.map((a,i)=>`<circle cx="${x(i)}" cy="${y(a[1])}" r="4"><title>${br(dia(a[0]))}: ${n1(a[1])} ${un}</title></circle>`).join('')}<text x="${x(0)}" y="${Al-6}">${br(dia(A[0][0]))}</text><text x="${x(A.length-1)}" y="${Al-6}" text-anchor="end">${br(dia(A[A.length-1][0]))}</text><text x="34" y="${y(ma)+4}" text-anchor="end">${n1(ma)}</text><text x="34" y="${y(mi)+4}" text-anchor="end">${n1(mi)}</text></svg>`}
function corpoAba(){const M=medidas(),ult=k=>{for(let i=M.length-1;i>=0;i--)if(isFinite(M[i][k]))return M[i];return null},pri=k=>M.find(m=>isFinite(m[k]));
 const P1=M.filter(m=>isFinite(m.peso)).map(m=>[m.d,m.peso]);
 return `<div class="card"><h3>Novo registro</h3><form class="tr-medf">${MED.map(([k,n,u])=>`<label>${n} (${u})<input name="${k}" inputmode="decimal" autocomplete="off" placeholder="${(ult(k)||{})[k]!==undefined?n1(ult(k)[k]):''}"></label>`).join('')}<button class="b p">Guardar</button></form><p class="sub">Preencha só o que mediu hoje.</p></div>
 <div class="card"><h3>Peso</h3>${P1.length?`<p class="tr-big">${n1(P1[P1.length-1][1])} kg</p>${P1.length>1?`<p class="sub">${(P1[P1.length-1][1]-P1[0][1]>=0?'+':'')+n1(P1[P1.length-1][1]-P1[0][1])} kg desde ${br(dia(P1[0][0]))}</p>`:''}${curva(P1,'kg')}`:'<p class="sub">Nenhum peso guardado ainda.</p>'}</div>
 <div class="card"><h3>Medidas</h3><div class="tr-rec">${MED.slice(1).map(([k,n,u])=>{const a=ult(k),b=pri(k);return `<div><small>${n}</small><b>${a?n1(a[k])+' '+u:'—'}</b>${a&&b&&a!==b?`<small>${(a[k]-b[k]>=0?'+':'')+n1(a[k]-b[k])} ${u}</small>`:''}</div>`}).join('')}</div></div>
 ${M.length?`<div class="card"><h3>Registros</h3><ul class="tr-hi">${M.slice().reverse().slice(0,20).map(m=>`<li><b>${br(dia(m.d))}</b> ${MED.filter(([k])=>isFinite(m[k])).map(([k,n,u])=>`${n} ${n1(m[k])} ${u}`).join(' · ')} <button class="chip" data-dm="${m.k}" title="Apagar este registro">✕</button></li>`).join('')}</ul></div>`:''}`}
/* vídeo do YouTube: só carrega o player quando toca na capa (mais leve) */
const ytBox=(id,e)=>{const v=(window.__trYt||{})[id],q='https://www.youtube.com/results?search_query='+encodeURIComponent(e.en+' form');if(!v)return `<p class="sub"><a href="${q}" target="_blank" rel="noopener">🎥 Ver vídeos deste exercício no YouTube</a></p>`;
 return `<h3>Vídeo do movimento</h3><button type="button" class="tr-ytc" data-yt="${v[0]}" aria-label="Tocar o vídeo"><img src="https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg" alt="" loading="lazy"><span>▶</span></button><p class="sub">${es(v[1])} · sem som, repetindo · <a href="${q}" target="_blank" rel="noopener">outros vídeos</a></p>`};
function detalhe(id){const e=PE[id];if(!e)return;const L=series(),M=L.filter(s=>s.e===id),f=INF()[id]||{},D={};for(const s of M){(D[dia(s.d)]=D[dia(s.d)]||[]).push(s)}
 const dias=Object.entries(D).sort((a,b)=>a[0]<b[0]?1:-1),kmax=M.length?Math.max(...M.map(s=>+s.kg||0)):0,rmax=M.length?Math.max(...M.map(s=>reps(s.r).reduce((a,b)=>a+b,0))):0,vol=M.reduce((a,s)=>a+(+s.kg||0)*reps(s.r).reduce((x,y)=>x+y,0),0);
 const j=document.createElement('div');j.className='tr-dj';j.setAttribute('role','dialog');j.setAttribute('aria-label',e.pt);
 j.innerHTML=`<div class="tr-dc card"><button class="b tr-x" data-x="1" aria-label="Fechar">✕</button><div class="tr-dt"><div>${anim(id,1)||foto(e)}${anim(id)&&FT?'<p class="sub" style="margin:8px 0 4px">Aparelho na sua academia</p>'+foto(e):''}</div><div><h2>${nomeEx(e)}</h2><p><b>Principal:</b> ${e.p.map(m=>MU[m][0]).join(', ')}${e.s.length?`<br><b>Ajuda:</b> ${e.s.map(m=>MU[m][0]).join(', ')}`:''}</p>
 <div class="tr-rec"><div><small>Maior carga</small><b>${kmax?n1(kmax)+' kg':'—'}</b></div><div><small>Mais repetições</small><b>${rmax||'—'}</b></div><div><small>Séries feitas</small><b>${M.length}</b></div><div><small>1RM estimado</small><b>${M.length&&e.tp!=='p'?n1(Math.max(...M.map(s=>rm1(s.kg,reps(s.r)))))+' kg':'—'}</b></div><div><small>Volume total</small><b>${vol?Math.round(vol).toLocaleString('pt-BR')+' kg':'—'}</b></div></div></div></div>
 <p><button class="b" data-3d="ex:${id}">🧍 Ver os músculos em 3D</button></p>
 ${ytBox(id,e)}
 ${linha(id,L)?`<h3>Evolução da carga</h3>${linha(id,L)}`:''}
 <h3>Histórico</h3>${dias.length?`<ul class="tr-hi">${dias.slice(0,12).map(([d,a])=>`<li><b>${br(d)}</b> ${a.sort((x,y)=>x.d-y.d).map(txtS).join(' · ')}</li>`).join('')}</ul>`:'<p class="sub">Você ainda não fez este exercício.</p>'}
 ${f.c&&f.c.length?`<h3>Como fazer</h3><ol class="tr-cf">${f.c.map(x=>`<li>${es(x)}</li>`).join('')}</ol><p class="sub">Passo a passo em inglês, do banco livre free-exercise-db.</p>`:''}</div>`;
 const fecha=()=>{j.remove();removeEventListener('keydown',esc,true)},esc=ev=>{if(ev.key==='Escape'){ev.preventDefault();fecha()}};
 j.onclick=ev=>{const t3=ev.target.closest('[data-3d]');if(t3){ver3d(t3.dataset['3d']);return}const y=ev.target.closest('[data-yt]');if(y){const v=y.dataset.yt;y.outerHTML=`<div class="tr-ytf"><iframe src="https://www.youtube-nocookie.com/embed/${v}?autoplay=1&mute=1&loop=1&playlist=${v}&playsinline=1&rel=0&modestbranding=1" title="Vídeo do movimento" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;return}if(ev.target===j||ev.target.closest('[data-x]'))fecha()};addEventListener('keydown',esc,true);document.body.appendChild(j);j.querySelector('.tr-x').focus()}
/* ---------- sessões (um dia = um treino), semanas e sequência ---------- */
const sessoes=(L=series())=>{const D={};for(const s of L){const k=dia(s.d);(D[k]=D[k]||[]).push(s)}return Object.entries(D).sort((a,b)=>a[0]<b[0]?-1:1).map(([d,a])=>{const vol=a.reduce((x,s)=>x+(+s.kg||0)*reps(s.r).reduce((p,q)=>p+q,0),0),ex=[...new Set(a.map(s=>s.e))];return{d,a,ex,n:a.length,vol,dur:Math.max(10,Math.round((a[a.length-1].d-a[0].d)/6e4)+3),ini:a[0].d}})};
const domingo=t=>{const x=new Date(t);x.setHours(0,0,0,0);x.setDate(x.getDate()-x.getDay());return+x},SEM=7*864e5;
const sequencia=Ss=>{const W=new Set(Ss.map(z=>domingo(z.ini)));let w=domingo(Date.now());if(!W.has(w))w-=SEM;let n=0;while(W.has(w)){n++;w=domingo(w-SEM+36e5)}return n};
const hm2=m=>m>=60?Math.floor(m/60)+'h '+String(m%60).padStart(2,'0')+'m':m+'m',kgT=v=>Math.round(v).toLocaleString('pt-BR')+' kg';
const nomeDia=d=>{const x=new Date(d+'T12:00');return 'Treino de '+['domingo','segunda','terça','quarta','quinta','sexta','sábado'][x.getDay()]};
/* nome pelo horário em que começou, como no Lyfta */
const nomeHora=t=>{const h=new Date(t).getHours();return h<11?'Treino de manhã':h<14?'Treino na hora do almoço':h<17?'Treino à tarde':'Treino à noite'};
const quando=t=>new Date(t).toLocaleString('pt-BR',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
/* um treino como cartão: título, quando, duração, volume, recordes, exercícios e as séries */
const cartaoTreino=(z,L,aberto)=>`<article class="tr-fd"><header><i>${ic('halter')}</i><div><h3>${nomeHora(z.ini)}</h3><small>${quando(z.ini)}</small></div></header>
 <div class="tr-fk"><div><small>Duração</small><b>${hm2(z.dur)}</b></div><div><small>Volume</small><b>${kgT(z.vol)}</b></div><div><small>Recordes</small><b>${recordes(z,L)}</b></div></div>
 <div class="tr-mini">${z.ex.map(id=>{const n=z.a.filter(s=>s.e===id).length;return `<button type="button" data-ver="${id}">${miniA(id)}<span>${n} × ${es(PE[id].pt)}</span></button>`}).join('')}</div>
 <details${aberto?' open':''}><summary>Ver séries</summary>${z.ex.map(id=>`<div class="tr-fs"><b>${nomeEx(PE[id])}</b><ol>${z.a.filter(x=>x.e===id).map(x=>`<li><span>${txtS(x)}</span><button type="button" data-del="${x.k}" title="Apagar esta série" aria-label="Apagar esta série">✕</button></li>`).join('')}</ol></div>`).join('')}</details></article>`;
const recMedia=R=>{const v=Object.values(R);return Math.round(v.reduce((a,b)=>a+b,0)/v.length)};
const anel=(p,t)=>`<svg class="tr-anel" viewBox="0 0 80 80" role="img" aria-label="${t} ${p}%"><circle cx="40" cy="40" r="32" class="f"/><circle cx="40" cy="40" r="32" class="v" style="stroke:${corP(p)};stroke-dasharray:${(p/100*201).toFixed(1)} 201"/><text x="40" y="45" text-anchor="middle">${p}%</text></svg>`;
const fatia=(Ss,ini,fim)=>{const A=Ss.filter(z=>z.ini>=ini&&z.ini<fim);return{n:A.length,dur:A.reduce((a,z)=>a+z.dur,0),vol:A.reduce((a,z)=>a+z.vol,0)}};
const dif=(a,b,f)=>{const d=a-b;return d?`<small class="${d>0?'up':'dn'}">${d>0?'▲':'▼'} ${f(Math.abs(d))}</small>`:''};
function inicio(){const L=series(),Ss=sessoes(L),w=domingo(Date.now()),E=fatia(Ss,w,w+SEM),A=fatia(Ss,w-SEM,w),sq=sequencia(Ss),u=Ss[Ss.length-1];
 return `<h2 class="tr-dia">Início</h2><div class="card tr-res"><h3>Seu resumo semanal</h3><div class="tr-k"><div class="tr-fogo"><b>${sq}</b><small>${sq===1?'semana seguida':'semanas seguidas'}</small></div><div><b>${E.n}</b><small>Treinos</small>${dif(E.n,A.n,x=>x)}</div><div><b>${hm2(E.dur)}</b><small>Duração</small>${dif(E.dur,A.dur,hm2)}</div><div><b>${kgT(E.vol)}</b><small>Volume</small>${dif(E.vol,A.vol,kgT)}</div></div><p class="sub">Comparado com a semana passada.</p></div>
 <button type="button" class="card tr-op" data-inicia="1"><i>▶</i><span><b>Iniciar novo treino</b><small>${u?'O treino sai montado pela recuperação dos músculos':'Nenhum treino guardado ainda. Toque para montar o primeiro'}</small></span><em>›</em></button>
 ${Ss.length?`<h3 class="tr-fh">Seus treinos</h3>${Ss.slice().reverse().map(z=>cartaoTreino(z,L)).join('')}`:''}`}
/* recorde: série com mais carga que todas as anteriores daquele exercício */
const recordes=(u,L)=>{let n=0;for(const id of u.ex){const antes=L.filter(s=>s.e===id&&dia(s.d)<u.d).map(s=>+s.kg||0),hj=Math.max(...u.a.filter(s=>s.e===id).map(s=>+s.kg||0));if(antes.length&&hj>Math.max(...antes))n++}return n};
const miniA=id=>{const f=INF()[id];return f&&f.i[0]?`<img src="fotos/exercicios/${f.i[0]}" alt="" loading="lazy" decoding="async">`:`<i>${ic('halter')}</i>`};
const faixaSem=Ss=>{const w=domingo(Date.now()),D=new Set(Ss.map(z=>z.d)),h=dia(Date.now());return `<div class="tr-sem7">${'DSTQQSS'.split('').map((l,i)=>{const t=w+i*864e5+36e5,k=dia(t);return `<div class="${D.has(k)?'f':''}${k===h?' h':''}"><small>${k===h?'HOJE':l}</small><b>${new Date(t).getDate()}</b></div>`}).join('')}</div>`};
function treinoAba(){const L=series(),h=hoje();if(h)return emTreino(h,L);if(escolhendo)return `<button class="b tr-volta" data-esc="0">← Voltar</button>${escolher(L)}`;const Ss=sessoes(L),R=recupera(L),hj=Ss.find(z=>z.d===dia(Date.now()));
 return `<h2 class="tr-dia">${new Date().toLocaleDateString('pt-BR',{day:'numeric',month:'long'})}</h2>${faixaSem(Ss)}<h3>${hj?'Treino de hoje: '+pl(hj.n,'série','séries'):'Nenhum treino hoje'}</h3>
 <button type="button" class="card tr-op" data-esc="1"><i>▶</i><span><b>Iniciar novo treino</b><small>Escolha os músculos e o treino sai montado pela recuperação</small></span><em>›</em></button>
 <button type="button" class="card tr-op" data-ir="explorar"><i>${ic('bussola')}</i><span><b>Encontrar um plano</b><small>Programas prontos: peito, costas, perna e mais</small></span><em>›</em></button>
 <h3>Minhas análises</h3><div class="tr-an2"><div class="card">${anel(recMedia(R),'Recuperado')}<small>Recuperado</small></div><div class="card"><b class="tr-big">🔥 ${sequencia(Ss)}</b><small>${sequencia(Ss)===1?'Semana':'Semanas'}</small></div></div>
 <button class="b p tr-fab" data-esc="1">▶ Iniciar novo treino</button>`}
/* Explorar: programas prontos e todos os exercícios */
function explorar(){const C=cols();return `<h2 class="tr-dia">Explorar</h2><input class="tr-bq" type="search" data-t="bq" placeholder="Pesquisar exercícios" value="${es(bBusca)}">${bBusca?'':`<h3>Programas</h3><div class="tr-rot">${Object.entries(C).map(([n,ms])=>`<button type="button" class="card tr-prog" data-rot="${es(n)}"><b>${es(n)}</b><small>${ms.map(m=>MU[m][0]).join(', ')}</small><span>${pl(EX.filter(e=>e.p.some(m=>ms.includes(m))).length,'exercício','exercícios')}</span></button>`).join('')}</div><h3>Exercícios</h3>`}${(()=>{const q=bBusca.toLowerCase();return `<div class="tr-ex">${EX.filter(e=>!q||(e.pt+' '+e.en).toLowerCase().includes(q)).map(e=>`<button type="button" data-ver="${e.id}">${miniA(e.id)}<span><b>${es(e.pt)}</b><small>${es(e.en)} · ${e.p.map(m=>MU[m][0]).join(', ')}</small></span></button>`).join('')}</div>`})()}`}
function biblioteca(){const g=k=>`<button class="chip${bib===k[0]?' on':''}" data-bib="${k[0]}">${k[1]}</button>`;let h=`<h2 class="tr-dia">Sua biblioteca</h2><div class="chips tr-bb">${[['rotinas','Rotinas'],['exercicios','Exercícios'],['favoritos','Favoritos']].map(g).join('')}</div>`;
 if(bib==='rotinas'){const C=cols();h+=`<div class="tr-rot">${Object.entries(C).map(([n,ms])=>`<button type="button" class="card" data-rot="${es(n)}"><b>${es(n)}</b><small>${ms.map(m=>MU[m][0]).join(', ')}</small></button>`).join('')}</div><p class="sub">Para criar uma rotina, escolha os músculos na aba Treino e toque em “Guardar”.</p>`}
 else{const q=bBusca.toLowerCase(),L=EX.filter(e=>(bib!=='favoritos'||gosto(e.id)>0)&&(!q||(e.pt+' '+e.en).toLowerCase().includes(q)));
  h+=`${bib==='exercicios'?`<input class="tr-bq" type="search" data-t="bq" placeholder="Procurar exercício" value="${es(bBusca)}">`:''}<div class="tr-ex">${L.map(e=>`<button type="button" data-ver="${e.id}">${miniA(e.id)}<span><b>${es(e.pt)}</b><small>${es(e.en)} · ${e.p.map(m=>MU[m][0]).join(', ')}</small></span></button>`).join('')||'<p class="sub">Nenhum ainda. Marque “Mais” num exercício para ele virar favorito.</p>'}</div>`}
 return h}
/* ---------- Você: gráfico, recuperação, mapa da semana, calendário e radar ---------- */
const GRUPOS=[['Peito',['peito']],['Costas',['costas','lombar']],['Ombros',['ombant','omblat','ombpos']],['Trapézio',['trapezio']],['Bíceps',['biceps','antebraco']],['Tríceps',['triceps']],['Abdômen',['abdomen']],['Coxas',['quadriceps','posterior','adutores','abdutores']],['Glúteos',['gluteos']],['Panturrilha',['panturrilha']]];
function grafico(Ss){const nW={'3m':13,'6m':26,ano:52}[per]||Math.max(4,Math.ceil((Date.now()-(Ss[0]?Ss[0].ini:Date.now()))/SEM)+1),w0=domingo(Date.now())-(nW-1)*SEM,V=Array.from({length:nW},(_,i)=>{const f=fatia(Ss,w0+i*SEM,w0+(i+1)*SEM);return grf==='vol'?f.vol:grf==='n'?f.n:f.dur}),mx=Math.max(1,...V),W=640,H=180,x=i=>30+i*(W-60)/Math.max(1,nW-1),y=v=>H-24-v/mx*(H-48),fm=v=>grf==='vol'?kgT(v):grf==='n'?String(v):hm2(v);
 return `<div class="tr-per">${[['3m','3 m'],['6m','6 m'],['ano','Ano'],['todos','Todos']].map(([k,t])=>`<button class="${per===k?'on':''}" data-per="${k}">${t}</button>`).join('')}</div><p class="sub">Esta semana</p><b class="tr-big">${fm(V[V.length-1])}</b>
 <svg class="tr-gw" viewBox="0 0 ${W} ${H}" role="img" aria-label="Por semana"><line x1="30" x2="${W-30}" y1="${y(mx)}" y2="${y(mx)}"/><line x1="30" x2="${W-30}" y1="${y(0)}" y2="${y(0)}"/><text x="${W-28}" y="${y(mx)+4}">${fm(mx)}</text><path class="ar" d="M${x(0)},${y(0)} ${V.map((v,i)=>'L'+x(i)+','+y(v)).join(' ')} L${x(nW-1)},${y(0)}Z"/><polyline points="${V.map((v,i)=>x(i)+','+y(v)).join(' ')}"/>${V.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3"><title>${fm(v)}</title></circle>`).join('')}</svg>
 <div class="tr-per s">${[['dur','Duração'],['vol','Volume'],['n','Treinos']].map(([k,t])=>`<button class="${grf===k?'on':''}" data-grf="${k}">${t}</button>`).join('')}</div>`}
function calendario(Ss){const n=new Date(),a=n.getFullYear(),m=n.getMonth(),p=new Date(a,m,1),D=new Set(Ss.map(z=>z.d)),h=dia(Date.now()),ini=new Date(a,m,1-p.getDay()),sem=[];
 for(let w=0;w<6;w++){const d=[];for(let i=0;i<7;i++){const t=new Date(ini);t.setDate(ini.getDate()+w*7+i);d.push(t)}if(w>0&&d[0].getMonth()!==m)break;sem.push(d)}
 return `<h3>${n.toLocaleDateString('pt-BR',{month:'long',year:'numeric'}).replace(/^./,c=>c.toUpperCase())}</h3><div class="tr-cal"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span><span></span>${sem.map(d=>d.map(t=>{const k=dia(+t);return `<span class="${t.getMonth()!==m?'fo':''}${D.has(k)?' f':''}${k===h?' h':''}">${t.getDate()}</span>`}).join('')+`<span class="ok">${d.some(t=>D.has(dia(+t)))?'✓':''}</span>`).join('')}</div><p class="sub">Sua sequência: <b>${pl(sequencia(Ss),'semana','semanas')}</b></p>`}
function radar(L){const t0=Date.now()-30*864e5,V=GRUPOS.map(([,ms])=>L.filter(s=>s.d>=t0).reduce((a,s)=>{const e=PE[s.e];return a+(e.p.some(m=>ms.includes(m))?1:e.s.some(m=>ms.includes(m))?.5:0)},0)),mx=Math.max(1,...V),N=V.length,c=150,r=110,pt=(i,f)=>{const a=-Math.PI/2+i*2*Math.PI/N;return[c+Math.cos(a)*r*f,c+Math.sin(a)*r*f]};
 return `<svg class="tr-rad" viewBox="0 0 300 300" role="img" aria-label="Distribuição muscular">${[.25,.5,.75,1].map(f=>`<polygon class="g" points="${V.map((_,i)=>pt(i,f).join(',')).join(' ')}"/>`).join('')}${V.map((_,i)=>`<line class="g" x1="${c}" y1="${c}" x2="${pt(i,1)[0]}" y2="${pt(i,1)[1]}"/>`).join('')}
 <polygon class="v" points="${V.map((v,i)=>pt(i,v/mx).join(',')).join(' ')}"/>${GRUPOS.map(([n],i)=>{const[x,y]=pt(i,1.17);return `<text x="${x}" y="${y+4}" text-anchor="middle">${n}<title>${n}: ${n1(V[i])} séries em 30 dias</title></text>`}).join('')}</svg>`}
function voce(){const t=`<div class="tr-vh"><h2 class="tr-dia">Você</h2><button class="b" data-ir="ajustes" aria-label="Ajustes">${ic('engrenagem')||'⚙'} Ajustes</button></div><div class="tr-vt">${[['geral','Visão geral'],['exercicios','Exercícios'],['corpo','Corpo'],['historico','Histórico']].map(([k,n])=>`<button class="${vsub===k?'on':''}" data-vsub="${k}">${n}</button>`).join('')}</div>`;
 if(vsub==='historico')return t+historico();
 if(vsub==='corpo')return t+corpoAba();
 if(vsub==='exercicios'){const L=series(),us=[...new Set(L.map(s=>s.e).reverse())];return t+(us.length?`<div class="tr-ex">${us.map(id=>{const M=L.filter(s=>s.e===id);return `<button type="button" data-ver="${id}">${miniA(id)}<span><b>${es(PE[id].pt)}</b><small>${pl(M.length,'série','séries')} · maior carga ${n1(Math.max(...M.map(s=>+s.kg||0)))} kg</small></span></button>`}).join('')}</div>`:'<div class="card"><p>Nenhum exercício feito ainda.</p></div>')}
 return t+voceGeral()}
function voceGeral(){const L=series(),Ss=sessoes(L),R=recupera(L),W=semana(L),Wp=Object.fromEntries(Object.keys(MU).map(m=>[m,Math.min(100,Math.round(W[m]/Math.max(1,MU[m][1])*100))]));
 return `<div class="card">${grafico(Ss)}</div>
 <div class="card"><div class="tr-ut"><div><h3>Recuperação muscular</h3><p class="sub">Quais músculos estão prontos para treinar</p></div>${anel(recMedia(R),'Recuperado')}</div><div class="tr-rg">${GRUPOS.map(([n,ms])=>{const v=Math.round(ms.reduce((a,m)=>a+R[m],0)/ms.length);return `<div><small>${n}</small><b style="--c:${corP(v)}">${v}%</b></div>`}).join('')}</div></div>
 <div class="card tr-vs"><div class="tr-vh"><h3>Esta semana</h3><button class="b" data-3d="semana">🧍 Girar em 3D</button></div><p class="sub">Quais músculos você treinou (mais forte = mais perto da meta da semana)</p>${boneco(Wp,[])}</div>
 <div class="card">${calendario(Ss)}</div>
 <div class="card"><h3>Distribuição muscular</h3><p class="sub">Séries por grupo nos últimos 30 dias</p>${radar(L)}</div>`}
function treinar(){const L=series(),h=hoje();return h?emTreino(h,L):escolher(L)}
function escolher(L){const R=recupera(L);if(!sel)sel=[...PRONTAS.Peito];const igual=m=>m.length===sel.length&&m.every(x=>sel.includes(x));
 return `<div class="chips tr-col">${Object.entries(cols()).map(([n,m])=>`<button class="chip${igual(m)?' on':''}" data-col="${es(n)}">${es(n)}</button>`).join('')}<button class="chip" data-a="guarda" title="Guardar esta escolha">＋ Coleção</button></div>
 <div class="tr-2"><div class="card">${boneco(R,sel)}</div><div class="card tr-mus">${Object.entries(MU).map(([m,[n]])=>`<button data-m="${m}" aria-pressed="${sel.includes(m)}"><span>${n}</span><i><b style="width:${R[m]}%;background:${corP(R[m])}"></b></i><small>${R[m]}%</small></button>`).join('')}</div></div>
 <div class="tr-vai"><button class="b p" data-a="gera">${ic('halter')} Montar treino</button><label>Tempo <select data-t="tempo">${[40,50,60,75,90].map(t=>`<option${t===tempo()?' selected':''} value="${t}">${t} min</option>`).join('')}</select></label></div>${aviso}`}
function emTreino(h,L){return `<div class="tr-topo"><b>${pl(h.ex.length,'exercício','exercícios')}, cerca de ${h.ex.length*8} min</b><button class="b" data-a="outro">Outro treino</button><button class="b p" data-a="fim">Terminar</button></div>${aviso}
 <div class="tr-l">${h.ex.map((id,i)=>{const e=PE[id];if(!e)return '';const u=ultima(id,L),t=meta(e,u),F=sHoje(id,L),g=gosto(id),ult=F[F.length-1],kg=ult?ult.kg:t.kg;
 const n=alvoS(id),fal=Math.max(0,n-F.length),pl0=t.kg===null?'8 a 12':`${t.kg?n1(t.kg)+' kg × ':''}${t.r}${id==='prancha'?' s':''}`;
 return `<section class="card tr-e${F.length>=n?' ok':''}" data-e="${id}"><button type="button" class="tr-vis" data-ver="${id}" aria-label="Ver ${es(e.pt)}">${anim(id)||foto(e)}</button><div class="tr-d"><h3><button type="button" class="tr-nm" data-ver="${id}">${i+1}. ${nomeEx(e)}</button></h3><p>${e.p.map(m=>MU[m][0]).join(', ')}${e.s.length?` <span>+ ${e.s.map(m=>MU[m][0].toLowerCase()).join(', ')}</span>`:''}</p>
 <p class="tr-u"><span>Última vez</span> ${u?`${br(u.d)}: ${u.s.map(txtS).join(' · ')}`:'primeira vez'}</p><p class="tr-u"><span>Hoje</span> <b>${n} séries de ${pl0}</b>${t.sobe?' <em>subiu a carga</em>':''}</p>
 <div class="tr-s">${F.map((s,j)=>`<button class="chip" data-del="${s.k}" title="Apagar esta série">✓ ${j+1}ª ${txtS(s)} ✕</button>`).join('')}${Array.from({length:fal},(_,k)=>`<span class="chip tr-pl">${F.length+k+1}ª ${pl0}</span>`).join('')}<button class="chip tr-mais" data-mais="${id}" title="Acrescentar uma série">+ série</button>${NS[id]?`<button class="chip tr-mais" data-menos="${id}" title="Tirar uma série">− série</button>`:''}</div>
 <form class="tr-r">${e.tp==='p'?'':`<label>kg<input name="kg" inputmode="decimal" autocomplete="off" value="${kg===null||kg===undefined?'':n1(kg)}"></label>`}<label>${id==='prancha'?'segundos':'reps'}<input name="r" inputmode="tel" autocomplete="off" placeholder="${id==='prancha'?'30':'8+4'}"></label><button class="b p">${F.length+1}ª série</button></form>
 <div class="tr-g"><button data-g="1" aria-pressed="${g>0}">Mais</button><button data-g="-1" aria-pressed="${g===-1}">Menos</button><button data-g="-9">Excluir</button><button data-troca="1">Trocar</button></div></div></section>`}).join('')}</div>`}
/* ---------- histórico ---------- */
function linha(id,L){const D={};for(const s of L)if(s.e===id){const k=dia(s.d);D[k]=Math.max(D[k]||0,+s.kg||reps(s.r)[0]||0)}const A=Object.entries(D).slice(-20);if(A.length<2)return '';
 const W=640,Al=190,v=A.map(a=>a[1]),mi=Math.min(...v),ma=Math.max(...v),f=(ma-mi)||1,x=i=>46+i*(W-100)/(A.length-1),y=n=>Al-30-(n-mi)/f*(Al-64),un=PE[id].tp==='p'?'':' kg';
 return `<svg class="tr-gr" viewBox="0 0 ${W} ${Al}" role="img" aria-label="Maior carga em cada dia"><line x1="40" x2="${W-20}" y1="${y(mi)}" y2="${y(mi)}"/>${ma>mi?`<line x1="40" x2="${W-20}" y1="${y(ma)}" y2="${y(ma)}"/><text x="34" y="${y(ma)+4}" text-anchor="end">${n1(ma)}</text>`:''}<text x="34" y="${y(mi)+4}" text-anchor="end">${n1(mi)}</text>
 <polyline points="${A.map((a,i)=>x(i)+','+y(a[1])).join(' ')}"/>${A.map((a,i)=>`<g class="pt"><circle cx="${x(i)}" cy="${y(a[1])}" r="4.5"/><rect x="${x(i)-Math.min(24,(W-100)/A.length/2+4)}" y="0" width="${Math.min(48,(W-100)/A.length+8)}" height="${Al}" fill="transparent"><title>${br(a[0])}: ${n1(a[1])}${un}</title></rect></g>`).join('')}
 <text x="${x(0)}" y="${Al-6}">${br(A[0][0])}</text><text x="${x(A.length-1)}" y="${Al-6}" text-anchor="end">${br(A[A.length-1][0])}</text><text class="fim" x="${x(A.length-1)}" y="${y(v[v.length-1])-12}" text-anchor="end">${n1(v[v.length-1])}${un}</text></svg>`}
function historico(){const L=series();if(!L.length)return '<div class="card"><p>Nenhuma série guardada ainda.</p></div>';const W=semana(L),us=[...new Set(L.map(s=>s.e).reverse())];if(!us.includes(verEx))verEx=us[0];
 const mx=Math.max(14,...Object.values(W)),D={};for(const s of L)(D[dia(s.d)]=D[dia(s.d)]||[]).push(s);
 return `<div class="card"><h3>Séries nos últimos 7 dias</h3><div class="tr-v">${Object.entries(MU).map(([m,[n,a]])=>`<div title="${n}: ${n1(W[m])} de ${a} séries"><span>${n}</span><i><b style="width:${W[m]/mx*100}%"></b><u style="left:${a/mx*100}%"></u></i><small>${n1(W[m])} de ${a}</small></div>`).join('')}</div></div>
 <div class="card"><select data-t="ex" aria-label="Exercício">${us.map(id=>`<option value="${id}"${id===verEx?' selected':''}>${es(PE[id].pt)} (${es(PE[id].en)})</option>`).join('')}</select>${linha(verEx,L)}
 <table class="tr-tb"><tr><th>Dia</th><th>Séries</th></tr>${Object.entries(D).reverse().filter(([,s])=>s.some(x=>x.e===verEx)).slice(0,30).map(([d,s])=>`<tr><td>${br(d)}</td><td>${s.filter(x=>x.e===verEx).map(txtS).join(' · ')}</td></tr>`).join('')}</table></div>
 <h3 class="tr-fh">Treinos</h3>${sessoes(L).reverse().slice(0,60).map(z=>cartaoTreino(z,L)).join('')}`}
/* ---------- ajustes ---------- */
function ajustes(){const q=ajBusca.toLowerCase(),est={'-9':'Excluído','-1':'Menos','0':'Normal','1':'Mais'};
 return `<div class="card"><h3>Descanso entre séries</h3><label class="tr-lin">Cronômetro depois de cada série <select data-t="desc">${[[0,'Desligado'],[60,'1 min'],[90,'1 min 30 s'],[120,'2 min'],[150,'2 min 30 s'],[180,'3 min']].map(([v,n])=>`<option value="${v}"${v===+P('desc',90)?' selected':''}>${n}</option>`).join('')}</select></label></div>
 <div class="card"><h3>Aparelhos da minha unidade</h3><label class="tr-lin">Linha mais comum <select data-t="linha">${LINHAS.slice(0,4).map(l=>`<option${l===P('linha','Ultra')?' selected':''}>${l}</option>`).join('')}</select></label>
 <div class="tr-ap">${Object.entries(MAQ).map(([k,[n,L]])=>{const l=linhaDe(k),c=L[l]||L[LINHAS.find(x=>L[x])],f=FT&&FT.m[c];return `<div class="${l===''?'nao':''}">${f?`<img class="tr-f" src="${f}" alt="" loading="lazy">`:`<span class="tr-f tr-sem">${ic('halter')}</span>`}<b>${n}</b><small>${l===''?'':es(c.split('-').slice(0,2).join('-').toUpperCase())}</small><select data-maq="${k}" aria-label="${n}">${LINHAS.filter(x=>L[x]).map(x=>`<option${x===l?' selected':''}>${x}</option>`).join('')}<option value=""${l===''?' selected':''}>Não tem</option></select></div>`}).join('')}</div>
 ${dono()?`<button class="b" data-a="fotos">${FT?'Buscar as fotos de novo':'Buscar as fotos'}</button> <small>${ftEst==='ok'?'':es(ftEst)}${semAcesso&&ftEst!=='ok'?` <a href="${GHR}" target="_blank" rel="noopener">Criar a chave</a>`:''}</small>`:''}</div>
 <div class="card"><h3>Exercícios</h3><input type="search" data-t="busca" placeholder="Buscar exercício" value="${es(ajBusca)}"><div class="tr-ex">${EX.filter(e=>!q||(e.pt+' '+e.en).toLowerCase().includes(q)).map(e=>`<div><span>${nomeEx(e)}</span><select data-gx="${e.id}" aria-label="Preferência">${['1','0','-1','-9'].map(v=>`<option value="${v}"${+v===gosto(e.id)?' selected':''}>${est[v]}</option>`).join('')}</select>${e.tp==='p'?'<span></span>':`<label>de <input data-inc="${e.id}" inputmode="decimal" value="${n1(inc(e))}" aria-label="Aumento de carga em kg"> em kg</label>`}</div>`).join('')}</div></div>
 ${Object.entries(S.trp||{}).some(([k,x])=>k.startsWith('c:')&&x.v)?`<div class="card"><h3>Minhas coleções</h3>${Object.entries(S.trp).filter(([k,x])=>k.startsWith('c:')&&x.v).map(([k,x])=>`<button class="chip" data-dc="${k}" title="Apagar">${es(x.v.n)} ✕</button>`).join(' ')}</div>`:''}`}
const num=v=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)&&x>=0&&x<1000?x:null};
/* animações, passo a passo e vídeos dos exercícios: arquivo à parte, baixado na primeira vez que o Treino abre (o resto do site não espera por ele) */
let infV=null;const traInfo=()=>window.__trInfo?Promise.resolve():infV||(infV=new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=window.__arq?__arq('treino_info.js'):'sistema/treino_info.js';sc.onload=ok;sc.onerror=()=>{sc.remove();infV=null;no()};document.head.appendChild(sc)}));
/* treinos antigos do Lyfta: ficam no repositório privado (treino/hist.json), lidos com a chave do GitHub da conta, como as fotos. Entram uma vez, cada série com a sua chave;
   se já há o mesmo exercício no mesmo dia, aquele bloco não entra (não duplica o que foi anotado aqui). Depois de entrar, seguem com o progresso para os outros aparelhos */
let hisV=null;const PRIVH='https://api.github.com/repos/rebliug/itinerario-privado/contents/treino/hist.json';
const traHist=()=>window.__trLyfta?Promise.resolve():hisV||(hisV=(async()=>{const k=(localStorage.getItem('itinerario_gh_chave')||'').trim();if(!k)throw 0;
 const r=await fetch(PRIVH,{headers:{Accept:'application/vnd.github.raw+json',Authorization:'Bearer '+k},cache:'no-store'});if(!r.ok)throw 0;window.__trLyfta=await r.json();poe('ly',1)})().catch(e=>{hisV=null;throw e}));
function juntaLy(){const L=window.__trLyfta;if(!L)return 0;const T=S.trs=S.trs||{},ja=new Set();for(const k in T){const s=T[k];if(s&&!s.x&&s.e&&!/^ly/.test(k))ja.add(s.e+'|'+dia(s.d))}
 let n=0;for(const k in L){if(T[k])continue;const[e,kg,r,d]=L[k];if(!PE[e]||ja.has(e+'|'+dia(d)))continue;T[k]={e,kg,r:String(r),d,t:d};n++}
 if(n)save();return n}
function desenha(){if(page!=='treino')return;if(!window.__trInfo)traInfo().then(()=>{if(page==='treino')desenha()},()=>{});if(!window.__trLyfta&&!P('ly',0)&&dono())traHist().then(()=>{if(juntaLy()&&page==='treino')desenha()},()=>{});const f=document.activeElement;if(f&&f.closest&&f.closest('.tr-r')&&f.value&&f.name==='r')return;
 if(aba==='historico')aba='voce';
 app.innerHTML=`<div id="trC" class="tr-pg">${aba==='inicio'?inicio():aba==='explorar'?explorar():aba==='treinar'?treinoAba():aba==='biblioteca'?biblioteca():aba==='voce'?voce():`<div class="tr-vh"><h2 class="tr-dia">Ajustes</h2><button class="b" data-ir="voce">← Você</button></div>`+ajustes()}</div>
 <nav class="tr-ab tr-nav" aria-label="Treino">${[['inicio','Início','casa'],['explorar','Explorar','bussola'],['treinar','Treino','halter'],['biblioteca','Biblioteca','livros'],['voce','Você','grafico']].map(([k,t,i])=>`<button class="${aba===k||(k==='voce'&&aba==='ajustes')?'on':''}" data-aba="${k}">${ic(i)}<span>${t}</span></button>`).join('')}</nav>`;
 const C=document.getElementById('trC'),de=()=>{desenha()};
 app.querySelector('.tr-ab').onclick=e=>{const b=e.target.closest('[data-aba]');const k=b&&b.dataset.aba;if(k){aba=k;aviso='';escolhendo=false;desenha();scrollTo(0,0)}};
 const monta=forca=>{const r=gera(sel,{forca});if(r.cansado)aviso=`<div class="card tr-av"><p><b>${r.cansado.map(m=>MU[m][0]).join(', ')}</b> ainda abaixo de 50% de recuperação.</p><button class="b" data-a="forca">Montar mesmo assim</button></div>`;
  else if(r.vazio)aviso='<div class="card tr-av"><p>Nenhum exercício serve com os aparelhos e as exclusões de agora.</p></div>';
  else{aviso=r.fora.length?`<div class="card tr-av"><p>Descansando hoje: ${r.fora.map(m=>MU[m][0].toLowerCase()).join(', ')}.</p></div>`:'';poe('hoje',{ex:r.ex,ms:sel,d:Date.now()})}desenha();scrollTo(0,0)};
 C.onclick=e=>{const b=e.target.closest('button,[data-m]');if(!b)return;const d=b.dataset,sec=b.closest('[data-e]'),id=sec&&sec.dataset.e;
  if(d.m){sel=sel.includes(d.m)?sel.filter(x=>x!==d.m):[...sel,d.m];de()}
  else if(d.col){sel=[...cols()[d.col]];de()}
  else if(d.a==='gera'){if(sel.length)monta(false)}else if(d.a==='forca')monta(true);
  else if(d.a==='guarda'){const n=sel.length&&prompt('Nome da coleção');if(n&&n.trim()){poe('c:'+Date.now().toString(36),{n:n.trim().slice(0,30),m:sel});de()}}
  else if(d.a==='fim'){paraDesc();poe('hoje',null);aviso='';aba=series().length?'inicio':'treinar';de();scrollTo(0,0);resumoFim()}
  else if(d.a==='outro'){poe('hoje',null);aviso='';de()}
  else if(d.a==='fotos')fotos(true);
  else if(d.del){if(confirm('Apagar esta série?')){S.trs[d.del]={x:1,t:Date.now()};save();de()}}
  else if(d.dc){if(confirm('Apagar esta coleção?')){poe(d.dc,null);de()}}
  else if(d.g){const v=+d.g,h=hoje();if(v===-9&&!confirm('Tirar este exercício dos próximos treinos?'))return;poe('g:'+id,gosto(id)===v?0:v);if(v===-9)muda(h,id);de()}
  else if(d.troca){muda(hoje(),id);de()}
  else if(d.ver)detalhe(d.ver);
  else if(d.ir){aba=d.ir;escolhendo=false;de();scrollTo(0,0)}
  else if(d.dm){if(confirm('Apagar este registro?')){poe(d.dm,null);de()}}
  else if(d['3d']){ver3d(d['3d'])}
  else if(d.inicia){aba='treinar';escolhendo=true;de();scrollTo(0,0)}
  else if(d.esc){escolhendo=d.esc==='1';de();scrollTo(0,0)}
  else if(d.vsub){vsub=d.vsub;de()}
  else if(d.per){per=d.per;const y=scrollY;de();scrollTo(0,y)}
  else if(d.grf){grf=d.grf;const y=scrollY;de();scrollTo(0,y)}
  else if(d.bib){bib=d.bib;de()}
  else if(d.rot){const C=cols();if(C[d.rot]){sel=[...C[d.rot]];aba='treinar';escolhendo=true;de();scrollTo(0,0)}}
  else if(d.mais){NS[d.mais]=(NS[d.mais]||0)+1;const y=scrollY;de();scrollTo(0,y)}
  else if(d.menos){NS[d.menos]=Math.max(0,(NS[d.menos]||0)-1);const y=scrollY;de();scrollTo(0,y)}};
 /* troca pelo melhor parecido que ainda não está na lista; trocando de novo, passa ao seguinte */
 const muda=(h,id)=>{const e=PE[id],V=EX.filter(x=>x.id!==id&&!h.ex.includes(x.id)&&tem(x)&&gosto(x.id)>-9&&x.p[0]===e.p[0]).sort((a,b)=>(b.mov===e.mov)-(a.mov===e.mov)||gosto(b.id)-gosto(a.id)),j=(h.tr||{})[e.p[0]]||[],n=V.find(x=>!j.includes(x.id))||V[0];
  const ex=n?h.ex.map(x=>x===id?n.id:x):h.ex.filter(x=>x!==id);poe('hoje',{...h,ex,tr:{...(h.tr||{}),[e.p[0]]:n&&V.length>j.length?[...j,id]:[id]}})};
 C.onsubmit=e=>{e.preventDefault();const f=e.target;if(f.classList.contains('tr-medf')){const v={d:Date.now()};let n=0;for(const [k] of MED){const x=num(f[k].value);if(x!==null&&x>0&&x<1000){v[k]=x;n++}}if(n){poe('m:'+v.d.toString(36),v);brinde('Medidas guardadas');de()}return}
  const id=f.closest('[data-e]').dataset.e,r=reps(f.r.value).filter(x=>x>0&&x<1000).slice(0,5),kg=f.kg?num(f.kg.value):0;
  if(!r.length){f.r.focus();return}if(kg===null){f.kg.focus();return}
  const antes=series().filter(s=>s.e===id),kmax=antes.length?Math.max(...antes.map(s=>+s.kg||0)):null,rm=antes.length?Math.max(...antes.map(s=>rm1(s.kg,reps(s.r)))):null,soma=r.reduce((a,b)=>a+b,0);
  const t=Date.now();(S.trs=S.trs||{})['s'+t.toString(36)]={e:id,kg,r:r.join('+'),d:t,t};save();f.r.value='';f.r.blur();const y=scrollY;desenha();scrollTo(0,y);
  if(kmax!==null&&kg>kmax)brinde('🏆 Recorde de carga em '+PE[id].pt+': '+n1(kg)+' kg');else if(rm!==null&&rm1(kg,r)>rm+.05)brinde('🏆 Recorde de força em '+PE[id].pt+' (1RM estimado '+n1(rm1(kg,r))+' kg)');
  descansa(+P('desc',90))};
 C.onchange=e=>{const x=e.target,d=x.dataset;if(d.t==='tempo')poe('tempo',+x.value);else if(d.t==='ex'){verEx=x.value;de()}else if(d.t==='linha'){poe('linha',x.value);de()}else if(d.t==='desc'){poe('desc',+x.value)}
  else if(d.maq){poe('m:'+d.maq,x.value);de()}else if(d.gx)poe('g:'+d.gx,+x.value);else if(d.inc){const v=num(x.value);if(v!==null)poe('i:'+d.inc,v)}else if(d.t==='busca'){ajBusca=x.value;de()}else if(d.t==='bq'){bBusca=x.value;de()}}}
X.treino=()=>{desenha();fotos(false)};
const st=document.createElement('style');st.textContent=`.tr-pg{padding-bottom:96px}.tr-nav{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;display:flex;gap:2px;padding:6px;margin:0!important;border-radius:999px;background:color-mix(in srgb,var(--card) 92%,transparent);backdrop-filter:blur(12px);box-shadow:0 6px 24px #0003;border:1px solid var(--line)}
.tr-nav button{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:72px;padding:6px 10px;border:0;border-radius:999px;background:none;color:var(--ink);font:inherit;font-size:12px;font-weight:600;cursor:pointer}.tr-nav button .ico{width:22px;height:22px}.tr-nav button.on{background:var(--hov);color:var(--acc)}
.tr-dia{margin:0 0 12px;font-size:24px}.tr-vh{display:flex;justify-content:space-between;align-items:center;gap:10px}.tr-vt{display:flex;gap:18px;border-bottom:1px solid var(--line);margin:0 0 14px}.tr-vt button{border:0;background:none;font:inherit;font-weight:600;color:var(--mut);padding:8px 0;border-bottom:3px solid transparent;cursor:pointer}.tr-vt button.on{color:var(--ink);border-color:var(--ink)}
.tr-op{display:flex;align-items:center;gap:14px;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer;margin:0 0 10px!important}.tr-op i{font-style:normal;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--acc2);color:var(--acc)}.tr-op i .ico{width:20px;height:20px}.tr-op span{flex:1}.tr-op b{display:block;font-size:16px}.tr-op small{color:var(--mut)}.tr-op em{font-style:normal;font-size:24px;color:var(--mut)}
.tr-nav{z-index:81}.tr-medf{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;align-items:end}.tr-medf label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--mut)}.tr-medf input{min-height:44px;font-size:16px}.tr-medf .b{min-height:44px}.tr-fimc{text-align:left}.tr-fimi{font-size:48px;margin:0}#trDesc{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 96px);z-index:85;display:flex;align-items:center;gap:8px;width:min(520px,calc(100vw - 24px));padding:8px 8px 8px 16px;border-radius:18px;overflow:hidden;background:var(--card);color:var(--ink);border:1px solid var(--line);box-shadow:0 8px 28px #0004}
#trDesc i{position:absolute;left:0;bottom:0;height:4px;width:calc(var(--p,0)*100%);background:var(--acc);transition:width .25s linear}#trDesc .ds-t{font:700 24px/1 var(--ui);font-variant-numeric:tabular-nums}#trDesc .ds-n{flex:1;color:var(--mut);font-size:14px}
#trDesc button{min-width:48px;min-height:40px;border:1px solid var(--line);border-radius:12px;background:none;color:inherit;font:600 14px var(--ui);cursor:pointer}#trDesc button.p{background:var(--acc);color:#fff;border-color:transparent}#trDesc.fim{border-color:var(--ok);box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 40%,transparent),0 8px 28px #0004}#trDesc.fim .ds-n{color:var(--ok);font-weight:700}
#trBrinde{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 70px);transform:translate(-50%,-20px);z-index:130;max-width:calc(100vw - 24px);padding:12px 18px;border-radius:14px;background:#1f2a1f;color:#fff;font-weight:650;box-shadow:0 10px 30px #0005;opacity:0;pointer-events:none;transition:.25s}#trBrinde.on{opacity:1;transform:translate(-50%,0)}
@media(min-width:761px){#trDesc{bottom:96px}}.tr-3d{z-index:120}.tr-3dv{position:relative;height:min(62vh,560px);border-radius:14px;background:radial-gradient(circle at 50% 40%,var(--hov),transparent 70%);touch-action:none}.tr-3dv canvas{display:block;width:100%!important;height:100%!important}.tr-3dl{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:var(--mut)}.tr-3db{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:10px 0}.tr-3dc{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.tr-3dc i{display:inline-block;width:14px;height:14px;border-radius:4px}.tr-ytc{position:relative;display:block;width:100%;max-width:560px;aspect-ratio:16/9;padding:0;border:0;border-radius:14px;overflow:hidden;background:#000;cursor:pointer}.tr-ytc img{width:100%;height:100%;object-fit:cover;opacity:.85}.tr-ytc span{position:absolute;inset:0;margin:auto;width:64px;height:64px;display:grid;place-items:center;border-radius:50%;background:#c4302bdd;color:#fff;font-size:26px}.tr-ytf{max-width:560px;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000}.tr-ytf iframe{width:100%;height:100%;border:0}@media(max-width:760px){body.pg-treino #abas,body.pg-treino #abasFundo{display:none!important}body.pg-treino #menuBtn{display:grid;place-items:center;width:40px;height:40px;margin-right:6px;border:0;border-radius:50%;background:rgba(0,0,0,.08);color:inherit;font-size:20px;flex:none}.tr-an2{grid-template-columns:1fr 1fr!important}.tr-fab{display:none!important}.tr-nav{bottom:max(10px,calc(env(safe-area-inset-bottom) - 10px));padding:4px}.tr-nav button{min-width:0;flex:1;padding:5px 4px;font-size:11px}.tr-nav{width:calc(100vw - 40px);max-width:440px}.tr-pg{padding-bottom:110px}.tr-fab{right:16px!important;bottom:calc(max(10px,calc(env(safe-area-inset-bottom) - 10px)) + 76px)!important}}
.tr-fab{position:fixed;right:96px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:59;min-height:52px;padding:0 22px;border-radius:14px;box-shadow:0 6px 20px #0003}.tr-volta{margin:0 0 12px}.tr-prog span{display:block;margin-top:6px;font-size:13px;color:var(--acc);font-weight:600}
.tr-res h3,.tr-ult h3{margin:0 0 8px}.tr-k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:start}.tr-k.s{grid-template-columns:repeat(3,auto);gap:18px}.tr-k b{display:block;font-size:20px;font-variant-numeric:tabular-nums}.tr-k small{display:block;color:var(--mut)}.tr-k .up{color:var(--ok)}.tr-k .dn{color:#c0533d}.tr-fogo b{color:#d97a2b}
.tr-ult{margin-top:14px}.tr-ut{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:flex-start}.tr-mini{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:12px;margin-top:12px}.tr-mini button,.tr-ex button{display:flex;flex-direction:column;gap:6px;border:0;background:none;color:inherit;font:inherit;text-align:center;cursor:pointer;padding:0}.tr-mini img,.tr-ex img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:#fff}.tr-mini span{font-size:13px;color:var(--mut)}
.tr-sem7{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:0 0 14px}.tr-sem7 div{display:flex;flex-direction:column;align-items:center;gap:4px}.tr-sem7 small{font-size:11px;color:var(--mut)}.tr-sem7 b{display:grid;place-items:center;width:38px;height:38px;border-radius:50%}.tr-sem7 .f b{background:var(--acc);color:var(--onacc)}.tr-sem7 .h b{box-shadow:0 0 0 2px var(--ink) inset}
.tr-an2{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,200px));gap:12px;margin:0 0 14px}.tr-an2 .card{display:flex;flex-direction:column;align-items:center;gap:4px;margin:0}.tr-an2 small{color:var(--mut)}.tr-big{font-size:28px;display:block}
.tr-anel{width:84px;height:84px}.tr-anel circle{fill:none;stroke-width:8}.tr-anel .f{stroke:var(--line)}.tr-anel .v{stroke:#c9a227;stroke-linecap:round;transform:rotate(-90deg);transform-origin:40px 40px}.tr-anel text{font-size:17px;font-weight:700;fill:var(--ink)}
.tr-bb{margin:0 0 12px}.tr-rot{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}.tr-rot .card{text-align:left;cursor:pointer;margin:0;font:inherit;color:inherit}.tr-rot small{display:block;color:var(--mut);margin-top:4px}
.tr-bq{width:100%;max-width:420px;margin:0 0 12px;min-height:44px}.tr-ex{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px}.tr-ex button{text-align:left}.tr-ex b{display:block}.tr-ex small{display:block;color:var(--mut);font-size:12.5px}
.tr-per{display:flex;gap:4px;background:var(--hov);border-radius:12px;padding:4px;margin:0 0 10px}.tr-per button{flex:1;border:0;background:none;border-radius:9px;min-height:36px;font:inherit;font-weight:600;color:var(--ink);cursor:pointer}.tr-per button.on{background:var(--card);box-shadow:0 1px 3px #0002}.tr-per.s{background:none;justify-content:flex-start}.tr-per.s button{flex:none;padding:0 14px;border:1px solid var(--line)}.tr-per.s button.on{border-color:var(--acc);color:var(--acc)}
.tr-gw{width:100%;height:auto;display:block}.tr-gw line{stroke:var(--line)}.tr-gw text{font-size:11px;fill:var(--mut)}.tr-gw polyline{fill:none;stroke:var(--acc);stroke-width:2.5}.tr-gw .ar{fill:var(--acc);opacity:.15}.tr-gw circle{fill:var(--acc)}
.tr-rg{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;margin-top:10px}.tr-rg div{display:flex;flex-direction:column;align-items:center;gap:4px;background:var(--hov);border-radius:10px;padding:8px}.tr-rg small{color:var(--mut)}.tr-rg b{background:var(--c);color:#fff;border-radius:999px;padding:2px 10px}
.tr-vs .tr-b{max-height:420px}.tr-cal{display:grid;grid-template-columns:repeat(7,1fr) 28px;gap:6px;text-align:center;max-width:460px}.tr-cal span{display:grid;place-items:center;height:36px;border-radius:50%;font-variant-numeric:tabular-nums}.tr-cal .fo{opacity:.35}.tr-cal .f{background:var(--acc);color:var(--onacc)}.tr-cal .h{box-shadow:0 0 0 2px var(--ink) inset}.tr-cal .ok{color:#d97a2b;font-weight:700}
.tr-rad{width:100%;max-width:420px;display:block;margin:0 auto}.tr-rad .g{fill:none;stroke:var(--line)}.tr-rad .v{fill:var(--acc);fill-opacity:.3;stroke:var(--acc);stroke-width:2}.tr-rad text{font-size:11.5px;fill:var(--ink)}.tr-h2{margin:22px 0 10px}
#trC>.card{margin:0 0 14px}@media(max-width:640px){.tr-k{grid-template-columns:repeat(2,minmax(0,1fr))}}
.tr-an{position:relative;display:block;width:100%;aspect-ratio:1/1;background:#fff;border-radius:12px;overflow:hidden}.tr-an img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.tr-an img+img{animation:trAn 1.6s steps(1,end) infinite}@keyframes trAn{0%{opacity:0}50%{opacity:1}}
.tr-vis{display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;border-radius:12px}.tr-vis:focus-visible,.tr-nm:focus-visible{outline:2px solid var(--acc);outline-offset:2px}.tr-nm{all:unset;cursor:pointer}.tr-nm:hover{text-decoration:underline}
.tr-pl{opacity:.6;border-style:dashed;cursor:default}.tr-mais{font-weight:700}
.tr-dj{position:fixed;inset:0;z-index:2147482500;background:rgba(0,0,0,.55);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px}.tr-dc{position:relative;width:min(860px,100%);margin:0}.tr-x{position:absolute;right:12px;top:12px}.tr-dt{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:20px;align-items:start}.tr-dt h2{margin:0 0 6px;padding-right:44px}.tr-dt h2 i{font-weight:500;color:var(--mut);font-style:normal}
.tr-rec{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0 0}.tr-rec div{background:var(--hov);border-radius:10px;padding:8px 10px}.tr-rec small{display:block;color:var(--mut)}.tr-rec b{font-size:18px}.tr-hi{margin:0;padding-left:18px}.tr-hi li{margin:2px 0}.tr-cf li{margin:4px 0}
@media(max-width:640px){.tr-dt{grid-template-columns:1fr}}
.tr-ab{margin:0 0 16px}.chip.on{background:var(--acc);border-color:var(--acc);color:var(--onacc)}.tr-ab .chip,.tr-col .chip{min-height:44px;font-weight:600;font-size:15px;padding:8px 16px;color:inherit}.tr-ab .chip.on,.tr-col .chip.on{color:var(--onacc)}.tr-col{margin:0 0 14px}
.tr-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}.tr-b{display:block;width:100%;max-height:480px}.tr-c{fill:var(--line)}.tr-m{fill:color-mix(in srgb,var(--k) var(--r),var(--card));stroke:var(--card);stroke-width:1.2;cursor:pointer}.tr-m.on{stroke:var(--ipe);stroke-width:2.4}
.tr-mus{display:flex;flex-direction:column;gap:2px}.tr-mus button{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 44px;gap:10px;align-items:center;min-height:36px;border:0;border-radius:8px;background:none;color:var(--ink);font:inherit;font-size:14.5px;text-align:left;padding:2px 8px;cursor:pointer}.tr-mus button[aria-pressed=true]{background:var(--hov);box-shadow:inset 3px 0 0 var(--ipe);font-weight:650}
.tr-mus i,.tr-v i{position:relative;display:block;height:8px;border-radius:4px;background:var(--line)}.tr-mus b,.tr-v b{display:block;height:100%;border-radius:4px;background:var(--acc)}.tr-mus small,.tr-v small{text-align:right;color:var(--mut);white-space:nowrap;font-variant-numeric:tabular-nums}
.tr-vai{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin:16px 0}.tr-vai .b,.tr-vai select{min-height:48px}.tr-vai .ico{width:22px;height:22px}.tr-topo{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}.tr-topo b{flex:1;min-width:180px}.tr-av{margin:0 0 14px}.tr-av p{margin:0 0 8px}.tr-av p:last-child{margin:0}
.tr-l{display:flex;flex-direction:column;gap:14px}.tr-e{display:grid;grid-template-columns:170px minmax(0,1fr);gap:18px;align-items:start}.tr-e.ok{box-shadow:inset 4px 0 0 var(--ok)}.tr-f{display:block;width:100%;aspect-ratio:1;object-fit:contain;background:#fff;border-radius:12px;padding:6px;box-sizing:border-box}.tr-sem{display:grid;place-items:center;background:var(--hov);color:var(--mut)}.tr-sem .ico{width:44px;height:44px}
.tr-d h3{margin:0 0 4px;font-size:18px}.tr-d h3 i{font-weight:500;color:var(--mut);font-style:normal}.tr-d p{margin:0 0 4px}.tr-d p span{color:var(--mut)}.tr-u span{display:inline-block;min-width:84px}.tr-u em{font-style:normal;color:var(--ok);font-weight:600}.tr-s{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.tr-s:empty{display:none}.tr-s .chip,.tr-tb .chip{color:inherit}
.tr-r{display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin:10px 0 8px}.tr-r label{display:flex;flex-direction:column;font-size:13px;color:var(--mut);gap:3px}.tr-r input{width:96px;min-height:48px;font-size:18px;padding:6px 12px}.tr-r .b{min-height:48px}
.tr-g{display:flex;flex-wrap:wrap;gap:4px}.tr-g button{border:0;background:none;color:var(--mut);font:600 14px var(--ui);min-height:40px;padding:6px 10px;border-radius:8px;cursor:pointer}.tr-g button:hover{background:var(--hov);color:var(--ink)}.tr-g button[aria-pressed=true]{color:var(--acc);background:var(--hov)}
#trC>.card{margin:0 0 14px}.tr-2>.card{margin:0}.tr-v>div{display:grid;grid-template-columns:150px minmax(0,1fr) 74px;gap:12px;align-items:center;min-height:28px;font-size:14.5px}.tr-v u{position:absolute;top:-4px;width:2px;height:16px;background:var(--ink)}
.tr-gr{width:100%;display:block;margin:14px 0}.tr-gr line{stroke:var(--line)}.tr-gr polyline{fill:none;stroke:var(--acc);stroke-width:2;stroke-linejoin:round}.tr-gr circle{fill:var(--acc);stroke:var(--card);stroke-width:2}.tr-gr .pt:hover circle{r:7px}.tr-gr text{fill:var(--mut);font:12px var(--ui)}.tr-gr .fim{fill:var(--ink);font-weight:700;font-size:14px}.tr-tb{width:100%}.tr-tb td,.tr-tb th{text-align:left;padding:6px 10px}
.tr-lin{display:flex;gap:10px;align-items:center;margin:0 0 14px}.tr-ap{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:0 0 14px}.tr-ap>div{display:flex;flex-direction:column;gap:4px;border:1px solid var(--line);border-radius:14px;padding:10px}.tr-ap .nao .tr-f{opacity:.3}.tr-ap small{color:var(--mut);min-height:1.2em}.tr-ap select{margin-top:auto;min-height:40px;width:100%}
.tr-ex{margin-top:10px}.tr-ex>div{display:grid;grid-template-columns:minmax(0,1fr) 120px 150px;gap:10px;align-items:center;border-top:1px solid var(--line);min-height:52px}.tr-ex i{color:var(--mut);font-style:normal}.tr-ex label{font-size:14px;color:var(--mut);white-space:nowrap}.tr-ex input{width:58px;padding:6px 8px}
@media(max-width:760px){.tr-2{grid-template-columns:minmax(0,1fr)}.tr-e{grid-template-columns:92px minmax(0,1fr);gap:12px;padding:14px}.tr-d{display:contents}.tr-d h3{font-size:16.5px;align-self:center;margin:0}.tr-d>*:not(h3){grid-column:1/-1}.tr-r label{flex:1}.tr-r input{width:100%;box-sizing:border-box}.tr-r .b{flex:1 0 100%}.tr-v>div{grid-template-columns:118px minmax(0,1fr) 66px;gap:8px}.tr-ex>div{grid-template-columns:minmax(0,1fr) 112px;padding:8px 0}.tr-ex label{grid-column:1/-1}.tr-ap{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* visual parecido com o do Lyfta (só cores, espaços e formas; desenhos e ícones são os do site): fundo branco, cartões cinza-claro, azul de destaque, títulos pretos fortes */
body.pg-treino{--bg:#fff;--card:#f6f7f9;--line:#e3e6ea;--ink:#121417;--mut:#6b7280;--th:#eef0f3;--hov:#eef1f4;--acc:#1677ff;--accd:#0f5fd6;--acc2:#e6f0ff;--onacc:#fff;--ok:#12a150;--r:12px;--ring:0 0 0 3px rgba(22,119,255,.25);--ui:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;background:var(--bg);color:var(--ink)}
@media (prefers-color-scheme:dark){:root:not([data-tema=claro]) body.pg-treino{--bg:#0c0d0f;--card:#17191c;--line:#2a2d32;--ink:#f3f4f6;--mut:#9ca3af;--th:#1d2024;--hov:#202328;--acc:#4a90ff;--accd:#6ea6ff;--acc2:#15233b;--ok:#3ccf7a}}
:root[data-tema=escuro] body.pg-treino{--bg:#0c0d0f;--card:#17191c;--line:#2a2d32;--ink:#f3f4f6;--mut:#9ca3af;--th:#1d2024;--hov:#202328;--acc:#4a90ff;--accd:#6ea6ff;--acc2:#15233b;--ok:#3ccf7a}
body.pg-treino main,body.pg-treino #app{background:var(--bg)}
body.pg-treino #app,body.pg-treino #app button,body.pg-treino #app input,body.pg-treino #app select{font-family:var(--ui)}
body.pg-treino #app h2,body.pg-treino #app h3{font-family:var(--ui);font-weight:700;letter-spacing:-.01em;color:var(--ink)}
body.pg-treino #topo{background:var(--bg)!important;color:var(--ink)!important;border-bottom:1px solid var(--line);box-shadow:none!important}
body.pg-treino #topo::after,body.pg-treino #topo::before{display:none!important}
body.pg-treino #topo #topoT{font-family:var(--ui);font-stretch:100%;color:var(--ink)}
body.pg-treino #topo #menuBtn,body.pg-treino #topo #bgBt,body.pg-treino #topo #pomoBolha{background:var(--card)!important;color:var(--ink)!important;border:1px solid var(--line)!important}body.pg-treino #topo #menuBtn .ico,body.pg-treino #topo #bgBt .ico{color:var(--ink)}
@media(min-width:761px){.tr-fd,.tr-fh{max-width:760px}.tr-fd .tr-mini{grid-template-columns:repeat(auto-fill,minmax(110px,1fr))!important}}
body.pg-treino .card{background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:none}
body.pg-treino .tr-vt{border-color:var(--line)}body.pg-treino .tr-vt button{color:var(--mut);font-weight:600}body.pg-treino .tr-vt button.on{color:var(--ink);border-color:var(--ink)}
body.pg-treino button.b.p,body.pg-treino .b.p{background:var(--acc);border-color:var(--acc);color:#fff}
body.pg-treino .tr-op i{background:var(--acc);color:#fff}
.tr-nav{background:var(--bg);backdrop-filter:none;border:1px solid var(--line);box-shadow:0 2px 12px #0000001a}
.tr-nav button{color:var(--ink);position:relative}.tr-nav button.on{background:none;color:var(--ink);font-weight:800}
.tr-nav button.on::after{content:"";position:absolute;left:30%;right:30%;bottom:1px;height:2px;border-radius:2px;background:var(--ink)}
@media(max-width:760px){.tr-nav{left:0;right:0;transform:none;bottom:0;width:auto;justify-content:space-around;gap:0;border-radius:0;border:0;border-top:1px solid var(--line);box-shadow:none;padding:4px max(6px,env(safe-area-inset-left)) calc(4px + env(safe-area-inset-bottom))}.tr-nav button{min-width:0;flex:1;border-radius:0;padding:8px 2px 10px}#trDesc{bottom:calc(env(safe-area-inset-bottom) + 78px)}}
.tr-fh{margin:22px 2px 10px;font-size:20px}
.tr-fd{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px 16px 6px;margin:0 0 14px}
.tr-fd header{display:flex;gap:12px;align-items:center}.tr-fd header i{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--acc);color:#fff}.tr-fd header i .ico{width:22px;height:22px}
.tr-fd h3{margin:0;font-size:18px}.tr-fd header small{color:var(--mut);font-size:13px}
.tr-fk{display:flex;gap:28px;margin:14px 0 6px}.tr-fk small{display:block;font-size:13px;color:var(--ink)}.tr-fk b{font-size:17px;font-variant-numeric:tabular-nums}.tr-fk>div:last-child{margin-left:auto;text-align:right}
.tr-fd details{border-top:1px solid var(--line);margin-top:8px}.tr-fd summary{cursor:pointer;color:var(--acc);font-weight:700;padding:10px 0;list-style:none}.tr-fd summary::-webkit-details-marker{display:none}.tr-fd summary::after{content:" ›"}.tr-fd details[open] summary::after{content:" ⌄"}
.tr-fs{margin:6px 0 12px}.tr-fs>b{display:block;font-size:16px;margin-bottom:2px}.tr-fs>b i{font-weight:400;color:var(--mut)}
.tr-fs ol{list-style:none;margin:0;padding:0;counter-reset:n}.tr-fs li{display:flex;align-items:center;gap:14px;padding:4px 0;counter-increment:n;font-variant-numeric:tabular-nums}.tr-fs li::before{content:counter(n);font-weight:800;min-width:16px}.tr-fs li span{flex:1}
.tr-fs li button{border:0;background:none;color:var(--mut);cursor:pointer;min-width:40px;min-height:36px;border-radius:8px}.tr-fs li button:hover{background:var(--hov);color:var(--bad)}
.tr-fd .tr-mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px;margin:6px 0 4px}.tr-fd .tr-mini button{display:flex;flex-direction:column;align-items:center;gap:4px;border:0;background:none;padding:0;font:inherit;color:var(--mut);font-size:12px;text-align:center;cursor:pointer}.tr-fd .tr-mini img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;background:var(--bg)}.tr-fd .tr-mini i{display:grid;place-items:center;width:100%;aspect-ratio:4/3;border-radius:8px;background:var(--bg);color:var(--mut)}
`;document.head.appendChild(st);
})();
