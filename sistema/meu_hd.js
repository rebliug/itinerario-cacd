/* Meu HD: os arquivos do HD, entregues pelo computador em que ele está ligado (servidor_hd.py), pelo endereço do Tailscale.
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
 let r;try{r=await fetch(g(EK)+'/'+cam,{method:o.method||'GET',headers:h,body:o.body,cache:'no-store'})}catch(e){throw new Error('Não achei o computador do HD. Ele está ligado, com o programa do HD aberto?')}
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
 C.innerHTML=`<div class="hd-b">${bt('voltar','Voltar','id="hdV"')}${bt('baixar','Baixar','id="hdD"')}</div><h3 class="hd-t">${es(nome)}</h3>${t==='img'?`<img class="hd-m" alt="${es(nome)}">`:`<${t} class="hd-m" controls autoplay playsinline></${t}>`}`;
 const m=C.querySelector('.hd-m');
 if(t==='video'){carregando(m);legendas(C,m,nome)}
 if(t==='img')gira(C,m,'itin_hd_giro:'+junta(nome));
 vizinhos(C,m,nome);
 if(t!=='img'){m.onloadedmetadata=()=>{const x=+g(mk);if(x&&x<m.duration-15)m.currentTime=x};m.ontimeupdate=()=>{if(m.currentTime>5)p(mk,String(Math.floor(m.currentTime)))};
  m.onerror=()=>diz('Este formato o navegador não toca. Use Baixar e abra no aparelho.')}
 if(t==='video')filme(m,nome,u);else m.src=u;
 if(aberto!==nome){aberto=nome;marca(true)}
 C.querySelector('#hdV').onclick=()=>{if(m.pause){m.pause();m.removeAttribute('src')}history.back()};
 C.querySelector('#hdD').onclick=()=>faz(()=>abre(nome,true))}
/* áudio e qualidade do filme. Original: o arquivo como é; se o áudio escolhido o navegador não toca (AC3, EAC3, DTS) ou não é o primeiro,
   o computador do HD converte só o áudio, que toca junto da imagem. 1080p, 720p e 480p: o filme convertido em pedaços, que abre em qualquer aparelho */
