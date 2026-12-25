/* Progresso online: guarda o progresso num gist secreto da conta do GitHub, igual em todos os aparelhos */
(function(){
const DIR=((document.currentScript&&document.currentScript.src)||'').replace(/[^/]*$/,''),SITE='https://rebliug.github.io/itinerario-cacd/';
const API='https://api.github.com',DESC='Itinerário CACD — progresso',ARQ='progresso.json',
 TK='itinerario_gh_chave',GK='itinerario_gh_gist',
 CRIAR='https://github.com/settings/tokens/new?scopes=gist&description=Itinerario%20CACD';
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
let tok=ls.get(TK),gid=ls.get(GK),etag='',pronto=!tok,aplicando=false,ocupado=false,denovo=false,pendente=false,tm=null,tmAt=0,rapido=false,ultEnvio=0,ultSync=0,parado=false,decidindo=false;
/* base = a versão online que este aparelho já tem; serve para saber quem mudou o quê */
const BK='itinerario_gh_base',vs=t=>String(t||0);let base=ls.get(BK);const vistos=new Set(base?[base]:[]);
const fixaBase=t=>{base=t?String(t):'';ls.set(BK,base);if(base)vistos.add(base)};
let DEV=ls.get('itinerario_dev');if(!DEV){DEV=Math.random().toString(36).slice(2);ls.set('itinerario_dev',DEV)}

/* selo no canto */
const bd=document.createElement('button');bd.type='button';bd.id='ghSelo';
bd.style.cssText='position:fixed;right:10px;bottom:10px;padding:7px 12px;border-radius:999px;border:0;font:13px/1.2 system-ui,sans-serif;background:rgba(20,38,31,.85);color:#fff;z-index:9998;cursor:pointer';
bd.onclick=()=>painel();document.body.appendChild(bd);
const st=t=>{bd.textContent=t;bd.title=t;bd.dataset.ic=String(t).split(' ')[0]};

/* GitHub */
async function api(p,o={}){const hd={'Accept':'application/vnd.github+json','Authorization':'Bearer '+tok};if(o.body)hd['Content-Type']='application/json';Object.assign(hd,o.headers||{});
 const r=await fetch(API+p,{method:o.method||'GET',headers:hd,body:o.body,cache:'no-store',keepalive:!!o.keepalive});
 if(r.status===304)return r;if(!r.ok){const e=new Error('GitHub '+r.status);e.code=r.status;if(r.headers.get('x-ratelimit-remaining')==='0')e.volta=(+r.headers.get('x-ratelimit-reset')||0)*1000;throw e}return r}
/* o GitHub aceita só cerca de 100 gravações de gist por hora, somando todas as abas e aparelhos:
   conta as deste navegador e espaça quando está perto; se passou, espera a hora que o GitHub informou */
const GV='itinerario_gh_grav',PZ='itinerario_gh_pausa';
const gravs=()=>{try{const h=Date.now()-36e5;return JSON.parse(ls.get(GV)||'[]').filter(t=>t>h)}catch(e){return []}};
const ultGrav=()=>{const L=gravs();return L.length?L[L.length-1]:0};
const contaGrav=()=>ls.set(GV,JSON.stringify([...gravs(),Date.now()]));
const pausa=()=>{const t=+ls.get(PZ)||0;return t>Date.now()&&t<Date.now()+39e5?t:0};
const intervalo=()=>{const n=gravs().length,m=rapido?20000:120000;return n>=50?Math.max(m,300000):n>=30?Math.max(m,150000):m};
const stPausa=()=>st('⏸️ Salvo neste aparelho; sobe às '+new Date(pausa()).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}));

/* compacta o progresso para gastar menos internet */
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
const ub64=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
async function zip(txt){if(!window.CompressionStream)return null;const r=new Response(new Response(txt).body.pipeThrough(new CompressionStream('gzip')));return b64(new Uint8Array(await r.arrayBuffer()))}
async function unzip(z){return await new Response(new Response(ub64(z)).body.pipeThrough(new DecompressionStream('gzip'))).text()}
function copia(){const o=JSON.parse(JSON.stringify(S));if(o.ia)delete o.ia.chave;return o}
async function pacote(){const txt=JSON.stringify(copia());let z=null;try{z=await zip(txt)}catch(e){}
 return JSON.stringify(Object.assign({v:1,t:S._t||0,dev:DEV,b:base},z?{z}:{s:txt}))}
