/* convidado.js: a página de quem recebeu o link de uma nota (note.html).
   #e.chave.leitura = qualquer pessoa com o link, ler e editar    #v.pública.leitura = só ler
   #p.pública.leitura.nota.papel = precisa de permissão: o convidado bate na porta e espera a resposta (porta.js)
   O cantinho guarda, neste aparelho, o nome, o idioma, o jeito de ver e as notas que o convidado já abriu. Ele pode desligar e apagar tudo. */
(function(){
const app=document.getElementById('app'),ler=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},poe=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}},jl=(k,d)=>{try{return JSON.parse(ler(k,''))||d}catch(e){return d}};
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),NM='itin_nt_nome',NT='itin_cv_notas',ID='itin_cv_id',J=window.__jeito||{};
addEventListener('hashchange',()=>location.reload());
const tela=h=>{app.innerHTML=`<div class="cv">${h}</div>`;return app.firstChild},bt=t=>`<button type="button" class="cv-ca" data-canto aria-label="Meu cantinho" title="Meu cantinho">${t||ini()}</button>`,ini=()=>E((ler(NM,'')||'?').split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join('')||'?');
const erro=(t,p)=>tela(`${bt()}<div class="cv-c"><h1>${t}</h1><p>${p}</p></div>`);
const H=location.hash,M1=/^#([ev])\.([\w-]{42,44})\.([\w-]{21,23})/.exec(H),M2=/^#p\.([\w-]{42,44})\.([\w-]{21,23})\.(\w{6,20})\.([ve])/.exec(H);
/* notas já abertas: {id: {t título, l link, ed, k chaves, u último acesso}} */
const guarda=(id,o)=>{const N=jl(NT,{});N[id]=Object.assign(N[id]||{},o,{u:Date.now()});if(ler('itin_cv_nao','')!=='1')poe(NT,JSON.stringify(N));else sessionStorage.setItem(NT,JSON.stringify(N));return N[id]};
async function entra(k,ed,id){window.__conv.ed=ed;const I=__ntI,q='c'+(k.sk||k.pk).slice(0,16),n=await I.pega('n',q)||{id:q,t:'Nota',c:Date.now(),m:0,mt:'',mod:'pautado',cor:'#ffffff',pgs:[],pg:0,x:0,mini:'',me:{}};n.k=ed?{sk:k.sk,ak:k.ak}:{pk:k.pk,ak:k.ak};n.ver=!ed;n.x=0;await I.poe('n',n);app.innerHTML='';window.__voltaConv=()=>entra(k,ed,id);guarda(id||q,{l:H,ed:ed?1:0,...(M2?{k}:{})});await __nt.abre(q);
 /* o título chega um pouco depois da nota */let c=0;const tt=setInterval(()=>{const t=__ntI.N&&__ntI.N.t;if(t&&t!=='Nota'||++c>20){clearInterval(tt);if(t)guarda(id||q,{t})}},700)}
