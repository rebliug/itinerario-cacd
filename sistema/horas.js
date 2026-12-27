/* Horas de estudo: quanto você estudou por dia, em horas LÍQUIDAS (aula: no máximo a duração dela; questões e o resto: o tempo de estudo) e
   BRUTAS (tempo na tela sem o tempo parado: vídeo sem tocar e ninguém mexendo), separadas em ativas e passivas e por matéria. Nenhum dado é jogado fora: cada dia fica anotado no diário,
   e o que você apaga só deixa de contar. Vai junto com o progresso online. */
(function(){
/* tipos de estudo: passivos (aula e leitura) embaixo, ativos em cima */
const CAT=[
 {k:'aula',n:'Aulas',ic:__ico('aula'),at:0},
 {k:'leit',n:'Leitura',ic:__ico('livro'),at:0},
 {k:'quest',n:'Questões',ic:__ico('questoes'),at:1},
 {k:'sim',n:'Simulados',ic:__ico('simulado'),at:1},
 {k:'red',n:'Redação',ic:__ico('pena'),at:1},
 {k:'note',n:'Anotações',ic:__ico('nota'),at:1},
 {k:'rev',n:'Revisão',ic:__ico('cerebro'),at:1}];
const CK=Object.fromEntries(CAT.map(c=>[c.k,c]));
/* repertório: vídeo, podcast ou leitura que ajuda na prova mas não é aula. Fica guardado junto das horas, com conta própria, fora da meta */
const REP={k:'rep',n:'Repertório',ic:__ico('mundo'),at:0},CATR=[...CAT,REP],CR=Object.assign({},CK,{rep:REP});
/* matérias do CACD com um código curto e fixo (é o que fica gravado em cada resposta) */
const MATS=[['LP','Língua Portuguesa'],['LI','Língua Inglesa'],['LF','Língua Francesa'],['LE','Língua Espanhola'],['HB','História do Brasil'],['HM','História Mundial'],['GE','Geografia'],['PI','Política Internacional'],['EC','Economia'],['DI','Direito'],['RD','Redação'],
 ['LG','Legislação'],['RL','Raciocínio Lógico'],['IN','Informática'],['IE','Inteligência Emocional'],['MA','Matemática'],['CN','Ciências da Natureza'],['CU','Ciência e Cultura'],['OE','Orientação de Estudos']];
const MN=Object.fromEntries(MATS);
/* um curso de redação (ex.: Redação Sob Medida, do Gran) que não é de nenhuma matéria da prova conta como Redação */
const codDe=nome=>{if(!nome)return'';const t=String(nome).normalize('NFC');
 if(/racioc[ií]nio l[oó]gico/i.test(t))return'RL';if(/inform[aá]tica/i.test(t))return'IN';if(/intelig[eê]ncia emocional/i.test(t))return'IE';if(/^(gran — slmb · )?legisla[cç][aã]o/i.test(t))return'LG';
 const e=MATS.find(x=>x[1]===t);if(e)return e[0];
 const n=window.__materiaChave?window.__materiaChave(nome):t,e2=MATS.find(x=>x[1]===n);if(e2)return e2[0];
 if(/portug/i.test(t))return'LP';if(/franc[eê]s|francesa/i.test(t))return'LF';if(/espanh/i.test(t))return'LE';if(/matem[aá]tica/i.test(t))return/econom|p[ií]lula/i.test(t)?'EC':'MA';
 if(/ci[eê]ncias da natureza/i.test(t))return'CN';if(/^linguagens/i.test(t))return'LP';
 if(/atua[cç][aã]o internacional|paradiplomacia|miss[aã]o goi[aá]s|\bPEB\b|expedi[cç][aã]o nacional/i.test(t))return'PI';
 if(/geopol[ií]tica|terras raras|minerais/i.test(t))return'GE';
 if(/simulado de setembro - 16\/09/i.test(t))return'HM'; /* correção de HM feita pelo Delmo, que também dá HB */
 if(/\bHB\b/.test(t))return'HB';if(/\bHM\b/.test(t))return'HM';if(/\bPI\b|\bGiovanni\b/.test(t))return'PI';if(/\bDIR\b/.test(t))return'DI';if(/\bGEO\b/.test(t))return'GE';if(/Gustavo Afiune/.test(t))return'LI';if(/\bDelmo\b/.test(t))return'HB';
 if(/legisla[cç][aã]o/i.test(t))return'LG';
 if(/reda[cç][aã]o|an[aá]lise por bancas|discursiv/i.test(t))return'RD';
 if(/plant[aã]o|conclave|tutorial|lucas brum|pedro henrique/i.test(t))return'OE';
 return''};
/* cada módulo do curso é de uma matéria só; nestes, que misturam matérias, quem decide é o título de cada aula */
const MISTO=/simulado|mentoria|aulas? magna/i;
const matAula=(curso,tit)=>MISTO.test(curso)?(codDe(tit)||'OE'):(codDe(curso)||codDe(tit));
/* a mesma aula pode estar num módulo misto e no módulo da matéria: vale o da matéria */
window.__aulaMat=k=>{const id=(String(k||'').match(/yt:([\w-]{11})/)||[])[1];if(!id)return'';let m='';
 for(const c of window.AULAS_INST||[])for(const a of c.aulas||[])if(a.u&&String(a.u).includes(id)){if(!MISTO.test(c.nome))return matAula(c.nome,a.t);m=m||matAula(c.nome,a.t)}return m};
window.__matCod=codDe;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=()=>{if(!S.horas||typeof S.horas!=='object'||Array.isArray(S.horas))S.horas={};return S.horas};
const DI=()=>{if(!S.diario||typeof S.diario!=='object'||Array.isArray(S.diario))S.diario={};return S.diario};
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const DEV=(()=>{let d=ls.get('itinerario_dev');if(!d){d=Math.random().toString(36).slice(2);ls.set('itinerario_dev',d)}return d})();
const hs=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h.toString(36)};

/* ---------- formatos ---------- */
const hm=s=>{s=Math.max(0,Math.round(s||0));let h=Math.floor(s/3600),m=Math.round(s%3600/60);if(m===60){h++;m=0}return h?(m?`${h}h ${m}min`:`${h}h`):`${m}min`};
const hk=s=>{s=Math.max(0,Math.round(s||0));let h=Math.floor(s/3600),m=Math.round(s%3600/60);if(m===60){h++;m=0}return h?(m?`${h}h${String(m).padStart(2,'0')}`:`${h}h`):(m?`${m}min`:'–')};
const rel=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,'0');return(h?h+':'+p(m):m)+':'+p(x)};
const fh=h=>{const i=Math.floor(h),m=Math.round((h-i)*60);return m?`${i}h${String(m).padStart(2,'0')}`:`${i}h`};
const pc=(a,b)=>b>0?Math.round(a/b*100)+'%':'–';
const dataDe=d=>{const[y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd,12)};
const ontem=()=>{const x=new Date();x.setDate(x.getDate()-1);return dstr(x)};
const rotDia=d=>d===hoje()?'Hoje':d===ontem()?'Ontem':dataDe(d).toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'}).replace('.','');
const rotDiaAno=d=>{const x=dataDe(d);return x.getFullYear()===new Date().getFullYear()?rotDia(d):x.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'})};
const hora=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const ultDias=n=>{const L=[],b=new Date();b.setHours(12,0,0,0);for(let i=n-1;i>=0;i--){const x=new Date(b);x.setDate(b.getDate()-i);L.push(dstr(x))}return L};
const diasDesde=d0=>{const L=[],b=dataDe(hoje()),x=dataDe(d0);while(x<=b){L.push(dstr(x));x.setDate(x.getDate()+1)}return L};

/* ---------- meta e cronômetro (com pausa: só conta o tempo sem as pausas) ---------- */
const meta=()=>{const m=H()._meta,h=m&&+m.h;return h>0?h:4};
const crono=()=>{const c=H()._crono;return c&&c.on&&c.i&&CR[c.c]?c:null};
const rodando=()=>{const c=crono();return!!(c&&!c.pz)};
const tempos=c=>{const ag=Date.now(),b=ag-c.i,p=(c.p||0)+(c.pz?ag-c.pz:0);return{liq:Math.max(0,b-p)/1000,bru:b/1000}};
let catSel=CR[ls.get('itinerario_hr_cat')]?ls.get('itinerario_hr_cat'):'leit',matSel=MN[ls.get('itinerario_hr_mat')]?ls.get('itinerario_hr_mat'):'';
/* um período pode passar da meia-noite: cada dia fica com a sua parte */
function lancaPeriodo(cat,m,ini,fim,fr){let a=ini;while(a<fim){const z=new Date(a);z.setHours(24,0,0,0);const b=Math.min(fim,z.getTime());
 if(b-a>=1000){const br=(b-a)/1000,r={d:dstr(a),c:cat,s:Math.round(br*fr),b:Math.round(br),rf:Math.round(br*fr),o:'crono',i:a,f:b,t:Date.now()};if(m)r.m=m;H()['cr_'+a+'_'+DEV]=r}a=b}}
window.__hrSel=k=>{if(!CR[k])return;catSel=k;ls.set('itinerario_hr_cat',k);document.querySelectorAll('.hr-cats .chip').forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
window.__hrMatSel=v=>{matSel=MN[v]?v:'';ls.set('itinerario_hr_mat',matSel)};
window.__hrCrono=()=>{if(crono())return;grava();H()._crono={on:1,c:catSel,m:matSel,i:Date.now(),p:0,pz:0,t:Date.now()};save();render()};
window.__hrPausa=()=>{const c=crono();if(!c)return;const ag=Date.now(),n=Object.assign({},c);if(n.pz){n.p=(n.p||0)+(ag-n.pz);n.pz=0}else n.pz=ag;n.t=ag;H()._crono=n;save();render()};
window.__hrPara=descarta=>{const c=crono();if(!c)return;const fim=Date.now(),T=tempos(c);
 if(!descarta&&T.bru>8*3600&&!confirm(`O cronômetro ficou ligado ${hm(T.bru)}. Lançar esse tempo todo? (Se não, toque em Descartar e lance o tempo certo à mão.)`))return;
 H()._crono={on:0,t:fim};if(!descarta&&T.liq>=30)lancaPeriodo(c.c,c.m||'',c.i,fim,T.bru>0?T.liq/T.bru:1);
 aviso=descarta?'Cronômetro descartado.':T.liq>=30?`Lançado: ${CR[c.c].n}, ${hm(T.liq)}.`:'Menos de 30 segundos: não lancei.';save();render()};
window.__hrMeta=d=>{const v=Math.max(.5,Math.min(14,Math.round((meta()+d)*2)/2));H()._meta={h:v,t:Date.now()};save();render()};

/* ---------- contagem automática ----------
   aula: líquido = tempo com o vídeo tocando, no máximo a duração da aula no dia; bruto = todo o tempo com a aula aberta (pausas até 5 min)
   questões, revisão, flashcards, redação e documentos: medido na tela, de segundo em segundo, na matéria da questão que está à vista.
   Parado até 2 min é leitura e conta. Mais que isso fica em espera: conta se você responder em até 10 min (15 nas matérias de conta) ou mexer
   em até 5 min; se passar, o site pergunta se você estava estudando. Escrever no Rascunho do tablet vale como prova (r.c = 'pres').
   aula: 60 min tocando sem nenhum sinal (mouse, toque, tecla, pausa, pulo) também vira pergunta
   bruto = tempo na tela (parado até 5 min) */
let ultAt=Date.now(),ultMsg=0,ultPlay=0;
/* parado (idle): vídeo sem tocar e 1 minuto sem mexer o mouse, tocar na tela ou digitar. Esse tempo sai do bruto refinado */
const PARADO=60;let ultMov=Date.now(),mx0=-1,my0=-1;
addEventListener('mousemove',e=>{if(e.screenX!==mx0||e.screenY!==my0){mx0=e.screenX;my0=e.screenY;ultMov=Date.now()}},{passive:true,capture:true});
['pointerdown','touchstart','keydown','wheel','scroll','input'].forEach(n=>addEventListener(n,()=>{ultAt=Date.now()},{passive:true,capture:true}));
addEventListener('message',e=>{const a=window.__ytAtual;if(a&&a.ifr&&e.source===a.ifr.contentWindow)ultMsg=Date.now()});
const PAG={questoes:'quest',deslizar:'quest',inst:'quest',slmb:'quest',simsl:'quest',salvas:'quest',erros:'quest',enem:'quest',hub:'quest',cpa:'quest',ssol:'quest',flash:'rev',discursivas:'red',documentos:'leit',materiais:'leit',wiki:'leit',vespera:'leit',glossario:'rev'};
/* matéria da questão que está no meio da tela */
const HUM=new Map();
function matTela(){const c=innerHeight/2;let b=null,bd=1e9;for(const e of document.querySelectorAll('#app .q,#app .ss-q,#app .dz-carta')){const r=e.getBoundingClientRect(),d=r.top>c?r.top-c:r.bottom<c?c-r.bottom:0;if(d<bd){bd=d;b=e}}
 if(!b)return'';let t=b.dataset.mat||'';if(!t){const g=b.querySelector('.tag');t=g?g.textContent.trim():''}
 if(t==='Ciências Humanas'){const id=b.id.replace(/^eq/,'');if(!HUM.size)for(const q of[...((window.ENEM||{}).q||[]),...((window.CPA||{}).q||[])])if(q.hu&&q.hu[0])HUM.set(q.id,q.hu[0][0]);t=HUM.get(id)||'História do Brasil'}
 return MN[t]?t:t?(window.__slmb&&__slmb.cod0(t))||codDe(t)||'CU':''}
const CONTA={MA:1,RL:1,EC:1,CN:1};
/* tempo em dúvida: guardado como registro próprio (c:'duv') até você responder Sim ou Não */
function duvida(e){if(!(e.s>=180&&e.s<=3600*4))return;const h=H(),k=e.id||'dv_'+Date.now().toString(36)+DEV.slice(0,3);h[k]={c:'duv',d:hoje(),t:Date.now(),tp:e.tp,m:e.m||'',s:Math.round(e.s),h:Object.fromEntries(Object.entries(e.h).map(([a,b])=>[a,Math.round(b)])),...(e.k?{k:e.k,n:e.n||'',dur:e.dur||0}:{})};return k}
const duvidas=()=>{const lim=diaAtras(7);return Object.entries(H()).filter(([k,r])=>r&&r.c==='duv'&&!r.x&&r.d>=lim).sort((a,b)=>a[1].t-b[1].t)};
const diaAtras=n=>{const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()-n);return dstr(x)};
function credita(e){const h=H(),key=e.k?'av_'+e.d+'_'+hs(e.k)+'_'+DEV:'tl_'+e.d+'_'+e.tp+(e.m?'_'+e.m:'')+'_'+DEV;let r=h[key];if(!r||r.x)r=h[key]={d:e.d,c:e.k?'aula':e.tp,o:e.k?'auto':'tela',m:e.m||'OE',s:0,b:0,rf:0,...(e.k?{l:0,n:e.n,dur:e.dur}:{})};
 if(e.k){r.l=(+r.l||0)+e.s;r.s=r.dur?Math.min(r.l,r.dur):r.l}else r.s=(+r.s||0)+e.s;r.b=Math.max(+r.b||0,r.s);r.rf=Math.max(+r.rf||0,r.s);r.h5=h5De(r)||{};for(const k in e.h)r.h5[k]=(+r.h5[k]||0)+e.h[k];r.t=Date.now()}
window.__hrDuv=(k,sim)=>{const h=H(),e=h[k];if(e&&!e.x){if(sim)credita(e);h[k]={c:'duv',d:e.d,x:1,t:Date.now()};save()}const a=document.getElementById('hrDuv');if(a)a.remove();if(page==='horas'){const y=scrollY;render();scrollTo(0,y)}setTimeout(pergunta,400)};
/* segundos escritos no tablet dentro do trecho em dúvida */
const noTablet=e=>{let s=0;for(const k in H()){const r=H()[k];if(r&&r.c==='pres'&&r.d===e.d&&r.h5)for(const j in e.h)s+=Math.min(e.h[j],+r.h5[j]||0)}return s};
function pergunta(){if(document.hidden||document.getElementById('hrDuv')||window.__arranque)return;for(const[k,e]of duvidas()){if(noTablet(e)>=e.s*.25){credita(e);H()[k]={c:'duv',d:e.d,x:1,t:Date.now()};save();continue}
  if(page==='horas'||(e.k&&e.t>Date.now()-60000&&videoAgora()&&videoAgora().toc&&Date.now()-Math.max(ultAt,ultMov)>5000))return;
  const a=document.createElement('div');a.id='hrDuv';a.setAttribute('role','alertdialog');a.setAttribute('aria-label','Tempo em dúvida');a.innerHTML=`<b>Estava estudando?</b><span>${hm(e.s)} sem sinal · ${E(MN[e.m]||CR[e.tp].n)}</span><div><button type="button" class="b p" onclick="__hrDuv('${E(k)}',1)">Sim, contar</button><button type="button" class="b" onclick="__hrDuv('${E(k)}',0)">Não</button></div>`;document.body.appendChild(a);return}}
function cartaoDuv(){const L=duvidas().filter(([,e])=>noTablet(e)<e.s*.25);return L.length?`<div class="card hr-duv"><b>Estava estudando?</b>${L.map(([k,e])=>{const j=Object.keys(e.h).map(Number).sort((a,b)=>a-b);return`<div class="hr-r"><div class="hr-r-t"><b>${E(MN[e.m]||CR[e.tp].n)} · ${hm(e.s)}</b><small>${rotDia(e.d)}${j.length?`, ${hx(j[0]*5)} às ${hx((j[j.length-1]+1)*5)}`:''}${e.n?' · '+E(e.n):''}</small></div><button type="button" class="b p" onclick="__hrDuv('${E(k)}',1)">Contar</button><button type="button" class="b" onclick="__hrDuv('${E(k)}',0)">Não</button></div>`}).join('')}</div>`:''}
/* fecha a espera: conta, pergunta ou descarta */
function fechaEsp(resp){if(!ESP.s)return;const e=PT[ESP.c],[tp,m]=ESP.c.split('|'),lim=resp?(CONTA[m]?900:600):300;if(e&&ESP.s+LEU<=lim)contaTela(e,ESP.s,ESP.h);else if(ESP.s<3600)duvida({tp,m,s:ESP.s,h:ESP.h});ESP.s=0;ESP.h={}}
const LEU=120,ESP={c:'',s:0,h:{},m:''};let ultInt=Date.now();
const contaTela=(p,s,h)=>{p.liq+=s;for(const k in h)(p.h||(p.h={}))[k]=(p.h[k]||0)+h[k]};
/* marca as respostas dadas agora: o tempo delas já foi medido na tela */
function respondeu(ag){let n=0;for(let i=S.hist.length-1;i>=0&&S.hist[i]&&S.hist[i][0]>=ag-5000;i--){const x=S.hist[i];if(!x[3]){if(x[2]===undefined)x[2]='';x[3]=1;n++}}
 if(page==='enem'||page==='erros')for(const k in S.er||{}){const r=S.er[k];if(r&&r.t>=ag-5000&&!r.v){r.v=1;n++}}return n}
function videoAgora(){const a=window.__ytAtual;
 if(a&&a.leve)return null; /* vídeo de descanso: contado à parte, no relax.js */
 if(a&&a.ifr&&a.ifr.isConnected)return{k:String(a.k||'yt'),toc:a.st===1&&Date.now()-ultMsg<15000,dur:+a.d||0};
 const vs=[...document.querySelectorAll('video')].filter(v=>v.currentSrc||v.src);if(!vs.length)return null;
 const v=vs.find(x=>!x.paused&&!x.ended)||vs[0],src=v.currentSrc||v.src;
 return{k:'v:'+(v.dataset.vk||src),toc:!v.paused&&!v.ended&&v.readyState>2,dur:isFinite(v.duration)?v.duration:0,src}}
function infoVideo(v){let m='',n='';const inf=window.__aulaInfo&&window.__aulaInfo(v.k);
 if(inf){m=window.__aulaMat(v.k)||matAula(inf.curso,inf.t);n=`${inf.curso} · aula ${inf.n}${inf.t?' · '+inf.t:''}`}
 else{const pl=document.getElementById('ytPlayer');n=pl&&pl.getAttribute('aria-label')||'';if(v.src){let a=v.src;try{a=decodeURIComponent(a)}catch(e){}n=n||a.split('/').pop();m=codDe(a)}}
 if(!m&&n)m=codDe(n);return{m,n:String(n).slice(0,90)}}
/* em que horário o tempo líquido aconteceu: r.h5 = {5 minutos do dia, 0 a 287: segundos}; r.h0 = desde quando esse registro mede isso */
const N5=288,cinco=t=>{const x=new Date(t);return x.getHours()*12+Math.floor(x.getMinutes()/5)};
/* medidas antigas, por hora (hh) e meia hora (h2): espalha por igual dentro do período */
const h5De=r=>{if(r.h5)return r.h5;const v=r.h2||r.hh,k=r.h2?6:12;if(!v)return null;const o={};for(const h in v)for(let i=0;i<k;i++)o[h*k+i]=(+v[h]||0)/k;return o};
const poeH=(p,t,s)=>{const h=cinco(t);(p.h||(p.h={}))[h]=(p.h[h]||0)+s};
/* aula aberta e parada, também de 5 em 5 minutos (r.q5): é o que a Análise mostra como pausa */
const poeQ=(p,t,s)=>{const h=cinco(t);(p.q||(p.q={}))[h]=(p.q[h]||0)+s},juntaQ=(r,p)=>{if(!p.q)return;const g=r.q5||(r.q5={});for(const h in p.q)g[h]=Math.round((+g[h]||0)+p.q[h]);p.q=null};
const juntaH=(r,p,ag)=>{if(!p.h)return;if(!r.h5){const v=h5De(r);r.h5=v||{};if(!v)r.h0=ag-p.liq*1000;delete r.hh;delete r.h2}for(const h in p.h)r.h5[h]=Math.round((+r.h5[h]||0)+p.h[h]);p.h=null};
const PV={},PT={};let ult=Date.now(),ultGrava=Date.now();
function matRecente(dia){const h=H();let m='',t=-1;for(const k in h){if(k[0]==='_')continue;const q=h[k];if(q&&typeof q==='object'&&q.c!=='rep'&&(!dia||q.d===dia)&&MN[q.m]&&!q.x&&(q.t||0)>t){t=q.t||0;m=q.m}}return m}
function grava(){const h=H(),dia=hoje(),ag=Date.now();let mud=false;
 for(const k in PV){const p=PV[k];if(p.ds>=180&&p.ds!==p.dg&&(!p.di||!(h[p.di]||{}).x)){p.dg=p.ds;const i=p.info||{};p.di=duvida({id:p.di,tp:'aula',m:i.m||'',s:p.ds,h:p.dh,k,n:i.n||'',dur:Math.round(p.dur||0)})||p.di;mud=true}}
 for(const k in PV){const p=PV[k];if(p.liq<1&&p.bru<1)continue;const key='av_'+dia+'_'+hs(k)+'_'+DEV;let r=h[key];
  if(!r||r.x)r=h[key]={d:dia,c:'aula',o:'auto',s:0,b:0,l:0,rf:0};if(r.rf==null)r.rf=+r.l||+r.s||0;
  if(p.info){if(p.info.m)r.m=p.info.m;if(p.info.n)r.n=p.info.n}if(!r.m)r.m=matRecente('')||'OE';if(p.dur>0)r.dur=Math.round(p.dur);
  r.b=Math.round((+r.b||0)+p.bru);r.rf=Math.round(r.rf+p.ref);r.l=Math.round((+r.l||0)+p.liq);r.s=r.dur?Math.min(r.l,r.dur):r.l;juntaH(r,p,ag);juntaQ(r,p);r.t=ag;p.liq=0;p.bru=0;p.ref=0;mud=true}
 for(const k in PT){const p=PT[k];if(p.liq<1&&p.bru<1)continue;const[c,mt]=k.split('|'),key='tl_'+dia+'_'+c+(mt?'_'+mt:'')+'_'+DEV;let r=h[key];
  if(!r||r.x)r=h[key]={d:dia,c,o:'tela',s:0,b:0,rf:0};if(r.rf==null)r.rf=+r.s||0;if(mt)r.m=mt;if(!r.m)r.m=c==='red'?'RD':matRecente(dia)||matRecente('')||'OE';r.b=Math.round((+r.b||0)+p.bru);r.rf=Math.round(r.rf+p.ref);r.s=Math.round((+r.s||0)+p.liq);juntaH(r,p,ag);r.t=ag;p.liq=0;p.bru=0;p.ref=0;mud=true}
 ultGrava=ag;if(mud){window.__ghLento=true;try{save()}catch(e){}finally{window.__ghLento=false}}}
setInterval(()=>{const ag=Date.now(),gap=ag-ult;ult=ag;
 /* com o cronômetro correndo o tempo já está sendo contado nele */
 if(!rodando()){const v=videoAgora(),dt=Math.min(gap,v&&v.toc?65000:5000)/1000,vis=document.visibilityState==='visible'&&!window.__fora/* em outro programa ou outra aba: sair.js */,inat=(ag-ultAt)/1000,mexeu=Math.max(ultAt,ultMov),ativo=ag-mexeu<PARADO*1000,c=PAG[page];
  /* aula tocando tem preferência; com a aula pausada, a página de questões aberta é que conta */
  if(v&&(v.toc||!c)){if(v.toc)ultPlay=ag;const aberto=vis&&(ag-ultPlay<300000||inat<300);if(c&&vis)respondeu(ag);
   if(v.toc||aberto){const p=PV[v.k]||(PV[v.k]={liq:0,bru:0,ref:0,dur:0});if(v.dur>0)p.dur=v.dur;if(!p.info)p.info=infoVideo(v);if(v.toc){const a=window.__ytAtual;if(a){if(Math.abs((a.t||0)-(p.vt||0))>20)p.sj=ag;p.vt=a.t||0}
     p.sin=Math.max(p.sin||ag,mexeu,p.sj||0);if(ag-p.sin>36e5){p.ds=(p.ds||0)+dt;const x=cinco(ag);(p.dh||(p.dh={}))[x]=(p.dh[x]||0)+dt}else{if(p.ds){if(p.ds<180){p.liq+=p.ds;for(const j in p.dh)(p.h||(p.h={}))[j]=(p.h[j]||0)+p.dh[j]}p.ds=0;p.dh=null;p.di=''}p.liq+=dt;poeH(p,ag,dt)}}p.bru+=dt;if(!v.toc)poeQ(p,ag,dt);if(v.toc||(vis&&ativo))p.ref+=dt}}
  else if(vis&&c){const m=c==='quest'?matTela():window.__matPg?__matPg():'';if(c==='quest'&&window.__qViva&&(ag-mexeu<60000||page==='simsl'&&document.querySelector('.ss-top')))__qViva(m);const k=m?c+'|'+m:c,p=PT[k]||(PT[k]={liq:0,bru:0,ref:0}),pa=(ag-mexeu)/1000,resp=respondeu(ag);
   if(ESP.s&&(mexeu>ultInt||resp))fechaEsp(resp);if(ESP.s&&ESP.c!==k)ESP.c=k;
   ultInt=mexeu;ESP.c=k;if(inat<300)p.bru+=dt;if(ativo)p.ref+=dt;
   /* no simulado: olhando para a tela conta; fora dela por 30 s, ou (sem câmera) parado além da sua média por questão, não conta */
   const ss=page==='simsl'&&window.__ssPresente?__ssPresente(ag,mexeu):null;
   if(ss!==null){if(ESP.s)fechaEsp(0);if(ss){p.liq+=dt;poeH(p,ag,dt)}}
   else if(pa<LEU){p.liq+=dt;poeH(p,ag,dt)}else if(ESP.s<3600){ESP.s+=dt;const x=cinco(ag);ESP.h[x]=(ESP.h[x]||0)+dt}}
  else if(ESP.s)fechaEsp(0);
  if(ag-mexeu<3000&&ag%4000<1000)pergunta()}
 if(ag-ultGrava>30000)grava()},1000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')grava()});
addEventListener('pagehide',()=>{fechaEsp(0);grava()});

/* ---------- conta de cada dia ---------- */
const memoSim=new Map();
/* quanto de cada matéria tinha o simulado: os novos guardam isso; nos antigos vem da prova oficial ou das matérias escolhidas */
function matSim(s){const key=s.d+'|'+(s.tipo||'');if(memoSim.has(key))return memoSim.get(key);const o={};
 if(s.mat&&typeof s.mat==='object'){for(const n in s.mat){const c=codDe(n);if(c)o[c]=(o[c]||0)+(+s.mat[n]||0)}}
 else{const t=String(s.tipo||''),mo=t.match(/CACD (\d{4}) · (manhã|tarde)/);
  if(mo&&typeof Q!=='undefined'){for(const q of Q)if(String(q.ano)===mo[1]&&q.turno===mo[2]){const c=codDe(q.materia);if(c)o[c]=(o[c]||0)+1}}
  else for(const part of t.split(/,\s*/)){const c=codDe(part);if(c)o[c]=1}}
 memoSim.set(key,o);return o}
/* confere a matéria de cada registro pelo módulo e pelo título da aula (v7: acabou "Geral e outras") */
/* confere uma vez a cada vez que o site abre: outro aparelho com o site antigo aberto ainda pode gravar a matéria errada */
let conferiu=false;
function migra(){if(conferiu&&!Object.values(H()).some(r=>r&&r.m==='GR'))return;const h=H(),L=Object.keys(h).filter(k=>k[0]!=='_'&&h[k]&&typeof h[k]==='object');
 const AI=window.AULAS_INST||[];if(!AI.length&&L.some(k=>/ · aula /.test(h[k].n||'')))return; /* espera a lista de aulas, porque o nome guardado é cortado */
 const inteiro=(c,t)=>{const x=AI.find(y=>y.nome===c),a=t&&x&&x.aulas.find(y=>String(y.t).startsWith(t));return a?a.t:t};
 let n=0;const poe=(r,m)=>{if(m&&r.m!==m){r.m=m;r.t=Date.now();n++}};
 for(const k of L){const r=h[k];if(r.c==='rep'){if(r.m==='GR')poe(r,'CU');continue}if(r.o==='man'&&r.m&&r.m!=='GR')continue;
  const p=/^(.*?) · aula [^·]+(?: · (.*))?$/.exec(r.n||'');if(p)poe(r,matAula(p[1],inteiro(p[1],p[2]||'')));else if(r.n)poe(r,codDe(r.n));if(r.m==='GR')r.m=''}
 /* tempo de tela sem nome: fica na matéria estudada mais perto, no mesmo dia ou no dia mais próximo */
 for(const k of L){const r=h[k];if(r.m||r.x||!(r.c==='aula'||r.o==='tela'||r.o==='auto'))continue;if(r.c==='red'){poe(r,'RD');continue}let b='',bd=1e18;
  for(const j of L){const q=h[j];if(j!==k&&q.c!=='rep'&&MN[q.m]&&!q.x){const dd=Math.abs((q.i||q.t||0)-(r.i||r.t||0))+(q.d===r.d?0:1e12);if(dd<bd){bd=dd;b=q.m}}}
  poe(r,b||'OE')}
 conferiu=true;if(!n&&h._mig&&h._mig.v>=7)return;h._mig={v:7,t:Date.now()};if(n){const D=DI();for(const d in D)if(D[d])D[d].f=''}
 window.__ghLento=true;try{save()}catch(e){}finally{window.__ghLento=false}}
function indice(){migra();const I={hist:{},rec:{},pres:{},sims:{},er:{},respT:{},cr:[],ini:''};const pr=d=>{if(d&&(!I.ini||d<I.ini))I.ini=d};
 for(const h of S.hist||[]){if(!h||!h[0])continue;const d=dstr(h[0]);(I.hist[d]=I.hist[d]||[]).push(h);pr(d)}
 const h=H();for(const k in h){if(k[0]==='_')continue;const r=h[k];if(r&&r.c==='pres'&&r.d&&r.h5){(I.pres[r.d]=I.pres[r.d]||[]).push(r);pr(r.d);continue}if(!r||typeof r!=='object'||!r.d||!CK[r.c])continue;(I.rec[r.d]=I.rec[r.d]||[]).push(r);pr(r.d);if(!r.x&&r.o==='crono'&&r.i&&r.f)I.cr.push([r.i,r.f])}
 for(const s of[].concat(S.sims||[],S.etests||[])){if(s&&s.d){const d=dstr(s.d);(I.sims[d]=I.sims[d]||[]).push(s);pr(d)}}
 for(const k in S.er||{}){const r=S.er[k];if(r&&r.t&&!r.v){const d=dstr(r.t);(I.er[d]=I.er[d]||[]).push(r.t);pr(d)}}
 /* respostas antigas do CACD, gravadas antes de guardar a matéria: acha a matéria pelo mesmo instante da resposta */
 if(typeof Q!=='undefined')for(const q of Q){const r=S.resp&&S.resp[q.id];if(r&&r.t)I.respT[r.t]=q.materia}
 const c=crono();if(c&&!c.pz)I.cr.push([c.i,Date.now()]);
 for(const d in DI())pr(d);
 return I}
/* horas do relógio de um dia: h[0..287], de 5 em 5 minutos, em segundos líquidos. Antes de 23/12/2026 a hora não era medida;
   nesses registros ela é estimada pelas sessões guardadas de cada vídeo (S.vt[..].l). sem = tempo lançado sem hora */
function novaH(d){const h=Array(N5).fill(0),z=dataDe(d);z.setHours(0,0,0,0);const t0=z.getTime();z.setDate(z.getDate()+1);const t1=z.getTime();let falta=0,sem=0,ap=0,corte=t1,certo=true;
 const poe=(a,b,s)=>{a=Math.max(a,t0);b=Math.min(b,t1);if(!(s>0))return;if(b-a<1000){h[cinco(Math.min(Math.max(a,t0),t1-1))]+=s;return}
  for(let x=a;x<b;){const y=new Date(x);y.setMinutes(y.getMinutes()-y.getMinutes()%5+5,0,0);const f=Math.min(b,y.getTime());h[cinco(x)]+=s*(f-x)/(b-a);x=f}};
 const reg=(r,s)=>{if(r.o==='crono'&&r.i&&r.f){poe(r.i,r.f,s);return}if(r.o==='man'){sem+=s;return}
  let u=0;const g=h5De(r);if(g){let q=0;for(const k in g)q+=+g[k]||0;u=Math.min(q,s);if(q>0)for(const k in g)h[k]+=(+g[k]||0)*u/q;if(r.h0)corte=Math.min(corte,r.h0)}if(s-u>=1)falta+=s-u};
 const fim=()=>{if(falta>=30){const W=[];let w=0;if(!(window.AULAS_INST||[]).length)certo=false;
   for(const k in S.vt||{}){if(k.slice(0,3)!=='yt:'||!window.__aulaInfo||!window.__aulaInfo(k))continue;const l=(S.vt[k]&&S.vt[k].l||[]).slice().sort((a,b)=>a.i-b.i);
    l.forEach((x,i)=>{if(!(x.i<corte&&x.i<t1))return;let s=Math.max(0,(x.ate||0)-(x.de||0));if(l[i+1])s=Math.min(s,(l[i+1].i-x.i)/1000);if(s<5||x.i+s*1000<=t0)return;W.push([x.i,s]);w+=s})}
   if(w>=60){for(const[i,s]of W)poe(i,i+s*1000,falta*s/w);ap=1}else sem+=falta}
  return{h:h.map(x=>Math.round(x)),ap,sem:Math.round(sem),certo}};
 return{poe,reg,fim}}
function calcDia(d,I){const L={},B={},M={},R={},HR=novaH(d);let temR=false;for(const c of CAT){L[c.k]=0;B[c.k]=0;R[c.k]=0}
 const addM=(m,s)=>{if(s>0){const k=MN[m]?m:'';M[k]=(M[k]||0)+s}};
 const dentro=t=>I.cr.some(([a,b])=>t>=a&&t<=b);
 for(const r of I.rec[d]||[]){if(r.x)continue;const s=+r.s||0,b=r.b!=null?+r.b:s;L[r.c]+=s;B[r.c]+=b;if(r.rf!=null)temR=true;R[r.c]+=r.rf!=null?+r.rf:s;addM(r.m,s);HR.reg(r,s)}
 /* simulados e testes de nota: a duração, dividida entre as matérias pelo número de itens */
 const fins=[];
 for(const s of I.sims[d]||[]){fins.push(s.d);if(!(s.dur>0)||dentro(s.d))continue;const du=Math.min(s.dur,6*3600);L.sim+=du;B.sim+=du;R.sim+=du;HR.poe(s.d-du*1000,s.d,du);
  const o=matSim(s),tt=Object.values(o).reduce((a,b)=>a+b,0);if(tt)for(const m in o)addM(m,du*o[m]/tt);else addM('',du)}
 /* respostas antigas, de antes da medida na tela (24/12/2026): o tempo entre uma resposta e a seguinte (pausa de mais de 6 min conta 2 min), na matéria da questão respondida;
    as respostas lançadas de uma vez na entrega de um simulado ficam de fora, porque o simulado já conta */
 const ev=[];
 for(const x of I.hist[d]||[]){const t=x[0];if(x[3]||dentro(t)||fins.some(f=>t<=f&&t>=f-15000))continue;ev.push([t,MN[x[2]]?x[2]:codDe(I.respT[t])])}
 for(const t of I.er[d]||[])if(!dentro(t)&&!fins.some(f=>t<=f&&t>=f-15000))ev.push([t,'']);
 ev.sort((a,b)=>a[0]-b[0]);let p=0;for(const[t,m]of ev){const s=p&&t-p<=6*60000?(t-p)/1000:120;L.quest+=s;addM(m,s);HR.poe(t-s*1000,t,s);p=t}
 const HH=HR.fim();
 /* escrita no tablet: em cada 5 minutos vale o maior entre o que o computador mediu e o que foi escrito, para nada contar em dobro.
    A aula vem sempre primeiro: enquanto o vídeo toca, o tempo é da aula (passivo). O que foi escrito fora disso, com a aula pausada ou sem aula, é das Anotações (ativo), na matéria da aula que estava aberta */
 const usou={};for(const r of I.pres[d]||[])for(const k in r.h5){let ex=Math.min(300,+r.h5[k]||0)-HH.h[k];const au=(I.rec[d]||[]).find(x=>!x.x&&x.c==='aula'&&MN[x.m]&&((x.h5||{})[k]>0||(x.q5||{})[k]>0));if(au){const cx=d+k;usou[cx]=usou[cx]||0;let pa=0;for(const x of I.rec[d])if(!x.x&&x.c==='aula'&&x.q5)pa+=+x.q5[k]||0;ex=Math.min(ex,pa-usou[cx]);if(ex<1)continue;usou[cx]+=ex;HH.h[k]+=ex;L.note+=ex;/* a pausa já estava no bruto da aula: passa de um lado para o outro, sem somar duas vezes */B.aula=Math.max(L.aula,B.aula-ex);R.aula=Math.max(L.aula,R.aula-ex);addM(au.m,ex);continue}if(ex<1)continue;let q=null,qd=13;for(const x of I.rec[d]||[])if(!x.x&&x.h5&&MN[x.m])for(const j in x.h5){const w=Math.abs(j-k);if(+x.h5[j]>0&&w<qd){qd=w;q=x}}
  /* escrita solta, sem matéria escolhida: a da aula do dia mais perto dela */if(!q&&!r.m){let dd=999;for(const x of I.rec[d]||[])if(!x.x&&x.c==='aula'&&x.h5&&MN[x.m])for(const j in x.h5){const w=Math.abs(j-k);if(+x.h5[j]>0&&w<dd){dd=w;q={m:x.m,c:'aula'}}}}
  HH.h[k]+=ex;L.note+=ex;addM(r.m||(q&&q.m)||'MA',ex)}
 const o=resumo(L,B,M,temR?R:null);o.H=HH;return o}
/* totR = o bruto que aparece na tela: sem o tempo parado. Só existe a partir de 23/12/2026, quando começou a ser medido.
   totB = tudo o que passou na tela, guardado no diário para não perder dado, mas nunca mostrado */
function resumo(L,B,M,R){let totR=R?0:null,tot=0,totB=0,at=0,pa=0;for(const c of CAT){B[c.k]=Math.max(B[c.k],L[c.k]);if(R){R[c.k]=Math.min(B[c.k],Math.max(+R[c.k]||0,L[c.k]));totR+=R[c.k]}tot+=L[c.k];totB+=B[c.k];if(c.at)at+=L[c.k];else pa+=L[c.k]}return{L,B,M,R:R||null,tot,totB,totR,at,pa}}
/* diário: cada dia fica anotado (líquido, bruto e matérias) e não muda mais, a não ser que chegue coisa nova daquele dia */
const comp=o=>{const r={};for(const k in o){const v=Math.round(o[k]);if(v>0)r[k]=v}return r};
function fp(d,I){const r=I.rec[d]||[];let mx=0;for(const x of r)if((x.t||0)>mx)mx=x.t;return[(I.hist[d]||[]).length,(I.er[d]||[]).length,(I.sims[d]||[]).length,r.length,mx].join('.')+(I.pres[d]?'n'+Math.max(...I.pres[d].map(x=>x.t||0)):'')}
const guardaH=(sn,H)=>{if(!H.certo)return;delete sn.h;delete sn.h2;sn.h5=comp(H.h);if(H.ap)sn.ha=1;if(H.sem)sn.hs=H.sem};
function dia(d,I){const D=DI(),f=fp(d,I),sn=D[d];
 if(sn&&sn.f===f&&d!==hoje()){const L={},B={};for(const c of CAT){L[c.k]=+(sn.l&&sn.l[c.k])||0;B[c.k]=+(sn.b&&sn.b[c.k])||0}const o=resumo(L,B,Object.assign({},sn.m||{}),sn.r?Object.assign({},sn.r):null);
  if(sn.h5){o.H={h:Array.from({length:N5},(_,i)=>+sn.h5[i]||0),ap:sn.ha||0,sem:sn.hs||0}}else{o.H=calcDia(d,I).H;guardaH(sn,o.H)}return o}
 const o=calcDia(d,I);if(o.tot>=1||o.totB>=1||sn)D[d]={f,t:Date.now(),l:comp(o.L),b:comp(o.B),m:comp(o.M),...(o.R?{r:comp(o.R)}:{})},guardaH(D[d],o.H);return o}
let memoHR=null,memoHRt=0;
window.__hrMateria=n=>{try{if(memoHR&&memoHR.n===n&&Date.now()-memoHRt<3000)return memoHR.o;const I=indice(),o={};
 for(const d of ultDias(n)){const x=dia(d,I);for(const c in x.M)if(MN[c])o[MN[c]]=(o[MN[c]]||0)+x.M[c]}
 memoHR={n,o};memoHRt=Date.now();return o}catch(e){return null}};
window.__hrDia=d=>{grava();const I=indice();return dia(d||hoje(),I)};
/* o que a página Análise usa daqui */
window.__hrK={H,grava,video:()=>videoAgora(),info:v=>infoVideo(v),indice,dia,meta,horario:()=>horario(),diasDesde,dataDe,rotDia,rotDiaAno,hm,hk,fh,pc,h5De,MN,CR,hx:m=>hx(m),mc:c=>MC[c]||MC['']};

/* ---------- pedaços da página ---------- */
const cor=k=>`var(--h-${k})`;
function barraMeta(o,m){const esc_=Math.max(m,o.tot)||1,falta=Math.max(0,m-o.tot);
 const seg=CAT.filter(c=>o.L[c.k]>=30).map(c=>`<i style="flex-grow:${o.L[c.k]/esc_};background:${cor(c.k)}"></i>`).join('')+(falta>0?`<i class="falta" style="flex-grow:${falta/esc_}"></i>`:'');
 return`<div class="hr-meta-bar" role="img" aria-label="${hm(o.tot)} líquidas de ${fh(meta())} de meta">${seg}</div>`}
function leg14M(d14,T){const t={};for(const d of d14)for(const c in T[d].M)t[c]=(t[c]||0)+T[d].M[c];
 const L=[...MATS.map(([c,n])=>[c,n]),['','Sem matéria']].filter(([c])=>(t[c]||0)>=30).sort((a,b)=>t[b[0]]-t[a[0]]);
 return L.length?`<ul class="hr-leg hr-leg14 hr-leg14m">${L.map(([c,n])=>`<li><i style="background:${MC[c]}"></i><span>${n}</span><b>${hm(t[c])}</b></li>`).join('')}</ul>`:''}
function legenda(o,nq){const grupo=(at,t)=>{const R=o.R||{},L=CAT.filter(c=>c.at===at&&(o.L[c.k]>=30||R[c.k]>=60));if(!L.length)return'';
  return`<li class="hr-lg-h">${t}</li>`+L.map(c=>{const l=o.L[c.k],b=R[c.k]||0;
  return`<li><i style="background:${cor(c.k)}"></i><span>${c.n}</span><b>${hm(l)}</b><em>${[c.k==='quest'&&nq?`${nq} ${nq===1?'respondida':'respondidas'}${l>=30?', '+rel(l/nq)+' cada':''}`:'',b-l>=60?'bruto '+hk(b):''].filter(Boolean).join(' · ')}</em></li>`}).join('')};
 const h=grupo(0,'Passivas')+grupo(1,'Ativas');return h?`<ul class="hr-leg">${h}</ul>`:''}
function mini(o){return`<div class="hr-mini"><div><small>Bruto</small><b>${o.totR!=null?hk(o.totR):'–'}</b><small>${o.totR>=60?'aproveitou '+pc(o.tot,o.totR):''}</small></div>
 <div><small>Ativas</small><b>${hk(o.at)}</b><small>${o.tot>=60?pc(o.at,o.tot)+' do líquido':''}</small></div>
 <div><small>Passivas</small><b>${hk(o.pa)}</b><small>${o.tot>=60?pc(o.pa,o.tot)+' do líquido':''}</small></div></div>`}
let vis14=ls.get('itinerario_hr_vis')==='mat'?'mat':'tipo';
const MC={LP:'#2f6fdb',LI:'#e0902a',LF:'#8b5cf6',LE:'#e5484d',HB:'#0f9d7a',HM:'#14a3b8',GE:'#7c9a2d',PI:'#d6409f',EC:'#b45f06',DI:'#5b6578',RD:'#c2410c',LG:'#64748b',RL:'#7e6bb5',IN:'#0284c7',IE:'#db2777',MA:'#ca8a04',CN:'#16a34a',CU:'#9333ea',OE:'#78716c','':'#9aa4a6'};
const itens=o=>vis14==='mat'?[...MATS.map(([c,n])=>({k:c,n,v:o.M[c]||0,b:0})),{k:'',n:'Sem matéria',v:o.M['']||0,b:0}].filter(x=>x.v>=30).map(x=>({k:x.k,n:x.n,v:x.v,b:0,cor:MC[x.k]})):CAT.filter(c=>o.L[c.k]>=30).map(c=>({k:c.k,n:c.n,v:o.L[c.k],b:(o.R||{})[c.k]||0,cor:cor(c.k)}));
window.__hrVis=v=>{vis14=v==='mat'?'mat':'tipo';ls.set('itinerario_hr_vis',vis14);render()};
function detalhe(d,o){const it=itens(o);
 return`<b>${rotDia(d)}</b> · ${o.tot>=30?`${hm(o.tot)} líquidas${o.totR!=null?` · ${hm(o.totR)} brutas`:''} · ${pc(o.at,o.tot)} ativas`:'nada registrado'}${it.length?`<span class="hr-det-l">${it.map(c=>`<span><i style="background:${c.cor}"></i>${c.n} ${hk(c.v)}${c.b-c.v>=60?` <em>(bruto ${hk(c.b)})</em>`:''}</span>`).join('')}</span>`:''}`}
let GD={};
window.__hrVer=d=>{const o=GD[d];if(!o)return;const el=document.getElementById('hrDet');if(el)el.innerHTML=detalhe(d,o);
 document.querySelectorAll('.hr-col').forEach(b=>b.classList.toggle('hr-on',b.dataset.d===d));
 document.querySelectorAll('.hr-x span').forEach(s=>s.classList.toggle('hr-on',s.dataset.d===d))};
function grafico(dias,T){GD={};for(const d of dias)GD[d]=T[d];
 const m=meta()*3600,mx=Math.max(m,...dias.map(d=>T[d].tot)),passo=mx<=5*3600?3600:mx<=10*3600?2*3600:4*3600,topo=Math.ceil(mx*1.1/passo)*passo,y=v=>(v/topo*100).toFixed(2)+'%';
 const ticks=[];for(let v=0;v<=topo;v+=passo)ticks.push(v);
 const cols=dias.map(d=>{const o=T[d],it=itens(o);
  const lab=`${rotDia(d)}: ${o.tot>=30?hm(o.tot)+' líquidas'+(o.totR!=null?', '+hm(o.totR)+' brutas':''):'nada registrado'}${it.length?'. '+it.map(c=>`${c.n} ${hm(c.v)}`).join(', '):''}`;
  return`<button type="button" class="hr-col${d===hoje()?' hr-on':''}" data-d="${d}" aria-label="${E(lab)}" onclick="__hrVer('${d}')" onmouseenter="__hrVer('${d}')" onfocus="__hrVer('${d}')"><span class="hr-pilha" style="height:${y(o.tot)}">${it.map(c=>`<i style="flex-grow:${c.v};background:${c.cor}"></i>`).join('')}</span></button>`}).join('');
 const xs=dias.map(d=>`<span data-d="${d}" class="${d===hoje()?'hr-on':''}">${+d.slice(8)}</span>`).join('');
 return`<div class="hr-graf" role="group" aria-label="Horas líquidas por dia nos últimos ${dias.length} dias, com a meta de ${fh(meta())}">
  <div class="hr-y" aria-hidden="true">${ticks.map(v=>`<span style="bottom:${y(v)}">${v?Math.round(v/3600)+'h':'0'}</span>`).join('')}</div>
  <div class="hr-plot">${ticks.slice(1).map(v=>`<i class="hr-gl" style="bottom:${y(v)}"></i>`).join('')}
   <div class="hr-cols" style="grid-template-columns:repeat(${dias.length},minmax(0,1fr))">${cols}</div>
   <div class="hr-metal" style="bottom:${y(m)}" aria-hidden="true"></div></div>
  <div class="hr-mlab" aria-hidden="true"><span style="bottom:${y(m)}">Meta<br>${fh(meta())}</span></div>
  <div class="hr-x" aria-hidden="true" style="grid-template-columns:repeat(${dias.length},minmax(0,1fr))">${xs}</div></div>`}
/* por matéria: barras das horas líquidas; a marca mostra quanto seria se o tempo seguisse o peso da matéria na prova */
let perMat='30',nDiario=30,todosRegs=false,aviso='';
window.__hrPer=v=>{perMat=v;render();const el=document.getElementById('hrMat');if(el)el.scrollIntoView({block:'nearest'})};
window.__hrMais=()=>{nDiario+=60;render()};
window.__hrTodos=()=>{todosRegs=true;render()};
function porMateria(I){const dias=perMat==='tudo'?(I.ini?diasDesde(I.ini):[hoje()]):ultDias(+perMat),o={};let sem=0;
 for(const d of dias){const x=dia(d,I);for(const c in x.M){if(MN[c])o[c]=(o[c]||0)+x.M[c];else sem+=x.M[c]}}
 const nQ={};let tq=0;if(typeof Q!=='undefined')for(const q of Q){const c=codDe(q.materia);if(c){nQ[c]=(nQ[c]||0)+1;tq++}}
 /* a marca do peso na prova usa só as matérias que têm questões (Redação fica fora da conta) */
 const tot=MATS.reduce((s,[c])=>s+(o[c]||0),0),totR=MATS.reduce((s,[c])=>s+(nQ[c]?(o[c]||0):0),0),ref=c=>tq&&totR?totR*(nQ[c]||0)/tq:0;
 const L=MATS.map(([c,n])=>({c,n,v:o[c]||0,r:ref(c)})).filter(x=>x.v>=30||x.r>0).sort((a,b)=>b.v-a.v||b.r-a.r),mx=Math.max(1,...L.map(x=>Math.max(x.v,x.r)),sem);
 const f=window.__fraca&&window.__fraca();
 return`<div class="card hr-mat" id="hrMat"><div class="hr-topo"><b>Por matéria</b>
  <div class="chips hr-per" role="group" aria-label="Período">${[['7','7 dias'],['30','30 dias'],['tudo','Tudo']].map(([v,t])=>`<button type="button" class="chip${perMat===v?' on':''}" aria-pressed="${perMat===v}" onclick="__hrPer('${v}')">${t}</button>`).join('')}</div></div>
  ${tot+sem>=60?`<p class="sub hr-mat-s"><i class="hr-tk-ex" aria-hidden="true"></i> = peso na prova</p><div class="hr-mrs">${L.map(x=>`<div class="hr-mr${f&&f.mat===x.n?' foco':''}"><span class="hr-mn">${E(x.n)}</span><span class="hr-mb" role="img" aria-label="${E(x.n)}: ${hm(x.v)}; pelo peso na prova seria ${hm(x.r)}"><i style="width:${(x.v/mx*100).toFixed(1)}%"></i>${x.r?`<u style="left:${(x.r/mx*100).toFixed(1)}%"></u>`:''}</span><b>${hk(x.v)}</b></div>`).join('')}
   ${sem>=60?`<div class="hr-mr sem"><span class="hr-mn">Sem matéria</span><span class="hr-mb"><i style="width:${(sem/mx*100).toFixed(1)}%"></i></span><b>${hk(sem)}</b></div>`:''}</div>`
   :'<p class="sub" style="margin:0">Sem horas com matéria nesse período.</p>'}</div>`}
/* repertório */
const repL=()=>Object.entries(H()).filter(([k,r])=>k[0]!=='_'&&r&&r.c==='rep'&&!r.x&&r.d&&+r.s>=1);
const repDe=ds=>repL().reduce((s,[,r])=>s+(ds.includes(r.d)?+r.s:0),0);
let repTodos=false;window.__hrRepTodos=()=>{repTodos=true;render()};
window.__hrRepNovo=()=>{const d=document.getElementById('hrLanca'),s=document.getElementById('hrC'),n=document.getElementById('hrN');if(!d||!s)return;d.open=true;s.value='rep';if(n)n.placeholder='Ex.: vídeo sobre a China e a soja';d.scrollIntoView({block:'center'});if(n)n.focus({preventScroll:true})};
function cartaoRep(){const L=repL().filter(([,r])=>+r.s>=30).sort((a,b)=>b[1].d.localeCompare(a[1].d)||(b[1].t||0)-(a[1].t||0)),d30=ultDias(30),M={};
 for(const[,r]of L)if(d30.includes(r.d)){const m=MN[r.m]?r.m:'CU';M[m]=(M[m]||0)+(+r.s)}
 const mt=Object.entries(M).sort((a,b)=>b[1]-a[1]);
 return`<div class="card hr-rep" id="hrRep"><div class="hr-topo"><b>${__ico('mundo')} Repertório</b><button type="button" class="b" onclick="__hrRepNovo()">Lançar repertório</button></div>
  <div class="hr-mini"><div><small>Hoje</small><b>${hk(repDe([hoje()]))}</b></div><div><small>7 dias</small><b>${hk(repDe(ultDias(7)))}</b></div><div><small>30 dias</small><b>${hk(repDe(d30))}</b></div></div>
  ${mt.length?`<ul class="hr-leg hr-leg14m">${mt.map(([c,s])=>`<li><i style="background:${MC[c]}"></i><span>${MN[c]}</span><b>${hm(s)}</b></li>`).join('')}</ul>`:''}
  ${L.length?(repTodos?L:L.slice(0,5)).map(([k,r])=>`<div class="hr-r"><i class="hr-sw" style="background:${MC[MN[r.m]?r.m:'CU']}"></i><div class="hr-r-t"><b>${E(r.n||'Repertório')}</b><small>${rotDia(r.d)} · ${hm(r.s)}${MN[r.m]?' · '+E(MN[r.m]):''}</small></div><button type="button" class="b hr-del" aria-label="Apagar este repertório" onclick="__hrDel('${E(k)}')">${__ico('lixo')}</button></div>`).join('')+(!repTodos&&L.length>5?`<button type="button" class="b hr-mais" onclick="__hrRepTodos()">Mostrar todos os ${L.length}</button>`:'')
   :'<p class="sub" style="margin:0">Nada lançado ainda.</p>'}</div>`}
const optMat=sel=>`<option value="">Sem matéria</option>${MATS.map(([c,n])=>`<option value="${c}"${c===sel?' selected':''}>${n}</option>`).join('')}`;

/* ---------- por horário: um dia e a média ----------
   cada ponto = minutos estudados em 1 hora; o intervalo (10, 15, 30 ou 60 min) é de quanto em quanto tempo essa hora anda.
   Quanto menor o intervalo, mais pontos e mais suave a linha */
let hdDia='',hdN=[7,14,30].includes(+ls.get('itinerario_hr_hn'))?+ls.get('itinerario_hr_hn'):14,hdG=[10,15,30,60].includes(+ls.get('itinerario_hr_gap'))?+ls.get('itinerario_hr_gap'):10;
const hrPinta=()=>{const e=document.getElementById('hrHora');if(e)e.outerHTML=cartaoHora(indice())};
window.__hrHd=d=>{SELH.d=null;hdDia=d>=hoje()?'':d;hrPinta()};
window.__hrHn=n=>{hdN=n;ls.set('itinerario_hr_hn',String(n));hrPinta()};
window.__hrGap=n=>{hdG=n;ls.set('itinerario_hr_gap',String(n));hrPinta()};
const hx=m=>{m%=1440;const q=m%60;return Math.floor(m/60)+'h'+(q?String(q).padStart(2,'0'):'')},faixaH=m=>`${hx(m)} às ${hx(m+60)}`,mi=s=>{const m=Math.round(s/60);return m>=60?hk(s):m+' min'};
/* da hora a até o fim da hora b: [[minuto em que a hora começa, segundos estudados nela, altura da linha], ...]
   a altura é a média com os vizinhos de até 25 min (pesos em sino), para a linha não ter quina; em 1 h é o valor puro */
const janelas=(h,a,b)=>{const L=[],so=k=>{let v=0;for(let i=0;i<12;i++)v+=h[k+i]||0;return Math.min(3600,v)};
 for(let m=a*60;m<=b*60;m+=hdG){const v=so(m/5);let y=v;if(hdG<60){let w=0;y=0;for(let j=-5;j<=5;j++){const q=1+Math.cos(Math.PI*j/6);w+=q;y+=q*so(m/5+j)}y/=w}L.push([m,v,y])}return L};
const picoJ=L=>L.reduce((x,y)=>y[1]>x[1]?y:x,L[0]);
/* curva suave que passa por todos os pontos sem inventar pico nem descer abaixo de zero (cúbica monótona) */
function curva(P){const n=P.length,D=[],m=[];for(let i=0;i<n-1;i++)D.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
 for(let i=0;i<n;i++){const a=D[i-1],b=D[i];m.push(i===0||i===n-1||a*b<=0?0:2*a*b/(a+b))}
 const f=x=>x.toFixed(1);let s=`M${f(P[0][0])} ${f(P[0][1])}`;for(let i=0;i<n-1;i++){const[x,y]=P[i],[X,Y]=P[i+1],d=(X-x)/3;s+=`C${f(x+d)} ${f(y+m[i]*d)} ${f(X-d)} ${f(Y-m[i+1]*d)} ${f(X)} ${f(Y)}`}return s}
let GH={};
/* trecho escolhido com o dedo (segurar e arrastar): SELH[gráfico] = [minuto inicial, minuto final], de 5 em 5 min */
const SELH={d:null,m:null};
const somaSel=(h,[a,b])=>{let v=0;for(let k=a/5;k<b/5;k++)v+=h[k]||0;return v};
const textoSel=(id,h)=>{const q=SELH[id],v=somaSel(h,q),f=q[1]%1440?hx(q[1]):'24h';return`${hx(q[0])} às ${f}: ${v>=30?(id==='m'?'média de ':'')+mi(v):'nada'}`};
function graficoH(id,L,a,b,rot,fixo,h){const mx=Math.max(...L.map(x=>x[2])),topo=fixo?3600:Math.max(600,Math.ceil(mx/600)*600),tk=[topo/2,topo],tot=(b-a+1)*60,X=m=>(m+30-a*60)/tot*1000,Y=v=>100-v/topo*100,cv=curva([[0,Y(L[0][2])],...L.map(([m,,y])=>[X(m),Y(y)]),[1000,Y(L[L.length-1][2])]]);
 GH[id]={L,topo,a,tot,i:-1,h};const q=SELH[id],pc=m=>((m-a*60)/tot*100).toFixed(2)+'%',sl=q?` style="left:${pc(q[0])};right:${(100-(q[1]-a*60)/tot*100).toFixed(2)}%"`:' hidden';const hs=[],ps=b-a<6?1:b-a<12?2:3;for(let h=a;h<=b+1;h+=ps)hs.push(h);
 return`<div class="hh-g"><div class="hh-y" aria-hidden="true">${tk.map(v=>`<span style="bottom:${v/topo*100}%">${Math.round(v/60)}${v===topo?' min':''}</span>`).join('')}</div>
  <div class="hh-p" tabindex="0" role="img" aria-label="${E(rot)}: ${L.filter(x=>x[0]%60===0&&x[1]>=60).map(x=>faixaH(x[0])+', '+mi(x[1])).join('; ')||'nada'}" onpointermove="__hrHm(event,this,'${id}')" onpointerdown="__hrHd0(event,this,'${id}')" onpointerup="__hrHs(event,this,'${id}')" onpointercancel="__hrHs(event,this,'${id}')" oncontextmenu="event.preventDefault()" onkeydown="__hrHk(event,this,'${id}')">${tk.map(v=>`<i class="hr-gl" style="bottom:${v/topo*100}%"></i>`).join('')}<svg class="hh-s" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path class="hh-ar" d="${cv}L1000 100L0 100Z"/><path class="hh-li" d="${cv}"/></svg><div class="hh-se"${sl}></div><u class="hh-cu" hidden></u><b class="hh-pt" hidden></b></div>
  <div class="hh-x" aria-hidden="true">${hs.map(h=>`<span style="left:${(h-a)/(b-a+1)*100}%">${h%24}h</span>`).join('')}</div></div>`}
function marcaH(el,id,i){const g=GH[id];if(!g)return;i=Math.max(0,Math.min(g.L.length-1,i));if(g.i===i)return;g.i=i;const[m,v,y]=g.L[i],x=(m+30-g.a*60)/g.tot*100+'%',c=el.querySelector('.hh-cu'),p=el.querySelector('.hh-pt');
 c.hidden=p.hidden=false;c.style.left=p.style.left=x;p.style.bottom=y/g.topo*100+'%';const t=el.closest('.hh-g').nextElementSibling;if(t)t.textContent=`${faixaH(m)}: ${v>=30?mi(v):'nada'}`}
/* tocar mostra a hora daquele ponto; segurar e arrastar escolhe um trecho; pegar numa ponta do trecho ajusta só ela */
let ARR=null;
const minEm=(e,el,g)=>{const q=el.getBoundingClientRect();return Math.max(0,Math.min(g.tot,(e.clientX-q.left)/q.width*g.tot))+g.a*60};
const linhaH=el=>el.closest('.hh-g').nextElementSibling;
function pintaSel(el,id){const g=GH[id],q=SELH[id],b=el.querySelector('.hh-se');if(!q){b.hidden=true;return}
 b.hidden=false;b.style.left=(q[0]-g.a*60)/g.tot*100+'%';b.style.right=100-(q[1]-g.a*60)/g.tot*100+'%';el.querySelector('.hh-cu').hidden=el.querySelector('.hh-pt').hidden=true;g.i=-1;const t=linhaH(el);if(t)t.textContent=textoSel(id,g.h)}
window.__hrHd0=(e,el,id)=>{const g=GH[id];if(!g||(e.pointerType==='mouse'&&e.button))return;const m=minEm(e,el,g),q=SELH[id],px=g.tot/el.getBoundingClientRect().width,perto=(e.pointerType==='mouse'?8:20)*px;let fixo=m,ajuste=false;
 if(q){const d0=Math.abs(m-q[0]),d1=Math.abs(m-q[1]);if(Math.min(d0,d1)<=perto){fixo=d0<d1?q[1]:q[0];ajuste=true}}
 ARR={id,el,x:e.clientX,fixo,ajuste,andou:false,p:e.pointerId};try{el.setPointerCapture(e.pointerId)}catch(x){}};
window.__hrHm=(e,el,id)=>{const g=GH[id];if(!g)return;
 if(ARR&&ARR.id===id&&ARR.p===e.pointerId){if(!ARR.andou&&Math.abs(e.clientX-ARR.x)<6)return;ARR.andou=true;const m=minEm(e,el,g),pg=Math.min(8,2.5*g.tot/el.getBoundingClientRect().width),c=v=>{const w=Math.round(v/30)*30;return Math.abs(v-w)<=pg?w:Math.round(v/5)*5};let a=c(Math.min(m,ARR.fixo)),b=c(Math.max(m,ARR.fixo));if(b-a<5){if(b+5<=g.a*60+g.tot)b=a+5;else a=b-5}SELH[id]=[a,b];pintaSel(el,id);return}
 if(e.pointerType==='mouse'&&!SELH[id])marcaH(el,id,Math.round((minEm(e,el,g)-g.a*60-30)/hdG))};
window.__hrHs=(e,el,id)=>{const g=GH[id],A=ARR;ARR=null;if(!A||!g||A.id!==id||A.andou||e.type==='pointercancel')return;SELH[id]=null;pintaSel(el,id);g.i=-1;marcaH(el,id,Math.round((minEm(e,el,g)-g.a*60-30)/hdG))};
window.__hrHk=(e,el,id)=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0,g=GH[id];if(!d||!g)return;e.preventDefault();
 if(e.shiftKey){const q=SELH[id]||[g.a*60+(g.i<0?0:g.L[g.i][0]-g.a*60),g.a*60+(g.i<0?0:g.L[g.i][0]-g.a*60)+(d>0?0:5)];SELH[id]=[q[0],Math.max(q[0]+5,Math.min(g.a*60+g.tot,q[1]+d*5))];pintaSel(el,id);return}
 SELH[id]=null;pintaSel(el,id);marcaH(el,id,g.i<0?0:g.i+d)};
function cartaoHora(I){const D30=ultDias(30),T={};for(const d of D30)T[d]=dia(d,I);const ds=hdDia||hoje();if(!T[ds])T[ds]=dia(ds,I);
 const H=T[ds].H,som=H.h.reduce((x,y)=>x+y,0),mais=(d,n)=>{const x=dataDe(d);x.setDate(x.getDate()+n);return dstr(x)};
 const com=ultDias(hdN).filter(d=>T[d].H.h.reduce((x,y)=>x+y,0)>=60),med=Array.from({length:N5},(_,k)=>com.length?com.reduce((s,d)=>s+T[d].H.h[k],0)/com.length:0);
 /* só o trecho com estudo: da primeira hora estudada até a última; hoje vai até a hora de agora, nunca além dela */
 const faixa=(h,k,fim)=>{let a=-1,b=-1;for(let i=0;i<24;i++){let v=0;for(let j=0;j<12;j++)v+=h[i*12+j]||0;if(v>=(k==='d'?60:30)){if(a<0)a=i;b=i}}if(a<0)return null;if(fim!=null)b=Math.max(b,fim);const q=SELH[k];if(q){a=Math.min(a,Math.floor(q[0]/60));b=Math.max(b,Math.ceil(q[1]/60)-1)}return[a,b]};
 const fd=faixa(H.h,'d',ds===hoje()?new Date().getHours():null),fm=faixa(med,'m'),J=fd?janelas(H.h,...fd):[[0,0,0]],M=fm?janelas(med,...fm):[[0,0,0]],pj=picoJ(J),pm=picoJ(M);
 const obs=[H.ap?'horário aproximado':'',H.sem>=60?mi(H.sem)+' sem horário':''].filter(Boolean).join(' · ');
 return`<div class="card hh" id="hrHora"><div class="hr-topo"><b>Hora por hora</b><div class="hh-nav"><button type="button" class="b" aria-label="Dia anterior" onclick="__hrHd('${mais(ds,-1)}')">‹</button><span>${rotDia(ds)}</span><button type="button" class="b" aria-label="Dia seguinte"${ds===hoje()?' disabled':''} onclick="__hrHd('${mais(ds,1)}')">›</button></div></div>
  <div class="hh-gap"><span>Intervalo</span><div class="chips hr-per" role="group" aria-label="Intervalo da linha">${[10,15,30,60].map(n=>`<button type="button" class="chip${n===hdG?' on':''}" aria-pressed="${n===hdG}" onclick="__hrGap(${n})">${n===60?'1 h':n+' min'}</button>`).join('')}</div></div>
  ${fd?graficoH('d',J,...fd,'Minutos líquidos por hora, '+rotDia(ds),true,H.h):''}
  <p class="hh-d" aria-live="polite">${SELH.d?textoSel('d',H.h):som>=60?`${hm(som)} · mais das ${faixaH(pj[0])} (${mi(pj[1])})`:'Nada com horário neste dia'}</p>${obs?`<p class="sub hh-o">${obs}</p>`:''}
  <div class="hr-topo hh-t"><b>Média por hora</b><div class="chips hr-per" role="group" aria-label="Período da média">${[7,14,30].map(n=>`<button type="button" class="chip${n===hdN?' on':''}" aria-pressed="${n===hdN}" onclick="__hrHn(${n})">${n} dias</button>`).join('')}</div></div>
  ${fm?graficoH('m',M,...fm,'Média de minutos líquidos por hora',false,med):''}
  <p class="hh-d" aria-live="polite">${SELH.m?textoSel('m',med):com.length?`Pico das ${faixaH(pm[0])}: média de ${mi(pm[1])}`:'Nada com horário nesse período'}</p>${com.length?`<p class="sub hh-o">média de ${com.length} dia${com.length>1?'s':''} com estudo</p>`:''}</div>`}

/* ---------- total até o CACD: 6.000 h líquidas (estimativa), prova em meados do ano ---------- */
const PL={tot:6000,g:[['História do Brasil e Mundial',['HB','HM'],1400],['Economia e Direito',['EC','DI','LG'],1300],['Política Internacional e Geografia',['PI','GE'],1200],['Português e Redação',['LP','RD'],1100],['Inglês e Espanhol',['LI','LE'],1000]],
 f:[['2027-03-31','até mar/2027',4],['2027-06-30','abr a jun/2027',5.5],['9999','de jul/2027 até a prova',7]]};
const planoAno=()=>{const p=H()._plano;return p&&+p.a===2030?2030:2029};
window.__hrPlano=a=>{H()._plano={a:a===2030?2030:2029,t:Date.now()};save();render()};
const n0=v=>Math.round(v).toLocaleString('pt-BR');
/* só soma o que cai no CACD: Raciocínio Lógico, Informática, Inteligência Emocional etc. ficam de fora */
const NOPL=new Set(['',...PL.g.flatMap(g=>g[1])]);
function contaPlano(I){let s=0;const M={};for(const d of(I.ini?diasDesde(I.ini):[hoje()])){const x=dia(d,I);for(const c in x.M){M[c]=(M[c]||0)+x.M[c];if(NOPL.has(c))s+=x.M[c]}}
 const feito=Math.max(0,s)/3600,falta=Math.max(0,PL.tot-feito),ano=planoAno(),dias=Math.max(1,Math.round((new Date(ano,6,1,12)-dataDe(hoje()))/864e5));
 return{feito,falta,ano,dias,pd:falta/dias,M}}
function cartaoPlano(I){const p=contaPlano(I),hj=hoje(),fx=PL.f.findIndex(f=>hj<=f[0]),pct=Math.min(100,p.feito/PL.tot*100);
 return`<div class="card hr-plano" id="hrPlano"><div class="hr-topo"><b>${__ico('alvo')} Total até o CACD</b><div class="chips hr-per" role="group" aria-label="Ano da prova">${[2029,2030].map(a=>`<button type="button" class="chip${p.ano===a?' on':''}" aria-pressed="${p.ano===a}" onclick="__hrPlano(${a})">${a}</button>`).join('')}</div></div>
  <div class="hr-big">${n0(p.falta)} h <span>faltam</span></div>
  <div class="hr-meta-bar" role="img" aria-label="${n0(p.feito)} de ${n0(PL.tot)} horas"><i style="flex-grow:${pct};background:var(--acc)"></i><i class="falta" style="flex-grow:${100-pct}"></i></div>
  <div class="hr-mini hr-pl-m"><div><small>Total</small><b>${n0(PL.tot)} h</b><small></small></div><div><small>Já fez</small><b>${n0(p.feito)} h</b><small>${pct.toLocaleString('pt-BR',{maximumFractionDigits:1})}%</small></div><div><small>Precisa por dia</small><b>${hk(p.pd*3600)}</b><small>até jul/${p.ano}</small></div></div>
  ${p.ano===2029?`<ul class="hr-pl-f">${PL.f.map((f,i)=>`<li class="${i===fx?'on':''}"><span>${i===fx?__ico('tocar')+' ':''}${f[1]}</span><b>${fh(f[2])} por dia</b></li>`).join('')}</ul>`:''}
  <div class="hr-mrs">${PL.g.map(([n,cs,t])=>{const v=cs.reduce((a,c)=>a+(p.M[c]||0),0)/3600,w=Math.min(100,v/t*100);return`<div class="hr-pl-g"><span>${n}</span><b>faltam ${n0(Math.max(0,t-v))} h</b><div class="hr-pl-b" role="img" aria-label="${n}: ${n0(v)} de ${n0(t)} horas"><i style="width:${w.toFixed(1)}%"></i></div><small>${hk(v*3600)} de ${n0(t)} h</small></div>`}).join('')}</div></div>`}

/* ---------- horas acumuladas, com a linha da meta (dá para tirar) ----------
   cada ponto: [posição de 0 a 1, segundos acumulados, rótulo, segundos da meta até ali] */
let acP=['hoje','7','30','tudo','prova'].includes(ls.get('itinerario_hr_ac'))?ls.get('itinerario_hr_ac'):'hoje',acM=ls.get('itinerario_hr_acm')!=='0',GA=null;
const acPinta=()=>{const e=document.getElementById('hrAcum');if(e)e.outerHTML=cartaoAcum(indice())};
/* linha a cada quantos minutos ele quiser; muito apertado vira o menor espaço que ainda dá para ler */
window.__hrAcN=v=>{const n=Math.round(+v);if(n>0){acL[acP]=n/60;ls.set('itinerario_hr_acl',JSON.stringify(acL))}acPinta()};
window.__hrAcP=p=>{SELA=null;acPers=false;acP=p;ls.set('itinerario_hr_ac',p);acPinta()};
/* de quanto em quanto ficam as linhas do gráfico (0 = automático), guardado por período */
let acL={};try{acL=JSON.parse(ls.get('itinerario_hr_acl')||'{}')||{}}catch(e){acL={}}
let acPers=false;window.__hrAcL=v=>{acPers=v==='p';if(acPers){if(!acL[acP]){const mx=GA?GA.topo:4;acL[acP]=mx<=8?.25:mx<=60?2.5:Math.round(mx/12);ls.set('itinerario_hr_acl',JSON.stringify(acL))}acPinta();const i=document.querySelector('#hrAcum .ha-pn input');if(i){i.focus();i.select()}return}acL[acP]=+v||0;ls.set('itinerario_hr_acl',JSON.stringify(acL));acPinta()};
const passosL=mx=>[.5,1,2,3,4,5,10,20,50,100,200,500,1000,2000].filter(v=>mx/v>1.2&&mx/v<=16);
window.__hrAcM=()=>{acM=!acM;ls.set('itinerario_hr_acm',acM?'1':'0');acPinta()};
const hz=v=>v<30?'0h':v>=36e5?n0(v/3600)+' h':hk(v);
/* a meta até a prova segue as fases do plano (4 h, 5h30, 7 h por dia), ajustadas para fechar nas 6.000 h */
function linhaPlano(ini,ano){const L=[0],x=dataDe(ini),f=new Date(ano,6,1,12);let t=0;while(x<f){const d=dstr(x);t+=(ano===2029?PL.f.find(q=>d<=q[0])[2]:1)*pesoDia(d);L.push(t);x.setDate(x.getDate()+1)}return L.map(v=>v/t*PL.tot*3600)}
/* Ritmo do dia: ninguém estuda em linha reta. Simula 300 dias possíveis entre 8h e o fim do dia de estudo (entre 18h e 19h, regra dele): refeições em hora incerta, banheiro,
   interrupções, distração, trechos perdidos e foco que sobe e desce; pesa também as horas em que ele estudou nos últimos 30 dias.
   lin = um dia plausível (o mais irregular que ainda cabe na faixa), lo/hi = faixa onde caem 8 de cada 10 dias. Muda a cada dia, mas fica igual durante o dia. */
const sorteio=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=h+0x6D2B79F5|0;let x=Math.imul(h^h>>>15,1|h);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}};
/* horário de estudo escolhido por ele: [começo, fim, foi escolhido?]; sem escolha, 8h às 19h */
const horario=()=>{const q=H()._hor;return q&&q.f>q.i?[q.i,q.f,true]:[8,19,false]};
window.__hrHor=(q,v)=>{let[i,f]=horario();v=+v;if(q==='i'){i=v;if(f<i+1)f=Math.min(24,i+1)}else{f=v;if(i>f-1)i=Math.max(0,f-1)}H()._hor={i,f,t:Date.now()};save();SELA=null;acPinta()};
let RT={k:''};
/* o que o histórico inteiro diz: em que horas ele estuda, com mais peso para dias recentes e para o mesmo dia da semana */
let PFk='',PFv=null;
function perfil(hj,I){const c=hj+'|'+(I.ini||'');if(PFk===c&&PFv)return PFv;const wd=dataDe(hj).getDay(),L=[],b=new Float64Array(288);
 for(const d of I.ini?diasDesde(I.ini):[]){if(d>=hj)continue;const h=dia(d,I).H.h;let t=0;for(let k=0;k<288;k++)t+=h[k];if(t<1200)continue;
  const w=Math.pow(.5,(dataDe(hj)-dataDe(d))/864e5/21)*(dataDe(d).getDay()===wd?1.6:1);L.push({d,h,t,w});for(let k=0;k<288;k++)b[k]+=h[k]*w}
 const D=new Float64Array(288);for(let k=0;k<288;k++){let a=0,p=0;for(let j=-9;j<=9;j++){const q=k+j;if(q<0||q>287)continue;const g=Math.exp(-j*j/32);a+=b[q]*g;p+=g}D[k]=a/p}
 PFk=c;return PFv={n:L.length,L,d:D}}
