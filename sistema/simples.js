/* Layout mais simples:
   - painel: só o essencial; números e gráfico guardados em "Meus números"
   - Ferramentas: lista fácil de ler (ícone + nome), que se esconde com ☰
   - computador: o menu lateral se esconde com ☰ e o site lembra a escolha */
(function(){
const ler=(k,p)=>{try{const v=localStorage.getItem(k);return v==null?p:v==='1'}catch(e){return p}};
const gravar=(k,v)=>{try{localStorage.setItem(k,v?'1':'0')}catch(e){}};
let liga=true,ferAberto=ler('fer_aberto',true),menuAberto=ler('menu_aberto',true);
window.__painelSimples=v=>{gravar('painel_simples',v);liga=v;try{render()}catch(e){location.reload()}};

const css=document.createElement('style');css.textContent=`
/* ---------- painel simples ---------- */
body.simples #app > .hero > p{display:none}
body.simples #app > .hero .bar{display:flex;flex-wrap:wrap;gap:8px}
body.simples #app > .hero .bar::-webkit-scrollbar{display:none}
body.simples #app > .hero .bar > *{flex:0 0 auto}
body.simples details.mais{margin:14px 0 0}
body.simples details.mais > summary{display:flex;align-items:center;gap:10px;cursor:pointer;padding:13px 16px;background:var(--card);border:1px solid var(--line);border-radius:var(--r,14px);font-weight:650;list-style:none}
body.simples details.mais > summary::-webkit-details-marker{display:none}
body.simples details.mais > summary::after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid var(--mut);border-bottom:2px solid var(--mut);transform:rotate(45deg) translateY(-2px);transition:transform .15s}
body.simples details.mais[open] > summary::after{transform:rotate(-135deg) translateY(-2px)}
body.simples details.mais[open] > summary{margin-bottom:12px}

/* ---------- Ferramentas: cabeçalho com ☰ e lista legível ---------- */
.fer-tg{display:flex;align-items:center;gap:12px;width:100%;margin:26px 0 10px;padding:0;border:0;background:none;color:var(--ink);font:700 19px/1.2 var(--ui);cursor:pointer;text-align:left}
.fer-tg .tres{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:10px;background:var(--card);border:1px solid var(--line);font-size:18px;line-height:1}
.fer-tg .est{margin-left:auto;font:600 13px/1 var(--ui);color:var(--mut)}
.fer-tg:focus-visible{outline:3px solid var(--gold,#c9973a);outline-offset:3px;border-radius:10px}
body.simples .at-wrap.fechado{display:none}
body.simples #app .at-wrap{display:block;background:var(--card);border:1px solid var(--line);border-radius:var(--r,14px);padding:14px 14px 6px;grid-template-columns:none}
body.simples #app .at-wrap .atalhos{display:block;margin:0 0 12px}
body.simples #app .at-wrap .atalhos h3{display:block;font:650 13px/1.2 var(--ui);color:var(--mut);margin:4px 6px 6px}
body.simples #app .at-wrap .at-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:2px 10px}
body.simples #app .at-wrap .at{display:flex;flex-direction:row;align-items:center;gap:12px;text-align:left;width:100%;min-height:48px;padding:7px 8px;border:0;border-radius:10px;background:none;box-shadow:none;color:var(--ink);cursor:pointer}
body.simples #app .at-wrap .at:hover{background:var(--acc2)}
body.simples #app .at-wrap .at:focus-visible{outline:3px solid var(--gold,#c9973a);outline-offset:1px}
body.simples #app .at-wrap .at .ic{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:var(--acc2);font-size:19px;margin:0}
body.simples #app .at-wrap .at .nm{font:600 15px/1.3 var(--ui);color:var(--ink);display:block;-webkit-line-clamp:unset;overflow:visible}
body.simples #app .at-wrap .at .ds{display:none}
@media(max-width:760px){
 body.simples #app .at-wrap{padding:10px 8px 2px}
 body.simples #app .at-wrap .at-grid{grid-template-columns:1fr 1fr;gap:2px 6px}
 body.simples #app .at-wrap .at{gap:9px;padding:7px 6px}
 body.simples #app .at-wrap .at .ic{width:34px;height:34px;font-size:18px}
 body.simples #app .at-wrap .at .nm{font-size:14px}
}

/* ---------- computador: ☰ esconde o menu lateral ---------- */
#menuTg,#menuAbre{display:none}
@media(min-width:761px){
 aside .logo{font-size:17px;font-stretch:110%}
 aside .logo #menuTg{display:grid;place-items:center;order:9;margin-left:auto;flex:none;width:32px;height:32px;padding:0;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#fff;font:400 17px/1 var(--ui);cursor:pointer}
 aside .logo #menuTg:hover{background:rgba(255,255,255,.16)}
 #menuTg:focus-visible,#menuAbre:focus-visible{outline:3px solid var(--gold,#c9973a);outline-offset:2px}
 body.menu-fechado aside#side{display:none}
 body.menu-fechado #menuAbre{display:grid;place-items:center;position:fixed;z-index:90;left:16px;top:16px;width:40px;height:40px;padding:0;border:0;border-radius:11px;background:var(--side);color:#fff;font:400 19px/1 var(--ui);box-shadow:0 2px 10px rgba(0,0,0,.18);cursor:pointer}
 body.menu-fechado main#app{padding-left:76px}
}
/* ---------- modo cinema: vídeo de ponta a ponta ---------- */
body.cinema{background:#000}
body.cinema aside#side,body.cinema #menuAbre,body.cinema #app > .bar,body.cinema .sala-lat{display:none!important}
body.cinema main#app{max-width:none!important;padding:0!important;margin:0!important}
body.cinema .sala{display:block}
body.cinema .sala-v{width:100vw;height:min(56.25vw,100vh);aspect-ratio:auto;margin:0;border-radius:0;background:#000}
body.cinema .sala-main > *:not(.sala-v){margin-left:16px;margin-right:16px;color:#e8e8e8}
body.cinema .sala-main > h1,body.cinema .sala-mat{color:#fff}
body.cinema #cinemaSai{display:inline-flex}
#cinemaSai{display:none}
.cinema-tg{flex:none;white-space:nowrap}
/* ---------- player (sala de aula) ---------- */
body.na-sala #app > .bar{display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px}
body.na-sala #app > .bar > button:first-child{min-width:0;max-width:calc(100% - 230px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.na-sala #app > .bar .sala-tg{flex:none;white-space:nowrap}
body.na-sala h1.sala-t{font-size:21px;line-height:1.3;margin:14px 0 10px}
body.na-sala .sala-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding:0 0 12px}
body.na-sala .sala-bar > span{order:1;display:flex;gap:8px}
body.na-sala .sala-bar label.aula-v{order:2;margin-left:auto;display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);font-weight:650;font-size:14px;cursor:pointer}
body.na-sala .sala-bar label.aula-v:has(input:checked){background:var(--okb);border-color:var(--ok);color:var(--ok)}
body.na-sala .sala-bar label.aula-v input{width:18px;height:18px;margin:0;accent-color:var(--ok)}
body.na-sala .sala-bar > a{order:3;flex-basis:100%;font-size:12.5px;color:var(--mut)}
@media(min-width:761px){body.na-sala main#app{max-width:1460px}}
@media(max-width:760px){
 body.na-sala h1.sala-t{font-size:18px;margin:12px 0 8px}
 body.na-sala .sala-bar > span{flex:1 1 100%}
 body.na-sala .sala-bar > span .b{flex:1}
 body.na-sala .sala-bar label.aula-v{order:0;margin-left:0}
 body.na-sala .sala-v{margin:0 -14px;border-radius:0}
}
.troca-painel{display:block;width:max-content;margin:20px auto 6px;font-size:13px;color:var(--mut)}`;
document.head.appendChild(css);

/* botão ☰ do menu lateral (computador): um dentro do menu para esconder, outro fixo para mostrar de volta */
const naSala=()=>document.body.classList.contains('na-sala');
const fechado=()=>naSala()?!document.body.classList.contains('sala-menu'):!menuAberto;
const trocaMenu=()=>{if(naSala())document.body.classList.toggle('sala-menu');else{menuAberto=!menuAberto;gravar('menu_aberto',menuAberto)}pintaMenu();const f=document.getElementById(fechado()?'menuAbre':'menuTg');if(f)f.focus()};
const pintaMenu=()=>{document.body.classList.toggle('menu-fechado',fechado());
 let ab=document.getElementById('menuAbre');
 if(!ab){ab=document.createElement('button');ab.id='menuAbre';ab.type='button';ab.textContent='☰';ab.title='Mostrar o menu';ab.setAttribute('aria-label','Mostrar o menu');ab.onclick=trocaMenu;document.body.appendChild(ab)}
 const logo=document.querySelector('aside#side .logo');
 if(logo&&!logo.querySelector('#menuTg')){const b=document.createElement('button');b.id='menuTg';b.type='button';b.textContent='☰';b.title='Esconder o menu';b.setAttribute('aria-label','Esconder o menu');b.onclick=trocaMenu;logo.appendChild(b)}};
const side=document.getElementById('side');if(side)new MutationObserver(pintaMenu).observe(side,{childList:true});

window.__ferTg=()=>{ferAberto=!ferAberto;gravar('fer_aberto',ferAberto);const w=document.querySelector('#app > .at-wrap'),t=document.querySelector('.fer-tg');
 if(w)w.classList.toggle('fechado',!ferAberto);if(t){t.setAttribute('aria-expanded',ferAberto?'true':'false');const e=t.querySelector('.est');if(e)e.textContent=ferAberto?'esconder':'mostrar'}};


/* modo cinema */
const cinemaLiga=on=>{document.body.classList.toggle('cinema',on);
 const b=document.getElementById('cinemaTg');if(b){b.setAttribute('aria-pressed',on?'true':'false')}
 try{if(on&&!document.fullscreenElement&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});
  if(!on&&document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{})}catch(e){}
 if(on)window.scrollTo(0,0)};
window.__cinema=()=>cinemaLiga(!document.body.classList.contains('cinema'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('cinema'))cinemaLiga(false)});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('cinema'))cinemaLiga(false)});
const curto=n=>n.replace(/^\s*\d{4}-\d{4}\s*·\s*/,'').replace(/^INICIANTES\s*-\s*/i,'').replace(/^CACD Pílulas\s*·\s*/i,'');
const sala=()=>{const na=!!document.querySelector('#app .sala');document.body.classList.toggle('na-sala',na);if(!na){document.body.classList.remove('sala-menu');if(document.body.classList.contains('cinema'))cinemaLiga(false);return}
 const bar=document.querySelector('#app > .bar');if(bar&&!document.getElementById('cinemaTg')){const c=document.createElement('button');c.id='cinemaTg';c.type='button';c.className='b cinema-tg';c.textContent='🎬 Cinema';c.title='Vídeo de ponta a ponta (Esc sai)';c.setAttribute('aria-pressed','false');c.onclick=window.__cinema;bar.appendChild(c)}
 const sb=document.querySelector('.sala-bar');if(sb&&!document.getElementById('cinemaSai')){const x=document.createElement('button');x.id='cinemaSai';x.type='button';x.className='b';x.textContent='✕ Sair do cinema';x.onclick=window.__cinema;sb.appendChild(x)}
 const bb=document.querySelector('#app > .bar > button:first-child');if(bb&&!bb.dataset.curto){bb.dataset.curto='1';const t=bb.textContent.replace(/^‹\s*/,'');bb.title=t;bb.textContent='‹ '+curto(t)}
 const tg=document.getElementById('salaTg');if(tg&&!tg.dataset.txt){tg.dataset.txt='1';tg.textContent='☰ Aulas'}};
