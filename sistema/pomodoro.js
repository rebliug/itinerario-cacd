/* Pomodoro: foco e pausa que seguem contando em qualquer página do site (e mesmo recarregando).
   No celular fica na barra de cima; no computador, no rodapé do menu lateral.
   Fica guardado só neste aparelho e não lança horas: as Horas de estudo já contam sozinhas o que você faz no site. */
(function(){
const K='itinerario_pomo',MQ=matchMedia('(max-width:760px)');
const FASE={foco:{n:'Foco',ic:'🍅'},curta:{n:'Pausa curta',ic:'☕'},longa:{n:'Pausa longa',ic:'☕'}};
const PAD={foco:25,curta:5,longa:15,cada:4,auto:false,som:true,acesa:false,aviso:false};
const LIM={foco:[1,120],curta:[1,60],longa:[1,90],cada:[2,8]};
const dia=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mmss=s=>{s=Math.max(0,Math.ceil(s-.05));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const hm=s=>{s=Math.round(s||0);const h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?h+'h'+(m?String(m).padStart(2,'0'):''):m+' min'};

/* ---------- estado ---------- */
let P;
function le(){let p=null;try{p=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
 if(!p||typeof p!=='object')p={};
 const c=Object.assign({},PAD,p.cfg&&typeof p.cfg==='object'?p.cfg:{});
 for(const k in LIM){const[a,b]=LIM[k];c[k]=Math.min(b,Math.max(a,Math.round(+c[k]||PAD[k])))}
 for(const k of['auto','som','acesa','aviso'])c[k]=!!c[k];
 p.cfg=c;if(!FASE[p.f])p.f='foco';
 p.run=!!p.run&&+p.fim>0;if(!p.run)delete p.fim;
 if(!(+p.tot>0))p.tot=c[p.f]*60;
 if(!(+p.resta>=0)||+p.resta>p.tot)p.resta=p.tot;
 p.n=Math.max(0,Math.round(+p.n||0));p.hn=+p.hn||0;p.hs=+p.hs||0;
 const hj=dia(Date.now());if(p.dia!==hj){p.dia=hj;p.hn=0;p.hs=0;if(!p.run&&p.f==='foco'&&p.resta>=p.tot)p.n=0}
 return p}
const grava=()=>{try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}};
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
 const quieto=Date.now()-P.fim>30*60000,[f,nx]=avanca(true,quieto);grava();P.run?acende():apaga();if(!quieto)alerta(f,nx);muda()}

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
 VIVO.textContent=txt;notifica(f==='foco'?'🍅 Foco concluído':'☕ A pausa acabou',txt);if(!box)aviso(txt,nx)}

/* ---------- botão (na barra de cima ou no rodapé do menu) ---------- */
let B=null,ultH='';
function botao(){if(B)return B;B=document.createElement('button');B.type='button';B.id='pomoBtn';B.title='Pomodoro';B.setAttribute('aria-haspopup','dialog');
 B.onclick=e=>{e.stopPropagation();box?fecha(false):abre()};return B}
function encaixa(){const b=botao();
 if(MQ.matches){const tt=document.getElementById('topoT');if(tt&&b.previousElementSibling!==tt)tt.after(b)}
 else{const ft=document.getElementById('sideFoot');if(ft){if(ft.firstElementChild!==b)ft.prepend(b)}else if(!b.isConnected)(document.getElementById('side')||document.body).appendChild(b)}
 posiciona();posAviso()}
const base=()=>document.title.replace(/^(🍅|☕) \d+:\d\d · /,'');
function atualiza(){const b=botao(),r=resta(),f=FASE[P.f],oc=ocioso(),t=mmss(r);
 b.classList.toggle('ativo',!oc);b.classList.toggle('roda',P.run);b.classList.toggle('pausa',P.f!=='foco');
 b.style.setProperty('--p',P.tot?Math.min(1,Math.max(0,1-r/P.tot)).toFixed(4):'0');
 const h=oc?'<span class="pm-ic" aria-hidden="true">🍅</span><span class="pm-rot">Pomodoro</span>'
  :`<span class="pm-ic" aria-hidden="true">${f.ic}</span><span class="pm-rot">${f.n}${P.run?'':' (parado)'}</span><span class="pm-t">${t}</span>`;
 if(h!==ultH){b.innerHTML=h;ultH=h}
 b.setAttribute('aria-label',oc?'Pomodoro':`Pomodoro: ${f.n}${P.run?'':', parado'}, faltam ${t}`);b.setAttribute('aria-expanded',box?'true':'false');
 const tb=base();document.title=P.run?`${f.ic} ${t} · ${tb}`:tb;
 if(box)atualizaBox(r)}

/* ---------- painel ---------- */
let box=null;
function abre(){if(box)return;fechaAviso();box=document.createElement('div');box.id='pomoBox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Pomodoro');
 box.innerHTML=`<div class="pm-topo"><b>🍅 Pomodoro</b><button type="button" class="pm-x" data-a="fecha" aria-label="Fechar o pomodoro">✕</button></div>
 <div class="chips pm-fases" role="group" aria-label="Etapa">${Object.keys(FASE).map(f=>`<button type="button" class="chip" data-f="${f}">${FASE[f].n}</button>`).join('')}</div>
 <div class="pm-tempo" id="pmT"></div>
 <div class="meter pm-meter" aria-hidden="true"><i id="pmM"></i></div>
 <p class="pm-ciclo" id="pmC"></p>
 <div class="pm-acoes"><button type="button" class="b p pm-go" id="pmGo" data-a="go"></button><button type="button" class="b" data-a="zera" title="Zerar" aria-label="Zerar o tempo desta etapa">↺</button><button type="button" class="b" data-a="pula" title="Pular para a próxima etapa" aria-label="Pular para a próxima etapa">⏭</button></div>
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
 </details>`;
 document.body.appendChild(box);
 box.querySelectorAll('[data-c]').forEach(i=>{i.value=P.cfg[i.dataset.c]});box.querySelectorAll('[data-k]').forEach(i=>{i.checked=!!P.cfg[i.dataset.k]});
 box.addEventListener('click',clicaBox);box.addEventListener('change',mudaCfg);
 posiciona();atualiza();const g=box.querySelector('#pmGo');if(g)g.focus({preventScroll:true})}
