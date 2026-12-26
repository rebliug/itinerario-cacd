/* Análise: junta tudo o que o site mede de um dia (horas, pausas, blocos, aulas, questões, leitura, escrita, descanso) com o que você marca em poucos toques.
   Diz o que ajudou e o que atrapalhou, mostra quanto faltou para a meta e guarda o plano do dia seguinte, que se confere sozinho.
   S.refl[dia] = {n: nota 1 a 5, en: energia, fo: foco, so: sono em meias horas, aj: [ajudou], at: [atrapalhou], tx: ideias, pl: [plano do dia seguinte], t} */
(function(){
const K=window.__hrK;if(!K)return;
const{hm,hk,fh,hx,MN,mc,rotDia,dataDe}=K;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RF=()=>{if(!S.refl||typeof S.refl!=='object'||Array.isArray(S.refl))S.refl={};return S.refl};
const mais=(d,n)=>{const x=dataDe(d);x.setDate(x.getDate()+n);return dstr(x)};
const slot=()=>{const x=new Date();return x.getHours()*12+Math.floor(x.getMinutes()/5)};
const f5=k=>{const t=hx(k*5);return k&&t==='0h'?'24h':t},cem=v=>Math.round(v*100)+'%',mn=s=>Math.round(s/60)+' min',pl=(n,a,b)=>n+' '+(n===1?a:b);
const soma=a=>{let s=0;for(const v of a)s+=v;return s};
let DV='',ES=new Set(),ESd='';

/* aulas terminadas em cada dia: marcadas como vistas e abertas pela última vez naquele dia */
function aulasPorDia(){const o={};if(!window.__aulaVista||!window.__vtRec||!window.__aulaK)return o;
 for(const c of window.AULAS_INST||[])for(const a of c.aulas||[]){if(!a.u)continue;const r=__vtRec(__aulaK(a.u));if(r&&r.ts&&__aulaVista(a.u)){const d=dstr(r.ts);o[d]=(o[d]||0)+1}}return o}

/* tudo de um dia: h = estudo e q = aula aberta e parada, em segundos, de 5 em 5 minutos */
function mede(d,I,AU){const o=K.dia(d,I),h=o.H.h,hj=d===hoje(),ag=hj?slot():287,L=(I.rec[d]||[]).filter(r=>!r.x),q=new Float64Array(288),mm=Array(288).fill(null);
 const livre=k=>k>ag?0:Math.max(0,300-h[k]-q[k]);
 for(const r of L){const g=K.h5De(r);if(g&&MN[r.m])for(const k in g)if(+g[k]>0){const z=mm[k]||(mm[k]={});z[r.m]=(z[r.m]||0)+ +g[k]}
  let p=(+r.b||0)-(+r.s||0);if(p<30)continue;if(r.q5)for(const k in r.q5){q[k]+=Math.min(+r.q5[k]||0,livre(+k));p-=+r.q5[k]||0}
  /* dias em que a pausa não era medida hora a hora: ela fica nos buracos mais perto da própria aula */
  if(p<60||!g)continue;const ks=Object.keys(g).filter(k=>+g[k]>0).map(Number).sort((a,b)=>a-b);if(!ks.length)continue;
  const V=[];for(let k=Math.max(0,ks[0]-6);k<=Math.min(ag,ks[ks.length-1]+6);k++){let b=99;for(const j of ks)b=Math.min(b,Math.abs(j-k));if(b<7)V.push([b,k])}
  V.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(const[,k]of V){const v=Math.min(p,livre(k));q[k]+=v;p-=v;if(p<1)break}}
 for(const r of I.pres[d]||[])for(const k in r.h5)if(!mm[k]&&h[k]>0){let c=r.m;for(let j=1;j<13&&!c;j++){const z=mm[+k-j]||mm[+k+j];if(z)c=Object.keys(z)[0]}mm[k]={[c||'MA']:h[k]}}
 const B=[];let c=null;for(let k=0;k<288;k++)if(h[k]>=60){if(c&&k-c.b<=2)c.b=k+1;else B.push(c={a:k,b:k+1})}
 for(const b of B){b.s=soma(h.slice(b.a,b.b));b.d=(b.b-b.a)*300}const Bl=B.filter(b=>b.s>=300);
 let foco=0,fim=0,run=0;for(let k=0;k<288;k++){run=h[k]>=225?run+1:0;if(run>foco){foco=run;fim=k+1}}
 const m=K.meta()*3600;let bat=null,ac=0;for(let k=0;k<288&&bat===null;k++){ac+=h[k];if(ac+(o.H.sem||0)>=m)bat=k+1}
 let nq=0,cq=0,eq=0;for(const x of I.hist[d]||[]){nq++;if(x[1]===1)cq++;else if(x[1]===0)eq++}nq+=(I.er[d]||[]).length;
 let desc=0;for(const k in S.leve||{})if(k.startsWith(d))desc+=+S.leve[k].s||0;
 let rep=0;const H=K.H();for(const k in H){const r=H[k];if(r&&r.c==='rep'&&r.d===d&&!r.x)rep+=+r.s||0}
 let esc=0;for(const r of I.pres[d]||[])for(const k in r.h5)esc+=+r.h5[k]||0;
 const ab=Math.max(o.totB,o.tot),M=Object.entries(o.M).filter(([c,v])=>MN[c]&&v>=60).sort((a,b)=>b[1]-a[1]);
 const mel=Bl.filter(b=>b.s>=900).sort((a,b)=>b.s*b.s/b.d-a.s*a.s/a.d)[0]||null;
 return{d,hj,ag,h,q,mm,B:Bl,mel,tot:o.tot,ab,par:Math.max(0,ab-o.tot),ef:ab>=60?o.tot/ab:null,ini:Bl.length?Bl[0].a:null,fim:Bl.length?Bl[Bl.length-1].b:null,foco,focoFim:fim,bat,m,nq,cq,eq,aulas:(AU&&AU[d])||0,ler:o.L.leit||0,esc,desc,rep,M}}

/* os dias comparados: no máximo 60, a partir de quando o estudo ficou frequente (um dia solto, semanas antes, não entra na conta) */
function hist(I){const ds=(I.ini?K.diasDesde(I.ini):[hoje()]).slice(-60),AU=aulasPorDia(),L=ds.map(d=>mede(d,I,AU)),bom=x=>x.tot>=600;let i=L.findIndex((x,j)=>bom(x)&&L.slice(j,j+7).filter(bom).length>=Math.min(3,L.length-j));if(i<0)i=L.findIndex(bom);return i<0?[]:L.slice(i)}
const media=(L,f)=>{const v=L.map(f).filter(x=>x!==null&&x!==undefined);return v.length?soma(v)/v.length:null};
/* média dos até 14 dias anteriores; no dia de hoje, também a média até esta hora */
function base(x,T){const L=T.filter(y=>y.d<x.d).slice(-14);if(L.length<2)return null;const parc=x.hj&&slot()<252;
 return{n:L.length,parc,tot:media(L,y=>y.tot),ref:parc?media(L,y=>soma(y.h.slice(0,x.ag+1))):media(L,y=>y.tot),ef:media(L,y=>y.ef),ini:media(L,y=>y.ini),foco:media(L,y=>y.foco||null),aulas:media(L,y=>y.aulas),nq:media(L,y=>y.nq),B:media(L,y=>y.B.length||null)}}

/* buracos sem estudo dentro do dia, já descontando o almoço e o jantar */
function buracos(x){const[HI,HF]=K.horario(),fim=x.hj?Math.min(x.ag,HF*12):HF*12,G=[];let u=HI*12;
 const poe=(a,b,p)=>{if(b-a<5)return;let l=(b-a)*5;if(a<168&&b>138)l-=60;if(a<246&&b>222)l-=45;if(l>=25)G.push({a,b,l,p})};
 x.B.forEach((b,i)=>{poe(u,b.a,i===0);u=Math.max(u,b.b)});poe(u,fim,!x.B.length);return G}

function leitura(x,m,T){const bom=[],ruim=[],P=(L,p,n,t)=>L.push({p,n,t}),ef=x.ef||(m&&m.ef)||.7,[HI]=K.horario(),hora=slot(),dif=m?x.tot-m.ref:0;
 const ant=T.filter(y=>y.d<x.d),mel=ant.length>=4&&x.tot>=3600&&ant.every(y=>y.tot<x.tot);
 if(x.tot>=x.m)P(bom,999,'Meta batida',x.bat?'às '+f5(x.bat):'');
 if(mel)P(bom,300,'Seu melhor dia',`em ${ant.length+1}${dif>=600?`, com ${hk(dif)} a mais que a média`:''}`);else if(dif>=600)P(bom,dif/60,hk(dif),m.parc?'à frente da sua média a esta hora':'a mais que a sua média');
 if(x.mel&&x.mel.s>=1500&&x.mel.s/x.mel.d>=.6)P(bom,x.mel.s/60,`${mn(x.mel.s)} em ${mn(x.mel.d)},`,`das ${f5(x.mel.a)} às ${f5(x.mel.b)}, seu melhor bloco`);
 if(x.ini!==null&&(x.ini<=HI*12||(m&&m.ini!==null&&m.ini-x.ini>=6))){const a=m&&m.ini!==null?(m.ini-x.ini)*300:0;P(bom,40,'Começou às '+f5(x.ini)+(a>=1800?',':''),a>=1800?`${hk(a)} antes do normal`:'')}
 if(x.aulas>=3)P(bom,x.aulas*6,pl(x.aulas,'aula','aulas'),'terminadas');
 if(x.nq>=5)P(bom,x.nq*3,x.nq+' questões',x.cq+x.eq?cem(x.cq/(x.cq+x.eq))+' certas':'respondidas');
 if(x.ef>=.85&&x.ab>=3600)P(bom,35,cem(x.ef),'do tempo aberto virou estudo');
 if(x.foco>=8)P(bom,x.foco*4,mn(x.foco*300),`de foco seguido, até as ${f5(x.focoFim)}`);
 if(x.ler>=600)P(bom,x.ler/60,hk(x.ler),'lendo');if(x.esc>=600)P(bom,x.esc/60,hk(x.esc),'escrevendo nas Anotações');
 let sg=0;for(let i=T.findIndex(y=>y.d===x.d);i>=0&&T[i].tot>=3600;i--)sg++;if(sg>=3)P(bom,12+sg,sg+' dias','seguidos com 1 hora ou mais');
 if(x.par>=900)P(ruim,x.par/60*.9,hk(x.par),'com a aula aberta e parada');
 for(const g of buracos(x)){if(g.p&&x.ini!==null){if((g.b-g.a)*5>=30){const t=m&&m.ini!==null&&x.ini-m.ini>=6?`${hk((x.ini-m.ini)*300)} depois do normal`:'';P(ruim,g.l*ef,'Começou às '+f5(x.ini)+(t?',':''),t)}}
  else if(g.l>=40)P(ruim,g.l*ef,hk((g.b-g.a)*300),`sem estudar, das ${f5(g.a)} às ${f5(g.b)}`)}
 if(!x.nq&&x.tot>=3600&&!(x.hj&&hora<204))P(ruim,45,'Nenhuma questão','respondida');
 if(x.tot>=5400&&x.foco<5)P(ruim,30,mn(x.foco*300),'foi o maior foco seguido');
 if(x.tot>=7200&&x.M.length&&x.M[0][1]/x.tot>=.9)P(ruim,20,cem(x.M[0][1]/x.tot),'do tempo em '+MN[x.M[0][0]]);
 if(x.desc>=1200)P(ruim,x.desc/60*.6,hk(x.desc),'de vídeos de descanso');
 if(m&&m.n>=3&&dif<=-1200)P(ruim,-dif/60,hk(-dif),m.parc?'atrás da sua média a esta hora':'a menos que a sua média');
 const top=L=>L.sort((a,b)=>b.p-a.p).slice(0,4);return{bom:top(bom),ruim:top(ruim)}}

/* E se…: quanto cada mudança renderia, no ritmo do próprio dia */
function ese(x,m,T){const L=[],ef=Math.max(.6,x.ef||(m&&m.ef)||.7),[HI,HF]=K.horario(),g1=Math.round((x.ab*.88-x.tot)/300)*300;
 if(x.ini!==null&&x.ini-HI*12>=4)L.push({k:'cedo',h:HI,g:(x.ini-HI*12)*300*ef});
 if(g1>=600)L.push({k:'efi',g:g1});
 const forte=(a,b)=>{let r=null,rv=-1;for(let q=Math.ceil(a/12);q<=Math.floor(b/12)-1;q++){let v=0;for(const y of T)v+=soma(y.h.slice(q*12,q*12+12));if(v>rv){rv=v;r=q}}return r};
 const HS=[];for(const g of buracos({...x,hj:false,B:x.B}).filter(g=>!g.p||x.ini===null).sort((a,b)=>b.l-a.l).slice(0,2)){const q=forte(g.a,g.b);if(q!==null&&!HS.includes(q))HS.push(q)}
 if(!HS.includes(HF)&&HF<=20&&soma(x.h.slice(HF*12,HF*12+12))<900)HS.push(HF);
 HS.sort((a,b)=>a-b).slice(0,3).forEach(q=>L.push({k:'hora',h:q,g:3600*ef}));
 if(x.nq<10)L.push({k:'quest',n:10,g:1200});return L}
const nomeP=p=>p.k==='efi'?'Fechar a aula nas pausas':p.k==='cedo'?`Começar às ${p.h}h`:p.k==='hora'?`Estudar das ${p.h}h às ${p.h+1}h`:p.k==='quest'?`${p.n} questões`:p.x||'';
const chP=p=>p.k+(p.h??p.n??p.x??'');
/* o plano se confere sozinho com o que foi medido; só o que você escreveu à mão tem quadradinho */
function confere(p,x){const pas=!x.hj||slot()>=276;
 if(p.k==='efi')return x.ab<1800?{ok:pas&&x.ab?false:null,v:''}:{ok:x.ef>=.85,v:cem(x.ef)};
 if(p.k==='quest')return{ok:x.nq>=p.n?true:pas?false:null,v:x.nq+' de '+p.n};
 if(p.k==='cedo')return x.ini===null?{ok:pas||x.ag>p.h*12+3?false:null,v:''}:{ok:x.ini<=p.h*12+3,v:f5(x.ini)};
 if(p.k==='hora'){const s=soma(x.h.slice(p.h*12,p.h*12+12));return{ok:s>=1800?true:pas||x.ag>=p.h*12+12?false:null,v:s>=60?mn(s):''}}
 return{ok:p.ok?true:pas?false:null,v:'',mao:1}}

/* ---------- desenho ---------- */
function fita(x){if(!x.B.length&&x.ab<300)return'';const[HI,HF]=K.horario();let a=x.B.length?x.B[0].a:[...x.q].findIndex(v=>v>=1),b=x.B.length?x.B[x.B.length-1].b-1:287;if(a<0)a=HI*12;if(!x.B.length)while(b>0&&x.q[b]<1)b--;
 while(a>0&&x.q[a-1]>=1)a--;while(b<287&&x.q[b+1]>=1)b++;a=Math.min(Math.floor(a/12),HI);b=Math.max(Math.ceil((b+1)/12),x.hj?Math.min(HF,Math.ceil((x.ag+1)/12)):HF);const n=(b-a)*12,X=k=>(k-a*12)*10,pcx=k=>((k-a*12)/n*100).toFixed(2)+'%';
 const C={};let par='';for(let k=a*12;k<b*12;k++){const v=Math.min(100,x.h[k]/3),w=Math.min(100-v,x.q[k]/3);if(v>=1){const z=x.mm[k],c=z?Object.entries(z).sort((p,q)=>q[1]-p[1])[0][0]:'';C[c]=(C[c]||'')+`M${X(k)} 100V${(100-v).toFixed(1)}h9V100z`}if(w>=1)par+=`M${X(k)} ${(100-v).toFixed(1)}v${(-w).toFixed(1)}h9v${w.toFixed(1)}z`}
 const G=x.B.slice(1).map((c,i)=>({a:x.B[i].b,b:c.a})).filter(g=>(g.b-g.a)/n>=.09),hs=[],ps=n>168?3:n>108?2:1;for(let h=a;h<=b;h++)if((h-a)%ps===0)hs.push(h);
 GF={x,a:a*12,n};const Bm=x.mel&&x.mel.s>=1500?x.mel:null,meio=Bm?(Bm.a+Bm.b)/2:0,lado=Bm?((meio-a*12)/n<.12?'e':(meio-a*12)/n>.88?'d':''):'';
 return`<section class="card an-fita"><div class="an-g" tabindex="0" role="img" aria-label="${E('Seu dia de 5 em 5 minutos. '+x.B.map(c=>`${f5(c.a)} às ${f5(c.b)}, ${mn(c.s)} de estudo`).join('; '))}" onpointermove="__anVe(event,this)" onpointerdown="__anVe(event,this)" onpointerleave="__anVe(null,this)" onkeydown="__anTec(event,this)">
  ${Bm?`<span class="an-mel ${lado}" style="left:${pcx(Bm.a)};width:${((Bm.b-Bm.a)/n*100).toFixed(2)}%"><b>${mn(Bm.s)} em ${mn(Bm.d)}</b></span>`:''}
  <svg viewBox="0 0 ${n*10} 100" preserveAspectRatio="none" aria-hidden="true">${hs.map(h=>`<path class="an-gr" d="M${X(h*12)} 0V100"/>`).join('')}<path class="an-par" d="${par}"/>${Object.entries(C).map(([c,p])=>`<path d="${p}" fill="${mc(c)}"/>`).join('')}</svg>
  ${G.map(g=>`<span class="an-vz" style="left:${pcx(g.a)};width:${((g.b-g.a)/n*100).toFixed(2)}%"><span>${hk((g.b-g.a)*300)}<br>sem estudo</span></span>`).join('')}<u class="an-cu" hidden></u></div>
  <div class="an-x" aria-hidden="true">${hs.map(h=>`<span style="left:${pcx(h*12)}">${h===24?'24h':h+'h'}</span>`).join('')}</div>
  <p class="an-tx" aria-live="polite">${legF(x)}</p></section>`}
let GF=null;
const legF=x=>x.M.map(([c,v])=>`<span><i style="background:${mc(c)}"></i>${E(MN[c])} <b>${hk(v)}</b></span>`).join('')+(x.par>=60?`<span><i class="an-pi"></i>Aberta e parada <b>${hk(x.par)}</b></span>`:'');
window.__anVe=(e,el)=>{if(!GF)return;const t=el.parentElement.querySelector('.an-tx'),u=el.querySelector('.an-cu');if(!e){u.hidden=true;GF.i=null;t.innerHTML=legF(GF.x);return}
 const r=el.getBoundingClientRect(),k=GF.a+Math.max(0,Math.min(GF.n-1,Math.floor((e.clientX-r.left)/r.width*GF.n)));mostraF(k,t,u)};
function mostraF(k,t,u){if(GF.i===k)return;GF.i=k;u.hidden=false;u.style.left=((k-GF.a+.5)/GF.n*100)+'%';const x=GF.x,z=x.mm[k],c=z?Object.entries(z).sort((p,q)=>q[1]-p[1])[0][0]:'',m=s=>s>=45?Math.max(1,Math.round(s/60))+' min':'';
 const a=m(x.h[k]),b=m(x.q[k]);t.innerHTML=`<span><b>${f5(k)} às ${f5(k+1)}</b></span>${a?`<span><i style="background:${mc(c)}"></i>${a} de ${E(MN[c]||'estudo')}</span>`:''}${b?`<span><i class="an-pi"></i>${b} parada</span>`:''}${!a&&!b?'<span>nada</span>':''}`}
window.__anTec=(e,el)=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||!GF)return;e.preventDefault();const k=GF.i==null?GF.a:Math.max(GF.a,Math.min(GF.a+GF.n-1,GF.i+d));mostraF(k,el.parentElement.querySelector('.an-tx'),el.querySelector('.an-cu'))};

