/* Pomodoro: foco e pausa que seguem contando em qualquer página do site (e mesmo recarregando).
   O ícone e o painel flutuam e podem ser arrastados para qualquer lugar; o painel também diminui.
   O relógio, os tempos e as opções ficam guardados no progresso e vão junto com o salvamento online:
   começou o foco no computador, o celular mostra o mesmo tempo correndo (e o contrário).
   O lugar do ícone e do painel fica em cada aparelho, porque cada tela tem um tamanho.
   Não lança horas: as Horas de estudo já contam sozinhas o que você faz no site. */
(function(){
const K='itinerario_pomo',KU='itinerario_pomo_ui',MQ=matchMedia('(max-width:760px)');
const FASE={foco:{n:'Foco',ic:'🍅'},curta:{n:'Pausa curta',ic:'☕'},longa:{n:'Pausa longa',ic:'☕'}};
const PAD={foco:25,curta:5,longa:15,cada:4,auto:false,som:true,acesa:false,aviso:false};
const LIM={foco:[1,120],curta:[1,60],longa:[1,90],cada:[2,8]};
const dia=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mmss=s=>{s=Math.max(0,Math.ceil(s-.05));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const hm=s=>{s=Math.round(s||0);const h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?h+'h'+(m?String(m).padStart(2,'0'):''):m+' min'};
const SV={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
 pausa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>',
 zera:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.5 4.5v4.6h4.6"/></svg>',
 pula:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 5.5v13l9.5-6.5z" fill="currentColor"/><path d="M17.5 5.5v13" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 abre:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/></svg>',
 menos:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>'};

/* ---------- opções e relógio: neste aparelho e no progresso (o salvamento online leva para os outros) ---------- */
const limpa=c=>{const o=Object.assign({},PAD,c&&typeof c==='object'?c:{});delete o.t;
 for(const k in LIM){const[a,b]=LIM[k];o[k]=Math.min(b,Math.max(a,Math.round(+o[k]||PAD[k])))}
 for(const k of['auto','som','acesa','aviso'])o[k]=!!o[k];return o};
const CAMPOS=['f','run','fim','resta','tot','n','dia','hn','hs'];
/* o que está no progresso; cada parte tem a hora em que mudou, e a mais nova vale (aceita o formato antigo) */
function doS(){try{const p=typeof S==='object'&&S&&S.pomo;if(!p||typeof p!=='object')return null;
 const c=p.cfg&&typeof p.cfg==='object'?p.cfg:null,st=p.st&&typeof p.st==='object'?p.st:null;
 return{c,ct:c?(+c.t||+p.t||0):0,st,stt:st?(+st.t||0):0}}catch(e){return null}}
function arruma(p){p.cfg=limpa(p.cfg);if(!FASE[p.f])p.f='foco';
 p.run=!!p.run&&+p.fim>0;if(p.run)p.fim=+p.fim;else delete p.fim;
 if(!(+p.tot>0))p.tot=p.cfg[p.f]*60;p.tot=+p.tot;
 if(!(+p.resta>=0)||+p.resta>p.tot)p.resta=p.tot;p.resta=+p.resta;
 p.n=Math.max(0,Math.round(+p.n||0));p.hn=+p.hn||0;p.hs=+p.hs||0;p.st=+p.st||0;p.ct=+p.ct||0;
 const hj=dia(Date.now());if(p.dia!==hj){p.dia=hj;p.hn=0;p.hs=0;if(!p.run&&p.f==='foco'&&p.resta>=p.tot)p.n=0}
 return p}
let P;
function le(){let p=null;try{p=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
 if(!p||typeof p!=='object')p={};
 const s=doS();
 if(s&&s.c&&s.ct>=(+p.ct||0)){p.cfg=s.c;p.ct=s.ct}
 if(s&&s.st&&s.stt>(+p.st||0)){for(const k of CAMPOS)p[k]=s.st[k];p.st=s.stt}
 return arruma(p)}
const guardaLocal=()=>{try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}};
/* manda para o progresso: o salvamento online sobe em alguns segundos e os outros aparelhos puxam */
function publica(){try{if(typeof S!=='object'||!S)return;const st={t:P.st};for(const k of CAMPOS)if(P[k]!==undefined)st[k]=P[k];
 S.pomo={cfg:Object.assign({},P.cfg,{t:P.ct}),st};if(typeof save==='function')save()}catch(e){}}
/* o relógio mudou aqui (começou, pausou, acabou…): vale desde agora, ou desde a hora em que a etapa acabou */
function grava(quando){P.st=quando||Date.now();guardaLocal();publica()}
function guardaCfg(){P.ct=Date.now();guardaLocal();publica()}
/* chegou do online um relógio ou uma opção mais nova (mexidos em outro aparelho) */
let reenvia=0;
function puxa(){const s=doS();if(!s)return;let mudou=false,velho=false;
 if(s.st&&s.stt>P.st){for(const k of CAMPOS)P[k]=s.st[k];P.st=s.stt;mudou=true;fechaAviso()}
 else if(P.st>s.stt)velho=true;
 if(s.c&&s.ct>P.ct){P.cfg=limpa(s.c);P.ct=s.ct;mudou=true}
 else if(P.ct>s.ct)velho=true;
 if(mudou){arruma(P);if(!P.run&&P.resta>=P.tot&&P.tot!==dur(P.f))P.tot=P.resta=dur(P.f);guardaLocal();P.run?acende():apaga();muda();preencheCfg()}
 /* o progresso ficou com uma versão mais velha que a deste aparelho: devolve a deste */
 if(velho&&!reenvia)reenvia=setTimeout(()=>{reenvia=0;const s2=doS();if(!s2||P.st>s2.stt||P.ct>s2.ct)publica()},1500)}
const resta=()=>P.run?Math.max(0,(P.fim-Date.now())/1000):P.resta;
const ocioso=()=>!P.run&&P.f==='foco'&&P.resta>=P.tot;
const dur=f=>P.cfg[f]*60;
/* o tempo de foco de verdade fica anotado no dia */
function soma(seg){const hj=dia(Date.now());if(P.dia!==hj){P.dia=hj;P.hn=0;P.hs=0}if(seg>=1)P.hs+=Math.round(seg)}
function etapa(f,liga){P.f=f;P.tot=P.resta=dur(f);P.run=!!liga;if(liga)P.fim=Date.now()+P.tot*1000;else delete P.fim}
/* fecha a etapa atual e prepara a próxima: depois do foco vem a pausa (a longa a cada N focos); depois de qualquer pausa, foco */
function avanca(completa,quieto){const f=P.f,fim=P.fim||Date.now();
 if(f==='foco'){if(completa){if(dia(fim)===dia(Date.now())){soma(P.tot);P.hn++}}else soma(P.tot-resta());P.n++}
 else if(f==='longa')P.n=0;
 const nx=f==='foco'?(P.n%P.cfg.cada===0?'longa':'curta'):'foco';
 etapa(nx,P.cfg.auto&&!quieto);return[f,nx]}

/* ---------- ações ---------- */
function muda(){relogio();atualiza()}
function comeca(){if(P.cfg.som)som0();if(P.run)return;P.fim=Date.now()+Math.max(1,P.resta)*1000;P.run=true;grava();acende();muda()}
function pausa(){if(!P.run)return;P.resta=Math.max(1,Math.ceil(resta()));P.run=false;delete P.fim;grava();apaga();muda()}
function zera(){if(P.f==='foco')soma(P.tot-resta());etapa(P.f,false);grava();apaga();muda()}
function pula(){if(P.cfg.som)som0();avanca(false,false);grava();P.run?acende():apaga();muda()}
function escolhe(f){if(!FASE[f]||f===P.f)return;if(P.f==='foco')soma(P.tot-resta());etapa(f,false);grava();apaga();muda()}
/* acabou o tempo: se outra aba já cuidou disso, só acompanha; se acabou faz tempo (site fechado), passa sem alarme */
function termina(){const ag=le();if(!ag.run||ag.fim!==P.fim){P=ag;muda();return}
 const quando=P.fim,quieto=Date.now()-P.fim>30*60000,[f,nx]=avanca(true,quieto);grava(quando);P.run?acende():apaga();if(!quieto)alerta(f,nx);muda()}

/* ---------- relógio ---------- */
let TM=0;
function relogio(){if(P.run&&!TM)TM=setInterval(tick,1000);else if(!P.run&&TM){clearInterval(TM);TM=0}}
function tick(){if(P.run&&resta()<=0){termina();return}atualiza()}

/* ---------- som, vibração, tela acesa e aviso do navegador ---------- */
let AC=null;
function som0(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=AC||new C();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function toca(f){if(!P.cfg.som)return;const a=som0();if(!a)return;const t0=a.currentTime+.05,N=f==='foco'?[880,880,1175]:[660,880];
 N.forEach((hz,i)=>{try{const o=a.createOscillator(),g=a.createGain(),t=t0+i*.3;o.type='sine';o.frequency.value=hz;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.26);
  o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.28)}catch(e){}})}
/* no iPhone o som só sai depois de um toque na página: o primeiro toque com o pomodoro correndo já libera */
addEventListener('pointerdown',()=>{if(P&&P.run&&P.cfg.som)som0()},{passive:true,capture:true});
let WL=null;
async function acende(){if(!P.cfg.acesa||!P.run||!('wakeLock' in navigator)||document.visibilityState!=='visible'||WL)return;
 try{WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}catch(e){WL=null}}
function apaga(){try{WL&&WL.release()}catch(e){}WL=null}
function notifica(t,c){if(!P.cfg.aviso||!('Notification' in window)||Notification.permission!=='granted'||document.visibilityState==='visible')return;
 try{const n=new Notification(t,{body:c,tag:'pomodoro',icon:'icone-180.png'});n.onclick=()=>{window.focus();n.close()}}catch(e){}}
const VIVO=document.createElement('div');VIVO.id='pomoVivo';VIVO.setAttribute('aria-live','polite');
VIVO.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';document.body.appendChild(VIVO);
function alerta(f,nx){toca(f);try{const ua=navigator.userActivation;if(navigator.vibrate&&(!ua||ua.hasBeenActive))navigator.vibrate([220,120,220,120,220])}catch(e){}
 const m=P.cfg[nx],nome=FASE[nx].n.toLowerCase(),txt=f==='foco'
  ?(P.run?`Foco concluído! A ${nome} de ${m} min já começou.`:`Foco concluído! Hora da ${nome} de ${m} min.`)
  :(P.run?`A pausa acabou. O próximo foco de ${m} min já começou.`:`A pausa acabou. Pronto para o próximo foco de ${m} min?`);
 VIVO.textContent=txt;notifica(f==='foco'?'🍅 Foco concluído':'☕ A pausa acabou',txt);if(!U.aberto)aviso(txt,nx)}

/* ---------- arrastar (dedo ou mouse) para qualquer lugar da tela ---------- */
let U={};try{U=JSON.parse(localStorage.getItem(KU)||'{}')||{}}catch(e){U={}}
const guardaU=()=>{try{localStorage.setItem(KU,JSON.stringify(U))}catch(e){}};
/* o lugar antigo do ícone no celular cobria o texto: começa preso na barra de cima (dá para arrastar para onde quiser) */
if(U.v!==2){U.v=2;if(MQ.matches)delete U.b;guardaU()}
const M=8;
/* coloca o elemento no lugar guardado (ou no lugar padrão), sem sair da tela */
function poe(el,pos,padrao){if(!el||!el.isConnected)return;const w=el.offsetWidth,h=el.offsetHeight;
 const p=pos&&isFinite(pos.x)&&isFinite(pos.y)?pos:padrao(w,h);
 el.style.left=Math.round(Math.min(Math.max(M,p.x),Math.max(M,innerWidth-w-M)))+'px';
 el.style.top=Math.round(Math.min(Math.max(M,p.y),Math.max(M,innerHeight-h-M)))+'px'}
/* um toque é clique; arrastar mais de 6 px move e não vale como clique (o movimento é ouvido na janela inteira,
   para o dedo ou o mouse não "escaparem" do ícone quando a mão vai rápido) */
function arrastavel(el,alca,solta){
 alca.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(e.pointerType==='mouse')e.preventDefault();
  const r=el.getBoundingClientRect(),s={id:e.pointerId,x0:e.clientX,y0:e.clientY,l:r.left,t:r.top,mov:false};
  const mv=ev=>{if(ev.pointerId!==s.id)return;const dx=ev.clientX-s.x0,dy=ev.clientY-s.y0;
   if(!s.mov){if(Math.hypot(dx,dy)<6)return;s.mov=true;if(el===BL&&presa)solta0();el.classList.add('pm-arrasta')}
   ev.preventDefault();const w=el.offsetWidth,h=el.offsetHeight;
   el.style.left=Math.round(Math.min(Math.max(4,s.l+dx),innerWidth-w-4))+'px';el.style.top=Math.round(Math.min(Math.max(4,s.t+dy),innerHeight-h-4))+'px'};
  const up=ev=>{if(ev.pointerId!==s.id)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   el.classList.remove('pm-arrasta');if(!s.mov)return;
   const f=x=>{x.stopImmediatePropagation();x.preventDefault()};el.addEventListener('click',f,{capture:true,once:true});setTimeout(()=>el.removeEventListener("click",f,{capture:true}),60);
   solta({x:parseFloat(el.style.left)||0,y:parseFloat(el.style.top)||0})};
  addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up)})}

