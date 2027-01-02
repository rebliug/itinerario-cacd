/* Menu unificado: páginas do mesmo assunto viram um item só no menu, com abas no alto da página.
   Nenhuma página some: o botão de cada uma continua no menu, só que escondido (as abas do celular e o título usam ele). */
(function(){
const GR=[
 {t:'Questões',ic:'questoes',p:[['simsl','São Luís'],['simulado','CACD'],['inst','Instituto'],['erros','Revisão'],['flash','Flashcards'],['discursivas','Redação']],x:{slmb:'simsl',questoes:'simulado',deslizar:'simulado',salvas:'erros'}},
 {t:'Wiki',ic:'glossario',p:[['wiki','Wiki']],x:{vespera:'wiki',glossario:'wiki'}},
 {t:'Agenda e listas',ic:'agenda',p:[['agenda','Agenda'],['lista','Lista de estudos'],['trilha','Trilha']]},
 {t:'Desempenho',ic:'grafico',p:[['desempenho','Desempenho'],['mapa','Mapa de calor']]},
 {t:'Horas e análise',ic:'horas',p:[['horas','Horas'],['analise','Análise']]},
 {t:'Aulas',ic:'aula',p:[['aulas','Minhas aulas'],['aovivo','Ao vivo']]},
 {t:'Documentos e PDFs',ic:'docs',p:[['materiais','Materiais em PDF'],['documentos','Documentos'],['provas','Provas e editais']]}];
const st=document.createElement('style');st.textContent=`aside button[hidden],aside .grp[hidden]{display:none}
aside button.on-grupo{background:rgba(255,255,255,.1);color:#fff;font-weight:650;box-shadow:inset 3px 0 0 var(--ipe)}
.sub-abas{display:flex;gap:4px;margin:0 0 20px;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
.sub-abas::-webkit-scrollbar{display:none}
.sub-abas button{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:8px 12px;border:0;border-bottom:3px solid transparent;border-radius:0;background:none;color:var(--mut);font:600 15px/1.2 var(--ui);cursor:pointer;white-space:nowrap}
.sub-abas button:hover{color:var(--ink);background:var(--hov)}
.sub-abas button[aria-current]{color:var(--acc);border-bottom-color:var(--acc)}
.sub-abas button:focus-visible{outline:3px solid var(--acc);outline-offset:-3px}
.sub-abas i{font-style:normal;font-size:12px;font-weight:700;padding:1px 7px;border-radius:999px;background:var(--ipe);color:#2a1f00}
@media(max-width:760px){.sub-abas{margin:-6px -14px 14px;padding:0 6px}.sub-abas button{min-height:44px;padding:8px 11px;font-size:14.5px}}
/* a aba já diz onde você está: o título repetido some da tela (continua lá para leitor de tela) */
#app:has(>.sub-abas)>h1:not(.sala-t),#app:has(>.sub-abas) .dz>h1{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`;document.head.appendChild(st);
/* página principal do grupo de cada página (para a aba de baixo) */
/* página que mora dentro de outra: o modo deslizar fica nas questões e as salvas ficam na revisão */
const dono=p=>{for(const g of GR)if(g.x&&g.x[p])return g.x[p];return p};
window.__grupoDe=p=>{p=dono(p);const g=GR.find(g=>g.p.some(([k])=>k===p));return g?g.p[0][0]:''};
const idDe=b=>((b.getAttribute('onclick')||'').match(/go\('(\w+)'/)||[])[1];
const NC={alarme:'Alarme',simsl:'Questões',simulado:'Questões',agenda:'Agenda',materiais:'PDFs',documentos:'PDFs',provas:'Provas',horas:'Horas',analise:'Análise',desempenho:'Números',teste:'Nota',cpa:'CPA',hub:'CPA',ssol:'Solidário',wiki:'Wiki',baixadas:'Downloads',meuhd:'Meu HD'};
let TEM={},NUM={};
function agrupa(){const sd=document.getElementById('side');if(!sd)return;TEM={};NUM={};
 sd.querySelectorAll('button').forEach(b=>{const k=idDe(b);if(!k||b.closest('.logo'))return;TEM[k]=b;const n=b.querySelector('.badge');if(n)NUM[k]=n.textContent});
 for(const g of GR){const L=g.p.filter(([k])=>TEM[k]);if(L.length<2&&!(g.x&&L.length))continue;const cab=TEM[L[0][0]];
  L.slice(1).forEach(([k])=>{TEM[k].hidden=true});for(const k in g.x||{})if(TEM[k])TEM[k].hidden=true;
  const soma=L.reduce((s,[k])=>s+(+NUM[k]||0),0);
  cab.innerHTML=`<span class="ic" style="--ic:${window.__corPg?__corPg(L[0][0]):''}">${__ico(g.ic)}</span>${g.t}${soma?`<span class="badge">${soma}</span>`:''}`;
  if(L.some(([k])=>k===dono(page))){cab.classList.add('on-grupo');cab.setAttribute('aria-current','page')}}
 /* nome curto, para a faixa estreita do tablet em pé */
 for(const k in TEM){const c=TEM[k].cloneNode(true);c.querySelectorAll('.ic,.badge').forEach(x=>x.remove());const t=c.textContent.trim();TEM[k].dataset.c=NC[k]||t.split(' ')[0];if(!TEM[k].title)TEM[k].title=t}
 /* título de seção que ficou sem nenhum item visível */
 sd.querySelectorAll('.grp').forEach(h=>{let v=false;for(let e=h.nextElementSibling;e&&e.tagName==='BUTTON';e=e.nextElementSibling)if(!e.hidden)v=true;h.hidden=!v})}
/* dentro de um simulado, de uma rodada, de um curso ou de um documento aberto as abas saem da frente */
function ocupado(){try{if(page==='simulado')return !!(SIM&&!SIM.fim&&document.getElementById('tm'));
 if(page==='deslizar')return !document.querySelector('#app .dz-ini');
 if(page==='aulas')return AC!==null;
 if(page==='glossario')return !document.querySelector('#app .gl-f');
 if(page==='documentos'){const h=document.querySelector('#app h1');return !h||h.textContent.trim()!=='Documentos'}}catch(e){}return false}
function abas(){const app=document.getElementById('app'),pg=dono(page),at=app.querySelector(':scope > .sub-abas'),g=GR.find(g=>g.p.some(([k])=>k===(pg==='baixadas'?'aulas':pg))),L=g?g.p.filter(([k])=>TEM[k]):[];
 /* Downloads também é aba das Aulas (e continua no menu) */
 if(g&&g.t==='Aulas'&&TEM.baixadas)L.push(['baixadas','📥 Downloads']);
 if(L.length<2||ocupado()){if(at){at.remove();mede()}return}
 if(at&&at.dataset.p===page&&at===app.firstElementChild)return;if(at)at.remove();
 const n=document.createElement('nav');n.className='sub-abas';n.dataset.p=page;n.setAttribute('aria-label',g.t);
 n.innerHTML=L.map(([k,t])=>`<button type="button" data-k="${k}"${k===pg?' aria-current="page"':''}>${t}${NUM[k]?`<i>${NUM[k]}</i>`:''}</button>`).join('');
 n.onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.k!==page)go(b.dataset.k)};
 app.prepend(n);const c=n.querySelector('[aria-current]');if(c&&n.scrollWidth>n.clientWidth)n.scrollLeft=Math.max(0,c.offsetLeft-n.clientWidth/2+c.offsetWidth/2);mede()}
/* os azulejos da faixa começam depois da última aba, para nenhum nome ficar em cima do desenho */
function mede(){const n=document.querySelector('#app>.sub-abas'),b=n&&n.lastElementChild;document.documentElement.style.setProperty('--ab',b?Math.round(Math.min(b.getBoundingClientRect().right,n.getBoundingClientRect().right)+12)+'px':'0px')}
addEventListener('resize',mede);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mede);
/* trocar de página não refaz o menu: só muda qual item fica aceso. Ele é refeito quando os números ou as provas escolhidas mudam */
let sigM='',sigP='';const s0=window.side;
const assina=()=>{return(window.__errosN?__errosN():0)+'|'+fcDue().length+'|'+JSON.stringify(S.fontes||{})};
function acende(){const sd=document.getElementById('side');sd.querySelectorAll('button.on,button.on-grupo').forEach(b=>{b.classList.remove('on','on-grupo');b.removeAttribute('aria-current')});
 const b=TEM[page];if(b)b.classList.add('on');for(const g of GR){const L=g.p.filter(([k])=>TEM[k]);if((L.length>1||g.x&&L.length)&&L.some(([k])=>k===dono(page))){const c=TEM[L[0][0]];c.classList.add('on-grupo');c.setAttribute('aria-current','page')}}
 window.__visPag&&__visPag()}