function fecha(volta){if(!box)return;box.remove();box=null;atualiza();if(volta)botao().focus({preventScroll:true})}
function atualizaBox(r){const $=id=>box.querySelector('#'+id),cada=P.cfg.cada;
 $('pmT').textContent=mmss(r);$('pmM').style.width=(P.tot?Math.min(1,1-r/P.tot)*100:0).toFixed(2)+'%';box.classList.toggle('pausa',P.f!=='foco');
 box.querySelectorAll('.pm-fases .chip').forEach(c=>{const on=c.dataset.f===P.f;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on?'true':'false')});
 $('pmGo').textContent=P.run?'⏸ Pausar':(P.resta<P.tot?'▶ Continuar':'▶ Começar');
 const feitos=P.f==='longa'?cada:P.n%cada,rot=P.f==='foco'?`Foco ${feitos+1} de ${cada}`:FASE[P.f].n;
 $('pmC').innerHTML=`<span>${rot}${!P.run&&P.resta<P.tot?' · parado':''}</span><span class="pm-dots" role="img" aria-label="${feitos} de ${cada} focos até a pausa longa">${Array.from({length:cada},(_,i)=>`<i class="${i<feitos?'on':''}"></i>`).join('')}</span>`;
 $('pmH').textContent=P.hn||P.hs>=60?`Hoje: ${P.hn} ${P.hn===1?'foco completo':'focos completos'} · ${hm(P.hs)} de foco`:'Nenhum foco hoje ainda.'}
function clicaBox(e){const a=e.target.closest('[data-a],[data-f]');if(!a)return;
 if(a.dataset.f){escolhe(a.dataset.f);return}
 const x=a.dataset.a;if(x==='fecha')fecha(true);else if(x==='go')P.run?pausa():comeca();else if(x==='zera')zera();else if(x==='pula')pula()}