/* previsão do dia: do que ele já fez até agora, continua como em cada dia do histórico e vê quando (e se) a meta chega.
   Pesam mais os dias recentes, o mesmo dia da semana e os dias que, a esta hora, iam parecidos com hoje */
function previsao(hj,I,m){const PF=perfil(hj,I);if(PF.n<3)return null;const o=dia(hj,I),ag=new Date(),kn=Math.min(287,Math.floor((ag.getHours()*60+ag.getMinutes())/5)),T=[];let ws=0,wb=0;
 let ja=null,v=0;for(let k=0;k<=kn;k++){v+=o.H.h[k];if(ja===null&&v+(o.H.sem||0)>=m)ja=k+1}
 for(const q of PF.L){let a=o.tot,b=null,ate=0;for(let k=0;k<=kn;k++)ate+=q.h[k];const w=q.w*(.15+.85*Math.exp(-(((ate-o.tot)/3600)**2)/2));for(let k=kn+1;k<288;k++){a+=q.h[k];if(b===null&&a>=m)b=k+1}T.push({w,b,f:a});ws+=w;if(b!==null)wb+=w}
 const qt=(L,k,p)=>{L=L.slice().sort((x,y)=>x[k]-y[k]);const t=L.reduce((s,x)=>s+x.w,0);let c=0;for(const x of L){c+=x.w;if(c>=t*p-1e-9)return x[k]}return L[L.length-1][k]},B=T.filter(x=>x.b!==null);
 const H24=Array.from({length:24},(_,h)=>{let s=0;for(let k=h*12;k<h*12+12;k++)s+=PF.d[k];return[h,s]}),mx=Math.max(...H24.map(x=>x[1])),bl=[];for(const[h,s]of H24.filter(x=>x[1]>=mx*.65)){const u=bl[bl.length-1];if(u&&u[1]===h){u[1]=h+1;u[2]=Math.max(u[2],s)}else bl.push([h,h+1,s])}
 const hf=horario()[1],rest=hf-(ag.getHours()+ag.getMinutes()/60);
 return{n:PF.n,ja,ch:wb/ws,B:B.length?[qt(B,'b',.1),qt(B,'b',.5),qt(B,'b',.9)]:null,f:qt(T,'f',.5),fortes:bl.sort((a,b)=>b[2]-a[2]).slice(0,2).sort((a,b)=>a[0]-b[0]),hf,falta:m-o.tot,ph:rest>.25?(m-o.tot)/rest:0}}
