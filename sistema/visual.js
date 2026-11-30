/* Tema (sistema, claro ou escuro) e layout para celular */
(function(){
const TK='itinerario_tema',R=document.documentElement,MQ=matchMedia('(max-width:760px)');
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const OP=[['sistema','🖥️','Sistema'],['claro','☀️','Claro'],['escuro','🌙','Escuro']];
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
#topo,#veu{display:none}
@media(max-width:760px){
 #topo{display:flex;position:sticky;top:0;z-index:70;align-items:center;gap:6px;height:56px;padding:0 8px 0 4px;background:var(--side);color:#fff;box-shadow:0 1px 0 rgba(0,0,0,.25)}
 #menuBtn{flex:none;width:44px;height:44px;border:0;background:none;color:#fff;font-size:24px;line-height:1;border-radius:10px;cursor:pointer}
 #topoT{flex:1;min-width:0;font-family:var(--serif,Georgia,serif);font-size:18px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #topo #fonteBtn{position:static;flex:none;font-size:0;padding:0 12px;height:38px;border-radius:19px;box-shadow:none}
 #topo #fonteBtn::before{content:"🎓 ▾";font-size:15px}
 #topo .temaBtn,#topo #ghSelo{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.18)!important;box-shadow:none}
 #topo #ghSelo{position:static!important;flex:none;font-size:0!important;width:38px;height:38px;padding:0!important;border-radius:50%!important;display:inline-flex;align-items:center;justify-content:center}
 #topo #ghSelo::before{content:attr(data-ic);font-size:17px;line-height:1}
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
 menu.innerHTML=OP.map(([k,ic,t])=>`<button type="button" role="menuitemradio" aria-checked="${k===atual()}" data-t="${k}" class="${k===atual()?'on':''}"><span>${ic}</span>${t}</button>`).join('');
 document.body.appendChild(menu);const r=btn.getBoundingClientRect(),w=menu.offsetWidth;
 menu.style.top=(r.bottom+8)+'px';menu.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';
 menu.onclick=e=>{const b=e.target.closest('button[data-t]');if(!b)return;escolhe(b.dataset.t);fechaMenu()};
 const f=menu.querySelector('.on');f&&f.focus()}
function escolhe(t){if(t==='sistema'){R.removeAttribute('data-tema');ls.set(TK,'')}else{R.setAttribute('data-tema',t);ls.set(TK,t)}
 document.querySelectorAll('.temaBtn').forEach(b=>{b.textContent=icone();b.title='Tema: '+OP.find(o=>o[0]===atual())[2]})}
function botao(){const b=document.createElement('button');b.type='button';b.className='temaBtn';b.textContent=icone();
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
function encaixa(){const f=document.getElementById('fonteBtn'),g=document.getElementById('ghSelo');
 if(MQ.matches){if(f)topo.appendChild(f);if(g)topo.appendChild(g);topo.appendChild(tb)}
 else{acoes.appendChild(tb);if(f)acoes.appendChild(f);if(g&&g.parentNode===topo)document.body.appendChild(g);fechaGaveta()}}
MQ.addEventListener?MQ.addEventListener('change',encaixa):MQ.addListener(encaixa);
function titulo(){const on=document.querySelector('#side button.on');let t='Itinerário CACD';
 if(on){const c=on.cloneNode(true);c.querySelectorAll('.ic,.badge').forEach(x=>x.remove());t=c.textContent.trim()||t}
 document.getElementById('topoT').textContent=t}
const s0=window.side;window.side=function(){const r=s0.apply(this,arguments);titulo();return r};
const r0=window.render;window.render=function(){const r=r0.apply(this,arguments);titulo();return r};
titulo();encaixa();
})();
