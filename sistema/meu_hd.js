/* Meu HD: os arquivos do HD, entregues pelo computador em que ele está ligado (servidor_hd.py), só pela rede do Tailscale.
   Entra com três coisas: senha do HD (digitada), o GitHub do dono (prova por um arquivo no gist) e a senha dos vídeos já guardada. Apagar só manda para a lixeira do HD; esvaziar só no computador do HD. */
(function(){
const E=window.EXTRA=window.EXTRA||{},EK='itin_hd_end',CK='itin_hd_chave',DK='itin_hd_aparelho';
const g=(k,s=localStorage)=>{try{return s.getItem(k)||''}catch(e){return ''}},p=(k,v,s=localStorage)=>{try{v?s.setItem(k,v):s.removeItem(k)}catch(e){}};
const es=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let chave=g(CK,sessionStorage),pasta='',itens=[],aba='arq',aviso='';
const endereco=v=>{v=String(v||'').trim().replace(/\/+$/,'');if(v&&!/^https?:\/\//i.test(v))v='https://'+v;
 return /^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.ts\.net(:\d+)?$/i.test(v)||/^http:\/\/(127\.0\.0\.1|localhost):8790$/.test(v)?v:''};
const tam=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(0)+' KB':n<1073741824?(n/1048576).toFixed(1)+' MB':(n/1073741824).toFixed(2)+' GB';
const junta=n=>(pasta?pasta+'/':'')+n;
const aparelho=()=>{const u=navigator.userAgent;return /iPhone|iPad/.test(u)?'iPhone':/Android|Linux/.test(u)&&navigator.maxTouchPoints>0?'Android':/Windows/.test(u)?'Windows':'navegador'};
async function pede(cam,o={}){const h={};if(chave)h.Authorization='Bearer '+chave;if(o.json){h['Content-Type']='application/json';o.body=JSON.stringify(o.json);o.method='POST'}
 let r;try{r=await fetch(g(EK)+'/'+cam,{method:o.method||'GET',headers:h,body:o.body,cache:'no-store'})}catch(e){throw new Error('Não achei o computador do HD. Ele está ligado, com o Tailscale?')}
 const j=await r.json().catch(()=>({}));if(!r.ok){if(r.status===401&&cam!=='entrar'&&cam!=='voltar'){chave='';p(CK,'',sessionStorage)}throw new Error(j.erro||'erro '+r.status)}return j}
const gh=async(id,files)=>{const r=await fetch('https://api.github.com/gists/'+id,{method:'PATCH',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+g('itinerario_gh_chave'),'Content-Type':'application/json'},body:JSON.stringify({files})});if(!r.ok)throw new Error('O GitHub não respondeu.')};
const ende=()=>g(EK)||(typeof S!=='undefined'&&S&&S._hd)||'';
async function entra(end,senha){const gid=g('itinerario_gh_gist'),videos=g('itinerario_priv')||(typeof S!=='undefined'&&S&&S._pv)||'';
 end=endereco(end);if(!end)throw new Error('O endereço termina em .ts.net');
 if(!gid||!g('itinerario_gh_chave'))throw new Error('Entre antes com o seu GitHub.');
 if(!videos&&senha!==null)throw new Error('Digite antes a senha dos vídeos em Minhas aulas.');
 p(EK,end);chave='';const {nonce}=await pede('desafio',{json:{}});
 await gh(gid,{'hd_desafio.txt':{content:nonce}});
 try{const r=senha===null?await pede('voltar',{json:{guardada:g(DK),gid,nonce,aparelho:aparelho()}}):await pede('entrar',{json:{senha,videos,gid,nonce,aparelho:aparelho()}});
  chave=r.chave;p(CK,chave,sessionStorage);if(r.aparelho)p(DK,r.aparelho);
  /* o endereço vai junto do progresso: os outros aparelhos já abrem preenchidos */
  try{if(S._hd!==end){S._hd=end;save()}}catch(e){}}
 finally{gh(gid,{'hd_desafio.txt':null}).catch(()=>{})}}
/* a seta de voltar do navegador volta a pasta ou o arquivo em que se estava */
let aberto='';
function marca(nova){try{const s=Object.assign({},history.state,{p:'meuhd',F:(history.state||{}).F||{},hd:{pasta,aba,aberto}});history[nova?'pushState':'replaceState'](s,'')}catch(e){}}
async function lista(){itens=(await pede('lista?p='+encodeURIComponent(pasta))).itens}
const VID=/\.(mp4|m4v|webm|mov|mkv|avi|wmv|flv|ts)$/i,AUD=/\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i,IMG=/\.(png|jpe?g|gif|webp|bmp)$/i;
const liga=async nome=>g(EK)+'/baixar?b='+(await pede('bilhete',{json:{p:junta(nome)}})).b;
/* filme, música e foto abrem dentro do próprio site; o filme volta de onde parou */
async function ve(nome){const u=await liga(nome),C=document.getElementById('hdC');if(!C)return;
 const t=VID.test(nome)?'video':AUD.test(nome)?'audio':'img',mk='itin_hd_min:'+junta(nome);
 C.onclick=null;document.querySelector('#app .hd-b').hidden=true;
 C.innerHTML=`<div class="hd-b"><button class="b" id="hdV">Voltar</button><button class="b" id="hdD">Baixar</button></div><h3 class="hd-t">${es(nome)}</h3>${t==='img'?`<img class="hd-m" alt="${es(nome)}">`:`<${t} class="hd-m" controls autoplay playsinline></${t}>`}`;
 const m=C.querySelector('.hd-m');
 if(t==='video')legendas(C,m,nome);
 if(t==='img')gira(C,m,'itin_hd_giro:'+junta(nome));
 if(t!=='img'){m.onloadedmetadata=()=>{const x=+g(mk);if(x&&x<m.duration-15)m.currentTime=x};m.ontimeupdate=()=>{if(m.currentTime>5)p(mk,String(Math.floor(m.currentTime)))};
  m.onerror=()=>diz('Este formato o navegador não toca. Use Baixar e abra no aparelho.')}
 m.src=u;
 if(aberto!==nome){aberto=nome;marca(true)}
 C.querySelector('#hdV').onclick=()=>{if(m.pause){m.pause();m.removeAttribute('src')}history.back()};
 C.querySelector('#hdD').onclick=()=>faz(()=>abre(nome,true))}
/* legendas: as do arquivo ou da pasta, ou uma do aparelho (que fica guardada ao lado do filme) */
const paraVtt=t=>{t=t.replace(/^\ufeff/,'').replace(/\r\n?/g,'\n');return t.startsWith('WEBVTT')?t:'WEBVTT\n\n'+t.replace(/(\d\d:\d\d:\d\d),(\d{1,3})/g,'$1.$2')};
function poe(m,txt){m.querySelectorAll('track').forEach(x=>x.remove());const tr=document.createElement('track');tr.kind='subtitles';tr.label='Legenda';tr.default=true;tr.src=URL.createObjectURL(new Blob([txt],{type:'text/vtt'}));m.appendChild(tr);
 const liga=()=>{const k=m.textTracks[m.textTracks.length-1];if(k)k.mode='showing'};liga();tr.onload=liga}
function atrasa(m,s){const k=m.textTracks[m.textTracks.length-1];if(!k||!k.cues)return false;for(const c of k.cues){c.startTime=Math.max(0,c.startTime+s);c.endTime=Math.max(0,c.endTime+s)}return true}
async function legendas(C,m,nome){const cam=junta(nome),mk='itin_hd_leg:'+cam,q='?p='+encodeURIComponent(cam);
 const B=document.createElement('div');B.className='hd-leg';
 B.innerHTML=`<select aria-label="Legenda"><option value="">Sem legenda</option></select><button class="b" data-l="arq">Legenda do aparelho</button><button class="b" data-l="-0.5">Legenda −0,5s</button><button class="b" data-l="0.5">Legenda +0,5s</button><input type="file" accept=".srt,.vtt" hidden><small></small>`;
 m.after(B);const S_=B.querySelector('select'),F=B.querySelector('input'),N=B.querySelector('small');
 const usa=async id=>{m.querySelectorAll('track').forEach(x=>x.remove());for(const k of m.textTracks)k.mode='disabled';p(mk,id);if(!id){N.textContent='';return}
  N.textContent='Carregando legenda…';try{poe(m,(await pede('legenda'+q+'&id='+encodeURIComponent(id))).vtt);N.textContent=''}catch(e){N.textContent=e.message}};
 S_.onchange=()=>usa(S_.value);
 B.onclick=e=>{const k=e.target.dataset.l;if(!k)return;if(k==='arq')F.click();else if(!atrasa(m,+k))N.textContent='Escolha uma legenda primeiro.'};
 F.onchange=async()=>{const f=F.files[0];if(!f)return;const b=await f.arrayBuffer();let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(e){t=new TextDecoder('windows-1252').decode(b)}
  poe(m,paraVtt(t));const nv=nome.replace(/\.[^.]+$/,'')+(/\.vtt$/i.test(f.name)?'.vtt':'.srt');
  try{await sobe(new File([b],nv),1,1);diz('');N.textContent='Legenda guardada ao lado do filme.'}catch(er){N.textContent='Legenda aplicada, mas não guardada: '+er.message}};
 try{const r=await pede('legendas'+q);for(const x of r.faixas){const o=document.createElement('option');o.value=x.id;o.textContent=x.nome;S_.appendChild(o)}
  if(r.imagem)N.textContent=r.imagem+' legenda(s) em formato de imagem no arquivo: o navegador não mostra.';
  const g0=localStorage.getItem(mk),i=g0===null?(r.faixas[0]&&r.faixas[0].id.startsWith('a:')?r.faixas[0].id:''):g0;
  if(i&&r.faixas.some(x=>x.id===i)){S_.value=i;await usa(i)}}catch(e){N.textContent=e.message}}
/* foto deitada: o botão Girar vira de 90 em 90 graus e o aparelho lembra */
function gira(C,m,k){const b=document.createElement('button');b.className='b';b.textContent='Girar';C.querySelector('.hd-b').appendChild(b);
 let g=+localStorage.getItem(k)||0;
 const poe=()=>{m.style.transform='';m.style.margin='';if(!g)return;const w=m.offsetWidth,h=m.offsetHeight;if(!w||!h)return;const lado=g%180!==0,s=lado?Math.min(C.clientWidth/h,innerHeight*.8/w):1;
  m.style.transform=`rotate(${g}deg) scale(${s})`;if(lado)m.style.margin=`${(w*s-h)/2}px 0`};
 m.style.objectFit='contain';m.addEventListener('load',poe);if(m.complete)poe();
 b.onclick=()=>{g=(g+90)%360;p(k,String(g));poe()}}
async function abre(nome,salvar){if(!salvar&&(VID.test(nome)||AUD.test(nome)||IMG.test(nome)))return ve(nome);
 const w=salvar?null:window.open('','_blank');
 try{const u=await liga(nome)+(salvar?'&salvar=1':'');
  if(w)w.location=u;else{const a=document.createElement('a');a.href=u;a.download=nome;document.body.appendChild(a);a.click();a.remove()}}catch(e){if(w)w.close();throw e}}
function sobe(f,i,n){return new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('POST',g(EK)+'/enviar?p='+encodeURIComponent(pasta)+'&n='+encodeURIComponent(f.name));x.setRequestHeader('Authorization','Bearer '+chave);
 x.upload.onprogress=e=>{const m=document.getElementById('hdM');if(m&&e.total)m.textContent=`Enviando ${i}/${n}: ${f.name} ${Math.round(e.loaded/e.total*100)}%`};
 x.onload=()=>{if(x.status<300)return ok();let t='Não enviou '+f.name;try{t=JSON.parse(x.responseText).erro}catch(e){}no(new Error(t))};x.onerror=()=>no(new Error('O envio de '+f.name+' caiu.'));x.send(f)})}