window.side=function(){if(window.__arranque)return;const sg=assina(),sd=document.getElementById('side');
 if(sg===sigM&&sd.firstElementChild&&TEM.inicio&&TEM.inicio.isConnected){if(page!==sigP){sigP=page;acende()}return}
 const r=s0.apply(this,arguments);try{agrupa()}catch(e){console.error(e)}sigM=sg;sigP=page;return r};
/* várias telas redesenham a página por conta própria: as abas voltam sozinhas */
new MutationObserver(()=>{try{abas()}catch(e){}}).observe(document.getElementById('app'),{childList:true});
})();

/* menu lateral cabe inteiro na tela, sem rolar: primeiro aperta os espaços entre os itens e só depois diminui tudo por igual (até 82%, para a letra não ficar miúda);
   se nem assim couber, rola. O resultado fica guardado por tamanho de janela, para a próxima abertura já começar certa sem medir de novo */
(function(){const sd=document.getElementById('side');if(!sd||window.__soLe)return;
 const st=document.createElement('style');st.textContent='aside#side>*{zoom:var(--sk,1)}aside#side.cabe{overflow:hidden;scrollbar-width:none}aside#side.cabe::-webkit-scrollbar{display:none}aside#side.aperta button{padding-top:5px;padding-bottom:5px;margin-top:0;margin-bottom:0}aside#side.aperta .grp{margin-top:9px;margin-bottom:2px}';document.head.appendChild(st);
 const MIN=.82;let fila=0,ob=null,MEM={};try{MEM=JSON.parse(localStorage.getItem('itin_menu_sk2')||'{}')||{}}catch(e){}
 const poe=v=>{const[k,a]=String(v).split('|');sd.style.setProperty('--sk',k);sd.classList.toggle('aperta',a==='a')},cabe=()=>sd.scrollHeight<=sd.clientHeight+1,jan=()=>innerWidth+'x'+innerHeight+'|*';
 /* já começa no tamanho da última vez, antes de a tela ser desenhada */
 if(MEM[jan()])poe(MEM[jan()]);
 const ajusta=()=>{fila=0;if(ob)ob.disconnect();
  try{const ch=innerWidth+'x'+innerHeight+'|'+sd.querySelectorAll('button:not([hidden])').length+'|'+document.body.className.replace(/\baperta\b/,'');let gk=MEM[ch],c;
   /* mesma janela e mesmo menu: usa o que já tinha dado certo e só confere (e testa um pouco maior, caso agora caiba) */
   if(gk){poe(gk);c=cabe();const[k,a]=gk.split('|');if(c&&(+k<1||a)){poe(+k<1?Math.min(1,+k+.03).toFixed(3)+(a?'|a':''):'1');if(cabe())gk='';else poe(gk)}}
   if(gk&&(c||+gk.split('|')[0]<=MIN)){sd.classList.toggle('cabe',c)}
   else{poe('1');sd.classList.remove('cabe');let k=1,a='';
    if(!cabe()){a='a';poe('1|a');for(let i=0;i<3&&!cabe();i++){k=Math.max(MIN,k*(sd.clientHeight/sd.scrollHeight)-.005);poe(k.toFixed(3)+'|a');if(k<=MIN)break}}
    sd.classList.toggle('cabe',cabe());gk=k.toFixed(3)+(a?'|a':'');MEM[ch]=gk;const ks=Object.keys(MEM);if(ks.length>12)delete MEM[ks[0]]}
   MEM[jan()]=gk;try{localStorage.setItem('itin_menu_sk2',JSON.stringify(MEM))}catch(e){}}catch(e){}
  if(ob)ob.observe(sd,{childList:true,subtree:true})};
 const pede=()=>{if(!fila)fila=requestAnimationFrame(ajusta)};
 ob=new MutationObserver(pede);ob.observe(sd,{childList:true,subtree:true});new MutationObserver(pede).observe(document.body,{attributes:true,attributeFilter:['class']});addEventListener('resize',pede);document.fonts&&document.fonts.ready.then(pede);pede()})();