function topo(x,T,m){const hj=hoje(),fim=x.d<mais(hj,-10)?mais(x.d,3):hj,ds=[];for(let i=13;i>=0;i--)ds.push(mais(fim,-i));const V=Object.fromEntries(T.map(y=>[y.d,y])),mx=Math.max(x.m,...ds.map(d=>V[d]?V[d].ab:0))*1.04;
 const fa=x.m-x.tot,nome=x.d===hj?'Hoje':x.d===mais(hj,-1)?'Ontem':dataDe(x.d).toLocaleDateString('pt-BR',{weekday:'long'}),dt=dataDe(x.d).toLocaleDateString('pt-BR',{day:'numeric',month:'long'});
 return`<section class="card an-topo"><div class="an-n"><div class="an-nav"><button type="button" class="b" onclick="__anDia('${mais(x.d,-1)}')" aria-label="Dia anterior">‹</button><div><b>${E(nome.charAt(0).toUpperCase()+nome.slice(1))}</b><small>${dt}</small></div><button type="button" class="b" onclick="__anDia('${mais(x.d,1)}')" aria-label="Dia seguinte"${x.d===hj?' disabled':''}>›</button></div>
  <div class="an-big">${hk(x.tot)==='–'?'0min':hk(x.tot)}</div><p class="an-de">${x.tot>=x.m?`${__ico('certo')} Meta de ${fh(K.meta())} batida`:`Faltaram <b>${hk(fa)}</b> para ${fh(K.meta())}`.replace('Faltaram',x.hj&&slot()<264?'Faltam':'Faltaram')}</p></div>
  <div class="an-dias" role="group" aria-label="Últimos dias"><i class="an-mt" style="bottom:calc(20px + (100% - 20px)*${(x.m/mx).toFixed(4)})"><em>${fh(K.meta())}</em></i>${ds.map(d=>{const y=V[d],t=y?y.tot:0,a=y?y.ab:0;return`<button type="button" class="${d===x.d?'on':''}${t>=x.m?' ok':''}" onclick="__anDia('${d}')" aria-label="${E(rotDia(d))}: ${t>=60?hm(t):'nada'}"${d===x.d?' aria-current="date"':''} title="${E(rotDia(d))}: ${t>=60?hm(t):'nada'}"><span><i class="a" style="height:${(a/mx*100).toFixed(1)}%"></i><i class="b2" style="height:${(t/mx*100).toFixed(1)}%"></i></span><em>${+d.slice(8)}</em></button>`}).join('')}</div></section>`}