const hk5=k=>{const t=hx(k*5);return t==='0h'?'24h':t};
function cartaoPrev(I){const m=meta()*3600,p=previsao(hoje(),I,m);if(!p)return'';const pc=Math.round(p.ch*20)*5,ch=p.ja?'':pc<5?'menos de 5%':pc>95?'mais de 95%':pc+'%';
 return`<div class="ha-pv">${p.ja?`<div><small>Meta batida</small><b>${hk5(p.ja)}</b></div>`:`<div><small>Chance de bater a meta</small><b>${ch}</b></div>${p.B&&p.ch>=.05?`<div><small>Horário provável</small><b>${p.B[0]===p.B[2]?hk5(p.B[1]):`${hk5(p.B[0])} a ${hk5(p.B[2])}`}</b></div>`:p.ph>0&&p.ph<=3600?`<div><small>Para bater até as ${hx(p.hf*60)}</small><b>${hk(p.ph)} por hora</b></div>`:`<div><small>Falta para a meta</small><b>${hk(p.falta)}</b></div>`}`}<div><small>No seu ritmo, o dia fecha em</small><b>${hk(p.f)}</b></div><div><small>Horas mais fortes</small><b>${p.fortes.map(([a,b])=>`${a}h–${b}h`).join(', ')}</b></div></div>`}
