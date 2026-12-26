/* Simulado de São Luís: a prova do edital 01/2026 (Verbena/UFG), com 40 questões e pesos por matéria */
(function(){
const MT=[['LP','Língua Portuguesa',10,3,'#2f6fb0'],['RL','Raciocínio Lógico',5,1,'#8a4fb5'],['GO','Goiás e São Luís',5,2,'#2c8a4b'],['IN','Informática',5,1,'#0f8a99'],['LG','Legislação',5,2,'#b7791f'],['TR','Fiscal de Tributos',10,4,'#c2453a']],
 MM=Object.fromEntries(MT.map(m=>[m[0],m])),COD={LP:'LP',RL:'RL',GO:'GE',IN:'IN',LG:'DI',TR:'DI'},L='ABCD',B=window.__slB,H4=4*3600;
/* banco: as questões daqui e as do Treino de Português, no mesmo formato */
const Q=new Map();B.Q.forEach((q,i)=>Q.set('s'+i,q));(window.__tpQ||[]).forEach((q,i)=>Q.set('t'+i,['LP',q[0],q[1],q[2],q[3]]));
/* a prova em andamento fica neste aparelho; o que já foi feito vai junto com o progresso para os outros */
let AT=null;const KA='itin_ss_at';try{AT=JSON.parse(localStorage.getItem(KA)||'null')}catch(e){}
const D=()=>({get v(){return S.sslv=S.sslv||{}},get h(){S.sslh=S.sslh||[];return S.sslh.sort((a,b)=>a.d-b.d)},get at(){return AT},set at(x){AT=x;guarda()}});
const guarda=()=>{try{AT?localStorage.setItem(KA,JSON.stringify(AT)):localStorage.removeItem(KA)}catch(e){}};
const mistura=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* primeiro as que nunca viu, depois as que errou, por fim as que já acertou */
const fila=ids=>{const v=D().v,n=i=>v[i]==null?0:v[i]?2:1;return mistura(ids.slice()).sort((a,b)=>n(a)-n(b))};
const da=m=>[...Q.keys()].filter(i=>Q.get(i)[0]===m);
/* sem repetir assunto enquanto houver outro */
function tira(ids,n){const f=fila(ids),o=[],as=new Map();while(o.length<n&&f.length){let k=0,mn=1e9;f.slice(0,60).forEach((i,x)=>{const c=as.get(Q.get(i)[1])||0;if(c<mn){mn=c;k=x}});const i=f.splice(k,1)[0];as.set(Q.get(i)[1],(as.get(Q.get(i)[1])||0)+1);o.push(i)}return o}
const juntaTx=l=>{const c=l.filter(i=>Q.get(i)[5]).sort((a,b)=>Q.get(a)[5]<Q.get(b)[5]?-1:1);return[...c,...l.filter(i=>!Q.get(i)[5])]};
function prova(){const lp=da('LP'),tx=lp.filter(i=>Q.get(i)[5]),ks=[...new Set(tx.map(i=>Q.get(i)[5]))],kt=ks[Math.floor(Math.random()*ks.length)];
 const a=[...tx.filter(i=>Q.get(i)[5]===kt).slice(0,4)],r=tira(lp.filter(i=>!Q.get(i)[5]&&i[0]==='s'),2);const g=tira(lp.filter(i=>i[0]==='t'),10-a.length-r.length);
 return[...juntaTx([...a,...mistura([...r,...g])]),...MT.slice(1).flatMap(m=>tira(da(m[0]),m[2]))]}
function comeca(ids,tipo,op){D().at={ids,o:ids.map(()=>mistura([0,1,2,3])),r:{},t:{},mk:{},i:0,tipo,ini:Date.now(),lim:op&&op.lim||0,ja:!!(op&&op.ja)};render();scrollTo(0,0)}
window.__ss={
 prova:()=>comeca(prova(),'Prova completa',{lim:H4}),
 rapido:()=>comeca(juntaTx(mistura(MT.flatMap((m,k)=>tira(da(m[0]),k===0||k===5?3:1)))),'Treino rápido',{ja:1}),
 mat:m=>comeca(juntaTx(tira(da(m),10)),MM[m][1],{ja:1}),
 erros:()=>{const e=Object.keys(D().v).filter(i=>D().v[i]===0&&Q.has(i));if(e.length)comeca(juntaTx(mistura(e).slice(0,20)),'Só as erradas',{ja:1})},
 vai:n=>{const a=D().at;a.i=Math.max(0,Math.min(a.ids.length-1,n));guarda();render();const c=document.querySelector('.ss-q');if(c&&c.getBoundingClientRect().top<0)c.scrollIntoView({block:'start'})},
 resp:o=>{const a=D().at,i=a.i;if(a.ja&&a.r[i]!=null)return;a.r[i]=o;if(!a.t[i])a.t[i]=Date.now();guarda();if(a.ja){conta(a,i);save()}render()},
 marca:()=>{const a=D().at;a.mk[a.i]=a.mk[a.i]?0:1;guarda();render()},
 entrega(ja){const a=D().at,f=a.ids.length-Object.keys(a.r).length;if(!ja&&f){pede=1;render();const e=document.querySelector('.ss-fim');if(e)e.scrollIntoView({block:'center',behavior:'smooth'});return}fecha()},
 volta:()=>{pede=0;const a=D().at;a.i=Math.max(0,a.ids.findIndex((x,i)=>a.r[i]==null));guarda();render()},
 sai:()=>{pede=0;D().at=null;ver=null;render();scrollTo(0,0)},
 /* para o Painel: o que já foi feito e o que está em andamento */
 estado(){const d=D(),a=d.at,v=d.v;return{anda:a?{t:a.tipo,i:a.i+1,n:a.ids.length,f:Object.keys(a.r).length}:null,erros:Object.keys(v).filter(i=>v[i]===0&&Q.has(i)).length,mats:MT.map(m=>{const l=da(m[0]),f=l.filter(i=>v[i]!=null);return{k:m[0],nome:m[1],pt:m[2]*m[3],n:l.length,f:f.length,c:f.filter(i=>v[i]).length}}),prova:d.h.filter(h=>h.mx===100).map(h=>h.d).pop()||null,fim:d.h.slice(-12).map(h=>({d:h.d,t:h.tipo,m:(MT.find(m=>m[1]===h.tipo)||[])[0]}))}},
 abre:k=>{ver=k;fil='err';render();scrollTo(0,0)},fil:k=>{fil=k;render()},fecha:()=>{ver=null;render();scrollTo(0,0)},Q};
let pede=0,ver=null,fil='err',tk=0;
function conta(a,i){const id=a.ids[i],q=Q.get(id),ok=a.r[i]===0?1:0;D().v[id]=ok;S.hist.push([a.t[i]||Date.now(),ok,COD[q[0]]]);if(!S.dias.includes(hoje()))S.dias.push(hoje())}
function fecha(){const a=D().at;pede=0;if(!a)return;if(!a.ja)a.ids.forEach((x,i)=>{if(a.r[i]!=null)conta(a,i)});
 const p={};let pt=0,mx=0;a.ids.forEach((id,i)=>{const m=Q.get(id)[0],w=MM[m][3],k=p[m]=p[m]||[0,0];k[1]++;mx+=w;if(a.r[i]===0){k[0]++;pt+=w}});
 D().h.push({d:Date.now(),tipo:a.tipo,n:a.ids.length,c:a.ids.filter((x,i)=>a.r[i]===0).length,pt,mx,p,s:Math.round((Date.now()-a.ini)/1000),ids:a.ids,r:a.r,o:a.o});
 D().at=null;save();ver=D().h[D().h.length-1].d;fil='err';render();scrollTo(0,0)}
const st=document.createElement('style');st.textContent=`
.ss-go{display:grid;grid-template-columns:1.5fr 1fr;gap:14px;margin:0 0 26px}
.ss-p{position:relative;overflow:hidden;border:0;border-radius:18px;padding:22px 24px;text-align:left;cursor:pointer;font:inherit;color:#fff;background:#14304a;min-height:190px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px}
.ss-p b{font:750 clamp(23px,3.2vw,31px)/1.1 var(--ui)}.ss-p small{font-size:15.5px;color:#cfdde8}
.ss-p svg{position:absolute;right:18px;top:16px;width:min(48%,230px);height:auto}
.ss-p .ss-bt{align-self:flex-start;margin-top:12px;background:#ffd24a;color:#241b00;font-weight:750;border-radius:999px;padding:12px 22px}
.ss-p.r{background:#0d6b57}.ss-p.r small{color:#cfeae2}.ss-p:focus-visible,.ss-m:focus-visible,.ss-al:focus-visible{outline:3px solid var(--acc);outline-offset:3px}
.ss-ms{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:10px;margin:0 0 26px}
.ss-m{display:flex;align-items:center;gap:14px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);padding:13px 15px;font:inherit;text-align:left;cursor:pointer;min-height:68px}
.ss-m:hover{border-color:var(--c)}.ss-m b{display:block;font-size:16.5px}.ss-m small{color:var(--mut);font-size:14px}
.ss-an{flex:none;width:44px;height:44px;border-radius:50%;background:conic-gradient(var(--c) var(--v),var(--line) 0);display:grid;place-items:center}.ss-an i{width:32px;height:32px;border-radius:50%;background:var(--card);display:grid;place-items:center;font:700 12.5px var(--ui);font-style:normal}
.ss-top{position:sticky;top:0;z-index:5;background:var(--bg);padding:10px 0 12px;margin:0 0 6px}
.ss-l1{display:flex;align-items:center;gap:12px;margin:0 0 9px}.ss-l1 b{font-size:17px}.ss-l1 .ss-t{margin-left:auto;font:700 18px var(--ui);font-variant-numeric:tabular-nums}.ss-t.fim{color:#c2453a}
.ss-g{display:flex;gap:4px}.ss-g button{flex:1;min-width:0;height:30px;border:0;padding:10px 0;background:none;cursor:pointer}.ss-g i{display:block;height:10px;border-radius:5px;background:var(--line)}
.ss-g .f i{background:var(--c)}.ss-g .ok i{background:#1f9d57}.ss-g .no i{background:#d1443a}.ss-g .m i{box-shadow:0 0 0 2px #ffb300}.ss-g .on i{height:16px;margin-top:-3px;outline:2px solid var(--ink)}
.ss-q{scroll-margin-top:90px;max-width:820px}.ss-as{display:inline-block;padding:5px 12px;border-radius:999px;background:var(--c);color:#fff;font:650 14px var(--ui);margin:6px 0 12px}
.ss-tx{border-left:4px solid var(--c);padding:4px 0 4px 18px;margin:0 0 18px;font-size:17.5px;line-height:1.65}.ss-tx p{margin:0}
.ss-e{font-size:19.5px;line-height:1.5;font-weight:600;margin:0 0 16px}
.ss-al{display:flex;gap:14px;align-items:center;width:100%;text-align:left;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font:inherit;font-size:17.5px;line-height:1.4;padding:13px 15px;margin:0 0 10px;min-height:58px;cursor:pointer;transition:transform .12s,border-color .12s}
.ss-al:active{transform:scale(.985)}.ss-al i{flex:none;width:32px;height:32px;border-radius:50%;border:2px solid currentColor;display:grid;place-items:center;font:700 15px var(--ui)}
.ss-al.on{border-color:var(--c)}.ss-al.on i{background:var(--c);border-color:var(--c);color:#fff}.ss-al.ok{border-color:#1f9d57;background:rgba(31,157,87,.13)}.ss-al.ok i{background:#1f9d57;border-color:#1f9d57;color:#fff}.ss-al.no{border-color:#d1443a;background:rgba(209,68,58,.12)}.ss-al.no i{background:#d1443a;border-color:#d1443a;color:#fff}.ss-al:disabled{cursor:default;opacity:1}
.ss-x{border-radius:14px;padding:14px 18px;margin:4px 0 14px;font-size:17px;line-height:1.55;background:var(--hov)}.ss-x.pop{animation:ssx .25s ease-out}@keyframes ssx{from{transform:translateY(8px);opacity:0}}
.ss-n{display:flex;gap:10px;margin:16px 0 40px}.ss-n .b{min-height:52px;font-size:16.5px;padding:0 18px}.ss-n .p{flex:1}
.ss-r{display:grid;grid-template-columns:auto 1fr;gap:26px;align-items:center;margin:0 0 20px}.ss-nt{width:168px;height:168px;border-radius:50%;background:conic-gradient(var(--c) var(--v),var(--line) 0);display:grid;place-items:center}.ss-nt>div{width:134px;height:134px;border-radius:50%;background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center}.ss-nt b{font:800 42px/1 var(--ui)}.ss-nt small{color:var(--mut)}
.ss-b{display:grid;grid-template-columns:minmax(110px,170px) 1fr auto;gap:12px;align-items:center;margin:0 0 9px;font-size:15.5px}.ss-b div{height:12px;border-radius:6px;background:var(--line);overflow:hidden}.ss-b div i{display:block;height:100%;background:var(--c);border-radius:6px}.ss-b span:last-child{font-variant-numeric:tabular-nums;font-weight:650}
.ss-h{display:flex;width:100%;gap:12px;align-items:center;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;text-align:left;padding:13px 4px;min-height:58px;cursor:pointer}.ss-h b:last-child{margin-left:auto;font-size:19px}.ss-h small{display:block;color:var(--mut)}
.ss-fim{border:2px solid #ffb300;border-radius:14px;padding:16px 18px;margin:0 0 14px;max-width:820px}.ss-fim .bar{margin:12px 0 0}
@media(max-width:700px){.ss-go{grid-template-columns:1fr}.ss-p{min-height:164px}.ss-p svg{width:104px;top:auto;bottom:18px}.ss-r{grid-template-columns:1fr;justify-items:center}.ss-r>div:last-child{width:100%}.ss-b{grid-template-columns:104px 1fr auto}.ss-g{gap:2px}.ss-e{font-size:18.5px}}
@media(prefers-reduced-motion:reduce){.ss-x.pop{animation:none}.ss-al{transition:none}}`;document.head.appendChild(st);
const F1='<svg viewBox="0 0 230 130" aria-hidden="true"><g fill="none" stroke="#5f88a8" stroke-width="3">'+[0,1,2,3].map(l=>[0,1,2,3].map(c=>`<circle cx="${62+c*42}" cy="${20+l*30}" r="10"/>`).join('')).join('')+'</g><g fill="#ffd24a"><circle cx="104" cy="20" r="10"/><circle cx="188" cy="50" r="10"/><circle cx="62" cy="80" r="10"/><circle cx="146" cy="110" r="10"/></g></svg>',
 F2='<svg viewBox="0 0 120 90" style="width:112px" aria-hidden="true"><path d="M66 6 30 50h24l-8 34 44-48H64z" fill="#ffd24a"/></svg>';
const hm=s=>{s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s/60)%60,z=x=>String(x).padStart(2,'0');return h?h+':'+z(m)+':'+z(s%60):z(m)+':'+z(s%60)};
const dur=s=>s<60?s+' s':s<3600?Math.round(s/60)+' min':Math.floor(s/3600)+'h'+String(Math.round(s%3600/60)).padStart(2,'0');
function inicio(){const d=D(),er=Object.keys(d.v).filter(i=>d.v[i]===0&&Q.has(i)).length,dias=Math.ceil((new Date(2027,0,24)-Date.now())/864e5);
 app.innerHTML=`<h1>Simulado São Luís</h1>
 <div class="ss-go"><button type="button" class="ss-p" onclick="__ss.prova()">${F1}<b>Prova completa</b><small>40 questões, 4 horas, 100 pontos${dias>0?`<br>Faltam ${dias} dias para a de verdade`:''}</small><span class="ss-bt">Começar</span></button>
 <button type="button" class="ss-p r" onclick="__ss.rapido()">${F2}<b>Treino rápido</b><small>10 questões, corrigidas na hora</small><span class="ss-bt">Começar</span></button></div>
 <h2>Por matéria</h2><div class="ss-ms">${MT.map(m=>{const l=da(m[0]),f=l.filter(i=>d.v[i]!=null),c=f.filter(i=>d.v[i]).length,p=f.length?Math.round(c/f.length*100):0;return`<button type="button" class="ss-m" style="--c:${m[4]}" onclick="__ss.mat('${m[0]}')"><span class="ss-an" style="--v:${p}%"><i>${f.length?p+'%':'0'}</i></span><span><b>${m[1]}</b><small>${f.length} de ${l.length} feitas</small></span></button>`}).join('')}</div>
 ${er?`<button type="button" class="b p" style="min-height:50px;margin:0 0 26px" onclick="__ss.erros()">Refazer ${er===1?'a questão que errei':`as ${er} que errei`}</button>`:''}
 ${d.h.length?`<h2>Resultados</h2>${d.h.map((h,k)=>`<button type="button" class="ss-h" onclick="__ss.abre(${h.d})"><span><b>${esc(h.tipo)}</b><small>${new Date(h.d).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}, ${dur(h.s)}</small></span><b>${h.mx===100?h.pt+' pts':h.c+' de '+h.n}</b></button>`).reverse().join('')}`:''}`}
const alts=(q,o,r,f,cl)=>o.map((x,p)=>`<button type="button" class="ss-al${f?x===0?' ok':x===r?' no':'':x===r?' on':''}" ${f?'disabled':`onclick="__ss.resp(${x})"`}${x===r?' aria-pressed="true"':''}><i>${L[p]}</i><span>${q[3][x]}</span></button>`).join('');
let ulR='';
function corre(a){const n=a.ids.length,i=a.i,q=Q.get(a.ids[i]);if(!q){D().at=null;return inicio()}const m=MM[q[0]],r=a.r[i],f=a.ja&&r!=null,nr=Object.keys(a.r).length,k=a.ini+'.'+i,pop=f&&ulR!==k;if(f)ulR=k;const g=(x,j)=>{const z=a.r[j];return(z==null?'':a.ja?z===0?'ok':'no':'f')+(j===i?' on':'')+(a.mk[j]?' m':'')};
 app.innerHTML=`<h1>${esc(a.tipo)}</h1><div class="ss-top" style="--c:${m[4]}"><div class="ss-l1"><b>${i+1} de ${n}</b><span class="sub" style="margin:0">${nr} ${nr===1?'respondida':'respondidas'}</span><span class="ss-t"></span></div><div class="ss-g">${a.ids.map((x,j)=>`<button type="button" class="${g(x,j)}" style="--c:${MM[Q.get(x)?Q.get(x)[0]:'LP'][4]}" aria-label="Questão ${j+1}" onclick="__ss.vai(${j})"><i></i></button>`).join('')}</div></div>
 ${pede?`<div class="ss-fim" role="alert"><b>${n-nr===1?'Falta 1 questão':`Faltam ${n-nr} questões`} sem resposta.</b><div class="bar"><button type="button" class="b p" onclick="__ss.volta()">Responder</button><button type="button" class="b" onclick="__ss.entrega(1)">Entregar assim</button></div></div>`:''}
 <div class="ss-q" data-mat="${COD[q[0]]}" style="--c:${m[4]}"><span class="ss-as">${m[1]}${a.ja?': '+q[1]:''}</span>${q[5]?`<div class="ss-tx">${B.T[q[5]]}</div>`:''}<p class="ss-e">${q[2]}</p>${alts(q,a.o[i],r,f)}
 ${f?`<div class="ss-x${pop?' pop':''}" role="status"><b>${r===0?'Certo!':'Errado.'}</b> ${q[4]}</div>`:''}
 <div class="ss-n"><button type="button" class="b" ${i?'':'disabled'} onclick="__ss.vai(${i-1})">Anterior</button>${a.ja?'':`<button type="button" class="b" aria-pressed="${!!a.mk[i]}" onclick="__ss.marca()">${a.mk[i]?'Desmarcar':'Rever depois'}</button>`}${i<n-1?`<button type="button" class="b p" onclick="__ss.vai(${i+1})">Próxima</button>`:`<button type="button" class="b p" onclick="__ss.entrega()">Ver resultado</button>`}</div>
 <div class="bar" style="margin:0 0 40px">${i<n-1&&!a.ja?`<button type="button" class="b" onclick="__ss.entrega()">Entregar prova</button>`:''}<button type="button" class="b" onclick="__ss.sai()">Desistir</button></div></div>`;tique()}
function tique(){clearTimeout(tk);const a=D().at,e=document.querySelector('.ss-t');if(!a||!e)return;const s=Math.floor((Date.now()-a.ini)/1000);if(a.lim){const f=a.lim-s;if(f<=0){fecha();return}e.textContent=hm(f);e.classList.toggle('fim',f<600)}else e.textContent=hm(s);tk=setTimeout(tique,1000)}
function result(h){const pc=Math.round(h.pt/h.mx*100),ok=pc>=50,w=h.ids.map((id,i)=>i).filter(i=>Q.has(h.ids[i])&&(fil==='tudo'||h.r[i]!==0)),ne=h.n-h.c;
 app.innerHTML=`<h1>${esc(h.tipo)}</h1><div class="card ss-r"><div class="ss-nt" style="--c:${ok?'#1f9d57':'#d1443a'};--v:${pc}%"><div><b>${h.mx===100?h.pt:h.c}</b><small>${h.mx===100?'de 100 pontos':'de '+h.n}</small></div></div>
 <div><p style="font-size:18px;margin:0 0 14px"><b>${h.mx===100?ok?'Acima do mínimo de 50 pontos.':`Faltaram ${50-h.pt} pontos para o mínimo de 50.`:`${h.c} ${h.c===1?'certa':'certas'} em ${h.n}.`}</b> Tempo: ${dur(h.s)}.</p>
 ${MT.filter(m=>h.p[m[0]]).map(m=>{const[c,n]=h.p[m[0]];return`<div class="ss-b" style="--c:${m[4]}"><span>${m[1]}</span><div><i style="width:${c/n*100}%"></i></div><span>${c}/${n}</span></div>`}).join('')}</div></div>
 <div class="bar" style="margin:0 0 20px"><button type="button" class="b p" onclick="__ss.fecha()">Fazer outro</button>${ne?`<button type="button" class="b" onclick="__ss.erros()">Refazer as que errei</button>`:''}</div>
 <div class="chips" style="margin:0 0 14px">${[['err',`Erradas <span class="chip-n">${ne}</span>`],['tudo',`Todas <span class="chip-n">${h.n}</span>`]].map(([k,t])=>`<button type="button" class="chip${fil===k?' on':''}" aria-pressed="${fil===k}" onclick="__ss.fil('${k}')">${t}</button>`).join('')}</div>
 ${w.map(i=>{const q=Q.get(h.ids[i]),m=MM[q[0]];return`<div class="ss-q" style="--c:${m[4]};margin:0 0 30px"><span class="ss-as">${i+1}. ${m[1]}: ${q[1]}</span>${q[5]?`<details class="ss-tx"><summary>Texto</summary>${B.T[q[5]]}</details>`:''}<p class="ss-e">${q[2]}</p>${alts(q,h.o[i],h.r[i],1)}<div class="ss-x">${h.r[i]==null?'<b>Em branco.</b> ':''}${q[4]}</div></div>`}).join('')||'<p class="sub">Nenhuma errada.</p>'}`}
function pagina(){const d=D();if(d.at)return corre(d.at);const h=ver!=null&&d.h.find(x=>x.d===ver);if(h)return result(h);inicio()}
window.EXTRA=Object.assign(window.EXTRA||{},{simsl:pagina});
})();