const lista=(L,t,ic,cl)=>`<section class="card an-l ${cl}"><h2>${t}</h2>${L.length?`<ul>${L.map(i=>`<li>${__ico(ic)}<span><b>${E(i.n)}</b> ${E(i.t)}</span></li>`).join('')}</ul>`:'<p class="sub">Nada por aqui.</p>'}</section>`;

const SIM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.6l4.6 4.6L19.2 7"/></svg>',NAO=SIM.replace('M5 12.6l4.6 4.6L19.2 7','M6.5 6.5l11 11M17.5 6.5l-11 11');
function planoDe(d,x){const p=(RF()[mais(d,-1)]||{}).pl||[];if(!p.length)return'';const L=p.map((q,i)=>({q,i,r:confere(q,x)})),n=L.filter(o=>o.r.ok).length;
 return`<section class="card an-pl"><h2>${d===hoje()?'Plano de hoje':'Plano deste dia'} <small>${n} de ${L.length}</small></h2><ul>${L.map(({q,i,r})=>`<li class="${r.ok?'ok':r.ok===false?'nao':''}">${r.mao?`<button type="button" class="an-ck" role="checkbox" aria-checked="${!!q.ok}" aria-label="${E(nomeP(q))}" onclick="__anFeito('${mais(d,-1)}',${i})">${q.ok?SIM:''}</button>`:`<i class="an-ck" aria-hidden="true">${r.ok?SIM:r.ok===false?NAO:''}</i>`}<span>${E(nomeP(q))}</span>${r.v?`<em>${E(r.v)}</em>`:''}</li>`).join('')}</ul></section>`}