const QK='itin_hd_qual',CD={h264:'video/mp4; codecs="avc1.640028"',hevc:'video/mp4; codecs="hvc1.1.6.L120.90"',av1:'video/mp4; codecs="av01.0.08M.08"',vp9:'video/webm; codecs="vp9"',vp8:'video/webm; codecs="vp8"'};
async function filme(m,nome,u){const cam=junta(nome),b=u.split('?b=')[1],ak='itin_hd_aud:'+cam,maca=/Apple/.test(navigator.vendor);let I=null;
 try{I=await Promise.race([pede('video?p='+encodeURIComponent(cam)),new Promise((_,n)=>setTimeout(n,6000))])}catch(e){}
 if(!m.isConnected)return;if(!I||!I.codec){m.src=u;return}
 const hls=!!m.canPlayType('application/vnd.apple.mpegurl'),caixa=/\.(mp4|m4v|mov)$/i.test(nome)||(/\.webm$/i.test(nome)?!!m.canPlayType('video/webm'):/\.mkv$/i.test(nome)&&!maca),
  imagem=caixa&&!!CD[I.codec]&&!!m.canPlayType(CD[I.codec]),toca=c=>/^(aac|mp3|opus|vorbis|flac)$/.test(c)||maca&&/^(ac3|eac3|alac)$/.test(c),L=I.audios;
 let a=g(ak)===''?L.findIndex(x=>x.padrao):+g(ak);if(!L[a])a=0;
 let q=g(QK)||'auto',baixou='',volta=null,A=null,ini=0,pronto=false,vez=0,espera=false,ctx=null,no=null,travas=[],pulo=0;
 const B=document.createElement('div');B.className='hd-leg';
 B.innerHTML=(L.length>1?`<select data-f="a" aria-label="Áudio">${L.map((x,i)=>`<option value="${i}"${i===a?' selected':''}>Áudio: ${es(x.nome)}</option>`).join('')}</select>`:'')+
  (hls?`<select data-f="q" aria-label="Qualidade">${[['auto','Qualidade automática'],['orig','Original'+(I.alt?' ('+I.alt+'p)':'')],['1080','1080p'],['720','720p'],['480','480p']].filter(x=>!+x[0]||+x[0]<=Math.max(I.alt,480)).map(x=>`<option value="${x[0]}"${x[0]===q?' selected':''}>${x[1]}</option>`).join('')}</select>`:'')+'<small></small>';
 (m.closest('.hd-vid')||m).after(B);const N=B.querySelector('small');
 const usa=()=>!hls?'orig':q!=='auto'?q:baixou||(imagem?'orig':'720');
 /* ---- áudio convertido, tocando junto da imagem ---- */
 /* o som do próprio filme fica em volume zero, e não desligado: desligado, o Chrome para a imagem */
 const mudo=sim=>{if(sim&&!no){try{ctx=new AudioContext();no=ctx.createGain();no.connect(ctx.destination);ctx.createMediaElementSource(m).connect(no)}catch(e){}}if(no)no.gain.value=sim?0:1;if(ctx)ctx.resume().catch(()=>{})};
 const cala=()=>{vez++;espera=false;pronto=false;if(A){A.pause();A.removeAttribute('src');A.load();A=null}};
 const busca=()=>{if(!A)return;const n=++vez;if(!m.paused){espera=true;m.pause()}pronto=false;ini=m.currentTime;A.pause();A.src=`${g(EK)}/som?b=${b}&a=${a}&t=${ini.toFixed(2)}`;
  const vai=()=>{if(n!==vez||pronto)return;pronto=true;if(espera){espera=false;m.play().catch(()=>{})}};
  A.oncanplay=vai;A.onerror=()=>{if(n===vez){N.textContent='O áudio não abriu.';vai()}}};
 const ev=(n,f)=>m.addEventListener(n,f);
 ev('play',()=>{if(ctx)ctx.resume().catch(()=>{});if(!A)return;if(!A.getAttribute('src')||A.ended||A.error&&!N.textContent)return busca();if(!pronto){espera=true;m.pause();return}A.play().catch(()=>{})});
 ev('pause',()=>{if(A)A.pause()});ev('waiting',()=>{if(A)A.pause();
  /* a internet não acompanha: a automática desce um degrau */
  const h=Date.now();if(q!=='auto'||!hls||h-pulo<6000||m.currentTime<1)return;travas=travas.filter(x=>h-x<90000);travas.push(h);if(travas.length>2&&usa()!=='480'){travas=[];baixou=usa()==='720'||I.alt<=720?'480':'720';poe();N.textContent='Internet lenta: agora em '+baixou+'p.'}});
 ev('playing',()=>{if(/^Prep/.test(N.textContent))N.textContent='';if(A&&pronto)A.play().catch(()=>{})});
 ev('seeking',()=>{pulo=Date.now();if(A)A.pause()});ev('seeked',()=>{if(A&&Math.abs(ini+A.currentTime-m.currentTime)>.3)busca()});
 ev('volumechange',()=>{if(A){A.volume=m.volume;A.muted=m.muted}});
 ev('timeupdate',()=>{if(!A||!pronto||A.paused||m.paused||m.seeking)return;const d=ini+A.currentTime-m.currentTime;if(Math.abs(d)>1.5)return busca();A.playbackRate=m.playbackRate*(Math.abs(d)<.04?1:Math.min(1.1,Math.max(.9,1-d*.5)))});
 ev('loadedmetadata',()=>{if(volta!==null){m.currentTime=volta;volta=null}
  if(maca&&usa()==='orig'&&a){const T=m.audioTracks;if(T&&T.length>a)for(let i=0;i<T.length;i++)T[i].enabled=i===a;else if(hls){baixou='1080';poe()}}});
 function poe(){const o=usa();if(m.currentTime>0){volta=m.currentTime;m.autoplay=!m.paused||espera}cala();pulo=Date.now();
  if(o==='orig'){if(L[a]&&!maca&&(a||!toca(L[a].codec))){mudo(true);A=new Audio();A.preload='auto';A.volume=m.volume;A.muted=m.muted}else mudo(false);m.src=u}
  else{mudo(false);N.textContent='Preparando o filme…';m.src=`${g(EK)}/hls?b=${b}&a=${a}&q=${o}`}}
 m.onerror=()=>{if(!m.getAttribute('src'))return;if(usa()==='orig'&&hls){q='auto';baixou='720';const s=B.querySelector('[data-f=q]');if(s)s.value='auto';poe()}else diz('Este formato o navegador não toca. Use Baixar e abra no aparelho.')};
 B.onchange=e=>{N.textContent='';if(e.target.dataset.f==='a'){a=+e.target.value;p(ak,String(a))}else{q=e.target.value;baixou='';p(QK,q==='auto'?'':q)}poe()};
 /* televisão e caixas: AirPlay nos aparelhos da Apple, Transmitir no Chrome. O áudio convertido à parte não iria junto, então vai o filme em pedaços */
 const tv=(t,f)=>{const x=document.createElement('button');x.className='b';x.textContent=t;x.onclick=()=>{if(A&&hls){baixou=I.alt>720?'1080':'720';q='auto';poe()}f()};N.before(x);return x};
 if(m.webkitShowPlaybackTargetPicker){m.setAttribute('x-webkit-airplay','allow');const x=tv('AirPlay',()=>m.webkitShowPlaybackTargetPicker());x.hidden=true;m.addEventListener('webkitplaybacktargetavailabilitychanged',e=>{x.hidden=e.availability!=='available'})}
 else if(m.remote&&m.remote.watchAvailability){const x=tv('Transmitir',()=>m.remote.prompt().catch(()=>{}));x.hidden=true;m.remote.watchAvailability(v=>{x.hidden=!v}).catch(()=>{})}
 const fim=setInterval(()=>{if(!m.isConnected){clearInterval(fim);cala();if(ctx)ctx.close().catch(()=>{})}},2000);
 if(!maca)m.crossOrigin='anonymous';poe()}
