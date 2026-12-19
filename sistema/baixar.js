/* Baixar aula para ver sem internet: o vídeo fica guardado dentro do navegador (não vai para Downloads nem para pasta nenhuma).
   Depois, "Salvar como" tira uma cópia de verdade para a pasta que você escolher. */
(function(){
const CX='itin-aulas',chave=id=>new URL('__aula/'+id,location.href).href;
const css=document.createElement('style');css.textContent=`.bx-bar{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;padding:10px 12px;font-size:14px;border-top:1px solid rgba(127,127,127,.25)}
.bx-bar .bx-st{flex:1 1 200px;min-width:0;color:var(--mut)}.bx-bar .bx-st b{color:var(--ink)}
.bx-bar progress{flex:1 1 160px;height:10px;accent-color:currentColor}.bx-bar button{white-space:nowrap}`;document.head.appendChild(css);
const mb=n=>n>=1e9?(n/1e9).toFixed(2).replace('.',',')+' GB':Math.round(n/1e6)+' MB';
const ab=async()=>{try{return await caches.open(CX)}catch(e){return null}};
const pega=async id=>{const c=await ab();return c?await c.match(chave(id)):null};
const URLS={};
window.__bxUrl=async id=>{if(URLS[id])return URLS[id];const r=await pega(id);if(!r)return null;let b=await r.blob();if(!b.type)b=new Blob([b],{type:'video/mp4'});return URLS[id]=URL.createObjectURL(b)};
const nomeDe=r=>{let n='';try{n=decodeURIComponent(r.headers.get('X-Nome')||'')}catch(e){}return n||'aula.mp4'};
const BAIXANDO={},YT='http://127.0.0.1:8778';
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));
const jget=(u,ms)=>{const ct=new AbortController(),to=setTimeout(()=>ct.abort(),ms||4000);return fetch(u,{signal:ct.signal,cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null).finally(()=>clearTimeout(to))};
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const limpaNome=t=>String(t||'aula').replace(/[\\/:*?"<>|]+/g,' -').replace(/\s+/g,' ').trim().slice(0,150);
const nomeAula=id=>{const i=window.__aulaInfo&&window.__aulaInfo('yt:'+id);return limpaNome(i?(i.curso+' - Aula '+i.n+' - '+i.t):id)+'.mp4'};
/* guarda o vídeo dentro do navegador (Cache Storage), sem passar por Downloads */
const guarda=async(id,bar,url,nome,ct,txt)=>{const r=await fetch(url,{signal:ct.signal});if(!r.ok&&r.status!==206)throw new Error('HTTP '+r.status);
 const tot=+r.headers.get('Content-Length')||0;let n=0,ult=0;
 if(tot&&navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();if(e.quota&&e.quota-e.usage<tot*1.05)throw new Error('sem espaço: precisa de '+mb(tot)+' e o navegador só libera '+mb(e.quota-e.usage)+' para o site')}
 const conta=new TransformStream({transform(ch,c){n+=ch.byteLength;const t=Date.now();if(t-ult>400){ult=t;pinta(bar,id,'baixando',{n,tot,txt})}c.enqueue(ch)}});
 const tipo=/\.webm$/i.test(nome)?'video/webm':'video/mp4';
 const h={'Content-Type':tipo,'X-Nome':encodeURIComponent(nome)};if(tot)h['Content-Length']=String(tot);
 const c=await ab();if(!c)throw new Error('o navegador não deixou guardar');
 await c.put(chave(id),new Response(r.body.pipeThrough(conta),{status:200,headers:h}));
 if(tot&&n<tot){await c.delete(chave(id));throw new Error('o download parou no meio')}};
/* sem o HD: o programa do PC (servidor_youtube.py) baixa do YouTube e entrega aqui */
const peloPC=async(id,bar,ct)=>{let j=await jget(YT+'/yt/'+id+'/iniciar');if(!j)return false;
 ct.signal.addEventListener('abort',()=>{jget(YT+'/yt/'+id+'/cancelar')});
 while(j&&!['pronto','erro','cancelado'].includes(j.fase)){if(ct.signal.aborted)throw new DOMException('','AbortError');
  pinta(bar,id,'pc',j);await espera(1000);j=await jget(YT+'/yt/'+id+'/estado')||j}
 if(ct.signal.aborted||j.fase==='cancelado')throw new DOMException('','AbortError');
 if(j.fase==='erro')throw new Error('o PC não conseguiu baixar do YouTube ('+(j.msg||'erro')+')');
 await guarda(id,bar,YT+'/yt/'+id+'/arquivo',nomeAula(id),ct,'Guardando no site…');
 jget(YT+'/yt/'+id+'/apagar');return true};
const baixa=async(id,bar)=>{
 pinta(bar,id,'busca');const f=window.__hdArquivo?await window.__hdArquivo(id):null;
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 const ct=new AbortController();BAIXANDO[id]=ct;
 try{if(f)await guarda(id,bar,f.url,f.nome,ct);
  else if(!await peloPC(id,bar,ct)){delete BAIXANDO[id];
   return pinta(bar,id,'erro',ios?'No iPhone ainda não dá para baixar: ele precisa alcançar o PC (falta ligar esse acesso).':'O PC não respondeu. Ele precisa estar ligado, com os programas das aulas rodando.')}
  delete BAIXANDO[id];pinta(bar,id,'ok')}
 catch(e){delete BAIXANDO[id];const c=await ab();if(c)await c.delete(chave(id));pinta(bar,id,'erro',e.name==='AbortError'?'Download cancelado.':'Não deu para baixar: '+(e.message||e))}};
const salva=async(id,bar)=>{const r=await pega(id);if(!r)return pinta(bar,id,'nada');const nome=nomeDe(r);
 try{if(window.showSaveFilePicker){const fh=await showSaveFilePicker({suggestedName:nome});const w=await fh.createWritable();await r.body.pipeTo(w);return}
  let b=await r.blob();if(!b.type)b=new Blob([b],{type:'video/mp4'});
  const file=new File([b],nome,{type:b.type});
  if(navigator.maxTouchPoints>0&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:nome});return}
  const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=nome;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
 catch(e){if(e.name!=='AbortError')alertBar(bar,'Não deu para salvar: '+(e.message||e))}};
const alertBar=(bar,t)=>{const s=bar.querySelector('.bx-st');if(s)s.textContent=t};
const apaga=async(id,bar)=>{const c=await ab();if(c)await c.delete(chave(id));if(URLS[id]){URL.revokeObjectURL(URLS[id]);delete URLS[id]}pinta(bar,id,'nada')};
const pinta=(bar,id,st,x)=>{if(!bar.isConnected)return;let h='';
 if(st==='nada')h=`<span class="bx-st">Baixe para assistir sem internet. Fica guardada dentro do site, sem aparecer em Downloads.</span><button class="b" type="button" data-a="baixa">⬇️ Baixar</button>`;
 else if(st==='busca')h=`<span class="bx-st">Procurando a aula…</span>`;
 else if(st==='pc'){const p=Math.floor(x.pct||0),fs={comecando:'O PC está começando a baixar do YouTube…',atualizando:'O PC está atualizando o baixador…',juntando:'O PC está juntando vídeo e áudio…'};h=`<span class="bx-st">${fs[x.fase]||'O PC está baixando do YouTube…'} <b>${x.fase==='baixando'?p+'%':''}</b></span><progress max="100" value="${p}"></progress><button class="b" type="button" data-a="cancela">Cancelar</button>`}
 else if(st==='baixando'){const p=x.tot?Math.floor(x.n/x.tot*100):0;h=`<span class="bx-st">${x.txt||'Baixando…'} <b>${x.tot?p+'%':mb(x.n)}</b>${x.tot?' ('+mb(x.n)+' de '+mb(x.tot)+')':''}</span><progress max="100" value="${p}"></progress><button class="b" type="button" data-a="cancela">Cancelar</button>`}
 else if(st==='ok')h=`<span class="bx-st">✅ <b>Baixada.</b> Sem internet, ela toca daqui.</span><button class="b" type="button" data-a="salva">💾 Salvar como</button><button class="b" type="button" data-a="apaga">🗑️ Apagar</button>`;
 else h=`<span class="bx-st">${x}</span><button class="b" type="button" data-a="baixa">Tentar de novo</button>`;
 bar.innerHTML=h};
const estado=async(bar,id)=>{if(BAIXANDO[id])return;const r=await pega(id);pinta(bar,id,r?'ok':'nada')};
const idDe=fr=>{const m=String(fr.src||'').match(/\/embed\/([\w-]{11})/);return m?m[1]:''};
const poe=fr=>{if(fr.dataset.bx)return;fr.dataset.bx='1';const id=idDe(fr),box=fr.parentElement;
 /* na sala de aula a caixa vai depois dos botões, para o nome da aula ficar logo abaixo do vídeo */
 const ref=box&&box.classList.contains('sala-v')&&box.parentElement&&box.parentElement.querySelector('.sala-bar')||box;
 if(!id||!ref||ref.nextElementSibling&&ref.nextElementSibling.classList.contains('bx-bar'))return;
 const bar=document.createElement('div');bar.className='bx-bar';bar.dataset.id=id;ref.insertAdjacentElement('afterend',bar);
 bar.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a;
  if(a==='baixa')baixa(id,bar);else if(a==='cancela'){BAIXANDO[id]&&BAIXANDO[id].abort()}else if(a==='salva')salva(id,bar);else if(a==='apaga')apaga(id,bar)});
 if(!('caches' in window)){bar.innerHTML='<span class="bx-st">Este navegador não deixa guardar aulas.</span>';return}
 estado(bar,id)};
const varre=n=>{if(n.nodeType!==1)return;if(n.tagName==='IFRAME'&&/youtube-nocookie\.com\/embed\//.test(n.src||''))poe(n);else if(n.querySelectorAll)n.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach(poe)};
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(varre)}).observe(document.documentElement,{childList:true,subtree:true});
document.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach(poe);
})();
