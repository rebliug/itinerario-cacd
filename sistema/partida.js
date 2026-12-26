/* Partida: todos os módulos já carregaram, então menu e tela são montados uma vez só.
   Antes de mostrar, espera o sw.js dizer se saiu versão nova (ele confere na internet enquanto o site carrega):
   se saiu, recarrega já na nova, sem mostrar a antiga. Com internet ruim não espera: abre com o que está guardado. */
(function(){
const VK='itin_volta',TK='itin_troca',ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
const SW=navigator.serviceWorker,TEM=!!SW&&(location.protocol==='https:'||/^(localhost|127\.)/.test(location.hostname));
const MINHA=(document.querySelector('meta[name=versao]')||{}).content||'';
let mostrou=false,nova=false,alvo='',mexeu=false,saiu=0,pediu=0,segue=null;
/* recarregou por causa de versão nova: volta para a mesma tela, no mesmo ponto */
let volta=null;try{volta=JSON.parse(ss.get(VK)||'null')}catch(e){}ss.set(VK,null);
if(!volta||!volta.p||Date.now()-volta.t>60000)volta=null;
/* F5 (ou voltar de outro site): abre onde estava. Aba nova começa no Painel, porque o sessionStorage é de cada aba */
const AK='itin_aqui';let nav='';try{nav=performance.getEntriesByType('navigation')[0].type}catch(e){}
if(!volta&&(nav==='reload'||nav==='back_forward'))try{volta=JSON.parse(ss.get(AK)||'null');if(!volta||!volta.p)volta=null}catch(e){volta=null}
const OND=window.__onde||{};
/* atalhos: #nota=ultima, #nota=nova, #nota=<código> e #ir=<página>. O endereço volta ao normal, para o F5 não repetir */
const HA=/^#(nota|ir)=([\w-]{1,40})$/.exec(location.hash);if(HA&&(HA[1]==='nota'||['aulas','horas','analise','revisar','livros'].includes(HA[2]))){history.replaceState(null,'',location.pathname+location.search);volta=HA[1]==='nota'?{p:'rascunho',o:HA[2]}:{p:HA[2]}}
addEventListener('hashchange',()=>{if(/^#(nota|ir)=/.test(location.hash))location.reload()});
if(volta){page=volta.p;if(volta.F)F=Object.assign(F,volta.F);if(volta.o!=null&&OND[page])try{OND[page].poe(volta.o)}catch(e){}}
/* o que está na tela agora: página, filtros, o que foi aberto dentro dela e a altura */
const aqui=b=>{const o={p:page,F,y:Math.round(scrollY),t:Date.now()};if(b)o.b=1;if(OND[page])try{const v=OND[page].le();if(v!=null)o.o=v}catch(e){}return o};
const guarda=()=>{if(mostrou)ss.set(AK,JSON.stringify(aqui()))};
addEventListener('pagehide',guarda);addEventListener('beforeunload',guarda);
/* volta para a altura em que estava; insiste um pouco, porque aulas e questões chegam depois. Para se ele mexer na tela */
const rola=y=>{if(!y)return;let n=0;const f=()=>{if(mexeu||++n>40)return;const d=Math.abs(scrollY-y)>2;if(d)scrollTo(0,y);if(d||n<5)setTimeout(f,90)};requestAnimationFrame(f)};
function mostra(){if(mostrou)return;mostrou=true;clearTimeout(segue);window.__arranque=false;setTimeout(aviso,0);
 try{side()}catch(e){console.error(e);window.__erroGuarda&&__erroGuarda('partida, menu',e)}
 try{const s={p:page,F:JSON.parse(JSON.stringify(F))};if(page==='aulas'&&AC!=null)s.ac=AC;history.replaceState(s,'')}catch(e){}
 render();const q=document.getElementById('esq');
 /* quem estava numa nota não vê a página inicial nem o carregando: a tela fica lisa até a folha aparecer */
 if(q){if(q.classList.contains('nota')&&page==='rascunho'){let n=0;const f=()=>{if(++n<100&&page==='rascunho'&&!document.querySelector('#rsc .nt-pg,.nt-jan,#ntL>*'))setTimeout(f,60);else q.remove()};f()}else q.remove()}
 if(volta)rola(volta.y);
 if(volta&&volta.b)recado('Site atualizado.');
 /* com a tela pronta: primeiro as aulas (já pedidas), depois os textos das questões do CACD, sem atrapalhar */
 Promise.resolve(window.__privCarga).catch(()=>{}).then(()=>(window.requestIdleCallback||(f=>setTimeout(f,200)))(()=>__traz('cacd').catch(()=>{}),{timeout:1500}))}
/* nada tocando, nada sendo escrito, nenhuma rodada, simulado ou janela aberta */
const livre=()=>{if(!mostrou)return true;const f=document.activeElement;
 if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox')return false;
 if(document.querySelector('#salaFr,#ytPlayer,#app iframe,#app video,#rpBarra:not([hidden]),#lt.on,#pomoAviso,body.menu-on,.dz-q,#rsc'))return false;
 try{if(page==='teste'||page==='simulado'&&SIM&&!SIM.fim||page==='flash'&&FCI||page==='discursivas'&&DI!=null||page==='deslizar'&&!document.querySelector('.dz-ini'))return false}catch(e){}return true};
/* só tenta uma vez cada versão, para nunca ficar recarregando em círculo */
function troca(){if(!nova||!livre()||ss.get(TK)===alvo)return false;ss.set(TK,alvo);
 ss.set(VK,JSON.stringify(mostrou?aqui():Object.assign(volta||{p:page,F,y:0},{t:Date.now()})));location.reload();return true}
/* botão de atualizar: busca a versão nova e volta para a mesma tela, no mesmo ponto */
const bt=document.createElement('button');bt.type='button';bt.id='atuBtn';bt.title='Atualizar o site';bt.setAttribute('aria-label','Atualizar o site');
bt.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4L3 9.5"/><path d="M3 4v5.5h5.5"/><path d="M4 13a8 8 0 0 0 14.3 4L21 14.5"/><path d="M21 20v-5.5h-5.5"/></svg>';
let pedido=null,rc=null;
function recado(t){if(!rc){rc=document.createElement('div');rc.id='atuMsg';rc.setAttribute('role','status');document.body.appendChild(rc)}rc.textContent=t;rc.classList.add('on');clearTimeout(rc._t);rc._t=setTimeout(()=>rc.classList.remove('on'),2600)}
/* saiu versão nova: um aviso pequeno no canto de baixo, à esquerda, em qualquer tela, inclusive com a nota aberta. Tocou, atualiza e volta para o mesmo lugar */
let av=null;function aviso(){const ver=nova&&mostrou&&!window.__soLe&&ss.get(TK)!==alvo;if(!ver){if(av){av.remove();av=null}return}if(av)return;av=document.createElement('div');av.id='atuAv';av.setAttribute('role','status');av.innerHTML='<b>Atualização pronta</b><button type="button">Atualizar</button>';
 const p=e=>e.stopPropagation();for(const n of['pointerdown','pointerup','click'])av.addEventListener(n,p);av.querySelector('button').onclick=async e=>{const b=e.currentTarget;b.disabled=true;b.textContent='Atualizando';try{if(document.getElementById('rsc')&&window.__nt)await __nt.salva()}catch(x){}jaVai()};
 (document.fullscreenElement||document.body).appendChild(av)}
document.addEventListener('fullscreenchange',()=>{if(av)(document.fullscreenElement||document.body).appendChild(av)});
const marcaBt=()=>{aviso();bt.classList.toggle('tem',nova);bt.title=nova?'Versão nova: atualizar':'Atualizar o site';bt.setAttribute('aria-label',bt.title)};
const solta=t=>{clearTimeout(pedido);pedido=null;bt.classList.remove('gira');bt.disabled=false;if(t)recado(t)};
const jaVai=()=>{ss.set(TK,alvo);ss.set(VK,JSON.stringify(aqui(true)));location.reload()};
bt.onclick=()=>{if(pedido)return;if(navigator.onLine===false)return recado('Sem internet.');if(!TEM||!SW.controller){ss.set(VK,JSON.stringify(aqui(true)));location.reload();return}
 bt.classList.add('gira');bt.disabled=true;pedido=setTimeout(()=>{if(nova)jaVai();else solta('Não deu para conferir agora.')},20000);pede(false)};
/* com o menu lateral escondido (computador), o botão fica embaixo do ☰ */
let ond=null;const poe=()=>{if(!ond)return;const[t,c,cel]=ond,d=cel?t:document.body.classList.contains('menu-fechado')?document.body:c;if(d&&bt.parentNode!==d)d.appendChild(bt)};
window.__atuBt=(t,c,cel)=>{ond=[t,c,cel];poe()};new MutationObserver(poe).observe(document.body,{attributes:true,attributeFilter:['class']});window.__encaixaTopo&&__encaixaTopo();
if(!TEM){mostra();return}
const ate=ms=>{clearTimeout(segue);segue=setTimeout(mostra,Math.max(0,ms-performance.now()))};
SW.addEventListener('message',e=>{const d=e.data||{};
 if(d.itin==='baixando'){if(!mostrou){ate(8000);const q=document.getElementById('esq');if(q)q.classList.add('nova')}return}
 if(d.itin!=='versao'||!d.v)return;nova=!!MINHA&&d.v!==MINHA;alvo=d.v;marcaBt();if(pedido&&mostrou){if(nova)jaVai();else solta('Já está na versão mais nova.');return}
 if(!mostrou){if(!(nova&&troca()))mostra()}
 else if(nova&&!mexeu&&performance.now()<20000)troca()});
if(SW.startMessages)SW.startMessages();
const pede=x=>{pediu=Date.now();const m={itin:'confere',extras:!!x};if(SW.controller)SW.controller.postMessage(m);else SW.ready.then(r=>r.active&&r.active.postMessage(m)).catch(()=>{})};
for(const n of['pointerdown','keydown','wheel','touchmove'])addEventListener(n,()=>{mexeu=true},{capture:true,passive:true,once:true});
/* primeira visita (ainda sem cópia) ou sem internet: mostra direto; senão espera a resposta por até 1 segundo desde o começo */
if(SW.controller&&navigator.onLine!==false){pede(false);ate(1000)}else{mostra();if(navigator.onLine!==false)pede(false)}
SW.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
/* daqui a pouco adianta o que ainda não foi baixado (vídeos, imagem em imagem) */
setTimeout(()=>pede(true),6000);
/* com o site aberto, confere de 3 em 3 minutos: se saiu versão nova, o botão de atualizar ganha o ! */
setInterval(()=>{if(!document.hidden&&!nova&&navigator.onLine!==false&&Date.now()-pediu>25000)pede(false)},10000);
/* ao sair, já confere: se tiver versão nova, ela entra na volta */
document.addEventListener('visibilitychange',()=>{if(document.hidden){saiu=Date.now();if(Date.now()-pediu>60000)pede(false);return}
 if(nova&&Date.now()-saiu>5000)troca();else if(Date.now()-pediu>300000)pede(false)});
window.__versaoNova=()=>nova;
/* com a nota aberta o site também se atualiza: espera uma pausa sem toque, guarda tudo e volta para a mesma folha. Vídeo aberto ou tela cheia: só quando a pessoa sai da tela */
let uToque=Date.now(),indo=false;for(const n of['pointerdown','pointermove','keydown','wheel','touchmove'])addEventListener(n,()=>{uToque=Date.now()},{capture:true,passive:true});
const PV2='#salaFr,#ytPlayer,#app iframe,#app video';
async function trocaNota(esc){if(indo||!nova||!mostrou||ss.get(TK)===alvo)return;const nt=window.__nt,na=document.getElementById('rsc');if(na){if(!nt||!nt.parada()||document.querySelector(PV2)||!esc&&document.fullscreenElement)return;indo=true;try{await nt.salva()}catch(e){indo=false;return}if(!esc&&Date.now()-uToque<9000){indo=false;return}ss.set(TK,alvo);ss.set(VK,JSON.stringify(aqui(true)));location.reload()}else if(!esc)troca()}
/* atualiza sozinho na primeira pausa: a tela volta no mesmo ponto, com o desfazer */
setInterval(()=>{if(!nova||document.hidden||Date.now()-uToque<12000)return;if(document.getElementById('rsc'))trocaNota(false);else troca()},3000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&nova&&document.getElementById('rsc'))setTimeout(()=>{if(document.hidden)trocaNota(true)},1500)});
/* que versão cada aparelho está usando: vai junto com o progresso da pessoa */
(function(){if(window.__soLe||window.__conv)return;const UA=navigator.userAgent,nm=/iPhone/.test(UA)?'iPhone':/iPad/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1?'iPad':/Macintosh/.test(UA)?'Mac':/Android/.test(UA)?(Math.min(screen.width,screen.height)>=600?'tablet':'celular'):'computador',nav=/SamsungBrowser/.test(UA)?'Samsung':/Firefox/.test(UA)?'Firefox':/Edg\//.test(UA)?'Edge':/Chrome\//.test(UA)?'Chrome':'Safari';
 let id='';try{id=localStorage.getItem('itin_ap')||'';if(!id){id=Math.random().toString(36).slice(2,8);localStorage.setItem('itin_ap',id)}}catch(e){}if(!id)return;window.__meuAp=id;
 const diz=()=>{try{if(typeof S==='undefined'||document.hidden)return;const V=S.vers=S.vers||{},a=V[id],t=Date.now();const er=(window.__errosLista?__errosLista():[]).filter(e=>t-e.t<2*864e5).slice(-5).map(e=>[e.t,String(e.v).slice(0,12),String(e.onde).slice(0,30),String(e.msg).slice(0,120),String(e.pilha||'').replace(/https?:\/\/[^\s)]*\/([\w.]+)\?[^:\s)]*/g,'$1').slice(0,220)]),ue=er.length?er[er.length-1][0]:0;if(a&&a.v===MINHA&&t-a.t<18e5&&(a.ue||0)>=ue)return;V[id]={n:nm,b:nav,...(er.length?{er,ue}:{}),v:MINHA,t,d:a&&a.v===MINHA?a.d:t};for(const k in V)if(t-V[k].t>30*864e5)delete V[k];window.__ghLento=true;try{save()}finally{window.__ghLento=false}}catch(e){}};
 setTimeout(diz,9000);setInterval(()=>{if(Date.now()-uToque<60000)diz()},60000)})();
})();