/* enquanto o filme não chega, uma animação no lugar do desenho cinza do navegador */
function carregando(m){const cx=document.createElement('div');cx.className='hd-vid';m.replaceWith(cx);cx.appendChild(m);
 cx.insertAdjacentHTML('beforeend','<div class="hd-car" role="status"><div class="hd-rolo"></div><span>Abrindo o filme…</span></div>');
 const v=cx.lastChild;m.controls=false;m.poster='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAAAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==';
 let t=0;const ok=()=>{clearTimeout(t);v.remove();m.controls=true};
 for(const n of['loadeddata','playing','error'])m.addEventListener(n,ok,{once:true});
 /* se o aparelho só baixa depois do toque, os botões aparecem assim mesmo */
 t=setTimeout(ok,15000)}
/* legendas: as do arquivo ou da pasta, ou uma do aparelho (que fica guardada ao lado do filme) */
const paraVtt=t=>{t=t.replace(/^\ufeff/,'').replace(/\r\n?/g,'\n');return t.startsWith('WEBVTT')?t:'WEBVTT\n\n'+t.replace(/(\d\d:\d\d:\d\d),(\d{1,3})/g,'$1.$2')};
function poe(m,txt){m.querySelectorAll('track').forEach(x=>x.remove());const tr=document.createElement('track');tr.kind='subtitles';tr.label='Legenda';tr.default=true;tr.src=URL.createObjectURL(new Blob([txt],{type:'text/vtt'}));m.appendChild(tr);
 const liga=()=>{const k=m.textTracks[m.textTracks.length-1];if(k)k.mode='showing';lugar(m)};liga();tr.onload=liga}
/* estilo da legenda: vale também em tela cheia, por isso usa a legenda do próprio navegador; cada aparelho guarda o seu */
const LK='itin_hd_leg_estilo',LE={tam:['Tamanho',[['70','Pequena'],['100','Normal'],['135','Grande'],['175','Muito grande']],'100'],
 cor:['Cor',[['#ffffff','Branca'],['#ffe14d','Amarela'],['#7de8ff','Azul-clara'],['#9dff9d','Verde']],'#ffffff'],
 fundo:['Fundo',[['cheio','Preto'],['meio','Transparente'],['sem','Só contorno']],'meio'],
 pos:['Posição',[['baixo','Embaixo'],['acima','Mais acima'],['topo','No alto']],'baixo']};
const leEstilo=()=>{let j={};try{j=JSON.parse(g(LK)||'{}')||{}}catch(e){}return Object.fromEntries(Object.entries(LE).map(([k,[,o,d]])=>[k,o.some(x=>x[0]===j[k])?j[k]:d]))};
const lst=document.createElement('style');document.head.appendChild(lst);
function pinta(){const e=leEstilo(),c='#000',b={cheio:'#000',meio:'rgba(0,0,0,.55)',sem:'transparent'}[e.fundo];
 lst.textContent=`.hd-m::cue{font-size:${e.tam}%;color:${e.cor};background:${b};text-shadow:${e.fundo==='sem'?`-1px -1px 2px ${c},1px -1px 2px ${c},-1px 1px 2px ${c},1px 1px 2px ${c},0 0 5px ${c}`:'none'}}`}