function ritmo(hj,I){const[HI,HF,ESC]=horario(),kc=hj+'|'+HI+'|'+HF,jan=HF-HI,esc=Math.min(1,jan/10);if(RT.k===kc)return RT;
 const R=sorteio('dia'+hj),en=(a,b)=>a+R()*(b-a),gs=(m,d)=>m+d*Math.sqrt(-2*Math.log(1-R()))*Math.cos(6.2832*R()),dom=dataDe(hj).getDay()===0;
 const PF=perfil(hj,I),W=PF.n/(PF.n+3);let md0=0,nk=0;for(let k=HI*12;k<HF*12;k++){md0+=PF.d[k];nk++}md0=md0/nk||0;
 /* cada 5 minutos pesa conforme o quanto ele costuma estudar naquela hora (quanto mais dias registrados, mais o histórico manda) */
 const peso=k=>md0?(1-W)+W*(.12+.88*PF.d[k]/md0):1;
 const sims=[];for(let n=0;n<300;n++){const g=new Float64Array(289),x=new Float64Array(288),f1=en(0,6.28),f2=en(0,6.28),ini=ESC?gs(HI+.1,.12):gs(8.9,.4),ult=en(HF-Math.min(1,jan*.1),HF);
  for(let t=Math.max(HI,ini);t<ult;){const fim=t+en(.35,1.7),q=en(.55,1.45);for(let k=Math.round(t*12);k<Math.min(Math.round(ult*12),Math.round(fim*12));k++)x[k]=q*(1+.35*Math.sin(k/14+f1)+.2*Math.sin(k/6+f2))*peso(k);t=fim+Math.min(1.2,.08+Math.exp(gs(-1.6,.8)))}
  const para=(h,d)=>{for(let k=Math.max(0,Math.round(h*12));k<Math.min(288,Math.round((h+d)*12));k++)x[k]=0};
  if(jan>=5){para(gs(12.3,.4),en(.7,1.5));para(gs(16.1,.6),en(.15,.6));if(HF>20.5)para(gs(19.4,.4),en(.4,1))}
  for(let i=(4+R()*4)*esc|0;i--;)para(en(HI+jan*.05,HF-jan*.05),en(.07,.2));for(let i=R()*4*esc|0;i--;)para(en(HI+jan*.1,HF-jan*.1),en(.15,1.2)*esc);if(R()<.35)para(en(HI+jan*.1,HF-jan*.25),en(1,2.5)*esc);if(dom&&!ESC)para(17,gs(3,.25));
  for(let k=0;k<288;k++)g[k+1]=g[k]+x[k];if(g[288]>0)sims.push(g.map(v=>v/g[288]))}
 const lo=[],hi=[],md=[];for(let k=0;k<289;k++){const c=sims.map(g=>g[k]).sort((a,b)=>a-b);lo.push(c[c.length*.1|0]);hi.push(c[c.length*.9|0]);md.push(c.reduce((a,b)=>a+b,0)/c.length)}
 let lin=md,bd=-1;for(const g of sims){let e=0,f=0;for(let k=0;k<289;k++){e+=(g[k]-md[k])**2;if(g[k]<lo[k]-.004||g[k]>hi[k]+.004)f++}if(f<12&&e>bd){bd=e;lin=g}}
 return RT={k:kc,lin,lo,hi}}
