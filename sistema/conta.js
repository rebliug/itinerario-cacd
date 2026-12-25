/* conta.js: contas. Cada pessoa entra com o GitHub dela e o progresso fica guardado na conta dela, então vale em qualquer aparelho.
   No mesmo aparelho cabem várias: a primeira usa as chaves sem prefixo e as outras usam "@id." (quem faz isso é o trecho no alto do index.html).
   Ícones: Phosphor (MIT). */
(function(){
const C=window.__conta||{id:'',nome:k=>k,le:k=>localStorage.getItem(k),poe:(k,v)=>v==null?localStorage.removeItem(k):localStorage.setItem(k,v)},ID=C.id,E=s=>esc(String(s==null?'':s)),API=window.__GHAPI||'https://api.github.com';
const GHN='https://github.com/settings/tokens/new?scopes=gist&description=Itiner%C3%A1rio%20CACD&default_expires_at=none';
const CORES=['#0e6b7b','#c4451c','#6d3fc0','#1a7f4b','#b8326f','#2257c5','#8f6200','#4b5a63'];
const I={gh:'<path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z"/>',
 lapis:'<path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/>',
 mais:'<path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/>',
 sair:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',
 ok:'<path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/>',
 lixo:'<path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/>',
 cel:'<path d="M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z"/>',
 eu:'<path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"/>',
 copia:'<path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"/>',
 volta:'<path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/>',
 junta:'<path d="M192,40v64a8,8,0,0,1-2.34,5.66L136,163.31v49.38l18.34-18.35a8,8,0,0,1,11.32,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L120,212.69V163.31L66.34,109.66A8,8,0,0,1,64,104V40a8,8,0,0,1,16,0v60.69l48,48,48-48V40a8,8,0,0,1,16,0Z"/>'},ic=n=>`<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${I[n]}</svg>`;
const lista=()=>{try{return JSON.parse(C.le('itin_contas')||'{}')}catch(e){return{}}},poeL=L=>C.poe('itin_contas',JSON.stringify(L)),pre=id=>id?'@'+id+'.':'';
const eu=()=>S.eu||{},inic=n=>String(n||'').trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase(),chave=()=>localStorage.getItem('itinerario_gh_chave')||'';
/* nome de quem está usando, para as saudações e para as notas compartilhadas */
window.__eu=()=>eu().n||'';window.__ola=()=>eu().n?'Olá, '+E(eu().n)+'!':'Olá!';
/* o que é só do Guilber (as redações dele, a lista do caderno, o boletim) não aparece nas outras contas */
window.__dono=()=>eu().l==='rebliug'||!ID&&!eu().l&&!!S._pv;
const av=(a,cl)=>`<span class="ct-a${cl?' '+cl:''}" style="--c:${E(a.c||CORES[0])}">${a.n?E(inic(a.n)):ic('eu')}</span>`;
/* selo do menu */
function pinta(){const b=window.__gh&&__gh.el;if(!b)return;const a=eu(),g=__gh.info(),av0=b.querySelector('.ct-a'),nm=a.n||(g.tem?'Minha conta':'Entrar'),k=nm+'|'+(a.c||'')+'|'+g.tem;
 if(b._k!==k){b._k=k;av0.style.setProperty('--c',a.c||CORES[0]);av0.innerHTML=a.n?E(inic(a.n)):ic(g.tem?'eu':'gh');b.querySelector('b').textContent=nm}
 b.title=nm+(g.txt?': '+g.txt:'');b.setAttribute('aria-label','Contas: '+b.title);if(pn){const t=pn.querySelector('[data-est]');if(t)t.textContent=g.txt}}
window.__contaPinta=pinta;
/* o nome e a cor ficam no progresso (vão para os outros aparelhos) e também na lista deste aparelho */
function acerta(){const L=lista(),l=L[ID];
 /* quem já usava o site antes das contas continua na mesma conta */
 if(!S.eu&&!ID&&S._pv){S.eu={n:'Guilber',c:CORES[0]};if(S._t)save()}
 if(!S.eu&&l&&l.n)S.eu={n:l.n,l:l.l||'',c:l.c};
 const a=eu();if(a.n){const v={n:a.n,l:a.l||(l&&l.l)||'',c:a.c||(l&&l.c)||CORES[0]};if(JSON.stringify(v)!==JSON.stringify(l)){L[ID]=v;poeL(L)}}
 pinta();quemSou()}
/* conta ligada antes de o site saber o nome: pergunta ao GitHub uma vez */
let perg=0;async function quemSou(){const k=chave();if(!k||eu().l||perg||navigator.onLine===false)return;perg=1;const u=await quemE(k);if(u.erro){perg=0;return}const a=eu();if(a.l)return;S.eu={n:a.n||u.n,l:u.login,c:a.c||CORES[0]};save();acerta();if(!window.__arranque&&page==='inicio')render()}
const curto=n=>String(n||'').trim().split(/\s+/)[0]||'';
async function quemE(k){try{const r=await fetch(API+'/user',{headers:{'Accept':'application/vnd.github+json','Authorization':'Bearer '+k},cache:'no-store'});
 if(r.status===401)return{erro:'O GitHub recusou essa chave. Copie de novo.'};if(!r.ok)return{erro:'O GitHub não respondeu direito. Tente de novo.'};
 const sc=r.headers.get('x-oauth-scopes');if(sc!=null&&/^gh[po]_/.test(k)&&!/(^|[\s,])gist([\s,]|$)/.test(sc))return{erro:'Essa chave não pode guardar o progresso. Crie outra pelo botão.'};
 const u=await r.json();return{id:u.id,login:u.login,n:u.login==='rebliug'?'Guilber':curto(u.name)||u.login}}catch(e){return{erro:'Sem internet agora. Tente de novo.'}}}
/* troca de conta: recarrega o site já na outra */
function vai(id){C.poe('itin_conta',id||null);try{sessionStorage.setItem('itin_conta',id);sessionStorage.setItem('itin_troca_conta','1')}catch(e){}location.reload()}
const corLivre=L=>CORES.find(c=>!Object.values(L).some(a=>a.c===c))||CORES[Object.keys(L).length%CORES.length];
/* conta nova da mesma pessoa: leva a letra, as canetas, as chaves de IA e as aulas */
const LEVA=['itin_nt','itin_nt_letra','itin_nt_fita','itin_nt_cab','itin_nt_pa','itinerario_cacd_cofre','itinerario_priv'];
function cria(id,a,minha){const L=lista();L[id]=a;poeL(L);const t=localStorage.getItem('itinerario_tema');if(t)C.poe(pre(id)+'itinerario_tema',t);
 if(minha)for(const k of LEVA){const v=k==='itinerario_priv'?localStorage.getItem(k)||S._pv:localStorage.getItem(k);if(v)C.poe(pre(id)+k,v)}}
async function login(k,modo,minha){k=String(k||'').trim();if(!/^(gh[a-z]_|github_pat_)\w{16,}$/.test(k)){abre('entrar',{modo,erro:k?'Isso não parece uma chave do GitHub. Ela começa com ghp_.':'Cole a chave no campo.'});return}
 abre('espera','Entrando…');const u=await quemE(k);if(u.erro){abre('entrar',{modo,erro:u.erro});return}
 /* esta conta já é de outra pessoa do GitHub: entra como mais uma */
 if(eu().l&&eu().l!==u.login)modo='outra';
 if(modo==='outra'){const L=lista(),ja=Object.keys(L).find(x=>L[x].l===u.login);if(ja!=null){C.poe(pre(ja)+'itinerario_gh_chave',k);if(ja===ID)C.poe(pre(ID)+'itinerario_gh_base',null);vai(ja);return}
  const id='g'+Number(u.id).toString(36);cria(id,{n:u.n,l:u.login,c:corLivre(L)},minha);C.poe(pre(id)+'itinerario_gh_chave',k);vai(id);return}
 const r=await __gh.entra(k);if(r.erro){abre('entrar',{modo,erro:r.erro});return}if(r.escolha){abre('decide',{r,u});return}fim(u)}
function fim(u){const a=eu();S.eu={n:a.n||u.n,l:u.login,c:a.c||CORES[0]};save();acerta();side();render();abre('ini')}
/* sobe o que falta, progresso e notas, antes de apagar deste aparelho */
async function sobeTudo(){let ok=false;try{ok=await __gh.sobe();const nb='itin-notas'+(window.__contaSuf||''),L=indexedDB.databases?await indexedDB.databases():[{name:nb}];if(ok&&L.some(d=>d.name===nb)&&window.__noteCarga){await __noteCarga();if(window.__nh)ok=await __nh.sobe()}}catch(e){ok=false}return ok}
function apaga(){let F=[];try{F=JSON.parse(C.le('itin_conta_fora')||'[]')}catch(e){}F.push(ID);C.poe('itin_conta_fora',JSON.stringify(F));const L=lista();delete L[ID];poeL(L);const r=Object.keys(L);vai(r.includes('')?'':r[0]||'')}
addEventListener('storage',e=>{if(e.key==='itin_conta_fora'&&e.newValue)try{if(JSON.parse(e.newValue).includes(ID))location.reload()}catch(x){}});

/* ---------- janela ---------- */
let pn=null,antes=null;const n1=n=>n===1?'1 resposta':n.toLocaleString('pt-BR')+' respostas',dia=t=>t?new Date(t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
const topo=(t,v)=>`<div class="ct-h"><button type="button" class="ct-i" data-v="${v||'ini'}" aria-label="Voltar">${ic('volta')}</button><h2>${t}</h2></div>`,item=(at,i,t,s)=>`<button type="button" ${at}>${i}<span><b>${t}</b>${s?`<small>${s}</small>`:''}</span></button>`,rd=n=>`<span class="ct-a vz">${ic(n)}</span>`;
const podeLevar=()=>!!(localStorage.getItem('itin_nt_letra')||S._pv),minha=()=>podeLevar()?`<label class="ct-s"><span><b>Também é minha</b><small>Leva a letra, as canetas e as aulas</small></span><input type="checkbox" data-minha></label>`:'';
const V={
 ini(){const L=lista(),a=eu(),g=__gh.info(),ou=Object.keys(L).filter(k=>k!==ID&&L[k].n);
  return`<div class="ct-eu">${av(a,'gr')}<div><b>${E(a.n||(g.tem?'Minha conta':'Sem conta'))}</b><small>${a.l?'@'+E(a.l)+' · ':''}<span data-est>${E(g.txt)}</span></small></div>${a.n?`<button type="button" class="ct-i" data-v="editar" aria-label="Mudar o nome e a cor">${ic('lapis')}</button>`:''}</div>
  ${g.tem&&!g.parado?'':`<button type="button" class="ct-gh" data-v="entrar">${ic('gh')}Entrar com o GitHub</button>`}
  <div class="ct-l">${ou.map(k=>item(`data-ir="${E(k)}"`,av(L[k]),E(L[k].n),L[k].l?'@'+E(L[k].l):'Só neste aparelho')).join('')}${item('data-v="nova"',rd('mais'),'Outra conta')}</div>
  ${g.tem||ID?`<div class="ct-l">${g.tem&&!g.parado?item('data-v="ligar"',rd('cel'),'Entrar em outro aparelho'):''}${item('data-v="sair"',rd(g.tem?'sair':'lixo'),g.tem?'Sair':'Excluir esta conta')}</div>`:''}`},
 nova(){return V.entrar({modo:'outra'})},
 entrar(x){x=x||{};const o=x.modo==='outra';return topo(o?'Outra conta':'Entrar')+`<a class="ct-gh" href="${GHN}" target="_blank" rel="noopener" data-gh>${ic('gh')}Entrar com o GitHub</a><p class="ct-p1">No GitHub, toque em <b translate="no">Generate token</b> e copie a chave.</p>
  <form class="ct-f" data-login="${o?'outra':''}"><input type="password" name="k" placeholder="Cole a chave aqui" aria-label="Chave do GitHub" autocomplete="off" autocapitalize="off" spellcheck="false"${x.erro?' aria-invalid="true"':''}><button type="submit" class="b p">Entrar</button>${o?minha():''}</form><p class="ct-m" role="alert">${E(x.erro||'')}</p>
  ${o?`<div class="ct-l">${item('data-v="local"',rd('cel'),'Usar só neste aparelho','Sem GitHub')}</div>`:''}`},
 local(){return topo('Só neste aparelho','nova')+`<form class="ct-f" data-local><input name="n" maxlength="24" placeholder="Nome" aria-label="Nome" autocomplete="off" autofocus><button type="submit" class="b p">Criar</button>${minha()}</form>`},
 editar(){const a=eu();return topo('Nome e cor')+`<form class="ct-f" data-editar><input name="n" maxlength="24" value="${E(a.n||'')}" aria-label="Nome" autocomplete="off"><button type="submit" class="b p">Salvar</button><div class="ct-c" role="radiogroup" aria-label="Cor">${CORES.map((c,i)=>`<label style="--c:${c}"><input type="radio" name="c" value="${c}"${(a.c||CORES[0])===c?' checked':''} aria-label="Cor ${i+1}"></label>`).join('')}</div></form>`},
 sair(){const g=__gh.info(),n=E(eu().n||'esta conta');return g.tem?topo('Sair')+`<div class="ct-l">${item('data-sai="0"',rd('sair'),'Sair','O que está neste aparelho continua nele')}${item('data-sai="1" class="ct-r"',rd('lixo'),'Sair e apagar deste aparelho','Fica tudo guardado no GitHub')}</div><p class="ct-m" role="alert"></p>`
  :topo('Excluir '+n)+`<p class="ct-p1">O progresso e as notas de ${n} só existem neste aparelho e não voltam.</p><button type="button" class="b ct-pe" data-exclui>Excluir</button>`},
 ligar(){return topo('Entrar em outro aparelho')+`<div class="ct-q" data-qr><i></i></div><button type="button" class="b" data-copia>Copiar o link</button><p class="ct-p1">Este código entra na sua conta. Não mostre para ninguém.</p>`},
 decide(x){const r=x.r;return`<div class="ct-h"><h2>Já tem progresso nessa conta</h2></div><div class="ct-l">${item('data-dec="junta"',rd('junta'),'Juntar os dois','Não perde nada')}${item('data-dec="conta"',rd('gh'),'Ficar com o da conta',n1(r.nR)+(r.tR?', de '+dia(r.tR):''))}${item('data-dec="aqui"',rd('cel'),'Ficar com o deste aparelho',n1(r.nL)+(r.tL?', de '+dia(r.tL):''))}</div>`},
 espera(t){return`<div class="ct-w" role="status"><i></i><p>${E(t)}</p></div>`}};
let X=null;
function fecha(){if(!pn)return;const p=pn;pn=null;__gh.cancela();removeEventListener('keydown',tecla,true);p.classList.add('sai');setTimeout(()=>p.remove(),180);if(antes&&antes.focus)antes.focus({preventScroll:true})}
const tecla=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fecha()}else if(e.key==='Tab'&&pn){const F=[...pn.querySelectorAll('button,a[href],input')].filter(x=>x.offsetParent),i=F.indexOf(document.activeElement);if(F.length&&(i<0||(e.shiftKey?i===0:i===F.length-1))){e.preventDefault();F[e.shiftKey?F.length-1:0].focus()}}};
function abre(v,x){if(!pn){if(v!=='ini'&&v!=='entrar')return;antes=document.activeElement;pn=document.createElement('div');pn.className='ct-v';pn.innerHTML='<div class="ct-p" role="dialog" aria-modal="true" aria-label="Contas" tabindex="-1"></div>';document.body.appendChild(pn);addEventListener('keydown',tecla,true);pn.onclick=toque;pn.onsubmit=envio;pn.addEventListener('paste',e=>{const i=e.target;if(i.name!=='k')return;setTimeout(()=>{if(/^\s*(gh[a-z]_|github_pat_)\w{16,}\s*$/.test(i.value))i.form.requestSubmit()},30)})}
 const p=pn.firstChild;X=x;p.innerHTML=V[v](x);p.scrollTop=0;(p.querySelector('[autofocus]')||p).focus({preventScroll:true});
 if(v==='ligar'){const q=p.querySelector('[data-qr]');__qr(__ghLink()).then(h=>{q.innerHTML=h},()=>{q.remove()})}}
async function toque(e){if(e.target===pn){fecha();return}const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.v)abre(d.v);else if('ir'in d){abre('espera','Abrindo '+(lista()[d.ir]||{}).n+'…');vai(d.ir)}else if('gh'in d)setTimeout(()=>{const i=pn&&pn.querySelector('[name=k]');if(i)i.focus()},60);
 else if(d.dec){const u=X.u;abre('espera','Salvando…');await __gh.decide(d.dec);fim(u)}
 else if('copia'in d){try{await navigator.clipboard.writeText(__ghLink());b.textContent='Copiado'}catch(x){b.textContent='Não deu para copiar'}}
 else if(d.sai==='0'){abre('espera','Salvando…');await __gh.sobe();__gh.sai();acerta();abre('ini')}
 else if(d.sai==='1'){const forca=b.dataset.forca;abre('espera','Guardando no GitHub…');if(forca||await sobeTudo())apaga();else if(pn){abre('sair');const m=pn.querySelector('.ct-m'),z=pn.querySelector('[data-sai="1"]');m.textContent='Ainda há coisas que não subiram para o GitHub.';z.dataset.forca=1;z.querySelector('b').textContent='Apagar mesmo assim'}}
 else if('exclui'in d){abre('espera','Excluindo…');apaga()}}