const nota=t=>{const n=box&&box.querySelector('#pmN');if(n)n.textContent=t};
function mudaCfg(e){const i=e.target;
 if(i.dataset.c){const k=i.dataset.c,[a,b]=LIM[k],v=Math.min(b,Math.max(a,Math.round(+i.value||P.cfg[k])));i.value=v;P.cfg[k]=v;
  /* a etapa que ainda nem começou já passa a usar o tempo novo */
  if(k===P.f&&!P.run&&P.resta>=P.tot)P.tot=P.resta=v*60;grava();atualiza();return}
 if(!i.dataset.k)return;const k=i.dataset.k;P.cfg[k]=i.checked;nota('');
 if(k==='aviso'&&i.checked&&Notification.permission!=='granted'){
  Notification.requestPermission().then(p=>{if(p==='granted')return;P.cfg.aviso=false;grava();const c=box&&box.querySelector('[data-k=aviso]');if(c)c.checked=false;
   nota('O navegador não deixou o site mandar avisos. Dá para liberar nas configurações do navegador.')}).catch(()=>{})}
 if(k==='acesa')P.cfg.acesa?acende():apaga();
 if(k==='som'&&i.checked)som0();
 grava()}
function posiciona(){if(!box)return;
 if(MQ.matches){const t=document.getElementById('topo'),y=Math.max(0,t?t.getBoundingClientRect().bottom:0);box.style.top=Math.round(y+6)+'px';box.style.bottom='';box.style.left='';box.style.maxHeight=Math.max(240,innerHeight-y-16)+'px'}
 else{const sd=document.getElementById('side'),x=sd?sd.getBoundingClientRect().right:0;box.style.left=Math.round(x+12)+'px';box.style.top='';box.style.bottom='16px';box.style.maxHeight=(innerHeight-32)+'px'}}

/* ---------- aviso quando uma etapa acaba (em qualquer página) ---------- */
let AV=null;
function aviso(txt,nx){fechaAviso();AV=document.createElement('div');AV.id='pomoAviso';if(nx!=='foco')AV.className='pausa';
 AV.innerHTML=`<p>${nx==='foco'?'☕':'🍅'} ${txt}</p><div class="pm-av-b">${P.run?'':`<button type="button" class="b p" data-a="go">${nx==='foco'?'▶ Começar foco':'▶ Começar pausa'}</button>`}<button type="button" class="b" data-a="x">Fechar</button></div>`;
 AV.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;e.stopPropagation();if(a.dataset.a==='go')comeca();fechaAviso()});
 document.body.appendChild(AV);posAviso()}
function fechaAviso(){if(AV){AV.remove();AV=null}}
function posAviso(){if(!AV)return;if(MQ.matches){const t=document.getElementById('topo');AV.style.top=Math.round(Math.max(0,t?t.getBoundingClientRect().bottom:0)+6)+'px'}else AV.style.top=''}