/* ---------- ícone flutuante ---------- */
const BL=document.createElement('button');BL.type='button';BL.id='pomoBolha';BL.title='Pomodoro (arraste para mudar de lugar)';BL.setAttribute('aria-haspopup','dialog');
/* preso na barra de cima (celular, enquanto não for arrastado) ou flutuando */
let presa=false;
function lugarBL(){const t=document.getElementById('topo'),q=!!(MQ.matches&&t&&!U.b);if(q!==presa||!BL.isConnected){presa=q;BL.classList.toggle('presa',q);BL.style.left=BL.style.top='';
  if(q)t.insertBefore(BL,t.querySelector('#ghSelo'));else document.body.appendChild(BL)}else if(q&&BL.nextElementSibling===null&&t.querySelector('#ghSelo')&&t.lastElementChild===BL)t.insertBefore(BL,t.querySelector('#ghSelo'));
 if(!presa)poe(BL,U.b,padraoBolha)}
function solta0(){const r=BL.getBoundingClientRect();presa=false;BL.classList.remove('presa');document.body.appendChild(BL);BL.style.left=r.left+'px';BL.style.top=r.top+'px'}
/* lugar padrão: no celular, no canto de baixo à esquerda, acima das abas; no computador, à direita */
const padraoBolha=(w,h)=>MQ.matches?{x:14,y:innerHeight-h-100}:{x:innerWidth-w-24,y:innerHeight-h-84};
BL.addEventListener('click',()=>U.aberto?fecha():abre('cheio'));
arrastavel(BL,BL,p=>{const t=document.getElementById('topo');if(MQ.matches&&t&&p.y<t.getBoundingClientRect().bottom-20)delete U.b;else U.b=p;guardaU();lugarBL()});
let ultH='';
const base=()=>document.title.replace(/^(🍅|☕) \d+:\d\d · /,'');
function atualiza(){const r=resta(),f=FASE[P.f],oc=ocioso(),t=mmss(r),pr=P.tot?Math.min(1,Math.max(0,1-r/P.tot)):0;
 BL.classList.toggle('ativo',!oc);BL.classList.toggle('roda',P.run);BL.classList.toggle('pausa',P.f!=='foco');BL.style.setProperty('--p',pr.toFixed(4));
 const h=oc?'<span class="pm-ic" aria-hidden="true">🍅</span>':`<span class="pm-ic" aria-hidden="true">${f.ic}</span><span class="pm-t">${t}</span>`;
 if(h!==ultH){const larg=BL.offsetWidth;BL.innerHTML=h;ultH=h;if(!presa&&!BL.hidden&&BL.offsetWidth!==larg)poe(BL,{x:parseFloat(BL.style.left)||0,y:parseFloat(BL.style.top)||0},padraoBolha)}
 BL.setAttribute('aria-label',oc?'Abrir o pomodoro':`Abrir o pomodoro: ${f.n}${P.run?'':', parado'}, faltam ${t}`);
 const tb=base();document.title=P.run?`${f.ic} ${t} · ${tb}`:tb;
 if(box)atualizaBox(r,pr)}

