/* Busca geral: páginas, resumos, termos, aulas, fontes, documentos e questões. Abre pela lupa ou com Ctrl+K */
(function(){
const nk=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),limpo=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
let bx=null,antes=null,mais={},T0=0;const C={};
/* cada grupo devolve [texto para procurar, título, detalhe, ação] e é montado uma vez só */
const GR=[
 ['pag','Páginas',()=>MENU.flatMap(g=>g[1]).filter(([k])=>k!=='inicio'||1).map(([k,,t])=>[nk(t),t,'',()=>go(k)]).concat([['contas entrar sair github trocar pessoa','Contas','',()=>__ghPainel()]],!window.__dono||__dono()?[['boletim atualizacoes novidades','Boletim','',()=>go('boletim')]]:[]),()=>MENU.length],
 ['res','Resumos',()=>window.__rs?__rs.T.map(t=>[nk([t.t,t.m,...t.i.flat(),...t.l.flat(),...t.x.flat()].join(' ')),t.t,t.m,()=>__rsAbre(t.id)]):[],()=>1],
 ['ter','Glossário',()=>window.__rs?__rs.TERMOS.map(x=>[nk(x.n+' '+x.d),x.n,x.d,()=>{go('glossario');__glF('st','');__glF('m','');__glF('q',x.n);const i=document.querySelector('.gl-f input');if(i)i.value=x.n}]):[],()=>1],
 ['aul','Aulas',()=>[...(window.__privOk?(window.AULAS_INST||[]).flatMap((c,i)=>c.aulas.map((a,j)=>[nk(a.t+' '+c.nome),`Aula ${a.n} · ${a.t}`,c.nome,()=>__salaIr(i,j)])):[]),...(window.__ldD||[]).flatMap(d=>d[2].map(t=>[nk(t+' '+d[0]),t,'Linguagem Diplomática · '+d[0],()=>{go('aulas');__aulasEsc('ld')}]))],()=>(window.__privOk?1:0)+'|'+(window.AULAS_INST||[]).length],
 ['liv','Livros',()=>window.__livros?__livros.nomes().map(g=>[nk(g.t+' '+g.cat),g.t,[g.ano||'',g.cat].filter(Boolean).join(' · '),()=>{go('livros');__livros.abre(g.id)}]):[],()=>window.__livros?__livros.nomes().length:0],
 ['fon','Fontes oficiais',()=>(window.__fofD||[]).flatMap(d=>d[1].map(x=>[nk(x[0]+' '+d[0]),x[0],d[0],()=>window.open(x[1],'_blank','noopener')])),()=>1],
 ['doc','Carta da ONU',()=>(window.DOCS||[]).flatMap((d,i)=>(d.caps||[]).flatMap(c=>c.a.map(x=>[nk(`artigo ${x.n} ${x.x}`),`Artigo ${x.n}`,limpo(x.x),()=>{go('documentos');__docAbre(i);__docVai('dc-a'+x.n)}]))),()=>__tem('docs')],
 ['cac','Questões do CACD',()=>__tem('cacd')?Q.map(q=>[nk(q.t+' '+(BL[q.b]||'')),limpo(q.t),`CACD ${q.ano} · ${q.materia} · ${q.ref}`,()=>go('questoes',{busca:q.t.slice(0,70)}),nk(q.t)]):[],()=>__tem('cacd')],
 ['ins','Questões do Instituto',()=>window.__privOk?((window.INST||{}).q||[]).map(q=>[nk(q.t),limpo(q.t),q.m,()=>{go('inst');instSet('m','');instSet('st','');instSet('b',q.t.slice(0,70))}]):[],()=>(window.__privOk?1:0)+'|'+((window.INST||{}).q||[]).length],
 ['slm','Questões de São Luís',()=>{const D=window.__slmb&&__slmb.dados();return D?D.q.map(q=>{const t=q.t.replace(/<[^>]+>/g,' ');return[nk(t),limpo(t),q.m,()=>{go('slmb');slSet('c','');slSet('m','');slSet('st','');slSet('b',t.trim().slice(0,70))}]}):[]},()=>!!(window.__slmb&&__slmb.dados())]];
const pega=([k,,f,v])=>{const s=String(v());if(!C[k]||C[k].s!==s){try{C[k]={s,L:f()}}catch(e){C[k]={s:'',L:[]}}}return C[k].L};
const palavras=t=>__fz.palavras(t),TX=x=>x[0];
/* primeiro como foi escrito; se quase nada aparecer, o mais parecido em cada grupo (abolissao → abolição) */
let PAR='',WS=[];
function acha(txt){const w=palavras(txt);PAR='';WS=w;if(!w.length||w.join('').length<2)return null;const n0=__fz.limpo(txt);
 const ord=(g,m)=>[...m].map(([x,c])=>{const t=x[4]||nk(x[1]);return[c+(t.startsWith(n0)?0:w.every(p=>t.includes(p))?.01:.02),x]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const G1=GR.map(g=>[g,__fz.acha(pega(g),TX,txt,{exato:1}).m]),n=G1.reduce((s,x)=>s+x[1].size,0);if(n>=3)return G1.map(([g,m])=>[g,ord(g,m)]).filter(x=>x[1].length);
 const G2=G1.map(([g,m])=>m.size?[g,m,null]:(r=>[g,r.m,r])(__fz.acha(pega(g),TX,txt)));let b=1e9;for(const[,m]of G2)for(const c of m.values())if(c<b)b=c;const lg=n?.6:b+.6,ws=new Set(n?w:[]);
 for(const x of G2){if(!x[2]||!x[2].ap)continue;for(const[k,c]of x[1])if(c>lg)x[1].delete(k);if(x[1].size)x[2].ws.forEach(a=>ws.add(a))}
 if(!n){for(const[g,m,r]of G2)if(!PAR&&r&&r.ap&&m.size&&Math.min(...m.values())===b){let top=null;for(const[k,c]of m)if(c===b){top=k;break}PAR=__fz.original(r.top,top[1]+' '+top[2]).join(' ')}}
 WS=[...ws];return G2.map(([g,m])=>[g,ord(g,m)]).filter(x=>x[1].length)}
/* mostra o pedaço onde a palavra aparece */
const marca=(s,w)=>{const n=nk(s);if(n.length!==s.length)return esc(s.slice(0,170));let i=-1;for(const p of w){i=n.indexOf(p);if(i>=0)break}const a=i>110?i-60:0,q=s.slice(a,a+170),m=n.slice(a,a+170),u=[];for(const p of w)for(let j=m.indexOf(p);j>=0;j=m.indexOf(p,j+p.length))u.push([j,j+p.length]);
 u.sort((x,y)=>x[0]-y[0]);let o=a?'… ':'',z=0;for(const[x,y]of u){if(x<z)continue;o+=esc(q.slice(z,x))+'<mark>'+esc(q.slice(x,y))+'</mark>';z=y}return o+esc(q.slice(z))+(a+170<s.length?' …':'')};
let ACT=[];
function pinta(){const v=bx.querySelector('input').value,o=bx.querySelector('.bg-r'),R=acha(v),w=WS;ACT=[];
 if(!R){o.innerHTML='';return}if(!R.length){o.innerHTML=`<p class="bg-v">${__tem('cacd')?'Nada encontrado.':'Carregando as questões…'}</p>`;return}
 o.innerHTML=(PAR?`<p class="bg-par">Resultados para <b>${esc(PAR)}</b></p>`:'')+R.map(([g,L])=>{const n=mais[g[0]]?40:4;return`<section><h3>${g[1]} <small>${L.length}</small></h3>${L.slice(0,n).map(x=>{const i=ACT.push(x[3])-1;return`<button type="button" class="bg-i" data-i="${i}"><b>${marca(x[1],w)}</b>${x[2]?`<small>${marca(x[2],w)}</small>`:''}</button>`}).join('')}${L.length>n&&!mais[g[0]]?`<button type="button" class="b bg-m" data-m="${g[0]}">Ver mais</button>`:''}</section>`}).join('')}
function fecha(){if(!bx||bx.hidden)return;bx.hidden=true;document.body.classList.remove('bg-on');if(antes&&antes.isConnected)antes.focus({preventScroll:true})}
function abre(){if(!bx){bx=document.createElement('div');bx.id='bg';bx.setAttribute('role','dialog');bx.setAttribute('aria-modal','true');bx.setAttribute('aria-label','Busca geral');
  bx.innerHTML='<div class="bg-c"><div class="bg-t"><input type="search" placeholder="Buscar no site" aria-label="Buscar no site" autocomplete="off" autocorrect="off" enterkeyhint="search"><button type="button" class="b">Fechar</button></div><div class="bg-r" aria-live="polite"></div></div>';document.body.appendChild(bx);
  bx.querySelector('input').oninput=()=>{mais={};clearTimeout(T0);T0=setTimeout(pinta,120)};bx.querySelector('.bg-t .b').onclick=fecha;
  bx.addEventListener('click',e=>{if(e.target===bx)return fecha();const i=e.target.closest('.bg-i'),m=e.target.closest('.bg-m');if(m){mais[m.dataset.m]=1;pinta()}else if(i){const f=ACT[+i.dataset.i];antes=null;fecha();f()}});
  bx.addEventListener('keydown',e=>{const L=[...bx.querySelectorAll('input,.bg-i')],i=L.indexOf(document.activeElement);if(e.key==='Escape'){e.stopPropagation();fecha()}else if(e.key==='ArrowDown'&&L[i+1]){e.preventDefault();L[i+1].focus()}else if(e.key==='ArrowUp'&&i>0){e.preventDefault();L[i-1].focus()}else if(e.key==='Enter'&&i===0&&L[1]){e.preventDefault();clearTimeout(T0);pinta();const p=bx.querySelector('.bg-i');p&&p.click()}
   else if(e.key==='Tab'){const Z=[...bx.querySelectorAll('input,button')],p=Z[0],u=Z[Z.length-1];if(e.shiftKey&&document.activeElement===p){e.preventDefault();u.focus()}else if(!e.shiftKey&&document.activeElement===u){e.preventDefault();p.focus()}}})}
 antes=document.activeElement;bx.hidden=false;document.body.classList.add('bg-on');const i=bx.querySelector('input');i.focus();i.select();if(i.value)pinta();
 for(const k of['docs','cacd'])if(!__tem(k))__traz(k).then(()=>{if(!bx.hidden&&i.value)pinta()}).catch(()=>{});
 if(window.__slmb&&!__slmb.dados())__slmb.traz().then(()=>{if(!bx.hidden&&i.value)pinta()}).catch(()=>{})}
window.__busca=abre;
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='k'){e.preventDefault();bx&&!bx.hidden?fecha():abre()}});
const bt=document.createElement('button');bt.type='button';bt.id='bgBt';bt.setAttribute('aria-label','Buscar no site');bt.title='Buscar (Ctrl+K)';bt.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>';bt.onclick=e=>{e.stopPropagation();abre()};
const MQ=matchMedia('(max-width:760px)');
function poe(){const t=document.getElementById('topo'),c=document.getElementById('sideCtl');if(MQ.matches){if(t&&bt.parentNode!==t){const n=document.getElementById('topoT');n?n.after(bt):t.appendChild(bt)}}else if(c&&bt.parentNode!==c)c.insertBefore(bt,c.lastElementChild)}
const s0=window.side;window.side=function(){const r=s0.apply(this,arguments);poe();return r};MQ.addEventListener?MQ.addEventListener('change',poe):MQ.addListener(poe);
const st=document.createElement('style');st.textContent=`#sideCtl:has(#bgBt) #fonteBtn{padding:0 8px;font-size:12.5px}#bgBt{flex:none;width:38px;height:38px;display:inline-flex;align-items:center;justify-content:center;padding:0;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#fff;cursor:pointer}#bgBt:hover{background:rgba(255,255,255,.13)}#bgBt svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}#topo #bgBt{width:36px;height:36px;border-radius:50%;margin-left:auto}#bgBt:focus-visible{outline:3px solid var(--ipe);outline-offset:2px}
#bg{position:fixed;inset:0;z-index:260;background:rgba(0,0,0,.55);display:flex;justify-content:center;align-items:flex-start;padding:8vh 16px 16px}#bg[hidden]{display:none}body.bg-on{overflow:hidden}
.bg-c{width:min(720px,100%);max-height:84vh;display:flex;flex-direction:column;background:var(--card);color:var(--ink);border-radius:16px;overflow:hidden}.bg-t{display:flex;gap:8px;padding:12px;border-bottom:1px solid var(--line)}.bg-t input{flex:1;min-width:0;min-height:46px;font-size:17px;margin:0}.bg-t .b{flex:none}
.bg-par{margin:6px 8px 0;font-size:14.5px;color:var(--mut)}.bg-par b{color:var(--ink)}
.bg-r{overflow-y:auto;overscroll-behavior:contain;padding:0 12px}.bg-r section{padding:6px 0 12px}.bg-r h3{margin:10px 8px 4px;font-size:14px;color:var(--mut)}.bg-r h3 small{font-weight:500}
.bg-i{display:block;width:100%;min-height:46px;padding:9px 8px;border:0;border-radius:10px;background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer;line-height:1.4}.bg-i:hover,.bg-i:focus-visible{background:var(--hov);outline:0}.bg-i:focus-visible{box-shadow:inset 0 0 0 2px var(--acc)}.bg-i b{display:block;font-weight:600;font-size:15.5px}.bg-i small{display:block;color:var(--mut);font-size:13.5px}.bg-i mark{background:#f5d76e;color:#111;border-radius:3px}.bg-m{margin:6px 8px}.bg-v{padding:18px 8px;color:var(--mut)}
@media(max-width:760px){#bg{padding:0}.bg-c{width:100%;height:100%;max-height:none;border-radius:0;padding-top:env(safe-area-inset-top)}.bg-r{padding-bottom:calc(20px + env(safe-area-inset-bottom))}}`;document.head.appendChild(st);
})();