/* ninguém estuda mais de 1 hora em 1 hora: a linha da meta e a faixa sobem no máximo 55 minutos por hora (60 quando o horário é apertado).
   Se a meta não cabe no horário escolhido, devolve null, e a tela mostra o erro no lugar da linha */
function cabeNoRelogio(Z,m,HI,HF){const n=(HF-HI)*12;if(m>n*300)return null;const p=m<=n*276?276:300,li=Z.lin.map(v=>v*m),lo=Z.lo.map(v=>v*m),hi=Z.hi.map(v=>v*m);
 for(let k=287;k>=0;k--){li[k]=Math.max(li[k],li[k+1]-p);lo[k]=Math.max(lo[k],lo[k+1]-p)}for(let k=1;k<289;k++)hi[k]=Math.max(li[k],Math.min(hi[k],hi[k-1]+p));return{lin:li,lo,hi}}
const mOn=()=>acM&&!(GA&&GA.erro);
/* peso de cada dia nos períodos longos: domingo rende menos, há dias fracos, fortes e dias perdidos (sempre o mesmo para a mesma data) */
const pesoDia=d=>{const R=sorteio('peso'+d),a=R(),b=R();return(dataDe(d).getDay()===0?.6:1)*(a<.07?.08:a<.2?.45:.75+b*.65)};
/* comparar o dia de hoje com outros: ontem, anteontem, os últimos N dias (média ou cada um) e qualquer data */
const CPD={o:0,a:0,n:7,on:0,md:'med',ds:[]};let CP=Object.assign({},CPD);try{CP=Object.assign({},CPD,JSON.parse(ls.get('itinerario_hr_cmp')||'{}'))}catch(e){}
const CPC=['#e8590c','#9c36b5','#0ca678','#1971c2','#e03131','#f08c00','#5f3dc4','#66a80f'],diaMenos=(d,n)=>{const x=dataDe(d);x.setDate(x.getDate()-n);return dstr(x)};
window.__hrCp=(q,v)=>{const hj=hoje();if(q==='o'||q==='a'||q==='on')CP[q]=CP[q]?0:1;else if(q==='n'){const n=Math.max(1,Math.min(365,Math.round(+v)||0));if(+v>0){CP.n=n;CP.on=1}}else if(q==='md')CP.md=v;else if(q==='+'){if(v&&v<hj&&!CP.ds.includes(v))CP.ds=[...CP.ds,v].slice(-6)}else if(q==='-')CP.ds=CP.ds.filter(d=>d!==v);ls.set('itinerario_hr_cmp',JSON.stringify(CP));acPinta()};
const ddm=d=>dataDe(d).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
function diasCmp(hj,I){const L=[],u=(n,ds,o)=>L.push(Object.assign({n,ds},o)),on=diaMenos(hj,1),an=diaMenos(hj,2);if(CP.o)u('Ontem',[on]);if(CP.a)u('Anteontem',[an]);for(const d of CP.ds)if(d<hj)u(ddm(d),[d]);if(CP.on){const T=[];for(let i=1;i<=CP.n;i++){const d=diaMenos(hj,i);if(I.ini&&d>=I.ini)T.push(d)}if(CP.md==='cada')for(const d of T){if(d===on&&CP.o||d===an&&CP.a||CP.ds.includes(d))continue;u(ddm(d),[d],{fino:T.length>6})}if(T.length&&(CP.md!=='cada'||T.length>6))u('Média de '+T.length+(T.length===1?' dia':' dias'),T,{media:1})}
 let c=0;for(const x of L)x.c=x.fino?'':x.media?'#d6336c':CPC[c++%CPC.length];return L}
/* cada linha: segundos acumulados a cada 5 minutos, da primeira à última hora do gráfico */
function linhasCmp(L,I,a,b){for(const x of L){const v=[0],n=(b+1-a)*12;let s=0;const H=x.ds.map(d=>dia(d,I).H);for(const h of H)for(let k=0;k<a*12;k++)s+=h.h[k];v[0]=s/H.length;for(let k=a*12;k<a*12+n;k++){for(const h of H)s+=h.h[k];v.push(s/H.length)}const sem=H.reduce((t,h)=>t+(h.sem||0),0)/H.length;x.v=v;x.tot=v[n]+sem;x.P=v.map((q,i)=>[i/n,q]).filter((q,i,A)=>i===0||i===A.length-1||A[i-1][1]!==q[1]||A[i+1][1]!==q[1])}return L}
const legCmp=i=>{const C=GA&&GA.C;if(!C||!C.length)return'';const p=GA.P[i],u=i===GA.P.length-1;return C.filter(x=>!x.fino).map(x=>{const v=x.v[Math.min(i,x.v.length-1)],d=p[1]-v;return`<div style="--c:${x.c}"><i></i><b>${x.n}</b><span>${hz(v)} ${u?'a esta hora':'às '+p[2]}</span><em class="${Math.abs(d)<30?'':d>0?'mais':'menos'}">${Math.abs(d)<30?'igual':hz(Math.abs(d))+(d>0?' à frente':' atrás')}</em><small>${x.media?'o dia todo, em média':'o dia todo'}: ${hz(x.tot)}</small></div>`}).join('')};
function cartaoCmp(){if(acP!=='hoje')return'';const b=(q,on,t)=>`<button type="button" class="chip${on?' on':''}" aria-pressed="${!!on}" onclick="__hrCp('${q}')">${t}</button>`,hj=hoje();
 return`<div class="ha-cp"><div class="chips" role="group" aria-label="Comparar com"><b>Comparar</b>${b('o',CP.o,'Ontem')}${b('a',CP.a,'Anteontem')}${b('on',CP.on,'Últimos dias')}${CP.on?`<label class="ha-pn"><input type="number" inputmode="numeric" min="1" max="365" value="${CP.n}" aria-label="Quantos dias" onchange="__hrCp('n',this.value)" onkeydown="if(event.key==='Enter')this.blur()">dias</label><select aria-label="Como mostrar" onchange="__hrCp('md',this.value)"><option value="med">Média</option><option value="cada"${CP.md==='cada'?' selected':''}>Cada dia</option></select>`:''}${CP.ds.map(d=>`<button type="button" class="chip on" aria-label="Tirar ${ddm(d)}" onclick="__hrCp('-','${d}')">${ddm(d)} ✕</button>`).join('')}<label class="chip ha-dt">Outro dia<input type="date" max="${diaMenos(hj,1)}" aria-label="Escolher outro dia" onchange="__hrCp('+',this.value)" onclick="try{this.showPicker()}catch(e){}"></label></div><div class="ha-cl" aria-live="polite">${legCmp(GA.P.length-1)}</div></div>`}
