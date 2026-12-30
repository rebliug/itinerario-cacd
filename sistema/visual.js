/* Tema (sistema, claro ou escuro) e layout para celular */
(function(){
const TK='itinerario_tema',R=document.documentElement,MQ=matchMedia('(max-width:760px)');
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const OP=[['sistema',__ico('tela'),'Sistema'],['claro',__ico('sol'),'Claro'],['escuro',__ico('lua'),'Escuro']];
const atual=()=>{const t=ls.get(TK);return t==='claro'||t==='escuro'?t:'sistema'};
const icone=()=>OP.find(o=>o[0]===atual())[1];

const css=document.createElement('style');css.id='visualcss';css.textContent=`
:root[data-tema=escuro]{color-scheme:dark}:root[data-tema=claro]{color-scheme:light}
.temaBtn{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid var(--acc);background:var(--acc);color:#fff;font-size:17px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.18)}
.temaBtn:focus-visible,#menuBtn:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
#acoes{position:fixed;top:12px;right:18px;z-index:60;display:flex;gap:8px;align-items:center}#acoes #fonteBtn{position:static}
#temaMenu{position:fixed;z-index:120;min-width:190px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:6px;box-shadow:0 12px 32px rgba(0,0,0,.25)}
#temaMenu button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;border:0;background:none;color:inherit;font:inherit;font-size:15px;padding:8px 12px;border-radius:10px;cursor:pointer;text-align:left}
#temaMenu button:hover,#temaMenu button.on{background:var(--acc2)}#temaMenu button.on::after{content:"✓";margin-left:auto;color:var(--acc);font-weight:700}
#temaMenu .tm-fd{border-top:1px solid var(--line);border-radius:0 0 10px 10px;margin-top:4px}#temaMenu .ico{width:21px;height:21px;color:var(--acc)}
#topo,#veu{display:none}
@media(max-width:760px){
 #topo{display:flex;position:sticky;top:0;z-index:70;align-items:center;gap:6px;height:56px;padding:0 8px 0 4px;background:var(--side);color:#fff;box-shadow:0 1px 0 rgba(0,0,0,.25)}
 #menuBtn{flex:none;width:44px;height:44px;border:0;background:none;color:#fff;font-size:24px;line-height:1;border-radius:10px;cursor:pointer}
 #topoT{flex:1;min-width:0;font-family:var(--serif,Georgia,serif);font-size:18px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #fonteBox{top:62px;left:10px;right:10px;width:auto;z-index:95}
 aside{position:fixed;top:0;left:0;bottom:0;width:min(84vw,320px);height:100%;display:block;overflow-y:auto;overflow-x:hidden;padding:14px 12px 28px;z-index:90;transform:translateX(-105%);transition:transform .22s ease}
 body.menu-on aside{transform:none;box-shadow:8px 0 30px rgba(0,0,0,.35)}
 aside .grp{display:block}aside .logo{display:flex}
 aside button{width:100%;white-space:normal;min-height:44px}
 #veu{display:block;position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:85;opacity:0;pointer-events:none;transition:opacity .2s}
 body.menu-on #veu{opacity:1;pointer-events:auto}body.menu-on{overflow:hidden}
 main{padding:16px 14px 40px}
 h1{font-size:26px}.hero{padding:22px 18px}.hero h1{font-size:30px}
 .grid:has(>.kpi){grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .kpi{padding:14px}.kpi b{font-size:26px}.kpi small{font-size:12.5px}
 .bar{gap:6px}.bar button.b{padding:7px 11px;font-size:14px}
 .bar select,.bar input{max-width:100%;min-width:0}
}
@media (prefers-reduced-motion:reduce){aside,#veu{transition:none}}`;
document.head.appendChild(css);

/* menu de tema */
let menu=null;
function fechaMenu(){if(menu){menu.remove();menu=null}}
function abreMenu(btn){if(menu){fechaMenu();return}
 menu=document.createElement('div');menu.id='temaMenu';menu.setAttribute('role','menu');
 menu.innerHTML=OP.map(([k,ic,t])=>`<button type="button" role="menuitemradio" aria-checked="${k===atual()}" data-t="${k}" class="${k===atual()?'on':''}"><span>${ic}</span>${t}</button>`).join('')+(window.__fundo?`<button type="button" role="menuitemcheckbox" aria-checked="${__fundo.get()==='parado'}" data-fd class="tm-fd${__fundo.get()==='parado'?' on':''}"><span>${__ico('quadro')}</span>Fundo parado</button>`:'');
 document.body.appendChild(menu);const r=btn.getBoundingClientRect(),w=menu.offsetWidth;
 menu.style.top=(r.bottom+8)+'px';menu.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';
 menu.onclick=e=>{const fd=e.target.closest('[data-fd]');if(fd){__fundo.poe(__fundo.get()==='parado'?'vivo':'parado');fechaMenu();return}const b=e.target.closest('button[data-t]');if(!b)return;escolhe(b.dataset.t);fechaMenu()};
 const f=menu.querySelector('.on');f&&f.focus()}
function escolhe(t){if(t==='sistema'){R.removeAttribute('data-tema');ls.set(TK,'')}else{R.setAttribute('data-tema',t);ls.set(TK,t)};try{corBarra()}catch(e){}
 document.querySelectorAll('.temaBtn').forEach(b=>{b.innerHTML=icone();b.title='Tema: '+OP.find(o=>o[0]===atual())[2]})}
function botao(){const b=document.createElement('button');b.type='button';b.className='temaBtn';b.innerHTML=icone();
 b.title='Tema: '+OP.find(o=>o[0]===atual())[2];b.setAttribute('aria-label','Escolher tema: sistema, claro ou escuro');b.onclick=e=>{e.stopPropagation();abreMenu(b)};return b}
document.addEventListener('click',e=>{if(menu&&!menu.contains(e.target))fechaMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){fechaMenu();fechaGaveta()}});

/* barra do topo e gaveta do menu (celular) */
const topo=document.createElement('div');topo.id='topo';
topo.innerHTML='<button type="button" id="menuBtn" aria-label="Abrir menu" aria-expanded="false">☰</button><span id="topoT">Itinerário CACD</span>';
const veu=document.createElement('div');veu.id='veu';
document.body.insertBefore(topo,document.body.firstChild);document.body.appendChild(veu);
const tb=botao(),acoes=document.createElement('div');acoes.id='acoes';document.body.appendChild(acoes);
function abreGaveta(){document.body.classList.add('menu-on');document.getElementById('menuBtn').setAttribute('aria-expanded','true')}
function fechaGaveta(){document.body.classList.remove('menu-on');const m=document.getElementById('menuBtn');m&&m.setAttribute('aria-expanded','false')}
topo.querySelector('#menuBtn').onclick=()=>document.body.classList.contains('menu-on')?fechaGaveta():abreGaveta();
veu.onclick=fechaGaveta;
document.getElementById('side').addEventListener('click',e=>{if(e.target.closest('button')&&MQ.matches)fechaGaveta()});
/* guarda os elementos: quando o menu lateral é redesenhado eles saem do documento e o getElementById não os acha mais */
let EF=null,EG=null,EC=null,EFT=null;
function encaixa(){const f=EF=EF||document.getElementById('fonteBtn'),g=EG=EG||document.getElementById('ghSelo'),sd=document.getElementById('side');
 /* Provas e tema no alto do menu lateral, no computador e no celular; o salvamento online fica no rodapé dele (computador) ou na barra de cima (celular) */
 if(!EC){EC=document.createElement('div');EC.id='sideCtl'}if(!EFT){EFT=document.createElement('div');EFT.id='sideFoot'}const c=EC,ft=EFT;
 if(f&&f.parentNode!==c)c.appendChild(f);if(tb.parentNode!==c)c.appendChild(tb);if(MQ.matches){if(g&&g.parentNode!==topo)topo.appendChild(g)}else if(g&&g.parentNode!==ft)ft.appendChild(g);
 if(sd){const lg=sd.querySelector('.logo');if(c.parentNode!==sd||c.previousElementSibling!==lg){lg?lg.after(c):sd.prepend(c)}if(ft.parentNode!==sd||sd.lastElementChild!==ft)sd.appendChild(ft)}
 window.__atuBt&&__atuBt(topo,ft,MQ.matches);if(!MQ.matches)fechaGaveta()}
window.__encaixaTopo=encaixa;
/* a caixa "Quais provas mostrar" abre ao lado do botão quando ele está no menu lateral */
(function(){const f=document.getElementById('fonteBtn'),bx=document.getElementById('fonteBox');if(!f||!bx)return;
 f.addEventListener('click',()=>{if(MQ.matches){bx.style.left=bx.style.top=bx.style.right='';return}
  const r=f.getBoundingClientRect(),sd=document.getElementById('side'),x=sd?sd.getBoundingClientRect().right:r.right;bx.style.right='auto';bx.style.left=Math.round(x+10)+'px';bx.style.top=Math.round(Math.max(8,Math.min(r.top,innerHeight-bx.offsetHeight-8)))+'px'})})();
MQ.addEventListener?MQ.addEventListener('change',encaixa):MQ.addListener(encaixa);
const TOPO_CURTO={wiki:'Wiki',vespera:'Wiki',hub:'CPA Bahia',ssol:'Solidário',vcpa:'Vídeos do CPA',discursivas:'Discursivas',backup:'Backup',inst:'Instituto',slmb:'São Luís',documentos:'Documentos',erros:'Revisão',salvas:'Salvas',simulado:'Questões',materiais:'Materiais',provas:'Provas',horas:'Horas',agenda:'Agenda',lista:'Lista',enem:'Enem',boletim:'Boletim',rascunho:'Anotações'};
const nrm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
/* a cor da barra do iPhone (acima do site) acompanha a barra de cima, em qualquer tema ou prova */
const metaCor=document.querySelector('meta[name=theme-color]');let corAnt='';
let corK='';const MQE=matchMedia('(prefers-color-scheme:dark)');
function corBarra(){if(!metaCor)return;const k=R.className+'|'+(R.getAttribute('data-tema')||'')+'|'+MQE.matches;if(k===corK)return;corK=k;const c=getComputedStyle(R).getPropertyValue('--side').trim();if(c&&c!==corAnt){corAnt=c;metaCor.setAttribute('content',c)}}
function titulo(){corBarra();const on=document.querySelector('#side button.on');let t='Itinerário CACD';
 if(on){const c=on.cloneNode(true);c.querySelectorAll('.ic,.badge').forEach(x=>x.remove());t=c.textContent.trim()||t}
 document.getElementById('topoT').textContent=(typeof page!=='undefined'&&TOPO_CURTO[page])||t;
 /* no celular o título já está na barra de cima: some o h1 que repete o mesmo nome */
 const h=document.querySelector('main h1');if(h){const a=nrm(h.textContent),b=nrm(t);h.classList.toggle('dup',!!a&&!!b&&(a===b||a.startsWith(b+' ')||b.startsWith(a+' ')))}}
const s0=window.side;window.side=function(){const r=s0.apply(this,arguments);titulo();encaixa();return r};
const r0=window.render;window.render=function(){const r=r0.apply(this,arguments);titulo();return r};
/* abas de baixo (celular): as páginas mais usadas e o menu completo */
const SVG={inicio:'<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
 questoes:'<path d="M9.5 6.5H20M9.5 12H20M9.5 17.5H20"/><path d="m3.5 6.6 1.4 1.4 2.4-2.8M3.5 12.1l1.4 1.4 2.4-2.8M3.5 17.6l1.4 1.4 2.4-2.8"/>',
 inst:'<path d="M3 20.5h18"/><path d="M5 20.5V10.5a3.5 3.5 0 0 1 7 0v10M12 20.5V10.5a3.5 3.5 0 0 1 7 0v10"/>',
 deslizar:'<rect x="6.5" y="4" width="11" height="15" rx="2.5"/><path d="M3 9l-1 2 1 2M21 9l1 2-1 2"/>',aulas:'<rect x="3" y="5" width="18" height="14" rx="3.5"/><path d="M10.3 9.4v5.2l4.5-2.6z"/>',
 simulado:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.6M9.5 2.8h5M12 2.8V6M18.3 6.9l1.5-1.5"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',outro:'<rect x="4.5" y="4.5" width="15" height="15" rx="4"/>'};
const CURTO={inicio:'Painel',questoes:'Questões',inst:'Instituto',slmb:'Questões',simsl:'Questões',aulas:'Aulas',deslizar:'Deslizar',simulado:'Questões',enem:'Enem',hub:'CPA',ssol:'Solidário',flash:'Flashcards',erros:'Revisão',rascunho:'Anotações',wiki:'Wiki',vespera:'Wiki',glossario:'Glossário'};
/* uma aba para cada coisa: painel, questões, Anotações, aulas e resumos */
const PREF=['inicio','simsl','rascunho','aulas','wiki'];
const abas=document.createElement('nav');abas.id='abas';abas.setAttribute('aria-label','Páginas principais');
/* faixa que esmaece o texto da página atrás e embaixo da cápsula, para não aparecer letra cortada junto da barra */
const abasFundo=document.createElement('div');abasFundo.id='abasFundo';abasFundo.setAttribute('aria-hidden','true');document.body.appendChild(abasFundo);document.body.appendChild(abas);
SVG.slmb=SVG.questoes;SVG.simsl=SVG.questoes;SVG.wiki='<rect x="4.5" y="3.5" width="15" height="17" rx="3"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>';SVG.rascunho='<path d="M4.5 19.5l1-4.2L16.2 4.6a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.7 18.5z"/><path d="M14.2 6.6l3.2 3.2"/>';let abasK='';
function desenhaAbas(){if(window.__arranque)return;const nomes={},fora=window.__soPC;for(const g of MENU)for(const[k,,t]of g[1])if(!(fora&&fora.has(k)))nomes[k]=t;
 const tem=Object.keys(nomes);let L=PREF.filter(k=>k in nomes);for(const k of tem){if(L.length>=5)break;if(!L.includes(k))L.push(k)}
 const pg=L.includes(page)?page:(window.__grupoDe&&__grupoDe(page))||page,chave=L.join(',')+'|'+pg+'|'+page;if(chave===abasK)return;abasK=chave;
 abas.innerHTML=L.map(id=>`<button type="button" data-p="${id}" class="${id===pg?'on':''}" ${id===page?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${SVG[id]||SVG.outro}</svg><span class="rot">${CURTO[id]||nomes[id]}</span></button>`).join('')
  +`<button type="button" data-menu="1" class="${L.includes(pg)?'':'on'}" aria-label="Abrir o menu completo"><svg viewBox="0 0 24 24" aria-hidden="true">${SVG.menu}</svg><span class="rot">Menu</span></button>`}
abas.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.menu){abreGaveta();return}fechaGaveta();go(b.dataset.p)};
/* rolando para baixo, as abas descem e saem da frente do texto; rolando para cima, no começo ou no fim da página, voltam */
/* a altura é lida só na primeira rolagem: ler ao abrir obrigava o navegador a montar a página uma vez a mais */
let yAnt=null,acum=0;const mostraAbas=()=>{acum=0;document.body.classList.remove('abas-off')};window.__mostraAbas=mostraAbas;
addEventListener('scroll',()=>{if(!MQ.matches)return;const y=Math.max(0,window.scrollY||0),d=yAnt===null?0:y-yAnt;yAnt=y;
 const fim=y+innerHeight>=document.documentElement.scrollHeight-48;
 if(y<80||fim||document.body.classList.contains('menu-on')){mostraAbas();return}
 if(d===0)return;if((d>0)!==(acum>0))acum=0;acum+=d;
 if(acum>28)document.body.classList.add('abas-off');else if(acum<-20)mostraAbas()},{passive:true});