/* ---------- painel (cheio ou pequeno) ---------- */
let box=null,refBolha=null;
const padraoPainel=(w,h)=>{if(MQ.matches){const t=document.getElementById('topo');return{x:(innerWidth-w)/2,y:(t?t.getBoundingClientRect().bottom:0)+8}}
 const r=refBolha;return r&&r.width?{x:r.right-w,y:r.top-h-10}:{x:innerWidth-w-24,y:innerHeight-h-24}};
function monta(){box=document.createElement('div');box.id='pomoBox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Pomodoro');
 box.innerHTML=`<div class="pm-cheio">
 <div class="pm-topo" title="Arraste para mudar de lugar"><span class="pm-grip" aria-hidden="true"></span><b>🍅 Pomodoro</b>
  <button type="button" class="pm-ib" data-a="mini" title="Diminuir" aria-label="Diminuir o pomodoro">${SV.menos}</button><button type="button" class="pm-ib" data-a="fecha" title="Fechar" aria-label="Fechar o pomodoro">${SV.x}</button></div>
 <div class="chips pm-fases" role="group" aria-label="Etapa">${Object.keys(FASE).map(f=>`<button type="button" class="chip" data-f="${f}">${FASE[f].n}</button>`).join('')}</div>
 <div class="pm-tempo" id="pmT"></div>
 <div class="meter pm-meter" aria-hidden="true"><i id="pmM"></i></div>
 <p class="pm-ciclo" id="pmC"></p>
 <div class="pm-acoes"><button type="button" class="b p pm-go" id="pmGo" data-a="go"></button><button type="button" class="b pm-ib2" data-a="zera" title="Zerar" aria-label="Zerar o tempo desta etapa">${SV.zera}</button><button type="button" class="b pm-ib2" data-a="pula" title="Pular para a próxima etapa" aria-label="Pular para a próxima etapa">${SV.pula}</button></div>
 <p class="sub pm-hoje" id="pmH"></p>
 <details class="pm-cfg"><summary>Ajustar tempos</summary>
  <div class="pm-grade">
   <label>Foco<span><input type="number" inputmode="numeric" min="1" max="120" data-c="foco"> min</span></label>
   <label>Pausa curta<span><input type="number" inputmode="numeric" min="1" max="60" data-c="curta"> min</span></label>
   <label>Pausa longa<span><input type="number" inputmode="numeric" min="1" max="90" data-c="longa"> min</span></label>
   <label>Pausa longa a cada<span><input type="number" inputmode="numeric" min="2" max="8" data-c="cada"> focos</span></label>
  </div>
  <label class="pm-ck"><input type="checkbox" data-k="auto"> Começar a próxima etapa sozinho</label>
  <label class="pm-ck"><input type="checkbox" data-k="som"> Tocar um som quando acabar</label>
  ${'wakeLock' in navigator?'<label class="pm-ck"><input type="checkbox" data-k="acesa"> Manter a tela acesa enquanto conta</label>':''}
  ${'Notification' in window?'<label class="pm-ck"><input type="checkbox" data-k="aviso"> Avisar também com o site em outra aba</label>':''}
  <p class="sub pm-nota" id="pmN"></p>
  <button type="button" class="b pm-lugar" data-a="lugar">Voltar o ícone e o painel para o lugar padrão</button>
 </details></div>
 <div class="pm-mini" title="Arraste para mudar de lugar"><span class="pm-mi-ic" id="pmMI" aria-hidden="true"></span><b class="pm-mi-t" id="pmMT"></b>
  <button type="button" class="pm-ib pm-mi-go" id="pmMG" data-a="go"></button><button type="button" class="pm-ib" data-a="cheio" title="Aumentar" aria-label="Aumentar o pomodoro">${SV.abre}</button><button type="button" class="pm-ib" data-a="fecha" title="Fechar" aria-label="Fechar o pomodoro">${SV.x}</button>
  <i class="pm-mi-bar" id="pmMB" aria-hidden="true"></i></div>`;
 document.body.appendChild(box);preencheCfg();
 box.addEventListener('click',clicaBox);box.addEventListener('change',mudaCfg);
 box.querySelector('.pm-cfg').addEventListener('toggle',()=>poe(box,U.p,padraoPainel));
 const solta=p=>{U.p=p;guardaU()};arrastavel(box,box.querySelector('.pm-topo'),solta);arrastavel(box,box.querySelector('.pm-mini'),solta)}
