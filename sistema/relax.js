/* Descanso: vídeos (grade, busca, "a seguir") e podcasts (capas, programa, tocador fixo embaixo).
   Só links: o vídeo toca no player do YouTube e o áudio vem do endereço oficial de cada podcast.
   O tempo daqui é contado à parte (S.leve) e não entra na meta de estudo. */
(function(){
const E=s=>esc(String(s==null?'':s));
const MT={HB:'História do Brasil',HM:'História Mundial',GE:'Geografia',PI:'Política Internacional',EC:'Economia',DI:'Direito',LP:'Português',LI:'Inglês',LE:'Espanhol',CU:'Ciência e cultura'};
const DEV=(()=>{try{return localStorage.getItem('itinerario_dev')||'x'}catch(e){return 'x'}})();
const lento=()=>{window.__ghLento=true;try{save()}catch(e){}finally{window.__ghLento=false}};
const hms=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x};
const falado=s=>{const m=Math.max(1,Math.round((s||0)/60));return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')};
const nv=v=>v>=1e6?(v/1e6).toFixed(v<1e7?1:0).replace('.',',').replace(',0','')+' mi de visualizações':v>=1e3?Math.round(v/1e3)+' mil visualizações':v?v+' visualizações':'';
const sem=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const carrega={};
function script(src){return carrega[src]||(carrega[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete carrega[src];s.remove();no()};document.head.appendChild(s)}))}
/* ordem que muda a cada dia, mas é a mesma durante o dia */
const semente=()=>{const d=new Date();return d.getFullYear()*1e4+d.getMonth()*100+d.getDate()};
function mistura(L,s){let a=(s||semente())>>>0;const r=()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 /* os melhores continuam aparecendo mais perto do começo */
 return L.map((x,i)=>[i/L.length*.9+r(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1])}
const espera=t=>`<p class="rx-aviso">${t}</p>`;
const tempoHoje=()=>{let n=0;const d=dstr(new Date());for(const k in S.leve||{})if(k.startsWith(d))n+=+S.leve[k].s||0;return n};
const linhaTempo=()=>{const n=tempoHoje();return n>=60?`Hoje você passou ${falado(n)} aqui. Esse tempo é de lazer e não entra na meta.`:'O tempo aqui é de lazer e não entra na meta. Se um vídeo ajudar na prova, conte como repertório.'};
function soma(s){const k=dstr(new Date())+'_'+DEV;S.leve=S.leve||{};const r=S.leve[k]||{s:0};S.leve[k]={s:Math.round((+r.s||0)+s),t:Date.now()}}
/* repertório: cada vídeo ou episódio só conta quando o Guilber lança. O tempo dele sai do descanso e vai para as horas, na conta de repertório (fora da meta) */
let IT={};try{IT=JSON.parse(localStorage.getItem('rx_it')||'{}')||{}}catch(e){}
const hx=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h.toString(36)};
const repOn=k=>!!(S.rep&&S.rep[k]&&S.rep[k].on);
const guardaIT=()=>{const L=dstr(new Date(Date.now()-14*864e5));for(const k in IT){for(const d in IT[k])if(d<L)delete IT[k][d];if(!Object.keys(IT[k]).length)delete IT[k]}try{localStorage.setItem('rx_it',JSON.stringify(IT))}catch(e){}};
function moveLeve(d,s){const k=d+'_'+DEV;S.leve=S.leve||{};S.leve[k]={s:Math.max(0,Math.round((+(S.leve[k]||{}).s||0)+s)),t:Date.now()}}
function poeRep(k,d,s,inf){if(!S.horas||typeof S.horas!=='object')S.horas={};S.horas['rp_'+d+'_'+hx(k)+'_'+DEV]={d,c:'rep',o:'rep',k,s:Math.round(s),b:Math.round(s),m:MT[inf.m]&&inf.m!=='CU'?inf.m:'GR',n:String(inf.n).slice(0,120),t:Date.now()}}
function infoIt(k){if(k.startsWith('yt:')){const x=POR[k.slice(3)];return x?{m:x.m,n:x.t+' · '+x.c}:null}return TOCA&&TOCA.k===k?{m:TOCA.p.m,n:TOCA.e[0]+' · '+TOCA.p.n}:null}
window.__rxRep=(k,on)=>{const inf=infoIt(k);if(on&&!inf)return;S.rep=S.rep||{};S.rep[k]={on:on?1:0,t:Date.now()};
 if(on)for(const d in IT[k]||{}){poeRep(k,d,IT[k][d],inf);moveLeve(d,-IT[k][d])}
 else for(const q in S.horas||{}){const r=S.horas[q];if(r&&r.c==='rep'&&r.k===k&&!r.x){r.x=1;r.t=Date.now();moveLeve(r.d,+r.s||0)}}
 save()};
function contaIt(k,s){const d=dstr(new Date()),o=IT[k]=IT[k]||{};o[d]=(+o[d]||0)+s;guardaIT();const inf=repOn(k)&&infoIt(k);if(inf)poeRep(k,d,o[d],inf);else soma(s)}
const txRep=k=>repOn(k)?'✓ No repertório':'Contar como repertório';
const cor=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return h};
const salvo=(o,id)=>!!(S[o]&&S[o][id]&&S[o][id].on);
const troca=(o,id)=>{S[o]=S[o]||{};S[o][id]={on:salvo(o,id)?0:1,t:Date.now()};save()};

/* ================= VÍDEOS ================= */
let VID=null,POR={},vM='',vG='',vB='',vC='',vN=0,VER=null,LISTA=[];
const chv=id=>'yt:'+id,visto=id=>window.__vtVisto&&__vtVisto(chv(id)),reg=id=>window.__vtRec?__vtRec(chv(id)):null;
async function temVideos(){if(VID)return;await script(__arq('videos.js'));const D=window.VIDEOS;VID=[];
 for(const m in D.m)for(const x of D.m[m]){const o={id:x[0],t:x[1],c:D.c[x[2]],f:(D.f||[])[x[2]]||'',d:x[3],v:x[4],g:D.g[x[5]],pv:x[7]||0,l:x[6]||(m==='LI'?'en':m==='LE'?'es':'pt'),m,b:''};o.b=sem(o.t+' '+o.c+' '+MT[m]+' '+o.g+(o.l==='en'?' ingles english':o.l==='es'?' espanhol espanol':''));VID.push(o);POR[o.id]=o}}