const s1=window.side;window.side=function(){const r=s1.apply(this,arguments);desenhaAbas();return r};
/* antes de redesenhar a página, fecha o teclado (no iPhone, trocar o campo em foco desloca a tela) */
const campo=el=>!!el&&/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)&&!/^(checkbox|radio|button|submit|range|file)$/i.test(el.type||'');
const r1=window.render;window.render=function(){const ae=document.activeElement,ap=document.getElementById('app');if(campo(ae)&&ap&&ap.contains(ae))ae.blur();const r=r1.apply(this,arguments);desenhaAbas();return r};
const g1=window.go;window.go=function(){mostraAbas();return g1.apply(this,arguments)};
/* teclado aberto: esconde as abas de baixo; teclado fechado: confere se o iPhone deixou a tela deslocada */
document.addEventListener('focusin',e=>{if(campo(e.target))document.body.classList.add('digitando')});
document.addEventListener('focusout',()=>setTimeout(()=>{if(!campo(document.activeElement)){document.body.classList.remove('digitando');realinha(true)}},150));
const VV=window.visualViewport,topoEl=topo;
function realinha(forca){if(!VV||!MQ.matches)return;
 if(campo(document.activeElement)||Math.abs((VV.scale||1)-1)>.01){abas.style.transform='';if(topoEl)topoEl.style.transform='';return}
 const off=Math.round(VV.offsetTop),fundo=Math.round(VV.offsetTop+VV.height-innerHeight);
 if(forca&&(off>1||fundo>1))try{window.scrollTo(window.scrollX,window.scrollY)}catch(e){}
 /* se mesmo assim ficou deslocada, puxa as barras para a parte visível */
 const off2=Math.round(VV.offsetTop),fundo2=Math.round(VV.offsetTop+VV.height-innerHeight);
 abas.style.transform=fundo2>1?`translateY(${fundo2}px)`:'';if(topoEl)topoEl.style.transform=off2>1?`translateY(${off2}px)`:''}