function envio(e){e.preventDefault();const f=e.target,d=f.dataset,mi=!!(f.querySelector('[data-minha]')||{}).checked;
 if('login'in d)login(f.k.value,d.login,mi);
 else if('local'in d){const n=f.n.value.trim();if(!n){f.n.focus();return}const L=lista(),id='l'+Date.now().toString(36);cria(id,{n,l:'',c:corLivre(L)},mi);abre('espera','Abrindo '+n+'…');vai(id)}
 else if('editar'in d){const n=f.n.value.trim();if(!n){f.n.focus();return}S.eu=Object.assign({},eu(),{n,c:f.c.value||eu().c});save();acerta();if(page==='inicio')render();abre('ini')}}
window.__contaAbre=v=>abre(v||'ini');

const st=document.createElement('style');st.textContent=`.ct-a{position:relative;display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:var(--c,#0e6b7b);color:#fff;font:720 13px/1 var(--ui);letter-spacing:.01em}.ct-a svg{width:58%;height:58%}.ct-a.gr{width:54px;height:54px;font-size:20px}.ct-a.vz{background:var(--acc2);color:var(--acc)}
:root #ghSelo{position:static;display:flex;align-items:center;gap:10px;min-width:0;border:0;cursor:pointer;text-align:left}:root #ghSelo .ct-t{display:grid;min-width:0;line-height:1.25}:root #ghSelo b,:root #ghSelo small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}:root #ghSelo b{font:680 13.5px/1.3 var(--ui);color:#fff}:root #ghSelo small{font:500 11.5px/1.3 var(--ui);color:var(--sidet);opacity:.86}:root #ghSelo small:empty{display:none}
#ghSelo .ct-a::after{content:"";position:absolute;right:-2px;bottom:-2px;width:11px;height:11px;border-radius:50%;border:2.5px solid var(--side);background:#4cc38a;transition:background .2s}#ghSelo[data-st=ir] .ct-a::after{background:#f0b429}#ghSelo[data-st=al] .ct-a::after{background:#ef5b4c}#ghSelo:not([data-st]) .ct-a::after,#ghSelo[data-st=""] .ct-a::after{display:none}
:root #sideFoot #ghSelo{flex:1;order:1;padding:6px 10px 6px 6px;border-radius:12px;background:rgba(255,255,255,.06)}:root #sideFoot #ghSelo:hover{background:rgba(255,255,255,.12)}:root #topo #ghSelo{flex:none;width:38px;height:38px;padding:0;background:none;border-radius:50%}:root #topo #ghSelo .ct-t{display:none}:root #topo #ghSelo .ct-a{width:36px;height:36px;margin:auto}
.ct-v{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:flex-start;padding:0 0 74px 12px;background:rgba(6,18,23,.34);animation:ctF .16s ease-out;visibility:visible}.ct-p{width:min(348px,100%);max-height:calc(100dvh - 100px);overflow:auto;overscroll-behavior:contain;padding:14px;border-radius:22px;background:var(--card);color:var(--ink);box-shadow:0 22px 60px rgba(5,20,27,.38);font-family:var(--ui);transform-origin:12% 100%;animation:ctP .26s cubic-bezier(.2,1.1,.35,1)}.ct-v.sai{opacity:0;transition:opacity .16s;pointer-events:none}
.ct-eu{display:flex;align-items:center;gap:13px;padding:6px 4px 12px}.ct-eu>div{flex:1;min-width:0;display:grid}.ct-eu b{font-size:19px;font-weight:720;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ct-eu small{color:var(--mut);font-size:13px;line-height:1.35}.ct-i{flex:none;display:grid;place-items:center;width:42px;height:42px;padding:0;border:0;border-radius:12px;background:none;color:var(--mut);cursor:pointer}.ct-i:hover{background:var(--hov);color:var(--ink)}.ct-i svg{width:20px;height:20px}
.ct-gh{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;padding:0 16px;border:0;border-radius:14px;background:#1c2a31;color:#fff!important;font:680 15.5px/1.2 var(--ui);text-decoration:none;cursor:pointer;box-sizing:border-box}.ct-gh:hover{background:#2a3c45}.ct-gh svg{width:22px;height:22px;flex:none}[data-tema=escuro] .ct-gh{background:#e8eff1;color:#101c22!important}
.ct-l{display:grid;gap:2px;padding-top:8px;margin-top:8px;border-top:1px solid var(--line)}.ct-eu+.ct-l,.ct-h+.ct-l{margin-top:0}.ct-l button{display:flex;align-items:center;gap:12px;min-height:52px;padding:6px 8px;border:0;border-radius:14px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.ct-l button:hover{background:var(--hov)}.ct-l button>span:last-child{display:grid;min-width:0}.ct-l b{font-size:15.5px;font-weight:640;line-height:1.3;overflow:hidden;text-overflow:ellipsis}.ct-l small{color:var(--mut);font-size:13px;line-height:1.35}.ct-l .ct-r b{color:#c0392b}.ct-l .ct-r .vz{background:#fbe7e4;color:#c0392b}[data-tema=escuro] .ct-l .ct-r b{color:#ff9a8d}[data-tema=escuro] .ct-l .ct-r .vz{background:#3b1f1c;color:#ff9a8d}
.ct-h{display:flex;align-items:center;gap:4px;padding:0 0 10px}.ct-h h2{margin:0;font-size:18px;font-weight:720;line-height:1.3}.ct-h h2:first-child{padding:6px 4px}.ct-p1{margin:12px 4px;color:var(--mut);font-size:14px;line-height:1.45}.ct-p1 b{color:var(--ink)}.ct-m{margin:10px 4px 0;color:#b3362d;font-size:14px;line-height:1.4;font-weight:600}.ct-m:empty{display:none}[data-tema=escuro] .ct-m{color:#ff9a8d}
.ct-f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}.ct-f>input{min-width:0;height:48px;padding:0 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:500 16px var(--ui);box-sizing:border-box}.ct-f>input:focus{outline:0;border-color:var(--acc)}.ct-f .b{min-height:48px;border-radius:14px;padding:0 18px;font-weight:680}.ct-v .b{min-height:48px;border-radius:14px}.ct-v .ct-p>.b{width:100%}.ct-s{grid-column:1/-1;display:flex;align-items:center;gap:12px;padding:6px 4px;cursor:pointer}.ct-s span{flex:1;display:grid}.ct-s b{font-size:15px;font-weight:640}.ct-s small{color:var(--mut);font-size:13px;line-height:1.35}
:root .ct-s input[type=checkbox]{appearance:none;min-width:0;min-height:0;-webkit-appearance:none;position:relative;flex:none;width:50px;height:30px;margin:0;padding:0;border:0;border-radius:15px;background:var(--line);cursor:pointer;transition:background .18s}:root .ct-s input[type=checkbox]::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.3);transition:transform .2s cubic-bezier(.3,1.3,.5,1)}:root .ct-s input[type=checkbox]:checked{background:var(--acc)}:root .ct-s input[type=checkbox]:checked::after{transform:translateX(20px)}
.ct-c{grid-column:1/-1;display:grid;grid-template-columns:repeat(8,1fr);gap:6px;padding:4px 0}.ct-c label{display:grid;place-items:center;height:40px;cursor:pointer}:root .ct-c input[type=radio]{appearance:none;min-width:0;min-height:0;-webkit-appearance:none;width:30px;height:30px;margin:0;padding:0;border:0;border-radius:50%;background:var(--c);cursor:pointer;transition:transform .15s}.ct-c input:checked{box-shadow:0 0 0 3px var(--card),0 0 0 5.5px var(--c)}.ct-pe{background:#c0392b!important;border-color:#c0392b!important;color:#fff!important}
.ct-q{display:grid;place-items:center;min-height:200px;padding:12px;margin-bottom:10px;border-radius:16px;background:#fff}.ct-q svg{width:210px;height:auto}.ct-w{display:grid;justify-items:center;gap:14px;padding:30px 10px 26px}.ct-w p{margin:0;font-size:16px;font-weight:620}.ct-w i,.ct-q i{width:34px;height:34px;border-radius:50%;border:3.5px solid var(--acc2);border-top-color:var(--acc);animation:ctG .8s linear infinite}
.ct-p:focus{outline:0}.ct-v :focus-visible:not(.ct-p){outline:3px solid var(--acc);outline-offset:2px}@keyframes ctF{from{opacity:0}}@keyframes ctP{from{transform:translateY(16px) scale(.95);opacity:0}}@keyframes ctG{to{transform:rotate(1turn)}}
@media(max-width:900px){.ct-v{padding:0;justify-content:center}.ct-p{width:100%;max-width:560px;max-height:86dvh;padding:18px 16px calc(18px + env(safe-area-inset-bottom));border-radius:26px 26px 0 0;animation-name:ctS;animation-duration:.3s}@keyframes ctS{from{transform:translateY(40%);opacity:.4}}}@media(prefers-reduced-motion:reduce){.ct-v,.ct-p{animation:none!important}}`;document.head.appendChild(st);
acerta();addEventListener('progresso-sync',acerta);addEventListener('online',quemSou);
})();