function dadosAcum(I){const hj=hoje(),m=meta()*3600,P=[],MT=[],X=[];let fim;
 if(acP==='hoje'){const H=dia(hj,I).H,ag=new Date(),kn=Math.ceil((ag.getHours()*60+ag.getMinutes())/5);const[HI,HF]=horario();let a=Math.max(0,Math.floor(HI)-2),b=Math.min(23,Math.ceil(HF));H.h.forEach((v,k)=>{if(v>=1){a=Math.min(a,Math.floor(k/12));b=Math.max(b,Math.floor(k/12))}});const CL=diasCmp(hj,I);for(const c of CL)if(!c.media)for(const d of c.ds)dia(d,I).H.h.forEach((v,k)=>{if(v>=60){a=Math.min(a,Math.floor(k/12));b=Math.max(b,Math.floor(k/12))}});linhasCmp(CL,I,a,b);
  const N=(b+1-a)*12;let v=0;const Z=cabeNoRelogio(ritmo(hj,I),m,HI,HF),pt=k=>Z?[Z.lin[k],'',Z.lo[k],Z.hi[k]]:[0,'',0,0],hd=v=>hx(v*60)==='0h'&&v?'24h':hx(v*60),resta=HF*3600-(ag.getHours()*3600+ag.getMinutes()*60),falta=m-dia(hj,I).tot;
  const erro=!Z?`${fh(meta())} de estudo não cabem entre ${hd(HI)} e ${hd(HF)}, que são ${fh(HF-HI)}.`:'',aviso1=Z&&resta>0&&falta>resta?`Faltam ${hk(falta)} e só resta ${hk(resta)} até as ${hd(HF)}. A meta não cabe mais nesse horário.`:'';P.push([0,0,a+'h',...pt(a*12)]);for(let k=a*12;k<Math.min(kn,(b+1)*12);k++){v+=H.h[k];P.push([(k+1-a*12)/N,v,hx((k+1)*5)==='0h'?'24h':hx((k+1)*5),...pt(k+1)])}
  if(H.sem)P[P.length-1][1]+=H.sem;const xh=h=>(h-a)/(b+1-a);const FX=[[],[]];for(let k=a*12;k<=(b+1)*12;k+=3){const x=xh(k/12);if(Z){MT.push([x,Z.lin[k]]);FX[0].push([x,Z.hi[k]]);FX[1].unshift([x,Z.lo[k]])}}for(let h=Math.ceil(a/3)*3;h<=b+1;h+=3)X.push([(h-a)/(b+1-a),h+'h']);fim=Z?m:0;return{C:CL,P,MT,X,FX:Z?[...FX[0],...FX[1]]:null,fim,sem:H.sem||0,h0:a,h1:b+1,erro,aviso:aviso1}}
 const pr=acP==='prova',ds=acP==='tudo'||pr?(I.ini?diasDesde(I.ini):[hj]):ultDias(+acP).filter(d=>d===hj||(I.ini&&d>=I.ini)),ln=pr?linhaPlano(ds[0],planoAno()):null,N=pr?ln.length-1:ds.length,wa=[0];if(!pr){for(const d of ds)wa.push(wa[wa.length-1]+pesoDia(d));const t=wa[ds.length];wa.forEach((w,i)=>{wa[i]=w/t*m*N})}let v=0;P.push([0,0,'Início',0]);
 ds.forEach((d,i)=>{const o=dia(d,I);if(pr){for(const c in o.M)if(NOPL.has(c))v+=o.M[c]}else v+=o.tot;P.push([(i+1)/N,v,rotDiaAno(d),pr?ln[i+1]:wa[i+1]])});
 if(pr){for(let i=0;i<N;i+=7)MT.push([i/N,ln[i]]);MT.push([1,ln[N]]);const x=dataDe(ds[0]);for(let y=x.getFullYear()+1;y<=planoAno();y++){const q=Math.round((new Date(y,0,1,12)-x)/864e5)/N;if(q>.04&&q<.97)X.push([q,String(y)])}}
 else{const p=Math.max(1,Math.ceil(N/120));for(let i=0;i<N;i+=p)MT.push([i/N,wa[i]]);MT.push([1,m*N]);const e=Math.max(1,Math.ceil(N/6));for(let i=N-1;i>=0;i-=e)X.unshift([(i+1)/N,dataDe(ds[i]).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})])}
 return{P,MT,X,fim:pr?ln[N]:m*N}}
const textoAcum=p=>{const d=p[1]-p[3];return`${p[2]}: ${hz(p[1])}${mOn()?` · meta até aqui ${hz(p[3])} (${p[6]&&p[1]>=p[5]-30&&p[1]<=p[6]+30?'dentro do normal':Math.abs(d)<30?'em dia':hz(Math.abs(d))+(d>0?' à frente':' atrás')})`:''}`};
/* trecho escolhido no acumulado: segurar e arrastar. SELA = {d: dia em que foi feito, i, j: pontos inicial e final} */
let SELA=null,ARA=null;
const textoSelA=()=>{const{P,sem}=GA,{i,j}=SELA,u=j===P.length-1,v=P[j][1]-P[i][1]-(u?sem:0),mt=P[j][3]-P[i][3],n=j-i,q=acP==='hoje'?`${P[i][2]} às ${P[j][2]}`:n===1?P[j][2]:`${P[i+1][2]} a ${P[j][2]} (${n} dias)`;return`${q}: ${v<30?'nada':v<36e5?mi(v):hz(v)}${mOn()?` · meta no trecho ${hz(mt)}`:''}`};
const posSelA=()=>[GA.P[SELA.i][0]*100,100-GA.P[SELA.j][0]*100];
function pintaSelA(el){const b=el.querySelector('.hh-se'),t=el.closest('.hh-g').nextElementSibling;if(!SELA){b.hidden=true;return}const[l,d]=posSelA();b.hidden=false;b.style.left=l+'%';b.style.right=d+'%';el.querySelector('.hh-cu').hidden=el.querySelector('.hh-pt').hidden=true;GA.i=-1;if(t)t.textContent=textoSelA()}
/* cor e opacidade de cada linha: tocar na linha abre; vai junto com o progresso */
const LN=[['li','Seu estudo','--acc',100],['mt','Meta','--ink',60],['fx','Faixa','--ink',9],['gl','Grade','--line',100]];let CORs=null;
const corDe=k=>{const c=H()._cor||{};return c[k]||null},corV=v=>{const c=getComputedStyle(document.documentElement).getPropertyValue(v).trim(),x=document.createElement('canvas').getContext('2d');x.fillStyle=c;return x.fillStyle};
const corEst=()=>LN.map(([k])=>{const c=corDe(k);return c?`--k-${k}:${c.c};--o-${k}:${c.o/100}`:''}).filter(Boolean).join(';');
window.__hrCor=k=>{CORs=k&&!CORs?k:null;acPinta()};
window.__hrCorS=k=>{CORs=k;acPinta()};
window.__hrCorV=(q,v,fim)=>{const l=LN.find(x=>x[0]===CORs);if(!l)return;const T=H()._cor=H()._cor||{},a=T[CORs]||{c:corV(l[2]),o:l[3]};a[q]=q==='o'?+v:v;T[CORs]=a;const e=document.getElementById('hrAcum');e.style.setProperty('--k-'+CORs,a.c);e.style.setProperty('--o-'+CORs,a.o/100);const n=e.querySelector('.ha-co output');if(n)n.textContent=a.o+'%';if(fim){save();if(q==='c')acPinta()}};
window.__hrCor0=()=>{if(H()._cor){delete H()._cor[CORs];save()}acPinta()};
function cartaoCor(){const l=LN.find(x=>x[0]===CORs);if(!l)return'';const a=corDe(CORs)||{c:corV(l[2]),o:l[3]};
 return`<div class="ha-co"><div class="chips" role="group" aria-label="Linha">${LN.map(([k,t])=>`<button type="button" class="chip${k===CORs?' on':''}" aria-pressed="${k===CORs}" onclick="__hrCorS('${k}')">${t}</button>`).join('')}</div>
 <div class="ha-sw">${['#0e6070','#2563eb','#7c3aed','#db2777','#dc2626','#ea8a00','#16a34a','#64748b'].map(c=>`<button type="button" style="background:${c}" aria-label="Cor ${c}" aria-pressed="${a.c===c}" onclick="__hrCorV('c','${c}',1)"></button>`).join('')}<label><input type="color" value="${a.c}" aria-label="Outra cor" oninput="__hrCorV('c',this.value)" onchange="__hrCorV('c',this.value,1)"></label></div>
 <label class="ha-op">Opacidade<input type="range" min="5" max="100" step="5" value="${a.o}" oninput="__hrCorV('o',this.value)" onchange="__hrCorV('o',this.value,1)"><output>${a.o}%</output></label>
 <div class="ha-cb"><button type="button" class="b" onclick="__hrCor0()">Voltar ao padrão</button><button type="button" class="b p" onclick="__hrCor(null)">Pronto</button></div></div>`}
/* qual linha está embaixo do dedo: distância até o traço, em pixels. Com o mouse vale também a grade e a faixa */
function linhaEm(e,el){const q=el.getBoundingClientRect(),px=e.clientX-q.left,py=e.clientY-q.top,X=x=>x*q.width,Y=v=>q.height*(1-v/3600/GA.topo),rato=e.pointerType==='mouse';
 const dist=L=>{let m=1e9;for(let i=1;i<L.length;i++){const x1=X(L[i-1][0]),y1=Y(L[i-1][1]),x2=X(L[i][0]),y2=Y(L[i][1]);if(px<Math.min(x1,x2)-20||px>Math.max(x1,x2)+20)continue;const dx=x2-x1,dy=y2-y1,k=Math.max(0,Math.min(1,((px-x1)*dx+(py-y1)*dy)/(dx*dx+dy*dy||1)));m=Math.min(m,Math.hypot(px-x1-k*dx,py-y1-k*dy))}return m};
 const a=dist(GA.P),b=mOn()?dist(GA.MT):1e9;if(Math.min(a,b)<=(rato?7:14))return a<=b?'li':'mt';if(!rato)return null;
 if(GA.LY.some(v=>Math.abs(Y(v)-py)<=3)||GA.GV.some(x=>Math.abs(X(x)-px)<=3))return'gl';
 if(mOn()&&GA.FX){const n=GA.FX.length/2,x=px/q.width,k=L=>{for(let i=1;i<L.length;i++){const A=L[i-1][0]<=L[i][0]?L[i-1]:L[i],B=A===L[i]?L[i-1]:L[i];if(x>=A[0]&&x<=B[0])return Y(A[1]+(B[1]-A[1])*(x-A[0])/(B[0]-A[0]||1))}return null},hi=k(GA.FX.slice(0,n)),lo=k(GA.FX.slice(n));if(hi!==null&&lo!==null&&py>=hi&&py<=lo)return'fx'}
 return null}
function cartaoAcum(I){const D=dadosAcum(I),acL0=acM&&!D.erro,u=D.P[D.P.length-1],mx=Math.max(u[1],acM?D.fim:0,1800,...(D.C||[]).map(c=>c.v[c.v.length-1]))/3600,pss=passosL(mx),pq=acL[acP]||0,ps=pss.includes(pq)?pq:pq?Math.max(pq,Math.ceil(mx/48*60)/60):0,pers=acPers||ps>0&&!pss.includes(pq),topo=ps?Math.ceil(mx/ps-1e-6)*ps:[.5,1,2,3,4,6,8,10,12,16,20,24,30,40,50,60,80,100,120,160,200,240,300,400,500,600,800,1000,1200,1600,2000,3000,4000,5000,6000,8000,10000].find(v=>v>=mx)||Math.ceil(mx),yh=v=>100-v/3600/topo*100,XY=L=>L.map(([x,v])=>[x*1000,yh(v)]);
 const LY=ps?Array.from({length:Math.round(topo/ps)},(_,i)=>(i+1)*ps):[topo/2,topo],dh=D.h0!=null&&ps&&ps<=3?ps:0,GV=[],pulo=Math.ceil(LY.length/26);if(dh){const nv=D.h1-D.h0,e=Number.isInteger(dh)?dh:1;D.X=[];for(let h=Math.ceil(D.h0/e)*e;h<=D.h1;h+=e)D.X.push([(h-D.h0)/nv,h+'h']);if(nv/dh<=(innerWidth<700?30:60))for(let i=Math.ceil(D.h0/dh-1e-6);i*dh<=D.h1+1e-6;i++)GV.push((i*dh-D.h0)/nv);else for(const q of D.X)GV.push(q[0])}
 const hr=horario(),opH=(a,b,v)=>{let t='';for(let h=a;h<=b;h+=.5)t+=`<option value="${h}"${h===v?' selected':''}>${hx(h*60)==='0h'&&h?'24h':hx(h*60)}</option>`;return t};
 GA={C:D.C||[],erro:D.erro||'',P:D.P,MT:D.MT,FX:D.FX||null,LY,GV,topo,i:-1,sem:D.sem||0};if(SELA&&(SELA.d!==hoje()||SELA.j>=D.P.length))SELA=null;const cv=D.P.length>1?curva(XY(D.P)):'',rt=v=>{const q=Math.round(v*60);return q<60?q+' min':q%60?Math.floor(q/60)+'h'+String(q%60).padStart(2,'0'):n0(q/60)+' h'};
 return`<div class="card hh" id="hrAcum" style="${corEst()}"><div class="hr-topo"><b>Horas acumuladas</b><button type="button" class="chip ha-bt${acM?' on':''}" aria-pressed="${acM}" onclick="__hrAcM()"><i></i>Linha da meta</button></div>
  <div class="chips hr-per ha-per" role="group" aria-label="Período">${[['hoje','Hoje'],['7','7 dias'],['30','30 dias'],['tudo','Tudo'],['prova','Prova']].map(([v,t])=>`<button type="button" class="chip${acP===v?' on':''}" aria-pressed="${acP===v}" onclick="__hrAcP('${v}')">${t}</button>`).join('')}<span class="ha-cfg">${pss.length?`<label class="ha-ln">Linhas<select onchange="__hrAcL(this.value)"><option value="0">Automático</option>${pss.map(v=>`<option value="${v}"${!pers&&v===ps?' selected':''}>a cada ${rt(v)}</option>`).join('')}<option value="p"${pers?' selected':''}>Personalizado</option></select></label>${pers?`<label class="ha-pn">a cada<input type="number" inputmode="numeric" min="1" step="1" value="${Math.round((ps||.25)*60)}" onchange="__hrAcN(this.value)" onkeydown="if(event.key==='Enter')this.blur()">min</label>`:''}`:''}<button type="button" class="ha-cr" aria-expanded="${!!CORs}" aria-label="Cores das linhas" title="Cores das linhas" onclick="__hrCor('li')"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s6.5 6.6 6.5 11.2A6.5 6.5 0 0 1 5.5 14.2C5.5 9.6 12 3 12 3z"/><path d="M9 14.5a3 3 0 0 0 3 3" stroke-linecap="round"/></svg></button></span></div>
  ${acP==='hoje'&&acM?`<div class="ha-hr"><label>Começo<select onchange="__hrHor('i',this.value)">${opH(0,23,hr[0])}</select></label><label>Fim<select onchange="__hrHor('f',this.value)">${opH(1,24,hr[1])}</select></label></div>${D.erro||D.aviso?`<p class="ha-er" role="alert"><b>${D.erro?'Erro na meta':'Não dá mais tempo'}</b> ${D.erro||D.aviso}${D.erro?` <button type="button" class="b" onclick="__hrHor('f',${Math.min(24,Math.ceil((hr[0]+meta()*1.15)*2)/2)})">Arrumar o horário</button>`:''}</p>`:''}`:''}
  <div class="hh-g"${LY.length>5?` style="grid-template-rows:${Math.max(130,Math.min(520,LY.length*22))}px auto"`:''}><div class="hh-y" aria-hidden="true">${LY.filter((v,i)=>(i+1)%pulo===0).map(v=>`<span style="bottom:${v/topo*100}%">${rt(v)}</span>`).join('')}</div>
  <div class="hh-p" tabindex="0" role="img" aria-label="${E(textoAcum(u))}" onpointermove="__hrAc(event,this)" onpointerdown="__hrAc0(event,this)" onpointerup="__hrAcS(event,this)" onpointercancel="__hrAcS(event,this)" oncontextmenu="event.preventDefault()" onkeydown="__hrAcK(event,this)">${LY.map(v=>`<i class="hr-gl" style="bottom:${v/topo*100}%"></i>`).join('')}${dh?GV.map(x=>`<i class="ha-gv" style="left:${(x*100).toFixed(2)}%"></i>`).join(''):''}<svg class="hh-s" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">${acL0?`${D.FX?`<path class="ha-fx" d="M${XY(D.FX).map(q=>q[0].toFixed(1)+' '+q[1].toFixed(2)).join('L')}Z"/>`:''}<path class="ha-mt" d="${curva(XY(D.MT))}"/>`:''}<path class="hh-ar" d="${cv}L${u[0]*1000} 100L0 100Z"/>${(D.C||[]).slice().sort((a,b)=>(b.fino?1:0)-(a.fino?1:0)).map(c=>`<path class="ha-cx${c.fino?' f':''}" style="--c:${c.c}" d="M${XY(c.P).map(q=>q[0].toFixed(1)+' '+q[1].toFixed(2)).join('L')}"/>`).join('')}<path class="hh-li" d="${cv}"/></svg><div class="hh-se"${SELA?` style="left:${posSelA()[0]}%;right:${posSelA()[1]}%"`:' hidden'}></div><u class="hh-cu" hidden></u><b class="hh-pt"${SELA?' hidden':''} style="left:${u[0]*100}%;bottom:${u[1]/3600/topo*100}%"></b></div>
  <div class="hh-x${D.X.length>9?' muito':''}" aria-hidden="true">${D.X.map(([x,t])=>`<span style="left:${(x*100).toFixed(2)}%">${t}</span>`).join('')}</div></div>
  <p class="hh-d" aria-live="polite">${SELA?textoSelA():textoAcum(u)}</p>${cartaoCmp()}${cartaoCor()}${acP==='hoje'&&acM?cartaoPrev(I):''}</div>`}
function marcaA(el,i){if(!GA)return;i=Math.max(0,Math.min(GA.P.length-1,i));if(GA.i===i)return;GA.i=i;const q=GA.P[i],c=el.querySelector('.hh-cu'),p=el.querySelector('.hh-pt');c.hidden=p.hidden=false;c.style.left=p.style.left=q[0]*100+'%';p.style.bottom=q[1]/3600/GA.topo*100+'%';const t=el.closest('.hh-g').nextElementSibling;if(t)t.textContent=textoAcum(q);const cl=document.querySelector('#hrAcum .ha-cl');if(cl)cl.innerHTML=legCmp(i)}
const pertoA=(e,el)=>{const q=el.getBoundingClientRect(),x=(e.clientX-q.left)/(q.width||1);let b=0;GA.P.forEach((p,i)=>{if(Math.abs(p[0]-x)<Math.abs(GA.P[b][0]-x))b=i});return b};
/* no dia de hoje, perto de uma meia hora redonda o trecho gruda nela */
const grudaA=(b,el)=>{if(acP!=='hoje')return b;const px=GA.P.length>1?(GA.P[1][0]-GA.P[0][0])*el.getBoundingClientRect().width:9,r=Math.min(GA.P.length-1,Math.round(b/6)*6);return r%6===0&&Math.abs(r-b)*px<=5?r:b};
window.__hrAc0=(e,el)=>{if(!GA||(e.pointerType==='mouse'&&e.button))return;const w=el.getBoundingClientRect().width,b=pertoA(e,el);let fixo=b;if(SELA){const x=e.clientX-el.getBoundingClientRect().left,d0=Math.abs(GA.P[SELA.i][0]*w-x),d1=Math.abs(GA.P[SELA.j][0]*w-x);if(Math.min(d0,d1)<=(e.pointerType==='mouse'?8:20))fixo=d0<d1?SELA.j:SELA.i}
 ARA={x:e.clientX,fixo,andou:false,p:e.pointerId};try{el.setPointerCapture(e.pointerId)}catch(x){}};