/* ---------- bater na porta ---------- */
async function identidade(){let i=jl(ID,null);if(!i||!i.j){const d=await __rede.parDH();i={j:d.j,p:d.p,g:__rede.nova().sk};poe(ID,JSON.stringify(i))}return i}
async function porta(){const nid=M2[3],pp=M2[4],ja=jl(NT,{})[nid];if(ja&&ja.k){entra(ja.k,!!ja.ed,nid);return}
 const RD=__rede,i=await identidade(),K=await RD.chave({pk:M2[1],ak:M2[2]}),id=nid.slice(-6)+i.p.replace(/\W/g,'').slice(4,16),p={id,n:nid,p:pp,nm:ler(NM,''),ap:__nr.AP,lg:(window.__idioma||{}).nome||'',dh:i.p,t:+ler('itin_cv_t'+id,0)||Date.now()};poe('itin_cv_t'+id,p.t);
 const c=tela(`${bt()}<div class="cv-c cv-es"><div class="cv-po" aria-hidden="true"><i></i><b></b><u></u></div><h1>Pedido enviado</h1><p role="status">Assim que a pessoa aprovar, a nota abre aqui sozinha.</p><p class="cv-d">Você pode deixar esta página aberta ou voltar depois pelo mesmo link.</p></div>`);let fim=false,sl=null;
 const resp=async r=>{if(fim||!r||r.id!==id||r.t<p.t)return;fim=true;clearInterval(bat);if(sl)setTimeout(()=>sl.fecha(),400);if(!r.ok){const e=erro('Pedido recusado','Quem criou a nota não liberou a entrada.');e.lastChild.insertAdjacentHTML('beforeend','<button type="button" class="b p">Pedir de novo</button>');e.querySelector('.b').onclick=()=>{poe('itin_cv_t'+id,Date.now());location.reload()};return}const o=await RD.abreEnv(i.j,r.v);guarda(nid,{t:o.t});entra(o.k,!!o.ed,nid)};
 const bat=setInterval(()=>{if(!fim&&sl)sl.vivo({a:'quer',p})},4000);
 sl=await RD.sala(K,{nome:()=>p.nm,ap:p.ap,confere:true,chega:(m,q)=>{if(m.a==='resp'&&q.ed)resp(m.r)},pares:L=>{const on=L.some(q=>q.ed),s=c.querySelector('[role=status]');if(!s||fim)return;c.classList.toggle('on',on);if(on)sl&&sl.vivo({a:'quer',p})}});
 for(const x of await sl.busca({'#d':['r.'+id]}))resp(x.c);sl.acompanha(x=>resp(x.c));if(!fim){await RD.deixaPedido(K,i.g,'q.'+id,p);sl.vivo({a:'quer',p})}}
/* ---------- cantinho do convidado ---------- */
function canto(){let j=document.getElementById('cvJ');if(j){j.remove();return}j=document.createElement('div');j.id='cvJ';const N=Object.entries(Object.assign({},jl(NT,{}))).sort((a,b)=>b[1].u-a[1].u),I=window.__idioma||{lista:[]},ch=(k,t)=>`<label class="cv-s"><span>${t}</span><input type="checkbox" data-j="${k}"${J.tem&&J.tem(k)?' checked':''}></label>`;
 j.innerHTML=`<div class="cv-j" role="dialog" aria-label="Meu cantinho"><header><span class="cv-ca">${ini()}</span><input data-nome value="${E(ler(NM,''))}" maxlength="30" aria-label="Seu nome" placeholder="Seu nome" autocomplete="name"><button type="button" class="cv-x" data-fecha aria-label="Fechar">×</button></header>
 <label class="cv-l">Idioma<select data-lang translate="no">${I.lista.map(([k,t])=>`<option value="${k}"${k===I.cod?' selected':''}>${t}</option>`).join('')}</select></label>
 <div class="cv-l">Tamanho das letras<span class="cv-z"><button type="button" class="b" data-z="-1" aria-label="Diminuir">A−</button><output>${Math.round((J.z||1)*100)}%</output><button type="button" class="b" data-z="1" aria-label="Aumentar">A+</button></span></div>
 ${ch('contraste','Mais contraste')}${ch('parado','Menos movimento')}
 <h2>Notas que abri</h2>${N.length?`<ul>${N.map(([k,n])=>`<li><a href="note.html${E(n.l)}"${n.l===H?' aria-current="page"':''}><b translate="no">${E(n.t||'Nota')}</b><small>${n.ed?'Ler e editar':'Só ler'} <time>${new Date(n.u).toLocaleDateString(I.cod||undefined,{day:'2-digit',month:'short'})}</time></small></a></li>`).join('')}</ul>`:'<p>Nenhuma ainda.</p>'}
 <label class="cv-s"><span>Lembrar de mim neste aparelho</span><input type="checkbox" data-lembra${ler('itin_cv_nao','')==='1'?'':' checked'}></label><button type="button" class="b" data-zera>Apagar minha memória</button></div>`;document.body.appendChild(j);
 j.onclick=e=>{const b=e.target.closest('button');if(e.target===j||b&&'fecha'in b.dataset){j.remove();return}if(!b)return;if(b.dataset.z){J.maior(+b.dataset.z);j.querySelector('output').textContent=Math.round(J.z*100)+'%'}else if('zera'in b.dataset){if(!confirm(window.__tr?__tr('Apagar o nome, as notas abertas e as escolhas deste aparelho?'):'Apagar o nome, as notas abertas e as escolhas deste aparelho?'))return;for(const k of Object.keys(localStorage))if(RXC().test(k))poe(k,null);sessionStorage.clear();try{indexedDB.deleteDatabase('itin-notas_conv')}catch(x){}location.reload()}};
 j.onchange=e=>{const d=e.target.dataset;if('nome'in d){const v=e.target.value.trim();if(v){poe(NM,v);if(__nr.SN)__nr.SN.oi();document.querySelectorAll('.cv-ca').forEach(x=>x.textContent=ini())}}else if('lang'in d){I.escolhe(e.target.value)}else if(d.j){J.liga(d.j,e.target.checked)}else if('lembra'in d){poe('itin_cv_nao',e.target.checked?null:'1')}};
 (j.querySelector('[data-fecha]')).focus()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-canto]');if(b){e.preventDefault();e.stopPropagation();canto()}},true);document.addEventListener('keydown',e=>{const j=document.getElementById('cvJ');if(e.key==='Escape'&&j){e.stopPropagation();j.remove()}},true);