window.__anFeito=(d,i)=>{const r=RF()[d];if(!r||!r.pl||!r.pl[i])return;r.pl[i].ok=!r.pl[i].ok;r.t=Date.now();save();mesmo()};

function cartaoSe(x,m,T){if(ESd!==x.d){ES=new Set();ESd=x.d}const L=ese(x,m,T),r=RF()[x.d]||{},pl0=r.pl||[],tem=new Set(pl0.map(chP)),fora=pl0.map((p,i)=>({p,i})).filter(({p})=>!L.some(q=>chP(q)===chP(p))),on=L.filter(p=>ES.has(chP(p))||tem.has(chP(p))),g=soma(on.map(p=>p.g)),t=x.tot+g,mx=Math.max(x.m,x.tot+soma(L.map(p=>p.g)))*1.02;
 const am=x.d===hoje()?'amanhã':x.d===mais(hoje(),-1)?'hoje':'o dia seguinte',w=v=>(v/mx*100).toFixed(2)+'%';
 return`<section class="card an-se"><h2>E se…</h2><div class="an-bar" role="img" aria-label="${E(`${hm(x.tot)} de estudo, mais ${hm(g)} com o que está marcado; meta de ${fh(K.meta())}`)}"><i style="width:${w(x.tot)}"></i><i class="g" style="width:${w(g)}"></i><u style="left:${w(x.m)}"></u></div>
  <p class="an-r"><b>${hk(t)==='–'?'0min':hk(t)}</b> ${t>=x.m?`${__ico('certo')} bate a meta de ${fh(K.meta())}`:`faltam ${hk(x.m-t)} para ${fh(K.meta())}`}</p>
  <div class="an-op">${L.map(p=>{const c=chP(p),s=ES.has(c)||tem.has(c);return`<button type="button" aria-pressed="${s}" class="${s?'on':''}" onclick="__anSe('${E(c)}')"><span>${E(nomeP(p))}</span><em>+${Math.round(p.g/300)*5} min</em></button>`}).join('')}</div>
  <h3>Plano para ${am}</h3>${fora.length?`<ul class="an-pp">${fora.map(({p,i})=>`<li><span>${E(nomeP(p))}</span><button type="button" class="b" onclick="__anTira(${i})" aria-label="Tirar do plano">×</button></li>`).join('')}</ul>`:''}
  <form class="an-nv" onsubmit="return __anNovo(this)"><input name="x" maxlength="90" placeholder="${pl0.length?'Mais alguma coisa':'Toque acima ou escreva'}" aria-label="Escrever no plano" autocomplete="off"><button class="b">Pôr</button></form></section>`}