window.__hrAc=(e,el)=>{if(!GA)return;if(ARA&&ARA.p===e.pointerId){if(!ARA.andou&&Math.abs(e.clientX-ARA.x)<6)return;ARA.andou=true;const n=GA.P.length-1;if(n<1)return;const f=grudaA(ARA.fixo,el),b=grudaA(pertoA(e,el),el);let i=Math.min(f,b),j=Math.max(f,b);if(i===j){if(j<n)j++;else i--}SELA={d:hoje(),i,j};pintaSelA(el);return}
 if(e.pointerType==='mouse'&&!SELA)marcaA(el,pertoA(e,el))};
window.__hrAcS=(e,el)=>{const A=ARA;ARA=null;if(!A||!GA||A.andou||e.type==='pointercancel')return;const tinha=SELA;SELA=null;pintaSelA(el);GA.i=-1;marcaA(el,pertoA(e,el));const k=tinha?null:linhaEm(e,el);if(k){if(k!==CORs)__hrCorS(k)}else if(CORs&&!tinha&&e.pointerType==='mouse')__hrCor(null)};
window.__hrAcK=(e,el)=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||!GA)return;e.preventDefault();const n=GA.P.length-1;
 if(e.shiftKey&&n>0){const q=SELA||{i:Math.min(n-1,GA.i<0?0:GA.i),j:Math.min(n-1,GA.i<0?0:GA.i)};SELA={d:hoje(),i:q.i,j:Math.max(q.i+1,Math.min(n,q.j+d))};pintaSelA(el);return}
 SELA=null;pintaSelA(el);marcaA(el,(GA.i<0?n:GA.i)+d)};

function pagina(){grava();const I=indice(),dias=ultDias(30),T={};for(const d of dias)T[d]=dia(d,I);
 const hj=hoje(),o=T[hj],m=meta()*3600,c=crono();
 const d7=dias.slice(-7),a7=dias.slice(-14,-7),soma=(L,f)=>L.reduce((s,d)=>s+T[d][f],0),s7=soma(d7,'tot'),sA=soma(a7,'tot'),dif=s7-sA,at7=soma(d7,'at');
 const naMeta=d7.filter(d=>T[d].tot>=m).length,melhor=dias.reduce((b,d)=>T[d].tot>T[b].tot?d:b,dias[dias.length-1]);
 const d14=dias.slice(-14),t14={};for(const k of CAT)t14[k.k]=d14.reduce((s,d)=>s+T[d].L[k.k],0);
 const regs=Object.entries(H()).filter(([k,r])=>k[0]!=='_'&&r&&typeof r==='object'&&!r.x&&r.o!=='tela'&&CK[r.c]&&r.d>=dias[16]&&(+r.s>=30||+r.b>=30)).sort((a,b)=>((b[1].i||b[1].t||0)-(a[1].i||a[1].t||0)));
 const orig=r=>r.o==='auto'?(r.n?E(r.n):'vídeo no site'):r.o==='crono'?`${r.l?E(r.n):'cronômetro'}, ${hora(r.i)}–${hora(r.f)}`:'lançado à mão';
 const tdias=(I.ini?diasDesde(I.ini):[hj]).reverse(),vis=tdias.slice(0,nDiario);
 const av=aviso;aviso='';const T0=c?tempos(c):null;
 app.innerHTML=`<h1>Horas de estudo</h1>
 ${cartaoDuv()}<div class="card hr-hoje"><div class="hr-topo"><span class="hr-lab">Hoje</span>${window.__abreTela&&innerWidth>820?'<button type="button" class="b" style="margin-right:auto" onclick="__abreTela()">Tela para o outro monitor</button>':''}
   <span class="hr-meta">Meta por dia <button type="button" class="b hr-mm" onclick="__hrMeta(-.5)" aria-label="Diminuir a meta">−</button><b>${fh(meta())}</b><button type="button" class="b hr-mm" onclick="__hrMeta(.5)" aria-label="Aumentar a meta">+</button></span></div>
  <div class="hr-big">${hm(o.tot)} <span>líquidas</span></div>${barraMeta(o,m)}
  <p class="sub hr-falta">${o.tot>=m?__ico('certo')+' Meta de hoje batida.':`Faltam ${hm(m-o.tot)}`}</p>${mini(o)}${legenda(o,(I.hist[hj]||[]).length+Object.values(S.er||{}).filter(r=>r&&r.t&&dstr(r.t)===hj).length)}</div>
 <div class="card hr-crono${c?' on':''}" id="hrCrono">${c?`<span class="hr-lab">${__ico('relogio')} Cronômetro ${c.pz?'pausado':'ligado'} · ${E(CR[c.c].n)}${c.m&&MN[c.m]?' · '+E(MN[c.m]):''}</span>
   <div class="hr-big hr-crono-t">${rel(T0.liq)}</div><p class="sub hr-crono-s">Começou às ${hora(c.i)}${dstr(c.i)!==hj?' de '+rotDia(dstr(c.i)).toLowerCase():''}</p>
   <div class="bar" style="margin:0"><button type="button" class="b" onclick="__hrPausa()">${c.pz?__ico('tocar')+' Continuar':__ico('pausa')+' Pausar'}</button><button type="button" class="b p" onclick="__hrPara()">■ Parar e lançar</button><button type="button" class="b" onclick="if(confirm('Descartar o tempo deste cronômetro?'))__hrPara(1)">Descartar</button></div>`
  :`<span class="hr-lab">${__ico('relogio')} Cronômetro</span>
   <div class="chips hr-cats">${CATR.map(k=>`<button type="button" class="chip${k.k===catSel?' on':''}" data-k="${k.k}" aria-pressed="${k.k===catSel}" onclick="__hrSel('${k.k}')">${k.ic} ${k.n}</button>`).join('')}</div>
   <label class="hr-cr-m">Matéria<select onchange="__hrMatSel(this.value)">${optMat(matSel)}</select></label>
   <button type="button" class="b p hr-go" onclick="__hrCrono()">${__ico('tocar')} Começar</button>`}
  ${av?`<p class="hr-aviso" role="status">${E(av)}</p>`:''}</div>
 <div class="grid hr-kpis">
  <div class="card kpi"><small>Últimos 7 dias</small><b>${hk(s7)}</b><small>${sA>=60?`${dif>=0?'↑':'↓'} ${hk(Math.abs(dif))} ${dif>=0?'a mais':'a menos'} que na semana antes`:''}</small></div>
  <div class="card kpi"><small>Média por dia</small><b>${hk(s7/7)}</b><small></small></div>
  <div class="card kpi"><small>Dias na meta</small><b>${naMeta} de 7</b><small>meta ${fh(meta())}</small></div>
  <div class="card kpi"><small>Estudo ativo</small><b>${pc(at7,s7)}</b><small>do líquido</small></div></div>
 <div class="card hr-gcard"><div class="hr-topo"><b>Últimos 14 dias</b><div class="chips hr-per" role="group" aria-label="Separar por">${[['tipo','Por tipo'],['mat','Por matéria']].map(([v,t])=>`<button type="button" class="chip${vis14===v?' on':''}" aria-pressed="${vis14===v}" onclick="__hrVis('${v}')">${t}</button>`).join('')}</div></div><div style="height:10px"></div>
  ${grafico(d14,T)}<div class="hr-det" id="hrDet" aria-live="polite"></div>
  ${vis14==='mat'?leg14M(d14,T):''}${vis14!=='mat'&&CAT.some(k=>t14[k.k]>=30)?`<ul class="hr-leg hr-leg14">${CAT.filter(k=>t14[k.k]>=30).map(k=>`<li><i style="background:${cor(k.k)}"></i><span>${k.n}</span><b>${hm(t14[k.k])}</b><em>${k.at?'ativa':'passiva'}</em></li>`).join('')}</ul>`:''}
  ${T[melhor].tot>=30?`<p class="sub" style="margin:6px 0 0;font-size:13px">Melhor dia em 30 dias: ${hm(T[melhor].tot)} (${rotDia(melhor).toLowerCase()})</p>`:''}</div>
 ${cartaoHora(I)}
 ${cartaoAcum(I)}
 ${porMateria(I)}
 ${cartaoRep()}
 <details class="card hr-lanca" id="hrLanca"${lancaAb()?' open':''} ontoggle="__hrLancaAb(this.open)"><summary><b>Lançar tempo à mão</b></summary><div style="height:10px"></div>
  <div class="hr-form">
   <label>O que<select id="hrC">${CATR.map(k=>`<option value="${k.k}"${k.k===catSel?' selected':''}>${k.n}</option>`).join('')}</select></label>
   <label>Matéria<select id="hrMt">${optMat(matSel)}</select></label>
   <label>Dia<input type="date" id="hrD" value="${hj}" max="${hj}"></label>
   <span class="hr-f-t"><label>Horas<input type="number" id="hrH" min="0" max="16" step="1" inputmode="numeric" value="0"></label><label>Minutos<input type="number" id="hrM" min="0" max="59" step="5" inputmode="numeric" value="30"></label></span>
   <label class="hr-f-n">Anotação (opcional)<input id="hrN" maxlength="120" placeholder="Ex.: simulado no site do Instituto"></label></div>
  <div class="chips hr-rap" aria-label="Tempos prontos">${[[0,15],[0,30],[1,0],[2,0],[4,0]].map(([h,mm])=>`<button type="button" class="chip" onclick="__hrRap(${h},${mm})">${h?h+'h':''}${mm?mm+'min':''}</button>`).join('')}</div>
  <button type="button" class="b p" onclick="__hrLanca()">Lançar</button></details>
 <h2>Registros</h2><div class="card hr-regs">${regs.length?(todosRegs?regs:regs.slice(0,8)).map(([k,r])=>{const b=r.rf!=null?+r.rf:+r.s;
   return`<div class="hr-r"><i class="hr-sw" style="background:${cor(r.c)}"></i><div class="hr-r-t"><b>${E(CK[r.c].n)} · ${hm(r.s)}${b-(+r.s||0)>=60?` <em>(bruto ${hm(b)})</em>`:''}</b><small>${rotDia(r.d)} · ${orig(r)}${r.m&&MN[r.m]&&!(r.o==='auto'&&r.n&&r.n.includes(MN[r.m]))?' · '+E(MN[r.m]):''}${r.n&&r.o!=='auto'?' · '+E(r.n):''}</small></div><button type="button" class="b hr-del" aria-label="Apagar este registro" onclick="__hrDel('${E(k)}')">${__ico('lixo')}</button></div>`}).join('')
   +(!todosRegs&&regs.length>8?`<button type="button" class="b hr-mais" onclick="__hrTodos()">Mostrar todos os ${regs.length} registros</button>`:'')
   :'<p class="sub" style="margin:0">Nenhum registro nos últimos 14 dias.</p>'}</div>
 <details class="mais hr-dia"${diaAb()?' open':''} ontoggle="__hrDiaAb(this.open)"><summary>${__ico('agenda')} Diário</summary><div class="card hr-tab">
  <div class="sem-cartao"><table><tr><th>Dia</th><th>Líquido</th><th>Bruto</th><th>Ativas</th><th>Passivas</th></tr>${vis.map(d=>{const x=T[d]||dia(d,I);
   return`<tr class="${x.tot>=60?'':'hr-dz'}"><td>${rotDiaAno(d)}</td><td><b>${hk(x.tot)}</b></td><td>${x.totR!=null?hk(x.totR):'–'}</td><td>${hk(x.at)}</td><td>${hk(x.pa)}</td></tr>`}).join('')}</table></div>
  ${tdias.length>vis.length?`<button type="button" class="b hr-mais" onclick="__hrMais()">Mostrar mais dias (${tdias.length-vis.length} antes)</button>`:''}</div></details>
 ${cartaoPlano(I)}`}
/* Diário recolhido: só o título, até ele abrir (fica guardado neste aparelho) */
const diaAb=()=>ls.get('hr_diario')==='1';window.__hrDiaAb=v=>ls.set('hr_diario',v?'1':'0');
window.__hrRap=(h,m)=>{const a=document.getElementById('hrH'),b=document.getElementById('hrM');if(a)a.value=h;if(b)b.value=m};
const lancaAb=()=>{try{return localStorage.getItem('hr_lanca_aberto')==='1'}catch(e){return false}};
window.__hrLancaAb=v=>{try{localStorage.setItem('hr_lanca_aberto',v?'1':'0')}catch(e){}};
window.__hrLanca=()=>{const v=id=>(document.getElementById(id)||{}).value||'';const c=v('hrC'),mt=v('hrMt'),d=v('hrD')||hoje(),s=Math.round(((+v('hrH')||0)*60+(+v('hrM')||0))*60),n=v('hrN').trim();
 if(!CR[c])return;if(s<60){alert('Coloque quanto tempo você estudou.');return}if(s>16*3600){alert('No máximo 16 horas por lançamento.');return}
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||d>hoje()){alert('Escolha um dia até hoje.');return}
 const k='m_'+Date.now()+'_'+DEV,r={d,c,s,b:s,rf:s,o:'man',t:Date.now()};if(MN[mt])r.m=mt;if(n)r.n=n.slice(0,120);H()[k]=r;
 aviso='';save();render();const el=document.getElementById('hrLanca');if(el){el.open=true;(el.querySelector('summary')||el).insertAdjacentHTML('afterend',`<p class="hr-aviso" role="status">✓ Lançado: ${E(CR[c].n)}${MN[mt]?' de '+E(MN[mt]):''}, ${hm(s)} (${rotDia(d).toLowerCase()}).</p>`);el.scrollIntoView({block:'nearest'})}};
window.__hrDel=k=>{const r=H()[k];if(!r)return;if(!confirm(`Apagar ${CR[r.c]?CR[r.c].n:'registro'}, ${hm(r.s)} (${rotDia(r.d).toLowerCase()})? Ele deixa de contar, mas fica guardado.`))return;if(r.o==='rep'&&r.k&&window.__rxRep){window.__rxRep(r.k,0);render();return}H()[k]=Object.assign({},r,{x:1,t:Date.now()});save();render()};

/* horas líquidas de vários dias, para o Painel */
window.__hrDias=ds=>{const I=indice();return{meta:meta()*3600,tot:ds.map(d=>dia(d,I).tot)}};
/* ---------- painel: horas de hoje, com o cronômetro ---------- */
function painelHoras(){if(document.getElementById('painelHoras'))return;const hero=document.querySelector('#app > .hero')||document.getElementById('hmHoras');if(!hero)return;
 grava();const I=indice(),hj=hoje(),o=dia(hj,I),m=meta()*3600,c=crono();
 const ap=document.getElementById('painelAula')||hero;
 ap.insertAdjacentHTML('afterend',`<div class="card hr-painel" id="painelHoras">
  <div class="hr-topo"><span class="hr-lab">${__ico('horas')} Horas de estudo hoje</span><span class="hr-p-bt">${window.__abreTela&&innerWidth>820?'<button type="button" class="b" onclick="__abreTela()">Outro monitor</button>':''}<button type="button" class="b" onclick="go('analise')">Análise</button><button type="button" class="b" onclick="go('horas')">Ver tudo</button></span></div>
  <div class="hr-p-n"><b>${hm(o.tot)}</b><span class="sub">líquidas de ${fh(meta())}</span></div>${barraMeta(o,m)}
  ${o.totR>=60?`<p class="sub hr-p-it">Bruto ${hk(o.totR)} · ativas ${hk(o.at)} · passivas ${hk(o.pa)}</p>`:''}
  ${(()=>{const p=contaPlano(I);return`<p class="sub hr-p-it">${__ico('alvo')} CACD: faltam <b>${n0(p.falta)} h</b> de ${n0(PL.tot)} · ${hk(p.pd*3600)} por dia até jul/${p.ano}</p>`})()}
  ${repDe([hj])>=60?`<p class="sub hr-p-it">${__ico('mundo')} Repertório ${hk(repDe([hj]))}</p>`:''}
  ${c?`<div class="hr-p-cr"><span>${__ico('relogio')} ${E(CR[c.c].n)} · <b class="hr-crono-t">${rel(tempos(c).liq)}</b>${c.pz?' (pausado)':''}</span><span class="hr-p-bt"><button type="button" class="b" onclick="__hrPausa()" aria-label="${c.pz?'Continuar':'Pausar'}">${c.pz?__ico('tocar'):__ico('pausa')}</button><button type="button" class="b p" onclick="__hrPara()">■ Parar</button></span></div>`
   :`<button type="button" class="b hr-p-go" onclick="go('horas');setTimeout(()=>{const e=document.getElementById('hrCrono');e&&e.scrollIntoView({block:'center'})},60)">${__ico('tocar')} Cronômetro</button>`}</div>`)}
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);try{if(page==='inicio')painelHoras()}catch(e){console.error(e)}return o};
/* o relógio do cronômetro anda sozinho na tela */
setInterval(()=>{const c=crono();if(!c)return;const a=rel(tempos(c).liq);
 document.querySelectorAll('.hr-crono-t').forEach(e=>{if(e.textContent!==a)e.textContent=a})},1000);