/* Inglês e Espanhol têm as aulas do idioma e também história, geopolítica etc. falados nele */
const IDI={LI:'en',LE:'es'},naAba=(x,m)=>x.m===m||(IDI[m]&&x.l===IDI[m]),temaDe=(x,m)=>x.m===m?x.g:MT[x.m];
function filtraV(){let L=VID;
 if(vB){const p=sem(vB).split(/\s+/).filter(Boolean);return L.filter(x=>p.every(w=>x.b.includes(w))).slice(0,300)}
 if(vC)return L.filter(x=>x.c===vC).sort((a,b)=>b.v-a.v);
 if(vM==='salvos')return Object.entries(S.rxv||{}).filter(([,r])=>r.on).sort((a,b)=>b[1].t-a[1].t).map(([k])=>POR[k]).filter(Boolean);
 if(vM==='hist')return VID.map(x=>[x,reg(x.id)]).filter(x=>x[1]&&x[1].ts).sort((a,b)=>b[1].ts-a[1].ts).map(x=>x[0]);
 if(vM==='voce')return mistura(L.filter(x=>x.pv&&!visto(x.id)));
 if(vM==='nost')return L.filter(x=>x.c==='Canal Nostalgia').sort((a,b)=>b.v-a.v);
 if(vM){L=L.filter(x=>naAba(x,vM)&&(!vG||temaDe(x,vM)===vG));return mistura(L)}
 /* início: um pouco de cada matéria, sem o que já foi visto */
 const F={VC:6,HB:2,HM:3,GE:2,PI:2,EC:1,CU:1,DI:1,LP:1,LI:1,LE:1},Q={};for(const m in F)Q[m]=mistura(L.filter(x=>(m==='VC'?x.pv:x.m===m&&!x.pv)&&!visto(x.id)));
 const o=[];for(let i=0;o.length<800&&Object.values(Q).some(q=>q.length);i++){const r=[];for(const m in F)r.push(...Q[m].splice(0,F[m]));o.push(...mistura(r,semente()+i))}
 return o}
const capaV=(x,cl)=>{const r=reg(x.id),p=visto(x.id)?100:r&&r.d&&r.t>=5?Math.min(100,r.t/r.d*100):0;return`<span class="rv-capa ${cl||''}"><img loading="lazy" decoding="async" src="https://i.ytimg.com/vi/${x.id}/hqdefault.jpg" alt=""><em>${hms(x.d)}</em>${visto(x.id)?'<strong>✓ Visto</strong>':''}${p?`<i style="width:${p.toFixed(0)}%"></i>`:''}</span>`};
const parou=x=>{if(visto(x.id))return'';const r=reg(x.id);return r&&r.t>=10?`<small class="rv-par">Parou em ${hms(r.t)}${r.d?` · faltam ${falado(r.d-r.t)}`:''}</small>`:''};
const selo=x=>x.l==='en'?'Em inglês':x.l==='es'?'Em espanhol':'';
/* foto oficial do canal; sem foto (ou sem internet), a inicial do nome */
const av=x=>`<span class="rv-av" style="--h:${cor(x.c)}" aria-hidden="true">${E(x.c.trim()[0])}${x.f?`<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${E(x.f)}" alt="" onerror="this.remove()">`:''}</span>`;
const cartV=x=>`<article class="rv-c"><button type="button" class="rv-ab" data-v="${x.id}" aria-label="Assistir: ${E(x.t)}">${capaV(x)}</button>
 <div class="rv-inf">${av(x)}<div><button type="button" class="rv-t" data-v="${x.id}">${E(x.t)}</button><button type="button" class="rv-cn" data-c="${E(x.c)}">${E(x.c)}</button>${x.v?`<small>${nv(x.v)}</small>`:''}<small>${[MT[x.m],x.m!=='LI'&&x.m!=='LE'?selo(x):''].filter(Boolean).join(' · ')}</small>${parou(x)}</div>
 <button type="button" class="rv-sv${salvo('rxv',x.id)?' on':''}" data-s="${x.id}" aria-pressed="${salvo('rxv',x.id)}" aria-label="Salvar para ver depois" title="Salvar para ver depois">${ICO.marca}</button></div></article>`;
const ICO={marca:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4.5L6 20z"/></svg>',play:'<svg viewBox="0 0 24 24" class="ch" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',pausa:'<svg viewBox="0 0 24 24" class="ch" aria-hidden="true"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/></svg>',
 ant:'<svg viewBox="0 0 24 24" class="ch" aria-hidden="true"><path d="M6 5h2.2v14H6zM19 5v14L9 12z"/></svg>',prox:'<svg viewBox="0 0 24 24" class="ch" aria-hidden="true"><path d="M15.8 5H18v14h-2.2zM5 5l10 7-10 7z"/></svg>',x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',lupa:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>'};
const chip=(on,at,t)=>`<button type="button" class="rx-chip${on?' on':''}" aria-pressed="${on}" ${at}>${t}</button>`;
const buscaH=(id,ph,v)=>`<form class="rx-busca" role="search" onsubmit="return false"><input id="${id}" type="search" placeholder="${ph}" aria-label="${ph}" value="${E(v)}" autocomplete="off"><span>${ICO.lupa}</span></form>`;
function chipsV(){const mats=Object.keys(MT).filter(m=>VID.some(x=>x.m===m)&&m);
 let h=`<div class="rx-chips">${chip(!vM,'data-m=""','Tudo')}${VID.some(x=>x.pv)?chip(vM==='voce','data-m="voce"','Para você'):''}${chip(vM==='nost','data-m="nost"','Canal Nostalgia')}${mats.map(m=>chip(vM===m,`data-m="${m}"`,MT[m])).join('')}${chip(vM==='salvos','data-m="salvos"','Salvos')}${chip(vM==='hist','data-m="hist"','Histórico')}</div>`;
 if(MT[vM]){let g=[...new Set(VID.filter(x=>naAba(x,vM)).map(x=>temaDe(x,vM)))];if(IDI[vM]){const c=Object.values(MT);g=g.filter(t=>c.includes(t)).concat(g.filter(t=>!c.includes(t)))}h+=`<div class="rx-chips rx-sub">${chip(!vG,'data-g=""','Todos os temas')}${g.map(t=>chip(vG===t,`data-g="${E(t)}"`,E(t))).join('')}</div>`}
 return h}
let OBS=null;
function maisV(){const g=document.getElementById('rvGrade');if(!g)return;const L=LISTA.slice(vN,vN+24);g.insertAdjacentHTML('beforeend',L.map(cartV).join(''));vN+=L.length;const f=document.getElementById('rvFim');if(f&&vN>=LISTA.length)f.remove()}
function gradeV(){LISTA=filtraV();vN=0;const el=document.getElementById('rvLista');if(!el)return;
 const vazio=vB?'Nenhum vídeo com essas palavras. Tente um tema, como "Vargas" ou "Guerra Fria".':vM==='salvos'?'Nada salvo ainda. Toque na fitinha de um vídeo para guardar aqui.':vM==='hist'?'Os vídeos que você abrir aparecem aqui.':'Você já viu tudo deste tema.';
 const c=!vM&&!vB&&!vC?VID.map(x=>[x,reg(x.id)]).filter(x=>x[1]&&x[1].t>=30&&!visto(x[0].id)).sort((a,b)=>b[1].ts-a[1].ts).slice(0,4).map(x=>x[0]):[];
 el.innerHTML=(vC?`<div class="rv-canal">${av(LISTA[0]||{c:vC})}<div><h2>${E(vC)}</h2><small>${LISTA.length} ${LISTA.length===1?'vídeo escolhido':'vídeos escolhidos'}</small></div><button type="button" class="b" data-c="">Fechar canal</button></div>`:'')
  +(c.length?`<h2 class="rx-h">Continuar assistindo</h2><div class="rv-grade">${c.map(cartV).join('')}</div><h2 class="rx-h">Para você hoje</h2>`:'')
  +(LISTA.length?'<div class="rv-grade" id="rvGrade"></div><div id="rvFim" class="rv-fim"></div>':espera(vazio));
 if(LISTA.length){maisV();OBS&&OBS.disconnect();const f=document.getElementById('rvFim');if(f){OBS=new IntersectionObserver(e=>{if(e[0].isIntersecting){maisV();const f2=document.getElementById('rvFim');if(f2){OBS.unobserve(f2);OBS.observe(f2)}}},{rootMargin:'900px'});OBS.observe(f)}}}
