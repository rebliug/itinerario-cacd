/* Erros: se uma tela quebrar, mostra um aviso claro (com volta ao Painel) em vez de tela em branco,
   avisa sem travar quando um botão falha e guarda os últimos erros para você me mandar */
(function(){
const LK='itinerario_erros',MAX=30;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lista=()=>{try{const L=JSON.parse(localStorage.getItem(LK)||'[]');return Array.isArray(L)?L:[]}catch(e){return[]}};
const versao=()=>{try{return(document.querySelector('meta[name=versao]')||{}).content||''}catch(e){return''}};
const texto=e=>{if(e==null)return'erro desconhecido';if(typeof e==='string')return e;return String(e.message||(e.reason&&e.reason.message)||e)};
function guarda(onde,e){try{const msg=texto(e).slice(0,300),pilha=String((e&&e.stack)||'').split('\n').slice(0,5).join('\n').slice(0,700),L=lista(),u=L[L.length-1];
 if(u&&u.msg===msg&&u.onde===onde&&Date.now()-u.t<5000)return u;
 const r={t:Date.now(),onde,msg,pilha,v:versao(),tela:typeof page==='string'?page:''};L.push(r);while(L.length>MAX)L.shift();
 try{localStorage.setItem(LK,JSON.stringify(L))}catch(x){}return r}catch(x){return null}}
window.__errosLista=lista;window.__erroGuarda=guarda;

/* estilo próprio, para funcionar mesmo se o erro vier antes do tema carregar */
const css=document.createElement('style');css.textContent=`
#avisoErro{position:fixed;left:12px;right:12px;margin:0 auto;width:fit-content;max-width:520px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:9999;
 opacity:0;visibility:hidden;transform:translateY(12px);transition:opacity .2s,transform .2s,visibility 0s linear .2s;
 display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:12px;background:#1f2a2d;color:#fff;font:500 14.5px/1.4 system-ui,sans-serif;
 border-left:5px solid #f2b705;box-shadow:0 8px 28px rgba(0,0,0,.28)}
#avisoErro.on{opacity:1;visibility:visible;transform:none;transition:opacity .2s,transform .2s}
#avisoErro span{flex:1 1 auto;min-width:0}
#avisoErro button{flex:none;background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:8px;padding:6px 10px;font:inherit;cursor:pointer}
@media(max-width:760px){#avisoErro{bottom:calc(86px + env(safe-area-inset-bottom))}}
@media(prefers-reduced-motion:reduce){#avisoErro{transition:none}}
.erro-tela h2{margin:0 0 6px}.erro-tela p{margin:0 0 12px}.erro-tela pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:12.5px;margin:8px 0 0}
.erro-tela details{margin-top:12px;color:var(--mut,#667)}`;
(document.head||document.documentElement).appendChild(css);

/* aviso no rodapé, que some sozinho e não trava a tela */
let ultAviso=0;
function aviso(txt,botao){const ag=Date.now();if(ag-ultAviso<8000)return;ultAviso=ag;if(!document.body)return;
 let el=document.getElementById('avisoErro');if(!el){el=document.createElement('div');el.id='avisoErro';el.setAttribute('role','alert');document.body.appendChild(el)}
 el.innerHTML=`<span>${esc(txt)}</span>`;
 if(botao){const b=document.createElement('button');b.type='button';b.textContent=botao[0];b.onclick=botao[1];el.appendChild(b)}
 const x=document.createElement('button');x.type='button';x.textContent='✕';x.setAttribute('aria-label','Fechar aviso');x.onclick=()=>el.classList.remove('on');el.appendChild(x);
 requestAnimationFrame(()=>el.classList.add('on'));clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),9000)}
window.__avisoErro=aviso;

/* copia os últimos erros, para você colar no chat */
window.__errosCopia=async function(bt){const L=lista().slice(-5).reverse();
 const t=L.length?L.map(r=>`${new Date(r.t).toLocaleString('pt-BR')} | ${r.onde}${r.tela?' | tela '+r.tela:''} | versão ${r.v}\n${r.msg}${r.pilha?'\n'+r.pilha:''}`).join('\n\n'):'Nenhum erro registrado.';
 let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){try{const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();ok=document.execCommand('copy');a.remove()}catch(x){}}
 if(bt)bt.textContent=ok?'✅ Copiado':'Não deu para copiar'};

/* a tela inteira quebrou: troca pelo aviso, com saída */
window.__telaErro=function(e,pg){const r=guarda('tela '+pg,e),app=document.getElementById('app');if(!app)return;
 app.innerHTML=`<div class="card erro-tela" role="alert"><h2>⚠️ Esta tela deu um erro</h2>
 <p>Algo no site falhou ao abrir esta parte. Seu progresso continua salvo.</p>
 <div class="bar" style="margin:0">${pg!=='inicio'?`<button type="button" class="b p" onclick="go('inicio')">Voltar ao Painel</button>`:''}
 <button type="button" class="b${pg==='inicio'?' p':''}" onclick="window.__recarrega?__recarrega():location.reload()">Recarregar o site</button>
 <button type="button" class="b" onclick="__errosCopia(this)">Copiar detalhes para o Claude</button></div>
 <details><summary>Detalhe técnico</summary><pre>${esc(r?r.msg:texto(e))}</pre></details></div>`};

/* erros soltos (num botão, num cálculo): registra e avisa sem travar */
const benigno=m=>/ResizeObserver loop|^Script error\.?$|AbortError|The operation was aborted|Failed to fetch|Load failed|NetworkError|cancelled|cancelado/i.test(m);
window.addEventListener('error',ev=>{const f=ev.filename||'';if(f&&!f.startsWith(location.origin))return;
 const m=texto(ev.error||ev.message);if(benigno(m))return;guarda('erro solto',ev.error||m);
 aviso('⚠️ Algo deu errado agora. Se a tela não responder, recarregue o site.',['Recarregar',()=>window.__recarrega?__recarrega():location.reload()])});
window.addEventListener('unhandledrejection',ev=>{const m=texto(ev.reason);if(benigno(m)){guarda('rede',ev.reason);return}
 guarda('erro solto (assíncrono)',ev.reason);aviso('⚠️ Algo deu errado agora. Se a tela não responder, recarregue o site.',['Recarregar',()=>window.__recarrega?__recarrega():location.reload()])});
})();