/* o que é do convidado. Se neste navegador também existe uma conta do site, só sai o que é do convidado, nunca o progresso da conta */
function RXC(){try{return localStorage.getItem('itinerario_cacd_v1')||localStorage.getItem('itin_contas')?/^itin_(cv_|nt_nome$|lang$)/:/^itin/}catch(e){return/^itin_cv_/}}
/* quem não quer ser lembrado: ao sair, some tudo */
addEventListener('pagehide',()=>{if(ler('itin_cv_nao','')==='1')for(const k of Object.keys(localStorage))if(RXC().test(k)&&k!=='itin_cv_nao')poe(k,null)});
window.__topoConv=()=>bt();
/* os links antigos foram cancelados: a chave guardada não abre mais nada, então pede permissão de novo */
const outra=()=>{const N=jl(NT,{});if(!N[M2[3]]||!N[M2[3]].k)return false;delete N[M2[3]].k;poe(NT,JSON.stringify(N));poe('itin_cv_t'+M2[3].slice(-6)+jl(ID,{p:''}).p.replace(/\W/g,'').slice(4,16),Date.now());return true},limpaT=()=>{const r=document.getElementById('rsc');if(r)r.remove();document.querySelectorAll('.nt-jan,.nt-pop').forEach(e=>e.remove())};
/* não pede de novo sozinho: quem cancelou não recebe uma fila de pedidos */
const fora=()=>{limpaT();const e=erro('Seu acesso foi cancelado','Quem criou a nota cancelou os links antigos.');e.lastChild.insertAdjacentHTML('beforeend','<button type="button" class="b p">Pedir de novo</button>');e.querySelector('.b').onclick=()=>location.reload()};
if(M2)window.__convVazia=()=>{if(outra())fora()};
window.__convFim=async()=>{const n=__ntI.N;try{await __ntI.fecha();if(n)await __ntI.some(n)}catch(e){}if(M2&&outra()){fora();return}const N=jl(NT,{});for(const k in N)if(N[k].l===H)delete N[k];poe(NT,JSON.stringify(N));limpaT();erro('Este link não vale mais','Peça um link novo a quem criou a nota.')};
/* ---------- começo ---------- */
if(!M1&&!M2){const N=Object.keys(jl(NT,{})).length;erro('Link incompleto','Peça o link de novo e abra o endereço inteiro.');if(N)canto();return}
if(!window.__nt||!window.__nr||!window.crypto||!crypto.subtle){erro('Não deu para abrir','Atualize o navegador ou abra o link em outro, como Chrome, Safari ou Edge.');return}
const vai=()=>M2?porta().catch(e=>{console.warn('porta',e);erro('Não deu para abrir','Confira a internet e abra o link de novo.')}):entra(M1[1]==='e'?{sk:M1[2],ak:M1[3]}:{pk:M1[2],ak:M1[3]},M1[1]==='e');
if(ler(NM,'')){vai();return}
const f=tela(`<form class="cv-c"><h1>Como você se chama?</h1><p>Seu nome aparece ao lado do que você escreve.</p><input name="n" autocomplete="name" maxlength="30" placeholder="Seu nome" aria-label="Seu nome" required><button class="b p">Entrar</button></form>`).firstChild;
f.onsubmit=e=>{e.preventDefault();const v=f.n.value.trim();if(!v)return;poe(NM,v);vai()};f.n.focus()})();