function seguintes(x){const T=mistura(VID.filter(y=>y.id!==x.id&&y.m===x.m&&y.g===x.g&&!visto(y.id)),cor(x.id)+1),O=mistura(VID.filter(y=>y.id!==x.id&&y.m===x.m&&y.g!==x.g&&!visto(y.id)),cor(x.id)+2);return T.slice(0,14).concat(O.slice(0,10))}
const autoLe=()=>{try{return localStorage.getItem('rx_auto')!=='0'}catch(e){return true}};
function telaVer(){const x=POR[VER];if(!x){VER=null;return paginaV()}
 const fr=document.getElementById('rvFr');if(fr&&fr.dataset.id===x.id)return; /* já está tocando: não recria o player */
 window.__ytFecha&&__ytFecha();paraPod();
 const r=window.__vtGet&&__vtGet(chv(x.id)),t0=r&&r.t>=10?r.t:0,sg=seguintes(x);PROX=sg[0]&&sg[0].id;
 app.innerHTML=`<div class="rx rv rv-ver"><div class="rv-esq"><button type="button" class="b rv-volta" data-volta>‹ Voltar aos vídeos</button>
  <div class="rv-play"><iframe id="rvFr" data-id="${x.id}" src="https://www.youtube-nocookie.com/embed/${x.id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1${t0?'&start='+t0:''}&origin=${encodeURIComponent(location.origin)}" title="${E(x.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
  <p class="rv-onde" id="rvOnde" role="status">${ondeTx(x)}</p><h1>${E(x.t)}</h1><div class="rv-dono">${av(x)}<div><button type="button" class="rv-cn" data-c="${E(x.c)}">${E(x.c)}</button><small>${[nv(x.v),MT[x.m],x.g!==x.c?x.g:''].filter(Boolean).map(E).join(' · ')}</small></div>
  <div class="rv-acoes"><button type="button" class="b" data-visto="${x.id}" aria-pressed="${visto(x.id)}">${visto(x.id)?'✓ Visto':'Marcar como visto'}</button><button type="button" class="b${repOn(chv(x.id))?' p':''}" data-rep="${chv(x.id)}" aria-pressed="${repOn(chv(x.id))}">${txRep(chv(x.id))}</button><button type="button" class="b${salvo('rxv',x.id)?' p':''}" data-s="${x.id}" data-txt="1">${salvo('rxv',x.id)?'Salvo':'Salvar'}</button><a class="b" href="https://www.youtube.com/watch?v=${x.id}" target="_blank" rel="noopener">Abrir no YouTube</a></div></div></div>
  <section class="rv-dir"><div class="rv-seg"><h2>A seguir</h2><label><input type="checkbox" id="rvAuto"${autoLe()?' checked':''}> Tocar em sequência</label></div>${sg.map(y=>`<button type="button" class="rv-l" data-v="${y.id}">${capaV(y,'p')}<span><b>${E(y.t)}</b><small>${E(y.c)}</small><small>${nv(y.v)}</small>${parou(y)}</span></button>`).join('')}</section></div>`;
 window.__ytAtual={k:chv(x.id),t:t0,d:x.d,leve:1};if(window.__ytOuvir)__ytOuvir(document.getElementById('rvFr'))}
let PROX=null;
/* recado embaixo do vídeo: de onde continuou ou se já viu até o fim */
function ondeTx(x){if(visto(x.id))return'✓ Você já viu este vídeo até o fim.';const r=reg(x.id);return r&&r.t>=10?`Você parou em ${hms(r.t)}. O vídeo continua daí.`:'O ponto em que você parar fica guardado.'}
function paginaV(){document.body.classList.add('pg-rx');
 if(!VID){app.innerHTML=`<div class="rx rv">${espera('Carregando os vídeos…')}</div>`;temVideos().then(()=>page==='videos'&&render()).catch(()=>{if(page==='videos')app.innerHTML=`<div class="rx rv">${espera('Não consegui carregar os vídeos. Confira a internet e abra de novo.')}</div>`});return}
 if(VER)return telaVer();
 app.innerHTML=`<div class="rx rv"><h1 class="rx-tit">Vídeos</h1>${buscaH('rvQ','Pesquisar entre '+VID.length.toLocaleString('pt-BR')+' vídeos',vB)}<div id="rvChips">${chipsV()}</div><div id="rvLista"></div><p class="rx-tempo">${linhaTempo()}</p></div>`;gradeV()}
function abreV(id){VER=id;if(page!=='videos')go('videos');else render();scrollTo(0,0)}

/* ================= PODCASTS ================= */
let POD=null,pP=null,pM='',pB='',pN=60;
const AU=new Audio();AU.preload='none';let TOCA=null,FILA=[],ultS=0,dorme=0;
const hs=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h.toString(36)};
const chp=(p,e)=>hs(p.n+'|'+e[0]+'|'+e[1]),rp=k=>S.pod&&S.pod[k];
async function temPods(){if(POD)return;await script('sistema/podcasts.js?d='+dstr(new Date()));POD=window.PODCASTS.p;POD.forEach((p,i)=>{p.x=i;p.b=sem(p.n+' '+p.a+' '+MT[p.m])})}
const dataE=d=>d?new Date(d+'T12:00').toLocaleDateString('pt-BR',{day:'numeric',month:'short',year:'numeric'}).replace(/\./g,''):'';
const capaP=(p,cl)=>`<img class="${cl||''}" loading="lazy" decoding="async" src="${E(p.i)}" alt="">`;
const cartP=p=>`<div class="rp-c"><button type="button" class="rp-ab" data-p="${p.x}">${capaP(p)}<b>${E(p.n)}</b><small>${E(MT[p.m])}</small></button><button type="button" class="rp-pl" data-pt="${p.x}" aria-label="Tocar ${E(p.n)}">${ICO.play}</button></div>`;
const linhaE=(p,e,i,cp)=>{const k=chp(p,e),r=rp(k),at=TOCA&&TOCA.k===k,to=at&&!AU.paused;return`<div class="rp-e${at?' rp-on':''}" data-k="${k}"><button type="button" class="rp-ep" data-e="${p.x}:${i}" aria-label="${to?'Pausar':'Tocar'}: ${E(e[0])}">${to?ICO.pausa:ICO.play}</button>${cp?`<button type="button" class="rp-mini" data-p="${p.x}" aria-label="Abrir ${E(p.n)}">${capaP(p)}</button>`:''}
 <div class="rp-tx"><b>${E(e[0])}</b><small>${cp?E(p.n)+' · ':''}${[dataE(e[1]),e[2]?falado(e[2]):''].filter(Boolean).join(' · ')}${r&&r.ok?' · ouvido':r&&r.p>30?' · parou em '+hms(r.p):''}</small>${!cp&&e[4]?`<p>${E(e[4])}</p>`:''}${r&&!r.ok&&r.p>30&&r.d?`<span class="rp-bar"><i style="width:${Math.min(100,r.p/r.d*100).toFixed(0)}%"></i></span>`:''}</div>
 <button type="button" class="rv-sv${salvo('rxp',k)?' on':''}" data-sp="${k}" aria-pressed="${salvo('rxp',k)}" aria-label="Salvar episódio" title="Salvar episódio">${ICO.marca}</button></div>`};