/* a posição é de cada fala; "Embaixo" devolve a que veio no arquivo */
function lugar(m){const q=leEstilo().pos;for(const k of m.textTracks)for(const c of k.cues||[]){if(!c._o)c._o=[c.snapToLines,c.line];
 if(q==='baixo'){c.snapToLines=c._o[0];c.line=c._o[1]}else{c.snapToLines=true;c.line=q==='topo'?1:-4}}}
function estilo(B,m){const D=document.createElement('div');D.className='hd-est';D.hidden=true;const e=leEstilo();
 D.innerHTML=Object.entries(LE).map(([k,[n,o]])=>`<label>${n}<select data-k="${k}">${o.map(x=>`<option value="${x[0]}"${e[k]===x[0]?' selected':''}>${x[1]}</option>`).join('')}</select></label>`).join('');
 D.onchange=()=>{p(LK,JSON.stringify(Object.fromEntries([...D.querySelectorAll('select')].map(s=>[s.dataset.k,s.value]))));pinta();lugar(m)};
 pinta();B.after(D);return D}
function atrasa(m,s){const k=m.textTracks[m.textTracks.length-1];if(!k||!k.cues)return false;for(const c of k.cues){c.startTime=Math.max(0,c.startTime+s);c.endTime=Math.max(0,c.endTime+s)}return true}
async function legendas(C,m,nome){const cam=junta(nome),mk='itin_hd_leg:'+cam,q='?p='+encodeURIComponent(cam);
 const B=document.createElement('div');B.className='hd-leg';
 B.innerHTML=`<select aria-label="Legenda"><option value="">Sem legenda</option></select><button class="b" data-l="arq">Legenda do aparelho</button><button class="b" data-l="-0.5">Legenda −0,5s</button><button class="b" data-l="0.5">Legenda +0,5s</button><button class="b" data-l="est" aria-expanded="false">Estilo</button><input type="file" accept=".srt,.vtt" hidden><small></small>`;
 (m.closest('.hd-vid')||m).after(B);const D=estilo(B,m),S_=B.querySelector('select'),F=B.querySelector('input'),N=B.querySelector('small');
 const usa=async id=>{m.querySelectorAll('track').forEach(x=>x.remove());for(const k of m.textTracks)k.mode='disabled';p(mk,id);if(!id){N.textContent='';return}
  N.textContent='Carregando legenda…';try{poe(m,(await pede('legenda'+q+'&id='+encodeURIComponent(id))).vtt);N.textContent=''}catch(e){N.textContent=e.message}};
 S_.onchange=()=>usa(S_.value);
 B.onclick=e=>{const k=e.target.dataset.l;if(!k)return;if(k==='arq')F.click();else if(k==='est'){D.hidden=!D.hidden;e.target.setAttribute('aria-expanded',String(!D.hidden))}else if(!atrasa(m,+k))N.textContent='Escolha uma legenda primeiro.'};
 F.onchange=async()=>{const f=F.files[0];if(!f)return;const b=await f.arrayBuffer();let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(e){t=new TextDecoder('windows-1252').decode(b)}
  poe(m,paraVtt(t));const nv=nome.replace(/\.[^.]+$/,'')+(/\.vtt$/i.test(f.name)?'.vtt':'.srt');
  try{await sobe(new File([b],nv),1,1);diz('');N.textContent='Legenda guardada ao lado do filme.'}catch(er){N.textContent='Legenda aplicada, mas não guardada: '+er.message}};
 try{const r=await pede('legendas'+q);for(const x of r.faixas){const o=document.createElement('option');o.value=x.id;o.textContent=x.nome;S_.appendChild(o)}
  if(r.imagem)N.textContent=r.imagem+' legenda(s) em formato de imagem no arquivo: o navegador não mostra.';
  const g0=localStorage.getItem(mk),i=g0===null?(r.faixas[0]&&r.faixas[0].id.startsWith('a:')?r.faixas[0].id:''):g0;
  if(i&&r.faixas.some(x=>x.id===i)){S_.value=i;await usa(i)}}catch(e){N.textContent=e.message}}
