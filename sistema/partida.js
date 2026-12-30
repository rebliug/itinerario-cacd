/* Partida: todos os módulos já carregaram, então menu e tela são montados uma vez só.
   A tela sai na hora com o que está guardado; o sw.js confere por trás se saiu versão nova
   e, se saiu, ela entra logo depois com a tela congelada (sem piscar). */
(function(){
const VK='itin_volta',TK='itin_troca',ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
const SW=navigator.serviceWorker,TEM=!!SW&&(location.protocol==='https:'||/^(localhost|127\.)/.test(location.hostname));
const MINHA=(document.querySelector('meta[name=versao]')||{}).content||'';
let mostrou=false,nova=false,alvo='',mexeu=false,saiu=0,pediu=0,segue=null,voltou=0;
/* recarregou por causa de versão nova: volta para a mesma tela, no mesmo ponto */
let volta=null;try{volta=JSON.parse(ss.get(VK)||'null')}catch(e){}ss.set(VK,null);
if(!volta||!volta.p||Date.now()-volta.t>60000)volta=null;
/* F5 (ou voltar de outro site): abre onde estava. Aba nova começa no Painel, porque o sessionStorage é de cada aba */
const AK='itin_aqui';let nav='';try{nav=performance.getEntriesByType('navigation')[0].type}catch(e){}
if(!volta&&(nav==='reload'||nav==='back_forward'))try{volta=JSON.parse(ss.get(AK)||'null');if(!volta||!volta.p)volta=null}catch(e){volta=null}
const OND=window.__onde||{};
/* atalhos: #nota=ultima, #nota=nova, #nota=<código> e #ir=<página>. O endereço volta ao normal, para o F5 não repetir */
const PGS=new Set((typeof MENU!=='undefined'?MENU:[]).flatMap(([,it])=>it.map(x=>x[0])));
const HA=/^#(nota|ir)=([\w-]{1,40})$/.exec(location.hash);if(HA&&(HA[1]==='nota'||['aulas','horas','analise','revisar','livros'].includes(HA[2])||PGS.has(HA[2]))){history.replaceState(null,'',location.pathname+location.search);volta=HA[1]==='nota'?{p:'rascunho',o:HA[2]}:{p:HA[2]}}
addEventListener('hashchange',()=>{if(/^#(nota|ir)=/.test(location.hash))(window.__recarrega?__recarrega(true):location.reload())});
/* botão do meio do mouse num item do menu ou num atalho: abre a página numa aba nova (no programa do Windows também) */
const pgDe=e=>{const b=e.target.closest&&e.target.closest('button[onclick]');const m=b&&/^go\('([\w-]+)'\)$/.exec(b.getAttribute('onclick').trim());return m&&PGS.has(m[1])?m[1]:''};
addEventListener('mousedown',e=>{if(e.button===1&&pgDe(e))e.preventDefault()},true);
addEventListener('auxclick',e=>{if(e.button!==1)return;const p=pgDe(e);if(!p)return;e.preventDefault();e.stopPropagation();window.open(location.pathname+location.search+'#ir='+p,'_blank')},true);
if(volta){page=volta.p;if(volta.F)F=Object.assign(F,volta.F);if(volta.o!=null&&OND[page])try{OND[page].poe(volta.o)}catch(e){}}
/* o que está na tela agora: página, filtros, o que foi aberto dentro dela e a altura */
const aqui=b=>{const o={p:page,F,y:Math.round(scrollY),t:Date.now()};if(b)o.b=1;if(OND[page])try{const v=OND[page].le();if(v!=null)o.o=v}catch(e){}return o};
const guarda=()=>{if(mostrou)ss.set(AK,JSON.stringify(aqui()))};
/* o programa do computador pergunta onde a pessoa está, para reabrir no mesmo lugar */
window.__aqui=()=>mostrou?JSON.stringify(aqui()):null;
addEventListener('pagehide',guarda);addEventListener('beforeunload',guarda);
/* volta para a altura em que estava; insiste um pouco, porque aulas e questões chegam depois. Para se ele mexer na tela */
const rola=y=>{if(!y)return;let n=0;const f=()=>{if(mexeu||++n>40)return;const d=Math.abs(scrollY-y)>2;if(d)scrollTo(0,y);if(d||n<5)setTimeout(f,90)};requestAnimationFrame(f)};
function mostra(){if(mostrou)return;mostrou=true;clearTimeout(segue);window.__arranque=false;
 try{side()}catch(e){console.error(e);window.__erroGuarda&&__erroGuarda('partida, menu',e)}
 try{const s={p:page,F:JSON.parse(JSON.stringify(F))};if(page==='aulas'&&AC!=null)s.ac=AC;history.replaceState(s,'')}catch(e){}
 render();const q=document.getElementById('esq');
 /* quem estava numa nota não vê a página inicial nem o carregando: a tela fica lisa até a folha aparecer */
 if(q){if(q.classList.contains('lisa')&&page==='rascunho'){let n=0;const f=()=>{if(++n<100&&page==='rascunho'&&!document.querySelector('#rsc .nt-pg,.nt-jan,#ntL>*'))setTimeout(f,60);else setTimeout(()=>q.remove(),q.shadowRoot?350:0)/* o retrato só sai com a folha já desenhada */};f()}else if(q.shadowRoot){/* o retrato sai quando as aulas e o desenho da tela já chegaram */Promise.race([Promise.resolve(window.__privCarga).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]).then(()=>setTimeout(()=>q.remove(),500))}else q.remove()}
 if(volta)rola(volta.y);
 /* com a tela pronta: primeiro as aulas (já pedidas), depois os textos das questões do CACD, sem atrapalhar */
 Promise.resolve(window.__privCarga).catch(()=>{}).then(()=>(window.requestIdleCallback||(f=>setTimeout(f,200)))(()=>__traz('cacd').catch(()=>{}),{timeout:1500}))}
/* nada tocando, nada sendo escrito, nenhuma rodada, simulado ou janela aberta */
const livre=()=>{if(!mostrou)return true;const f=document.activeElement;
 if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox')return false;
 if(document.fullscreenElement||document.querySelector('#salaFr,#ytPlayer,#app iframe,#app video,#rpBarra:not([hidden]),#lt.on,#pomoAviso,body.menu-on,.dz-q,#rsc'))return false;
 try{if(page==='teste'||page==='simulado'&&SIM&&!SIM.fim||page==='flash'&&FCI||page==='discursivas'&&DI!=null||page==='deslizar'&&!document.querySelector('.dz-ini'))return false}catch(e){}return true};
/* a troca de versão não pisca: a tela fica congelada (retrato guardado na própria aba), só com a estrela girando no canto.
   Quem redesenha o retrato na volta é o script do index.html, antes de qualquer outra coisa */
const ESTRELA='<svg id="pvEst" viewBox="-12 -12 24 24" width="30" height="30" style="position:fixed;left:16px;bottom:16px;z-index:2147483000;color:#d97a2b;animation:itinGira 1.1s linear infinite" aria-hidden="true"><path fill="currentColor" d="M0-11 2.4-2.4 11 0 2.4 2.4 0 11-2.4 2.4-11 0-2.4-2.4Z"/></svg><style>@keyframes itinGira{to{transform:rotate(360deg)}}</style>';
function retrato(){if(!mostrou)return;try{const B0=document.body,c=B0.cloneNode(true),A=B0.querySelectorAll('canvas'),B=c.querySelectorAll('canvas');
 A.forEach((a,i)=>{const b=B[i];if(!a.width||!a.height||!a.offsetWidth){b.remove();return}const m=document.createElement('img'),e=getComputedStyle(a);m.id=a.id;m.className=a.className;try{m.src=a.toDataURL('image/webp',.8)}catch(x){b.remove();return}
  for(const k of['position','left','top','width','height','zIndex','transform','transformOrigin','opacity','display','mixBlendMode','margin'])m.style[k]=e[k];b.replaceWith(m)});
 c.querySelectorAll('script,iframe,video,audio,#esq,#pvEst,#nuvem').forEach(x=>x.remove());
 /* o que foi digitado ou marcado vai junto */
 const I=B0.querySelectorAll('input,textarea'),J=c.querySelectorAll('input,textarea');J.forEach((x,i)=>{const o=I[i];if(!o||o.type==='password'){x.removeAttribute('value');return}if(x.tagName==='TEXTAREA')x.textContent=o.value;else{o.checked?x.setAttribute('checked',''):x.removeAttribute('checked');if(o.type!=='file')x.setAttribute('value',o.value)}});
 let css='';for(const f of[...document.styleSheets,...(document.adoptedStyleSheets||[])])try{for(const g of f.cssRules)css+=(f.href?g.cssText.replace(/url\("(?!data:|#)([^"]+)"\)/g,(m,u)=>'url("'+new URL(u,f.href).href+'")'):g.cssText)+'\n'}catch(e){}
 css=css.replace(/:root/g,':is(html,.x)');/* dentro do retrato o :root não vale; o peso da regra fica o mesmo */
 const at=e=>[...e.attributes].map(a=>[a.name,a.value]);
 const rola=[...B0.querySelectorAll('#side')].map(x=>x.scrollTop)[0]||0;
 ss.set('itin_foto',JSON.stringify({css,h:at(document.documentElement),b:at(B0),t:c.innerHTML+ESTRELA,y:scrollY,l:rola}));
 const d=document.createElement('div');d.innerHTML=ESTRELA;(document.fullscreenElement||B0).appendChild(d)}catch(e){ss.set('itin_foto',null)}}
/* só tenta uma vez cada versão, para nunca ficar recarregando em círculo */
function troca(){if(!nova||!livre()||ss.get(TK)===alvo)return false;ss.set(TK,alvo);
 ss.set(VK,JSON.stringify(mostrou?aqui():Object.assign(volta||{p:page,F,y:0},{t:Date.now()})));retrato();location.reload();return true}
/* sem botão e sem aviso: a versão nova entra sozinha, nunca com vídeo aberto nem em tela cheia */
window.__atuBt=()=>{};
/* qualquer recarga da tela (F5, botão Recarregar, troca de conta ou de idioma, erro): congela o que está na tela com a estrela girando, em vez de piscar */
window.__recarrega=semVolta=>{try{if(!semVolta&&mostrou)ss.set(VK,JSON.stringify(aqui()));retrato()}catch(e){}location.reload()};
addEventListener('keydown',e=>{if(!mostrou||e.defaultPrevented)return;const f5=e.key==='F5'&&!e.ctrlKey&&!e.shiftKey&&!e.altKey||(e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&/^r$/i.test(e.key);if(f5&&e.repeat){e.preventDefault();return}if(e.key==='F5'&&!e.ctrlKey&&!e.shiftKey&&!e.altKey||(e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&/^r$/i.test(e.key)){e.preventDefault();__recarrega()}},true);
if(!TEM){mostra();return}
const ate=ms=>{clearTimeout(segue);segue=setTimeout(mostra,Math.max(0,ms-performance.now()))};
SW.addEventListener('message',e=>{const d=e.data||{};
 if(d.itin==='baixando'){if(!mostrou){ate(8000);const q=document.getElementById('esq');if(q)q.classList.add('nova')}return}
 if(d.itin!=='versao'||!d.v)return;try{localStorage.setItem('itin_conferido',Date.now())}catch(x){}nova=!!MINHA&&d.v!==MINHA;alvo=d.v; if(!mostrou){if(!(nova&&troca()))mostra()}
 else if(nova&&(!mexeu&&performance.now()<20000||Date.now()-voltou<6000))troca()});
if(SW.startMessages)SW.startMessages();
const pede=x=>{pediu=Date.now();const m={itin:'confere',extras:!!x};if(SW.controller)SW.controller.postMessage(m);else SW.ready.then(r=>r.active&&r.active.postMessage(m)).catch(()=>{})};
for(const n of['pointerdown','keydown','wheel','touchmove'])addEventListener(n,()=>{mexeu=true},{capture:true,passive:true,once:true});
/* a conferida de versão nova segue por trás; a tela não espera por ela */
if(SW.controller&&navigator.onLine!==false){pede(false);/* dentro do programa do Itinerário a tela sai na hora, sempre; versão nova troca depois, sem piscar */
 /* a tela sai na hora em todo aparelho (antes, no navegador, esperava até 1 segundo pela internet); versão nova troca depois, com a tela congelada, sem piscar */
 mostra()}else{mostra();if(navigator.onLine!==false)pede(false)}
SW.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
/* daqui a pouco adianta o que ainda não foi baixado (vídeos, imagem em imagem) */
setTimeout(()=>pede(true),6000);
/* com o site aberto, confere de 3 em 3 segundos se saiu versão nova */
setInterval(()=>{if(!document.hidden&&!nova&&navigator.onLine!==false&&Date.now()-pediu>2500)pede(false)},3000);
/* ao sair, já confere: se tiver versão nova, ela entra na volta */
document.addEventListener('visibilitychange',()=>{if(document.hidden){saiu=Date.now();if(Date.now()-pediu>60000)pede(false);return}
 voltou=Date.now();if(nova&&Date.now()-saiu>5000)troca();else if(Date.now()-pediu>15000)pede(false)});
/* voltou a internet ou a página saiu do congelador (iPhone): confere na hora */
addEventListener('online',()=>pede(false));addEventListener('pageshow',e=>{if(e.persisted){voltou=Date.now();pede(false)}});
window.__versaoNova=()=>nova;
/* com a nota aberta o site também se atualiza: espera uma pausa sem toque, guarda tudo e volta para a mesma folha. Vídeo aberto ou tela cheia: só quando a pessoa sai da tela */
let uToque=Date.now(),indo=false;for(const n of['pointerdown','pointermove','keydown','wheel','touchmove'])addEventListener(n,()=>{uToque=Date.now()},{capture:true,passive:true});
const PV2='#salaFr,#ytPlayer,#app iframe,#app video';
async function trocaNota(esc){if(indo||!nova||!mostrou||ss.get(TK)===alvo)return;const nt=window.__nt,na=document.getElementById('rsc');if(na){if(!nt||!nt.parada()||document.querySelector(PV2)||!esc&&document.fullscreenElement)return;indo=true;try{await nt.salva()}catch(e){indo=false;return}if(!esc&&Date.now()-uToque<1500){indo=false;return}ss.set(TK,alvo);ss.set(VK,JSON.stringify(aqui(true)));retrato();location.reload()}else if(!esc)troca()}
/* atualiza sozinho na primeira pausa: a tela volta no mesmo ponto, com o desfazer */
/* com o caderno na tela também: numa pausa sem toque guarda a nota, congela a imagem e volta na mesma folha (em tela cheia espera, para não sair dela) */
setInterval(()=>{if(!nova||document.hidden||Date.now()-uToque<1500)return;document.getElementById('rsc')?trocaNota(false):troca()},500);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&nova&&document.getElementById('rsc'))setTimeout(()=>{if(document.hidden)trocaNota(true)},1500)});
/* que versão cada aparelho está usando: vai junto com o progresso da pessoa */
(function(){if(window.__soLe||window.__conv)return;const UA=navigator.userAgent,nm=/iPhone/.test(UA)?'iPhone':/iPad/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1?'iPad':/Macintosh/.test(UA)?'Mac':/Android/.test(UA)?(Math.min(screen.width,screen.height)>=600?'tablet':'celular'):'computador',nav=/SamsungBrowser/.test(UA)?'Samsung':/Firefox/.test(UA)?'Firefox':/Edg\//.test(UA)?'Edge':/Chrome\//.test(UA)?'Chrome':'Safari';
 let id='';try{id=localStorage.getItem('itin_ap')||'';if(!id){id=Math.random().toString(36).slice(2,8);localStorage.setItem('itin_ap',id)}}catch(e){}if(!id)return;window.__meuAp=id;
 const diz=()=>{try{if(typeof S==='undefined'||document.hidden)return;const V=S.vers=S.vers||{},a=V[id],t=Date.now();const er=(window.__errosLista?__errosLista():[]).filter(e=>t-e.t<2*864e5).slice(-5).map(e=>[e.t,String(e.v).slice(0,12),String(e.onde).slice(0,30),String(e.msg).slice(0,120),String(e.pilha||'').replace(/https?:\/\/[^\s)]*\/([\w.]+)\?[^:\s)]*/g,'$1').slice(0,220)]),ue=er.length?er[er.length-1][0]:0;if(a&&a.v===MINHA&&t-a.t<18e5&&(a.ue||0)>=ue)return;V[id]={n:nm,b:nav,...(er.length?{er,ue}:{}),v:MINHA,t,d:a&&a.v===MINHA?a.d:t};for(const k in V)if(t-V[k].t>30*864e5)delete V[k];window.__ghLento=true;try{save()}finally{window.__ghLento=false}}catch(e){}};
 setTimeout(diz,9000);setInterval(()=>{if(Date.now()-uToque<60000)diz()},60000)})();
})();