const todosE=()=>{const o=[];POD.forEach(p=>p.e.forEach((e,i)=>o.push([p,e,i])));return o};
function corpoP(){
 if(pB){const w=sem(pB).split(/\s+/).filter(Boolean),P=POD.filter(p=>w.every(x=>p.b.includes(x))),L=todosE().filter(([p,e])=>{const b=sem(e[0]+' '+p.n);return w.every(x=>b.includes(x))}).slice(0,60);FILA=L;
  return (P.length?`<h2 class="rx-h">Programas</h2><div class="rp-gr">${P.map(cartP).join('')}</div>`:'')+(L.length?`<h2 class="rx-h">Episódios</h2><div class="rp-lst">${L.map(([p,e,i])=>linhaE(p,e,i,1)).join('')}</div>`:'')+(!P.length&&!L.length?espera('Nada com essas palavras. Tente um tema, como "Império" ou "Oriente Médio".'):'')}
 if(pP!==null){const p=POD[pP];FILA=p.e.map((e,i)=>[p,e,i]);return`<header class="rp-cab" style="--h:${cor(p.n)}">${capaP(p)}<div><small>Podcast · ${E(MT[p.m])}</small><h1>${E(p.n)}</h1><p>${E(p.d)}</p><small>${E(p.a)} · ${p.e.length} episódios</small></div></header>
  <div class="rp-ac"><button type="button" class="rp-gde" data-pt="${p.x}" aria-label="Tocar">${ICO.play}</button><button type="button" class="b" data-volta>‹ Todos os podcasts</button></div><div class="rp-lst">${p.e.slice(0,pN).map((e,i)=>linhaE(p,e,i)).join('')}</div>${p.e.length>pN?'<button type="button" class="b rp-mais" data-mais>Mostrar mais episódios</button>':''}`}
 if(pM==='salvos'){const L=todosE().filter(([p,e])=>salvo('rxp',chp(p,e)));FILA=L;return L.length?`<h2 class="rx-h">Episódios salvos</h2><div class="rp-lst">${L.map(([p,e,i])=>linhaE(p,e,i,1)).join('')}</div>`:espera('Nada salvo ainda. Toque na fitinha de um episódio para guardar aqui.')}
 const and=todosE().map(x=>[x,rp(chp(x[0],x[1]))]).filter(x=>x[1]&&!x[1].ok&&x[1].p>30).sort((a,b)=>b[1].t-a[1].t).slice(0,5).map(x=>x[0]);
 if(pM){const P=POD.filter(p=>p.m===pM),N=P.flatMap(p=>p.e.slice(0,30).map((e,i)=>[p,e,i])).sort((a,b)=>b[1][1].localeCompare(a[1][1])).slice(0,30);FILA=N;
  return`<h2 class="rx-h">${E(MT[pM])}</h2><div class="rp-gr">${P.map(cartP).join('')}</div><h2 class="rx-h">Mais recentes</h2><div class="rp-lst">${N.map(([p,e,i])=>linhaE(p,e,i,1)).join('')}</div>`}
 const h=new Date().getHours(),oi=h<5?'Boa noite':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite',dest=['Xadrez Verbal','História FM','História em Meia Hora','Petit Journal','História Preta','Geopizza'].map(n=>POD.find(p=>p.n===n)).filter(Boolean);
 FILA=and;
 return`<h2 class="rp-oi">${oi}, Guilber</h2><div class="rp-rap">${dest.map(p=>`<button type="button" data-p="${p.x}">${capaP(p)}<b>${E(p.n)}</b></button>`).join('')}</div>${and.length?`<h2 class="rx-h">Continuar ouvindo</h2><div class="rp-lst">${and.map(([p,e,i])=>linhaE(p,e,i,1)).join('')}</div>`:''}
 ${Object.keys(MT).map(m=>{const P=POD.filter(p=>p.m===m);return P.length?`<div class="rp-hh"><h2 class="rx-h">${E(MT[m])}</h2><button type="button" data-pm="${m}">Mostrar tudo</button></div><div class="rp-fx">${P.map(cartP).join('')}</div>`:''}).join('')}`}
const chipsP=()=>`<div class="rx-chips">${chip(!pM&&pP===null,'data-pm=""','Início')}${Object.keys(MT).filter(m=>POD.some(p=>p.m===m)).map(m=>chip(pM===m,`data-pm="${m}"`,MT[m])).join('')}${chip(pM==='salvos','data-pm="salvos"','Salvos')}</div>`;
function paginaP(){document.body.classList.add('pg-rx');
 if(!POD){app.innerHTML=`<div class="rx rp"><div class="rp-m">${espera('Carregando os podcasts…')}</div></div>`;temPods().then(()=>page==='podcasts'&&render()).catch(()=>{if(page==='podcasts')app.innerHTML=`<div class="rx rp"><div class="rp-m">${espera('Não consegui carregar os podcasts. Confira a internet e abra de novo.')}</div></div>`});return}
 app.innerHTML=`<div class="rx rp"><nav class="rp-bib" aria-label="Programas"><h2>Sua biblioteca</h2>${POD.map(p=>`<button type="button" data-p="${p.x}"${pP===p.x?' aria-current="true"':''}>${capaP(p)}<span><b>${E(p.n)}</b><small>${E(MT[p.m])}</small></span></button>`).join('')}</nav>
 <div class="rp-m">${buscaH('rpQ','Buscar programa ou episódio',pB)}<div id="rpChips">${chipsP()}</div><div id="rpCorpo">${corpoP()}</div><p class="rx-tempo">${linhaTempo()}</p></div></div>`}