/* foto deitada: o botão Girar vira de 90 em 90 graus e o aparelho lembra */
function gira(C,m,k){const b=document.createElement('button');b.className='b';b.innerHTML=(window.__ico?__ico('girar'):'')+'<span>Girar</span>';C.querySelector('.hd-b').appendChild(b);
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
/* ---------- lista de arquivos: busca, ordem, ícones por tipo, lista ou grade (desenho e código próprios) ---------- */
let busca='',ord=g('itin_hd_ord')||'nome',ver=g('itin_hd_ver')||'lista';
const TIPOS=[[VID,'#d9534f'],[AUD,'#8e5bd1'],[IMG,'#2f9e6b'],[/\.pdf$/i,'#c0392b'],[/\.(docx?|odt|rtf|txt|md|epub)$/i,'#2d6cc0'],[/\.(xlsx?|ods|csv)$/i,'#1e8449'],[/\.(pptx?|odp)$/i,'#d9822b'],[/\.(zip|rar|7z|tar|gz|iso)$/i,'#8a6d3b'],[/\.(exe|msi|apk|ipa|bat|cmd)$/i,'#566573'],[/\.(js|py|html?|css|json|xml|ini|cs|java|c|cpp|sh)$/i,'#117a8b'],[/\.(srt|vtt|ass|ssa)$/i,'#7d6608']];
const icone=x=>{if(x.pasta)return '<svg class="hd-ic" viewBox="0 0 32 32" aria-hidden="true"><path fill="#e2a93b" d="M3 8a3 3 0 0 1 3-3h7l3 3h10a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path fill="#f3c35a" d="M3 13h26v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/></svg>';
 const t=TIPOS.find(t=>t[0].test(x.n)),ext=(x.n.includes('.')?x.n.split('.').pop():'').slice(0,4).toUpperCase();
 return `<svg class="hd-ic" viewBox="0 0 32 32" aria-hidden="true"><path fill="${t?t[1]:'#7f8c8d'}" d="M8 2h12l8 8v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path fill="#fff" opacity=".45" d="M20 2l8 8h-6a2 2 0 0 1-2-2z"/><text x="17" y="24" text-anchor="middle" font-size="6.2" font-weight="700" fill="#fff" font-family="sans-serif">${es(ext)}</text></svg>`};
const quando=m=>m?new Date(m).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit'}):'';
const semAcento=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* os índices apontam para a lista original; pastas sempre primeiro */
const ordem=()=>{const q=semAcento(busca.trim()),c=new Intl.Collator('pt-BR',{numeric:true,sensitivity:'base'});
 return itens.map((x,i)=>i).filter(i=>!q||semAcento(itens[i].n).includes(q)).sort((a,b)=>{const x=itens[a],y=itens[b];return (y.pasta-x.pasta)||(ord==='novos'?y.m-x.m:ord==='maiores'?y.tam-x.tam:0)||c.compare(x.n,y.n)})};
const linha=i=>{const x=itens[i];return `<div class="hd-i"><button class="hd-n" data-i="${i}">${icone(x)}<span>${es(x.n)}</span></button><small class="hd-d">${quando(x.m)}</small>${x.pasta?'':`<small>${tam(x.tam)}</small><button class="hd-n" data-b="${i}" aria-label="Baixar" title="Baixar">${ic('baixar')}</button>${/\.(txt|md|csv|json|srt|vtt|log|html?|css|js|py|xml|ini|bat|cmd)$/i.test(x.n)&&x.tam<2e6?`<button class="hd-n" data-e="${i}" aria-label="Editar" title="Editar">${ic('editar')}</button>`:''}`}${/^_(lixeira|versoes)(\/|$)/.test(junta(x.n))?'':`<button class="hd-n" data-x="${i}" aria-label="Apagar" title="Apagar">${ic('apagar')}</button>`}</div>`};
const modo=()=>ver==='grade'?ic('linhas')+'<span>Lista</span>':ic('grade')+'<span>Grade</span>';
const linhas=()=>{const L=ordem();return L.map(linha).join('')||`<p class="hd-v">${busca?'Nada com esse nome.':'Pasta vazia.'}</p>`};
/* anterior e próximo entre filmes, músicas e fotos da mesma pasta */
function vizinhos(C,m,nome){const L=ordem().map(i=>itens[i]).filter(x=>!x.pasta&&[VID,AUD,IMG].some(r=>r.test(x.n))).map(x=>x.n),i=L.indexOf(nome);if(i<0||L.length<2)return;
 const ir=d=>{const n=L[(i+d+L.length)%L.length];if(m.pause){m.pause();m.removeAttribute('src')}aberto=n;marca(false);ve(n).catch(e=>diz(e.message))};
 for(const[t,d]of[['‹ Anterior',-1],['Próximo ›',1]]){const b=document.createElement('button');b.className='b';b.textContent=t;b.onclick=()=>ir(d);C.querySelector('.hd-b').appendChild(b)}
 if(m.tagName==='IMG'){onkeydown=e=>{if(!m.isConnected){onkeydown=null;return}if(e.key==='ArrowLeft')ir(-1);if(e.key==='ArrowRight')ir(1)};
  let x0=null;m.ontouchstart=e=>{x0=e.touches.length===1?e.touches[0].clientX:null};m.ontouchend=e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>60)ir(dx<0?1:-1)}}}