function preencheCfg(){if(!box)return;box.querySelectorAll('[data-c]').forEach(i=>{if(document.activeElement!==i)i.value=P.cfg[i.dataset.c]});box.querySelectorAll('[data-k]').forEach(i=>{i.checked=!!P.cfg[i.dataset.k]})}
/* mostra o que estava aberto: o painel (cheio ou pequeno) ou só o ícone */
function mostra(){if(U.aberto){if(!box)monta();box.classList.toggle('mini',U.modo==='mini');lugarBL();BL.hidden=!presa;atualiza();poe(box,U.p,padraoPainel)}
 else{if(box){box.remove();box=null}BL.hidden=false;atualiza();lugarBL()}}
function abre(m){refBolha=BL.hidden?null:BL.getBoundingClientRect();fechaAviso();U.aberto=true;U.modo=m||'cheio';guardaU();mostra();
 const g=box&&box.querySelector(U.modo==='mini'?'#pmMG':'#pmGo');if(g)g.focus({preventScroll:true})}
function fecha(){U.aberto=false;guardaU();mostra();BL.focus({preventScroll:true})}
function modo(m){U.modo=m;guardaU();box.classList.toggle('mini',m==='mini');atualiza();poe(box,U.p,padraoPainel);
 const g=box.querySelector(m==='mini'?'#pmMG':'#pmGo');if(g)g.focus({preventScroll:true})}
