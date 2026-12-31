/* alarme.js: alarme de foco. Quem vigia é o programa do Windows (janela ativa e tempo parado), sem gastar internet nem Claude;
   aqui ficam os ajustes, o botão "Estudando no papel" e o aviso nos outros aparelhos (tablet, celular), que chega pela mesma sala da tecla de pausa. */
(function(){if(window.__soLe||window.__conv)return;
const K='itin_alarme',KP='itin_alarme_papel',E=window.EXTRA=window.EXTRA||{};
const ESTUDO='itinerário, wikipedia, wikipédia, instituto diplomacia, gran cursos, qconcursos, tec concursos, pci concursos, estratégia concursos, planalto, senado, câmara, itamaraty, funag, ipea, ibge, britannica, khan academy, obsidian, palácio mental, .pdf, acrobat, aula, curso, concurso, cacd, enem, encceja, história, geografia, economia, direito, português, gramática, redação, inglês, espanhol, francês, diplomacia, política, questões, simulado, resumo, revisão, documentário, lecture, course, explained';
const DIST='youtube, instagram, facebook, tiktok, twitter, x.com, reddit, netflix, prime video, disney+, twitch, kwai, pinterest, shopee, mercado livre, steam, epic games, roblox';
const PAD={on:true,fora:10,longe:20,ini:8,fim:22,estudo:ESTUDO,dist:DIST};
const le=()=>{let o={};try{o=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}return Object.assign({},PAD,o)};
const grava=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
const papelAte=()=>{const v=+(localStorage.getItem(KP)||0);return v>Date.now()?v:0};
const lista=t=>String(t||'').toLowerCase().split(/[,\n]/).map(x=>x.trim()).filter(Boolean).slice(0,200);
/* outro aparelho (tablet, celular) usado há menos de 5 minutos: a pessoa está estudando lá */
const outro=()=>{try{const s=window.__ctl&&__ctl.sala;if(!s)return false;const ag=Date.now(),meu=localStorage.getItem('itin_ap');return s.pares().some(p=>{let c=p.cx;if(p.x&&p.x.t&&p.xt&&(!c||p.xt>c.em))c={t:p.x.t,o:+p.x.o||0,ap:String(p.x.ap||''),em:p.xt};return c&&c.ap!==meu&&c.t!=='computador'&&ag-c.em<45000&&c.o+(ag-c.em)<5*60e3})}catch(e){return false}};
const manda=m=>{const c=window.__ctl;if(!c)return;c.entra().then(s=>{if(s)try{s.vivo(m)}catch(e){}})};
/* "Estudando no papel": pausa o alarme por um tempo, aqui e nos outros aparelhos */
function papel(min){const ate=min?Date.now()+min*60e3:0;try{localStorage.setItem(KP,String(ate))}catch(e){}manda({a:'papel',ate});fecha();if(page==='alarme')E.alarme();toast(min?`📝 Alarme pausado até ${hora(ate)}`:'Alarme ligado de novo')}
const hora=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
/* o programa pergunta isto a cada 15 s */
window.__alarme={cfg:()=>{const o=le();return{on:!!o.on,fora:+o.fora||10,longe:+o.longe||20,ini:+o.ini,fim:+o.fim,estudo:lista(o.estudo),dist:lista(o.dist),papel:papelAte()||(window.__pomoDescanso&&__pomoDescanso()?Date.now()+60e3:0),outro:outro()}},
 avisa:t=>{t=String(t).slice(0,200);manda({a:'al',t,em:Date.now()});mostra(t,false)},papel,fecha:()=>{fecha();manda({a:'papel',ate:0})},
 /* "Era estudo" no aviso do programa: o canal passa a contar como estudo */
 estudo:n=>{n=String(n||'').toLowerCase().replace(/,/g,' ').trim().slice(0,80);if(n.length<2)return;const o=le();if(!lista(o.estudo).includes(n)){o.estudo=String(o.estudo||'')+', '+n;grava(o)}toast('📚 '+n+' agora conta como estudo')}};
/* ---------- o aviso na tela ---------- */
let tT=0;function toast(t){let d=document.getElementById('alT');if(!d){d=document.createElement('div');d.id='alT';d.setAttribute('role','status');d.style.cssText='position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;background:#13261f;color:#fff;padding:8px 14px;border-radius:20px;font:600 14px system-ui,sans-serif;box-shadow:0 4px 18px #0005;transition:opacity .3s';document.body.appendChild(d)}d.textContent=t;d.style.opacity='1';clearTimeout(tT);tT=setTimeout(()=>{d.style.opacity='0'},2200)}
let tBip=0,AC=null;const bip=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=880;g.gain.value=.25;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.35)}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}};
function fecha(){const d=document.getElementById('alJ');if(d)d.remove();clearInterval(tBip);tBip=0}
function mostra(t,notifica){fecha();const d=document.createElement('div');d.id='alJ';d.setAttribute('role','alert');
 d.innerHTML=`<div class="al-t">⏰ ${t.replace(/[<>&]/g,'')}</div><div class="al-b"><button type="button" class="b p" data-m="0">Estava procrastinando, vou voltar</button><button type="button" class="b" data-m="30">☕ Café da manhã (30 min)</button><button type="button" class="b" data-m="20">🚿 Banho (20 min)</button><button type="button" class="b" data-m="60">📝 Estudando no papel (1 h)</button></div>`;
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m==='0')window.__alarme.fecha();else papel(+b.dataset.m)};document.body.appendChild(d);
 /* apita até a pessoa responder (no computador quem apita é o programa); para sozinho em 10 min */
 if(notifica){clearInterval(tBip);bip();const t0=Date.now();tBip=setInterval(()=>{if(!document.getElementById('alJ')||Date.now()-t0>6e5){fecha();return}bip()},3000)}
 if(notifica&&document.hidden&&window.Notification&&Notification.permission==='granted')try{const n=new Notification('Itinerário: alarme de foco',{body:t,tag:'itin-alarme'});n.onclick=()=>{focus();n.close()}}catch(e){navigator.serviceWorker&&navigator.serviceWorker.ready.then(r=>r.showNotification('Itinerário: alarme de foco',{body:t,tag:'itin-alarme'})).catch(()=>{})}}