/* nomes de curso sem o prefixo longo ("2026-2027 · INICIANTES - ") em todas as telas */
const PREF=/\b20\d\d-20\d\d\s*·\s*INICIANTES\s*-\s*|CACD Pílulas\s*·\s*/g;
const limpaNomes=()=>{const app=document.getElementById('app');if(!app)return;const w=document.createTreeWalker(app,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){if(PREF.test(n.nodeValue)){PREF.lastIndex=0;n.nodeValue=n.nodeValue.replace(PREF,'')}PREF.lastIndex=0}};
const arruma=()=>{sala();pintaMenu();try{limpaNomes()}catch(e){}document.body.classList.toggle('simples',liga);const app=document.getElementById('app');if(!app)return;
 const hero=app.querySelector(':scope > .hero');if(!hero||page!=='inicio')return; /* só no painel */
 if(!liga)return;
 if(app.querySelector('details.mais'))return;
 const grid=app.querySelector(':scope > .grid'),g2=app.querySelector(':scope > .g2'),foco=g2&&g2.querySelector('.foco-mat');
 if(foco)hero.insertAdjacentElement('afterend',foco);
 const d=document.createElement('details');d.className='mais';d.innerHTML='<summary>📊 Meus números e gráfico</summary>';
 if(grid)d.appendChild(grid);if(g2)d.appendChild(g2);
 app.appendChild(d)};
const r=window.render;if(typeof r==='function')window.render=function(){const x=r.apply(this,arguments);try{arruma()}catch(e){}return x};
new MutationObserver(()=>{try{arruma()}catch(e){}}).observe(document.getElementById('app')||document.body,{childList:true,subtree:false});
if(document.body)arruma();else document.addEventListener('DOMContentLoaded',arruma);
})();