function atualizaBox(r,pr){const $=id=>box.querySelector('#'+id),cada=P.cfg.cada,t=mmss(r),f=FASE[P.f];
 box.classList.toggle('pausa',P.f!=='foco');box.classList.toggle('roda',P.run);
 $('pmT').textContent=t;$('pmM').style.width=(pr*100).toFixed(2)+'%';
 box.querySelectorAll('.pm-fases .chip').forEach(c=>{const on=c.dataset.f===P.f;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on?'true':'false')});
 $('pmGo').innerHTML=P.run?`${SV.pausa}<span>Pausar</span>`:`${SV.play}<span>${P.resta<P.tot?'Continuar':'Começar'}</span>`;
 const feitos=P.f==='longa'?cada:P.n%cada,rot=P.f==='foco'?`Foco ${feitos+1} de ${cada}`:f.n;
 $('pmC').innerHTML=`<span>${rot}${!P.run&&P.resta<P.tot?' · parado':''}</span><span class="pm-dots" role="img" aria-label="${feitos} de ${cada} focos até a pausa longa">${Array.from({length:cada},(_,i)=>`<i class="${i<feitos?'on':''}"></i>`).join('')}</span>`;
 $('pmH').textContent=P.hn||P.hs>=60?`Hoje: ${P.hn} ${P.hn===1?'foco completo':'focos completos'} · ${hm(P.hs)} de foco`:'Nenhum foco hoje ainda.';
 $('pmMI').textContent=f.ic;$('pmMT').textContent=t;$('pmMB').style.width=(pr*100).toFixed(2)+'%';
 const mg=$('pmMG'),ml=P.run?'Pausar':(P.resta<P.tot?'Continuar':'Começar');mg.innerHTML=P.run?SV.pausa:SV.play;mg.setAttribute('aria-label',ml);mg.title=ml}