/* ---------- visual ---------- */
const st=document.createElement('style');st.textContent=`
:root{--h-aula:#257de0;--h-leit:#f47230;--h-quest:#00b894;--h-sim:#f2a600;--h-red:#ee7fac;--h-rev:#008a17;--h-note:#8a5cf0}
:root[data-tema=escuro]{--h-aula:#338ced;--h-leit:#e76624;--h-quest:#00a888;--h-sim:#d28e05;--h-red:#e24d8b;--h-rev:#0aac23;--h-note:#9a72f5}
@media (prefers-color-scheme:dark){:root:not([data-tema=claro]){--h-aula:#338ced;--h-leit:#e76624;--h-quest:#00a888;--h-sim:#d28e05;--h-red:#e24d8b;--h-rev:#0aac23;--h-note:#9a72f5}}
.hr-topo{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.hr-lab{font-weight:650;font-size:14.5px;color:var(--mut)}
.hr-meta{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;color:var(--mut)}.hr-meta b{color:var(--ink);font-size:15px;min-width:38px;text-align:center}
:root .hr-meta .hr-mm{min-height:34px;min-width:34px;padding:0;border-radius:50%;font-size:18px;line-height:1}
.hr-big{font-weight:700;font-size:50px;line-height:1.05;letter-spacing:-.02em;margin:8px 0 12px}
.hr-big span{font-size:16px;font-weight:600;letter-spacing:0;color:var(--mut)}
.hr-meta-bar{display:flex;gap:2px;height:10px;border-radius:999px;overflow:hidden;background:var(--card)}
.hr-meta-bar i{display:block;flex-basis:0;min-width:3px}.hr-meta-bar i.falta{background:var(--line);min-width:0}
.hr-falta{margin:8px 0 12px}
.hr-mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 14px;padding:12px;border-radius:12px;background:var(--hov)}
.hr-mini>div{display:flex;flex-direction:column;gap:1px;min-width:0}.hr-mini small{font-size:12.5px;color:var(--mut);line-height:1.3}.hr-mini small:first-child{font-weight:650}
.hr-mini b{font-size:22px;line-height:1.15}
.hr-leg{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px 18px}
.hr-leg li{display:grid;grid-template-columns:10px minmax(0,1fr) 5.2em 12.5em;align-items:center;column-gap:8px;font-size:14px;min-width:0}
.hr-leg.hr-leg14m li{grid-template-columns:10px minmax(0,1fr) auto}.hr-leg li b{text-align:right}.hr-leg li em{text-align:right}
.hr-leg li span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hr-leg li i,.hr-det-l i{flex:none;width:10px;height:10px;border-radius:3px;display:inline-block}
.hr-leg li b{font-weight:650;white-space:nowrap}.hr-leg li em{font-style:normal;font-size:12.5px;color:var(--mut);min-width:0;overflow-wrap:anywhere}
@media(max-width:460px){.hr-leg li{grid-template-columns:10px minmax(0,1fr) auto}.hr-leg li em{grid-column:2/-1}.hr-leg li em:empty{display:none}}
.hr-leg li.zero{color:var(--mut)}.hr-leg li.zero b{font-weight:500}
.hr-leg .hr-lg-h{display:block;grid-column:1/-1;font-size:12.5px;font-weight:700;color:var(--mut);margin-top:4px}
.hr-hoje .hr-leg{grid-template-columns:1fr}
.hh{margin-bottom:14px}.hh-nav{display:flex;align-items:center;gap:6px}.hh-nav span{min-width:7.2em;text-align:center;font-weight:650;font-size:14px}:root .hh-nav .b{min-width:40px;min-height:40px;padding:0;font-size:20px;line-height:1}.hh-nav .b:disabled{opacity:.35}
.hh-g{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:130px auto;column-gap:8px;margin-top:16px}
.hh-y{position:relative;min-width:36px;white-space:nowrap;font-size:11.5px;color:var(--mut)}.hh-y span{position:absolute;right:0;transform:translateY(50%);line-height:1}
.hh-p{position:relative;border-bottom:1px solid var(--mut);cursor:crosshair;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.hh-se{position:absolute;top:0;bottom:0;background:color-mix(in srgb,var(--acc) 20%,transparent);border:solid var(--acc);border-width:0 2px;pointer-events:none}.hh-se[hidden]{display:none}.hh-se::before,.hh-se::after{content:'';position:absolute;top:50%;width:8px;height:26px;margin-top:-13px;border-radius:5px;background:var(--acc)}.hh-se::before{left:-5px}.hh-se::after{right:-5px}.hh-p:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.hh-cu{position:absolute;top:0;bottom:0;width:1px;background:var(--mut);pointer-events:none}.hh-pt{position:absolute;width:12px;height:12px;margin:0 0 -6px -6px;box-sizing:border-box;border-radius:50%;background:var(--acc);border:2px solid var(--card);pointer-events:none}.hh-cu[hidden],.hh-pt[hidden]{display:none}
.hh-gap{display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap}.hh-gap>span{font-size:13.5px;font-weight:600;color:var(--mut)}.hh-gap .chip{padding-left:11px;padding-right:11px}
.hh-s{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.hh-li{fill:none;stroke:var(--acc);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}.hh-ar{fill:var(--acc);opacity:.12}
.hh-x{grid-column:2;position:relative;height:16px;margin-top:5px;font-size:12px;color:var(--mut)}.hh-x span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.hh-d{margin:10px 0 0;font-size:14.5px;font-weight:600}.hh-o{margin:2px 0 0;font-size:13px}.hh-t{display:flex;margin-top:22px}
.hr-duv{margin-bottom:14px}#hrDuv{position:fixed;z-index:210;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 96px);margin:0 auto;max-width:380px;padding:16px;border-radius:18px;border:1px solid var(--line);background:var(--card);color:var(--ink);box-shadow:0 14px 40px rgba(0,0,0,.28);display:flex;flex-direction:column;gap:4px}#hrDuv span{color:var(--mut);font-size:14px}#hrDuv div{display:flex;gap:8px;margin-top:10px}#hrDuv .b{flex:1;min-height:46px}
.ha-er{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:12px 0 0;padding:11px 14px;border-radius:12px;background:var(--badb);color:var(--bad);font-size:14.5px;line-height:1.4}.ha-er::before{content:"!";flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--bad);color:var(--card);font-weight:800;font-size:14px}.ha-er .b{margin-left:auto}.ha-cx{fill:none;stroke:var(--c);stroke-width:2.2;vector-effect:non-scaling-stroke;stroke-linejoin:round}.ha-cx.f{stroke:var(--mut);stroke-width:1.2;opacity:.38}.ha-cp{margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}.ha-cp .chips{align-items:center}.ha-cp .chips>b{font-size:14px;margin-right:4px}.ha-cp select{min-height:38px;width:auto}.ha-cp .ha-pn input{width:4.6em}.ha-dt{position:relative;overflow:hidden}.ha-dt input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;min-height:0}.ha-dt:focus-within{outline:2px solid var(--acc)}.ha-cl{display:grid;gap:8px}.ha-cl:not(:empty){margin-top:12px}.ha-cl div{display:grid;grid-template-columns:auto minmax(6em,auto) auto auto 1fr;gap:4px 12px;align-items:baseline;font-size:14.5px}.ha-cl i{width:18px;height:4px;border-radius:2px;background:var(--c);align-self:center}.ha-cl em{font-style:normal;font-weight:700}.ha-cl em.mais{color:var(--ok)}.ha-cl em.menos{color:var(--bad)}.ha-cl small{color:var(--mut);font-size:13.5px}@media(max-width:640px){.ha-cl div{grid-template-columns:auto 1fr auto;gap:2px 10px}.ha-cl em{grid-area:1/3;text-align:right}.ha-cl span{grid-area:2/2}.ha-cl small{grid-area:2/3;text-align:right}}.ha-hr{display:flex;gap:16px;margin-top:10px}.ha-hr label{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;color:var(--mut);min-width:0}.ha-hr select{color:var(--ink);font-weight:500;min-height:38px;width:auto}@media(max-width:560px){.ha-hr{gap:10px}.ha-hr label{flex:1}.ha-hr select{flex:1;min-width:0}}
.ha-pn{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;color:var(--mut)}.ha-pn input{width:5.2em;min-height:38px;color:var(--ink);font-weight:600}
#hrAcum .hh-li{stroke:var(--k-li,var(--acc));opacity:var(--o-li,1)}#hrAcum .hh-ar{fill:var(--k-li,var(--acc))}#hrAcum .hh-pt{background:var(--k-li,var(--acc))}#hrAcum .ha-mt{stroke:var(--k-mt,var(--ink));opacity:var(--o-mt,.6)}#hrAcum .ha-fx{fill:var(--k-fx,var(--ink));opacity:var(--o-fx,.09)}#hrAcum .hr-gl,#hrAcum .ha-gv{border-color:var(--k-gl,var(--line));opacity:var(--o-gl,1)}
.ha-pv{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:14px;padding:12px 14px;border-radius:12px;background:var(--hov)}.ha-pv div{display:flex;flex-direction:column;justify-content:space-between;gap:2px;min-width:0}.ha-pv small{font-size:12.5px;color:var(--mut);line-height:1.3}.ha-pv b{font-size:17px;line-height:1.25}@media(max-width:760px){.ha-pv{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ha-co{margin-top:12px;padding:14px;border:1px solid var(--line);border-radius:14px;display:grid;gap:12px}.ha-co .chips{gap:6px}.ha-sw{display:flex;flex-wrap:wrap;gap:8px}:root .ha-sw button{width:36px;height:36px;min-height:0;padding:0;border-radius:50%;border:2px solid var(--card);box-shadow:0 0 0 1px var(--line)}:root .ha-sw button[aria-pressed=true]{box-shadow:0 0 0 2.5px var(--ink)}.ha-sw input{width:44px;height:36px;min-height:0;padding:2px;border-radius:10px;cursor:pointer}.ha-op{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600}.ha-op input{flex:1;min-width:0;padding:0;accent-color:var(--acc)}.ha-op output{min-width:3em;text-align:right;font-variant-numeric:tabular-nums}.ha-cb{display:flex;gap:8px}
.ha-gv{position:absolute;top:0;bottom:0;width:0;border-left:1px solid var(--line);opacity:.7}.ha-cfg{display:flex;align-items:center;gap:10px;margin-left:auto}.ha-ln{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;color:var(--mut)}.ha-ln select{color:var(--ink);font-weight:500;min-height:38px;width:auto}:root .ha-cr{flex:none;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;min-height:0;padding:0;border-radius:11px;border:1px solid var(--line);background:var(--card);color:var(--ink);box-shadow:none}:root .ha-cr[aria-expanded=true]{background:var(--acc);border-color:var(--acc);color:#fff}@media(max-width:760px){.ha-cfg{margin-left:0;width:100%;flex-wrap:wrap}.ha-ln{flex:1 1 200px;min-width:0}.ha-ln select{flex:1;min-width:0}.ha-pn{order:3}.hh-x.muito span:nth-child(even){display:none}}
@media(max-width:380px){.ha-per .chip{padding-left:7px;padding-right:7px;font-size:13px}}.ha-fx{fill:var(--ink);opacity:.09}.chips.ha-per{margin-top:14px}.chips.ha-per{gap:6px}.ha-per .chip{padding-left:9px;padding-right:9px}.ha-bt{display:inline-flex;align-items:center;gap:8px}.ha-bt i{width:18px;border-top:2.5px dashed currentColor}.ha-mt{fill:none;stroke:var(--ink);opacity:.6;stroke-width:2;stroke-dasharray:6 6;vector-effect:non-scaling-stroke}
.hr-plano{margin-top:14px}.hr-pl-m{margin-top:14px}
.hr-pl-f{list-style:none;margin:0 0 16px;padding:0;font-size:14px}.hr-pl-f li{display:flex;justify-content:space-between;gap:10px;padding:7px 10px;border-radius:9px;color:var(--mut)}.hr-pl-f li.on{background:var(--acc2);color:var(--ink)}
.hr-pl-g{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;font-size:14px}.hr-pl-g b{white-space:nowrap}.hr-pl-g small{color:var(--mut);font-size:12.5px}
.hr-pl-b{grid-column:1/-1;height:8px;border-radius:99px;background:var(--line);overflow:hidden}.hr-pl-b i{display:block;height:100%;min-width:2px;background:var(--acc)}
.hr-crono{margin-top:14px}.hr-crono .hr-big{margin:4px 0 2px}.hr-crono.on{border-color:var(--acc);box-shadow:inset 0 0 0 1px var(--acc)}
.hr-crono-s{margin:0 0 12px}.hr-crono-b{font-variant-numeric:tabular-nums}
.hr-cats{margin:4px 0 10px}.hr-go{min-width:140px}
.hr-cr-m{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600;color:var(--mut);max-width:320px;margin:0 0 12px}.hr-cr-m select{color:var(--ink);font-weight:400}
.hr-aviso{margin:10px 0 0;padding:8px 12px;border-radius:10px;background:var(--okb);color:var(--ok);font-weight:600;font-size:14px}
.hr-lanca .hr-aviso{margin:0 0 10px}
.hr-kpis{margin:14px 0}
.hr-gcard{margin-bottom:14px}
.hr-graf{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:190px auto;column-gap:8px}
.hr-y{position:relative;min-width:22px;font-size:11.5px;color:var(--mut);font-variant-numeric:tabular-nums}
.hr-y span{position:absolute;right:0;transform:translateY(50%);line-height:1}
.hr-plot{position:relative;border-bottom:1px solid var(--mut)}
.hr-gl{position:absolute;left:0;right:0;height:0;border-top:1px solid var(--line)}
.hr-cols{position:absolute;inset:0;display:grid;align-items:end}
.hr-col{height:100%;display:flex;align-items:flex-end;justify-content:center;border:0;background:none;padding:0;margin:0;cursor:pointer;min-width:0;border-radius:6px 6px 0 0}
.hr-col:focus-visible{outline:2px solid var(--acc);outline-offset:1px}
.hr-col.hr-on{background:var(--hov)}
.hr-pilha{display:flex;flex-direction:column-reverse;gap:2px;width:min(20px,72%);border-radius:4px 4px 0 0;overflow:hidden}
.hr-pilha i{display:block;flex-basis:0;min-height:2px}
.hr-metal{position:absolute;left:0;right:0;height:0;border-top:1.5px dashed var(--mut);pointer-events:none;z-index:2}
.hr-mlab{position:relative;min-width:34px}.hr-mlab span{position:absolute;left:0;transform:translateY(50%);font-size:12px;font-weight:650;line-height:1.15;color:var(--mut);white-space:nowrap}
.hr-x{grid-column:2;display:grid;margin-top:6px;font-size:12px;color:var(--mut);text-align:center;font-variant-numeric:tabular-nums}
.hr-x span{white-space:nowrap;overflow:visible}.hr-x span.hr-on{color:var(--ink);font-weight:700}
.hr-det:empty{display:none}
.hr-det{margin:12px 0 10px;padding:10px 12px;border-radius:12px;background:var(--hov);font-size:14.5px;line-height:1.5;min-height:46px}
.hr-det em,.hr-r-t em{font-style:normal;color:var(--mut);font-weight:400}
.hr-det-l{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:2px;color:var(--mut);font-size:13.5px}.hr-det-l span{display:inline-flex;align-items:center;gap:6px}
.hr-mat{margin-bottom:14px}.hr-per{margin:0}.hr-mat-s{margin:4px 0 12px;font-size:13.5px}
.hr-tk-ex{display:inline-block;width:2px;height:12px;background:var(--ink);vertical-align:-1px;margin:0 2px}
.hr-mrs{display:flex;flex-direction:column;gap:8px}
.hr-mr{display:grid;grid-template-columns:minmax(0,9.5em) minmax(0,1fr) 3.6em;align-items:center;column-gap:10px;font-size:14px}
.hr-mn{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hr-mb{position:relative;height:14px;border-radius:0 4px 4px 0;background:none}
.hr-mb i{position:absolute;left:0;top:0;bottom:0;background:var(--acc);border-radius:0 4px 4px 0;min-width:0}
.hr-mb u{position:absolute;top:-3px;bottom:-3px;width:2px;margin-left:-1px;background:var(--ink);border-radius:1px}
.hr-mr b{text-align:right;font-weight:650;white-space:nowrap}
.hr-mr.foco .hr-mn{font-weight:700}.hr-mr.foco .hr-mn::before{content:"🎯 "}
.hr-mr.sem{color:var(--mut)}.hr-mr.sem .hr-mb i{background:var(--line)}
.hr-ind{margin:14px 0 0;padding:10px 12px;border-radius:12px;background:var(--acc2);font-size:14px;line-height:1.45}
.hr-rep{margin-bottom:14px}.hr-rep-s{margin:6px 0 12px;font-size:13.5px}.hr-rep .hr-r:last-child{border-bottom:0}
.hr-lanca{margin-top:14px}
.hr-lanca>summary{display:flex;align-items:center;gap:10px;cursor:pointer;list-style:none;min-height:28px}
.hr-lanca>summary::-webkit-details-marker{display:none}
.hr-lanca>summary::after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid var(--mut);border-bottom:2px solid var(--mut);transform:rotate(45deg) translateY(-2px);transition:transform .15s}
.hr-lanca[open]>summary::after{transform:rotate(-135deg) translateY(-2px)}
.hr-form{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:10px}
.hr-form label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600;color:var(--mut);min-width:0}
.hr-form select,.hr-form input{width:100%;min-width:0;color:var(--ink);font-weight:400}
.hr-f-t{display:grid;grid-template-columns:1fr 1fr;gap:10px;min-width:0}
.hr-f-n{grid-column:1/-1}
.hr-rap{margin:0 0 12px}
.hr-regs{padding-top:6px;padding-bottom:10px}
.hr-r{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}
.hr-sw{flex:none;width:10px;height:30px;border-radius:4px}
.hr-r-t{flex:1;min-width:0}.hr-r-t b{display:block;font-size:15px}.hr-r-t small{display:block;color:var(--mut);font-size:13px;line-height:1.35;overflow-wrap:anywhere}
:root .hr-del{flex:none;min-height:38px;min-width:38px;padding:0;border-radius:10px}
.hr-regs-n{margin:10px 0 0;font-size:13px}.hr-mais{margin-top:10px;width:100%}
.hr-tab .sem-cartao{overflow-x:auto;-webkit-overflow-scrolling:touch}.hr-tab table{width:100%}.hr-tab td,.hr-tab th{white-space:nowrap;font-variant-numeric:tabular-nums}.hr-tab tr.hr-dz td{color:var(--mut)}
.hr-painel{margin-top:14px}
.hr-p-n{display:flex;align-items:baseline;gap:8px;margin:6px 0 10px}.hr-p-n b{font-size:34px;line-height:1.05;letter-spacing:-.02em}
.hr-p-it{margin:8px 0 10px;font-size:13.5px}
.hr-p-cr{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px 8px 12px;border-radius:12px;background:var(--acc2);font-size:14.5px}
.hr-p-cr b{font-variant-numeric:tabular-nums}.hr-p-bt{display:flex;gap:6px}
.hr-p-go{width:100%}
@media(max-width:760px){
 .hr-big{font-size:46px}.hr-big span{font-size:15px}
 .hr-graf{grid-template-rows:170px auto}
 .hr-form{grid-template-columns:repeat(2,minmax(0,1fr))}
 .hr-f-t{grid-column:1/-1}
 .hr-leg{grid-template-columns:1fr}
 .hr-leg li{font-size:14px}
 .hr-mini{gap:6px;padding:10px}.hr-mini b{font-size:19px}.hr-mini small{font-size:11.5px}
 .hr-mr{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"n v" "b b";row-gap:5px;column-gap:8px;font-size:14px}
 .hr-mr .hr-mn{grid-area:n}.hr-mr b{grid-area:v}.hr-mr .hr-mb{grid-area:b;height:12px}
 .hr-mrs{gap:12px}
 .hr-tab th,.hr-tab td{padding:9px 7px;font-size:13.5px}
 .hr-leg li{grid-template-columns:10px minmax(0,1fr) 4.9em 6.2em}
}`;document.head.appendChild(st);

window.EXTRA=Object.assign(window.EXTRA||{},{horas:pagina});
if(typeof DESC!=='undefined')DESC.horas='Horas líquidas e brutas por dia, estudo ativo e passivo, por matéria, com cronômetro, meta e diário.';
})();