/* ---------- visual ---------- */
const st=document.createElement('style');st.id='pomoCss';st.textContent=`
#pomoBtn{cursor:pointer;-webkit-tap-highlight-color:transparent;font-variant-numeric:tabular-nums;--pm-c:rgba(245,196,49,.3)}
#pomoBtn.pausa{--pm-c:rgba(90,207,140,.3)}
#pomoBtn .pm-ic{font-size:16px;line-height:1}
#pomoBtn:focus-visible{outline:2px solid var(--ipe);outline-offset:2px}
@media(max-width:760px){
 #topo #pomoBtn{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:38px;min-width:38px;padding:0;margin:0;border-radius:19px;
  border:1px solid rgba(255,255,255,.18);color:#fff;font:700 14.5px/1 var(--ui);background:linear-gradient(90deg,var(--pm-c) calc(var(--p,0)*100%),rgba(255,255,255,.08) 0)}
 #topo #pomoBtn.ativo{padding:0 12px 0 10px}
 #topo #pomoBtn .pm-rot{display:none}
 #topo #pomoBtn.ativo:not(.roda) .pm-t{opacity:.72}
}
@media(min-width:761px){
 #pomoBtn{display:flex;align-items:center;gap:8px;width:100%;margin:0 0 8px;padding:9px 12px;border:0;border-radius:10px;color:var(--sidet);font:600 13px/1.3 var(--ui);text-align:left;
  background:linear-gradient(90deg,var(--pm-c) calc(var(--p,0)*100%),rgba(255,255,255,.06) 0)}
 #pomoBtn:hover{color:#fff;background:linear-gradient(90deg,var(--pm-c) calc(var(--p,0)*100%),rgba(255,255,255,.12) 0)}
 #pomoBtn .pm-rot{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #pomoBtn .pm-t{font-weight:700;color:#fff}
 #pomoBtn.ativo:not(.roda) .pm-t{opacity:.72}
}
#pomoBox{position:fixed;z-index:120;left:10px;right:10px;margin-left:auto;max-width:400px;overflow:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:12px 16px 14px;box-shadow:0 16px 40px rgba(0,0,0,.28)}
@media(min-width:761px){#pomoBox{right:auto;width:340px;margin:0}}
#pomoBox .pm-topo{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 -6px 8px 0;font-size:16px}
#pomoBox .pm-x{width:40px;height:40px;border:0;background:none;color:var(--mut);font-size:17px;border-radius:12px;cursor:pointer}
#pomoBox .pm-x:hover{background:var(--hov);color:var(--ink)}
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
#pomoBox .pm-acoes .pm-go{flex:1;font-weight:700}
#pomoBox .pm-acoes .b:not(.pm-go){width:54px;flex:none}
#pomoBox .pm-hoje{text-align:center;margin:12px 0 2px;max-width:none}
#pomoBox .pm-cfg{margin-top:10px;border-top:1px solid var(--line);padding-top:6px}
#pomoBox .pm-cfg summary{cursor:pointer;font-weight:600;font-size:14.5px;padding:8px 0;color:var(--ink)}
#pomoBox .pm-grade{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin:6px 0 10px}
#pomoBox .pm-grade label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--mut)}
#pomoBox .pm-grade span{display:flex;align-items:center;gap:6px;color:var(--ink);font-size:14px}
#pomoBox .pm-grade input{width:66px;min-height:40px;padding:6px 8px;text-align:center}
#pomoBox .pm-ck{display:flex;align-items:center;gap:9px;font-size:14px;min-height:38px;cursor:pointer}
#pomoBox .pm-ck input{width:18px;height:18px;flex:none;accent-color:var(--acc)}
#pomoBox .pm-nota:empty{display:none}
#pomoAviso{position:fixed;z-index:130;left:10px;right:10px;margin-left:auto;max-width:400px;display:flex;flex-direction:column;gap:10px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-left:4px solid var(--ipe);border-radius:16px;padding:12px 14px;box-shadow:0 14px 34px rgba(0,0,0,.25)}
#pomoAviso.pausa{border-left-color:var(--ok)}
#pomoAviso p{margin:0;font-size:15px;line-height:1.45}
#pomoAviso .pm-av-b{display:flex;gap:8px;justify-content:flex-end}
#pomoAviso .b{min-height:42px;cursor:pointer}
@media(min-width:761px){#pomoAviso{left:auto;right:24px;top:16px;width:360px}}
@media(prefers-reduced-motion:reduce){#pomoBox .pm-meter i{transition:none}}`;
document.head.appendChild(st);

/* ---------- liga tudo ---------- */
P=le();
document.addEventListener('click',e=>{if(box&&!box.contains(e.target)&&!botao().contains(e.target))fecha(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box)fecha(true)});
addEventListener('resize',()=>{posiciona();posAviso()});
MQ.addEventListener?MQ.addEventListener('change',encaixa):MQ.addListener(encaixa);
/* a barra de cima e o menu lateral são redesenhados: o botão volta para o lugar dele */
const r0=window.render;if(typeof r0==='function')window.render=function(){const x=r0.apply(this,arguments);encaixa();return x};
const s0=window.side;if(typeof s0==='function')window.side=function(){const x=s0.apply(this,arguments);encaixa();return x};
/* outra aba mexeu no pomodoro */
addEventListener('storage',e=>{if(e.key!==K)return;P=le();P.run?acende():apaga();muda();
 if(box){box.querySelectorAll('[data-c]').forEach(i=>{if(document.activeElement!==i)i.value=P.cfg[i.dataset.c]});box.querySelectorAll('[data-k]').forEach(i=>{i.checked=!!P.cfg[i.dataset.k]})}});
/* voltou para o site (celular desbloqueado, outra aba): confere se a etapa acabou enquanto isso */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;if(P.run&&resta()<=0)termina();else{atualiza();if(P.run)acende()}});
encaixa();
if(P.run&&resta()<=0)termina();else{muda();if(P.run)acende()}
})();