function clicaBox(e){const a=e.target.closest('[data-a],[data-f]');if(!a)return;
 if(a.dataset.f){escolhe(a.dataset.f);return}
 const x=a.dataset.a;if(x==='fecha')fecha();else if(x==='mini')modo('mini');else if(x==='cheio')modo('cheio');
 else if(x==='go')P.run?pausa():comeca();else if(x==='zera')zera();else if(x==='pula')pula();
 else if(x==='lugar'){delete U.b;delete U.p;guardaU();refBolha=null;poe(box,null,padraoPainel);nota('Pronto: o ícone e o painel voltaram para o lugar padrão.')}}
const nota=t=>{const n=box&&box.querySelector('#pmN');if(n)n.textContent=t};
function mudaCfg(e){const i=e.target;
 if(i.dataset.c){const k=i.dataset.c,[a,b]=LIM[k],v=Math.min(b,Math.max(a,Math.round(+i.value||P.cfg[k])));i.value=v;P.cfg[k]=v;
  /* a etapa que ainda nem começou já passa a usar o tempo novo */
  if(k===P.f&&!P.run&&P.resta>=P.tot)P.tot=P.resta=v*60;guardaCfg();atualiza();return}
 if(!i.dataset.k)return;const k=i.dataset.k;P.cfg[k]=i.checked;nota('');
 if(k==='aviso'&&i.checked&&Notification.permission!=='granted'){
  Notification.requestPermission().then(p=>{if(p==='granted')return;P.cfg.aviso=false;guardaCfg();const c=box&&box.querySelector('[data-k=aviso]');if(c)c.checked=false;
   nota('O navegador não deixou o site mandar avisos. Dá para liberar nas configurações do navegador.')}).catch(()=>{})}
 if(k==='acesa')P.cfg.acesa?acende():apaga();
 if(k==='som'&&i.checked)som0();
 guardaCfg()}

/* ---------- aviso quando uma etapa acaba (com o painel fechado) ---------- */
let AV=null;
function aviso(txt,nx){fechaAviso();AV=document.createElement('div');AV.id='pomoAviso';if(nx!=='foco')AV.className='pausa';
 AV.innerHTML=`<p>${nx==='foco'?'☕':'🍅'} ${txt}</p><div class="pm-av-b">${P.run?'':`<button type="button" class="b p" data-a="go">${nx==='foco'?'Começar foco':'Começar pausa'}</button>`}<button type="button" class="b" data-a="x">Fechar</button></div>`;
 AV.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;e.stopPropagation();if(a.dataset.a==='go')comeca();fechaAviso()});
 document.body.appendChild(AV);posAviso()}