const refazP=()=>{if(page==='podcasts'&&POD){const c=document.getElementById('rpCorpo');if(c)c.innerHTML=corpoP()}};
/* tocador */
const bar=document.createElement('section');bar.id='rpBarra';bar.hidden=true;bar.setAttribute('aria-label','Tocador de podcast');
bar.innerHTML=`<button type="button" class="rb-q" data-b="abre"><img alt=""><span><b></b><small></small></span></button>
<div class="rb-c"><div class="rb-bt"><button type="button" data-b="ant" aria-label="Episódio anterior">${ICO.ant}</button><button type="button" data-b="-15" aria-label="Voltar 15 segundos">−15</button><button type="button" class="rb-p" data-b="play" aria-label="Tocar ou pausar">${ICO.play}</button><button type="button" data-b="30" aria-label="Avançar 30 segundos">+30</button><button type="button" data-b="prox" aria-label="Próximo episódio">${ICO.prox}</button></div>
<div class="rb-l"><span class="rb-t">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="Ponto do episódio"><span class="rb-d">0:00</span></div></div>
<div class="rb-o"><button type="button" data-b="rep" aria-pressed="false" title="Contar este episódio como repertório">Repertório</button><button type="button" data-b="vel" aria-label="Velocidade">1x</button><button type="button" data-b="sono" aria-label="Desligar sozinho">Timer</button><button type="button" data-b="fecha" aria-label="Fechar o tocador">${ICO.x}</button></div><p class="rb-er" role="status"></p>`;
document.body.appendChild(bar);
const $=q=>bar.querySelector(q),rng=$('input');let arr=false;
let vel=1;try{vel=+localStorage.getItem('rx_vel')||1}catch(e){}
function guarda(fim){if(!TOCA)return;const d=isFinite(AU.duration)&&AU.duration||TOCA.e[2]||0,p=AU.currentTime||0;if(!fim&&p<3)return;S.pod=S.pod||{};const ok=fim||(d>60&&p>d-30);S.pod[TOCA.k]={p:ok?0:Math.floor(p),d:Math.floor(d),t:Date.now(),...(ok||(rp(TOCA.k)||{}).ok?{ok:1}:{})};ultS=Date.now();lento()}
function livraBolha(){for(const id of ['pomoBolha','pomoBox']){const p=document.getElementById(id);if(!p)continue;p.style.translate='';if(bar.hidden)continue;const a=p.getBoundingClientRect(),b=bar.getBoundingClientRect();if(a.height&&a.bottom>b.top-6&&a.top<b.bottom&&a.right>b.left&&a.left<b.right)p.style.translate='0 '+Math.round(b.top-10-a.bottom)+'px'}}
setInterval(()=>{if(TOCA)livraBolha()},1500);
function pintaB(){const on=!!TOCA;if(bar.hidden===on)setTimeout(livraBolha,30);bar.hidden=!on;document.body.classList.toggle('pod-on',on);if(!on)return;const d=isFinite(AU.duration)&&AU.duration||TOCA.e[2]||0;
 $('.rb-p').innerHTML=AU.paused?ICO.play:ICO.pausa;$('.rb-t').textContent=hms(AU.currentTime);$('.rb-d').textContent=hms(d);if(!arr){rng.value=d?AU.currentTime/d*1000:0;rng.style.setProperty('--p',(d?AU.currentTime/d*100:0)+'%')}
 {const b=$('[data-b=rep]'),on=repOn(TOCA.k);b.textContent=on?'✓ Repertório':'Repertório';b.setAttribute('aria-pressed',on)}$('[data-b=vel]').textContent=String(vel).replace('.',',')+'x';$('[data-b=sono]').textContent=dorme?Math.max(1,Math.ceil((dorme-Date.now())/60000))+' min':'Timer'}
function toca(p,e,i,lista){const k=chp(p,e);if(TOCA&&TOCA.k===k){AU.paused?AU.play().catch(erroP):AU.pause();return}
 guarda();if(page==='videos'&&VER){}const a=window.__ytAtual;if(a&&a.ifr)try{a.ifr.contentWindow.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}),'*')}catch(x){}
 TOCA={k,p,e,i,l:lista&&lista.length?lista.slice():p.e.map((y,j)=>[p,y,j])};$('.rb-er').textContent='';
 const r=rp(k),t0=r&&r.p>15?r.p:0;AU.src=e[3];AU.playbackRate=AU.defaultPlaybackRate=vel;if(t0)AU.addEventListener('loadedmetadata',()=>{if(TOCA&&TOCA.k===k)try{AU.currentTime=t0}catch(x){}},{once:true});
 AU.play().catch(erroP);$('img').src=p.i;$('.rb-q b').textContent=e[0];$('.rb-q small').textContent=p.n;
 if('mediaSession' in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:e[0],artist:p.n,album:MT[p.m],artwork:[{src:p.i,sizes:'300x300'}]})}catch(x){}
 pintaB();refazP()}
const erroP=x=>{if(x&&x.name==='AbortError')return;if(TOCA)$('.rb-er').textContent=x&&x.name==='NotAllowedError'?'Toque no play para começar.':'Este episódio não abriu. Tente outro ou confira a internet.'};
function pula(n){if(!TOCA)return;const j=TOCA.l.findIndex(([p,e])=>chp(p,e)===TOCA.k),x=TOCA.l[j+n];if(x)toca(x[0],x[1],x[2],TOCA.l)}
function paraPod(){if(TOCA&&!AU.paused)AU.pause()}
AU.addEventListener('timeupdate',()=>{pintaB();if(Date.now()-ultS>20000)guarda()});
AU.addEventListener('pause',()=>{guarda();pintaB();refazP()});AU.addEventListener('play',()=>{$('.rb-er').textContent='';pintaB();refazP()});
AU.addEventListener('ended',()=>{guarda(true);pula(1)});AU.addEventListener('error',()=>{if(TOCA&&AU.getAttribute('src'))erroP()});
addEventListener('pagehide',()=>{if(TOCA&&!AU.paused)guarda()});
rng.oninput=()=>{arr=true;const d=isFinite(AU.duration)&&AU.duration||0;rng.style.setProperty('--p',rng.value/10+'%');$('.rb-t').textContent=hms(d*rng.value/1000)};
rng.onchange=()=>{const d=isFinite(AU.duration)&&AU.duration||0;if(d)AU.currentTime=d*rng.value/1000;arr=false};
const VEL=[1,1.25,1.5,1.75,2,.8],SONO=[0,15,30,60];let iS=0;
const ACT={rep:()=>__rxRep(TOCA.k,!repOn(TOCA.k)),play:()=>AU.paused?AU.play().catch(erroP):AU.pause(),'-15':()=>{AU.currentTime=Math.max(0,AU.currentTime-15)},'30':()=>{AU.currentTime=Math.min(AU.duration||1e9,AU.currentTime+30)},ant:()=>pula(-1),prox:()=>pula(1),
 vel:()=>{vel=VEL[(VEL.indexOf(vel)+1)%VEL.length];AU.playbackRate=AU.defaultPlaybackRate=vel;try{localStorage.setItem('rx_vel',vel)}catch(e){}},sono:()=>{iS=(iS+1)%SONO.length;dorme=SONO[iS]?Date.now()+SONO[iS]*60000:0},
 fecha:()=>{guarda();AU.pause();TOCA=null;AU.removeAttribute('src');AU.load();dorme=0;iS=0;refazP()},abre:()=>{pP=TOCA.p.x;pM='';pB='';pN=60;go('podcasts')}};
bar.onclick=e=>{const b=e.target.closest('[data-b]');if(b&&TOCA){ACT[b.dataset.b]();pintaB()}};
if('mediaSession' in navigator)for(const[a,f]of[['play','play'],['pause','play'],['seekbackward','-15'],['seekforward','30'],['previoustrack','ant'],['nexttrack','prox']])try{navigator.mediaSession.setActionHandler(a,()=>TOCA&&ACT[f]())}catch(e){}