const meu=d=>{const R=RF();return R[d]||(R[d]={})},toca=r=>{r.t=Date.now();save()};
/* tocar numa opção já põe (ou tira) do plano do dia seguinte */
window.__anSe=c=>{const d=ESd,I=K.indice(),T=hist(I),x=T.find(y=>y.d===d)||mede(d,I,{}),p=ese(x,base(x,T),T).find(q=>chP(q)===c);if(!p)return;const r=meu(d);r.pl=r.pl||[];const i=r.pl.findIndex(q=>chP(q)===c);if(i>=0){r.pl.splice(i,1);ES.delete(c)}else{const{g,...q}=p;r.pl.push(q);ES.add(c)}toca(r);mesmo()};
window.__anTira=i=>{const r=meu(ESd);if(!r.pl)return;const[p]=r.pl.splice(i,1);if(p)ES.delete(chP(p));toca(r);mesmo()};
window.__anNovo=f=>{const v=f.x.value.trim();if(v){const r=meu(ESd);(r.pl=r.pl||[]).push({k:'txt',x:v});toca(r);mesmo();const i=document.querySelector('.an-nv input');if(i)i.focus()}return false};

const AJ=['Comecei cedo','Dormi bem','Silêncio','Celular longe','Matéria boa','Pausas curtas','Exercício','Plano pronto'],AT=['Falta de foco','Cansaço','Sono','Celular','Conversa com o Claude','Redes sociais','Barulho','Família','Compromisso','Aula longa','Fome','Jogos'];
const meusCh=k=>{const o=RF()._op;return o&&o[k]||[]};
function escala(d,k,t,v,a,b){return`<div class="an-es" role="radiogroup" aria-label="${t}"><span>${t}</span><div>${[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="${v===n}" aria-label="${n}${n===1?', '+a:n===5?', '+b:''}" onclick="__anEs('${k}',${n},this)">${n}</button>`).join('')}</div></div>`}
function brain(x){const r=RF()[x.d]||{},ch=(k,L,t,cl)=>`<h3>${t}</h3><div class="an-ch ${cl}" data-k="${k}">${[...new Set([...L,...meusCh(k),...(r[k]||[])])].map(n=>`<button type="button" class="chip${(r[k]||[]).includes(n)?' on':''}" aria-pressed="${(r[k]||[]).includes(n)}" onclick="__anCh('${k}',this)">${E(n)}</button>`).join('')}<button type="button" class="chip an-mais" onclick="__anMais('${k}',this)" aria-label="Escrever outro">+</button></div>`;
 return`<section class="card an-br"><h2>Brainstorm</h2><div class="an-esc">${escala(x.d,'n','O dia',r.n,'ruim','ótimo')}${escala(x.d,'en','Energia',r.en,'nenhuma','muita')}${escala(x.d,'fo','Foco',r.fo,'nenhum','muito')}
  <div class="an-es"><span>Sono</span><div class="an-so"><button type="button" onclick="__anSo(-1)" aria-label="Menos meia hora">−</button><b id="anSo">${r.so?fh(r.so/2):'–'}</b><button type="button" onclick="__anSo(1)" aria-label="Mais meia hora">+</button></div></div></div>
  ${ch('aj',AJ,'Ajudou','bom')}${ch('at',AT,'Atrapalhou','ruim')}
  <h3>Ideias</h3><textarea class="an-tt" rows="3" maxlength="4000" aria-label="Ideias para melhorar" placeholder="O que eu mudaria neste dia?" oninput="__anTx(this)">${E(r.tx||'')}</textarea></section>`}
window.__anEs=(k,n,b)=>{const r=meu(ESd);r[k]=r[k]===n?0:n;toca(r);b.parentElement.querySelectorAll('button').forEach((e,i)=>e.setAttribute('aria-checked',r[k]===i+1))};
window.__anSo=d=>{const r=meu(ESd);r.so=Math.max(2,Math.min(28,(r.so||15)+(r.so?d:0)));toca(r);document.getElementById('anSo').textContent=fh(r.so/2)};
window.__anCh=(k,b)=>{const r=meu(ESd),n=b.textContent,L=r[k]=r[k]||[],i=L.indexOf(n);if(i>=0)L.splice(i,1);else L.push(n);toca(r);b.classList.toggle('on',i<0);b.setAttribute('aria-pressed',i<0)};
window.__anMais=(k,b)=>{const i=document.createElement('input');i.className='an-in';i.maxLength=40;i.setAttribute('aria-label','Escrever outro');b.replaceWith(i);i.focus();
 const fim=()=>{const v=i.value.trim();if(v){const r=meu(ESd),R=RF(),o=R._op||(R._op={});o[k]=o[k]||[];if(![...AJ,...AT,...o[k]].includes(v)){o[k].push(v);o.t=Date.now()}r[k]=r[k]||[];if(!r[k].includes(v))r[k].push(v);toca(r)}i.onblur=null;mesmo()};
 i.onkeydown=e=>{if(e.key==='Enter')fim();else if(e.key==='Escape'){i.value='';fim()}};i.onblur=fim};
let tmT=null;window.__anTx=e=>{e.style.height='auto';e.style.height=Math.max(84,e.scrollHeight+2)+'px';const d=ESd,v=e.value;clearTimeout(tmT);tmT=setTimeout(()=>{const r=meu(d);if((r.tx||'')!==v){r.tx=v;toca(r)}},700)};

/* o dia ao lado da média */
function compara(x,m){const L=[['Líquido',hk(x.tot)==='–'?'0':hk(x.tot),m&&hk(m.tot),m&&x.tot-m.tot,600],['Aula aberta',hk(x.ab),null],['Aproveitado',x.ef===null?'–':cem(x.ef),m&&m.ef!==null&&cem(m.ef),m&&x.ef!==null&&m.ef!==null&&x.ef-m.ef,.03],['Começo',x.ini===null?'–':f5(x.ini),m&&m.ini!==null&&f5(Math.round(m.ini)),m&&x.ini!==null&&m.ini!==null&&m.ini-x.ini,3],['Maior foco',x.foco?mn(x.foco*300):'–',m&&m.foco!==null&&mn(Math.round(m.foco)*300),m&&m.foco!==null&&x.foco-m.foco,1],['Blocos',x.B.length,m&&String(Math.round(m.B))],['Aulas',x.aulas,m&&String(Math.round(m.aulas*10)/10).replace('.',','),m&&x.aulas-m.aulas,.9],['Questões',x.nq,m&&String(Math.round(m.nq*10)/10).replace('.',','),m&&x.nq-m.nq,.9],['Lendo',x.ler>=60?hk(x.ler):'–',null],['Descanso',x.desc>=60?hk(x.desc):'–',null]].filter(l=>!(l[2]===null&&l[1]==='–'));
 return`<section class="card an-co"><h2>Números</h2><div class="sem-cartao"><table><thead><tr><th></th><th>${x.hj?'Hoje':'Neste dia'}</th><th>${m?'Média':''}</th></tr></thead><tbody>${L.map(([n,a,b,d,lim])=>`<tr><td>${n}</td><td><b>${a}</b>${d!=null&&d!==false&&Math.abs(d)>=lim?`<i class="${d>0?'ok':'nao'}" aria-label="${d>0?'melhor':'pior'} que a média">${d>0?'▲':'▼'}</i>`:''}</td><td>${b||''}</td></tr>`).join('')}</tbody></table></div></section>`}

/* o que costuma render mais: média do dia com e sem cada coisa. Só entra o que tem 2 dias ou mais de cada lado */
function padroes(T){const L=T.filter(y=>y.tot>=600&&(!y.hj||slot()>=252));if(L.length<5)return'';const R=RF(),F=[['Começar antes das 9h',y=>y.ini===null?false:y.ini<108],['Estudar de manhã',y=>soma(y.h.slice(0,144))>=2700],['Estudar depois das 18h',y=>soma(y.h.slice(216))>=1200],['Fazer 5 questões ou mais',y=>y.nq>=5],['Ter 25 min de foco seguido',y=>y.foco>=5],['Duas matérias ou mais',y=>y.M.filter(q=>q[1]>=900).length>=2],['Fim de semana',y=>[0,6].includes(dataDe(y.d).getDay())]];
 const com=(f)=>y=>{const r=R[y.d];return r?f(r):null};F.push(['Dormir 7h ou mais',com(r=>r.so?r.so>=14:null)],['Energia 4 ou 5',com(r=>r.en?r.en>=4:null)]);
 const ch=new Set();for(const y of L){const r=R[y.d];if(r)for(const k of['aj','at'])for(const n of r[k]||[])ch.add(k+'|'+n)}for(const c of ch){const[k,n]=c.split('|');F.push([n,com(r=>(r.aj||r.at)?(r[k]||[]).includes(n):null)])}
 const O=[];for(const[n,f]of F){const a=[],b=[];for(const y of L){const v=f(y);if(v===null||v===undefined)continue;(v?a:b).push(y.tot)}if(a.length<2||b.length<2)continue;const ma=soma(a)/a.length,mb=soma(b)/b.length;if(Math.abs(ma-mb)>=600)O.push({n,ma,mb,na:a.length,nb:b.length,d:ma-mb})}
 O.sort((p,q)=>Math.abs(q.d)-Math.abs(p.d));const V=O.slice(0,6);if(!V.length)return'';const mx=Math.max(...V.map(o=>Math.max(o.ma,o.mb)));
 return`<section class="card an-pd"><h2>O que costuma render mais</h2><div class="an-pg">${V.map(o=>`<div class="an-pf"><p><b>${E(o.n)}</b><em class="${o.d>0?'ok':'nao'}">${o.d>0?'+':'−'}${hk(Math.abs(o.d))}</em></p>${[['Com',o.ma,o.na],['Sem',o.mb,o.nb]].map(([t,v,n],i)=>`<div class="an-pb${i?' s':''}"><span>${t}</span><u><i style="width:${(v/mx*100).toFixed(1)}%"></i></u><b>${hk(v)}</b><small>${pl(n,'dia','dias')}</small></div>`).join('')}</div>`).join('')}</div></section>`}

function antes(x){const R=RF(),L=Object.keys(R).filter(d=>d[0]!=='_'&&d<x.d&&R[d]&&(R[d].tx||(R[d].aj||[]).length||(R[d].at||[]).length)).sort().reverse().slice(0,10);if(!L.length)return'';const I=K.indice();
 return`<details class="mais an-an"><summary>${__ico('ideia')} Brainstorms anteriores</summary>${L.map(d=>{const r=R[d];return`<div class="card"><p class="an-ad"><button type="button" class="b" onclick="__anDia('${d}')">${E(rotDia(d))}</button><b>${hk(K.dia(d,I).tot)}</b>${r.n?`<span>nota ${r.n}</span>`:''}</p>${(r.aj||[]).length?`<p class="sub">Ajudou: ${E(r.aj.join(', '))}</p>`:''}${(r.at||[]).length?`<p class="sub">Atrapalhou: ${E(r.at.join(', '))}</p>`:''}${r.tx?`<p>${E(r.tx).replace(/\n/g,'<br>')}</p>`:''}</div>`}).join('')}</details>`}

window.__anDia=d=>{const h=hoje();DV=d>=h?'':d;const y=scrollY;render();scrollTo(0,y)};
const mesmo=()=>{const y=scrollY;render();scrollTo(0,y)};
function pagina(){K.grava();const I=K.indice(),T=hist(I),hj=hoje(),d=DV&&DV<hj?DV:hj;let x=T.find(y=>y.d===d);if(!x)x=mede(d,I,aulasPorDia());if(ESd!==d){ES=new Set();ESd=d}
 const m=base(x,T),V=leitura(x,m,T),tem=x.tot>=60||x.ab>=300;
 app.innerHTML=`<h1>Análise</h1><div class="an">${topo(x,T,m)}${planoDe(d,x)}${fita(x)}${tem?`<div class="an-2">${lista(V.bom,'O que foi bom','certo','bom')}${lista(V.ruim,'O que atrapalhou','errado','ruim')}</div>`:''}
 <div class="an-2 an-c"><div>${cartaoSe(x,m,T)}${compara(x,m)}</div>${brain(x)}</div>${padroes(T)}${antes(x)}</div>`;
 const t=document.querySelector('.an-tt');if(t&&t.value)t.style.height=Math.max(84,t.scrollHeight+2)+'px'}
/* o plano de hoje também aparece no cartão de horas do Painel */
function noPainel(){const c=document.getElementById('painelHoras'),p=(RF()[mais(hoje(),-1)]||{}).pl;if(!c||!p||!p.length||c.querySelector('.an-pl'))return;const I=K.indice(),t=document.createElement('div');t.innerHTML=planoDe(hoje(),mede(hoje(),I,{}));const e=t.firstElementChild;if(e){e.classList.remove('card');const q=c.querySelector('.hr-p-cr,.hr-p-go');q?c.insertBefore(e,q):c.appendChild(e)}}
window.EXTRA=window.EXTRA||{};EXTRA.analise=pagina;
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);try{if(page==='inicio')noPainel()}catch(e){console.error(e)}return o};
/* resumo do dia em dados, para o computador guardar */
window.__anResumo=d=>{const I=K.indice(),T=hist(I),x=T.find(y=>y.d===(d||hoje()))||mede(d||hoje(),I,{}),m=base(x,T),v=leitura(x,m,T);return{d:x.d,liquido:Math.round(x.tot),aberto:Math.round(x.ab),meta:x.m,comeco:x.ini===null?'':f5(x.ini),fim:x.fim===null?'':f5(x.fim),foco:x.foco*5,aulas:x.aulas,questoes:x.nq,certas:x.cq,descanso:Math.round(x.desc),blocos:x.B.map(b=>[f5(b.a),f5(b.b),Math.round(b.s/60)]),materias:Object.fromEntries(x.M.map(([c,s])=>[MN[c],Math.round(s/60)])),bom:v.bom.map(i=>(i.n+' '+i.t).trim()),ruim:v.ruim.map(i=>(i.n+' '+i.t).trim()),media:m?Math.round(m.tot):null}};

const st=document.createElement('style');st.textContent=`
.an{display:flex;flex-direction:column;gap:14px}.an .card{margin:0}.an h2{margin:0 0 12px;font-size:18px}.an h3{margin:18px 0 8px;font-size:14px;font-weight:650;color:var(--mut)}
.an-topo{display:grid;grid-template-columns:auto minmax(0,1fr);gap:20px 44px;align-items:end}
.an-nav{display:flex;align-items:center;gap:8px}.an-nav>div{min-width:8.4em;text-align:center;line-height:1.25}.an-nav b{display:block;font-size:16px}.an-nav small{font-size:13px;color:var(--mut)}
:root .an-nav .b{min-width:44px;min-height:44px;padding:0;font-size:22px;line-height:1}.an-nav .b:disabled{opacity:.3}
.an-big{font-weight:750;font-size:56px;line-height:1;letter-spacing:-.03em;margin:16px 0 8px;font-variant-numeric:tabular-nums}.an-de{margin:0;font-size:15px;color:var(--mut)}.an-de b{color:var(--ink)}
.an-dias{position:relative;display:grid;grid-template-columns:repeat(14,minmax(0,1fr));height:148px;padding-right:34px}
.an-dias button{display:flex;flex-direction:column;border:0;background:none;padding:0;cursor:pointer;min-width:0;border-radius:8px;color:var(--mut)}
.an-dias button>span{position:relative;flex:1;margin:0 14%}.an-dias button i{position:absolute;left:0;right:0;bottom:0;border-radius:4px 4px 0 0}.an-dias .a{background:var(--line)}.an-dias .b2{background:color-mix(in srgb,var(--acc) 48%,var(--card))}
.an-dias .on .b2,.an-dias button:hover .b2{background:var(--acc)}.an-dias em{height:20px;font:600 12px/20px var(--ui);text-align:center}.an-dias .on em{color:var(--acc);font-weight:750}
.an-dias button:focus-visible{outline:2px solid var(--acc);outline-offset:1px}
.an-mt{position:absolute;left:0;right:0;border-top:2px dashed var(--gold);pointer-events:none;z-index:1}.an-mt em{position:absolute;right:0;top:-9px;height:auto!important;padding-left:6px;background:var(--card);font:650 12px/16px var(--ui)!important;color:var(--mut)}
.an-g{position:relative;height:150px;padding-top:26px;cursor:crosshair;touch-action:pan-y;-webkit-user-select:none;user-select:none;border-radius:6px}.an-g:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.an-g svg{display:block;width:100%;height:100%;overflow:visible;border-bottom:1px solid var(--mut)}.an-gr{stroke:var(--line);stroke-width:1;vector-effect:non-scaling-stroke;fill:none}.an-par{fill:color-mix(in srgb,var(--mut) 34%,var(--card))}
.an-mel{position:absolute;top:18px;height:7px;border:2px solid var(--gold);border-bottom:0;border-radius:3px 3px 0 0;pointer-events:none}.an-mel b{position:absolute;bottom:7px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:12.5px;line-height:1}.an-mel.e b{left:0;transform:none}.an-mel.d b{left:auto;right:0;transform:none}
.an-vz{position:absolute;top:26px;bottom:0;display:grid;place-content:center;text-align:center;font-size:12.5px;line-height:1.35;color:var(--mut);pointer-events:none;overflow:hidden}
.an-vz>span{padding:3px 7px;background:var(--card)}
.an-cu{position:absolute;top:26px;bottom:0;width:1px;background:var(--ink);pointer-events:none}.an-cu[hidden]{display:none}
.an-x{position:relative;height:20px;margin-top:4px;font-size:12px;color:var(--mut)}.an-x span{position:absolute;transform:translateX(-50%)}.an-x span:first-child{transform:none}.an-x span:last-child:not(:first-child){transform:translateX(-100%)}
.an-tx{display:flex;flex-wrap:wrap;gap:4px 18px;min-height:22px;margin:10px 0 0;font-size:14px}.an-tx span{display:inline-flex;align-items:center;gap:7px}.an-tx i{width:10px;height:10px;border-radius:3px}.an-tx .an-pi{background:color-mix(in srgb,var(--mut) 34%,var(--card))}
.an-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.an-c{align-items:start}.an-c>div{display:flex;flex-direction:column;gap:14px;min-width:0}
.an-l ul,.an-pl ul,.an-pp{list-style:none;margin:0;padding:0}.an-l li{display:flex;gap:10px;padding:9px 0;font-size:15.5px;line-height:1.4;border-top:1px solid var(--line)}.an-l li:first-child{border-top:0;padding-top:0}.an-l li:last-child{padding-bottom:0}.an-l li>:first-child{flex:none;margin-top:2px}
.an-l.bom li>:first-child{color:var(--ok)}.an-l.ruim li>:first-child{color:var(--bad)}.an-l b{font-weight:700}.an-l .sub{margin:0}
.an-pl h2 small{font-weight:600;font-size:14px;color:var(--mut);margin-left:6px}.an-pl ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:2px 20px}.an-pl li{display:flex;align-items:center;gap:10px;min-height:40px;font-size:15px}.an-pl em{margin-left:auto;font-style:normal;font-weight:650;font-size:13.5px;color:var(--mut)}
.an-ck{flex:none;display:grid;place-items:center;width:24px;height:24px;padding:0;box-sizing:border-box;border:2px solid var(--line);border-radius:7px;background:var(--card);color:var(--mut);font-style:normal}button.an-ck{cursor:pointer;position:relative;border-color:var(--mut)}button.an-ck::after{content:'';position:absolute;inset:-10px}.an-pl .ok .an-ck{background:var(--ok);border-color:var(--ok);color:var(--card)}.an-pl .nao i.an-ck{color:var(--bad);border-color:var(--bad)}.an-ck svg{width:15px;height:15px}
#painelHoras .an-pl{margin:14px 0 4px;padding-top:12px;border-top:1px solid var(--line)}#painelHoras .an-pl h2{font-size:15px;margin:0 0 4px}
.an-bar{position:relative;display:flex;height:22px;border-radius:7px;background:var(--hov);box-shadow:inset 0 0 0 1px var(--line)}.an-bar i{background:var(--acc);border-radius:7px 0 0 7px;transition:width .25s}.an-bar i.g{border-radius:0 7px 7px 0;background:repeating-linear-gradient(-45deg,var(--acc) 0 4px,color-mix(in srgb,var(--acc) 45%,var(--card)) 4px 8px)}.an-bar u{position:absolute;top:-5px;bottom:-5px;width:0;border-left:3px solid var(--gold)}
.an-r{margin:10px 0 14px;color:var(--mut);font-size:15px}.an-r b{font-size:24px;color:var(--ink);margin-right:6px;letter-spacing:-.01em}.an-r svg{color:var(--ok)}
.an-op{display:flex;flex-direction:column;gap:6px}.an-op button{display:flex;align-items:center;gap:12px;min-height:46px;padding:8px 14px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:600 15px/1.25 var(--ui);text-align:left;cursor:pointer}.an-op em{margin-left:auto;font-style:normal;font-weight:650;color:var(--mut);white-space:nowrap}.an-op button:hover{background:var(--hov)}.an-op .on{border-color:var(--acc);background:var(--acc2);box-shadow:inset 0 0 0 1px var(--acc)}.an-op .on em{color:var(--acc)}.an-op button:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.an-pp li{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;font-size:15px;border-bottom:1px solid var(--line)}:root .an-pp .b{min-width:40px;min-height:40px;padding:0;border:0;background:none;font-size:20px;color:var(--mut)}
.an-nv{display:flex;gap:8px;margin-top:8px}.an-nv input,.an-in{flex:1;min-width:0;min-height:44px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:500 16px/1.3 var(--ui)}.an-in{flex:0 1 170px;border-radius:999px}
.an-esc{display:grid;gap:10px}.an-es{display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:600;font-size:15px}.an-es>div{display:flex;gap:6px}.an-es button{width:44px;height:40px;padding:0;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--mut);font:650 15px/1 var(--ui);cursor:pointer}.an-es button:hover{background:var(--hov)}.an-es button[aria-checked=true]{background:var(--acc);border-color:var(--acc);color:var(--onacc)}.an-es button:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.an-so{align-items:center}.an-so b{width:144px;text-align:center;font-size:16px}
.an-ch{display:flex;flex-wrap:wrap;gap:7px}.an-ch.ruim .chip.on{background:var(--bad);border-color:var(--bad);color:var(--card)}.an-ch.bom .chip.on{background:var(--ok);border-color:var(--ok);color:var(--card)}.an-mais{font-weight:700;min-width:44px;justify-content:center}
.an-tt{display:block;width:100%;box-sizing:border-box;min-height:84px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:400 16px/1.5 var(--ui);resize:none;overflow:hidden}.an-tt:focus,.an-nv input:focus,.an-in:focus{outline:2px solid var(--acc);outline-offset:1px}
.an-co table{width:100%;border-collapse:collapse;font-size:15px}.an-co th{padding:0 0 6px;border:0;background:none;text-align:right;font-size:13px;font-weight:600;color:var(--mut)}.an-co td{padding:8px 0;border:0;border-top:1px solid var(--line);text-align:right;font-variant-numeric:tabular-nums}.an-co td:first-child{text-align:left}.an-co td:last-child{color:var(--mut);width:28%}.an-co i{font-style:normal;font-size:12px;margin-left:6px}.an-co .ok,.an-pf .ok{color:var(--ok)}.an-co .nao,.an-pf .nao{color:var(--bad)}
.an-pg{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px 34px}.an-pf p{display:flex;justify-content:space-between;gap:10px;margin:0 0 6px;font-size:15px}.an-pf em{font-style:normal;font-weight:700;white-space:nowrap}
.an-pb{display:grid;grid-template-columns:32px minmax(0,1fr) 48px 50px;gap:8px;align-items:center;font-size:13px;line-height:1.7}.an-pb span,.an-pb small{color:var(--mut);font-size:13px}.an-pb small{text-align:right;white-space:nowrap}.an-pb b{text-align:right;font-variant-numeric:tabular-nums}.an-pb u{height:12px;text-decoration:none}.an-pb u i{display:block;height:100%;min-width:3px;border-radius:0 4px 4px 0;background:var(--acc)}.an-pb.s u i{background:color-mix(in srgb,var(--mut) 45%,var(--card))}
.an-an .card{margin:10px 0 0}.an-an p{margin:6px 0 0}.an-ad{display:flex;align-items:center;gap:12px;margin:0!important}.an-ad span{color:var(--mut)}
@media(max-width:860px){.an-2{grid-template-columns:minmax(0,1fr)}.an-c>div{display:contents}.an-se{order:1}.an-br{order:2}.an-co{order:3}.an-topo{grid-template-columns:minmax(0,1fr)}.an-n{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 24px;align-items:center}.an-nav{grid-row:1/3}.an-big{margin:0 0 4px;font-size:46px}}
@media(max-width:560px){.an-n{grid-template-columns:minmax(0,1fr)}.an-nav{grid-row:auto;justify-content:space-between}.an-big{margin:14px 0 6px}.an-dias{height:128px}.an-dias button>span{margin:0 10%}.an-g{height:128px}.an-es button{width:40px}.an-so b{width:128px}}
@media(prefers-reduced-motion:reduce){.an-bar i{transition:none}}`;document.head.appendChild(st);
})();