function fechaAviso(){if(AV){AV.remove();AV=null}}
function posAviso(){if(!AV)return;if(MQ.matches){const t=document.getElementById('topo');AV.style.top=Math.round(Math.max(0,t?t.getBoundingClientRect().bottom:0)+6)+'px'}else AV.style.top=''}

/* ---------- visual ---------- */
const st=document.createElement('style');st.id='pomoCss';st.textContent=`
#pomoBolha{position:fixed;z-index:210;left:0;top:0;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:52px;min-width:52px;padding:0;margin:0;border-radius:26px;
 border:1px solid rgba(255,255,255,.2);color:#fff;font:700 16px/1 var(--ui);font-variant-numeric:tabular-nums;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;
 background:linear-gradient(90deg,var(--pm-c) calc(var(--p,0)*100%),transparent 0),var(--side);box-shadow:0 8px 22px rgba(0,0,0,.28),0 2px 6px rgba(0,0,0,.14);--pm-c:rgba(245,196,49,.34)}
#pomoBolha[hidden]{display:none}
#pomoBolha.presa{position:static;height:36px;min-width:36px;border-radius:18px;gap:5px;font-size:14px;box-shadow:none;cursor:pointer;background:linear-gradient(90deg,var(--pm-c) calc(var(--p,0)*100%),transparent 0),rgba(255,255,255,.08)}
#pomoBolha.presa .pm-ic{font-size:17px}#pomoBolha.presa.ativo{padding:0 11px 0 9px}#pomoBolha.presa.ativo .pm-ic{font-size:15px}
#pomoBolha.pausa{--pm-c:rgba(90,207,140,.32)}
#pomoBolha.ativo{padding:0 16px 0 13px}
#pomoBolha .pm-ic{font-size:23px;line-height:1}
#pomoBolha.ativo .pm-ic{font-size:18px}
#pomoBolha.ativo:not(.roda) .pm-t{opacity:.72}
#pomoBolha:focus-visible{outline:2px solid var(--ipe);outline-offset:3px}
.pm-arrasta{cursor:grabbing!important;opacity:.94}
#pomoBox{position:fixed;z-index:211;left:0;top:0;width:min(350px,calc(100vw - 16px));max-height:calc(100vh - 16px);overflow:auto;margin:0;
 background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:0 16px 14px;box-shadow:0 18px 44px rgba(0,0,0,.3)}
#pomoBox.mini{width:auto;padding:0;overflow:hidden;border-radius:16px}
#pomoBox.mini .pm-cheio,#pomoBox:not(.mini) .pm-mini{display:none}
#pomoBox .pm-topo{position:relative;display:flex;align-items:center;gap:2px;margin:0 -8px 8px -4px;padding:16px 0 2px 4px;font-size:16px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
#pomoBox .pm-topo b{flex:1;min-width:0}
#pomoBox .pm-grip{position:absolute;left:50%;top:6px;width:38px;height:4px;margin-left:-19px;border-radius:2px;background:var(--line)}
#pomoBox .pm-ib{display:inline-grid;place-items:center;width:40px;height:40px;flex:none;padding:0;border:0;border-radius:12px;background:none;color:var(--mut);cursor:pointer}
#pomoBox .pm-ib:hover{background:var(--hov);color:var(--ink)}
#pomoBox .pm-ib svg,#pomoBox .pm-ib2 svg{width:18px;height:18px;display:block}
#pomoBox .pm-fases .chip{min-height:36px}
#pomoBox .pm-tempo{font:760 64px/1 var(--ui);font-stretch:112%;letter-spacing:-.02em;text-align:center;margin:20px 0 14px;font-variant-numeric:tabular-nums}
#pomoBox .pm-meter i{transition:width 1s linear}
#pomoBox.pausa .pm-meter i{background:var(--ok)}
#pomoBox .pm-ciclo{display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 14px;font-size:14px;color:var(--mut)}
#pomoBox .pm-dots{display:inline-flex;gap:5px}
#pomoBox .pm-dots i{width:9px;height:9px;border-radius:50%;border:1.5px solid var(--acc)}
#pomoBox .pm-dots i.on{background:var(--acc)}
#pomoBox .pm-acoes{display:flex;gap:8px}
#pomoBox .pm-acoes .b{min-height:48px;font-size:16px;cursor:pointer}
#pomoBox .pm-acoes .pm-go{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:700}
#pomoBox .pm-acoes .pm-go svg{width:18px;height:18px;flex:none}
#pomoBox .pm-ib2{width:54px;flex:none;display:inline-grid;place-items:center;padding:0}
#pomoBox .pm-hoje{text-align:center;margin:12px 0 2px;max-width:none}
#pomoBox .pm-cfg{margin-top:10px;border-top:1px solid var(--line);padding-top:6px}
#pomoBox .pm-cfg summary{cursor:pointer;font-weight:600;font-size:14.5px;padding:8px 0;color:var(--ink)}
#pomoBox .pm-grade{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin:6px 0 10px}
#pomoBox .pm-grade label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--mut)}
#pomoBox .pm-grade span{display:flex;align-items:center;gap:6px;color:var(--ink);font-size:14px}
#pomoBox .pm-grade input{width:66px;min-height:40px;padding:6px 8px;text-align:center}
#pomoBox .pm-ck{display:flex;align-items:center;gap:9px;font-size:14px;min-height:38px;cursor:pointer}
#pomoBox .pm-ck input{width:18px;height:18px;flex:none;accent-color:var(--acc)}
#pomoBox .pm-nota{margin:6px 0 0}#pomoBox .pm-nota:empty{display:none}
#pomoBox .pm-lugar{width:100%;min-height:42px;margin-top:10px;font-size:14px;cursor:pointer}
#pomoBox .pm-mini{position:relative;display:flex;align-items:center;gap:2px;padding:6px 6px 9px 12px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
#pomoBox .pm-mi-ic{font-size:18px;line-height:1}
#pomoBox .pm-mi-t{font:760 22px/1 var(--ui);font-stretch:108%;min-width:64px;margin:0 6px 0 6px;font-variant-numeric:tabular-nums}
#pomoBox .pm-mi-go{background:var(--acc);color:var(--onacc)}
#pomoBox .pm-mi-go:hover{background:var(--accd);color:var(--onacc)}
#pomoBox .pm-mi-bar{position:absolute;left:0;bottom:0;height:3px;width:0;background:var(--acc)}
#pomoBox.pausa .pm-mi-bar,#pomoBox.pausa .pm-mi-go{background:var(--ok)}
#pomoAviso{position:fixed;z-index:212;left:10px;right:10px;margin-left:auto;max-width:400px;display:flex;flex-direction:column;gap:10px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-left:4px solid var(--ipe);border-radius:16px;padding:12px 14px;box-shadow:0 14px 34px rgba(0,0,0,.25)}
#pomoAviso.pausa{border-left-color:var(--ok)}
#pomoAviso p{margin:0;font-size:15px;line-height:1.45}
#pomoAviso .pm-av-b{display:flex;gap:8px;justify-content:flex-end}
#pomoAviso .b{min-height:42px;cursor:pointer}
@media(min-width:761px){#pomoAviso{left:auto;right:24px;top:16px;width:360px}}
@media(prefers-reduced-motion:reduce){#pomoBox .pm-meter i{transition:none}}`;
document.head.appendChild(st);