/* arquivos arrastados para a tela são enviados para a pasta aberta */
const manda=L=>faz(async()=>{let i=0;for(const f of L)await sobe(f,++i,L.length);await lista();diz('Enviado.')});
const solta=()=>page==='meuhd'&&chave&&aba==='arq'&&!!document.querySelector('.hd-l');
addEventListener('dragover',e=>{if(solta()&&[...e.dataTransfer.types].includes('Files')){e.preventDefault();e.dataTransfer.dropEffect='copy';cobre(true)}});
addEventListener('drop',e=>{cobre(false);if(!solta()||!e.dataTransfer.files.length)return;e.preventDefault();manda([...e.dataTransfer.files])});
const ic=n=>window.__ico?__ico(n):'';
const bt=(n,t,extra='')=>`<button class="b" ${extra}>${ic(n)}<span>${t}</span></button>`;
/* arrastando um arquivo por cima: a tela inteira vira o lugar de soltar */
let veu=null,veuT=0;
function cobre(sim){clearTimeout(veuT);if(!sim){if(veu)veu.remove();veu=null;return}
 if(!veu){veu=document.createElement('div');veu.className='hd-veu';veu.innerHTML=`<div>${ic('enviar')}<b>Solte os arquivos nesta tela</b></div>`;document.body.appendChild(veu)}
 /* o navegador para de avisar quando o arquivo sai da janela */
 veuT=setTimeout(()=>cobre(false),400)}