/* ================= comum ================= */
document.getElementById('app').addEventListener('click',e=>{if(page!=='videos'&&page!=='podcasts')return;const q=s=>e.target.closest(s);let b;
 if(b=q('[data-s]')){troca('rxv',b.dataset.s);const on=salvo('rxv',b.dataset.s);if(b.dataset.txt){b.textContent=on?'Salvo':'Salvar';b.classList.toggle('p',on)}else{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}return}
 if(b=q('[data-sp]')){troca('rxp',b.dataset.sp);const on=salvo('rxp',b.dataset.sp);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);return}
 if(b=q('[data-visto]')){const id=b.dataset.visto,k=chv(id),on=!visto(id);S.aulaOk=S.aulaOk||{};if(on)S.aulaOk[k]=true;else{delete S.aulaOk[k];if(S.vt&&S.vt[k])S.vt[k]=Object.assign({},S.vt[k],{ok:0,ts:Date.now()})}save();b.textContent=on?'✓ Visto':'Marcar como visto';b.setAttribute('aria-pressed',on);const o=document.getElementById('rvOnde');if(o)o.textContent=ondeTx(POR[id]);return}
 if(b=q('[data-rep]')){const k=b.dataset.rep,on=!repOn(k);__rxRep(k,on);b.textContent=txRep(k);b.classList.toggle('p',on);b.setAttribute('aria-pressed',on);return}
 if(b=q('[data-v]'))return abreV(b.dataset.v);
 if(b=q('[data-c]')){vC=b.dataset.c;vB='';VER=null;render();scrollTo(0,0);return}
 if(b=q('[data-m]')){vM=b.dataset.m;vG='';vB='';vC='';render();return}
 if(b=q('[data-g]')){vG=b.dataset.g;document.getElementById('rvChips').innerHTML=chipsV();gradeV();return}
 if(b=q('[data-pt]')){const p=POD[+b.dataset.pt],a=p.e.map((y,j)=>[p,y,j]),x=a.find(y=>{const r=rp(chp(p,y[1]));return r&&!r.ok&&r.p>30})||a.find(y=>!(rp(chp(p,y[1]))||{}).ok)||a[0];if(TOCA&&TOCA.p===p)return ACT.play();return toca(x[0],x[1],x[2],a)}
 if(b=q('[data-p]')){pP=+b.dataset.p;pM='';pB='';pN=60;render();scrollTo(0,0);return}
 if(b=q('[data-pm]')){pM=b.dataset.pm;pP=null;pB='';render();scrollTo(0,0);return}
 if(b=q('[data-e]')){const[a,i]=b.dataset.e.split(':').map(Number),p=POD[a];return toca(p,p.e[i],i,FILA)}
 if(q('[data-mais]')){pN+=100;refazP();return}
 if(q('[data-volta]')){if(page==='videos')VER=null;else pP=null;render();scrollTo(0,0)}});
let tq=null;document.getElementById('app').addEventListener('input',e=>{const t=e.target;if(t.id==='rvQ'||t.id==='rpQ'){clearTimeout(tq);tq=setTimeout(()=>{if(t.id==='rvQ'){vB=t.value.trim();if(vB){vC='';vM='';vG=''}document.getElementById('rvChips').innerHTML=chipsV();gradeV()}else{pB=t.value.trim();if(pB)pP=null;document.getElementById('rpChips').innerHTML=chipsP();refazP()}},220)}});
document.getElementById('app').addEventListener('change',e=>{if(e.target.id==='rvAuto')try{localStorage.setItem('rx_auto',e.target.checked?'1':'0')}catch(x){}});
let fimDe='';
setInterval(()=>{const a=window.__ytAtual,v=a&&a.leve&&a.st===1,p=TOCA&&!AU.paused;if(v)contaIt(a.k,5);else if(p)contaIt(TOCA.k,5);
 if(v&&page==='videos'&&VER&&visto(VER)){const b=document.querySelector('[data-visto]');if(b&&b.getAttribute('aria-pressed')!=='true'){b.textContent='✓ Visto';b.setAttribute('aria-pressed','true');const o=document.getElementById('rvOnde');if(o)o.textContent=ondeTx(POR[VER])}}
 if(dorme&&Date.now()>dorme){dorme=0;iS=0;AU.pause()}
 if(a&&a.leve&&a.st===0&&a.tocou&&fimDe!==a.k){fimDe=a.k;if(page==='videos'&&autoLe()&&PROX)abreV(PROX)}},5000);
window.EXTRA=window.EXTRA||{};EXTRA.videos=paginaV;EXTRA.podcasts=paginaP;
const r0=window.render;window.render=function(){if(page!=='videos'){const a=window.__ytAtual;if(a&&a.leve){window.__ytFecha&&__ytFecha()}VER=null}document.body.classList.toggle('pg-pod',page==='podcasts');if(page!=='videos'&&page!=='podcasts')document.body.classList.remove('pg-rx');return r0.apply(this,arguments)};
/* tocar no item do menu ou na aba volta para o começo */
const g0=window.go;window.go=function(p){if(p==='videos'&&page==='videos')VER=null;return g0.apply(this,arguments)};