/* ---------- liga tudo ---------- */
P=le();
/* primeira vez com o relógio sincronizado: o que este aparelho tem vai para o progresso */
{const s0=doS();if(!s0||(!s0.st&&P.st)||(!s0.c&&JSON.stringify(P.cfg)!==JSON.stringify(limpa({}))))publica()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box&&U.modo!=='mini'&&box.contains(document.activeElement))fecha()});
addEventListener('resize',()=>{if(box)poe(box,U.p,padraoPainel);if(!BL.hidden||presa)lugarBL();posAviso()});
/* o progresso pode ter chegado de outro aparelho (salvamento online): confere as opções */
const r0=window.render;if(typeof r0==='function')window.render=function(){const x=r0.apply(this,arguments);try{puxa()}catch(e){}return x};
/* outra aba mexeu no pomodoro */
addEventListener('storage',e=>{if(e.key===(window.__conta?__conta.nome(K):K)){P=le();P.run?acende():apaga();muda();preencheCfg()}
 else if(e.key===KU){try{U=JSON.parse(e.newValue||'{}')||{}}catch(x){U={}}mostra()}});
/* voltou para o site (celular desbloqueado, outra aba): confere se a etapa acabou enquanto isso */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;puxa();if(P.run&&resta()<=0)termina();else{atualiza();if(P.run)acende()}});
/* a bolha só se posiciona depois que a tela é desenhada: medir antes atrasava a abertura */
{const f=()=>{mostra();if(P.run&&resta()<=0)termina();else{muda();if(P.run)acende()}};/* aba aberta escondida não desenha quadros: aí vai direto */document.hidden?setTimeout(f,0):requestAnimationFrame(f)}
})();
