/* Tablet: guarda sozinho até 20 GB das próximas aulas, tiradas do Meu HD, para ver sem internet.
   Ordem (pedido de 01/01): São Luís primeiro, repartido pelo peso de cada matéria na prova; o que sobrar vai para os outros cursos.
   Depois de vista, a tela pergunta se apaga. A lista do que há no HD é Itinerario/tablet_videos.json. */
(function(){
const UA=navigator.userAgent,lado=Math.min(screen.width,screen.height);
const tablet=/Android/.test(UA)&&lado>=600||/iPad/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1;
const MAN='Itinerario/tablet_videos.json',LIM=20e9,CX='itin-aulas',MEU='itin_tab_baixadas';
const chave=id=>new URL('__aula/'+id,location.href).href;
const le=()=>{try{return JSON.parse(localStorage.getItem(MEU))||{}}catch(e){return{}}},gr=o=>{try{localStorage.setItem(MEU,JSON.stringify(o))}catch(e){}};
/* pedido de 01/01: Português e Raciocínio Lógico na frente; peso 1 = fora da prova, só depois das outras de São Luís */
const PESO=[[/portugu/i,40],[/racioc/i,30],[/espec|fiscal|tribut/i,20],[/goi|realidade|munic/i,10],[/legisla/i,10],[/inform/i,5],[/./,1]];
const gb=n=>(n/1e9).toFixed(1).replace('.',',');
let pilula=null,calada=false;
const diz=t=>{window.__tabStatus=t;dispatchEvent(new Event('tabstatus'));if(calada)return;if(!t){pilula&&pilula.remove();pilula=null;return}
 if(!pilula){pilula=document.createElement('button');pilula.type='button';pilula.id='tabBx';pilula.onclick=()=>{calada=true;pilula.remove();pilula=null};
  pilula.style.cssText='position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60;max-width:80vw;padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 13px/1.3 var(--ui);box-shadow:0 2px 10px rgba(0,0,0,.25);text-align:left';
  document.body.appendChild(pilula)}
 pilula.textContent=t};
/* o que baixar, na ordem: {id,rel,tam,curso} */
const K=u=>{const k=String(window.__aulaK(u)),p=k.split('\n')[0];
 return{id:p.replace(/^yt:/,''),visto:!!(window.__aulaVista&&__aulaVista(u))||!!(window.__aulaOculta&&__aulaOculta(k)),meio:!!(window.__vtRec&&(__vtRec(k)||{}).t>=5)}};
function escolhe(cursos,arquivos,tenho,lim=LIM){const hd=window.__hd;
 const nao=(()=>{try{return JSON.parse(localStorage.getItem('itin_tab_nao'))||{}}catch(e){return{}}})();   /* apagadas à mão */
 const filas=cursos.map((c,i)=>{const slm=/\bSLMB\b/i.test(c.nome),q=[];
  for(const a of c.aulas||[]){if(!a.u)continue;const k=K(a.u);if(!k.id||k.id==='gran:'||k.visto||nao[k.id])continue;const f=hd.acha(arquivos,hd.infoDe(c,a));if(f)q.push({id:k.id,rel:f.rel,tam:f.tam,curso:c.nome,meio:k.meio})}
  return{i,slm,q,peso:slm?PESO.find(p=>p[0].test(c.nome))[1]:1,soma:0,n:0}});
 const L=[],ja=new Set();let total=0;
 /* primeiro as que a pessoa está no meio (só as do grupo) */
 const meio=grupo=>{for(const fi of grupo)fi.q=fi.q.filter(x=>{if(!x.meio||ja.has(x.id)||total+x.tam>lim)return true;ja.add(x.id);ja.add(x.rel);total+=x.tam;L.push(x);return false})};
 const enche=(grupo,max)=>{for(;;){let m=null;for(const f of grupo)if(f.q.length&&f.n<max&&(!m||f.soma/f.peso<m.soma/m.peso))m=f;if(!m)return;
   const x=m.q.shift();if(ja.has(x.id)||ja.has(x.rel))continue;const custa=tenho[x.id]===false?0:x.tam;if(total+custa>lim){m.q.length=0;continue}
   ja.add(x.id);ja.add(x.rel);total+=custa;m.soma+=x.tam;m.n++;L.push(x)}};
 /* São Luís inteiro antes de qualquer outro curso, mesmo o que está pela metade */
 const slm=filas.filter(f=>f.slm).sort((a,b)=>b.peso-a.peso),prova=slm.filter(f=>f.peso>1),fora=slm.filter(f=>f.peso<=1),resto=filas.filter(f=>!f.slm);
 meio(prova);enche(prova,1e9);meio(fora);enche(fora,1e9);meio(resto);enche(resto,15);return L}
window.__tabEscolhe=escolhe;
if(!tablet||!window.caches)return;   /* só o tablet baixa */
const ULT='itin_tab_ultima';   /* terminar a aula em andamento e parar */
const parando=()=>{try{return !!+localStorage.getItem(ULT)}catch(e){return false}};
const QUERO='itin_tab_quero';   /* aulas pedidas no botão Baixar: descem mesmo com o automático pausado */
const quer=()=>{try{return JSON.parse(localStorage.getItem(QUERO))||[]}catch(e){return[]}},grq=L=>{try{localStorage.setItem(QUERO,JSON.stringify(L))}catch(e){}};
window.__tabQuero=id=>{grq([...quer().filter(x=>x!==id),id]);try{const n=JSON.parse(localStorage.getItem('itin_tab_nao'))||{};delete n[id];localStorage.setItem('itin_tab_nao',JSON.stringify(n))}catch(e){}window.__tabBaixa(true)};
/* pedido de 02/01 (05:23): vale uma vez no tablet que já está baixando */
try{if(!localStorage.getItem('itin_tab_ped0201')){localStorage.setItem('itin_tab_ped0201','1');if(Object.keys(le()).length)localStorage.setItem(ULT,'1')}}catch(e){}
let indo=false,trava=null,falhas=0;
/* a aula vem em pedaços, vários de uma vez; cada pedaço pronto fica guardado, então o que cair continua de onde parou */
const PED=4*1024*1024,VIAS=8;
const parte=(id,ini)=>new URL('__parte/'+encodeURIComponent(id)+'/'+ini,location.href).href;
async function pedacos(c,x,cam,anda){const n=Math.ceil(x.tam/PED),falta=[];let tem=0,novo=0,prox=0,erro=null,link=null;const t0=Date.now(),freia=()=>!x.manual&&pausado();
 for(let i=0;i<n;i++){const ini=i*PED,len=Math.min(PED,x.tam-ini),r=await c.match(parte(x.id,ini));if(r&&+r.headers.get('Content-Length')===len)tem+=len;else falta.push({ini,len})}
 const pede=()=>link||(link=window.__hdLink(cam).catch(e=>{link=null;throw e}));
 const via=async()=>{while(prox<falta.length&&!erro&&!freia()){const p=falta[prox++];
   for(let t=1;;t++){try{if(!trava||trava.released)await acorda();
       const r=await fetch(await pede(),{headers:{Range:'bytes='+p.ini+'-'+(p.ini+p.len-1)}});
       if(r.status===401)link=null;
       if(r.status!==206&&!(r.status===200&&n===1))throw new Error('O HD não entregou o arquivo.');
       const b=await r.blob();if(b.size!==p.len)throw new Error('o download parou no meio');
       await c.put(parte(x.id,p.ini),new Response(b,{headers:{'Content-Length':String(p.len)}}));
       tem+=p.len;novo+=p.len;anda(tem,novo/1e6/((Date.now()-t0)/1000||1));break}
     catch(e){if(t>=5){erro=e;return}await new Promise(ok=>setTimeout(ok,3000*t))}}}};
 anda(tem,0);
 await Promise.all(Array.from({length:VIAS},via));
 if(erro)throw erro;if(freia())return;
 const juntar=[];for(let i=0;i<n;i++){const r=await c.match(parte(x.id,i*PED));if(!r)throw new Error('faltou um pedaço');juntar.push(await r.blob())}
 const tipo=/\.webm$/i.test(x.rel)?'video/webm':'video/mp4';
 await c.put(chave(x.id),new Response(new Blob(juntar,{type:tipo}),{status:200,headers:{'Content-Type':tipo,'Content-Length':String(x.tam),'X-Nome':encodeURIComponent(x.rel.split('/').pop())}}));
 await apagaPartes(c,id=>id===x.id)}
async function apagaPartes(c,qual){for(const q of await c.keys()){const m=/__parte\/([^/]+)\/\d+$/.exec(q.url);if(m&&qual(decodeURIComponent(m[1])))await c.delete(q)}}
const acorda=async()=>{try{trava=await navigator.wakeLock.request('screen')}catch(e){}};
const pausado=()=>{try{return !!+localStorage.getItem('itin_tab_pausa')}catch(e){return false}};
async function roda(ja){if(ja===true)calada=false;if(indo||pausado()&&!quer().length||navigator.onLine===false)return;const AI=window.AULAS_INST;if(!AI||!AI.length||!window.__aulaK||!window.__hd||!window.__hdLink)return;
 indo=true;
 try{
  const man=await(await window.__hdArquivo(MAN)).json();
  const arquivos=window.__hd.lista(man.a.map(x=>x[0]));arquivos.forEach((f,i)=>f.tam=man.a[i][1]);
  const c=await caches.open(CX),meu=le();
  /* a vista não é apagada sozinha: a tela pergunta (baixadas.js). Enquanto fica, ocupa lugar nos 20 GB */
  const vistas=new Set();for(const cu of AI)for(const a of cu.aulas||[]){if(!a.u)continue;const k=K(a.u);if(k.visto)vistas.add(k.id)}
  for(const id in meu)if(!await c.match(chave(id)))delete meu[id];
  gr(meu);
  /* false = já está no aparelho por conta da pessoa: não conta nos 20 GB */
  const tenho={};for(const cu of AI)for(const a of cu.aulas||[]){if(!a.u)continue;const id=K(a.u).id;if(!meu[id]&&await c.match(chave(id)))tenho[id]=false}
  let guardado=0;for(const id in meu)if(vistas.has(id))guardado+=meu[id];
  const L=escolhe(AI,arquivos,tenho,LIM-guardado);
  /* o que saiu da lista e era deste módulo vai embora, para os 20 GB valerem */
  /* as pedidas à mão vão na frente */
  const manuais=[],pedidas=quer();
  for(const id of pedidas){let achou=null;for(const cu of AI){for(const a of cu.aulas||[]){if(!a.u||K(a.u).id!==id)continue;const f=window.__hd.acha(arquivos,window.__hd.infoDe(cu,a));if(f){achou={id,rel:f.rel,tam:f.tam,curso:cu.nome,manual:true};break}}if(achou)break}
   if(!achou||await c.match(chave(id))){grq(quer().filter(y=>y!==id));if(!achou){diz('⚠️ Essa aula não está no HD');dispatchEvent(new Event('tabmudou'))}}else manuais.push(achou)}
  const quero=new Set([...L.map(x=>x.id),...pedidas]);  await apagaPartes(c,id=>!quero.has(id));
  gr(meu);
  try{navigator.storage&&navigator.storage.persist&&await navigator.storage.persist()}catch(e){}
  const meta=L.reduce((s,x)=>s+(tenho[x.id]===false?0:x.tam),0);
  let feito=0,n=0;
  /* aula com pedaços guardados = a que está em andamento */
  const pela=new Set();for(const q of await c.keys()){const m=/__parte\/([^/]+)\/\d+$/.exec(q.url);if(m)pela.add(decodeURIComponent(m[1]))}
  const fila=[...manuais,...(pausado()?[]:L.filter(x=>!pedidas.includes(x.id)).sort((a,b)=>pela.has(b.id)-pela.has(a.id)))];
  const para=()=>{try{localStorage.setItem('itin_tab_pausa','1');localStorage.removeItem(ULT)}catch(e){}
   const t=Object.values(meu).reduce((s,v)=>s+v,0);falhas=0;diz('⏸️ Parado depois da última aula · '+gb(t)+' GB no tablet');dispatchEvent(new Event('tabmudou'))};
  for(const x of fila){
   if(quer().some(id=>!pedidas.includes(id))){setTimeout(roda,500);return}n++;if(!x.manual&&pausado()){diz('⏸️ Pausado com '+gb(feito)+' GB');return}if(tenho[x.id]===false)continue;if(meu[x.id]&&await c.match(chave(x.id))){feito+=x.tam;continue}
   if(!x.manual&&parando()&&!pela.has(x.id)){para();return}
   const est=async()=>navigator.storage&&navigator.storage.estimate?await navigator.storage.estimate():null;
   let e=await est();const cheio=()=>e&&e.quota&&e.quota-e.usage<x.tam+5e8;
   /* encheu: sai primeiro o que este módulo baixou e não está mais na lista */
   while(cheio()){const sobra=Object.keys(meu).find(id=>!quero.has(id)&&!vistas.has(id));if(!sobra)break;await c.delete(chave(sobra));delete meu[sobra];gr(meu);e=await est()}
   if(cheio()){diz('⚠️ O tablet encheu com '+gb(feito)+' GB de aulas');return}
   const ja=feito,agora=n;
   await pedacos(c,x,man.base+'/'+x.rel,(tem,vel)=>diz('⬇️ Aula '+agora+' de '+fila.length+' · '+gb(ja+tem)+' de '+gb(meta)+' GB'+(vel?' · '+vel.toFixed(1).replace('.',',')+' MB/s':'')));
   if(!x.manual&&pausado()){diz('⏸️ Pausado com '+gb(feito)+' GB');return}
   if(x.manual){grq(quer().filter(y=>y!==x.id));dispatchEvent(new Event('tabmudou'));continue}
   meu[x.id]=x.tam;gr(meu);feito+=x.tam;if(parando()){para();return}dispatchEvent(new Event('tabmudou'))}
  if(parando()&&!pausado()){para();return}
  falhas=0;diz(feito?'✅ '+gb(feito)+' GB de aulas no tablet':'');setTimeout(()=>diz(''),15000)}
 catch(e){falhas++;diz('⚠️ Aulas: '+(e.message||e)+' · tentando de novo');setTimeout(roda,60e3)}
 finally{indo=false;if(!falhas||falhas>60)try{trava&&trava.release()}catch(e){}}}
window.__tabBaixa=roda;
setTimeout(roda,20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(roda,3000)});setInterval(roda,10*60e3);addEventListener('online',()=>setTimeout(roda,5000));
/* aula que não está no YouTube e já está guardada: toca a cópia na própria sala */
const toca=async box=>{if(box.dataset.tb)return;const s=box.closest('.sala'),g=s&&s.dataset.g;if(!g)return;box.dataset.tb='1';
 const k=decodeURIComponent(g);if(!/^gran:/.test(k))return;const u=window.__bxUrl&&await window.__bxUrl(k).catch(()=>null);if(!u||!box.isConnected)return;
 const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.dataset.vk=k;v.src=u;box.classList.remove('sala-fora');box.replaceChildren(v)};
const varre=n=>{if(n.nodeType!==1)return;const b=n.matches('.sala-v.sala-fora')?n:n.querySelector('.sala-v.sala-fora');if(b)toca(b)};
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(varre)}).observe(document.documentElement,{childList:true,subtree:true});
})();