if(VV){let tv=null;const v=()=>{clearTimeout(tv);tv=setTimeout(()=>realinha(true),120)};VV.addEventListener('resize',v);VV.addEventListener('scroll',v);addEventListener('scroll',()=>realinha(false),{passive:true})}
window.__visPag=()=>{titulo();desenhaAbas()};
titulo();encaixa();desenhaAbas();try{MQE.addEventListener('change',corBarra)}catch(e){}addEventListener('load',corBarra);
})();

/* tabelas largas: embrulha cada uma numa caixa que rola de lado, para a página não ficar mais larga que a tela */
(function(){const ap=document.getElementById('app');if(!ap||!window.MutationObserver)return;
 const embrulha=()=>{for(const t of ap.querySelectorAll('table')){const p=t.parentElement;if(p&&!p.classList.contains('tbl-rolo')){
  const w=document.createElement('div');w.className='tbl-rolo';p.insertBefore(w,t);w.appendChild(t)}cartoes(t)}};
 /* no celular, tabelas com cabeçalho viram cartões: 1ª coluna é o título, as outras aparecem como "rótulo valor" */
 function cartoes(t){if(t.dataset.cart)return;const cab=t.rows[0];const ths=cab?[...cab.cells]:[];
  if(!cab||ths.length<3||ths.some(c=>c.tagName!=='TH')||t.classList.contains('heat')||t.classList.contains('red-tab')||t.closest('.sem-cartao')){t.dataset.cart='0';return}
  t.dataset.cart='1';t.classList.add('cartoes');cab.classList.add('cab');const lab=ths.map(c=>c.textContent.trim());
  for(let r=1;r<t.rows.length;r++)[...t.rows[r].cells].forEach((td,i)=>{td.dataset.l=lab[i]||'';
   td.classList.add(i===0?'tit':td.querySelector('button,a.b,label.b')?'acao':td.textContent.trim()?'dado':'vazio')})}
 new MutationObserver(embrulha).observe(ap,{childList:true,subtree:true});embrulha()})();

/* tela grande: menu com ícones e letras maiores */
{const g=document.createElement('style');g.textContent='@media(min-width:1300px){aside .ic,aside .ic svg,aside nav svg{width:27px!important;height:27px!important}aside nav a,aside nav button{font-size:17px}}';document.head.appendChild(g)}