const st=document.createElement('style');st.textContent=`
@media(min-width:761px){body.pg-rx main#app{max-width:1680px;padding:22px 28px 90px}}
.rx button{font:inherit;color:inherit}.rx svg,#rpBarra svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;display:block}.rx svg.ch,#rpBarra svg.ch{fill:currentColor;stroke:none}
.rx button:focus-visible,#rpBarra button:focus-visible,.rx a:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.rx-tit{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.rx-busca{position:relative;max-width:600px;margin:0 auto 14px}.rx-busca input{width:100%;height:46px;border-radius:999px;padding:0 54px 0 20px;font-size:16px}.rx-busca span{position:absolute;right:18px;top:12px;color:var(--mut);pointer-events:none}.rx-busca input::-webkit-search-cancel-button{margin-right:6px}
.rx-chips{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:4px 0 10px}.rx-chips::-webkit-scrollbar{display:none}
.rx-chip{flex:none;min-height:36px;padding:0 14px;border:0;border-radius:9px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);font-size:14px!important;font-weight:600!important;cursor:pointer;white-space:nowrap}.rx-chip:hover{background:var(--hov)}.rx-chip.on{background:var(--ink);color:var(--bg);box-shadow:none}
.rx-sub{padding-top:0}.rx-sub .rx-chip{min-height:32px;border-radius:999px;font-weight:500!important}
.rx-h{margin:22px 0 12px;font-size:20px;line-height:1.25}.rx-aviso{padding:60px 16px;text-align:center;color:var(--mut)}.rx-tempo{margin:34px 0 0;text-align:center;font-size:13.5px;color:var(--mut)}
.rv-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:28px 16px;margin-top:8px}.rv-fim{height:40px}
.rv-c{min-width:0}.rv-ab{display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;border-radius:12px}
.rv-capa{position:relative;display:block;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--line)}.rv-capa img{width:100%;height:100%;object-fit:cover;display:block}
.rv-capa em{position:absolute;right:8px;bottom:8px;padding:1px 6px;border-radius:5px;background:rgba(0,0,0,.82);color:#fff;font:600 12px/1.5 var(--ui);font-style:normal}.rv-capa i{position:absolute;left:0;bottom:0;height:4px;background:var(--ipe)}
.rv-capa strong{position:absolute;left:8px;top:8px;padding:2px 8px;border-radius:5px;background:#17804a;color:#fff;font:650 12px/1.5 var(--ui)}.rv-par{color:var(--acc)!important;font-weight:600}.rv-onde{margin:12px 0 0;font-size:14px;color:var(--mut)}.rv-onde+h1{margin-top:6px}
.rv-ab:hover .rv-capa{border-radius:4px}.rv-ab .rv-capa{transition:border-radius .2s}
.rv-inf{display:grid;grid-template-columns:36px minmax(0,1fr) 36px;gap:12px;margin-top:12px}
.rv-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.rv-av{position:relative;overflow:hidden;flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:hsl(var(--h) 45% 34%);color:#fff;font-weight:700;font-size:16px;text-transform:uppercase}
.rv-t{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;width:100%;padding:0;border:0;background:none;text-align:left;font-weight:650!important;font-size:15.5px!important;line-height:1.35!important;cursor:pointer}
.rv-cn{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:4px;padding:0;border:0;background:none;color:var(--mut)!important;font-size:13.5px!important;text-align:left;cursor:pointer}.rv-cn:hover{color:var(--ink)!important}.rv-inf small{display:block;font-size:13px;color:var(--mut)}
.rv-sv{width:36px;height:36px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:none;color:var(--mut)!important;cursor:pointer}.rv-sv:hover{background:var(--hov)}.rv-sv.on{color:var(--acc)!important}.rv-sv.on svg{fill:currentColor}.rx .rv-sv svg{width:19px;height:19px}
.rv-canal{display:flex;align-items:center;gap:16px;margin:10px 0 18px}.rv-canal .rv-av{width:64px;height:64px;font-size:28px}.rv-canal h2{margin:0}.rv-canal small{color:var(--mut)}.rv-canal .b{margin-left:auto}
.rv-ver{display:grid;grid-template-columns:minmax(0,1fr) 390px;gap:24px;align-items:start}.rv-volta{margin:0 0 12px}
.rv-play{position:relative;aspect-ratio:16/9;max-height:76vh;background:#000;border-radius:14px;overflow:hidden}.rv-play iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.rv-ver h1{font-size:21px;line-height:1.3;margin:14px 0 12px;text-wrap:pretty}.rv-dono{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.rv-dono .rv-av{width:42px;height:42px}.rv-dono>div:nth-child(2){min-width:0;flex:1 1 200px}.rv-dono .rv-cn{margin:0;font-weight:650!important;font-size:15px!important;color:var(--ink)!important}.rv-dono small{font-size:13px;color:var(--mut)}
.rv-acoes{display:flex;gap:8px;flex-wrap:wrap}.rv-acoes .b{margin:0;border-radius:999px}.rv-acoes a.b{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:600;font-size:15px;text-decoration:none}.rv-acoes a.b:hover{border-color:var(--acc)}
.rv-dir{min-width:0}.rv-seg{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}.rv-seg h2{margin:0;font-size:17px}.rv-seg label{display:flex;gap:7px;align-items:center;font-size:13.5px;color:var(--mut)}
.rx .rv-dir .rv-l{display:grid;grid-template-columns:160px minmax(0,1fr);gap:10px;width:100%;margin:0 0 10px;padding:0;border:0;border-radius:8px;background:none;color:var(--ink);text-align:left;cursor:pointer;align-items:start}.rx .rv-dir .rv-l:hover{background:var(--hov)}
.rv-capa.p{border-radius:8px}.rv-l b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:14px;line-height:1.35;font-weight:650}.rv-l small{display:block;font-size:12.5px;color:var(--mut);margin-top:2px}
/* podcasts: ambiente escuro nos dois temas */
.rp{--pb:#0b1a1f;--p1:#10252c;--p2:#183640;--pt:#f0f6f7;--pm:#a3b8be;--ink:var(--pt);--mut:var(--pm);--card:var(--p2);--hov:var(--p2);--line:#24444e;--bg:#0b1a1f;--acc:#f2b705;display:grid;grid-template-columns:270px minmax(0,1fr);gap:8px;color:var(--pt)}
.rp-bib,.rp-m{background:var(--p1);border-radius:14px}.rp-bib{position:sticky;top:12px;max-height:calc(100vh - 40px);overflow-y:auto;padding:14px 8px;scrollbar-width:thin;scrollbar-color:var(--line) transparent}body.pod-on .rp-bib{max-height:calc(100vh - 130px)}
.rp-bib h2{margin:0 8px 10px;font-size:16px}.rp-bib button{display:grid;grid-template-columns:46px minmax(0,1fr);gap:12px;align-items:center;width:100%;padding:7px 8px;border:0;border-radius:8px;background:none;text-align:left;cursor:pointer}.rp-bib button:hover,.rp-bib button[aria-current]{background:var(--p2)}
.rp-bib img{width:46px;height:46px;border-radius:6px;background:var(--p2)}.rp-bib b,.rp-bib small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rp-bib b{font-size:14.5px;font-weight:600}.rp-bib small{font-size:12.5px;color:var(--pm)}.rp-bib [aria-current] b{color:var(--acc)}
.rp-m{padding:18px 22px 30px;min-width:0;overflow:hidden}.rp .rx-busca{margin:0 0 12px;max-width:440px}.rp .rx-busca input{background:var(--p2);border-color:transparent;color:var(--pt)}.rp .rx-chip{border-radius:999px;box-shadow:none}
.rp h1,.rp h2{color:var(--pt)}.rp-oi{margin:10px 0 14px;font-size:27px}
.rp-rap{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.rp-rap button{display:grid;grid-template-columns:64px minmax(0,1fr);align-items:center;gap:12px;padding:0 12px 0 0;border:0;border-radius:8px;overflow:hidden;background:var(--p2);text-align:left;cursor:pointer}.rp-rap button:hover{background:#21454f}.rp-rap img{width:64px;height:64px;display:block}.rp-rap b{font-size:14.5px;line-height:1.25}
.rp-hh{display:flex;align-items:baseline;justify-content:space-between;gap:12px}.rp-hh button{border:0;background:none;color:var(--pm)!important;font-size:13.5px!important;font-weight:650!important;cursor:pointer;min-height:36px}.rp-hh button:hover{text-decoration:underline}
.rp-fx{display:flex;gap:6px;overflow-x:auto;margin:0 -10px;scrollbar-width:none}.rp-fx::-webkit-scrollbar{display:none}.rp-fx .rp-c{flex:0 0 172px}.rp-gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin:0 -10px}
.rp-c{position:relative;border-radius:10px;min-width:0}.rp-c:hover{background:var(--p2)}.rp-ab{display:block;width:100%;padding:10px;border:0;background:none;text-align:left;cursor:pointer;border-radius:10px}.rp-ab img{width:100%;aspect-ratio:1;border-radius:8px;display:block;background:var(--p2);margin-bottom:9px;object-fit:cover}.rp-ab b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:14.5px;line-height:1.3;font-weight:650}.rp-ab small{font-size:13px;color:var(--pm)}
.rp-pl{position:absolute;right:18px;top:calc(100% - 20px);width:46px;height:46px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:var(--acc);color:#1d1600!important;cursor:pointer;opacity:0;transition:opacity .15s;top:auto;bottom:58px;box-shadow:0 6px 14px rgba(0,0,0,.4)}.rp-c:hover .rp-pl,.rp-pl:focus-visible{opacity:1}@media(hover:none){.rp-pl{display:none}}
.rp-cab{display:flex;gap:22px;align-items:flex-end;margin:0 -22px;padding:26px 22px 22px;background:linear-gradient(hsl(var(--h) 42% 30%),var(--p1))}.rp-cab img{width:190px;height:190px;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.45);flex:none}.rp-cab h1{margin:6px 0 8px;font-size:38px;line-height:1.08;text-wrap:balance}.rp-cab p{margin:0 0 8px;font-size:14px;color:#d5e1e4;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}.rp-cab small{color:#d5e1e4;font-size:13.5px}.rp-cab div{min-width:0}
.rp-ac{display:flex;align-items:center;gap:18px;margin:14px 0 10px}.rp-gde{width:58px;height:58px;display:grid;place-items:center;border:0;border-radius:50%;background:var(--acc);color:#1d1600!important;cursor:pointer}.rx .rp-gde svg{width:28px;height:28px}.rp .b{background:transparent;color:var(--pt);border-color:var(--line)}
.rp-e{display:flex;align-items:center;gap:14px;padding:12px 10px;border-radius:8px}.rp-e:hover{background:var(--p2)}.rp-e+.rp-e{border-top:1px solid rgba(255,255,255,.06)}.rp-ep{flex:none;width:40px;height:40px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.1);cursor:pointer}.rp-ep:hover{background:var(--acc);color:#1d1600!important}.rp-e.rp-on .rp-ep{background:var(--acc);color:#1d1600!important}
.rp-mini{flex:none;padding:0;border:0;background:none;cursor:pointer}.rp-mini img{width:44px;height:44px;border-radius:6px;display:block}.rp-tx{flex:1;min-width:0}.rp-tx b{display:block;font-size:15px;line-height:1.35;font-weight:600;overflow-wrap:anywhere}.rp-e.rp-on b{color:var(--acc)}.rp-tx small{font-size:13px;color:var(--pm)}.rp-tx p{margin:4px 0 0;font-size:13.5px;color:var(--pm);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.rp-bar{display:block;max-width:220px;height:4px;margin-top:8px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden}.rp-bar i{display:block;height:100%;background:var(--acc)}.rp-mais{margin:16px auto 0;display:block}
#rpBarra{--ink:#f0f6f7;position:fixed;left:8px;right:8px;bottom:8px;z-index:78;display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,1.3fr) minmax(0,1fr);align-items:center;gap:16px;padding:10px 16px;border-radius:14px;background:#081216;color:#f0f6f7;box-shadow:0 10px 30px rgba(0,0,0,.4)}#rpBarra[hidden]{display:none}
#rpBarra button{border:0;background:none;color:#cfdde0;font:600 13px/1 var(--ui);cursor:pointer;min-width:38px;min-height:38px;padding:0;display:grid;place-items:center;border-radius:8px}#rpBarra button:hover{color:#fff}
#rpBarra .rb-q{display:grid;grid-template-columns:54px minmax(0,1fr);gap:12px;align-items:center;text-align:left;justify-self:start;max-width:100%;place-items:normal}.rb-q{align-items:center!important}.rb-q img{width:54px;height:54px;border-radius:7px;background:#183640}.rb-q b,.rb-q small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.35}.rb-q b{font-size:14.5px;color:#fff}.rb-q small{font-size:12.5px;font-weight:400;color:#a3b8be}
.rb-bt{display:flex;justify-content:center;align-items:center;gap:10px}#rpBarra .rb-p{width:42px;height:42px;min-width:42px;border-radius:50%;background:#fff;color:#081216!important}
.rb-l{display:grid;grid-template-columns:52px minmax(0,1fr) 52px;gap:8px;align-items:center;font-size:12px;color:#a3b8be;font-variant-numeric:tabular-nums}.rb-t{text-align:right}
#rpBarra input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:20px;min-height:0;margin:0;padding:0;border:0;background:none;cursor:pointer;--p:0%}
#rpBarra input::-webkit-slider-runnable-track{height:4px;border-radius:9px;background:linear-gradient(90deg,#f2b705 var(--p),rgba(255,255,255,.25) var(--p))}#rpBarra input::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:13px;margin-top:-4.5px;border-radius:50%;background:#fff}
#rpBarra input::-moz-range-track{height:4px;border-radius:9px;background:rgba(255,255,255,.25)}#rpBarra input::-moz-range-progress{height:4px;background:#f2b705;border-radius:9px}#rpBarra input::-moz-range-thumb{width:13px;height:13px;border:0;border-radius:50%;background:#fff}
.rb-o{display:flex;justify-content:flex-end;gap:6px}.rb-er{grid-column:1/-1;margin:0;text-align:center;font-size:13px;color:#ffd97a}.rb-er:empty{display:none}
.rx .bx-bar{display:none}
body.pod-on main#app{padding-bottom:130px}
@media(max-width:1100px){.rv-ver{grid-template-columns:minmax(0,1fr)}.rp{grid-template-columns:minmax(0,1fr)}.rp-bib{display:none}}
@media(max-width:760px){.rv-grade{grid-template-columns:minmax(0,1fr);gap:22px;margin:8px -14px 0}.rv-grade .rv-capa{border-radius:0}.rv-grade .rv-inf{padding:0 14px}.rx-chips{margin:0 -14px;padding-left:14px;padding-right:14px;gap:8px}
 .rv-play{margin:0 -14px;border-radius:0;position:sticky;top:0;z-index:5}.rv-esq{display:contents}.rv-ver{display:block}.rv-ver h1{font-size:18.5px}.rv-dir{margin-top:22px!important}.rx .rv-dir .rv-l{grid-template-columns:140px minmax(0,1fr)}
 .rp{margin:0 -14px}.rp-m{border-radius:0;padding:14px 14px 24px}.rp-rap{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.rp-rap button{grid-template-columns:52px minmax(0,1fr);gap:8px}.rp-rap img{width:52px;height:52px}.rp-rap b{font-size:13px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}.rp-fx .rp-c{flex-basis:146px}.rp-gr{grid-template-columns:repeat(2,minmax(0,1fr))}
 .rp-cab{flex-direction:column;align-items:flex-start;margin:0 -14px;padding:18px 14px;gap:14px}.rp-cab img{width:150px;height:150px}.rp-cab h1{font-size:27px}.rp-e{gap:11px;padding:12px 2px}
 #rpBarra{left:10px;right:10px;bottom:calc(80px + env(safe-area-inset-bottom));grid-template-columns:minmax(0,1fr) auto;gap:6px 8px;padding:8px 10px}body.abas-off #rpBarra{bottom:calc(10px + env(safe-area-inset-bottom))}.rb-c{display:contents}.rb-bt{grid-column:2;grid-row:1;gap:0}.rb-bt [data-b=ant],.rb-bt [data-b=prox]{display:none!important}.rb-l{grid-column:1/-1;grid-row:2;grid-template-columns:auto minmax(0,1fr) auto}.rb-o{grid-column:1/-1;grid-row:3;justify-content:space-between}#rpBarra .rb-q{grid-template-columns:44px minmax(0,1fr)}.rb-q img{width:44px;height:44px}
 body.pod-on main#app{padding-bottom:calc(260px + env(safe-area-inset-bottom))}}
@media(prefers-reduced-motion:reduce){.rv-ab .rv-capa,.rp-pl{transition:none}}`;document.head.appendChild(st);
})();