/* chegou de outro aparelho pela sala */
(window.__ctlOuve=window.__ctlOuve||[]).push(m=>{
 if(m.a==='papel'){const v=+m.ate||0;try{localStorage.setItem(KP,String(v>Date.now()&&v<Date.now()+864e5?v:0))}catch(e){}if(v<=Date.now())fecha();return}
 if(m.a==='al'&&typeof m.t==='string'&&Date.now()-(+m.em||0)<120000&&!papelAte()&&!(window.__pomoDescanso&&__pomoDescanso())&&le().on){if(window.chrome&&chrome.webview)return;/* o próprio computador já avisa com a notificação do Windows */mostra(m.t.slice(0,200),true)}});
/* ---------- a página de ajustes ---------- */
E.alarme=function(){const o=le(),p=papelAte(),num=(k,min,max)=>`<input type="number" inputmode="numeric" min="${min}" max="${max}" data-k="${k}" value="${o[k]}" style="width:70px">`;
 app.innerHTML=`<div id="alP"><h1>Alarme de foco</h1>
 <div class="card al-c"><label class="al-l"><input type="checkbox" data-k="on" ${o.on?'checked':''}> Alarme ligado</label>
 <div class="al-g"><label>Avisar com ${num('fora',2,120)} min fora do estudo</label><label>Avisar com ${num('longe',5,180)} min longe do computador</label><label>Horário de estudo: das ${num('ini',0,23)} h às ${num('fim',1,24)} h</label></div>
 <div class="bar">${p?`<span class="mut">📝 Pausado até ${hora(p)}</span><button type="button" class="b" data-papel="0">Ligar de novo</button>`:'<button type="button" class="b p" data-papel="60">📝 Estudando no papel (1 h)</button><button type="button" class="b" data-papel="120">2 h</button>'}</div></div>
 <div class="card"><h3>Conta como estudo</h3><p class="mut">Palavras no título da janela ou no nome do site. Ganham das de distração: um vídeo do YouTube com “aula” no título conta como estudo.</p><textarea data-k="estudo" rows="5" style="width:100%">${o.estudo}</textarea>
 <h3>Distração</h3><textarea data-k="dist" rows="3" style="width:100%">${o.dist}</textarea><div class="bar"><button type="button" class="b" data-pad="1">Voltar às listas de fábrica</button></div></div>
 ${/Windows/.test(navigator.userAgent)?'<div class="card"><h3>YouTube no Chrome do computador</h3><p class="mut">Com esta extensão, o programa sabe o título, o canal e a categoria do vídeo que toca no Chrome, e não só o título da janela. Vídeo da categoria Educação ou com palavra de estudo conta como estudo; Shorts nunca conta.</p><p class="mut">Para instalar: descompacte o arquivo, abra chrome://extensions, ligue o Modo do desenvolvedor e use Carregar sem compactação na pasta.</p><a class="b" href="baixar/extensao-youtube.zip" download>Baixar a extensão</a></div>':''}<div class="card"><h3>Neste aparelho</h3><p class="mut">Quem vigia é o programa do computador. Aqui no tablet ou no celular o aviso aparece quando o site está aberto.</p>${/Android/.test(navigator.userAgent)?'<p>No tablet, o app <b>Itinerário Foco</b> vê o vídeo que toca fora do site (YouTube, Netflix, Instagram) e apita se não for estudo. Depois de instalar, abra o app e dê o acesso às notificações uma vez.</p><a class="b p" href="baixar/ItinerarioFoco.apk" download>Baixar o Itinerário Foco</a>':''}${window.Notification?`<button type="button" class="b" data-not="1">${Notification.permission==='granted'?'✅ Notificação permitida':'Permitir notificação'}</button>`:'<p class="mut">Este navegador não mostra notificação. No iPhone, ela só funciona com o site salvo na Tela de Início.</p>'}</div></div>`;const P=document.getElementById('alP');
 P.oninput=e=>{const x=e.target,k=x.dataset&&x.dataset.k;if(!k)return;const n=le();n[k]=x.type==='checkbox'?x.checked:x.type==='number'?Math.max(+x.min,Math.min(+x.max,+x.value||0)):x.value;grava(n)};
 P.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.papel!=null)papel(+b.dataset.papel);else if(b.dataset.pad){const n=le();n.estudo=ESTUDO;n.dist=DIST;grava(n);E.alarme()}else if(b.dataset.not&&window.Notification)Notification.requestPermission().then(()=>E.alarme())}};
})();
