/* Matéria mais fraca: junta tudo o que você já fez no site, pesando a dificuldade de cada prova
   (CACD > Instituto > Enem > Encceja e CPA) e as horas de estudo de cada matéria,
   e destaca a matéria com borda laranja onde ela aparece */
(function(){
const sem=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const HB='História do Brasil',HM='História Mundial',GE='Geografia',PI='Política Internacional',EC='Economia',DI='Direito',LP='Língua Portuguesa',LI='Língua Inglesa';
/* o mesmo assunto tem nomes diferentes no banco, no Instituto e nas aulas */
const memoC=new Map();
const chave=nome=>{const k=String(nome||'');let v=memoC.get(k);if(v===undefined){v=chave0(k);if(memoC.size<4000)memoC.set(k,v)}return v};
const chave0=nome=>{const s=sem(nome);
 if(/matem/.test(s))return'';
 if(/portugu/.test(s))return LP;if(/ingl/.test(s))return LI;
 if(/histor/.test(s)&&/brasil/.test(s))return HB;if(/histor/.test(s)&&/mund/.test(s))return HM;
 if(/geogr/.test(s))return GE;if(/politic/.test(s)&&/internac/.test(s))return PI;
 if(/econ/.test(s))return EC;if(/direito|\bdip\b/.test(s))return DI;return''};
window.__materiaChave=chave;
/* questões de Humanas do Enem e do CPA: descobre pelo texto se são de História, Geografia etc. */
const RX={ge:/\b(clima|relevo|solo|bacia|hidrograf|urbaniz|metropol|populac|demograf|migra|agropecu|agricult|agronegoc|industri|energ|mapa|latitude|territor|regi[aã]o|bioma|cerrado|amazon|desmat|ambient|recursos naturais|paisag|cartograf|fuso|carvao|petrol|mineraç|transgen)/g,
 hi:/\b(seculo|imperi|colon|escrav|revoluc|monarq|republica|ditadura|independenc|feudal|medieval|renascen|iluminis|absolutis|antiguidade|grecia|roma|idade media|nazis|fascis|guerra mundial|industrializa[cç][aã]o inglesa|1[5-9]\d\d)/g,
 br:/\b(brasil|brasileir|getulio|vargas|dom pedro|canudos|ditadura militar|bandeirant|quilomb|abolic|tiradentes|inconfid)/g,
 pi:/\b(onu|otan|guerra fria|globaliza|geopolit|relac(o|õ)es internacionais|diplomac|multilateral|uniao europeia|mercosul|brics|organizac(a|ã)o mundial)/g,
 di:/\b(constituic|constitucional|direitos humanos|juridic|estado de direito|codigo civil|tribunal)/g};
const conta=(t,r)=>(t.match(r)||[]).length;
/* questão de História: Brasil ou Mundial; se o texto não disser, divide entre as duas */
const soHist=(txt,id,pronto)=>{const h=humanas(txt,id,pronto).filter(([m])=>m===HB||m===HM);return h.length?h:[[HB,.5],[HM,.5]]};
/* o assunto de cada questão sai do texto dela, que não muda: descobre uma vez só */
const memoH=new Map();
window.__humanas0=t=>humanas0(t);
function humanas(txt,id,pronto){if(pronto)return pronto;if(!id)return humanas0(txt);let v=memoH.get(id);if(!v){v=humanas0(txt);memoH.set(id,v)}return v}
function humanas0(txt){const t=sem(txt),g=conta(t,RX.ge),h=conta(t,RX.hi),b=conta(t,RX.br),p=conta(t,RX.pi),d=conta(t,RX.di);
 if(p>=2&&p>=g&&p>=h)return[[PI,1]];if(d>=2&&d>=g&&d>=h)return[[DI,1]];
 if(g>h)return[[GE,1]];if(h>0)return b>0?[[HB,1]]:[[HM,1]];
 return[[HB,.3],[HM,.3],[GE,.3],[PI,.1]]}
/* dificuldade: o acerto esperado de quem está pronto para o CACD em cada prova, e quanto cada prova conta */
const PROVA={cacd:{p:.65,w:1,n:'no CACD'},inst:{p:.65,w:.9,n:'no Instituto'},enem:{p:.8,w:.6,n:'no Enem'},encceja:{p:.88,w:.45,n:'no Encceja'},cpa:{p:.87,w:.45,n:'no CPA'},cpaef:{p:.92,w:.35,n:'no CPA'},ssol:{p:.87,w:.4,n:'no Simulado Solidário'}};
const lista=v=>Array.isArray(v)?v:(v&&Array.isArray(v.q)?v.q:[]);
const pc=x=>Math.round(x*100)+'%';
const hmF=s=>{s=Math.round(s||0);const h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?h+'h'+(m?String(m).padStart(2,'0'):''):m+'min'};
/* a conta só é refeita quando o progresso ou as aulas mudam (ou a cada 5 minutos, por causa das datas) */
let memoF=null,memoK='';
window.__fraca=function(){
 if(typeof Q==='undefined'||typeof MAT==='undefined'||typeof S==='undefined')return null;
 const AI=window.AULAS_INST,k=[window.__rev,S._t,window.__privOk?1:0,AI?AI.length:0,window.__aulasV||0,(window.ENEM&&window.ENEM.q||[]).length,Math.floor(Date.now()/3e5)].join('|');
 if(k===memoK)return memoF;const r=conta0();memoF=r;memoK=k;return r};
function conta0(){
 const M={};for(const m of MAT)M[m]={num:0,w:0,ult:0,fontes:{}};
 const soma=(m,f,ok,peso,t)=>{const x=M[m];if(!x)return;const P=PROVA[f],w=P.w*peso;x.num+=w*(ok-P.p);x.w+=w;if(t&&t>x.ult)x.ult=t;
  const z=x.fontes[f]||(x.fontes[f]={c:0,n:0});z.n+=peso;z.c+=ok*peso};
 /* CACD (Cebraspe): chute certo vale meio acerto */
 for(const q of Q){const r=S.resp&&S.resp[q.id];if(!r||r.ok==null)continue;soma(q.materia,'cacd',r.ok?(r.chute?.5:1):0,1,r.t)}
 /* Simulados do Instituto */
 const ri=S.inst||{};for(const x of lista(window.INST)){const a=ri[x.id];if(a==null||!x.g)continue;soma(chave(x.m),'inst',a===x.g?1:0,1,0)}
 /* Enem e Encceja */
 const re=S.er||{};for(const x of lista(window.ENEM)){const r=re[x.id];if(!r||r.ok==null)continue;const f=/^x/.test(x.id)||/encceja/i.test(x.prova||'')?'encceja':'enem',ok=r.ok?1:0;
  if(x.area==='Linguagens'){if(x.lang==='en')soma(LI,f,ok,1,r.t);else if(x.lang!=='es')soma(LP,f,ok,1,r.t)}
  else if(x.area==='Ciências Humanas')for(const[m,k]of humanas(x.t||'','e'+x.id,x.hu))soma(m,f,ok,k,r.t);
  else if(x.area==='Matemática')soma(EC,f,ok,.3,r.t)}
 /* CPA Bahia */
 const rc=S.cpa||{},G=window.CPA_G||{};for(const x of lista(window.CPA)){const a=rc[x.id],g=(G[x.id]||{}).g||x.g;if(a==null||!g)continue;
  const f=x.nivel==='ef'?'cpaef':'cpa',ok=a===g?1:0,d=String(x.cod||'').slice(4,6),txt=(d==='HI'||d==='FH')&&!x.hu?(x.t||'')+' '+(x.ap||'')+' '+(x.p||''):'';
  if(d==='LP')soma(LP,f,ok,1,0);else if(d==='LI')soma(LI,f,ok,1,0);else if(d==='GE')soma(GE,f,ok,1,0);
  else if(d==='HI')for(const[m,k]of soHist(txt,'c'+x.id,x.hu))soma(m,f,ok,k,0);
  else if(d==='FH')for(const[m,k]of humanas(txt,'c'+x.id,x.hu))soma(m,f,ok,k,0);
  else if(x.area==='Matemática')soma(EC,f,ok,.3,0)}
 /* Simulado Solidário */
 const rs=S.ssol||{};for(const x of lista(window.SSOL)){const a=rs[x.id];if(a==null||x.c==null)continue;const ok=a===x.c?1:0,mm=sem(x.m);
  if(/matem/.test(mm))soma(EC,'ssol',ok,.3,0);else if(/histor/.test(mm))for(const[m,k]of soHist(x.t||'','s'+x.id))soma(m,'ssol',ok,k,0);
  else{const k=chave(x.m);if(k)soma(k,'ssol',ok,1,0)}}
 /* aulas assistidas de cada matéria */
 const V={};for(const c of(window.AULAS_INST||[])){if(/\bSLMB\b/.test(c.nome))continue; /* outro concurso: não entra no foco do CACD */ const k=chave(c.nome);if(!k||!M[k])continue;const v=V[k]||(V[k]={f:0,t:0});
  for(const a of c.aulas){if(!a.u)continue;v.t++;if(window.__aulaVista&&window.__aulaVista(a.u))v.f++}}
 /* peso de cada matéria na prova do CACD (pela quantidade de itens no banco oficial) */
 const nQ={};for(const q of Q)nQ[q.materia]=(nQ[q.materia]||0)+1;const totQ=Q.length||1,maxS=Math.max(...MAT.map(m=>(nQ[m]||0)/totQ));
 const Wt=MAT.reduce((s,m)=>s+M[m].w,0),agora=Date.now();let best=null;
 /* horas líquidas de cada matéria nos últimos 14 dias (aulas, questões, simulados, cronômetro e o que você lançou);
    só pesa quando já há pelo menos 30 min com matéria anotada */
 const HR=window.__hrMateria?window.__hrMateria(14):null,Ht=HR?MAT.reduce((s,m)=>s+(HR[m]||0),0):0;
 for(const m of MAT){const x=M[m],share=(nQ[m]||0)/totQ,D=x.num/(x.w+5);
  const U=Wt>0?Math.max(0,1-(x.w/Wt)/Math.max(share,1e-6)):1,v=V[m],Vc=v&&v.t?v.f/v.t:1,dias=x.ult?(agora-x.ult)/864e5:99,R=Math.min(1,dias/21);
  const Hm=HR&&HR[m]||0,Hs=Ht>=1800?Hm/Ht:null,UH=Hs==null?0:Math.max(0,1-Hs/Math.max(share,1e-6));
  const parte={des:1.5*Math.max(0,-D),pou:.1*U,aul:.06*(1-Vc),tem:.04*R,hor:.12*UH},imp=.85+.3*share/maxS;
  const nota=imp*(parte.des+parte.pou+parte.aul+parte.tem+parte.hor);
  if(!best||nota>best.nota)best={mat:m,nota,parte,D,share,U,v,dias,fontes:x.fontes,peso:x.w,Wt,Hm,Hs,Ht}}
 if(!best)return null;
 /* explicação em palavras simples, com os dois motivos que mais pesaram */
 const b=best,fr=[];
 const gap=([f,z])=>PROVA[f].w*(PROVA[f].p-z.c/z.n);
 const des=Object.entries(b.fontes).filter(([f,z])=>z.n>=3&&z.c/z.n<PROVA[f].p).sort((a,c)=>gap(c)-gap(a)).slice(0,2)
  .map(([f,z])=>`acerto de ${pc(z.c/z.n)} ${PROVA[f].n} (meta ${pc(PROVA[f].p)})`);
 const motivos=[['des',b.parte.des,des.length?des.join(' e '):''],
  ['pou',b.parte.pou,b.Wt>0?`vale ${pc(b.share)} da prova e teve ${pc(b.peso/b.Wt)} do seu treino`:'nenhuma questão respondida'],
  ['aul',b.parte.aul,b.v&&b.v.t?`${b.v.f} de ${b.v.t} aulas vistas`:''],
  ['tem',b.parte.tem,b.dias<99?`${Math.round(b.dias)} dias sem praticar`:''],
  ['hor',b.parte.hor,b.Hs!=null?`${hmF(b.Hm)} em 14 dias (${pc(b.Hs)} do seu tempo; vale ${pc(b.share)} da prova)`:'']].filter(x=>x[2]&&x[1]>0).sort((a,c)=>c[1]-a[1]).slice(0,2).map(x=>x[2]);
 b.motivo=motivos.join(' · ')||'precisa de mais atenção agora';
 b.porque=b.motivo.charAt(0).toUpperCase()+b.motivo.slice(1);
 return b}
/* o Painel e o botão "Praticar" passam a usar o mesmo cálculo */
window.focoDoDia=function(){const f=window.__fraca();return f?[f.mat,f.porque]:[MAT[0],'menos praticada']};

function marca(){const f=window.__fraca();if(!f)return;const alvo=f.mat,app=document.getElementById('app');if(!app)return;
 app.querySelectorAll('.aulas-curso').forEach(c=>{const b=c.querySelector('b');if(b&&chave(b.textContent)===alvo){c.classList.add('foco-mat');c.title='Sua matéria mais fraca'}});
 app.querySelectorAll('.q .tag').forEach(t=>{if(chave(t.textContent)===alvo){t.classList.add('foco-tag');t.title='Sua matéria mais fraca'}});
 app.querySelectorAll('#chm .chip').forEach(c=>{if(chave(c.textContent)===alvo){c.classList.add('foco-mat');c.title='Sua matéria mais fraca'}});
 app.querySelectorAll('.card').forEach(c=>{const b=c.querySelector(':scope > b');if(b&&/^Foco de hoje/.test(b.textContent))c.classList.add('foco-mat')});
 app.querySelectorAll('div.lin').forEach(l=>{const b=l.querySelector('b');if(b&&b.textContent.trim()===alvo){l.classList.add('foco-mat');l.title='Sua matéria mais fraca'}});
 app.querySelectorAll('table tr').forEach(tr=>{const td=tr.querySelector('td');if(td&&td.textContent.trim()===alvo){tr.classList.add('foco-mat');td.title='Sua matéria mais fraca'}})}
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);try{marca()}catch(e){}return o};
})();