/* versão sem compactar, montada na hora (para quando a página está saindo) */
function pacoteJa(){return JSON.stringify({v:1,t:S._t||0,dev:DEV,b:base,s:JSON.stringify(copia())})}
async function abre(c){const p=JSON.parse(c);const txt=p.z?await unzip(p.z):p.s;return{t:p.t||0,dev:p.dev,b:p.b,o:JSON.parse(txt)}}
const conta=o=>{let n=0;for(const k of ['resp','cpa','er'])if(o&&o[k]&&typeof o[k]==='object')n+=Object.keys(o[k]).length;return n};
const rs=n=>n===1?'1 respondida':n.toLocaleString('pt-BR')+' respondidas';
const quando=t=>t?new Date(t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'sem data';

async function le(cond){const hd={};if(cond&&etag)hd['If-None-Match']=etag;
 const r=await api('/gists/'+gid,{headers:hd});if(r.status===304)return 'igual';
 etag=r.headers.get('ETag')||'';const g=await r.json();const f=g.files&&g.files[ARQ];if(!f)return null;
 let c=f.content;if(f.truncated)c=await (await fetch(f.raw_url,{cache:'no-store'})).text();
 return c?abre(c):null}
async function acha(){for(let p=1;p<=3;p++){const a=await (await api('/gists?per_page=100&page='+p)).json();
 const g=a.find(x=>x.description===DESC&&x.files&&x.files[ARQ]);if(g)return g.id;if(a.length<100)break}return ''}
async function cria(){if(!S._t)S._t=Date.now();const t0=S._t;const r=await api('/gists',{method:'POST',body:JSON.stringify({description:DESC,public:false,files:{[ARQ]:{content:await pacote()}}})});
 const g=await r.json();gid=g.id;ls.set(GK,gid);fixaBase(t0);pendente=false;ultEnvio=ultSync=Date.now()}

/* chegou progresso de outro aparelho: com vídeo aberto ou texto sendo escrito, os dados entram mas a tela espera
   (redesenhar recriava o player e a aula voltava para o começo) */
let devendo=false;
const ocupada=()=>{const f=document.activeElement;return !!document.querySelector('#salaFr,#ytPlayer,#app iframe,#app video,#rsc')||!!(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox')};
setInterval(()=>{if(!devendo||document.hidden||ocupada())return;devendo=false;const y=scrollY;render();scrollTo(0,y)},3000);
function aplica(o,t){const y=window.scrollY||0,ch=S&&S.ia&&S.ia.chave;aplicando=true;
 try{S=o;window.__rev++;for(const k in DEF)if(S[k]==null)S[k]=DEF[k];S._t=t||S._t;if(ch&&S.ia)S.ia.chave=ch;
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}side();if(ocupada())devendo=true;else{render();try{scrollTo(0,y)}catch(e){}}}
 finally{aplicando=false}
 try{window.dispatchEvent(new Event('progresso-sync'))}catch(e){}}

/* minuto dos vídeos: em cada vídeo vale o registro mais recente, venha do aparelho que vier */
function juntaVT(a,b){const o={},Bt=window.__vtBits;for(const s of [b||{},a||{}])for(const k in s){const v=s[k];if(!v||typeof v!=='object')continue;const c=o[k];
 if(!c){o[k]=v;continue}
 /* progresso apagado num aparelho: vale o registro com a limpeza mais recente, para as faixas não voltarem */
 if((v.z||0)!==(c.z||0)){o[k]=(v.z||0)>(c.z||0)?v:c;continue}
 const n=(v.ts||0)>(c.ts||0)?Object.assign({},v):Object.assign({},c),x=n===v?c:v;
 n.m=Math.max(v.m||0,c.m||0);if(Bt)n.c=Bt.or(v.c,c.c);if(v.ok||c.ok)n.ok=1;
 const l={};for(const it of [...(c.l||[]),...(v.l||[])])if(it&&it.i)l[it.i+'|'+it.dev]=it;n.l=Object.values(l).sort((p,q)=>p.i-q.i).slice(-20);
 o[k]=n}return o}
const temVTnovo=(a,b)=>Object.keys(a||{}).some(k=>{const x=a[k],y=(b||{})[k];return x&&typeof x==='object'&&(!y||(x.ts||0)>(y.ts||0))});
/* chegou uma versão feita em outro aparelho; devolve true se este aparelho ficou com algo para subir */
function recebe(r){const rt=vs(r.t);if(vistos.has(rt))return false;vistos.add(rt);
 if(!pendente&&vs(S._t)===base&&base&&vs(r.b)===base){
  /* o outro aparelho partiu da versão que tenho aqui: fico com a dele */
  aplica(r.o,r.t);fixaBase(rt);st('☁️ Atualizado de outro aparelho');return false}
 /* os dois aparelhos mudaram coisas: junta tudo, sem apagar nada */
 const m=junta(copia(),r.o);m.vt=juntaVT(S.vt,r.o.vt);fixaBase(rt);aplica(m,Date.now());pendente=true;st('✏️ Juntando com outro aparelho');return true}

async function envia(keep){if(!tok||!gid||parado)return;if(pausa()){stPausa();if(!keep)agenda();return}if(ocupado){denovo=true;return}ocupado=true;clearTimeout(tm);tm=null;tmAt=0;st('⏳ Salvando…');
 try{let c,t0;
  if(keep){t0=S._t;c=pacoteJa();if(c.length>400000){keep=false;c=null}}
  /* antes de gravar, confere se outro aparelho mudou algo, para não apagar o que ele fez */
  if(!c)for(let i=0;;i++){const r=await le(true),lido=Date.now();
   if(r&&r!=='igual')recebe(r);
   t0=S._t;c=await pacote();
   if(Date.now()-lido<8000||i>=2)break}
  const resp=await api('/gists/'+gid,{method:'PATCH',body:JSON.stringify({files:{[ARQ]:{content:c}}}),keepalive:!!keep&&c.length<60000});
  contaGrav();fixaBase(t0);try{const et=resp.headers.get('ETag');if(et)etag=et}catch(e){}
  ultEnvio=ultSync=Date.now();if(S._t===t0){pendente=false;rapido=false}st(pendente?'✏️ Salvando em instantes':'☁️ Salvo online')}
 catch(e){falhou(e)}
 finally{ocupado=false;if(denovo||pendente){denovo=false;if(pendente)agenda()}}}
/* resposta de questão sobe em até 20 s; o minuto do vídeo, a cada 2 min (e na hora em que você fecha ou sai) */
function agenda(){const pz=pausa(),espera=pz?pz-Date.now()+5000:Math.max(2000,intervalo()-(Date.now()-Math.max(ultEnvio,ultGrav()))),at=Date.now()+espera;
 if(tm&&tmAt&&tmAt<=at)return;clearTimeout(tm);tmAt=at;tm=setTimeout(()=>{tm=null;tmAt=0;envia()},espera)}

function falhou(e){if(e&&e.code===401){parado=true;st('⚠️ Chave do GitHub recusada: toque aqui')}
 else if(e&&e.code===403&&!pronto){parado=true;st('⚠️ A chave não tem permissão de gist: toque aqui')}
 else if(e&&e.code===404){gid='';ls.set(GK,'');st('⚠️ Progresso online não encontrado: toque aqui');parado=true}
 else if(e&&e.volta>Date.now()){ls.set(PZ,String(e.volta));stPausa()}
 else if(e&&(e.code===403||e.code===429)){ultEnvio=Date.now()+60000;st('⚠️ GitHub pediu uma pausa: tento de novo depois')}
 else{ultEnvio=Date.now()+15000;st('⚠️ Sem internet: salvo só neste aparelho')}}

/* compara este aparelho com o online */
async function sincroniza(){if(!tok||!gid||parado||ocupado||!pronto||decidindo)return;
 try{const r=await le(true);ultSync=Date.now();
  if(!r){envia();return}
  if(r==='igual'||vistos.has(vs(r.t))){if(pendente){if(!tm)agenda();if(pausa())stPausa()}else st('☁️ Salvo online');return}
  /* juntou com outra aba ou aparelho: sobe no próximo horário. Subir na hora fazia duas abas abertas ficarem respondendo uma à outra sem parar */
  if(recebe(r))agenda()}
 catch(e){falhou(e)}}
window.__ghAgora=sincroniza;
window.__ghSync=()=>{if(aplicando)return;S._t=Date.now();if(!window.__ghLento)rapido=true;if(pronto&&tok&&gid&&!parado){pendente=true;st('✏️ Salvando em instantes');agenda()}};

async function inicia(){
 if(!tok){st('☁️ Ativar salvamento online');return}
 st('⏳ Conectando…');
 try{if(!gid){gid=await acha();ls.set(GK,gid)}
  if(!gid){await cria();pronto=true;st('☁️ Salvo online');return}
  const r=await le(false);ultSync=Date.now();pronto=true;
  if(!r){envia();return}
  const rt=vs(r.t);if(!base&&rt===vs(S._t))fixaBase(rt);
  if(rt===base){vistos.add(rt);if(vs(S._t)!==base){pendente=true;st('✏️ Salvando em instantes');agenda()}else st('☁️ Salvo online');return}
  if(!base){vistos.add(rt);
   /* primeira vez com esta versão do site: o mais novo vale, mas nenhum minuto de vídeo se perde */
   if((r.t||0)>(S._t||0)){/* tempo estudado neste aparelho antes de ligar também entra */const hr=r.o.horas=r.o.horas||{};let nh=0;for(const k in S.horas||{})if(k[0]!=='_'&&!hr[k]){hr[k]=S.horas[k];nh++}const nv=nh||temVTnovo(S.vt,r.o.vt);r.o.vt=juntaVT(S.vt,r.o.vt);aplica(r.o,r.t);fixaBase(rt);
    if(nv){S._t=Date.now();pendente=true;envia()}else st('☁️ Atualizado de outro aparelho')}
   else{const m=junta(copia(),r.o);m.vt=juntaVT(S.vt,r.o.vt);fixaBase(rt);aplica(m,Date.now());pendente=true;rapido=true;envia()}
   return}
  if(recebe(r))agenda()}
 catch(e){pronto=true;falhou(e)}}

/* primeira conexão neste aparelho */
async function conecta(chave){tok=chave.trim();parado=false;etag='';pronto=false;
 const guarda=()=>{ls.set(TK,tok);ls.set(GK,gid)};
 try{gid=await acha();
  if(!gid){await cria();guarda();pronto=true;st('☁️ Salvo online');return {ok:'Pronto! Seu progresso começou a ser salvo online.'}}
  const r=await le(false);const nL=conta(S),nR=r?conta(r.o):0;
  if(!r||nR===0){guarda();pronto=true;S._t=Date.now();pendente=true;await envia();return {ok:'Pronto! O progresso deste aparelho foi para o online.'}}
  if(nL===0){guarda();aplica(r.o,r.t);fixaBase(vs(r.t));pronto=true;st('☁️ Atualizado de outro aparelho');return {ok:'Pronto! Trouxe o progresso online para este aparelho.'}}
  decidindo=true;return {escolha:r,nL,nR}}
 catch(e){tok=ls.get(TK);gid=ls.get(GK);pronto=true;
  if(e&&e.code===401)return {erro:'Essa chave não funcionou. Confira se copiou inteira.'};
  if(e&&e.code===403)return {erro:'Essa chave não tem permissão de gist. Crie outra pelo botão abaixo.'};
  return {erro:'Não consegui falar com o GitHub agora. Confira a internet e tente de novo.'}}}
function cancela(){if(!decidindo)return;decidindo=false;tok=ls.get(TK);gid=ls.get(GK);pronto=true;st(tok&&gid?'☁️ Salvo online':'☁️ Ativar salvamento online')}

/* link que liga outro aparelho a este progresso (só aparece na tela da própria pessoa) */
const linkEntrar=()=>tok&&gid&&!parado?(location.protocol==='file:'?SITE:location.origin+location.pathname)+'#entrar='+btoa(JSON.stringify({k:tok,p:ls.get('itinerario_priv')||undefined})).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''):'';
window.__ghLink=linkEntrar;window.__ghPainel=()=>painel();window.__qr=async(t,n)=>{await qrLib();const q=qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:5,margin:n==null?2:n,scalable:true})};
function qrLib(){return window.qrcode?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=window.__arq?__arq('qr.js'):DIR+'qr.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})}
/* painel */
let pn=null;
function fecha(){cancela();if(pn){pn.remove();pn=null}}
function tira(){if(pn){pn.remove();pn=null}}
function painel(msg){tira();pn=document.createElement('div');
 pn.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
 pn.onclick=e=>{if(e.target===pn)fecha()};
 const bx=document.createElement('div');bx.className='card';bx.style.cssText='max-width:440px;width:100%;display:flex;flex-direction:column;gap:12px';
 pn.appendChild(bx);document.body.appendChild(pn);
 const h=(tag,txt,css)=>{const el=document.createElement(tag);if(txt!=null)el.textContent=txt;if(css)el.style.cssText=css;bx.appendChild(el);return el};
 const bt=(txt,cls,fn)=>{const b=document.createElement('button');b.type='button';b.className='b'+(cls?' '+cls:'');b.textContent=txt;b.onclick=fn;return b};
 const linha=()=>{const d=h('div',null,'display:flex;gap:8px;flex-wrap:wrap');return d};
 h('h3','☁️ Progresso online','margin:0');
 if(msg)h('div',msg,'padding:10px 12px;border-radius:10px;background:var(--acc2);color:var(--ink)');
 if(tok&&gid&&!parado){
  h('div','✅ Conectado. '+(ultSync?'Última sincronização: '+quando(ultSync)+'.':''));
  const cel=bt('📲 Entrar no celular sem digitar','g',async()=>{cel.remove();
   const lk=linkEntrar();
   const qd=h('div','⏳','display:flex;justify-content:center;background:#fff;padding:12px;border-radius:12px;max-width:260px;margin:0 auto;width:100%');
   try{await qrLib();const q=qrcode(0,'M');q.addData(lk);q.make();qd.innerHTML=q.createSvgTag({cellSize:5,margin:2,scalable:true});const sv=qd.querySelector('svg');if(sv){sv.style.width='100%';sv.style.height='auto'}}
   catch(e){qd.textContent='Não consegui gerar o código. Use o botão Copiar link.'}
   const l3=linha();const cp=bt('Copiar link','',async()=>{try{await navigator.clipboard.writeText(lk);cp.textContent='✅ Copiado'}catch(e){cp.textContent='Não deu para copiar'}});l3.append(cp);
   h('div','⚠️ Esse código e esse link entram na sua conta. Não mande para ninguém.','font-size:13px;color:var(--mut)')});
  bx.appendChild(cel);
  const l=linha();l.append(bt('Desconectar este aparelho','',()=>{tok='';gid='';ls.set(TK,'');ls.set(GK,'');fixaBase('');pronto=true;pendente=false;clearTimeout(tm);st('☁️ Ativar salvamento online');painel('Este aparelho saiu. O progresso continua salvo nele e no online.')}),bt('Fechar','',fecha));
  return}
 const a=h('a','Criar chave no GitHub');a.href=CRIAR;a.target='_blank';a.rel='noopener';a.className='b';a.style.cssText='text-align:center;text-decoration:none;display:block';
 const inp=h('input');inp.type='password';inp.placeholder='Cole a chave aqui (começa com ghp_)';inp.autocomplete='off';inp.style.width='100%';
 const l=linha();const ir=bt('Conectar','p',async()=>{const v=inp.value.trim();if(!v){inp.focus();return}ir.disabled=true;ir.textContent='Conectando…';
  const r=await conecta(v);if(r.erro){painel(r.erro);return}if(r.ok){painel(r.ok);return}escolhe(r)});
 l.append(ir,bt('Fechar','',fecha));
}
/* respostas: a mesma resposta pode estar marcada (h[3]) num aparelho e no outro não; vale a marcada, sem repetir */
function juntaHist(x,y){const g=new Map(),poe=(L,i)=>{for(const h of L){if(!h)continue;const k=h[0]+'|'+h[1]+'|'+(h[2]||'');let e=g.get(k);if(!e)g.set(k,e=[[],[]]);e[i].push(h)}};poe(x,0);poe(y,1);
 const o=[];for(const[a,b]of g.values()){const n=Math.max(a.length,b.length);o.push(...[...a,...b].sort((p,q)=>(q[3]||0)-(p[3]||0)||q.length-p.length).slice(0,n))}return o.sort((p,q)=>p[0]-q[0])}
function junta(a,b){const o=JSON.parse(JSON.stringify(b));
 for(const k in a){if(k==='_t')continue;const x=a[k],y=o[k];
  if(y==null){o[k]=x;continue}
  if(k==='hist'&&Array.isArray(x)&&Array.isArray(y)){o[k]=juntaHist(x,y);continue}
  if(Array.isArray(x)&&Array.isArray(y)){const vi=new Set(y.map(v=>JSON.stringify(v)));for(const v of x){const j=JSON.stringify(v);if(!vi.has(j)){vi.add(j);y.push(v)}}
   if(k==='hist')y.sort((p,q)=>((p&&p[0])||0)-((q&&q[0])||0));else if(k==='dias')y.sort();continue}
  if(x&&typeof x==='object'&&y&&typeof y==='object'){for(const kk in x){const xv=x[kk],yv=y[kk];
    const tx=xv&&typeof xv==='object'?xv.t:0,ty=yv&&typeof yv==='object'?yv.t:0;
    if(yv===undefined||!(tx&&ty)||tx>=ty)y[kk]=xv}continue}
  if((a._t||0)>=(b._t||0))o[k]=x}
 return o}
function escolhe(c){painel();const bx=pn.firstChild;bx.innerHTML='';
 const h=(tag,txt)=>{const el=document.createElement(tag);el.textContent=txt;bx.appendChild(el);return el};
 h('h3','☁️ Qual progresso manter?').style.margin='0';
 h('div','Já existe progresso online e também neste aparelho.');
 const b1=document.createElement('button');b1.type='button';b1.className='b p';b1.textContent='Usar o online: '+rs(c.nR)+', alterado em '+quando(c.escolha.t);
 const b2=document.createElement('button');b2.type='button';b2.className='b';b2.textContent='Usar o deste aparelho: '+rs(c.nL)+', alterado em '+quando(S._t);
 const fixa=()=>{decidindo=false;ls.set(TK,tok);ls.set(GK,gid)};
 b1.onclick=()=>{fixa();aplica(c.escolha.o,c.escolha.t);fixaBase(vs(c.escolha.t));pronto=true;st('☁️ Atualizado de outro aparelho');painel('Pronto! Trouxe o progresso online para este aparelho.')};
 b2.onclick=async()=>{fixa();fixaBase(vs(c.escolha.t));pronto=true;S._t=Date.now();pendente=true;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}await envia();painel('Pronto! O progresso deste aparelho foi para o online.')};
 const b0=document.createElement('button');b0.type='button';b0.className='b p';b0.textContent='Juntar os dois (recomendado)';
 b0.onclick=async()=>{fixa();fixaBase(vs(c.escolha.t));const m=junta(copia(),c.escolha.o);m.vt=juntaVT(S.vt,c.escolha.o.vt);aplica(m,Date.now());pronto=true;pendente=true;await envia();painel('Pronto! Juntei as respostas deste aparelho com as do online.')};
 b1.className='b';bx.append(b0,b1,b2)}

/* mantém em dia */
setInterval(()=>{if(document.visibilityState==='visible')sincroniza()},20000);
window.addEventListener('focus',()=>sincroniza());
/* saiu da página ou trocou de app: manda na hora o que falta */
const sai=()=>{if(pendente&&!ocupado&&tok&&gid&&!parado&&Date.now()-ultGrav()>(rapido?5000:45000))envia(true)};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sincroniza();else sai()});
window.addEventListener('pagehide',sai);
window.addEventListener('online',()=>sincroniza());
inicia();
})();