const diz=t=>{aviso=t;const m=document.getElementById('hdM');if(m)m.textContent=t};
async function faz(f){try{diz('');await f()}catch(e){diz(e.message);if(!chave&&page==='meuhd')desenha();return}if(page==='meuhd')desenha()}
const st=document.createElement('style');st.textContent=`.hd-f{max-width:460px;display:flex;flex-direction:column;gap:10px}.hd-f input{width:100%;min-height:44px}
.hd-b{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.hd-b .b{min-height:44px}
.hd-c{display:flex;flex-wrap:wrap;gap:2px;align-items:center;margin:0 0 8px}.hd-c button,.hd-n{border:0;background:none;color:var(--acc);font:600 15px var(--ui);min-height:40px;cursor:pointer;padding:4px 6px}
.hd-l{display:flex;flex-direction:column}.hd-i{display:flex;gap:6px;align-items:center;border-bottom:1px solid var(--line);min-height:50px}
.hd-i .hd-n{flex:none;min-width:40px;color:var(--ink)}.hd-i>.hd-n:first-child,.hd-i>span.hd-n{flex:1;min-width:0;text-align:left;overflow-wrap:anywhere}.hd-b[hidden]{display:none}.hd-i small{color:var(--mut);white-space:nowrap}
#hdM{min-height:20px;margin:8px 0;color:var(--mut)}#app .hd-m{display:block;width:100%;max-height:72vh;background:#000;border-radius:10px}audio.hd-m{background:none}aside{overflow-x:hidden!important}.hd-t{overflow-wrap:anywhere}.hd-leg{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}.hd-leg select,.hd-leg .b{min-height:44px;max-width:100%}.hd-leg small{color:var(--mut)}
#hdT{width:100%;min-height:55vh;font:14px/1.5 ui-monospace,monospace}`;document.head.appendChild(st);
const topo=()=>`<h1>Meu HD</h1>`;
/* o menu do lado nunca pode ficar arrastado para o lado (cortava os nomes) */
addEventListener('scroll',e=>{const a=e.target;if(a&&a.tagName==='ASIDE'&&a.scrollLeft)a.scrollLeft=0},true);
function desenha(){const a=document.getElementById('app');
 if(!chave){a.innerHTML=`${topo()}<div class="card hd-f"><input id="hdE" placeholder="computador.rede.ts.net" autocapitalize="off" value="${es(ende())}"><input id="hdS" type="password" placeholder="Senha do HD" autocomplete="off"><button class="b p" id="hdO">Entrar</button><div id="hdM">${es(aviso)}</div></div>`;
  const vai=()=>{const b=a.querySelector('#hdO');b.disabled=true;const end=a.querySelector('#hdE').value,s=a.querySelector('#hdS').value;faz(async()=>{await entra(end,s);pasta='';aba='arq';await lista()}).then(()=>{b.disabled=false})};
  a.querySelector('#hdO').onclick=vai;a.querySelector('#hdS').onkeydown=e=>{if(e.key==='Enter')vai()};return}
 a.innerHTML=`${topo()}<div class="hd-b"><button class="b ${aba==='arq'?'p':''}" data-a="arq">Arquivos</button><button class="b ${aba==='his'?'p':''}" data-a="his">Histórico</button>${aba==='arq'?'<button class="b" data-a="env">Enviar</button><button class="b" data-a="nova">Nova pasta</button>':''}<button class="b" data-a="sair">Sair</button></div><div id="hdM">${es(aviso)}</div><div id="hdC"></div><input type="file" id="hdF" multiple hidden>`;
 const C=a.querySelector('#hdC'),F=a.querySelector('#hdF');
 a.querySelector('.hd-b').onclick=e=>{const k=e.target.dataset.a;if(!k)return;
  if(k==='arq')faz(async()=>{aba='arq';aberto='';marca(true);await lista()});if(k==='his')faz(async()=>{aba='his';aberto='';marca(true);itens=(await pede('historico')).itens});
  if(k==='env')F.click();if(k==='nova'){const n=prompt('Nome da pasta');if(n)faz(async()=>{await pede('pasta',{json:{p:junta(n)}});await lista()})}
  if(k==='sair'){pede('esquecer',{json:{guardada:g(DK)}}).catch(()=>{});p(DK,'');chave='';p(CK,'',sessionStorage);aviso='';desenha()}};
 F.onchange=()=>{const L=[...F.files];faz(async()=>{let i=0;for(const f of L)await sobe(f,++i,L.length);await lista();diz('Enviado.')})};
 if(aba==='his'){C.innerHTML=`<div class="hd-l">${itens.map(h=>`<div class="hd-i"><span class="hd-n">${es(h.acao)}${h.caminho?': '+es(h.caminho):''}</span><small>${es(h.quem||'')} · ${new Date(h.t*1000).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</small></div>`).join('')||'Nada ainda.'}</div>`;return}
 const P=pasta?pasta.split('/'):[];
 C.innerHTML=`<div class="hd-c"><button data-p="0">HD</button>${P.map((n,i)=>`<span>/</span><button data-p="${i+1}">${es(n)}</button>`).join('')}</div><div class="hd-l">${itens.map((x,i)=>`<div class="hd-i"><button class="hd-n" data-i="${i}">${x.pasta?'📁 ':''}${es(x.n)}</button>${x.pasta?'':`<small>${tam(x.tam)}</small><button class="hd-n" data-b="${i}" aria-label="Baixar">⬇</button>${/\.(txt|md|csv|json|srt|vtt|log|html?|css|js|py|xml|ini|bat|cmd)$/i.test(x.n)&&x.tam<2e6?`<button class="hd-n" data-e="${i}" aria-label="Editar">✎</button>`:''}`}${/^_(lixeira|versoes)(\/|$)/.test(junta(x.n))?'':`<button class="hd-n" data-x="${i}" aria-label="Apagar">🗑</button>`}</div>`).join('')||'Pasta vazia.'}</div>`;
 C.onclick=e=>{const d=e.target.dataset;
  if(d.p!==undefined)faz(async()=>{pasta=P.slice(0,+d.p).join('/');aberto='';marca(true);await lista()});
  else if(d.i!==undefined){const x=itens[+d.i];if(x.pasta)faz(async()=>{pasta=junta(x.n);aberto='';marca(true);await lista()});else abre(x.n).catch(er=>diz(er.message))}
  else if(d.b!==undefined)faz(()=>abre(itens[+d.b].n,true));
  else if(d.e!==undefined)edita(itens[+d.e].n);
  else if(d.x!==undefined)apaga(itens[+d.x].n)}}
async function edita(nome){const cam=junta(nome);let r;try{r=await pede('texto?p='+encodeURIComponent(cam))}catch(e){diz(e.message);return}
 const C=document.getElementById('hdC');if(!C)return;document.querySelector('.hd-b').hidden=true;
 C.innerHTML=`<h3>${es(nome)}</h3><textarea id="hdT" spellcheck="false"></textarea><div class="hd-b"><button class="b p" id="hdG">Salvar</button><button class="b" id="hdV">Voltar</button></div>`;
 const t=C.querySelector('#hdT');t.value=r.texto;C.onclick=null;
 C.querySelector('#hdG').onclick=async()=>{try{r.m=(await pede('salvar',{json:{p:cam,texto:t.value,m:r.m}})).m;diz('Salvo.')}catch(e){diz(e.message)}};
 aberto='';marca(true);C.querySelector('#hdV').onclick=()=>history.back()}
function apaga(nome){if(confirm('Mandar "'+nome+'" para a lixeira do HD?'))faz(async()=>{await pede('apagar',{json:{p:junta(nome)}});await lista()})}
E.meuhd=()=>{aviso='';const h=history.state&&history.state.p==='meuhd'&&history.state.hd;
 if(h){pasta=h.pasta;aba=h.aba;aberto=h.aberto}else{aba='arq';aberto='';setTimeout(()=>{if(page==='meuhd')marca(false)},0)}
 desenha();if(chave)faz(async()=>{if(aba==='his')itens=(await pede('historico')).itens;else await lista()}).then(()=>{if(aberto&&page==='meuhd'){const n=aberto;ve(n).catch(e=>diz(e.message))}});
 else if(g(DK)&&ende()){diz('Conectando…');faz(async()=>{await entra(ende(),null);pasta='';aba='arq';await lista()})}};
})();
