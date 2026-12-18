/* Imagem em imagem nas aulas (botão "📺 Imagem em imagem" embaixo do vídeo).
   - Computador (Chrome, Edge, Brave): a aula vai para uma janelinha que fica por cima de tudo, no mesmo minuto.
     O progresso e as Horas de estudo continuam contando, mesmo navegando pelo site. Fechou a janelinha, a aula volta para a página.
   - iPhone e iPad: o vídeo passa a abrir na tela cheia do próprio aparelho, que é onde fica o botão de imagem em imagem.
   - Outros navegadores: diz onde fica o botão do próprio navegador. */
(function(){
const temDoc='documentPictureInPicture' in window;
const iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let W=null,ORIG=null;
const manda=(fr,func,args)=>{try{fr.contentWindow.postMessage(JSON.stringify({event:'command',func,args:args||[],id:1,channel:'widget'}),'*')}catch(e){}};
const idDe=fr=>{const m=String(fr&&fr.src||'').match(/\/embed\/([\w-]{11})/);return m?m[1]:''};
window.__pipAberto=()=>!!W;

/* recado curto logo embaixo da barra do vídeo */
function nota(bt,txt){const lugar=bt&&bt.closest('.sala-bar,.yt-ft');let n=document.getElementById('pipNota');
 if(!n){n=document.createElement('p');n.id='pipNota';n.className='sub pip-nota';n.setAttribute('role','status')}
 if(lugar&&n.previousElementSibling!==lugar)lugar.after(n);n.textContent=txt}
/* em cima do player da página, enquanto a aula toca na janelinha */
function tampa(fr,on){const box=fr&&fr.parentElement;if(!box)return;let t=box.querySelector('.pip-tampa');
 if(!on){if(t)t.remove();return}
 if(!t){t=document.createElement('div');t.className='pip-tampa';
  t.innerHTML='<p>📺 A aula está tocando na janelinha de imagem em imagem.</p><button type="button" class="b p">Trazer a aula de volta</button>';
  t.querySelector('button').onclick=()=>fecha(false);box.appendChild(t)}}
/* a janelinha fechou: a aula volta para a página no minuto em que parou (se a página da aula ainda estiver aberta) */
function volta(){const a=window.__ytAtual,fr=ORIG;ORIG=null;tampa(fr,false);
 if(a&&fr&&fr.isConnected){if(window.__ytOuvir)__ytOuvir(fr);const t=Math.max(0,Math.floor(a.t||0));manda(fr,'seekTo',[t,true]);manda(fr,'playVideo')}
 else if(a&&window.__ytFecha)__ytFecha()}
function fecha(semVolta){const w=W;if(!w)return;W=null;if(semVolta){tampa(ORIG,false);ORIG=null}else volta();try{w.close()}catch(e){}}
/* trocou de aula ou fechou o player: a janelinha fecha junto */
window.__pipFecha=semVolta=>fecha(!!semVolta);

window.__pip=async function(bt){
 if(W){fecha(false);return}
 const a=window.__ytAtual,fr=a&&a.ifr;
 if(!a||!fr||!fr.isConnected){nota(bt,'Abra o vídeo da aula primeiro.');return}
 const id=idDe(fr);if(!id){nota(bt,'Este vídeo não abre em imagem em imagem.');return}
 /* o minuto em que está (se o player ainda não avisou, o minuto em que a aula abriu) */
 const t=Math.max(0,Math.floor(a.t||0))||+((fr.src.match(/[?&]start=(\d+)/)||[])[1]||0);
 if(temDoc){let w;
  try{w=await documentPictureInPicture.requestWindow({width:480,height:270})}
  catch(e){nota(bt,'O navegador não deixou abrir a janelinha agora. Toque no botão de novo.');return}
  W=w;ORIG=fr;
  const st=w.document.createElement('style');st.textContent='html,body{margin:0;height:100%;background:#000;overflow:hidden}iframe{position:fixed;inset:0;width:100%;height:100%;border:0}';
  w.document.head.append(st);w.document.title='Aula';
  const h=w.document.createElement('iframe');h.title='Aula';h.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';h.allowFullscreen=true;
  h.src=new URL('sistema/pip.html?v='+id+'&t='+t,document.baseURI).href;
  /* o player da janelinha passa a avisar o minuto para o site (progresso da aula e Horas de estudo) */
  h.addEventListener('load',()=>{if(W!==w)return;let y=null;try{y=h.contentDocument.querySelector('iframe')}catch(e){}if(!y)return;
   try{h.contentWindow.addEventListener('message',e=>{if(e.source===y.contentWindow)window.dispatchEvent(new MessageEvent('message',{data:e.data,origin:e.origin,source:e.source}))})}catch(e){}
   if(window.__ytOuvir)__ytOuvir(y)});
  w.document.body.append(h);
  w.addEventListener('pagehide',()=>{if(W===w){W=null;volta()}});
  manda(fr,'pauseVideo');tampa(fr,true);nota(bt,'');return}
 if(iOS){fr.src=fr.src.replace(/([?&])playsinline=1/,'$1playsinline=0').replace(/&start=\d+/,'')+'&start='+t;
  nota(bt,'Pronto: toque no play. No iPhone o vídeo abre na tela cheia; lá, toque no botão de imagem em imagem (no canto de cima) ou saia do app com o vídeo tocando.');return}
 nota(bt,'Neste navegador, abra o vídeo em tela cheia e use o botão de imagem em imagem do próprio navegador.')};

const css=document.createElement('style');css.textContent=`
.pip-tampa{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;text-align:center;background:rgba(0,0,0,.88);color:#fff}
.pip-tampa p{margin:0;font-size:15px;line-height:1.45;max-width:34ch}
.pip-tampa .b{min-height:44px;cursor:pointer}
.pip-nota{margin:8px 0 0;max-width:none}.pip-nota:empty{display:none}
#ytPlayer .pip-nota{padding:0 12px 10px;margin:0}
.pip-bt{cursor:pointer}`;
document.head.appendChild(css);
})();