const st=document.createElement('style');st.textContent=`.hd-f{max-width:460px;display:flex;flex-direction:column;gap:10px}.hd-f input{width:100%;min-height:44px}
.hd-b{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.hd-b .b{min-height:44px}
.hd-c{display:flex;flex-wrap:wrap;gap:2px;align-items:center;margin:0 0 8px}.hd-c button,.hd-n{border:0;background:none;color:var(--acc);font:600 15px var(--ui);min-height:40px;cursor:pointer;padding:4px 6px}
.hd-l{display:flex;flex-direction:column}.hd-i{display:flex;gap:6px;align-items:center;border-bottom:1px solid var(--line);min-height:50px}
.hd-i .hd-n{flex:none;min-width:40px;color:var(--ink)}.hd-i>.hd-n:first-child,.hd-i>span.hd-n{flex:1;min-width:0;text-align:left;overflow-wrap:anywhere}.hd-b[hidden]{display:none}.hd-i small{color:var(--mut);white-space:nowrap}
#hdM{min-height:20px;margin:8px 0;color:var(--mut)}#app .hd-m{display:block;width:100%;max-height:72vh;background:#000;border-radius:10px}audio.hd-m{background:none}aside{overflow-x:hidden!important}.hd-t{overflow-wrap:anywhere}.hd-leg{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}.hd-leg select,.hd-leg .b{min-height:44px;max-width:100%}.hd-leg small{color:var(--mut)}.hd-leg .b[hidden]{display:none}.hd-est{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 10px}.hd-est[hidden]{display:none}.hd-est label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--mut)}.hd-est select{min-height:44px}
.hd-t2{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 8px}.hd-t2 input{flex:1;min-width:160px;min-height:44px}.hd-t2 select,.hd-t2 .b{min-height:44px}
.hd-ic{width:30px;height:30px;flex:none}.hd-l .hd-i>.hd-n:first-child{display:flex;align-items:center;gap:10px}.hd-i>.hd-n:first-child span{min-width:0}.hd-v{color:var(--mut)}
.hd-l.grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}.grade .hd-i{flex-wrap:wrap;justify-content:center;border:1px solid var(--line);border-radius:12px;padding:8px;align-content:flex-start}
.grade .hd-i>.hd-n:first-child{flex:1 0 100%;flex-direction:column;text-align:center;font-size:13px}.grade .hd-ic{width:56px;height:56px}.grade .hd-i{gap:0}.grade .hd-i .hd-n{min-width:32px}.grade .hd-i small{flex:1 0 100%;text-align:center}.grade .hd-d,.grade .hd-v{grid-column:1/-1}.grade .hd-d{display:none}
@media(max-width:560px){.hd-d{display:none}}
.hd-b .b,.hd-t2 .b{display:inline-flex;align-items:center;gap:8px}#app .hd-b .ico,#app .hd-t2 .ico,#app .hd-i .ico{width:20px;height:20px;flex:none}
#app .hd-i .hd-n:not(:first-child){display:inline-flex;align-items:center;justify-content:center;color:var(--mut)}#app .hd-i .hd-n:not(:first-child):hover{color:var(--acc)}
.hd-fl{position:fixed;right:18px;bottom:16px;z-index:70;display:flex;gap:10px}.hd-fl button{width:48px;height:48px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.14)}.hd-fl .ico{width:22px;height:22px}
@media(max-width:760px){.hd-fl{bottom:calc(86px + env(safe-area-inset-bottom));right:12px}}
.hd-veu{position:fixed;inset:0;z-index:300;padding:22px;background:var(--bg,#fff);pointer-events:none;display:flex}.hd-veu>div{flex:1;border:2px dashed #1f9d63;border-radius:28px;background:rgba(46,190,120,.16);display:flex;flex-direction:column;gap:14px;align-items:center;justify-content:center;color:var(--ink);font-size:22px;text-align:center;padding:20px}.hd-veu .ico{width:64px;height:64px;color:#1f9d63}
#app #hdC{padding-bottom:70px}
.hd-vid{position:relative;aspect-ratio:16/9;max-height:72vh;width:100%;background:radial-gradient(ellipse at center,#16323c,#05090b 75%);border-radius:14px;overflow:hidden}#app .hd-vid .hd-m{width:100%;height:100%;max-height:none;background:transparent;border-radius:0;object-fit:contain}
.hd-car{position:absolute;inset:0;display:flex;flex-direction:column;gap:16px;align-items:center;justify-content:center;color:#e8f1ee;pointer-events:none}.hd-rolo{width:62px;height:62px;border-radius:50%;background:conic-gradient(from 0deg,transparent,#c9973a,#5ec196,transparent 85%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 7px),#000 calc(100% - 6px));mask:radial-gradient(farthest-side,transparent calc(100% - 7px),#000 calc(100% - 6px));animation:hdRoda 1s linear infinite}@keyframes hdRoda{to{transform:rotate(360deg)}}.hd-car span{animation:hdPisca 1.6s ease-in-out infinite}@keyframes hdPisca{50%{opacity:.45}}
#hdT{width:100%;min-height:55vh;font:14px/1.5 ui-monospace,monospace}`;document.head.appendChild(st);
const topo=()=>`<h1>Meu HD</h1>`;
/* o menu do lado nunca pode ficar arrastado para o lado (cortava os nomes) */
addEventListener('scroll',e=>{const a=e.target;if(a&&a.tagName==='ASIDE'&&a.scrollLeft)a.scrollLeft=0},true);
function desenha(){const a=document.getElementById('app');
 if(!chave){a.innerHTML=`${topo()}<div class="card hd-f"><div class="hd-fh"><span class="hd-fi">${ic('disco')}</span><b>HD do computador</b></div><label class="hd-fr"><span>Endereço</span><input id="hdE" placeholder="computador.rede.ts.net" autocapitalize="off" value="${es(ende())}"></label><label class="hd-fr"><span>Senha</span><input id="hdS" type="password" placeholder="Senha do HD" autocomplete="off"></label><button class="b p" id="hdO">Entrar</button><div id="hdM">${es(aviso)}</div></div>`;
  const vai=()=>{const b=a.querySelector('#hdO');b.disabled=true;const end=a.querySelector('#hdE').value,s=a.querySelector('#hdS').value;faz(async()=>{await entra(end,s);pasta='';aba='arq';await lista()}).then(()=>{b.disabled=false})};
  a.querySelector('#hdO').onclick=vai;a.querySelector('#hdS').onkeydown=e=>{if(e.key==='Enter')vai()};return}
 a.innerHTML=`${topo()}<div class="hd-b">${aba==='arq'?bt('enviar','Enviar','data-a="env"')+bt('novapasta','Nova pasta','data-a="nova"'):bt('voltar','Voltar','data-a="arq"')}</div><div id="hdM">${es(aviso)}</div><div id="hdC"></div><input type="file" id="hdF" multiple hidden><div class="hd-fl">${aba==='arq'?`<button data-a="his" aria-label="Histórico" title="Histórico">${ic('historico')}</button>`:''}<button data-a="sair" aria-label="Sair" title="Sair">${ic('sair')}</button></div>`;
 const C=a.querySelector('#hdC'),F=a.querySelector('#hdF');
 a.querySelector('.hd-b').onclick=a.querySelector('.hd-fl').onclick=e=>{const k=(e.target.closest('[data-a]')||{dataset:{}}).dataset.a;if(!k)return;
  if(k==='arq')faz(async()=>{aba='arq';aberto='';marca(true);await lista()});if(k==='his')faz(async()=>{aba='his';aberto='';marca(true);itens=(await pede('historico')).itens});
  if(k==='env')F.click();if(k==='nova'){const n=prompt('Nome da pasta');if(n)faz(async()=>{await pede('pasta',{json:{p:junta(n)}});await lista()})}
  if(k==='sair'){pede('esquecer',{json:{guardada:g(DK)}}).catch(()=>{});p(DK,'');chave='';p(CK,'',sessionStorage);aviso='';desenha()}};
 F.onchange=()=>manda([...F.files]);
 if(aba==='his'){C.innerHTML=`<div class="hd-l">${itens.map(h=>`<div class="hd-i"><span class="hd-n">${es(h.acao)}${h.caminho?': '+es(h.caminho):''}</span><small>${es(h.quem||'')} · ${new Date(h.t*1000).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</small></div>`).join('')||'Nada ainda.'}</div>`;return}
 const P=pasta?pasta.split('/'):[];
 C.innerHTML=`<div class="hd-c"><button data-p="0">HD</button>${P.map((n,i)=>`<span>/</span><button data-p="${i+1}">${es(n)}</button>`).join('')}</div><div class="hd-t2"><input id="hdQ" type="search" placeholder="Buscar nesta pasta" aria-label="Buscar nesta pasta" value="${es(busca)}"><select id="hdR" aria-label="Ordenar">${[['nome','Nome'],['novos','Mais novos'],['maiores','Maiores']].map(o=>`<option value="${o[0]}"${ord===o[0]?' selected':''}>${o[1]}</option>`).join('')}</select><button class="b" type="button" id="hdG2">${modo()}</button></div><div class="hd-l${ver==='grade'?' grade':''}">${linhas()}</div>`;
 const Lx=C.querySelector('.hd-l');
 C.querySelector('#hdQ').oninput=e=>{busca=e.target.value;Lx.innerHTML=linhas()};
 C.querySelector('#hdR').onchange=e=>{ord=e.target.value;p('itin_hd_ord',ord);Lx.innerHTML=linhas()};
 C.querySelector('#hdG2').onclick=e=>{ver=ver==='grade'?'lista':'grade';p('itin_hd_ver',ver);Lx.classList.toggle('grade',ver==='grade');e.currentTarget.innerHTML=modo()};
 C.onclick=e=>{const d=(e.target.closest('[data-p],[data-i],[data-b],[data-e],[data-x]')||e.target).dataset;
  if(d.p!==undefined)faz(async()=>{busca='';pasta=P.slice(0,+d.p).join('/');aberto='';marca(true);await lista()});
  else if(d.i!==undefined){const x=itens[+d.i];if(x.pasta)faz(async()=>{busca='';pasta=junta(x.n);aberto='';marca(true);await lista()});else abre(x.n).catch(er=>diz(er.message))}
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
/* um arquivo do HD para outro módulo (fotos do treino): entra sozinho se este aparelho já entrou com a senha */
window.__hdLink=async cam=>{if(!chave){if(!g(DK)||!ende())throw new Error('Entre uma vez no Meu HD neste aparelho.');await entra(ende(),null)}
 return g(EK)+'/baixar?b='+(await pede('bilhete',{json:{p:cam}})).b};
window.__hdArquivo=async cam=>{const r=await fetch(await window.__hdLink(cam));if(!r.ok)throw new Error('O HD não entregou o arquivo.');return r};
E.meuhd=()=>{aviso='';const h=history.state&&history.state.p==='meuhd'&&history.state.hd;
 if(h){pasta=h.pasta;aba=h.aba;aberto=h.aberto}else{aba='arq';aberto='';setTimeout(()=>{if(page==='meuhd')marca(false)},0)}
 desenha();if(chave)faz(async()=>{if(aba==='his')itens=(await pede('historico')).itens;else await lista()}).then(()=>{if(aberto&&page==='meuhd'){const n=aberto;ve(n).catch(e=>diz(e.message))}});
 else if(g(DK)&&ende()){diz('Conectando…');faz(async()=>{await entra(ende(),null);pasta='';aba='arq';await lista()})}};
})();
