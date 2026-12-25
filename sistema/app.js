/* gerado por ferramentas/monta.mjs: não editar aqui, editar os módulos em sistema/ */
/* os estilos de cada módulo entram antes do tema, que sempre dá a palavra final */
{const H=document.head,T=H.querySelector('link[href*="tema.css"]'),a=H.appendChild;if(T)H.appendChild=function(n){return n&&n.tagName==='STYLE'&&T.parentNode===H?H.insertBefore(n,T):a.call(H,n)}}
function __falha(m,e){console.error(m,e);window.__erroGuarda&&__erroGuarda('módulo '+m,e)}

try{
/* Textos pesados (enunciados, comentários, textos de apoio, provas do Inep): não travam a abertura.
   O site abre com um índice leve (dados_idx.js); os textos chegam logo depois da primeira tela e ficam guardados no aparelho.
   Os dois são gerados por ferramentas/monta.mjs a partir de dados.js, enem.js, enem_expl.js, cpa.js, cpa_gab.js e docs_dados.js. */
(function(){
/* endereço, com a versão, dos arquivos que só são baixados quando precisa */
window.__arq=n=>{const l=document.querySelector('link[data-arq="'+n+'"]');return l?l.getAttribute('href'):'sistema/'+n};
const poe=(L,c)=>{for(const k in c)for(let i=0;i<L.length;i++)if(c[k][i]!==null)L[i][k]=c[k][i]};
const confere=(o,s)=>{if(o.sig!==s)throw new Error('textos de outra versão')};
const ENCHE={
 cacd(o){confere(o,DADOS.sig);poe(DADOS.q,o.q);Object.assign(DADOS.blocos,o.blocos);poe(DADOS.dq,o.dq)},
 enem(o){confere(o,ENEM.sig);poe(ENEM.q,o.q);Object.assign(ENEM_C,o.c)},
 cpa(o){confere(o,CPA.sig);poe(CPA.q,o.q);for(const id in o.e)CPA_G[id].e=o.e[id]},
 docs(o){DOCS.length=0;DOCS.push(...o)}};
window.__enche=ENCHE;
const tem={},vez={};
window.__tem=k=>!!tem[k];
window.__traz=k=>tem[k]?Promise.resolve():vez[k]||(vez[k]=fetch(__arq(k+'.json')).then(r=>{if(!r.ok)throw new Error('texto '+k+' '+r.status);return r.json()}).then(o=>{ENCHE[k](o);tem[k]=true}).catch(e=>{delete vez[k];throw e}));
/* de quais textos cada tela precisa */
window.__PRECISA={questoes:['cacd'],salvas:['cacd'],simulado:['cacd'],flash:['cacd'],mapa:['cacd'],discursivas:['cacd'],deslizar:['cacd'],enem:['enem'],teste:['enem','cacd'],hub:['cpa'],documentos:['docs']};
})();
}catch(e){__falha('textos',e)}

/* Núcleo do site: dados, progresso, navegação e as telas do CACD */
const D=window.DADOS,Q=D.q,BL=D.blocos,byId=Object.fromEntries(Q.map(q=>[q.id,q]));
const MAT=[...new Set(Q.map(q=>q.materia))].sort(),ANOS=[...new Set(Q.map(q=>q.ano))].sort((a,b)=>b-a);
const KEY='itinerario_cacd_v1';
let S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
const DEF={resp:{},hist:[],fav:{},nota:{},sims:[],dias:[],fc:{},fcp:[],agenda:{},disc:{},cor:[],ia:{prov:'',url:'http://localhost:11434',modelo:'qwen2.5:3b',chave:'',cmodelo:'claude-sonnet-5-5',ajuda:true,cpl:70},expl:{},aulaOk:{}};for(const k in DEF)if(S[k]==null)S[k]=DEF[k];
window.__okMarca=(v,el)=>{if(navigator.webdriver||!confirm(v?'Marcar esta aula como assistida?':'Desmarcar esta aula como assistida?')){if(el)el.checked=!v;return false}return true};
window.__rev=0;
const save=()=>{window.__rev++;window.__ghSync&&window.__ghSync();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){window.__erroGuarda&&__erroGuarda('salvar',e);if(!window.__semEspaco){window.__semEspaco=1;(window.__avisoErro||alert)('⚠️ Não consegui salvar o progresso neste aparelho (a memória do navegador pode estar cheia). Se a sincronização estiver ligada, ele continua indo para o online.')}}};
const dstr=d=>{const z=new Date(d);return z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0')};
const hoje=()=>dstr(Date.now());
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>(Math.round(n*100)/100).toLocaleString('pt-BR');const pct=x=>Math.round(x*100)+'%';
const app=document.getElementById('app');
const MENU=[['Estudo',[['inicio','🏠','Painel'],['questoes','📚','Banco de questões'],['inst','🏛️','Questões do Instituto'],['slmb','🏘️','São Luís de Montes Belos'],['deslizar','👆','Modo deslizar'],['erros','🧠','Revisão dos erros'],['salvas','⭐','Questões salvas'],['rascunho','🗒️','Note'],['simulado','⏱️','Simulados'],['discursivas','✍️','Redação e discursivas'],['vespera','📝','Resumos'],['glossario','📖','Glossário'],['flash','🧠','Flashcards'],['aulas','🎬','Minhas aulas'],['aovivo','📡','Aulas ao vivo'],['materiais','📚','Materiais em PDF'],['documentos','📜','Documentos'],['provas','📄','Provas e editais']]],
 ['Planejamento',[['horas','⏳','Horas de estudo'],['agenda','🗓️','Agenda'],['lista','📋','Lista de estudos'],['trilha','🧭','Trilha'],['desempenho','📈','Desempenho'],['mapa','🔥','Mapa de calor']]],
 ['Descanso',[['videos','📺','Vídeos'],['podcasts','🎧','Podcasts']]],
 ['Provas do Inep',[['enem','📝','Enem e Encceja'],['teste','🎯','Teste de nota']]],
 ['Ajustes',[['backup','💾','Backup do progresso']]]];
let page='inicio',F={ano:'',mat:'',turno:'',st:'',busca:'',pg:0};
/* enquanto os módulos carregam ninguém desenha: menu e tela são montados uma vez só, no fim (partida.js) */
window.__arranque=true;
function side(){if(window.__arranque)return;const nE=window.__errosN?__errosN():0,nF=fcDue().length;
 document.getElementById('side').innerHTML=`<div class="logo">Itinerário <i>CACD</i></div>`+MENU.map(([g,it])=>`<div class="grp">${g}</div>`+it.map(([k,ic,t])=>`<button class="${k==page?'on':''}" onclick="go('${k}')"><span class="ic">${ic}</span>${t}${k=='erros'&&nE?`<span class="badge">${nE}</span>`:''}${k=='flash'&&nF?`<span class="badge">${nF}</span>`:''}</button>`).join('')).join('')}
function go(p,f){if(TICK&&page==='simulado'&&SIM&&!SIM.fim&&p!=='simulado'&&!confirm('Sair do simulado em andamento? Ele continua salvo e você pode voltar.'))return;page=p;if(f)F=Object.assign({ano:'',mat:'',turno:'',st:'',busca:'',pg:0},f);side();render();scrollTo(0,0)}
/* a tela precisa dos textos das questões e eles ainda não chegaram: avisa que está carregando e desenha assim que chegarem */
let esperando='';
function espera(p,falta){app.innerHTML='<div class="espera" role="status"><i></i><i></i><i></i><p>Carregando…</p></div>';if(esperando===p)return;esperando=p;
 Promise.all(falta.map(__traz)).then(()=>{if(esperando===p)esperando='';if(page===p)render()},e=>{if(esperando===p)esperando='';window.__erroGuarda&&__erroGuarda('textos',e);
  if(page===p)app.innerHTML='<div class="card" role="alert"><b>Não consegui carregar as questões</b><p class="sub">Elas ainda não foram baixadas neste aparelho. Confira a internet.</p><button type="button" class="b p" onclick="render()">Tentar de novo</button></div>'})}
function render(){if(window.__arranque)return;const falta=(window.__PRECISA[page]||[]).filter(k=>!__tem(k));if(falta.length)return espera(page,falta);const X=window.EXTRA||{},P={inicio,questoes,salvas,flash,discursivas,simulado,agenda,trilha,desempenho,mapa,provas,backup,ia,aulas};let f=X[page]||P[page];
 /* página que não existe mais (link antigo, versão antiga salva): volta ao Painel em vez de quebrar */
 if(typeof f!=='function'){window.__erroGuarda&&__erroGuarda('página desconhecida','página "'+page+'"');page='inicio';f=X.inicio||P.inicio}
 try{f()}catch(e){console.error(e);if(window.__telaErro)__telaErro(e,page);else throw e}}

/* ---------- respostas e estatística ---------- */
function marca(id,r,chute){window.PIN&&PIN.add(id);const q=byId[id],ok=q.g==='X'?null:r===q.g,T0=Date.now();S.resp[id]={r,ok,chute:!!chute,t:T0,n:(S.resp[id]?.n||0)+1,errou:(S.resp[id]?.errou)||ok===false};
 const mc=window.__matCod?__matCod(q.materia):'';S.hist.push(mc?[T0,ok===null?2:ok?1:0,mc]:[T0,ok===null?2:ok?1:0]);if(!S.dias.includes(hoje()))S.dias.push(hoje());save()}
function stats(list){let c=0,e=0;for(const q of list){const r=S.resp[q.id];if(!r||r.ok===null)continue;r.ok?c++:e++}return{c,e,nota:c-0.25*e,tot:c+e,taxa:c+e?c/(c+e):0}}
function seguidos(){let n=0,d=new Date();if(!S.dias.includes(dstr(d)))d.setDate(d.getDate()-1);while(S.dias.includes(dstr(d))){n++;d.setDate(d.getDate()-1)}return n}
function porDia(dias){const m={};for(const[t,v]of S.hist){const k=dstr(t);(m[k]=m[k]||{c:0,e:0,n:0});m[k].n++;if(v===1)m[k].c++;if(v===0)m[k].e++}
 const out=[];const d=new Date();d.setDate(d.getDate()-dias+1);for(let i=0;i<dias;i++){const k=dstr(d);out.push([k,m[k]||{c:0,e:0,n:0}]);d.setDate(d.getDate()+1)}return out}
function chartDias(){const L=porDia(30),mx=Math.max(5,...L.map(x=>x[1].n)),dt=k=>k.slice(8)+'/'+k.slice(5,7),tot=L.reduce((a,x)=>a+x[1].n,0);
 const cols=L.map(([k,v],i)=>{const tt=`${dt(k)}: ${v.c} certos, ${v.e} errados`;return `<div class="cd-col${i===L.length-1?' hoje':''}" title="${tt}"><i class="c" style="height:${(v.c/mx*100).toFixed(1)}%"></i><i class="e" style="height:${(v.e/mx*100).toFixed(1)}%"></i></div>`}).join('');
 const xs=L.map(([k],i)=>i%5===0?`<span style="grid-column:${i+1}/span 5">${dt(k)}</span>`:'').join('');
 return `<div class="cd" role="img" aria-label="Itens resolvidos por dia nos últimos 30 dias: ${tot} no total"><div class="cd-top">máx. ${mx} itens por dia · ${tot} nos 30 dias</div><div class="cd-bars">${cols}</div><div class="cd-x">${xs}</div></div>
 <div class="legend"><span><i style="background:var(--acc)"></i>certos</span><span><i style="background:var(--bad)"></i>errados</span></div>`}

/* ---------- painel ---------- */
function focoDoDia(){const pm=MAT.map(m=>[m,stats(Q.filter(q=>q.materia===m))]);const c=pm.filter(([,s])=>s.tot>=8).sort((a,b)=>a[1].taxa-b[1].taxa);return c.length?[c[0][0],'é a matéria com menor acerto']:[pm.sort((a,b)=>a[1].tot-b[1].tot)[0][0],'é a matéria menos praticada']}
function inicio(){const st=stats(Q),resp=Object.keys(S.resp).length,[foco,porq]=focoDoDia(),dow=new Date().getDay(),ag=(S.agenda[dow]||[]);
 app.innerHTML=`<div class="card hero"><h1>Olá, Guilber!</h1><p>${new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})}</p>
 <div class="bar" style="margin:0"><button class="b g" onclick="go('questoes',{mat:'${foco}',st:'nao'})">Praticar ${foco}</button><button class="b" onclick="go('simulado')">Fazer simulado</button>${fcDue().length?`<button class="b" onclick="go('flash')">Revisar ${fcDue().length} flashcards</button>`:''}</div><div class="hero-por" id="heroPor">${porq}</div></div>
 ${ag.length?`<div class="card ag-hoje"><b>Agenda de hoje</b>${ag.map(b=>`<div class="blk ${b.ok?'done':''}"><span>${esc(b.h)} · ${esc(b.m)} · ${b.n} itens</span></div>`).join('')}</div>`:''}
 <div class="grid" style="margin-top:14px">
  <div class="card kpi"><small>Itens respondidos</small><b>${resp}</b><small>de ${Q.length} · ${pct(resp/Q.length)} do acervo</small></div>
  <div class="card kpi"><small>Taxa de acerto</small><b>${st.tot?pct(st.taxa):'–'}</b><small>${st.c} certos · ${st.e} errados</small></div>
  <div class="card kpi"><small>Nota líquida (+1 / −0,25)</small><b>${fmt(st.nota)}</b><small>regra rigorosa (+1/−1): ${fmt(st.c-st.e)}</small></div>
  <div class="card kpi"><small>Dias seguidos</small><b>🔥 ${seguidos()}</b><small>${S.dias.length} ${S.dias.length===1?'dia':'dias'} de estudo no total</small></div>
 </div>
 <div class="g2" style="margin-top:14px;grid-template-columns:1fr"><div class="card"><b>Últimos 30 dias</b>${chartDias()}</div></div>`}
/* ferramentas do painel: no computador, cartões com descrição nos mesmos grupos do menu; no celular, uma grade só de ícones (como a tela inicial do celular) */
function atalhos(){const fora=window.__soPC||new Set();
 return MENU.map(([g,it])=>{const L=it.filter(([k])=>k!=='inicio'&&!fora.has(k));if(!L.length)return'';
  return `<section class="atalhos"><h3>${esc(g)}</h3><div class="at-grid">${L.map(([k,ic,t])=>`<button type="button" class="at" onclick="go('${k}')"><span class="ic" aria-hidden="true">${ic}</span><span class="nm">${t}</span></button>`).join('')}</div></section>`}).join('')}
const DESC={documentos:'Carta da ONU e outros textos oficiais, para ler no celular.',inst:'Questões do Instituto Diplomacia, com gabarito e explicação de cada item.',enem:'Questões oficiais do Enem e do Encceja, com gabarito.',teste:'Faça uma prova do Enem, do Encceja ou do CACD e veja sua nota.',aulas:'Videoaulas e PDFs que você baixou, com marcação do que já assistiu.',questoes:'Itens oficiais com filtros por ano, matéria, turno e situação.',salvas:'Favoritos e anotações que você fez nos itens.',flash:'Revisão com repetição espaçada: Errei, Bom, Fácil.',discursivas:'Escreva a resposta e gere um texto pronto para colar numa IA, com as regras da banca.',ia:'Escolha a IA: local no seu PC, Claude pela API, ou nenhuma.',simulado:'Prova oficial completa ou bateria sob medida, com cronômetro.',erros:'Erros de convicção, chutes errados e o que já recuperou.',agenda:'Blocos de estudo por dia da semana com metas.',trilha:'Seu avanço em cada matéria, prova por prova.',desempenho:'Gráficos de acerto e nota líquida por matéria e ano.',mapa:'Quanto cada matéria pesa em cada prova e onde você vai pior.',materiais:'PDFs dos cursos que você baixou, protegidos por senha.',provas:'Cadernos, gabaritos, padrões de resposta e editais oficiais.',backup:'Salvar ou restaurar seu progresso num arquivo.'};

function abreTexto(id){const q=byId[id];const L=document.getElementById('lt');L.querySelector('.tt').textContent=q.materia+' · CACD '+q.ano+' ('+q.turno+') · '+q.ref;L.querySelector('.bd').textContent=(BL[q.b]||'').replace(/([^.!?:;”"\)])\n(?=[a-zà-úç(“"—–\-])/g,'$1 ');L.querySelector('.it').textContent='Item: '+q.t;L.classList.add('on');L.querySelector('.bd').scrollTop=0}
function fechaTexto(){document.getElementById('lt').classList.remove('on')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')fechaTexto()});
/* ---------- cartão de item ---------- */
function qCard(q,modo){const r=S.resp[q.id];
 return `<div class="q" id="q${q.id}"><div class="meta"><span class="tag">${q.materia}</span><span>CACD ${q.ano} · ${q.turno} · ${q.ref}</span>${r&&modo!=='sim'&&r.chute?'<span class="pill">chute</span>':''}${r&&modo!=='sim'&&r.n>1?`<span class="pill">${r.n}× respondida</span>`:''}
 <button type="button" class="star ${S.fav[q.id]?'on':''}" title="Salvar" aria-label="Salvar questão" aria-pressed="${S.fav[q.id]?'true':'false'}" onclick="fav('${q.id}')">★</button></div>
 ${BL[q.b]?`<button class="b txtbtn" onclick="abreTexto('${q.id}')">📖 Ler o texto</button>`:''}
 <div class="txt">${esc(q.t)}</div>
 <div class="ans"><button class="b ${modo==='sim'?(SIM.r[q.id]==='C'?'sel':''):(r&&r.r==='C'?'sel '+(q.g==='X'?'':r.ok?'acerto':'erro'):(r&&!r.ok&&q.g==='C'?'gab':''))}" title="Clique de novo para desmarcar" onclick="resp('${q.id}','C','${modo}')">Certo</button><button class="b ${modo==='sim'?(SIM.r[q.id]==='E'?'sel':''):(r&&r.r==='E'?'sel '+(q.g==='X'?'':r.ok?'acerto':'erro'):(r&&!r.ok&&q.g==='E'?'gab':''))}" title="Clique de novo para desmarcar" onclick="resp('${q.id}','E','${modo}')">Errado</button>
 ${modo==='sim'&&SIM.r[q.id]?`<button class="b" onclick="limpa('${q.id}')">Deixar em branco</button>`:''}
 ${modo==='sim'||!r?`<label class="chute"><input type="checkbox" id="ch${q.id}" ${modo==='sim'&&SIM.ch[q.id]?'checked':''}> <span>chute</span></label>`:''}</div>
 ${modo!=='sim'&&r?fb(q,r):''}</div>`}
function fb(q,r){const note=`<textarea class="note" placeholder="Sua anotação sobre este item" onchange="S.nota['${q.id}']=this.value;if(!this.value)delete S.nota['${q.id}'];save()">${esc(S.nota[q.id]||'')}</textarea>`;
 if(q.g==='X')return`<div class="fb nul"><b>Item anulado pela banca (não conta ponto).</b>${esc(q.c)}${note}</div>`;
 return `<div class="fb ${r.ok?'ok':'bad'}"><b>${r.ok?'✔ Você acertou.':'✘ Você errou.'} Gabarito oficial: ${q.g==='C'?'CERTO':'ERRADO'}</b>${q.c?esc(q.c):'<span style="color:var(--mut)">Comentário ainda não escrito para este item.</span>'}${note}</div>`}
function desmarca(id){const a=S.resp[id];if(!a)return;const i=S.hist.findIndex(h=>h[0]===a.t);if(i>=0)S.hist.splice(i,1);delete S.resp[id];save()}
function resp(id,r,modo){const ch=document.getElementById('ch'+id);if(modo==='sim'){if(SIM.r[id]===r){delete SIM.r[id];delete SIM.ch[id]}else{SIM.r[id]=r;SIM.ch[id]=ch&&ch.checked}saveSim()}else if(S.resp[id]&&S.resp[id].r===r)desmarca(id);else marca(id,r,ch&&ch.checked);
 document.getElementById('q'+id).outerHTML=qCard(byId[id],modo);side()}
function limpa(id){delete SIM.r[id];saveSim();document.getElementById('q'+id).outerHTML=qCard(byId[id],'sim')}
function fav(id){S.fav[id]?delete S.fav[id]:S.fav[id]=1;save();const el=document.getElementById('q'+id);if(el){const b=el.querySelector('.star');b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on')?'true':'false')}}
/* botão "Filtros" (celular): fica na mesma fileira das situações e abre os campos embaixo */
window.__filtTg=b=>{const f=b.closest('.filtros');f.classList.toggle('on');window.__filtOn=f.classList.contains('on');b.setAttribute('aria-expanded',window.__filtOn)};
const btFiltros=n=>`<button type="button" class="chip filtros-bt" aria-expanded="${window.__filtOn?'true':'false'}" onclick="__filtTg(this)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"/></svg>Filtros${n?` <span class="filtros-n">${n}</span>`:''}</button>`;

/* ---------- banco ---------- */
const TXQ=q=>(q.t||'')+' '+(BL[q.b]||''),buscaQ=()=>__fz.acha(Q,TXQ,F.busca,{v:window.__tem&&__tem('cacd')?1:0});
function filtra(){const b=buscaQ(),L=Q.filter(q=>(!F.ano||q.ano==F.ano)&&(!F.mat||q.materia===F.mat)&&(!F.turno||q.turno===F.turno)&&(!b||b.m.has(q))&&(
 !F.st||window.PIN.has(q.id)||(F.st==='fei'&&S.resp[q.id])||(F.st==='nao'&&!S.resp[q.id])||(F.st==='err'&&S.resp[q.id]&&S.resp[q.id].ok===false)||(F.st==='cert'&&S.resp[q.id]&&S.resp[q.id].ok)||(F.st==='fav'&&S.fav[q.id])||(F.st==='anul'&&q.g==='X')));return b&&b.ap?L.sort((x,y)=>b.m.get(x)-b.m.get(y)):L}
const opt=(v,t,cur)=>`<option value="${v}" ${String(cur)===String(v)?'selected':''}>${t}</option>`;
function questoes(){const L=filtra(),POR=15,pgs=Math.max(1,Math.ceil(L.length/POR));F.pg=Math.min(F.pg,pgs-1);const s=stats(L);
 app.innerHTML=`<h1>Banco de questões</h1><p class="sub">${(d=>d?`Parecido com “${esc(d)}” · `:'')(F.busca?__fz.dica(Q,TXQ,F.busca,{v:window.__tem&&__tem('cacd')?1:0}):'')}${fmt(L.length)} ${L.length===1?'item':'itens'}${s.tot?` · ${fmt(s.c)} certos · ${fmt(s.e)} errados`:''}</p>
 <div class="filtros${window.__filtOn?' on':''}">
 <div class="bar filtros-c"><select onchange="PIN.clear();F.ano=this.value;F.pg=0;render()">${opt('','Todos os anos',F.ano)}${ANOS.map(a=>opt(a,a,F.ano)).join('')}</select>
 <select onchange="PIN.clear();F.mat=this.value;F.pg=0;render()">${opt('','Todas as matérias',F.mat)}${MAT.map(m=>opt(m,m,F.mat)).join('')}</select>
 <select onchange="PIN.clear();F.turno=this.value;F.pg=0;render()">${opt('','Manhã e tarde',F.turno)}${opt('manhã','Manhã',F.turno)}${opt('tarde','Tarde',F.turno)}</select>

 <input placeholder="Buscar palavra (enunciado ou texto)" value="${esc(F.busca)}" onchange="F.busca=this.value;F.pg=0;render()" style="flex:1;min-width:200px"></div>
 <div class="chips rolo">${btFiltros([F.ano,F.mat,F.turno,F.busca].filter(Boolean).length)}${(()=>{const sv=F.st;F.st='';const B=filtra();F.st=sv;const R=q=>S.resp[q.id],cn={'':B.length,fei:B.filter(R).length,cert:B.filter(q=>R(q)&&R(q).ok).length,err:B.filter(q=>R(q)&&R(q).ok===false).length,nao:B.filter(q=>!R(q)).length,fav:B.filter(q=>S.fav[q.id]).length,anul:B.filter(q=>q.g==='X').length};return [['','Todos'],['fei','✋ Marcados'],['cert','✅ Certos'],['err','❌ Errados'],['nao','Não respondidos'],['fav','⭐ Salvos'],['anul','Anulados']].map(([v,t])=>`<button type="button" class="chip${F.st===v?' on':''}" ${F.st===v?'aria-pressed="true"':''} onclick="PIN.clear();F.st='${v}';F.pg=0;render()">${t} <span class="chip-n">${cn[v]}</span></button>`).join('')})()}</div></div>
 ${L.slice(F.pg*POR,F.pg*POR+POR).map(q=>qCard(q,'q')).join('')||'<div class="empty">Nenhum item com esses filtros.</div>'}${pager(pgs)}`}
function pager(pgs){return `<div class="pager"><button class="b" ${F.pg?'':'disabled'} onclick="F.pg--;render();scrollTo(0,0)">‹ Anterior</button><span>${F.pg+1} / ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="F.pg++;render();scrollTo(0,0)">Próxima ›</button></div>`}
/* listas compridas (salvas e erros): 15 por página, cada uma lembra a sua */
const PGL={};window.__pgL=(k,d)=>{PGL[k]=(PGL[k]||0)+d;render();scrollTo(0,0)};
function fatia(k,L){const POR=15,n=Math.max(1,Math.ceil(L.length/POR)),p=PGL[k]=Math.max(0,Math.min(PGL[k]||0,n-1));
 return L.slice(p*POR,p*POR+POR).map(q=>qCard(q,'q')).join('')+(n>1?`<div class="pager"><button class="b" ${p?'':'disabled'} onclick="__pgL('${k}',-1)">‹ Anterior</button><span>${p+1} / ${n}</span><button class="b" ${p<n-1?'':'disabled'} onclick="__pgL('${k}',1)">Próxima ›</button></div>`:'')}
function salvas(){const L=Q.filter(q=>S.fav[q.id]||S.nota[q.id]);
 app.innerHTML=`<h1>Questões salvas</h1><p class="sub">${Object.keys(S.fav).length} favoritos · ${Object.keys(S.nota).length} itens com anotação</p>${L.length?fatia('salvas',L):'<div class="empty">Nenhuma questão salva.</div>'}`}

/* ---------- simulados ---------- */
let SIM=S.simAtual||null,TICK=null;const saveSim=()=>{S.simAtual=SIM;save()};
function simulado(){if(SIM&&!SIM.fim)return simRun();
 /* página só de simulados: o último resultado em cima, as três formas de começar e o histórico em lista curta */
 const H=S.sims.slice().sort((a,b)=>(b.d||0)-(a.d||0)),nE=Q.filter(q=>S.resp[q.id]&&S.resp[q.id].ok===false).length;
 const pc=s=>s.n?Math.round(s.nota/s.n*100):0,ul=H[0],u5=H.slice(0,5),med=u5.length?Math.round(u5.reduce((a,s)=>a+pc(s),0)/u5.length):0;
 const tm=seg=>{const m=Math.round((seg||0)/60);return m>=60?Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):''):m+'min'},tot=S.sims.reduce((a,s)=>a+(s.dur||0),0);
 const dt=d=>new Date(d).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).replace(',',' ·');
 const vis=new Set(MENU.flatMap(g=>g[1]).map(x=>x[0])),outros=[['ssol','🤝','Simulado Solidário','CPA Bahia'],['teste','🎯','Teste de nota','Enem e Encceja']].filter(x=>vis.has(x[0]));
 app.innerHTML=`<h1>Simulados</h1>
 ${ul?`<div class="card sim-res"><div><small>Último</small><b>${fmt(ul.nota)}</b><small>${pc(ul)}% da nota máxima</small></div><div><small>Média dos últimos ${u5.length}</small><b>${med}%</b><small>da nota máxima</small></div><div><small>Feitos</small><b>${H.length}</b><small>${tot?tm(tot)+' de prova':'simulados'}</small></div></div>`:''}
 <div class="sim-op">
  <div class="card"><b>📄 Prova oficial completa</b>
   <div class="bar"><select id="oa" aria-label="Ano da prova">${ANOS.map(a=>`<option>${a}</option>`).join('')}</select><select id="ot" aria-label="Turno"><option>manhã</option><option>tarde</option></select></div>
   <label class="sim-chk"><input type="checkbox" id="otm" checked> Com tempo (5 h por turno)</label>
   <button type="button" class="b p sim-go" onclick="simOficial()">Começar prova</button></div>
  <div class="card"><b>🧩 Montar simulado</b>
   <div class="chips" id="chm">${MAT.map(m=>`<button type="button" class="chip" aria-pressed="false" onclick="this.classList.toggle('on');this.setAttribute('aria-pressed',this.classList.contains('on'))">${m}</button>`).join('')}</div>
   <div class="bar"><select id="sq" aria-label="Quantidade de itens">${[10,20,30,50,73,100].map(n=>`<option value="${n}">${n} itens</option>`).join('')}</select></div>
   <label class="sim-chk"><input type="checkbox" id="smeio" checked> Metade Certo, metade Errado</label>
   <details class="sim-mais"><summary>Mais opções</summary>
    <div class="bar"><select id="sa" aria-label="Ano"><option value="">Todos os anos</option>${ANOS.map(a=>`<option>${a}</option>`).join('')}</select>
    <select id="sn" aria-label="Ordem dos itens"><option value="nao">Priorizar não respondidos</option><option value="err">Priorizar errados</option><option value="">Aleatório</option></select></div>
    <label class="sim-chk"><input type="checkbox" id="stm" checked> Cronômetro no ritmo da prova</label></details>
   <button type="button" class="b p sim-go" onclick="simStart()">Gerar simulado</button></div>
  <div class="card"><b>❌ Refazer meus erros</b><p class="sub">${nE?`${nE} ${nE===1?'item que você errou e ainda não acertou':'itens que você errou e ainda não acertou'} de novo (até 60 por simulado).`:'Você ainda não tem itens errados para refazer.'}</p>
   <button type="button" class="b g sim-go" ${nE?'':'disabled'} onclick="simErros()">Gerar simulado dos erros</button></div>
 </div>
 ${outros.length?`<h2>Outros simulados</h2><div class="sim-outros">${outros.map(([k,ic,t,d])=>`<button type="button" class="card sim-outro" onclick="go('${k}')"><span aria-hidden="true">${ic}</span><b>${t}</b><small>${d}</small></button>`).join('')}</div>`:''}
 <h2>Histórico</h2>${H.length?`<div class="card sim-hist">${H.map(s=>`<div class="sim-h"><div class="sim-h-t"><b>${esc(s.tipo||'Gerador')}</b><small>${dt(s.d)} · ${s.n} itens${s.dur?' · '+tm(s.dur):''}</small><small>${s.c} certos · ${s.e} errados · ${s.b} em branco · +1/−1: ${fmt(s.c-s.e)}</small></div><div class="sim-h-n"><b>${fmt(s.nota)}</b><small>${pc(s)}%</small></div></div>`).join('')}</div>`:'<div class="empty">Nenhum simulado feito ainda.</div>'}`}
const SEG_ITEM=5*3600/120;
function novoSim(L,tipo,tempo){SIM={ids:L.map(q=>q.id),r:{},ch:{},ini:Date.now(),lim:tempo?Math.round(L.length*SEG_ITEM):0,fim:false,tipo};saveSim();simRun()}
function simOficial(){const L=Q.filter(q=>q.ano==oa.value&&q.turno===ot.value);novoSim(L,`CACD ${oa.value} · ${ot.value}`,otm.checked)}
function simErros(){const L=Q.filter(q=>S.resp[q.id]&&S.resp[q.id].ok===false).sort(()=>Math.random()-.5).slice(0,60);if(!L.length)return alert('Você ainda não tem erros registrados.');novoSim(L,'Refazer erros',false)}
/* metade dos itens com gabarito Certo e metade Errado; se faltar de um lado, completa com o outro */
function meioAMeio(L,n){const c=L.filter(q=>q.g==='C'),e=L.filter(q=>q.g==='E');n=Math.min(n,L.length);let a=Math.floor(n/2)+(n%2&&Math.random()<.5?1:0),b=n-a;if(a>c.length){b+=a-c.length;a=c.length}if(b>e.length){a=Math.min(c.length,a+b-e.length);b=e.length}
 const o=[...c.slice(0,a),...e.slice(0,b)];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
function simStart(){const ms=[...document.querySelectorAll('#chm .chip.on')].map(x=>x.textContent),a=sa.value,n=+sq.value;
 let L=Q.filter(q=>(!a||q.ano==a)&&(!ms.length||ms.includes(q.materia))&&q.g!=='X').sort(()=>Math.random()-.5);
 if(sn.value==='nao')L.sort((x,y)=>(!!S.resp[x.id])-(!!S.resp[y.id]));if(sn.value==='err')L.sort((x,y)=>(S.resp[y.id]?.ok===false)-(S.resp[x.id]?.ok===false));
 if(smeio.checked)L=meioAMeio(L,n);
 novoSim(L.slice(0,n),ms.length?ms.join(', '):'Todas as matérias',stm.checked)}
function simRun(){clearInterval(TICK);
 app.innerHTML=`<div class="bar stick"><span class="timer" id="tm"></span><span id="cnt" class="sub" style="margin:0"></span><span style="flex:1"></span><button class="b" onclick="if(confirm('Descartar este simulado?')){SIM=null;saveSim();clearInterval(TICK);TICK=null;render()}">Descartar</button><button class="b p" onclick="if(confirm('Entregar o simulado agora?'))simEnd()">Entregar simulado</button></div>
 <p class="sub">${esc(SIM.tipo)} · ${SIM.ids.length} itens</p>${SIM.ids.map(id=>qCard(byId[id],'sim')).join('')}<button class="b p" onclick="if(confirm('Entregar o simulado agora?'))simEnd()">Entregar simulado</button>`;
 const t=()=>{if(!document.getElementById('tm'))return;const s=Math.round((Date.now()-SIM.ini)/1000),r=SIM.lim?SIM.lim-s:s;if(SIM.lim&&r<=0){alert('Tempo esgotado!');return simEnd()}
  const h=Math.floor(r/3600),mi=Math.floor(r%3600/60),se=r%60;tm.textContent=(SIM.lim?'⏳ ':'⏱️ ')+[h,mi,se].map(x=>String(x).padStart(2,'0')).join(':');cnt.textContent=`${Object.keys(SIM.r).length} de ${SIM.ids.length} respondidos`};t();TICK=setInterval(t,1000)}
function simEnd(){clearInterval(TICK);TICK=null;let c=0,e=0;for(const id of SIM.ids){const r=SIM.r[id];if(!r)continue;marca(id,r,SIM.ch[id]);if(byId[id].g==='X')continue;r===byId[id].g?c++:e++}
 const b=SIM.ids.length-c-e,nota=c-0.25*e,mat={};for(const id of SIM.ids){const m=byId[id]&&byId[id].materia;if(m)mat[m]=(mat[m]||0)+1}S.sims.push({d:Date.now(),n:SIM.ids.length,c,e,b,nota,tipo:SIM.tipo,dur:Math.round((Date.now()-SIM.ini)/1000),mat});const ids=SIM.ids,rr=SIM.r;SIM=null;saveSim();side();
 const pm={};for(const id of ids){const q=byId[id];pm[q.materia]=pm[q.materia]||{c:0,e:0,b:0};const r=rr[id];if(!r||q.g==='X')pm[q.materia].b++;else r===q.g?pm[q.materia].c++:pm[q.materia].e++}
 app.innerHTML=`<h1>Resultado do simulado</h1><div class="grid"><div class="card kpi"><small>Nota líquida (edital)</small><b>${fmt(nota)}</b><small>de ${ids.length} possíveis</small></div>
 <div class="card kpi"><small>Certos</small><b style="color:var(--ok)">${c}</b></div><div class="card kpi"><small>Errados</small><b style="color:var(--bad)">${e}</b></div><div class="card kpi"><small>Em branco</small><b>${b}</b></div></div>
 <h2>Por matéria</h2><table><tr><th>Matéria</th><th>Certos</th><th>Errados</th><th>Branco</th><th>Nota</th></tr>${Object.entries(pm).map(([m,v])=>`<tr><td>${m}</td><td>${v.c}</td><td>${v.e}</td><td>${v.b}</td><td><b>${fmt(v.c-.25*v.e)}</b></td></tr>`).join('')}</table>
 <h2>Correção</h2>${ids.map(id=>rr[id]?qCard(byId[id],'q'):qCard(byId[id],'q')+`<div class="fb nul" style="margin:-6px 0 14px"><b>Item ${byId[id].ref} ficou em branco. Gabarito: ${byId[id].g==='C'?'CERTO':byId[id].g==='E'?'ERRADO':'anulado'}</b>${esc(byId[id].c)}</div>`).join('')}
 <button class="b p" onclick="render()">Novo simulado</button>`}

/* a revisão dos erros fica em revisa.js */

/* ---------- flashcards (repetição espaçada) ---------- */
let FCI=null,FCV=false,FCD='';
/* os cartões do acervo são montados uma vez só; "para revisar" olha apenas os que já foram estudados */
const fcDe=q=>({id:q.id,deck:q.materia,f:q.t,v:`${q.g==='C'?'CERTO':'ERRADO'}${q.c?' — '+q.c:''}`,ctx:q.ref+' · CACD '+q.ano});
const fcMeus=()=>S.fcp.map((p,i)=>({id:'p'+i,deck:'Meu deck',f:p.f,v:p.v,ctx:p.m||'Pessoal'}));
const POSQ=new Map(Q.map((q,i)=>[q.id,i]));let FCB=null;
function fcAll(){return[...(FCB=FCB||Q.filter(q=>q.g!=='X').map(fcDe)),...fcMeus()]}
function fcDue(deck){const now=Date.now(),o=[],meus=[];
 for(const id in S.fc){const a=S.fc[id];if(!a||!(a.due<=now))continue;const q=byId[id];if(q){if(q.g!=='X'&&(!deck||q.materia===deck))o.push(q)}else meus.push(id)}
 const m=meus.length&&(!deck||deck==='Meu deck')?fcMeus().filter(c=>meus.includes(c.id)):[];
 return[...o.sort((a,b)=>POSQ.get(a.id)-POSQ.get(b.id)).map(fcDe),...m]}
function fcNovo(deck){return fcAll().filter(c=>(!deck||c.deck===deck)&&!S.fc[c.id])}
function flash(){if(FCI)return fcShow();const decks=['Meu deck',...MAT],TT={},DU={},NV={};
 for(const c of fcAll()){TT[c.deck]=(TT[c.deck]||0)+1;if(!S.fc[c.id])NV[c.deck]=(NV[c.deck]||0)+1}for(const c of fcDue())DU[c.deck]=(DU[c.deck]||0)+1;
 app.innerHTML=`<h1>Flashcards</h1>
 <div class="card linhas">${decks.map(d=>{const t=TT[d]||0,du=DU[d]||0,nv=NV[d]||0;
  return t?`<div class="lin"><div class="lin-t"><b>${d}</b><small>${du?`<strong>${du} para hoje</strong> · `:''}${nv} ${nv===1?'novo':'novos'} de ${t}</small></div><button class="b${du?' p':''}" onclick="fcStart('${d}')">Estudar</button></div>`:''}).join('')}</div>
 <h2>Criar cartão pessoal</h2><div class="card"><div class="bar"><input id="pf" placeholder="Frente (pergunta)" style="flex:1"><select id="pm"><option value="">Matéria</option>${MAT.map(m=>`<option>${m}</option>`).join('')}</select></div>
 <textarea id="pv" placeholder="Verso (resposta)" style="width:100%;min-height:70px"></textarea><div class="bar" style="margin-top:8px"><button class="b p" onclick="if(pf.value&&pv.value){S.fcp.push({f:pf.value,v:pv.value,m:pm.value});save();render()}">Salvar cartão</button></div></div>
 ${S.fcp.length?`<h2>Meus cartões</h2>${S.fcp.map((p,i)=>`<div class="q"><b>${esc(p.f)}</b><div class="sub" style="margin:4px 0">${esc(p.v)}</div><button class="b" onclick="S.fcp.splice(${i},1);save();render()">Apagar</button></div>`).join('')}`:''}`}
function fcStart(d){FCD=d;const fila=[...fcDue(d),...fcNovo(d).sort(()=>Math.random()-.5).slice(0,20)];if(!fila.length)return alert('Nada para revisar neste baralho agora.');FCI={fila,i:0};FCV=false;fcShow()}
function fcShow(){const c=FCI.fila[FCI.i];if(!c){FCI=null;side();return render()}
 app.innerHTML=`<div class="bar"><button class="b" onclick="FCI=null;render()">‹ Voltar</button><span class="sub" style="margin:0">${FCD} · cartão ${FCI.i+1} de ${FCI.fila.length}</span></div>
 <div class="flash"><div class="card fc" onclick="FCV=!FCV;fcShow()"><small>${esc(c.ctx)} · clique para ${FCV?'ver a frente':'virar'}</small>${esc(FCV?c.v:c.f)}</div>
 ${byId[c.id]&&BL[byId[c.id].b]?`<div style="text-align:center"><button class="b txtbtn" onclick="abreTexto('${c.id}')">📖 Ler o texto desta questão</button></div>`:''}
 ${FCV?`<div class="bar" style="justify-content:center;margin-top:14px"><button class="b" style="border-color:var(--bad)" onclick="fcRate(0)">Errei</button><button class="b" onclick="fcRate(1)">Bom</button><button class="b p" onclick="fcRate(2)">Fácil</button></div>`:''}</div>`}
function fcRate(n){const c=FCI.fila[FCI.i],o=S.fc[c.id]||{iv:0};const dia=864e5;o.iv=n===0?1:n===1?Math.max(2,Math.round((o.iv||1)*2.2)):Math.max(4,Math.round((o.iv||1)*3.5));o.due=Date.now()+o.iv*dia-36e5;S.fc[c.id]=o;save();FCI.i++;FCV=false;fcShow()}

/* ---------- IA (opcional) ---------- */
const CK='itinerario_cacd_chaves',CVK='itinerario_cacd_cofre';let CV=[];try{CV=JSON.parse(localStorage.getItem(CVK)||'[]')}catch(e){}
if(!CV.length){let old={};try{old=JSON.parse(localStorage.getItem(CK)||'{}')}catch(e){}
 if(S.ia.chave&&!Object.keys(old).length)old[S.ia.prov==='claude'?'claude':'gemini']=S.ia.chave;
 Object.keys(old).forEach(p=>{if(old[p])CV.push({id:Date.now()+Math.random(),p,k:old[p],nome:'Chave '+p,on:1})});try{localStorage.setItem(CVK,JSON.stringify(CV))}catch(e){}}
if(S.ia.prov==='gemini'||S.ia.prov==='claude')S.ia.prov='auto';if(S.ia.prov==='')S.ia.prov=CV.length?'auto':'';
const saveCv=()=>{try{localStorage.setItem(CVK,JSON.stringify(CV))}catch(e){}};
const detectaProv=k=>/^gsk_/.test(k)?'groq':/^csk-/.test(k)?'cerebras':/^(github_pat_|ghp_|gho_)/.test(k)?'github':/^sk-or-/.test(k)?'openrouter':/^sk-ant-/.test(k)?'claude':/^sk-/.test(k)?'openai':/^(AIza|AQ\.)/.test(k)?'gemini':'';
const PV={gemini:{nome:'Gemini (Google)',gratis:1,link:'aistudio.google.com',m:'gemini-3.8-flash',obs:'Grátis. Chave em aistudio.google.com → Get API key.'},
 groq:{nome:'Groq (Llama)',gratis:1,link:'console.groq.com/keys',m:'llama-3.3-70b-versatile',obs:'Grátis e muito rápido. Chave em console.groq.com/keys.'},
 openrouter:{nome:'OpenRouter (modelos grátis)',gratis:1,link:'openrouter.ai/keys',m:'meta-llama/llama-3.3-70b-instruct:free',obs:'Grátis com limite diário. Chave em openrouter.ai/keys.'},
 openai:{nome:'ChatGPT (API OpenAI)',gratis:0,link:'platform.openai.com/api-keys',m:'gpt-4o-mini',obs:'Pago por uso, separado da assinatura do ChatGPT. Precisa de crédito na conta da API.'},
 cerebras:{nome:'Cerebras (Llama/GPT-OSS)',gratis:1,link:'cloud.cerebras.ai',m:'gpt-oss-120b',obs:'Grátis, sem cartão e muito rápido. O contexto grátis é curto, então redações longas podem falhar.'},
 mistral:{nome:'Mistral',gratis:1,link:'console.mistral.ai',m:'mistral-small-latest',obs:'Grátis (plano Experiment): pede verificação de telefone e aceitar o uso dos dados para treino.'},
 github:{nome:'GitHub Models',gratis:1,link:'github.com/marketplace/models',m:'openai/gpt-4o-mini',obs:'Grátis com limites baixos. Use um token do GitHub com a permissão "models: read".'},
 claude:{nome:'Claude (API Anthropic)',gratis:0,link:'console.anthropic.com',m:'claude-sonnet-5-5',obs:'Pago por uso, separado da assinatura do Claude.'}};
const ORDEM=['gemini','groq','cerebras','mistral','openrouter','github','openai','claude'];
const iaModelo=p=>(S.ia.modelos&&S.ia.modelos[p])||PV[p].m;
const comChave=()=>ORDEM.flatMap(p=>CV.filter(e=>e.p===p&&e.on));
const iaOn=()=>S.ia.prov==='ollama'||S.ia.prov==='puter'||(S.ia.prov==='auto'&&comChave().length>0);
let IALAST='';
const dorme=ms=>new Promise(r=>setTimeout(r,ms));
async function oaiChat(url,key,model,system,user,json,extraH){const r=await fetch(url,{method:'POST',headers:Object.assign({'content-type':'application/json','Authorization':'Bearer '+key},extraH||{}),body:JSON.stringify({model,temperature:0.2,messages:[{role:'system',content:system},{role:'user',content:user}],response_format:json&&/openai\.com|groq\.com/.test(url)?{type:'json_object'}:undefined})});
 const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error((j.error&&(j.error.message||j.error))||('Erro '+r.status));e.st=r.status;throw e}
 return (j.choices&&j.choices[0]&&j.choices[0].message.content)||''}
async function gemChat(key,model,system,user,json){const H={'content-type':'application/json','x-goog-api-key':key};
 const call=async m=>{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent',{method:'POST',headers:H,body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:[{role:'user',parts:[{text:user}]}],generationConfig:{temperature:0.2,responseMimeType:json?'application/json':'text/plain'}})});return{r,j:await r.json().catch(()=>({}))}};
 const txt=j=>(j.candidates&&j.candidates[0]&&j.candidates[0].content.parts||[]).map(c=>c.text||'').join('');
 const pref=/2\.5/.test(model)?PV.gemini.m:model;let ult='',extra=null;
 for(let i=0;i<7;i++){let m=i<2?pref:(extra=extra||await (async()=>{try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=100',{headers:H});const j=await r.json();return (j.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes('generateContent')&&/flash/i.test(x.name)&&!/image|tts|live|audio|embed|thinking-exp/i.test(x.name)).map(x=>x.name.replace('models/','')).filter(x=>x!==pref)}catch(e){return[]}})())[i-2];
  if(!m)break;if(i>0)await dorme(i<2?2500:400);
  const{r,j}=await call(m);if(r.ok){if(m!==pref){S.ia.modelos=S.ia.modelos||{};S.ia.modelos.gemini=m;save()}return txt(j)}
  ult=(j.error&&j.error.message)||('Erro '+r.status);if(![429,500,503,404].includes(r.status)&&!/demand|overload|no longer available|not found/i.test(ult))break}
 throw new Error(ult)}
const OAIURL={cerebras:'https://api.cerebras.ai/v1',mistral:'https://api.mistral.ai/v1',github:'https://models.github.ai/inference'};
async function outraOai(p,k,m,system,user,json){const base=OAIURL[p];
 const go=mm=>oaiChat(base+'/chat/completions',k,mm,system,user,json,p==='github'?{'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}:null);
 try{return await go(m)}catch(e){
  if(e instanceof TypeError)throw new Error('O navegador não conseguiu falar com '+PV[p].nome+' (bloqueio de acesso ou sem internet). Use as outras IAs do cofre.');
  if(p==='github'||!/model/i.test(e.message)&&e.st!==404)throw e;
  const r=await fetch(base+'/models',{headers:{Authorization:'Bearer '+k}}).catch(()=>null);const j=r&&r.ok?await r.json().catch(()=>null):null;
  const ids=((j&&(j.data||j))||[]).map(x=>x.id).filter(Boolean).filter(id=>!/embed|moderation|ocr|whisper|guard/i.test(id));
  if(!ids.length)throw e;S.ia.modelos=S.ia.modelos||{};S.ia.modelos[p]=ids[0];save();return await go(ids[0])}}
async function umaIA(e,system,user,json){const p=e.p,k=e.k,m=iaModelo(p);
 if(p==='gemini')return gemChat(k,m,system,user,json);
 if(p==='groq')return oaiChat('https://api.groq.com/openai/v1/chat/completions',k,m,system,user,json);
 if(p==='openrouter')return oaiChat('https://openrouter.ai/api/v1/chat/completions',k,m,system,user,json);
 if(p==='cerebras'||p==='mistral'||p==='github')return outraOai(p,k,m,system,user,json);
 if(p==='openai')return oaiChat('https://api.openai.com/v1/chat/completions',k,m,system,user,json);
 if(p==='claude'){const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':k,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:m,max_tokens:4000,system,messages:[{role:'user',content:user}]})});
  const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||('Erro '+r.status));return j.content.map(c=>c.text||'').join('')}}
let puterP=null;
function loadPuter(){if(puterP)return puterP;puterP=new Promise((res,rej)=>{if(window.puter&&puter.ai)return res();const sc=document.createElement('script');sc.src='https://js.puter.com/v2/';sc.onload=()=>res();sc.onerror=()=>{puterP=null;rej(new Error('Não consegui carregar o Puter.js. Precisa de internet, e o Brave (escudo/bloqueador) não pode bloquear js.puter.com.'))};document.head.appendChild(sc);setTimeout(()=>{if(!(window.puter&&puter.ai)){puterP=null;rej(new Error('O Puter.js demorou demais para carregar.'))}},20000)});return puterP}
function puterText(r){if(r==null)return '';if(typeof r==='string')return r;if(r.message){const c=r.message.content;if(typeof c==='string')return c;if(Array.isArray(c))return c.map(x=>x.text||x.content||'').join('')}if(typeof r.text==='string')return r.text;if(Array.isArray(r.content))return r.content.map(x=>x.text||'').join('');if(typeof r.content==='string')return r.content;return String(r)}
async function puterChat(system,user,json){await loadPuter();if(!(window.puter&&puter.ai))throw new Error('Puter.js não ficou disponível.');const r=await puter.ai.chat([{role:'system',content:system},{role:'user',content:user}],{model:S.ia.puterModel||'gpt-5-nano'});const t=puterText(r);if(!t.trim())throw new Error('O Puter.js não devolveu texto (pode ser bloqueio de login no navegador).');return t}
async function iaChat(system,user,json){const ia=S.ia;
 if(ia.prov==='puter'){IALAST='Puter.js · '+(ia.puterModel||'gpt-5-nano');return await puterChat(system,user,json)}
 if(ia.prov==='ollama'){IALAST=ia.modelo;const r=await fetch(ia.url.replace(/\/$/,'')+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:ia.modelo,stream:false,format:json?'json':undefined,options:{temperature:0.2,num_ctx:8192},messages:[{role:'system',content:system},{role:'user',content:user}]})});
  if(!r.ok)throw new Error('Ollama respondeu '+r.status+'. Confira se o modelo "'+ia.modelo+'" está baixado.');return (await r.json()).message.content}
 if(ia.prov==='auto'){const erros=[];for(const en of comChave()){try{const t=await umaIA(en,system,user,json);IALAST=PV[en.p].nome+' ('+en.nome+') · '+iaModelo(en.p);return t}catch(e){erros.push(en.nome+': '+String(e.message).slice(0,100))}}
  throw new Error('Nenhuma IA respondeu agora. '+erros.join(' | '))}
 throw new Error('Nenhuma IA configurada. Vá em "Configurar IA".')}
function pegaJSON(t){const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<0)throw new Error('A IA não devolveu a correção no formato esperado. Tente de novo.');return JSON.parse(t.slice(a,b+1))}
async function explica(id,btn){const q=byId[id];btn.disabled=true;btn.textContent='🤖 Pensando...';
 try{const t=await iaChat('Você é professor de cursinho para o CACD (concurso de diplomata, banca Cebraspe). Explique em português, de forma direta e curta (no máximo 8 linhas), por que o item está certo ou errado, sempre de acordo com o gabarito oficial informado. Se não tiver certeza de algum fato, diga isso.',
  `Matéria: ${q.materia}\nTexto/comando:\n${(BL[q.b]||'').slice(-3500)}\n\nItem: ${q.t}\nGabarito oficial: ${q.g==='C'?'CERTO':'ERRADO'}`);S.expl[id]=t.trim();save();document.getElementById('q'+id).outerHTML=qCard(q,'q')}
 catch(e){alert(e.message);btn.disabled=false;btn.textContent='🤖 Explicar com IA'}}
function ia(){const ia=S.ia;
 app.innerHTML=`<h1>Configurar IA</h1>
 <div class="card"><b>Modo</b><div class="bar" style="margin-top:8px">${[['','Nenhuma'],['puter','Grátis, sem chave (Puter.js)'],['auto','Automático (usa as chaves abaixo, uma depois da outra)'],['ollama','Local no meu PC (Ollama)']].map(([v,t])=>`<label class="chip ${ia.prov===v?'on':''}" onclick="S.ia.prov='${v}';save();render()">${t}</label>`).join('')}</div>
 
 ${ia.prov==='puter'?`<div class="bar"><span>Modelo</span><input value="${esc(ia.puterModel||'gpt-5-nano')}" onchange="S.ia.puterModel=this.value.trim()||'gpt-5-nano';save()" style="width:220px"><button class="b p" onclick="testaIA(this,'puter')">Testar</button></div>`:''}
 ${ia.prov==='ollama'?`<div class="bar"><span>Endereço</span><input value="${esc(ia.url)}" onchange="S.ia.url=this.value;save()" style="width:240px"><span>Modelo</span><input value="${esc(ia.modelo)}" onchange="S.ia.modelo=this.value;save()" style="width:160px"><button class="b p" onclick="testaIA(this,'ollama')">Testar</button></div>`:''}
 <div id="iat" class="sub" style="margin-top:8px"></div></div>
 <div class="card" style="margin-top:14px"><b>Cofre de chaves</b>
 <div class="bar"><input id="cvk" type="password" placeholder="cole a chave aqui" style="width:260px" oninput="cvDet()"><select id="cvp" style="width:200px">${ORDEM.map(p=>`<option value="${p}">${PV[p].nome}</option>`).join('')}</select><input id="cvn" placeholder="apelido (opcional)" style="width:150px"><button class="b p" onclick="cvAdd()">Guardar</button></div>
 ${CV.length?`<table style="margin-top:10px"><tr><th>Apelido</th><th>IA</th><th>Chave</th><th>Usar</th><th></th></tr>${CV.map((e,i)=>`<tr><td><input value="${esc(e.nome)}" onchange="CV[${i}].nome=this.value.trim()||'Chave';saveCv()" style="width:130px"></td><td>${PV[e.p].nome}</td><td class="sub" style="margin:0">${esc(e.k.slice(0,4))}…${esc(e.k.slice(-4))}</td>
  <td><input type="checkbox" ${e.on?'checked':''} onchange="CV[${i}].on=this.checked?1:0;saveCv()"></td>
  <td><button class="b" onclick="testaIA(this,${i})">Testar</button> <button class="b" onclick="cvDel(${i})">Remover</button></td></tr>`).join('')}</table>`:'<p class="sub">Nenhuma chave guardada ainda.</p>'}
 <div class="sub" style="margin-top:10px">Onde criar: ${ORDEM.map(p=>PV[p].nome+' ('+PV[p].link+(PV[p].gratis?', grátis':', pago')+')').join(' · ')}.</div>
 <div class="bar" style="margin-top:10px"><span>Modelo de cada IA:</span>${ORDEM.map(p=>`<span class="sub" style="margin:0">${PV[p].nome.split(' ')[0]}</span><input value="${esc(iaModelo(p))}" onchange="S.ia.modelos=S.ia.modelos||{};S.ia.modelos['${p}']=this.value.trim();save()" style="width:170px">`).join('')}</div></div>
 <div class="card" style="margin-top:14px"><b>Preferências</b><div class="bar" style="margin-top:8px"><label><input type="checkbox" ${ia.ajuda?'checked':''} onchange="S.ia.ajuda=this.checked;save()"> mostrar o botão "Explicar com IA" nos itens da prova objetiva</label></div>
 <div class="bar"><span>Caracteres por linha da folha de resposta</span><input type="number" value="${ia.cpl}" min="40" max="120" style="width:80px" onchange="S.ia.cpl=+this.value||70;save()"></div></div>`}
function cvDet(){const p=detectaProv(cvk.value.trim());if(p)cvp.value=p}
function cvAdd(){const k=cvk.value.trim();if(!k){iat.textContent='Cole a chave primeiro.';return}
 const d=CV.find(e=>e.k===k);if(d){const m='⚠️ Chave repetida: essa chave é igual à "'+d.nome+'" ('+PV[d.p].nome+'), que já está no cofre. Não foi guardada.';iat.textContent=m;alert(m);return}
 const p=cvp.value;CV.push({id:Date.now(),p,k,nome:cvn.value.trim()||('Chave '+PV[p].nome.split(' ')[0]+' '+(CV.filter(e=>e.p===p).length+1)),on:1});saveCv();if(S.ia.prov==='')S.ia.prov='auto',save();render()}
function cvDel(i){if(confirm('Remover a chave "'+CV[i].nome+'"?')){CV.splice(i,1);saveCv();render()}}
async function testaIA(b,i){b.disabled=true;iat.textContent='Testando...';try{let t,n;if(i==='ollama'){t=await iaChat('Responda apenas: ok','teste');n='Ollama'}else if(i==='puter'){t=await puterChat('Responda apenas: ok','teste');n='Puter.js'}else{t=await umaIA(CV[i],'Responda apenas: ok','teste');n=CV[i].nome}iat.textContent='✔ '+n+' funcionou. Resposta: '+String(t).slice(0,60)}catch(e){iat.textContent='✘ '+e.message}b.disabled=false}

/* ---------- redação e discursivas ---------- */
const TIPOS={
 redacao:{nome:'Redação',max:70,lmin:65,lmax:70,cont:45,cgpl:25,ling:true},
 resumo:{nome:'Resumo',max:30,lmax:30,cont:15,cgpl:15,ling:true},
 versao:{nome:'Versão',max:30,cont:15,cgpl:15,ling:true,omis:true},
 resumo_le:{nome:'Resumo',max:50,lmax:60,cont:25,cgpl:25,ling:true},
 versao_le:{nome:'Versão',max:50,cont:25,cgpl:25,ling:true,omis:true},
 q60:{nome:'Questão de até 60 linhas',max:30,lmax:60,cont:30},
 q40:{nome:'Questão de até 40 linhas',max:20,lmax:40,cont:20}};
const DQ=D.dq||[];let DI=null,DNOVA=null;(window.__onde=window.__onde||{}).discursivas={le:()=>DI&&DI[0]==='o'?DI:null,poe:v=>{DI=v}};
function linhas(t){return t?t.split('\n').reduce((a,l)=>a+Math.max(1,Math.ceil(l.length/(S.ia.cpl||70))),0):0}
let DMAT='',DTUDO=false;window.__dqMat=m=>{DMAT=m;render()};window.__dqTudo=()=>{DTUDO=true;render()};
/* título todo em maiúsculas vira texto normal */
const tituloDq=t=>{t=String(t||'');return t===t.toUpperCase()&&/[A-ZÀ-Ü]{4}/.test(t)?t.charAt(0)+t.slice(1).toLowerCase():t};
function discursivas(){if(DI!=null)return discEdit();
 const nm={};DQ.forEach(d=>{nm[d.materia]=(nm[d.materia]||0)+1});if(DMAT&&!nm[DMAT])DMAT='';
 const L=DQ.map((d,i)=>[d,i]).filter(([d])=>!DMAT||d.materia===DMAT),V=DTUDO||DMAT?L:L.slice(0,24);let ano='';
 app.innerHTML=`<h1>Redação e discursivas</h1>
 <h2>Questões oficiais</h2>
 <div class="chips rolo">${[['','Todas',DQ.length],...Object.entries(nm).map(([m,n])=>[m,m,n])].map(([v,t,n])=>`<button type="button" class="chip${DMAT===v?' on':''}" ${DMAT===v?'aria-pressed="true"':''} onclick="__dqMat('${v}')">${t} <span class="chip-n">${n}</span></button>`).join('')}</div>
 ${V.length?`<div class="card linhas">${V.map(([d,i])=>{const r=S.disc['o'+i],c=S.cor.filter(x=>x.k==='o'+i).pop(),cab=d.ano!==ano?`<h3 class="lin-h">CACD ${ano=d.ano}</h3>`:'';
  return cab+`<button type="button" class="lin" onclick="DI='o${i}';render()"><span class="lin-t"><b>${DMAT?esc(tituloDq(d.titulo)):d.materia}</b><small>${DMAT?'':esc(tituloDq(d.titulo))+' · '}${TIPOS[d.tipo].max} pontos</small></span>${c&&!isNaN(c.total)?`<span class="pill">nota ${fmt(c.total)}</span>`:r?'<span class="pill">rascunho</span>':''}<i aria-hidden="true">›</i></button>`}).join('')}</div>`:'<div class="empty">Ainda sem questões extraídas.</div>'}
 ${V.length<L.length?`<div class="bar" style="justify-content:center;margin-top:14px"><button type="button" class="b" onclick="__dqTudo()">Mostrar as ${L.length} questões</button></div>`:''}
 ${S.cor.length?`<h2>Correções anteriores</h2><table><tr><th>Data</th><th>Questão</th><th>Nota</th><th>IA</th></tr>${S.cor.slice().reverse().slice(0,20).map(c=>`<tr><td>${new Date(c.d).toLocaleDateString('pt-BR')}</td><td>${esc(c.titulo)}</td><td><b>${fmt(c.total)}</b> / ${c.max}</td><td>${esc(c.ia)}</td></tr>`).join('')}</table>`:''}`}
async function gera(b){const m=nm.value,tp=nt.value,T=TIPOS[tp];b.disabled=true;b.textContent='Criando... (pode demorar)';
 const ex=DQ.filter(d=>d.materia===m).map(d=>`[${d.ano}] ${d.enunciado}`).join('\n\n---\n\n').slice(0,S.ia.prov==='ollama'?6000:60000);
 try{const t=await iaChat('Você é examinador do Cebraspe que elabora a prova escrita do CACD (Concurso de Admissão à Carreira de Diplomata). Responda só com JSON válido.',
  `Crie UMA questão inédita de ${m}, do tipo "${T.nome}" (${T.max} pontos${T.lmax?', até '+T.lmax+' linhas':''}), no mesmo estilo, nível e recorte temático das questões oficiais abaixo. Não repita nenhuma delas.\n\nQUESTÕES OFICIAIS ANTERIORES:\n${ex}\n\nDevolva JSON: {"titulo":"tema em poucas palavras","enunciado":"texto completo do enunciado, com texto-base se houver","padrao":"padrão de resposta esperado, com os aspectos que a banca cobraria e o peso de cada um"}`,true);
  const j=pegaJSON(t);DNOVA={ano:'IA',materia:m,tipo:tp,titulo:j.titulo||'Questão criada pela IA',enunciado:j.enunciado,padrao:j.padrao};DI='n'+Date.now();S.disc[DI]='';S.novas=S.novas||{};S.novas[DI]=DNOVA;save();render()}
 catch(e){alert(e.message);b.disabled=false;b.textContent='Criar questão'}}
function qAtual(){return DI[0]==='o'?DQ[+DI.slice(1)]:(S.novas||{})[DI]}
function discEdit(){const d=qAtual(),T=TIPOS[d.tipo],t=S.disc[DI]||'';
 app.innerHTML=`<div class="bar"><button class="b" onclick="DI=null;render()">‹ Voltar</button><b>${esc(d.materia)} · ${d.ano} · ${esc(d.titulo)}</b><span class="pill">${T.max} pontos${T.lmax?' · '+(T.lmin?T.lmin+' a ':'até ')+T.lmax+' linhas':''}</span>${d.prova?`<a href="${encodeURI(d.prova)}" target="_blank">Prova em PDF</a>`:''}</div>
 <div class="g2"><div class="card"><textarea class="rasc" id="ra" placeholder="Escreva sua resposta aqui. Salva sozinho." oninput="S.disc[DI]=this.value;save();conta()">${esc(t)}</textarea>
 <div class="bar" style="margin-top:8px"><span id="ct" class="sub" style="margin:0;flex:1"></span><button class="b p" onclick="promptRed(false)">📋 Gerar texto p/ colar na IA</button><button class="b" onclick="promptRed(true)">📋 Só ortografia</button></div>
 <div class="card" style="margin-top:12px;border:1px solid var(--gold)"><b>📥 Nota que a IA me deu</b><textarea id="nc" class="rasc" style="height:110px" placeholder="#NOTA-CACD&#10;NOTA: 41,5&#10;MAXIMO: 70&#10;..."></textarea><div class="bar" style="margin-top:8px"><button class="b p" onclick="salvaNotaColada()">💾 Salvar nota</button><span id="ncm" class="sub" style="margin:0"></span></div></div><div id="res"></div></div>
 <div><div class="card"><b>Enunciado</b><div style="white-space:pre-wrap;font-size:14px;max-height:420px;overflow:auto;margin-top:6px">${esc(d.enunciado)}</div></div>
 <details class="card" style="margin-top:12px"><summary style="cursor:pointer"><b>Padrão de resposta</b> (abra só depois de escrever)</summary><div style="white-space:pre-wrap;font-size:14px;margin-top:8px">${esc(d.padrao||'—')}</div></details></div></div>`;conta();
 const c=S.cor.filter(x=>x.k===DI).pop();if(c)mostra(c)}
function salvaNotaColada(){const d=qAtual(),T=TIPOS[d.tipo],raw=(nc.value||'').trim();if(!raw)return alert('Cole o bloco ou digite a nota.');
 const blk=(raw.match(/#NOTA-CACD([\s\S]*?)(#FIM|$)/i)||[,raw])[1];
 const num=k=>{const m=blk.match(new RegExp(k+'\\s*[:=]\\s*(-?[\\d]+(?:[.,]\\d+)?)','i'));return m?parseFloat(m[1].replace(',','.')):NaN};
 let nota=num('NOTA');if(isNaN(nota)&&/^-?\d+([.,]\d+)?$/.test(raw))nota=parseFloat(raw.replace(',','.'));
 const max=num('M[AÁ]XIMO'),cont=num('CONTE[UÚ]DO'),ling=num('L[IÍ]NGUA'),ne=num('ERROS');
 if(isNaN(nota)&&isNaN(ne))return alert('Não achei a nota. Confira se o texto tem a linha "NOTA: número".');
 const c={k:DI,d:Date.now(),titulo:d.materia+' · '+d.titulo,max:isNaN(max)?T.max:max,ia:'Chat (nota colada)',j:{comentario_geral:'Nota informada pela IA no chat e colada por você.'},ne:isNaN(ne)?0:ne,soOrto:isNaN(nota),cont:isNaN(cont)?(isNaN(nota)?0:nota):cont,cgpl:isNaN(ling)?0:ling,pen:0,om:0,total:isNaN(nota)?NaN:nota};
 if(!isNaN(nota)&&nota>c.max&&!confirm('A nota ('+nota+') é maior que o máximo ('+c.max+'). Salvar mesmo assim?'))return;
 S.cor.push(c);save();nc.value='';ncm.textContent='✔ Nota salva no histórico.';mostra(c)}
function conta(){const t=ra.value,d=qAtual(),T=TIPOS[d.tipo],l=linhas(t),pal=(t.trim().match(/\S+/g)||[]).length;
 let aviso='';if(T.lmin&&l<T.lmin)aviso=` · faltam ${T.lmin-l} linhas para o mínimo (−1 ponto por linha)`;if(T.lmax&&l>T.lmax)aviso=` · passou ${l-T.lmax} linhas do limite (o excesso é desconsiderado)`;
 ct.textContent=`${t.length} caracteres · ${pal} palavras · cerca de ${l} linhas${aviso}`}
async function corrige(b,soOrto){const d=qAtual(),T=TIPOS[d.tipo],txt=ra.value.trim();if(txt.length<40)return alert('Escreva a resposta primeiro.');
 b.disabled=true;const old=b.textContent;b.textContent='Corrigindo... (pode levar minutos na IA local)';
 const sys=`Você é corretor da banca Cebraspe na prova escrita do CACD (Concurso de Admissão à Carreira de Diplomata). Corrija com o rigor da banca, em português. Responda só com JSON válido.`;
 const regra=soOrto?`Apenas revise ortografia, acentuação, concordância, regência, crase e pontuação segundo a norma culta. Não dê nota de conteúdo.`:
 T.ling?`Critério (Anexo IV do edital): conteúdo/organização vale até ${T.cont} pontos (aspectos do padrão de resposta, coerência, coesão, estrutura${T.omis?', fidelidade ao texto-fonte':''}). O domínio da língua vale ${T.cgpl} − 0,5 × NE, em que NE é o número de erros de linguagem (grafia, acentuação, morfossintaxe, pontuação, propriedade vocabular). ${T.omis?'Conte também omissões: NO1 (palavra ou trecho curto, sem prejuízo de sentido) e NO2 (período ou trecho que prejudica a compreensão).':''} Seja rigoroso: um candidato médio tira entre 50% e 65%.`:
 `Critério (Anexo IV do edital): só o conteúdo é avaliado, até ${T.max} pontos, conforme os aspectos do padrão de resposta. Texto fora do tema vale zero. Seja rigoroso como a banca.`;
 const user=`QUESTÃO (${d.materia}, ${T.nome}, ${T.max} pontos):\n${d.enunciado.slice(0,9000)}\n\n${d.padrao&&!soOrto?'PADRÃO DE RESPOSTA DA BANCA:\n'+d.padrao.slice(0,9000)+'\n\n':''}TEXTO DO CANDIDATO:\n${txt}\n\n${regra}\n\nDevolva JSON: {"conteudo": número${T.ling?'':' (0 a '+T.max+')'}, "aspectos":[{"aspecto":"...","obtido":número,"maximo":número,"comentario":"..."}], "erros":[{"trecho":"trecho exato do texto","correcao":"como fica certo","tipo":"grafia|acentuação|concordância|regência|crase|pontuação|vocabulário|outro"}], ${T.omis?'"no1":número,"no2":número,':''} "fuga_ao_tema":true|false, "pontos_fortes":"...", "melhorar":"...", "comentario_geral":"..."}`;
 try{const j=pegaJSON(await iaChat(sys,user,true));const ne=(j.erros||[]).length,l=linhas(txt);let c={k:DI,d:Date.now(),titulo:d.materia+' · '+d.titulo,max:T.max,ia:IALAST,j,ne,soOrto,linhas:l};
  if(!soOrto){const cont=Math.max(0,Math.min(T.cont,+j.conteudo||0));let cgpl=T.ling?Math.max(0,T.cgpl-0.5*ne):0;let pen=T.lmin&&l<T.lmin?T.lmin-l:0;let om=T.omis?0.5*(+j.no1||0)+(+j.no2||0):0;
   let total=j.fuga_ao_tema?0:Math.max(0,cont+cgpl-pen-om);if(T.ling&&cgpl===0)total=0;Object.assign(c,{cont,cgpl,pen,om,total})}else c.total=NaN;
  S.cor.push(c);save();mostra(c)}catch(e){alert(e.message)}b.disabled=false;b.textContent=old}
function mostra(c){const j=c.j,T=TIPOS[qAtual().tipo];
 res.innerHTML=`<div class="card" style="margin-top:12px">${c.soOrto?`<b>Revisão de linguagem</b> · ${c.ne} erros encontrados`:`<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr))"><div class="kpi"><small>Nota</small><b>${fmt(c.total)}</b><small>de ${c.max}</small></div><div class="kpi"><small>Conteúdo</small><b>${fmt(c.cont)}</b><small>de ${T.cont}</small></div>${T.ling?`<div class="kpi"><small>Língua (${T.cgpl} − 0,5×NE)</small><b>${fmt(c.cgpl)}</b><small>${c.ne} erros</small></div>`:''}${c.pen?`<div class="kpi"><small>Linhas a menos</small><b>−${c.pen}</b></div>`:''}${c.om?`<div class="kpi"><small>Omissões</small><b>−${fmt(c.om)}</b></div>`:''}</div>
 ${j.fuga_ao_tema?'<div class="fb bad"><b>A IA considerou fuga ao tema: nota zero.</b></div>':''}
 ${(j.aspectos||[]).length?`<h2>Aspectos</h2><table><tr><th>Aspecto</th><th>Nota</th><th>Comentário</th></tr>${j.aspectos.map(a=>`<tr><td>${esc(a.aspecto)}</td><td>${fmt(+a.obtido||0)} / ${fmt(+a.maximo||0)}</td><td>${esc(a.comentario)}</td></tr>`).join('')}</table>`:''}`}
 ${(j.erros||[]).length?`<h2>Erros de linguagem</h2><table><tr><th>Trecho</th><th>Correção</th><th>Tipo</th></tr>${j.erros.map(e=>`<tr><td style="color:var(--bad)">${esc(e.trecho)}</td><td style="color:var(--ok)">${esc(e.correcao)}</td><td>${esc(e.tipo)}</td></tr>`).join('')}</table>`:''}
 ${j.pontos_fortes?`<p><b>Pontos fortes:</b> ${esc(j.pontos_fortes)}</p>`:''}${j.melhorar?`<p><b>O que melhorar:</b> ${esc(j.melhorar)}</p>`:''}${j.comentario_geral?`<p>${esc(j.comentario_geral)}</p>`:''}
 <p class="sub">${esc(c.ia)}</p></div>`}

function promptRed(soOrto){const d=qAtual(),T=TIPOS[d.tipo],txt=((window.ra&&ra.value)||S.disc[DI]||'').trim();if(txt.length<40){alert('Escreva a resposta primeiro.');return}
 const regra=soOrto?`Tarefa: revise APENAS a linguagem (ortografia, acentuação, concordância, regência, crase e pontuação) pela norma culta. Liste cada erro com o trecho, a correção e o tipo. Não dê nota de conteúdo.`:
  T.ling?`Tarefa: corrija com o rigor da banca Cebraspe, pelo Anexo IV do edital. Conteúdo/organização vale até ${T.cont} pontos (aspectos do padrão de resposta, coerência, coesão, estrutura${T.omis?', fidelidade ao texto-fonte':''}). O domínio da língua vale ${T.cgpl} − 0,5 × NE, sendo NE o número de erros de linguagem (grafia, acentuação, morfossintaxe, pontuação, vocabulário).${T.omis?' Conte também omissões: NO1 (trecho curto, sem prejuízo de sentido) e NO2 (período que prejudica a compreensão).':''} Seja rigoroso: um candidato médio tira entre 50% e 65%.`:
  `Tarefa: corrija com o rigor da banca Cebraspe (Anexo IV). Só o conteúdo é avaliado, até ${T.max} pontos, pelos aspectos do padrão de resposta. Texto fora do tema vale zero.`;
 const p=`Você é corretor da banca Cebraspe na prova escrita do CACD (Concurso de Admissão à Carreira de Diplomata). Corrija em português, com rigor.\n\n${regra}\n\nApresente a correção em texto claro, nesta ordem:\n1) NOTA FINAL (de ${T.max}) e como chegou nela;\n2) ASPECTOS cobrados: para cada um, quanto obtive de quanto, com um comentário;\n3) ERROS DE LINGUAGEM: lista com o trecho, a correção e o tipo;\n4) PONTOS FORTES;\n5) O QUE MELHORAR.\n\n=== QUESTÃO (${d.materia}, ${T.nome}, ${T.max} pontos) ===\n${d.enunciado}\n\n${d.padrao&&!soOrto?'=== PADRÃO DE RESPOSTA DA BANCA ===\n'+d.padrao+'\n\n':''}=== MINHA RESPOSTA ===\n${txt}\n\n=== OBRIGATÓRIO NO FINAL ===\nNo FINAL da sua resposta, depois de tudo, escreva EXATAMENTE este bloco, trocando só os números (use vírgula ou ponto nos decimais, sem texto extra dentro do bloco). Eu vou copiar esse bloco para o meu site de estudos:\n\n#NOTA-CACD\n${soOrto?'ERROS: (número de erros de linguagem)':'NOTA: (nota final)\nMAXIMO: '+T.max+'\nCONTEUDO: (nota de conteúdo, de '+(T.cont||T.max)+')'+(T.ling?'\nLINGUA: (nota de língua, de '+T.cgpl+')':'')+'\nERROS: (número de erros de linguagem)'}\n#FIM`;
 mostraPrompt(p)}
function mostraPrompt(p){res.innerHTML=`<div class="card" style="margin-top:12px"><b>Texto pronto para colar na IA</b><textarea id="pr" class="rasc" style="height:240px" readonly>${esc(p)}</textarea><div class="bar" style="margin-top:8px"><button class="b p" onclick="copiaPrompt(this)">📋 Copiar</button><span class="sub" style="margin:0">${p.length} caracteres</span></div></div>`;document.getElementById('pr').scrollIntoView({behavior:'smooth',block:'nearest'})}
function copiaPrompt(b){const t=document.getElementById('pr');t.focus();t.select();try{t.setSelectionRange(0,t.value.length)}catch(e){}let ok=false;try{ok=document.execCommand('copy')}catch(e){}
 if(ok){b.textContent='✔ Copiado'}else if(navigator.clipboard){navigator.clipboard.writeText(t.value).then(()=>b.textContent='✔ Copiado',()=>b.textContent='Selecione tudo e aperte Ctrl+C')}else{b.textContent='Selecione tudo e aperte Ctrl+C'}}
/* ---------- agenda ---------- */
const DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
function agenda(){const dow=new Date().getDay();
 app.innerHTML=`<h1>Agenda de estudo</h1>
 <div class="card"><div class="bar"><select id="ad">${DIAS.map((d,i)=>`<option value="${i}" ${i==dow?'selected':''}>${d}</option>`).join('')}</select><input id="ah" type="time" value="08:00"><select id="am">${MAT.map(m=>`<option>${m}</option>`).join('')}<option>Revisão de flashcards</option><option>Discursiva</option><option>Simulado</option></select>
 <label class="ag-n" title="meta de itens">Meta<input id="an" type="number" min="0" value="20" inputmode="numeric" aria-label="Meta de itens">itens</label><button class="b p" onclick="(S.agenda[ad.value]=S.agenda[ad.value]||[]).push({h:ah.value,m:am.value,n:+an.value,ok:false});S.agenda[ad.value].sort((a,b)=>a.h.localeCompare(b.h));save();render()">Adicionar bloco</button></div></div>
 <div class="grid days7" style="margin-top:14px">${DIAS.map((d,i)=>`<div class="card day" style="${i==dow?'border-color:var(--gold)':''}"><b>${d}</b>${(S.agenda[i]||[]).map((b,j)=>`<div class="blk ${b.ok?'done':''}"><span onclick="S.agenda[${i}][${j}].ok=!S.agenda[${i}][${j}].ok;save();render()" style="cursor:pointer" title="marcar como feito">${esc(b.h)} ${esc(b.m)}${b.n?' · '+b.n:''}</span><button onclick="S.agenda[${i}].splice(${j},1);save();render()" title="remover">✕</button></div>`).join('')||'<p class="sub" style="font-size:13px">Livre</p>'}</div>`).join('')}</div>
 <p class="sub" style="margin-top:10px"><a href="#" onclick="for(const k in S.agenda)S.agenda[k].forEach(b=>b.ok=false);save();render();return false">Desmarcar tudo (nova semana)</a></p>`}

/* ---------- trilha ---------- */
function trilha(){app.innerHTML=`<h1>Trilha</h1>
 ${MAT.map(m=>{const L=Q.filter(q=>q.materia===m),s=stats(L),r=L.filter(q=>S.resp[q.id]).length;return `<div class="card" style="margin-bottom:12px"><div class="bar" style="margin:0 0 8px"><b style="flex:1">${m}</b><span class="sub" style="margin:0">${r}/${L.length} respondidos · acerto ${s.tot?pct(s.taxa):'–'}</span></div>
 <div class="meter" style="height:10px"><i style="width:${pct(r/L.length)}"></i></div><div class="chips" style="margin-top:10px">${ANOS.map(a=>{const E=L.filter(q=>q.ano==a);if(!E.length)return'';const rr=E.filter(q=>S.resp[q.id]).length,done=rr===E.length;
  return `<span class="chip ${done?'on':''}" onclick="go('questoes',{mat:'${m}',ano:'${a}'})">${done?'✔ ':''}CACD ${a} · ${rr}/${E.length}</span>`}).join('')}</div></div>`}).join('')}`}

/* ---------- desempenho ---------- */
function barH(rows){return `<div class="bh">${rows.map(r=>{const v=Math.max(0,Math.min(1,r.v||0));return `<div class="bh-l">${r.l}</div><div class="bh-m"><i class="${r.v>=.7?'a':r.v>=.5?'g':'r'}" style="width:${(v*100).toFixed(1)}%"></i></div><div class="bh-v">${r.t}</div>`}).join('')}</div>`}
function desempenho(){const rows=MAT.map(m=>{const L=Q.filter(q=>q.materia===m),s=stats(L);return{m,n:L.length,...s}});
 app.innerHTML=`<h1>Desempenho</h1>
 <div class="g2"><div class="card"><b>Acerto por matéria</b>${barH(rows.map(r=>({l:r.m,v:r.taxa,t:r.tot?pct(r.taxa):'–'})))}</div><div class="card"><b>Últimos 30 dias</b>${chartDias()}</div></div>
 <h2>Detalhe por matéria</h2><table><tr><th>Matéria</th><th>Respondidos</th><th>Certos</th><th>Errados</th><th>Acerto</th><th>Nota líquida</th></tr>
 ${rows.map(r=>`<tr><td>${r.m}</td><td>${r.tot} / ${r.n}</td><td>${r.c}</td><td>${r.e}</td><td>${r.tot?pct(r.taxa):'–'}</td><td><b>${fmt(r.nota)}</b></td></tr>`).join('')}</table>
 <h2>Por prova</h2><table><tr><th>Prova</th><th>Respondidos</th><th>Acerto</th><th>Nota líquida</th></tr>${ANOS.flatMap(a=>['manhã','tarde'].map(t=>{const L=Q.filter(q=>q.ano==a&&q.turno===t),s=stats(L);return`<tr><td>CACD ${a} · ${t}</td><td>${s.tot} / ${L.length}</td><td>${s.tot?pct(s.taxa):'–'}</td><td>${fmt(s.nota)}</td></tr>`})).join('')}</table>`}

/* ---------- mapa de calor ---------- */
const STOP=new Set('a o e de da do das dos que em no na nos nas um uma para por com como se ao à às os as é foi ser são mais mas ou entre sobre pelo pela pelos pelas sua seu suas seus não também já tal qual quando onde este esta esse essa isso texto julgue itens item seguir acerca respeito relação the of and to in a is that for as on with by be it its are from this an was which at or not has have were their his her they these can between been more than also into such other only most would there when after over correctly correct inferred according seguinte seguintes nesse nessa desse dessa dele dela cada sendo sido tem ter têm pode podem foram era eram assim mesmo mesma ainda bem vez período parágrafo primeiro segundo terceiro último trecho emprego sentido'.split(' '));
function termos(L,n){const c={};for(const q of L)for(const w of q.t.toLowerCase().normalize('NFC').match(/[a-záéíóúâêôãõçà\-]{5,}/g)||[]){if(!STOP.has(w))c[w]=(c[w]||0)+1}return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,n)}
function mapa(){const sel=F.mat||MAT[0];const cor=(v,max)=>`background:rgba(31,107,79,${(0.08+0.75*v/max).toFixed(2)});color:${v/max>.55?'#fff':'inherit'}`;
 const cnt=(m,a)=>Q.filter(q=>q.materia===m&&q.ano==a).length,mx=Math.max(...MAT.flatMap(m=>ANOS.map(a=>cnt(m,a))));
 const ac=(m,a)=>{const s=stats(Q.filter(q=>q.materia===m&&q.ano==a));return s.tot?s.taxa:null};
 app.innerHTML=`<h1>Mapa de calor</h1>
 <div class="g2"><div><b>Itens por matéria e ano</b><table class="heat" style="margin-top:8px"><tr><th>Matéria</th>${ANOS.map(a=>`<th style="text-align:center">${a}</th>`).join('')}</tr>${MAT.map(m=>`<tr><td>${m}</td>${ANOS.map(a=>{const v=cnt(m,a);return`<td style="${cor(v,mx)}">${v}</td>`}).join('')}</tr>`).join('')}</table></div>
 <div><b>Seu acerto por matéria e ano</b><table class="heat" style="margin-top:8px"><tr><th>Matéria</th>${ANOS.map(a=>`<th style="text-align:center">${a}</th>`).join('')}</tr>${MAT.map(m=>`<tr><td>${m}</td>${ANOS.map(a=>{const v=ac(m,a);return v==null?'<td style="color:var(--mut)">–</td>':`<td style="background:${v>=.7?'var(--okb)':v>=.5?'var(--warnb)':'var(--badb)'}">${pct(v)}</td>`}).join('')}</tr>`).join('')}</table></div></div>
 <h2>Termos que mais aparecem nos itens</h2><div class="bar"><select onchange="F.mat=this.value;render()">${MAT.map(m=>opt(m,m,sel)).join('')}</select></div>
 <div class="card"><div class="chips">${termos(Q.filter(q=>q.materia===sel),40).map(([w,n])=>`<span class="chip" style="font-size:${12+Math.min(8,n)}px" onclick="go('questoes',{mat:'${sel}',busca:'${w}'})">${w} <b>${n}</b></span>`).join('')}</div></div>`}


/* ---------- aulas baixadas ---------- */
let AC=null,AQ='';
const aUrl=(p,n)=>encodeURI(p+'/'+n);
const aTipo=n=>/\.mp4$/i.test(n)?'🎬':/\.pdf$/i.test(n)?'📄':'📎';
function aulas(){const A=D.aulas||[];
 if(AC!==null&&A[AC]){const c=A[AC],q=AQ.toLowerCase(),L=c.arqs.map((a,i)=>[a,i]).filter(([a])=>a.n.toLowerCase().includes(q));
  const vids=c.arqs.filter(a=>/\.mp4$/i.test(a.n)),feitas=vids.filter(a=>S.aulaOk[c.pasta+'/'+a.n]).length;
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button><b>${esc(c.nome)}</b><span class="pill">${feitas}/${vids.length} vídeos assistidos</span></div>
  <div class="bar" style="margin-top:8px"><input id="aq" placeholder="Buscar aula..." value="${esc(AQ)}" oninput="AQ=this.value;aulas();document.getElementById('aq').focus()" style="width:280px"></div>
  <div id="ply"></div><div class="card" style="margin-top:10px"><table>${L.map(([a])=>{const k=c.pasta+'/'+a.n,v=/\.mp4$/i.test(a.n);return`<tr><td>${aTipo(a.n)}</td><td>${v?`<a href="#" onclick="tocar(${AC},'${esc(a.n).replace(/'/g,"\\'")}');return false">${esc(a.n)}</a>${(r=>r?` <span class="sub">⏱ ${__vtHm(r.t)}</span>`:'')(window.__vtGet&&__vtGet(k))}`:`<a href="${aUrl(c.pasta,a.n)}" target="_blank">${esc(a.n)}</a>`}</td><td>${a.s} MB</td><td>${v?`<label><input type="checkbox" ${S.aulaOk[k]?'checked':''} onchange="if(!__okMarca(this.checked,this))return;S.aulaOk['${k.replace(/'/g,"\\'")}']=this.checked;save();aulas()"> visto</label>`:''}</td></tr>`}).join('')}</table></div>`;return}
 app.innerHTML=`<h1>Minhas aulas</h1>
 <div class="grid">${A.map((c,i)=>{const v=c.arqs.filter(a=>/\.mp4$/i.test(a.n)),f=v.filter(a=>S.aulaOk[c.pasta+'/'+a.n]).length,p=c.arqs.length-v.length;return`<div class="card" style="cursor:pointer" onclick="AC=${i};AQ='';render()"><b>${esc(c.nome)}</b><div class="sub" style="margin:6px 0">${v.length} vídeos · ${p} outros arquivos</div><div class="sub" style="margin:0">${f}/${v.length} assistidos</div></div>`}).join('')}</div>`}
function tocar(i,n){const c=D.aulas[i];document.getElementById('ply').innerHTML=`<div class="card" style="margin-top:10px"><b>${esc(n)}</b><video controls autoplay data-vk="${esc(c.pasta+'/'+n)}" style="width:100%;margin-top:8px;max-height:70vh" src="${aUrl(c.pasta,n)}"></video></div>`;window.scrollTo(0,0)}
/* ---------- provas e backup ---------- */
function provas(){app.innerHTML=`<h1>Provas em PDF</h1>
 ${Object.keys(D.provas).sort().reverse().map(a=>`<h2>CACD ${a}</h2><table><tr><th>Fase</th><th>Arquivo</th></tr>${D.provas[a].map(([f,t,h])=>`<tr><td>${f}</td><td><a href="https://rebliug.github.io/itinerario-cacd-arquivos/${encodeURI(h)}" target="_blank">${t}</a></td></tr>`).join('')}</table>`).join('')}`}
function backup(){app.innerHTML=`<h1>Backup do progresso</h1>
 <div class="card"><div class="bar"><button class="b p" onclick="baixar()">Salvar backup</button><label class="b" style="cursor:pointer">Restaurar backup<input type="file" accept=".json" style="display:none" onchange="restaura(this.files[0])"></label></div>
 <p class="sub" style="margin:0">CACD ${Object.keys(S.resp).length} respondidas · Enem e Encceja ${Object.keys(S.er||{}).length} · CPA Bahia ${Object.keys(S.cpa||{}).length} · Simulado Solidário ${Object.keys(S.ssol||{}).length} · ${S.sims.length} simulados · ${Object.keys(S.fc).length} flashcards revisados.</p></div>`}
function baixar(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='backup-cacd-'+hoje()+'.json';a.click()}
function restaura(f){if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o.resp)throw 0;if(confirm('Substituir o progresso atual pelo do arquivo?')){S=o;for(const k in DEF)if(S[k]==null)S[k]=DEF[k];save();side();render()}}catch(e){alert('Arquivo de backup inválido.')}};r.readAsText(f)}

try{
/* Busca que perdoa erro de digitação, usada em todas as pesquisas do site.
   1) procura as palavras como foram escritas (sem ligar para acento, maiúscula e ordem);
   2) se não achar, troca cada palavra pela mais parecida que existe naquela lista. Trocas comuns custam menos: s/ç/z/x/ss, i/e, o/u, g/j, m/n, h mudo, letra dobrada, letra vizinha no teclado.
   __fz.acha(lista, textoDoItem, digitado) devolve null (nada digitado) ou {m: Map(item → custo), ap: foi aproximado?, ws: palavras para destacar} */
(function(){
const nk=s=>String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),limpo=s=>nk(s).replace(/[^a-z0-9]+/g,' ').trim();
const VZ=new Set('a o e as os de da do das dos em no na nos nas um uma para por com que ao aos'.split(' ')),palavras=q=>{const w=limpo(q).split(' ').filter(Boolean),u=w.filter(x=>!VZ.has(x));return u.length?u:w};
/* ---------- custo de trocar uma letra pela outra ---------- */
const A=26,SUB=new Float32Array(A*A).fill(1),ix=c=>c.charCodeAt(0)-97;
const par=(a,b,v)=>{const i=ix(a),j=ix(b);SUB[i*A+j]=Math.min(SUB[i*A+j],v);SUB[j*A+i]=Math.min(SUB[j*A+i],v)};
for(const l of['qwertyuiop','asdfghjkl','zxcvbnm'])for(let i=1;i<l.length;i++)par(l[i-1],l[i],.8);for(const[a,b]of['qaz','wsx','edc','rfv','tgb','yhn','ujm','ik','ol'].flatMap(l=>[[l[0],l[1]],[l[1],l[2]]]))if(a&&b)par(a,b,.8);
for(const g of['sczx','eiy','ou','gj','mn','kqc','vwb','lu'])for(const a of g)for(const b of g)if(a!==b)par(a,b,.5);for(let i=0;i<A;i++)SUB[i*A+i]=0;
/* letras parecidas contam como a mesma nesta conferência rápida, que descarta quase tudo antes da conta demorada */
const CL='a:0 b:1 c:2 s:2 z:2 x:2 k:2 q:2 d:3 e:4 i:4 y:4 f:5 g:6 j:6 h:7 l:8 u:8 o:8 m:9 n:9 p:10 r:11 t:12 v:1 w:1'.split(' ').reduce((o,t)=>(o[ix(t)]=1<<+t.slice(2),o),new Int32Array(A)),mapa=w=>{let m=0;for(let i=0;i<w.length;i++){const c=w.charCodeAt(i)-97;if(c>=0&&c<26&&c!==7)m|=CL[c]}return m},bits=n=>{let c=0;while(n){n&=n-1;c++}return c};
const lim=n=>n<3?0:n===3?.5:n<6?1:n<8?1.5:n<11?2:2.6,num=w=>/\d/.test(w);
/* distância entre a palavra digitada e a palavra da lista; se a digitada for só o começo, também vale */
const LN=[new Float32Array(40),new Float32Array(40),new Float32Array(40)];
function custo(w,t,mx){const n=w.length,m=Math.min(t.length,n+4);if(n>36||t.length>38)return 9;let[p2,p,c]=LN;p[0]=0;const ins=j=>t.charCodeAt(j)===104||j&&t[j]===t[j-1]?.4:1,del=i=>w.charCodeAt(i)===104||i&&w[i]===w[i-1]?.4:1;for(let j=1;j<=m;j++)p[j]=p[j-1]+ins(j-1);
 for(let i=1;i<=n;i++){const a=w.charCodeAt(i-1)-97;c[0]=p[0]+del(i-1);let me=c[0];for(let j=1;j<=m;j++){const b=t.charCodeAt(j-1)-97;let v=p[j-1]+(a===b?0:a>=0&&a<26&&b>=0&&b<26?SUB[a*A+b]:1);if(p[j]+del(i-1)<v)v=p[j]+del(i-1);if(c[j-1]+ins(j-1)<v)v=c[j-1]+ins(j-1);if(i>1&&j>1&&w[i-1]===t[j-2]&&w[i-2]===t[j-1]&&p2[j-2]+.6<v)v=p2[j-2]+.6;c[j]=v;if(v<me)me=v}if(me>mx)return 9;const z=p2;p2=p;p=c;c=z}
 let r=t.length<=m?p[t.length]:9;if(n>=5)for(let j=n-2;j<=m;j++)if(j>0&&p[j]+.35<r)r=p[j]+.35;return r}
/* singular, plural e terminações próximas */
const raiz=w=>w.length<5?w:w.replace(/(oes|aes|aos)$/,'ao').replace(/ns$/,'m').replace(/([aeo])is$/,'$1l').replace(/(r|z|s)es$/,'$1').replace(/s$/,'');
/* ---------- vocabulário de cada lista, montado uma vez ---------- */
const TX=new WeakMap(),VC=new WeakMap(),UL=new WeakMap();
const textos=(L,f,v)=>{let o=TX.get(L);if(!o||o.f!==f||o.n!==L.length||o.v!==v){o={f,v,n:L.length,t:L.map(x=>' '+limpo(f(x))+' ')};TX.set(L,o);VC.delete(L)}return o.t};
const vocab=(L,T)=>{let v=VC.get(L);if(!v){const s=new Set();for(const t of T)for(const w of t.split(' '))if(w.length>2)s.add(w);v=[...s].map(w=>[w,mapa(w),raiz(w)]);VC.set(L,v)}return v};
/* palavras da lista parecidas com a digitada: [palavra, custo] */
function parecidas(w,V){const mx=lim(w.length);if(!mx||num(w))return[];const mw=mapa(w),r=raiz(w),o=[];for(const[t,mt,rt]of V){if(t.length<w.length-3)continue;if(rt===r&&t!==w){o.push([t,.1]);continue}if(bits(mw&~mt)>mx||num(t))continue;const c=custo(w,t,mx);if(c<=mx)o.push([t,c])}return o.sort((a,b)=>a[1]-b[1]||a[0].length-b[0].length).slice(0,40)}
/* "riobranco" → rio + branco */
function separa(w,V){if(w.length<7||num(w))return null;const S=V.s||(V.s=new Set(V.map(v=>v[0])));for(let i=3;i<=w.length-3;i++)if(S.has(w.slice(0,i))&&S.has(w.slice(i)))return[w.slice(0,i),w.slice(i)];return null}
function acha(L,f,q,o){o=o||{};let w=palavras(q);if(!w.length||w.join('').length<(o.min||1))return null;const k=w.join(' ')+'|'+(o.exato?1:0),u=UL.get(L);if(u&&u.f===f&&u.k===k&&u.n===L.length&&u.v===o.v)return u.r;const T=textos(L,f,o.v),m=new Map();let r;
 L.forEach((x,i)=>{const t=T[i];if(w.every(p=>t.includes(p)))m.set(x,0)});
 if(m.size||o.exato)r={m,ap:false,ws:w,top:w};
 else{const V=vocab(L,T);w=w.flatMap(p=>T.some(t=>t.includes(p))||(parecidas(p,V)[0]||[0,9])[1]<=1?[p]:separa(p,V)||[p]);const C=w.map(p=>parecidas(p,V)),US=new Map();
  for(const falta of w.length>3?[0,1,2]:w.length===3?[0,1]:[0]){L.forEach((x,i)=>{const t=T[i];let c=0,z=0;const us=[];for(let j=0;j<w.length;j++){if(t.includes(w[j])){us.push(w[j]);continue}const g=C[j].find(g=>t.includes(' '+g[0]+' '));if(g){c+=g[1];us.push(g[0])}else if(++z>falta)return}m.set(x,c+z*1.5);US.set(x,us)});if(m.size)break}
  /* duas palavras e nenhum item com as duas ("convenção de viena" numa lista que só diz "Viena 1969"): fica a mais rara, se ela apontar para poucos */
  if(!m.size&&w.length===2){let b=null;for(let j=0;j<2;j++){const o=new Map();L.forEach((x,i)=>{const t=T[i],g=t.includes(w[j])?[w[j],0]:C[j].find(g=>g[1]<=.6&&t.includes(' '+g[0]+' '));if(g)o.set(x,g)});if(o.size&&w[j].length>3&&(!b||o.size<b.size))b=o}if(b&&b.size<=Math.max(12,L.length*.05))for(const[x,g]of b){m.set(x,1.5+g[1]);US.set(x,[g[0]])}}
  /* fica só com o que chegou perto do melhor */
  let top=[];if(m.size){let b=1e9;for(const[x,c]of m)if(c<b){b=c;top=US.get(x)}const fg=w.length>1?.6:.35;for(const[x,c]of m)if(c>b+fg)m.delete(x)}
  r={m,ap:true,ws:[...new Set([...m.keys()].flatMap(x=>US.get(x)))],top}}
 UL.set(L,{f,k,n:L.length,v:o.v,r});return r}
/* a palavra que a lista tem, no lugar da digitada: “abolissao” → “abolição” */
const dica=(L,f,q,o)=>{const r=acha(L,f,q,o);if(!r||!r.ap||!r.m.size)return'';let x=null,b=1e9;for(const[k,c]of r.m)if(c<b){b=c;x=k}return original(r.top,f(x)).join(' ')};
/* filtra e, se foi aproximado, põe o mais parecido primeiro */
const filtra=(L,f,q,v)=>{const r=acha(L,f,q,v);if(!r)return L;const o=L.filter(x=>r.m.has(x));return r.ap?o.map((x,i)=>[x,i]).sort((a,b)=>r.m.get(a[0])-r.m.get(b[0])||a[1]-b[1]).map(x=>x[0]):o};
/* o texto como ele aparece na lista, com acento, para "Resultados para …" */
const original=(ws,txt)=>{const t=String(txt||''),n=nk(t);if(n.length!==t.length)return ws;return ws.map(w=>{const i=(' '+n.replace(/[^a-z0-9]/g,' ')+' ').indexOf(' '+w);return i<0?w:t.slice(i,i+w.length).toLowerCase()})};
window.__fz={nk,limpo,palavras,custo,acha,filtra,original,dica};
})();
}catch(e){__falha('aprox',e)}

try{
/* Módulo Enem: banco de questões + Teste de nota (CACD ou Enem) */
(function(){
const EQ=(window.ENEM&&window.ENEM.q)||[],EC=window.ENEM_C||{};
const eById=Object.fromEntries(EQ.map(q=>[q.id,q]));
S.er=S.er||{};S.etests=S.etests||[];S.eview=S.eview||{};S.esim=S.esim||null;
const AREAS=['Linguagens','Ciências Humanas','Ciências da Natureza','Matemática'];
const LET=['A','B','C','D','E'];
const IMG=q=>'https://rebliug.github.io/itinerario-cacd-arquivos/enem/img/'+q.img;
const EF={pv:'',area:'',st:'',pg:0,lang:'en'};
let ETICK=null,EMAPA=false;
const view=q=>S.eview[q.id]||((q.fig||!q.altok)?'img':'txt');
const nome=q=>q.prova==='Encceja'?`Encceja ${q.ano} · Ensino Médio`:`Enem ${q.ano} · ${q.dia}º dia`;
const LETS=q=>LET.slice(0,q.na||5),pvk=q=>(q.prova||'Enem')+'|'+q.ano;
const PVSall=[...new Set(EQ.map(pvk))].sort((a,b)=>{const[pa,ya]=a.split('|'),[pb,yb]=b.split('|');return pa===pb?yb-ya:(pa==='Enem'?-1:1)}).map(k=>{const[p,a]=k.split('|');return[k,p==='Encceja'?`Encceja ${a} (ensino médio)`:`Enem ${a}`]});
const PVSf=()=>PVSall.filter(([k])=>!window.fonteOk||fonteOk(k.split('|')[0].toLowerCase()));
const ORDX=['Ciências da Natureza','Matemática','Linguagens','Ciências Humanas'];
const ref=q=>`questão ${q.n}${q.n<=5&&q.dia==1?(q.lang==='es'?' (espanhol)':' (inglês)'):''}`;
const exTxt=q=>{const x=EC[q.id];return x?String(typeof x==='string'?x:x.c).replace(/^Gabarito [A-EX]\.\s*/,''):''};
const est=(q,l,r,mostra)=>mostra&&q.g!=='X'?(l===q.g?'ok':l===r?'bad':''):(l===r?'sel':'');

/* ---------- estilo do módulo ---------- */
if(!document.getElementById('eqcss')){const s=document.createElement('style');s.id='eqcss';s.textContent=`
.eq{padding:18px 22px}
.eq-hd{display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap;font-size:13px;color:var(--mut);margin-bottom:14px}
.eq-sp{flex:1}
.eq-tog{font:inherit;font-size:13px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:20px;padding:5px 13px;cursor:pointer;transition:border-color .15s,color .15s}
.eq-tog:hover{border-color:var(--acc);color:var(--acc)}
.eq-body{display:flex;gap:26px;align-items:flex-start}
.eq-main{flex:0 1 auto;min-width:0;max-width:640px}
.eq-side{flex:1 1 280px;min-width:260px;position:sticky;top:16px;display:flex;flex-direction:column;gap:12px}
.eq.wide .eq-body,.eq.txt .eq-body{flex-direction:column;gap:14px}
.eq.wide .eq-main{max-width:100%}.eq.txt .eq-main{max-width:780px}
.eq.wide .eq-side,.eq.txt .eq-side{position:static;width:100%;min-width:0;max-width:780px}
.eq-img{display:block;width:540px;max-width:100%;height:auto;border:1px solid var(--line);border-radius:10px;background:#fff;cursor:zoom-in}
.eq.wide .eq-img{width:auto}
.eq-txt{white-space:pre-wrap;font-size:16px;line-height:1.7}
.eq-alts{display:flex;flex-direction:column;gap:8px;margin:16px 0 8px}
.eq-alt{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;font:inherit;font-size:15px;line-height:1.5;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 14px;cursor:pointer;transition:border-color .15s,background .15s}
.eq-alt:hover:not(:disabled){border-color:var(--acc)}
.eq-alt:disabled{cursor:default}
.eq-alt .l{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:13px;border:1.5px solid var(--line);margin-top:-2px}
.eq-nota{font-size:12px;color:var(--mut);margin-top:6px}
.eq-lbl{font-size:13px;font-weight:600;color:var(--mut)}
.eq-letras{display:flex;gap:8px;flex-wrap:wrap}
.eq-letras button{width:46px;height:46px;border-radius:50%;font:600 17px/1 var(--num,inherit);border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;transition:border-color .15s,color .15s,background .15s}
.eq-letras button:hover:not(:disabled){border-color:var(--acc);color:var(--acc)}
.eq-letras button:disabled{cursor:default}
.eq-letras button.sel,.eq-alt.sel .l{background:var(--acc);border-color:var(--acc);color:#fff}
.eq-alt.sel{border-color:var(--acc);background:var(--acc2)}
.eq-letras button.ok,.eq-alt.ok .l{background:var(--ok);border-color:var(--ok);color:#fff}
.eq-alt.ok{border-color:var(--ok);background:var(--okb)}
.eq-letras button.bad,.eq-alt.bad .l{background:var(--bad);border-color:var(--bad);color:#fff}
.eq-alt.bad{border-color:var(--bad);background:var(--badb)}
.eq-link{align-self:flex-start;border:0;background:none;color:var(--mut);font:inherit;font-size:13px;cursor:pointer;padding:0;text-decoration:underline}
.eq-link:hover{color:var(--acc)}
.eq-fb{border-radius:12px;padding:12px 16px;font-size:14.5px;line-height:1.6;border-left:4px solid var(--line)}
.eq-fb.ok{background:var(--okb);border-left-color:var(--ok)}
.eq-fb.bad{background:var(--badb);border-left-color:var(--bad)}
.eq-fb.nul{background:var(--warnb);border-left-color:var(--warn)}
.eq-fb .res{font-weight:700;font-size:15px}
.eq-fb .eq-lbl{margin:10px 0 3px}
.eq-fb .ex{white-space:pre-wrap}
.eq-prog{display:flex;align-items:center;gap:6px 12px;flex-wrap:wrap;margin-top:14px;color:var(--mut);font-size:14px}
.eq-prog b{color:var(--ink)}
.eq-mapa{display:none;flex-wrap:wrap;gap:6px;margin-top:10px;max-height:150px;overflow:auto}
.eq-mapa.on{display:flex}
.eq-mapa button{width:40px;height:30px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:12.5px;cursor:pointer}
.eq-mapa button:hover{border-color:var(--acc)}
.eq-mapa button.on{background:var(--acc);border-color:var(--acc);color:#fff}
#ezoom{position:fixed;inset:0;background:rgba(8,14,11,.86);z-index:1000;display:none;overflow:auto;padding:28px 16px;cursor:zoom-out}
#ezoom.on{display:block}
#ezoom img{display:block;margin:0 auto;max-width:96vw;height:auto;background:#fff;border-radius:8px;box-shadow:0 10px 40px #0008}
#ezoom span{display:block;text-align:center;color:#cfe0d6;font-size:13px;margin-top:12px}
.eq .sel{outline:none}
@media (prefers-color-scheme:dark){:root:not([data-tema=claro]) .eq-letras button.sel,:root:not([data-tema=claro]) .eq-letras button.ok,:root:not([data-tema=claro]) .eq-letras button.bad,:root:not([data-tema=claro]) .eq-alt.sel .l,:root:not([data-tema=claro]) .eq-alt.ok .l,:root:not([data-tema=claro]) .eq-alt.bad .l,:root:not([data-tema=claro]) .eq-mapa button.on{color:#0f1512}}:root[data-tema=escuro] .eq-letras button.sel,:root[data-tema=escuro] .eq-letras button.ok,:root[data-tema=escuro] .eq-letras button.bad,:root[data-tema=escuro] .eq-alt.sel .l,:root[data-tema=escuro] .eq-alt.ok .l,:root[data-tema=escuro] .eq-alt.bad .l,:root[data-tema=escuro] .eq-mapa button.on{color:#0f1512}
@media(max-width:1050px){.eq-body{flex-direction:column}.eq-side{position:static;width:100%;min-width:0}.eq-main{max-width:100%}}
`;document.head.appendChild(s)}

/* ---------- cartão de questão ---------- */
function eFb(q,r){const t=exTxt(q);
 const ex=`<div class="eq-lbl">Explicação</div><div class="ex">${t?esc(t):'<span style="color:var(--mut)">Ainda não escrita para esta questão.</span>'}</div>`;
 let c,h;
 if(q.g==='X'){c='nul';h='⚠️ Questão anulada pelo Inep (não conta ponto)'}
 else if(!r){c='nul';h=`Em branco · gabarito ${q.g}`}
 else if(r===q.g){c='ok';h=`✔ Você acertou · gabarito ${q.g}`}
 else{c='bad';h=`✘ Você marcou ${r} · gabarito ${q.g}`}
 return `<div class="eq-fb ${c}"><div class="res">${h}</div>${ex}</div>`}
function eCard(q,modo){
 const r=modo==='teste'?(S.esim&&S.esim.r[q.id]):modo==='rev'?(window.EREV&&window.EREV[q.id]):(S.er[q.id]&&S.er[q.id].r);
 const mostra=modo==='rev'||(modo==='banco'&&!!r),dis=modo==='rev',v=view(q);
 const sc=q.s||1,dw=q.w?Math.round(q.w/sc):0,dh=q.h?Math.round(q.h/sc):0,clic=v==='txt'&&q.altok,cls=v==='txt'?'txt':(dw>600?'wide':'');
 let main;
 if(v==='img')main=`<img class="eq-img" src="${IMG(q)}" ${dw?`width="${dw}" height="${dh}"`:''} alt="${esc(nome(q))}, ${ref(q)}" loading="lazy" title="Clique para ampliar" onclick="eZoom(this.src,${sc})">`;
 else main=`<div class="eq-txt">${esc(q.t)}</div>`+(q.altok?`<div class="eq-alts">${LETS(q).map(l=>`<button class="eq-alt ${est(q,l,r,mostra)}" ${dis?'disabled':''} onclick="eResp('${q.id}','${l}')"><span class="l">${l}</span><span>${esc(q.alt[l])}</span></button>`).join('')}</div>`:`<div class="fb nul" style="margin:12px 0">As alternativas desta questão só aparecem direito na imagem. Use o botão 🖼️ Ver imagem.</div>`)+``;
 const letras=clic?'':`<div class="eq-lbl">${modo==='banco'&&!r?'Responda':'Sua resposta'}</div><div class="eq-letras">${LETS(q).map(l=>`<button class="${est(q,l,r,mostra)}" ${dis?'disabled':''} aria-label="Alternativa ${l}" onclick="eResp('${q.id}','${l}')">${l}</button>`).join('')}</div>`;
 const limpa=r&&!dis?`<button class="eq-link" onclick="eLimpa('${q.id}')">↺ Limpar resposta</button>`:'';
 const side=letras||limpa||mostra?`<div class="eq-side">${letras}${limpa}${mostra?eFb(q,r):''}</div>`:'';
 return `<div class="q eq ${cls}" id="eq${q.id}" data-modo="${modo}"><div class="eq-hd"><span class="tag">${q.area}</span><span>${nome(q)} · ${ref(q)}</span><span class="eq-sp"></span><button class="eq-tog" onclick="eAlterna('${q.id}')">${v==='img'?'📝 Ver como texto':'🖼️ Ver imagem'}</button></div><div class="eq-body"><div class="eq-main">${main}</div>${side}</div></div>`}
function eCont(){const T=S.esim;if(!T)return;const n=Object.keys(T.r).length,c=document.getElementById('ecnt'),m=document.getElementById('emet');
 if(c)c.textContent=`${n} de ${T.ids.length} respondidas`;if(m)m.style.width=(n/Math.max(1,T.ids.length)*100)+'%'}
const eMapaBtn=id=>{const b=document.querySelector('#emapa [data-id="'+id+'"]');if(b)b.classList.toggle('on',!!(S.esim&&S.esim.r[id]))};
window.eAlterna=id=>{const q=eById[id];S.eview[id]=view(q)==='img'?'txt':'img';save();const el=document.getElementById('eq'+id);if(el)el.outerHTML=eCard(q,el.dataset.modo)};
window.eResp=(id,l)=>{const q=eById[id],el=document.getElementById('eq'+id),modo=el?el.dataset.modo:'banco';if(!el)return;
 if(modo==='teste'){if(S.esim.r[id]===l)delete S.esim.r[id];else S.esim.r[id]=l;save();el.outerHTML=eCard(q,'teste');eCont();eMapaBtn(id);return}
 if(modo==='rev')return;
 window.PIN.add(id);S.er[id]={r:l,ok:q.g==='X'?null:l===q.g,t:Date.now(),n:(S.er[id]?.n||0)+1};if(!S.dias.includes(hoje()))S.dias.push(hoje());save();el.outerHTML=eCard(q,'banco')};
window.eLimpa=id=>{const el=document.getElementById('eq'+id),q=eById[id];if(el&&el.dataset.modo==='teste'){delete S.esim.r[id];save();el.outerHTML=eCard(q,'teste');eCont();eMapaBtn(id)}else{delete S.er[id];save();el.outerHTML=eCard(q,'banco')}};
window.eZoom=(src,s)=>{let z=document.getElementById('ezoom');
 if(!z){z=document.createElement('div');z.id='ezoom';z.onclick=()=>z.classList.remove('on');document.body.appendChild(z);document.addEventListener('keydown',e=>{if(e.key==='Escape')z.classList.remove('on')})}
 z.innerHTML=`<img src="${src}" alt="Questão ampliada" onload="this.style.width=Math.min(this.naturalWidth*${2/(s||1)},innerWidth*.96)+'px'"><span>Clique em qualquer lugar ou aperte Esc para fechar</span>`;z.classList.add('on')};

/* a questão pronta para a página de revisão (imagem quando o texto não basta) */
window.__eVer=q=>{const img=view(q)==='img'||!q.altok,ex=exTxt(q);return{t:img?`<img src="${IMG(q)}" alt="${esc(nome(q))}, ${ref(q)}" style="cursor:zoom-in" onclick="eZoom(this.src,${q.s||1})">`:`<div style="white-space:pre-wrap">${esc(q.t)}</div>`,al:LETS(q).map(l=>img?'Alternativa '+l:esc(q.alt[l])),ex:ex?`<div style="white-space:pre-wrap">${esc(ex)}</div>`:''}};

/* ---------- banco ---------- */
const NOMEP=()=>{const a=fonteOk('enem'),b=fonteOk('encceja');return a&&b?'Enem e Encceja':a?'Enem':'Encceja'};
const NQ=()=>EQ.filter(q=>fonteOk((q.prova||'Enem').toLowerCase())).length;
const DET=()=>{const a=fonteOk('enem'),b=fonteOk('encceja');if(!(a&&b))return'';const nX=EQ.filter(q=>q.prova==='Encceja').length;return`: ${EQ.length-nX} do Enem e ${nX} do Encceja`};
function eFiltra(){return EQ.filter(q=>(!window.fonteOk||fonteOk((q.prova||'Enem').toLowerCase()))&&!(q.n<=5&&q.dia==1&&q.lang!==EF.lang)&&(!EF.pv||pvk(q)===EF.pv)&&(!EF.area||q.area===EF.area)&&(!EF.st||window.PIN.has(q.id)||(EF.st==='fei'?!!S.er[q.id]:EF.st==='nao'?!S.er[q.id]:EF.st==='err'?S.er[q.id]&&S.er[q.id].ok===false:EF.st==='ok'?S.er[q.id]&&S.er[q.id].ok===true:true)))}
function eStats(L){let c=0,e=0;for(const q of L){const r=S.er[q.id];if(!r||r.ok===null)continue;r.ok?c++:e++}return{c,e,tot:c+e,taxa:c+e?c/(c+e):0}}
window.enemBanco=function(){const L=eFiltra(),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));EF.pg=Math.min(EF.pg,pgs-1);const s=eStats(L),nr=L.filter(q=>S.er[q.id]).length;
 const o=(v,t,c)=>`<option value="${v}" ${String(c)===String(v)?'selected':''}>${t}</option>`;
 const pager=pgs>1?`<div class="pager"><button class="b" ${EF.pg?'':'disabled'} onclick="PIN.clear();EF.pg--;enemBanco();scrollTo(0,0)">‹ Anterior</button><span>Página ${EF.pg+1} de ${pgs}</span><button class="b" ${EF.pg<pgs-1?'':'disabled'} onclick="PIN.clear();EF.pg++;enemBanco();scrollTo(0,0)">Próxima ›</button></div>`:'';
 const nX=EQ.filter(q=>q.prova==='Encceja').length;
 app.innerHTML=`<h1>${NOMEP()}</h1><p class="sub">${NQ()} questões${DET()}</p>
 <div class="card" style="margin-bottom:16px"><div class="bar" style="margin:0"><select onchange="EFset('pv',this.value)">${o('','Todas as provas',EF.pv)}${PVSf().map(([k,t])=>o(k,t,EF.pv)).join('')}</select>
 <select onchange="EFset('area',this.value)">${o('','Todas as áreas',EF.area)}${AREAS.map(a=>o(a,a,EF.area)).join('')}</select>
 <select onchange="EFset('lang',this.value)">${o('en','Língua estrangeira: inglês',EF.lang)}${o('es','Língua estrangeira: espanhol',EF.lang)}</select></div>
 <div class="chips rolo">${(()=>{const sv=EF.st;EF.st='';const B=eFiltra();EF.st=sv;const R=q=>S.er[q.id],cn={'':B.length,fei:B.filter(R).length,ok:B.filter(q=>R(q)&&R(q).ok===true).length,err:B.filter(q=>R(q)&&R(q).ok===false).length,nao:B.filter(q=>!R(q)).length};return [['','Todas'],['fei','✋ Marcadas'],['ok','✅ Que acertei'],['err','❌ Que errei'],['nao','Não respondidas']].map(([v,t])=>`<button type="button" class="chip${EF.st===v?' on':''}" ${EF.st===v?'aria-pressed="true"':''} onclick="EFset('st','${v}')">${t} <span class="chip-n">${cn[v]}</span></button>`).join('')})()}</div>
 <div class="eq-prog"><span><b>${L.length}</b> questões</span><span><b>${nr}</b> respondidas</span><span>${s.tot?`<b>${pct(s.taxa)}</b> de acerto (${s.c} de ${s.tot})`:'nenhuma respondida neste filtro'}</span><div class="meter" style="flex:1;min-width:120px;max-width:260px"><i style="width:${L.length?nr/L.length*100:0}%"></i></div></div></div>
 ${pager}${L.slice(EF.pg*POR,EF.pg*POR+POR).map(q=>eCard(q,'banco')).join('')||'<div class="empty">Nada neste filtro.</div>'}${pager}`};
window.EF=EF;window.EFset=(k,v)=>{window.PIN.clear();EF[k]=v;EF.pg=0;enemBanco()};

/* ---------- teste ---------- */
const PARTES={d1:['Dia 1 completo (Linguagens + Ciências Humanas)',q=>q.dia==1,19800],d2:['Dia 2 completo (Natureza + Matemática)',q=>q.dia==2,18000],full:['Prova inteira (dias 1 e 2, 180 questões)',q=>true,37800],
 ling:['Só Linguagens',q=>q.area==='Linguagens'],ch:['Só Ciências Humanas',q=>q.area==='Ciências Humanas'],cn:['Só Ciências da Natureza',q=>q.area==='Ciências da Natureza'],mat:['Só Matemática',q=>q.area==='Matemática']};
const PARTESX={full:['Prova inteira (4 áreas, 120 questões)',q=>true],man:['Manhã (Ciências da Natureza + Matemática)',q=>q.area==='Ciências da Natureza'||q.area==='Matemática'],tar:['Tarde (Linguagens + Ciências Humanas)',q=>q.area==='Linguagens'||q.area==='Ciências Humanas'],ling:PARTES.ling,ch:PARTES.ch,cn:PARTES.cn,mat:PARTES.mat};
window.eParts=()=>{const x=eta.value.startsWith('Encceja'),P=x?PARTESX:PARTES;etp.innerHTML=Object.entries(P).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');etl.style.display=x?'none':''};
window.enemTesteStart=function(){const[prova,ano]=eta.value.split('|'),x=prova==='Encceja',P=x?PARTESX:PARTES,pt=P[etp.value]||Object.values(P)[0],lang=etl.value;
 let L=EQ.filter(q=>(q.prova||'Enem')===prova&&(!ano||q.ano==ano)&&pt[1](q)&&!(q.n<=5&&q.dia==1&&q.lang!==lang)).sort((a,b)=>a.ano-b.ano||(x?ORDX.indexOf(a.area)-ORDX.indexOf(b.area):0)||a.n-b.n);
 if(!L.length)return alert('Não há questões para essa escolha.');
 const lim=ete.checked?(!x&&pt[2]&&ano?pt[2]:L.length*180):0;
 S.esim={ids:L.map(q=>q.id),r:{},ini:Date.now(),lim,tipo:(x?`Encceja ${ano}`:ano?`Enem ${ano}`:'Enem (todos os anos)')+' · '+pt[0]};save();page='teste';side();enemTeste()};
window.cacdTesteStart=function(){const a=cta.value,t=ctt.value,L=Q.filter(q=>q.ano==a&&q.turno===t);if(!L.length)return alert('Sem itens para essa escolha.');
 page='simulado';side();novoSim(L,`CACD ${a} · ${t}`,ctm.checked)};
window.enemTeste=function(){clearInterval(ETICK);if(S.esim)return eRun();
 const turnos=[...new Set(Q.map(q=>q.turno))];
 const hist=[...S.sims.map(s=>({d:s.d,tipo:s.tipo||'CACD',txt:`${s.c} certos, ${s.e} errados, ${s.b} em branco`,nota:`${fmt(s.nota)} pontos (edital: +1/−0,25)`})),...S.etests.map(t=>({d:t.d,tipo:t.tipo,txt:`${t.c} de ${t.n} (${pct(t.c/Math.max(1,t.n))}), ${t.b} em branco`,nota:`${fmt(t.nota10)} de 10`}))].sort((a,b)=>b.d-a.d);
 app.innerHTML=`<h1>Teste de nota</h1>
 <div class="g2"><div class="card"><b>🎓 Enem e Encceja</b><div style="height:10px"></div>
 <div class="bar"><select id="eta" onchange="eParts()">${PVSf().filter(([k])=>k.startsWith('Enem')).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}${fonteOk("enem")?'<option value="Enem|">Todos os Enem</option>':''}${PVSf().filter(([k])=>k.startsWith('Encceja')).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select>
 <select id="etp">${Object.entries(PARTES).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select>
 <select id="etl"><option value="en">Língua estrangeira: inglês</option><option value="es">Língua estrangeira: espanhol</option></select></div>
 <div class="bar" style="margin:0"><label><input type="checkbox" id="ete" checked> com cronômetro</label><button class="b p" onclick="enemTesteStart()">Começar teste</button></div></div>
 ${fonteOk("cacd")?`<div class="card"><b>🏛️ CACD</b><div style="height:10px"></div>
 <div class="bar"><select id="cta">${ANOS.map(a=>`<option>${a}</option>`).join('')}</select><select id="ctt">${turnos.map(t=>`<option>${t}</option>`).join('')}</select></div>
 <div class="bar" style="margin:0"><label><input type="checkbox" id="ctm" checked> com tempo (5 h por turno)</label><button class="b p" onclick="cacdTesteStart()">Começar prova</button></div></div>`:''}</div>
 <h2>Histórico de testes</h2>${hist.length?`<table><tr><th>Data</th><th>Prova</th><th>Resultado</th><th>Nota</th></tr>${hist.map(h=>`<tr><td>${new Date(h.d).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</td><td>${esc(h.tipo)}</td><td>${h.txt}</td><td><b>${h.nota}</b></td></tr>`).join('')}</table>`:'<div class="empty">Nenhum teste feito ainda.</div>'}`};
window.eMapa=()=>{EMAPA=!EMAPA;const m=document.getElementById('emapa');if(m)m.classList.toggle('on',EMAPA)};
window.eVai=id=>{const el=document.getElementById('eq'+id),st=document.querySelector('.eq-stick');if(!el)return;scrollTo({top:el.getBoundingClientRect().top+scrollY-(st?st.offsetHeight:0)-12,behavior:'smooth'})};
function eRun(){clearInterval(ETICK);const T=S.esim;
 app.innerHTML=`<div class="stick eq-stick"><div class="bar" style="margin:0"><span class="timer" id="etm"></span><div class="meter" style="width:150px"><i id="emet"></i></div><span id="ecnt" class="sub" style="margin:0"></span><span style="flex:1"></span><button class="b" onclick="eMapa()">🗺️ Questões</button><button class="b" onclick="if(confirm('Descartar este teste?'))eDescarta()">Descartar</button><button class="b p" onclick="if(confirm('Entregar o teste agora?'))eEnd()">Entregar</button></div>
 <div id="emapa" class="eq-mapa ${EMAPA?'on':''}">${T.ids.map((id,i)=>`<button data-id="${id}" class="${T.r[id]?'on':''}" title="${eById[id].area}" onclick="eVai('${id}')">${eById[id].prova==='Encceja'?i+1:eById[id].n}</button>`).join('')}</div></div>
 <h1 style="margin-top:10px">${esc(T.tipo)}</h1><p class="sub">${T.ids.length} questões</p>${T.ids.map(id=>eCard(eById[id],'teste')).join('')}
 <div class="bar" style="justify-content:center;margin-top:20px"><button class="b p" onclick="if(confirm('Entregar o teste agora?'))eEnd()">Entregar teste</button></div>`;
 const t=()=>{if(!document.getElementById('etm'))return clearInterval(ETICK);const s=Math.round((Date.now()-T.ini)/1000),r=T.lim?T.lim-s:s;if(T.lim&&r<=0){alert('Tempo esgotado!');return eEnd()}
  const h=Math.floor(r/3600),m=Math.floor(r%3600/60),se=r%60;etm.textContent=(T.lim?'⏳ ':'⏱️ ')+[h,m,se].map(x=>String(x).padStart(2,'0')).join(':')};t();eCont();ETICK=setInterval(t,1000)}
/* o botão Descartar chama esta função: o ETICK só existe aqui dentro */
window.eDescarta=function(){clearInterval(ETICK);S.esim=null;save();enemTeste()};
window.eEnd=function(){clearInterval(ETICK);const T=S.esim;if(!T)return enemTeste();let c=0,e=0,b=0,anul=0;const pa={};
 for(const id of T.ids){const q=eById[id];pa[q.area]=pa[q.area]||{c:0,e:0,b:0,n:0};if(q.g==='X'){anul++;continue}pa[q.area].n++;const r=T.r[id];
  if(!r){b++;pa[q.area].b++}else if(r===q.g){c++;pa[q.area].c++;}else{e++;pa[q.area].e++}
  if(r){S.er[id]={r,ok:r===q.g,t:Date.now(),n:(S.er[id]?.n||0)+1}}}
 const n=c+e+b,nota10=n?c/n*10:0;
 S.etests.push({d:Date.now(),tipo:T.tipo,n,c,e,b,nota10,dur:Math.round((Date.now()-T.ini)/1000),pa});if(!S.dias.includes(hoje()))S.dias.push(hoje());
 window.EREV=Object.assign({},T.r);const ids=T.ids;S.esim=null;save();
 app.innerHTML=`<h1>Resultado do teste</h1><p class="sub">${esc(T.tipo)}</p><div class="grid"><div class="card kpi"><small>Nota (0 a 10)</small><b>${fmt(nota10)}</b><small>${nota10>=5?'acima':'abaixo'} da média 5,0 da CPA</small></div>
 <div class="card kpi"><small>Acertos</small><b style="color:var(--ok)">${c}</b><small>de ${n} válidas · ${pct(c/Math.max(1,n))}</small></div><div class="card kpi"><small>Erros</small><b style="color:var(--bad)">${e}</b></div><div class="card kpi"><small>Em branco</small><b>${b}</b>${anul?`<small>${anul} anulada(s) fora da conta</small>`:''}</div></div>
 <h2>Por área</h2><table><tr><th>Área</th><th>Acertos</th><th>Erros</th><th>Branco</th><th>Nota (0–10)</th></tr>${Object.entries(pa).map(([a,v])=>`<tr><td>${a}</td><td>${v.c}</td><td>${v.e}</td><td>${v.b}</td><td><b>${fmt(v.n?v.c/v.n*10:0)}</b></td></tr>`).join('')}</table>
 <h2>Correção</h2>${ids.map(id=>eCard(eById[id],'rev')).join('')}<div class="bar" style="justify-content:center;margin-top:20px"><button class="b p" onclick="enemTeste()">Novo teste</button></div>`};
window.enemEscolher=function(pv){EF.pv=pv||'';EF.area='';EF.st='';EF.pg=0};
window.EXTRA=Object.assign(window.EXTRA||{},{enem:window.enemBanco,teste:window.enemTeste});
})();
}catch(e){__falha('enem_app',e)}

try{
/* Escolher prova: CACD, Enem, Encceja, CPA Bahia */
(function(){
const EQ=(window.ENEM&&window.ENEM.q)||[];
const cont=(prova)=>{const m={};EQ.filter(q=>(q.prova||'Enem')===prova).forEach(q=>{m[q.ano]=(m[q.ano]||0)+1});return Object.entries(m).sort((a,b)=>b[0]-a[0])};
const CPA=[['linguagens','Linguagens'],['matematica','Matemática'],['natureza','Ciências da Natureza'],['humanas','Ciências Humanas']];
const CPAF=[['linguagens','Linguagens'],['matematica','Matemática'],['natureza','Ciências da Natureza'],['humanas','Ciências Humanas']];
window.hubVai=function(pv){window.enemEscolher(pv);go('enem')};
window.hubCacd=function(p){go(p)};
const chip=(t,on)=>`<button class="eq-tog" onclick="${on}">${t}</button>`;
const sec=(ic,tit,sub,corpo)=>`<div class="card" style="margin-bottom:16px"><h2 style="margin:0 0 4px">${ic} ${tit}</h2><p class="sub" style="margin:0 0 12px">${sub}</p><div style="display:flex;flex-wrap:wrap;gap:8px">${corpo}</div></div>`;
const hub=function(){const ok=window.fonteOk;
 const en=cont('Enem'),ec=cont('Encceja');
 const nEn=en.reduce((a,[,n])=>a+n,0),nEc=ec.reduce((a,[,n])=>a+n,0);
 app.innerHTML=`<h1>Simulados do CPA Bahia</h1>`
+(false?sec('🎯','CACD',`${Q.length} questões do Cebraspe`,chip('Banco de questões',"go('questoes')")+chip('Simulados',"go('simulado')")+chip('Caderno de erros',"go('erros')")+chip('Redação e discursivas',"go('discursivas')")):'')
+(false?sec('📝','Enem',`${nEn} questões · escolha o ano`,chip('Todos os anos',"hubVai('')")+en.map(([a,n])=>chip(`${a} <small>(${n})</small>`,`hubVai('Enem|${a}')`)).join('')+chip('Teste de nota',"go('teste')")):'')
+(false?sec('📘','Encceja',`${nEc} questões do ensino médio · escolha o ano`,ec.map(([a,n])=>chip(`${a} <small>(${n})</small>`,`hubVai('Encceja|${a}')`)).join('')):'')
 +(ok('cpa')?sec('🏫','CPA Bahia · Ensino Médio','Simulados do AVA da Bahia (abrem em outra aba, sem gabarito)',CPA.map(([k,t])=>`<a class="eq-tog" style="text-decoration:none" target="_blank" href="CPA Bahia/Simulados/Ensino Medio/CPA_Simulado_${k}_EM.html">${t}</a>`).join('')):'')
 +(ok('cpa')?sec('🏫','CPA Bahia · Ensino Fundamental','Simulados do AVA da Bahia (abrem em outra aba, sem gabarito)',CPAF.map(([k,t])=>`<a class="eq-tog" style="text-decoration:none" target="_blank" href="CPA Bahia/Simulados/Ensino Fundamental/CPA_Simulado_ef_${k}.html">${t}</a>`).join('')):'');
};
window.EXTRA=Object.assign(window.EXTRA||{},{hub});

if(typeof DESC!=='undefined')DESC.hub='Questões dos simulados do AVA da Bahia.';
/* ---------- seletor de provas (canto superior direito) ---------- */
const FT=[['cacd','CACD'],['enem','Enem'],['encceja','Encceja'],['cpa','CPA Bahia']];
S.fontes=S.fontes||{};
window.fonteOk=k=>S.fontes[k]!==false;
const f0=window.filtra;if(typeof f0==='function')window.filtra=function(){return fonteOk('cacd')?f0():[]};
if(!document.getElementById('fontecss')){const st=document.createElement('style');st.id='fontecss';st.textContent=`
#fonteBtn{position:fixed;top:12px;right:18px;z-index:60;font:inherit;font-size:14px;font-weight:600;border:1px solid var(--acc);background:var(--acc);color:#fff;border-radius:22px;padding:8px 16px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18)}
#fonteBox{position:fixed;top:54px;right:18px;z-index:60;width:250px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:12px 14px;box-shadow:0 8px 24px rgba(0,0,0,.2);display:none}
#fonteBox.on{display:block}
#fonteBox label{display:flex;align-items:center;gap:10px;padding:7px 2px;cursor:pointer;font-size:15px}
#fonteBox .row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
#fonteBox .row button{font:inherit;font-size:12.5px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:16px;padding:4px 10px;cursor:pointer}
#fonteBox .row button:hover{border-color:var(--acc);color:var(--acc)}`;document.head.appendChild(st)}
const btn=document.createElement('button');btn.id='fonteBtn';const box=document.createElement('div');box.id='fonteBox';
document.body.appendChild(btn);document.body.appendChild(box);
function fdraw(){const on=FT.filter(([k])=>fonteOk(k));btn.textContent='🎓 Provas: '+(on.length===FT.length?'todas':on.length?on.map(x=>x[1]).join(' + '):'nenhuma')+' ▾';
 box.innerHTML=`<b style="font-size:13px;color:var(--mut)">Quais provas mostrar</b>`+FT.map(([k,t])=>`<label><input type="checkbox" ${fonteOk(k)?'checked':''} onchange="fonteSet('${k}',this.checked)"> ${t}</label>`).join('')+`<div class="row"><button onclick="fonteTodas()">Todas</button>`+FT.map(([k,t])=>`<button onclick="fonteSo('${k}')">Só ${t}</button>`).join('')+`</div>`}

/* ---------- tema por prova ---------- */
const TH={
 enem:{n:'Enem',side:'#10234a',side2:'#1a3466',acc:'#1d4fb8',acc2:'#e3ebfa',gold:'#f2b33d',h1:'#0f2b63',h2:'#2557c4',dacc:'#7aa6ff',dacc2:'#17223a',selo:'ENEM',fs:20},
 encceja:{n:'Encceja',side:'#2b1645',side2:'#3c2060',acc:'#6b3fb0',acc2:'#efe8fa',gold:'#e8b4ff',h1:'#36195c',h2:'#7a45c4',dacc:'#b894ff',dacc2:'#251b38',selo:'ENCCEJA',fs:15},
 multi:{n:'Misto',side:'#1d2a33',side2:'#2a3b47',acc:'#2f7d8c',acc2:'#e2f1f3',gold:'#e0b04a',h1:'#1b2d38',h2:'#2f6f7d',dacc:'#7fd0de',dacc2:'#17292d',selo:'MIX',fs:16},
 cpa:{n:'CPA Bahia',side:'#5a1414',side2:'#7a1d1d',acc:'#b8322a',acc2:'#fbe8e6',gold:'#4f8fe0',h1:'#6e1515',h2:'#1f4f9a',dacc:'#ff8a7d',dacc2:'#3a1b19',selo:'CPA·BA',fs:17}};
{const st=document.createElement('style');st.id='temacss';st.textContent=Object.entries(TH).map(([k,t])=>`
html.th-${k}{--side:${t.side};--side2:${t.side2};--acc:${t.acc};--acc2:${t.acc2};--gold:${t.gold}}
@media (prefers-color-scheme:dark){html:not([data-tema=claro]).th-${k}{--acc:${t.dacc};--acc2:${t.dacc2}}}
html[data-tema=escuro].th-${k}{--acc:${t.dacc};--acc2:${t.dacc2}}
html.th-${k} .hero{background:repeating-radial-gradient(circle at 104% -12%,rgba(255,255,255,.08) 0 1px,transparent 1.6px 11px),linear-gradient(125deg,${t.h1} 0%,${t.h2} 100%)!important}
html.th-${k} #side .grp{color:${t.gold}}
html.th-${k} .hero::after{content:"${t.selo}";font-size:${t.fs}px;color:${t.gold};border-color:${t.gold};box-shadow:inset 0 0 0 7px transparent,inset 0 0 0 8.5px ${t.gold}88}`).join('')+`
html[class*="th-"] body,html[class*="th-"] #side,html[class*="th-"] .hero,html[class*="th-"] #fonteBtn{transition:background .35s,color .35s}
#temaTag{display:inline-block;margin-left:6px;font-size:12px;font-weight:700;padding:2px 9px;border-radius:12px;background:var(--gold);color:#111;vertical-align:middle}`;document.head.appendChild(st)}

/* ---------- menu conforme a prova ---------- */
const M0=JSON.parse(JSON.stringify(MENU));
const DONO={questoes:'cacd',salvas:'cacd',flash:'cacd',discursivas:'cacd',simulado:'cacd',erros:'cacd',trilha:'cacd',desempenho:'cacd',mapa:'cacd',aulas:'cacd',provas:'cacd',enem:'inep',teste:'inep'};
function menuFiltra(){const vale=k=>{const d=DONO[k];if(!d)return true;if(d==='inep')return fonteOk('enem')||fonteOk('encceja');return fonteOk(d)};
 const novo=M0.map(([g,it])=>[g,it.filter(([k])=>vale(k))]);
 const inep=[fonteOk('enem')&&'Enem',fonteOk('encceja')&&'Encceja'].filter(Boolean).join(' e ');
 novo.forEach(g=>{if(g[0]==='Provas do Inep'){g[1].forEach(x=>{if(x[0]==='enem')x[2]=inep||'Enem e Encceja'})}});
 if(typeof DESC!=='undefined')DESC.enem=inep&&inep.indexOf(' e ')<0?`Questões oficiais do ${inep}, com gabarito.`:'Questões oficiais do Enem e do Encceja, com gabarito.';
 if(typeof DESC!=='undefined'){const nm=[fonteOk('cacd')&&'CACD',fonteOk('enem')&&'Enem',fonteOk('encceja')&&'Encceja'].filter(Boolean);DESC.teste=nm.length?`Faça uma prova do ${nm.join(', ').replace(/, ([^,]+)$/,' ou $1')} e veja sua nota.`:DESC.teste}
 {const gg=[];if(fonteOk('cpa'))gg.push(['hub','🏫','Questões do CPA']);if(fonteOk('cpa')||fonteOk('encceja'))gg.push(['ssol','🤝','Simulado Solidário']);if(fonteOk('cpa'))gg.push(['vcpa','🎬','Videoaulas do CPA']);if(gg.length)novo.splice(novo.length-1,0,[fonteOk('cpa')?'CPA Bahia':'Simulado Solidário',gg])}
 MENU.length=0;novo.filter(g=>g[1].length).forEach(g=>MENU.push(g));
 if(typeof page!=='undefined'&&page!=='inicio'&&page!=='boletim'&&!MENU.some(g=>g[1].some(x=>x[0]===page)))page='inicio'}

/* ---------- números e foco por prova ---------- */
function painelProva(on){if(on.includes('cacd'))return;const EQ2=(window.ENEM&&window.ENEM.q)||[];
 const grid=[...app.children].find(e=>e.classList&&e.classList.contains('grid'));const card=(t,v,sub,cor)=>`<div class="card kpi" style="border-top:4px solid ${cor}"><small>${t}</small><b>${v}</b><small>${sub}</small></div>`;
 const est=p=>{const L=EQ2.filter(q=>(q.prova||'Enem')===p);let c=0,e=0;L.forEach(q=>{const r=S.er[q.id];if(r&&r.ok===true)c++;else if(r&&r.ok===false)e++});return{n:L.length,c,e,L}};
 const cards=[],fracas=[];
 for(const p of ['enem','encceja']){if(!on.includes(p))continue;const P=p==='enem'?'Enem':'Encceja',x=est(P),f=x.c+x.e,cor=TH[p].acc;
  cards.push(card(`${P} · respondidas`,f,`de ${x.n} · ${Math.round(f/x.n*100)}% feito`,cor),card(`${P} · acerto`,f?Math.round(x.c/f*100)+'%':'–',`${x.c} certas · ${x.e} erradas`,cor));
  const ar={};x.L.forEach(q=>{const r=S.er[q.id];ar[q.area]=ar[q.area]||{c:0,t:0};if(r&&r.ok!=null){ar[q.area].t++;if(r.ok)ar[q.area].c++}});
  const w=Object.entries(ar).sort((a,b)=>(a[1].t?a[1].c/a[1].t:-1)-(b[1].t?b[1].c/b[1].t:-1))[0];if(w)fracas.push(`<span class="tag">${P} · ${w[0]}</span> ${w[1].t?`${Math.round(w[1].c/w[1].t*100)}% de acerto`:'ainda sem questões feitas'}`)}
 if(on.includes('cpa')){cards.push(card('CPA Bahia · simulados','8','4 do médio · 4 do fundamental',TH.cpa.acc),card('CPA Bahia · para passar','5,0','em cada área e na redação',TH.cpa.acc));fracas.push(`<span class="tag">CPA Bahia</span> faça 1 simulado do médio e anote a nota`)}
 cards.push(card('Dias seguidos','🔥 '+seguidos(),S.dias.length+(S.dias.length===1?' dia':' dias')+' de estudo no total','var(--gold)'));
 if(grid)grid.innerHTML=cards.join('');
 const hp=document.getElementById('heroPor');if(hp){hp.innerHTML=fracas.join('<br>');return}
 const foco=[...app.querySelectorAll('.card')].find(c=>/Foco de hoje/.test(c.textContent));if(foco){const pf=foco.querySelector('p');if(pf)pf.innerHTML=fracas.join('<br>')}}
function tema(){const on=FT.filter(([k])=>fonteOk(k)).map(x=>x[0]);const k=on.length===1&&TH[on[0]]?on[0]:(on.length>1&&on.length<FT.length?'multi':'');const SH={cacd:'CACD',enem:'ENEM',encceja:'ENC',cpa:'CPA'},NM={cacd:'CACD',enem:'Enem',encceja:'Encceja',cpa:'CPA Bahia'};
 if(k==='multi'){const sel=on.map(x=>SH[x]).join('·');let st=document.getElementById('temamulti');if(!st){st=document.createElement('style');st.id='temamulti';document.head.appendChild(st)}st.textContent=`html.th-multi .hero::after{content:"${sel}";font-size:${sel.length>8?12:14}px}`}
 const nomeK=k==='multi'?on.map(x=>NM[x]).join(' + '):(k?TH[k].n:'');
 const R=document.documentElement;Object.keys(TH).forEach(x=>R.classList.remove('th-'+x));if(k)R.classList.add('th-'+k);
 const lg=document.querySelector('#side .logo i');if(lg)lg.textContent=k?nomeK:'CACD';
 const h=document.querySelector('.hero h1,.hero h2');if(h){const old=h.querySelector('#temaTag');if(old)old.remove();if(k)h.insertAdjacentHTML('beforeend',`<span id="temaTag">Modo ${nomeK}</span>`)}
 if(k&&page==='inicio'){const hero=document.querySelector('.hero');if(hero){const EQ2=(window.ENEM&&window.ENEM.q)||[];
  const anos=p=>[...new Set(EQ2.filter(q=>(q.prova||'Enem')===p).map(q=>q.ano))].sort((a,b)=>b-a);
  const dt=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
  const b=(t,on,g)=>`<button class="b${g?' g':''}" onclick="${on}">${t}</button>`;
  let txt='',bt='';
  if(k==='enem'){const a=anos('Enem'),n=EQ2.filter(q=>(q.prova||'Enem')==='Enem').length;txt=`${dt} · ${n} questões oficiais do Enem (${a.join(', ')}) com gabarito.`;bt=b('📝 Banco do Enem',"hubVai('')",1)+a.map(y=>b('Enem '+y,`hubVai('Enem|${y}')`)).join('')+b('🎯 Teste de nota',"go('teste')")}
  if(k==='encceja'){const a=anos('Encceja'),n=EQ2.filter(q=>q.prova==='Encceja').length;txt=`${dt} · ${n} questões do Encceja ensino médio (${a.join(', ')}) com gabarito.`;bt=b('📘 Banco do Encceja',"hubVai('')",1)+a.map(y=>b('Encceja '+y,`hubVai('Encceja|${y}')`)).join('')}
  if(k==='cpa'){txt=`${dt} · 8 simulados do AVA da Bahia (4 do ensino médio, 4 do fundamental). Nota mínima 5 em cada área e na redação.`;bt=[['linguagens','Linguagens'],['matematica','Matemática'],['natureza','Natureza'],['humanas','Humanas']].map(([x,t],i)=>`<button class="b${i?'':' g'}" onclick="cpaVai('em','${({linguagens:'Linguagens',matematica:'Matemática',natureza:'Ciências da Natureza',humanas:'Ciências Humanas'})[x]}')">${t} EM</button>`).join('')+b('🏫 Todas as questões',"cpaVai('','')")}
  if(k==='multi'){const pt=[],grp=(ic,t,cor,html)=>`<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.08);border-left:4px solid ${cor}"><b style="min-width:110px;color:#fff">${ic} ${t}</b>${html}</div>`;
   const CPAL=[['linguagens','Linguagens'],['matematica','Matemática'],['natureza','Natureza'],['humanas','Humanas']].map(([x,t])=>`<button class="b" onclick="cpaVai('em','${({linguagens:'Linguagens',matematica:'Matemática',natureza:'Ciências da Natureza',humanas:'Ciências Humanas'})[x]}')">${t}</button>`).join('');
   if(on.includes('cacd')){pt.push(Q.length+' itens do CACD');bt+=grp('🎯','CACD',TH.cacdc||'#c9973a',b('Banco',"go('questoes')")+b('Simulado',"go('simulado')"))}
   if(on.includes('enem')){pt.push(EQ2.filter(q=>(q.prova||'Enem')==='Enem').length+' do Enem');bt+=grp('📝','Enem',TH.enem.gold,anos('Enem').map(y=>b(''+y,`hubVai('Enem|${y}')`)).join('')+b('Teste de nota',"go('teste')"))}
   if(on.includes('encceja')){pt.push(EQ2.filter(q=>q.prova==='Encceja').length+' do Encceja');bt+=grp('📘','Encceja',TH.encceja.gold,anos('Encceja').map(y=>b(''+y,`hubVai('Encceja|${y}')`)).join(''))}
   if(on.includes('cpa')){pt.push('8 simulados do CPA Bahia');bt+=grp('🏫','CPA Bahia',TH.cpa.gold,CPAL+b('Fundamental',"cpaVai('ef','')"))}
   txt=`${dt} · ${pt.join(' · ')}.`}
  const p=hero.querySelector('p');if(p)p.textContent=txt;const bar=hero.querySelector('.bar');if(bar){bar.innerHTML=bt;if(k==='multi')bar.style.display='block'}
  painelProva(on)}}
}
const r0=window.render;window.PIN=window.PIN||new Set();window.render=function(){try{const sg=page+'|'+JSON.stringify([F.ano,F.mat,F.turno,F.st,F.busca,F.pg]);if(sg!==window.__sg){window.PIN.clear();window.__sg=sg}}catch(e){}menuFiltra();r0.apply(this,arguments);tema()};
const s0=window.side;window.side=function(){menuFiltra();s0.apply(this,arguments);tema()};
function faplica(){save();fdraw();menuFiltra();try{side();render()}catch(e){}tema()}
window.fonteSet=(k,v)=>{S.fontes[k]=v;faplica()};
window.fonteTodas=()=>{S.fontes={};faplica()};
window.fonteSo=k=>{S.fontes={};FT.forEach(([x])=>{S.fontes[x]=x===k});faplica()};
btn.onclick=e=>{e.stopPropagation();box.classList.toggle('on')};
document.addEventListener('click',e=>{if(!box.contains(e.target)&&e.target!==btn)box.classList.remove('on')});
fdraw();menuFiltra();tema();

/* ---------- voltar / avançar com as setas do navegador ---------- */
{let volta=false;const g0=window.go;
 window.go=function(p,f){const antes=page;g0.apply(this,arguments);if(volta||page===antes&&!f)return;
  try{history.pushState({p:page,F:JSON.parse(JSON.stringify(F))},'')}catch(e){}};
 try{history.replaceState({p:page,F:JSON.parse(JSON.stringify(F))},'')}catch(e){}
 addEventListener('popstate',e=>{const st=e.state;if(!st||!st.p)return;volta=true;try{if(window.MENU&&!MENU.some(g=>g[1].some(x=>x[0]===st.p))&&st.p!=='inicio'&&st.p!=='hub'&&st.p!=='boletim')go('inicio');else go(st.p,st.F)}finally{volta=false}});}
})();
}catch(e){__falha('hub',e)}

try{
/* Módulo CPA Bahia: banco de questões dos simulados do AVA */
(function(){
const CQ=(window.CPA&&window.CPA.q)||[];const G=()=>window.CPA_G||{};
S.cpa=S.cpa||{};
const NIV={em:'Ensino Médio',ef:'Ensino Fundamental'},AREAS=['Linguagens','Matemática','Ciências da Natureza','Ciências Humanas'];
const CF={niv:'em',area:'',st:'',pg:0};
const IMG=f=>'https://rebliug.github.io/itinerario-cacd-arquivos/cpa/img/'+f;
const LET=['A','B','C','D','E'];
const cById=Object.fromEntries(CQ.map(q=>[q.id,q]));
function cFiltra(){return CQ.filter(q=>(!CF.niv||q.nivel===CF.niv)&&(!CF.area||q.area===CF.area)&&(!CF.st||window.PIN.has(q.id)||(CF.st==='nao'?!S.cpa[q.id]:CF.st==='err'?(S.cpa[q.id]&&G()[q.id]&&S.cpa[q.id]!==G()[q.id].g):CF.st==='ok'?(S.cpa[q.id]&&G()[q.id]&&S.cpa[q.id]===G()[q.id].g):!!S.cpa[q.id])))}
window.cpaSet=(k,v)=>{window.PIN.clear();CF[k]=v;CF.pg=0;render()};
window.cpaPg=n=>{window.PIN.clear();CF.pg=n;render();scrollTo(0,0)};
window.cpaVai=(niv,area)=>{CF.niv=niv||'';CF.area=area||'';CF.st='';CF.pg=0;go('hub')};
window.cpaResp=(id,l)=>{window.PIN.add(id);const g=G()[id];S.hist=S.hist.filter(h=>h[4]!=='p:'+id||Date.now()-h[0]>864e5);if(S.cpa[id]===l)delete S.cpa[id];else{S.cpa[id]=l;S.hist.push([Date.now(),g?(g.g===l?1:0):2,window.__matCod?__matCod(cById[id].area):'',0,'p:'+id]);if(!S.dias.includes(hoje()))S.dias.push(hoje())}save();const y=scrollY;render();scrollTo(0,y)};
window.cpaLimpa=id=>{delete S.cpa[id];save();const y=scrollY;render();scrollTo(0,y)};
function fb(q,r){const g=G()[q.id];
 if(!g)return `<div class="eq-fb nul"><div class="res">Resposta ${r} registrada.</div>O gabarito desta questão ainda não foi cadastrado, então não dá para corrigir. A prova da Bahia não divulga o gabarito dos simulados.</div>`;
 const ok=r===g.g;return `<div class="eq-fb ${ok?'ok':'bad'}"><div class="res">${ok?'Você acertou! ✅':`Você marcou ${r}. A correta é ${g.g}. ❌`}</div>${g.e?`<div class="eq-lbl">Explicação · gabarito não oficial, feito por Claude</div><div class="ex">${esc(g.e)}</div>`:''}</div>`}
function card(q){const r=S.cpa[q.id],g=G()[q.id],mostra=!!r;
 const st=l=>mostra&&g?(l===g.g?'ok':l===r?'bad':''):(l===r?'sel':'');
 const alts=Object.keys(q.alt).map(l=>{const a=q.alt[l];return `<button class="eq-alt ${st(l)}" onclick="cpaResp('${q.id}','${l}')"><span class="l">${l}</span><span class="tx">${esc(a.t)}${a.i?`<br><img src="${IMG(a.i)}" style="max-width:100%;height:auto;margin-top:6px;border-radius:8px">`:''}</span><span class="eq-cut" role="button" title="Riscar esta alternativa" onclick="event.stopPropagation();cpaCut(this)">✂️</span></button>`}).join('');
 const figs=q.fig.map(f=>`<img class="eq-img" style="width:auto;max-width:100%;cursor:default;margin:0 0 12px" src="${IMG(f)}" loading="lazy" alt="Figura da questão ${q.n}">`).join('');
 const side=mostra?`<div class="eq-side">${fb(q,r)}<button class="eq-link" onclick="cpaLimpa('${q.id}')">↺ Limpar resposta</button></div>`:'';
 return `<div class="q eq txt" id="eq${q.id}"><div class="eq-hd"><span class="tag">${q.area}</span><span>CPA Bahia · ${NIV[q.nivel]} · questão ${q.n}${q.cod?` (${q.cod})`:''}</span></div><div class="eq-body"><div class="eq-main">${q.ap?`<div class="eq-txt" style="color:var(--mut);margin-bottom:12px">${esc(q.ap)}</div>`:''}${figs}<div class="eq-txt"><b>${esc(q.q)}</b></div><div class="eq-alts">${alts}</div></div>${side}</div></div>`}
function pagina(){const L=cFiltra(),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));CF.pg=Math.min(CF.pg,pgs-1);
 const feitas=L.filter(q=>S.cpa[q.id]).length,corr=L.filter(q=>G()[q.id]&&S.cpa[q.id]).length,ac=L.filter(q=>G()[q.id]&&S.cpa[q.id]&&S.cpa[q.id]===G()[q.id].g).length;
 const o=(v,t,c)=>`<option value="${v}" ${v==c?'selected':''}>${t}</option>`;
 const B0=CQ.filter(q=>(!CF.niv||q.nivel===CF.niv)&&(!CF.area||q.area===CF.area)),R=q=>!!S.cpa[q.id],OK=q=>R(q)&&G()[q.id]&&S.cpa[q.id]===G()[q.id].g,ER=q=>R(q)&&G()[q.id]&&S.cpa[q.id]!==G()[q.id].g;
 const cnt={'':B0.length,nao:B0.filter(q=>!R(q)).length,fei:B0.filter(R).length,ok:B0.filter(OK).length,err:B0.filter(ER).length};
 const chips=[['','Todas'],['fei','✋ Marcadas'],['ok','✅ Certas'],['err','❌ Erradas'],['nao','Não respondidas']].map(([k,t])=>`<button type="button" class="chip${CF.st===k?' on':''}" ${CF.st===k?'aria-pressed="true"':''} onclick="cpaSet('st','${k}')">${t} <span class="chip-n">${cnt[k]}</span></button>`).join('');
 const temG=L.some(q=>G()[q.id]);
 app.innerHTML=`<h1>Questões do CPA Bahia</h1><p class="sub">${L.length} questões dos simulados do AVA · ${feitas} respondidas${corr?` · ${ac} certas de ${corr} corrigidas`:''}</p>
 <div class="card" style="margin-bottom:16px"><div class="bar" style="margin:0"><select onchange="cpaSet('niv',this.value)">${o('','Médio e Fundamental',CF.niv)}${o('em','Ensino Médio',CF.niv)}${o('ef','Ensino Fundamental',CF.niv)}</select>
 <select onchange="cpaSet('area',this.value)">${o('','Todas as áreas',CF.area)}${AREAS.map(a=>o(a,a,CF.area)).join('')}</select>
 </div>
 <div class="chips rolo">${chips}</div></div>
 ${temG?'':`<div class="fb nul" style="margin:0 0 14px">Gabarito e explicações ainda não cadastrados para estas questões. Você pode responder e a resposta fica salva.</div>`}
 ${L.slice(CF.pg*POR,CF.pg*POR+POR).map(card).join('')||'<p class="sub">Nenhuma questão com esses filtros.</p>'}
 <div class="bar" style="justify-content:center;margin-top:14px"><button class="b" ${CF.pg?'':'disabled'} onclick="cpaPg(${CF.pg-1})">← Anterior</button><span style="align-self:center">Página ${CF.pg+1} de ${pgs}</span><button class="b" ${CF.pg<pgs-1?'':'disabled'} onclick="cpaPg(${CF.pg+1})">Próxima →</button></div>`}
window.EXTRA=Object.assign(window.EXTRA||{},{hub:pagina});
if(typeof DESC!=='undefined')DESC.hub='Questões dos simulados do AVA da Bahia (médio e fundamental), com explicações.';
})();

(function(){
 if(window.__cpaZoom)return;window.__cpaZoom=1;
 const st=document.createElement('style');
 st.textContent='.eq img{cursor:zoom-in}#cpaLb{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.92);display:none;overflow:auto;-webkit-overflow-scrolling:touch}#cpaLb.on{display:block}#cpaLb .w{min-width:100%;min-height:100%;display:flex;align-items:center;justify-content:center;padding:48px 16px}#cpaLb img{max-width:96vw;max-height:92vh;cursor:zoom-in;background:#fff;border-radius:6px;transition:none}#cpaLb img.z{max-width:none;max-height:none;cursor:zoom-out}#cpaLb .x{position:fixed;top:10px;right:14px;z-index:2;background:#fff;color:#000;border:0;border-radius:20px;padding:8px 16px;font:600 15px system-ui;cursor:pointer}#cpaLb .h{position:fixed;top:14px;left:16px;color:#fff;font:13px system-ui;opacity:.8}';
 document.head.appendChild(st);
 const lb=document.createElement('div');lb.id='cpaLb';
 lb.innerHTML='<button class="x">✕ Fechar</button><div class="h">Clique na imagem para ampliar · Esc fecha</div><div class="w"><img alt=""></div>';
 document.body.appendChild(lb);
 const im=lb.querySelector('img'),w=lb.querySelector('.w');
 const fecha=()=>{lb.classList.remove('on');im.classList.remove('z');im.style.width='';document.body.style.overflow=''};
 let zoom=1;
 const aplica=()=>{if(zoom<=1){im.classList.remove('z');im.style.width='';zoom=1}else{im.classList.add('z');im.style.width=(im.naturalWidth*zoom*2)+'px'}};
 document.addEventListener('click',e=>{
  const t=e.target;
  if(t.tagName==='IMG'&&t.closest&&t.closest('.eq')){e.stopPropagation();e.preventDefault();im.src=t.src;zoom=1;aplica();lb.classList.add('on');document.body.style.overflow='hidden';lb.scrollTop=0}
 },true);
 im.addEventListener('click',e=>{e.stopPropagation();zoom=zoom>1?1:1.5;aplica()});
 lb.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.shiftKey)return;e.preventDefault();zoom=Math.max(1,Math.min(5,zoom+(e.deltaY<0?.5:-.5)));aplica()},{passive:false});
 lb.querySelector('.x').onclick=fecha;
 w.addEventListener('click',e=>{if(e.target===w)fecha()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')fecha()});
})();

(function(){
 if(window.cpaCut)return;
 const st=document.createElement('style');
 st.textContent='.eq-alt{position:relative}.eq-alt .tx{flex:1;padding-right:34px}.eq-cut{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-size:16px;cursor:pointer;opacity:.55;padding:4px 6px;border-radius:6px;line-height:1}.eq-cut:hover{opacity:1;background:rgba(0,0,0,.08)}.eq-alt.cut .tx,.eq-alt.cut .l{text-decoration:line-through;opacity:.4}.eq-alt.cut .tx img{opacity:.4}.eq-alt.cut .eq-cut{opacity:1}';
 document.head.appendChild(st);
 window.cpaCut=el=>{const b=el.closest('.eq-alt');if(b)b.classList.toggle('cut')};
})();
}catch(e){__falha('cpa_app',e)}

try{
window.VCPA=["AGENDAMENTO EXAME CPA DIGITAL [6cZJVUjeigw].mp4","Informações sobre os exames [yS4NMXaqjNc].mp4","INSTRUÇÕES REDAÇÕES ENSINO FUNDAMENTAL [VhbC90btuiI].mp4","INSTRUÇÕES REDAÇÕES ENSINO MÉDIO [Xo3dzqFR6W0].mp4","SOLICITAÇÃO EXAME CPA [Ze1G3jLgrWU].mp4"];
}catch(e){__falha('videos_cpa',e)}

try{
/* Módulo Simulado Solidário (questões do site, com gabarito e explicação do próprio site) + Videoaulas do CPA */
(function(){
let Q=window.SSOL||[];window.__ssolRecarrega=()=>{Q=window.SSOL||[]};S.ssol=S.ssol||{};
const F={n:'',m:'',p:'',st:'',pg:0};
const NIV={ef:'Ensino Fundamental',em:'Ensino Médio'},LET=['A','B','C','D','E'];
const cert=q=>q.c>=0;
function fil(){return Q.filter(q=>(!F.n||q.n===F.n)&&(!F.m||q.m===F.m)&&(!F.p||q.p===F.p)&&(!F.st||window.PIN.has(q.id)||(F.st==='nao'?S.ssol[q.id]==null:F.st==='fei'?S.ssol[q.id]!=null:F.st==='err'?(S.ssol[q.id]!=null&&cert(q)&&S.ssol[q.id]!==q.c):(S.ssol[q.id]!=null&&cert(q)&&S.ssol[q.id]===q.c))))}
window.ssSet=(k,v)=>{window.PIN.clear();F[k]=v;if(k==='n'){F.m=''}F.pg=0;render()};
window.ssPg=n=>{window.PIN.clear();F.pg=n;render();scrollTo(0,0)};
window.ssResp=(id,i)=>{window.PIN.add(id);const q=Q.find(x=>x.id===id);S.hist=S.hist.filter(h=>h[4]!=='o:'+id||Date.now()-h[0]>864e5);if(S.ssol[id]===i)delete S.ssol[id];else{S.ssol[id]=i;S.hist.push([Date.now(),q&&cert(q)?(q.c===i?1:0):2,window.__matCod&&q?__matCod(q.m):'',0,'o:'+id]);if(!S.dias.includes(hoje()))S.dias.push(hoje())}save();const y=scrollY;render();scrollTo(0,y)};
window.ssLimpa=id=>{delete S.ssol[id];save();const y=scrollY;render();scrollTo(0,y)};
function fb(q,r){if(!cert(q))return `<div class="eq-fb nul"><div class="res">Resposta ${LET[r]} registrada.</div>Sem gabarito para esta questão.</div>`;
 const ok=r===q.c;return `<div class="eq-fb ${ok?'ok':'bad'}"><div class="res">${ok?'Você acertou! ✅':`Você marcou ${LET[r]}. A correta é ${LET[q.c]}. ❌`}</div>${q.e?`<div class="eq-lbl">${q.x?'Gabarito feito por Claude (não oficial)':'Explicação do site'}</div><div class="ex">${esc(q.e)}</div>`:''}</div>`}
function card(q){const r=S.ssol[q.id],mostra=r!=null;
 const st=i=>mostra&&cert(q)?(i===q.c?'ok':i===r?'bad':''):(i===r?'sel':'');
 const alts=q.a.map((a,i)=>`<button class="eq-alt ${st(i)}" onclick="ssResp('${q.id}',${i})"><span class="l">${LET[i]}</span><span class="tx">${esc(a)}</span><span class="eq-cut" role="button" title="Riscar esta alternativa" onclick="event.stopPropagation();cpaCut(this)">✂️</span></button>`).join('');
 const side=mostra?`<div class="eq-side">${fb(q,r)}<button class="eq-link" onclick="ssLimpa('${q.id}')">↺ Limpar resposta</button></div>`:'';
 return `<div class="q eq txt" id="eq${q.id}"><div class="eq-hd"><span class="tag">${q.m}</span><span>Simulado Solidário · ${NIV[q.n]} · ${q.p}</span></div><div class="eq-body"><div class="eq-main"><div class="eq-txt"><b>${esc(q.q)}</b></div><div class="eq-alts">${alts}</div></div>${side}</div></div>`}
function pagina(){const L=fil(),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));F.pg=Math.min(F.pg,pgs-1);
 const feitas=L.filter(q=>S.ssol[q.id]!=null).length,corr=L.filter(q=>cert(q)&&S.ssol[q.id]!=null),ac=corr.filter(q=>S.ssol[q.id]===q.c).length;
 const B0=Q.filter(q=>(!F.n||q.n===F.n)&&(!F.m||q.m===F.m)&&(!F.p||q.p===F.p));const R=q=>S.ssol[q.id]!=null,OK=q=>R(q)&&cert(q)&&S.ssol[q.id]===q.c,ER=q=>R(q)&&cert(q)&&S.ssol[q.id]!==q.c;
 const cnt={'':B0.length,nao:B0.filter(q=>!R(q)).length,fei:B0.filter(R).length,ok:B0.filter(OK).length,err:B0.filter(ER).length};
 const chips=[['','Todas'],['fei','✋ Marcadas'],['ok','✅ Certas'],['err','❌ Erradas'],['nao','Não respondidas']].map(([k,t])=>`<button type="button" class="chip${F.st===k?' on':''}" ${F.st===k?'aria-pressed="true"':''} onclick="ssSet('st','${k}')">${t} <span class="chip-n">${cnt[k]}</span></button>`).join('');
 const o=(v,t,c)=>`<option value="${v}" ${v==c?'selected':''}>${t}</option>`;
 const base=Q.filter(q=>!F.n||q.n===F.n);const ms=[...new Set(base.map(q=>q.m))],ps=[...new Set(Q.map(q=>q.p))];
 app.innerHTML=`<h1>Simulado Solidário</h1><p class="sub">${L.length} questões não oficiais, no estilo Encceja · ${feitas} respondidas${corr.length?` · ${ac} certas de ${corr.length} corrigidas`:''}</p>
 <div class="card" style="margin-bottom:16px"><div class="bar" style="margin:0"><select onchange="ssSet('n',this.value)">${o('','Médio e Fundamental',F.n)}${o('em','Ensino Médio',F.n)}${o('ef','Ensino Fundamental',F.n)}</select>
 <select onchange="ssSet('m',this.value)">${o('','Todas as matérias',F.m)}${ms.map(a=>o(a,a,F.m)).join('')}</select>
 <select onchange="ssSet('p',this.value)">${o('','Todas as provas',F.p)}${ps.map(a=>o(a,a,F.p)).join('')}</select>
 </div>
 <div class="chips rolo">${chips}</div></div>
 ${L.slice(F.pg*POR,F.pg*POR+POR).map(card).join('')||'<p class="sub">Nenhuma questão com esses filtros.</p>'}
 <div class="bar" style="justify-content:center;margin-top:14px"><button class="b" ${F.pg?'':'disabled'} onclick="ssPg(${F.pg-1})">← Anterior</button><span style="align-self:center">Página ${F.pg+1} de ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="ssPg(${F.pg+1})">Próxima →</button></div>`}
function videos(){const V=window.VCPA||[];
 const tit=f=>f.replace(/\s*\[[^\]]+\]\.mp4$/i,'').replace(/\.mp4$/i,'');
 app.innerHTML=`<h1>Videoaulas do CPA Digital</h1><p class="sub">${V.length} vídeos</p>`+(V.length?V.map(f=>`<div class="card" style="margin-bottom:16px"><b>${esc(tit(f))}</b><video controls preload="metadata" style="width:100%;max-height:70vh;margin-top:10px;border-radius:10px;background:#000" src="CPA Bahia/Videoaulas/${encodeURIComponent(f)}"></video></div>`).join(''):'<p class="sub">Nenhum vídeo encontrado na pasta CPA Bahia\\Videoaulas.</p>');}
window.EXTRA=Object.assign(window.EXTRA||{},{ssol:pagina,vcpa:videos});
if(typeof DESC!=='undefined'){DESC.ssol='Questões do site Simulado Solidário (Encceja), com gabarito e explicação.';DESC.vcpa='Videoaulas do AVA CPA Digital sobre agendamento, exames e redação.'}
})();
}catch(e){__falha('ssol_app',e)}

try{
/* Linguagem Diplomática: aulas liberadas de graça na conta do Guilber. Só a lista e o link; o vídeo toca no site deles */
(function(){
const U="https://linguagemdiplomatica.alpaclass.com/curso/",D=[["Português","vA7Q7l/aula/xhUzT1",["Orientação de Estudos","Do zero ao CACD: Aula 01, A Língua Portuguesa e o CACD","Do zero ao CACD: Aula 23, Regência Verbal e Nominal","Do zero ao CACD: Aula 26, Orações subordinadas substantivas e adjetivas","Literatura: Aula 01, Gregório de Matos","Literatura: Aula 03, Marília de Dirceu","Primeira fase: prova de 2025, parte 1","Primeira fase: prova de 2025, parte 2","Segunda fase: Resumo 02","Segunda fase: Redação 02"],0],["Inglês","wtCAJr/aula/HL5Ty3",["Orientação de Estudos","Leitura: Apresentação e Metodologia","Leitura: Aula 1, Absolutism","Leitura: Aula 2, The Social Contract","Gramática: Aula 8, Adjectives and Adverbs","Gramática: Aula 9, Prepositions","Redação: Apresentação do curso","Redação: Aula 2, Tipos de questão do CACD","Redação: Aula 6, How to Create an Outline","Primeira fase: prova de 2019, parte I","Primeira fase: prova de 2019, parte II","Primeira fase: prova de 2019, parte III","Segunda fase: Versão 02","Segunda fase: Redação 02"],0],["História Mundial e do Brasil","7CetZL/aula/J4PXB4",["Apresentação","História Mundial: Ementa","História Mundial: Indicações Bibliográficas","História Mundial: Aula 04, Revolução Industrial (parte 1)","História Mundial: Aula 10, O Concerto Europeu","História do Brasil: Ementa","História do Brasil: Indicações Bibliográficas","História do Brasil: Aula 2, Estrutura Político-Administrativa Colonial","História do Brasil: Aula 28, Agroexportação e a Hegemonia do Café"],4],["Política Internacional","uY3M09/aula/FcfKJ9",["Apresentação","Atualidades: Apresentação","Atualidades: Maio, semana 1, Acordo Mercosul-UE, reunião Lula-Trump e casos de Direito Internacional","Atualidades: Maio, semana 2, Trump e Putin em Pequim e a questão de Taiwan","Aula 01, Introdução ao curso (parte 1)","Aula 02, Teoria das Relações Internacionais (parte 1)","Aula 13, Mercosul I (parte 1)"],4],["Direito","O6uQEF/aula/PA42gn",["Apresentação","Aula 01, Norma, Ato e Personalidade Jurídica","Aula 07, Relações Diplomáticas e Consulares"],4],["Economia","1ctD4r/aula/d7GSuC",["Apresentação","Ementa e Indicação Bibliográfica","Aula 02, Elasticidade (parte 1)","Aula 17, Teorias do Comércio Exterior"],4],["Geografia","m7TRuK/aula/ysFnDS",["Apresentação","Aula 12, Blocos Econômicos (parte 1)","Aula 23, Geopolítica do Petróleo e Tensões na Nova Ordem Mundial"],4],["Espanhol","TNAwKu/aula/Q41BwF",["Apresentação dos cursos","Planejamento para Visualização de Aulas","Gramática: Aula 01, Alfabeto e Pronomes Pessoais","Leitura 2025: Aula 01","Segunda fase: Versão","Segunda fase: Resumo","Como enviar discursivas para correção","Avaliação gratuita de discursivas"],0]];
const st=document.createElement('style');st.textContent=`.ld-l{display:grid;gap:10px;margin-top:20px}.ld-l details{padding:0;margin:0}.ld-l summary{display:flex;align-items:center;gap:10px;min-height:56px;padding:12px 18px;cursor:pointer;list-style:none}.ld-l summary::-webkit-details-marker{display:none}
.ld-l summary b{flex:1;font-size:17px}.ld-l summary .sub{margin:0}.ld-l summary:after{content:"›";font-size:22px;color:var(--mut);transition:transform .15s}.ld-l details[open] summary:after{transform:rotate(90deg)}.ld-l summary:focus-visible{outline:3px solid var(--acc);outline-offset:-3px;border-radius:12px}
.ld-c{padding:0 18px 18px}.ld-c ol{margin:0 0 14px;padding:0;list-style:none}.ld-c li{padding:9px 0;border-top:1px solid var(--line);line-height:1.4}.ld-c a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none}@media(prefers-reduced-motion:reduce){.ld-l summary:after{transition:none}}`;document.head.appendChild(st);
window.__ldD=D;window.__ldN=D.reduce((s,d)=>s+d[2].length,0);
window.__ldLista=()=>`<div class="ld-l">${D.map(([m,u,l,q])=>`<details class="card"><summary><b>${m}</b><span class="sub">${l.length} vídeos${q?`, ${q} discursivas`:''}</span></summary><div class="ld-c"><ol>${l.map(t=>`<li>${t}</li>`).join('')}</ol><a class="b p" href="${U+u}" target="_blank" rel="noopener">Abrir no Linguagem Diplomática</a></div></details>`).join('')}</div>`;
})();
}catch(e){__falha('ld_aulas',e)}

try{
/* duração de cada aula, em segundos. O código é um resumo do vídeo: não mostra o link */
(function(){const D={"49d4575":1607,"ac706ed4":1882,"5a03771b":1851,"f78d4ee3":1773,"7f30cc4b":1645,"70a04fce":900,"c5b2cb75":2056,"caab9cd4":1986,"f7aa5ab4":1573,"e432c8c3":2267,"84da7841":2013,"4e3f43d9":2080,"735d500a":2663,"86fcd6f6":1555,"3a9cb0a4":1809,"9cf37dd2":1989,"31029a69":1869,"e85e8684":1343,"5d3f896a":1034,"d73f87fd":995,"f0a957a9":1642,"92bbe9ff":539,"9afb2c09":1261,"efd8ffac":2032,"7cc9f894":2693,"bcb1c192":2487,"7176b839":845,"d1138176":2443,"23af46b8":2058,"fc92f8e5":1319,"56352467":1438,"3bb7c44c":3025,"489266a0":3016,"5a260641":2687,"e7b66b95":1419,"dcc57c25":1793,"ace3314b":1814,"30ff7708":1783,"3e68f6ae":2016,"5f53dd91":839,"5222ad61":1557,"c03a40a6":739,"93f9d3e3":1492,"f0125838":1950,"4507e689":1744,"a59d4e71":1355,"c5986973":1646,"d3990153":2059,"5ac96179":1813,"a2c04e43":2069,"8ee0148f":1843,"36053b08":1646,"dc2b6b2a":1788,"447db959":1719,"f3de329c":2165,"7ca19d28":1906,"63ba2bc2":1377,"840a0bb1":1123,"8c9e6a30":2237,"d35b0661":1414,"ca6f8ae8":2149,"f4d3b67e":1252,"388312b7":1005,"cfe211d6":1450,"a103889b":2717,"ac914f23":1185,"3f780b95":2109,"7bd4c017":2106,"3acb6e03":2135,"59e2f93a":2050,"24cf240f":1660,"39f2048b":1831,"72509f10":1742,"37973684":1775,"75e31115":1686,"ad974b5b":1740,"7477f746":1754,"a6a98172":1818,"4a8ee61e":904,"600feba2":1810,"94a7b41b":1882,"b761d9fe":1889,"ac9979f5":1905,"9e78dea9":1645,"273f5cb4":1572,"46044fcf":1551,"e1c9b373":1804,"854c23c5":1583,"6e6e0b18":1574,"3574f699":1613,"f42c93d6":1378,"c43b4ab7":1566,"92c629e3":1586,"3fb2c0a7":1560,"3a29d14f":1659,"1f066a72":1590,"cb480cf2":1512,"fd8f7a77":1729,"4167ddec":1502,"da39e7db":1609,"2ab2b228":1876,"d00c583c":1956,"580b1f4c":1731,"562925ab":2101,"51113d0e":2321,"bd32fb24":2129,"fe5e9014":1844,"5428146d":2227,"6c8c12b":1796,"70059873":2497,"a0f22351":1869,"98d1fdae":2201,"7d842a36":2498,"ab512865":1883,"7613c91e":932,"77940a2c":2085,"e92b6d80":1897,"6385f4b0":1894,"3779ace2":2187,"b00b736":1955,"fc16dc5e":1834,"3c524d2a":2275,"2d148ec":1810,"45a41f6e":2171,"b59b1358":2054,"8ea44271":1923,"fe729d36":2001,"bf6350ec":2070,"fd1bdc7d":1968,"dad3dd40":1925,"3fee7f0":1868,"f3e8d37d":2108,"59761cf0":1803,"364e6f3e":1949,"f8deb63d":1863,"4b3f9ef1":1963,"2435e581":1829,"416b2530":1910,"653e412b":1974,"36aadca0":1295,"dd617460":1380,"475cf139":986,"a2db21f7":1264,"cd930d5c":1181,"46b40709":622,"889e9827":1836,"989f82a1":1714,"b98f902c":1623,"be16ebc3":2085,"49af0105":1830,"21a00d3d":1867,"9323fd27":1584,"a6a1e825":2030,"eececd5f":1800,"b1d54f6a":1760,"147f04c6":2053,"a68b823d":2030,"bdf3121b":1874,"89854d4d":2024,"ef8ebf85":2085,"72fbd350":2083,"8fb10a1b":1938,"3e48161a":1954,"aaa051de":1897,"cb05ee59":1910,"b750490f":2072,"589ace6c":1961,"729e83f7":2184,"f0285492":1994,"75eff983":2053,"432289ef":1893,"8dc38034":2248,"dbb300b1":1846,"13f41d5":1072,"6ec32a37":1817,"eeaf805f":1969,"690a6df5":2134,"1b4a3e9b":2056,"1edea9ac":1906,"8297db08":1850,"4a6fd9bf":2037,"860c18c9":1921,"9dda13b9":1880,"d7c72792":1974,"5be3ac14":2138,"2b3959d6":2043,"fd8115de":1857,"f9e44b9a":1828,"2bea64e0":1971,"832aa625":2147,"47e14d10":2139,"fcdb520a":1969,"196ade5a":1833,"db314263":1720,"cd49ba76":2322,"50500caa":1155,"fd42cd3f":1999,"5c07f7fe":910,"f2e65acf":1064,"4859eac9":2224,"a9e935c6":1972,"a0d0dd2f":439,"253093e5":2425,"aaa3a2e8":1536,"1a700099":1366,"96bf319e":814,"130aca12":797,"9ce27a91":1816,"33c3f9a3":1127,"1b93b5dd":1177,"ea7e9352":2090,"e4355a0c":776,"e1ea3fa2":1598,"74a2ac7b":1751,"7e27da4":1659,"1159256f":1800,"3528c22a":1361,"c53fb287":2018,"d63345b5":2007,"835c865c":1741,"144d2245":2834,"9e0b6d9a":2227,"7585f40b":1704,"d3ef9963":1774,"59c437f0":1948,"45396eb8":806,"15034453":1937,"9e36ddc6":1766,"4005bcd3":1795,"eb681291":1947,"7b9421c":2176,"a041a082":1924,"fbe8341d":1920,"cf0ff85d":1596,"1546dce4":1972,"615758e4":1557,"784ad7ff":1824,"7ee24025":1455,"9de5a940":1505,"354a67ad":1420,"72bf2c3a":1661,"adbcb002":1311,"df0908b4":1696,"b2c4ea9c":1176,"2cdc3c9c":1500,"2f318c81":1800,"a887e7ac":1038,"1f9ebf0":1974,"1d1125f8":1430,"9d86ab16":1744,"c7b48516":1352,"b44dcbac":1779,"1bc28c94":2388,"ba84a86b":1826,"a133d5e3":1360,"2d1b55bc":2378,"37477356":1345,"36fdd50d":1217,"4158481a":1604,"a6879ec2":999,"1e26fb23":1251,"fa23d68e":1763,"d72a7f3":1952,"72f7308b":1525,"f4c1ef08":1484,"73b30324":1487,"54bc1e30":1981,"b9d908a7":1786,"5f3d7b5a":1917,"f27cafca":1574,"516137ef":1860,"6091fc53":1992,"2e5add10":2520,"3f52bf87":2324,"74e61f5e":2679,"6f0082ca":2057,"38733b8e":2555,"cd39e33e":616,"209bb945":2259,"42d85072":2094,"e53ad8d3":2334,"cb81fcf3":1506,"38e8d6a0":1989,"4551e2d9":713,"c47c00ec":1413,"46795524":1080,"3def11b1":994,"c7d9b4b4":715,"85299d75":1182,"8edc6218":1720,"4e79a6d9":1698,"f015447d":1686,"82885237":1666,"a03c3721":1688,"6576f3c5":1781,"828322b9":608,"40b4fc6d":1605,"5e48f6c7":1611,"b5b31314":1599,"d662e784":1565,"b197d04d":1643,"e156f11d":1633,"2720037f":1635,"9c9cc70":1548,"c5c1ff44":1620,"ef697822":1286,"ef8b307c":1840,"dfd31ac8":1720,"78a1506f":1581,"bbcc75d7":1619,"1432b1f4":1547,"6f0c87d5":1472,"5d37fc2e":1676,"1b0f98f":1622,"5ce4d209":1542,"6d1530b1":658,"fd204380":1594,"ee17d883":1551,"dae2ca01":1539,"3f2de46c":1428,"9130deff":1112,"24811659":1534,"4fc47024":1520,"e6cd90e5":1619,"8900c531":1600,"187ef815":1608,"62ed0350":1671,"21de09c6":1838,"f02bb4fc":1881,"a8d752ef":1831,"ce3b5b24":1801,"91645e5a":1617,"72af1b5a":1630,"c7e7004d":1626,"9633b655":1807,"10f1b853":1872,"3f17d59a":1517,"a6913169":1318,"f311c10b":1798,"a35269de":1646,"edfe268a":1813,"e2166fcc":1907,"2dd5b3e9":1833,"ae8a9ec0":1519,"73f8cbea":1739,"1b526ece":1920,"7fe6d7dd":1661,"b489a312":1812,"30ae48dc":1705,"9582100a":1693,"fb096263":1859,"25272520":1431,"7b989927":1797,"848fb9a1":1798,"b9a40ac":1827,"50b9a0f4":1907,"c51484df":1860,"e9261db":1891,"c1eb5d02":1367,"a0115a82":1581,"f2f0d1f5":1669,"e91eace1":2036,"2ad86e83":2520,"46d5a9e7":2324,"97d14c7f":2679,"82064bf0":2057,"609699b4":2555,"7251f73b":1607,"9742ba87":1882,"3f4a7a59":1851,"c380f715":1645,"3d76cc85":1773,"eb154a8a":616,"32353923":2259,"befb6705":2094,"b37e963f":2334,"5ef36346":1506,"c972210e":1989,"c4eee038":713,"538a2ef5":1413,"72218c9a":1080,"efc034f6":994,"db7cee09":715,"8ca6bda3":1182,"d79f6e0a":2056,"e5bea965":900,"3ed1873a":1986,"c070305a":2267,"cb875528":1573,"504c9976":2663,"5ae2f4c8":2013,"2ad8d52c":2080,"c26c1fc7":1555,"27db7d4d":1809,"a4375ba9":1989,"fcd8f0c5":1869,"adfee227":1343,"8085e928":1034,"bdea1699":1642,"8922a78a":995,"164823e7":539,"4bcea86d":2032,"692bd4ae":1838,"763953e0":1881,"cd76c829":1831,"1d4dfab8":1801,"65849e03":1617,"21fb1ef9":1630,"963b35f5":1626,"b7b1abaa":1807,"7a9248bd":1872,"e272e79c":1517,"17d22c08":1318,"51409fac":1798,"8b2abdb6":1742,"b5ecd658":1686,"d5f30393":1740,"455b30ff":1698,"c6e33892":1754,"54990b8c":1686,"dd0db0c9":1666,"dc9b3cea":1688,"e1fbc707":1781,"2bc73302":608,"c7227505":1605,"dc08448f":1611,"4e6f6758":1599,"30ad6db0":1565,"421bd2e5":1645,"95246c5c":1551,"f17dd08b":1804,"2efe300":1574,"afc2ea95":1643,"8bda6003":2085,"696fb3f0":1830,"ea09608e":1867,"c1274395":1584,"82c653f2":2030,"471355fe":1800,"cca06ad":1760,"8189f921":2053,"4ac351a1":2030,"53a82509":1874,"2ba7f83a":2024,"52ec93f":2085,"965e3563":2083,"423f6ad3":1938,"9b0b3c09":1954,"bece3b55":1181,"b9816f19":622,"c6f335c4":1836,"d02d4ae5":1714,"5089a77e":1623,"a58ffb71":1818,"cd08f7fb":1633,"4d134148":1897,"9297215a":1810,"eb68e7d7":1635,"f247142c":1876,"d7956b9":904,"cf9d1bc":1548,"78c72df0":1956,"fa80cd97":1882,"2f76599b":1620,"89eb730f":1731,"6ddb18f8":1889,"c5482a49":1286,"20265c57":2101,"f610af5e":1905,"6130536c":1840,"605a1286":2129,"44c1d15":1646,"5bffa3a2":1720,"2ed43c9b":2321,"6ce34878":1813,"d384d77d":1581,"9243c775":2227,"3cb4c336":1907,"1df3e68a":1619,"844f9409":1844,"4ab20002":1833,"906c1efd":1547,"ecd98863":1869,"814c63f1":1519,"8509c837":1472,"e154cbf":1910,"42ffc96b":1739,"d1b0ab7d":1583,"8e604582":1796,"cdfd83ec":1920,"69bcddae":1613,"23432fa6":2072,"254db82":1661,"bfbc5c31":1378,"9cfe909e":1961,"8c25839f":1812,"52152048":1566,"4119ba2d":2184,"51d97fcd":1705,"cb8b7472":1586,"d7646c85":1994,"e475fc2c":1693,"b9cbfb1f":1659,"2b9e284":570,"25c2adde":970,"87e07afa":1764,"7059a67e":532,"ac030c2d":1302,"21a742c5":1774,"a06a7d1":1754,"95e85282":1818,"d6009d7":1242,"f62ce35e":2944,"395708a":3358,"10b89ad":2931,"c07df34b":2908,"fc98d6f2":3072,"5603e265":2441,"29f9f906":2912,"cc842adb":2522,"91672ac3":2984,"a2f15ea1":3240,"dbfc4133":2981,"ab326de":2014,"29c4d942":2738,"25f67663":2971,"1e56275a":2511,"ca5296d4":2721,"1eff7b57":686,"2824006e":2810,"a4274165":2670,"c8741137":2616,"f64d4d93":2885,"65eaafab":3023,"f8b76f0c":2320,"3ea308ba":2773,"3ad42955":3369,"df770b15":2858,"56fd15ef":2004,"39d1e99d":1635,"49e45300":3131,"c1be0768":1541,"9cc2ed57":5435,"7991ac19":5683,"e542de99":1291,"d659461a":5709,"717b5b2a":7849,"23ed4804":5120,"de57cdbf":4745,"c60e8407":5325,"dc1fb5d6":4934,"cc35daab":4985,"cfe1ec4e":4931,"98ac45b5":5145,"f9c96167":5021,"b1b4ddb2":4963,"2a3e4c0e":4696,"a2c49373":4818,"e3710c6c":4727,"aa0487c5":5666,"aef11f81":2662,"3f709252":7367,"f2686286":5156,"6dfc30e1":4603,"5083b5c2":5327,"cadd3fe7":5335,"746bacca":5078,"2ebde526":5327,"80f0ad80":5243,"ff6f2db6":5269,"cd498d70":3362,"5ef45135":5221,"7655b0bb":5426,"8f99b1a3":5328,"19de8894":5413,"9f3d6385":5337,"3d40126c":5300,"f28ebbf9":5344,"6ff4444a":5400,"130330b9":5196,"2380c24":4985,"2346df00":4910,"1108d75e":4811,"e17e1547":5121,"1c2f2a26":5129,"7f3f4934":5233,"21dca483":5325,"8b977f09":4824,"81d802d":5101,"b04f4148":5260,"eb77486e":4633,"46b56627":4849,"231970e7":5105,"574477f1":5225,"d67b8c39":5349,"d1f727ac":5202,"391efb07":244,"4bdcb4f9":297,"8b0263db":680,"1d8d756c":5505,"d8c23f91":5780,"1931b725":5724,"18031580":4669,"5f600f5b":5762,"d3e82f00":5538,"62b4c9d":5682,"29078d58":6360,"ab589abe":5722,"1b9e7b8c":4390,"d790ba50":5303,"d935784c":5591,"b252574b":5291,"95e656c":4935,"2ce8d32b":4877,"485dc6e1":5446,"f6c16e1b":6681,"cb871d2d":4739,"55bf7ae4":4647,"4a3b81c9":4631,"288a717f":4868,"7d27cdbb":5052,"270864f9":5395,"a0a31e16":5279,"a94f38f6":2628,"7b617ce9":5288,"6dfaad3b":5500,"bb1a72db":5155,"326ea03a":5252,"b8d399ed":5050,"e291c462":5568,"c9671124":5651,"8bed75c3":5883,"888e23d":5225,"758796b":5082,"59492cde":5240,"75aeca4b":5239,"2480f02e":5264,"668ba102":5009,"38889adc":5005,"ed3cbf41":5495,"5d24caae":4676,"92c9997e":5573,"4c5561d0":5506,"3380074a":5441,"87bf58e5":5684,"42d1e7b6":5273,"b87ceddd":5626,"9ab8025f":4654,"f249829e":5160,"4debcb2c":5450,"4ec9ecbe":5238,"47b76c03":5011,"56ba4921":5309,"c4cc6aa6":6002,"86ebf638":6301,"e7cb02b9":5434,"491e5c5e":9202,"7dab1f77":5669,"57ac29a3":4222,"1a7db9f7":5619,"93a25b65":5173,"84e1d4e6":6025,"2c5dad3b":4828,"cd4ca0f5":6064,"b2e5b037":6005,"b14b7214":5883,"4480b1b1":4835,"c768cc6a":4083,"153c7164":3815,"3f27ca03":3984,"fc4e09bb":4428,"5138110":2711,"3e5a490f":4633,"a226e1eb":5251,"942dd17f":5290,"3b502680":5155,"f7531b4b":4914,"893c5d56":4412,"f65e5847":4592,"a354f009":3698,"ef2185ba":4329,"4c3df9eb":4234,"3febc755":4144,"7e912117":5022,"971c5f70":3867,"80f4eaf8":5320,"de3bb335":4004,"b0321fd6":3565,"bffeecb":9173,"f9cba6f8":6754,"cf52d7ac":1988,"17b00cb6":5169,"306daaa":1941,"d4328f57":2144,"8a0696ec":5770,"9a7de054":4893,"9341d6eb":5493,"85e08d75":5068,"1c7178c2":4971,"dd1768eb":4664,"c0dd7913":4542,"fc9e830c":4777,"5431d18f":4188,"61e276d6":5128,"4c23cb69":4625,"6ca5539f":4755,"29be0ae":4537,"d49dba25":17277,"36a82185":5547,"d199181e":5586,"68d35298":5023,"49065e3c":5374,"b7a93577":5299,"52671708":5091,"e0c74f40":5491,"6a9ca513":5280,"1364258e":5293,"c1d267e6":4815,"44c3e92b":5413,"ba6d94d8":5693,"d97845cb":5153,"c549e455":5450,"65b28319":5234,"56d5388a":4867,"6409d527":5183,"fd607165":5268,"1b3e30f5":5328,"ed9d7e5e":5028,"d84a24b9":4669,"72cc7969":4940,"61379a9b":4909,"d61ae386":5132,"6288fa6c":5238,"29b45cea":4795,"ba84d9b7":5552,"833bf2fc":6399,"291804b4":5233,"4bc47836":4948,"f585bdb1":5118,"2092eae9":4580,"5e31acb":5303,"8706f589":5028,"5541c069":4841,"50a0920d":4637,"cf0b94de":4625,"c921f5f4":5273,"d025171f":4994,"de32bb62":4533,"959a874b":5067,"b44df9d9":5520,"8ab5e24c":5310,"98d040e1":5435,"abb0983e":5453,"117d7d7d":4961,"c13f344f":6044,"16931af6":5434,"f2a03869":5217,"aaa5f495":5389,"478f2b4d":5377,"792533ed":5341,"206de7e7":5114,"84b67db":5039,"b8e3b272":5522,"d9a4ba99":4772,"f397f4b1":4155,"5fa1d229":5253,"2012de5f":4789,"3625a64f":4797,"2918c345":4846,"1a73c219":4070,"e19905b0":5009,"801e003d":4768,"b06418f":4570,"bfa94505":4709,"be73cc0b":4612,"5f74e4a6":4635,"14172b6b":5506,"339c567f":5250,"fb9420ef":214,"5aa82c24":447,"755df00d":11737,"f96928a0":10184,"15343bff":12316,"2f9b84cd":11448,"4e901860":9868,"a1446118":11292,"7a26e709":11339,"dd39a93f":11514,"fa7a425":5139,"849256eb":11798,"a39464cc":11303,"d8704a99":321,"2ba9a837":10975,"9628a4bf":10742,"6950fabb":12855,"7a325a90":10873,"7afd29d1":11048,"d9b4c564":12634,"300d971f":11008,"457fa087":7325,"8c218073":13038,"afa2942e":9718,"d20e6768":11259,"cc21ca59":10341,"8647fa8":10911,"54509772":11155,"bd78affa":11136,"4cc7f0e0":51,"5f56498":4737};
const c=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16)};
window.__durAula=k=>{for(const x of String(k||'').split('\n')){const v=D[x.indexOf('gran:')===0?c('g:'+x.slice(5)):c('y:'+x.slice(3))];if(v)return v}return 0};
window.__durTxt=s=>{const m=Math.max(1,Math.round(s/60));return m<60?m+' min':Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')};
})();
}catch(e){__falha('duracao',e)}

try{
/* Minhas aulas na versão online: cada videoaula abre no YouTube */
(function(){
const nomeAula=n=>n.replace(/\.mp4$/i,'');
const cod=k=>encodeURIComponent(k).replace(/'/g,'%27');
let LV=[];
const vid=u=>{const m=String(u).match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);return m?m[1]:''};
/* de qual escola é o curso: Instituto Diplomacia ou Gran Cursos Online */
const ehGran=c=>!!c&&(c.fonte==='gran'||/^\s*Gran\b/i.test(c.nome||''));
const nomeC=c=>ehGran(c)?String(c.nome).replace(/^\s*Gran\s*[—–-]\s*/i,''):c.nome;
/* cada curso do Gran é um bloco só dele; as matérias ficam dentro (a ordem aqui é a ordem na tela) */
const GRUPOS=[{k:'slmb',re:/^SLMB\s*·\s*/,n:'Concurso de São Luís de Montes Belos',c:'São Luís',s:'Prefeitura, nível médio',u:['matéria','matérias']},
 {k:'red',re:/^(?=Redação Sob Medida|Análise por Bancas)/,n:'Curso de Redação',c:'Redação',s:'Treino de discursivas',u:['módulo','módulos']},
 {k:'out',re:/^/,n:'Outros cursos do Gran',c:'Gran',s:'',u:['curso','cursos']}];
const grupoDe=c=>GRUPOS.find(g=>g.re.test(nomeC(c)));
const matDe=c=>nomeC(c).replace(grupoDe(c).re,'');
const escola=c=>ehGran(c)?'Gran · '+grupoDe(c).n:'Instituto Diplomacia';
const rotulo=c=>ehGran(c)?grupoDe(c).c+' · '+matDe(c):c.nome;
const pl=(n,s,p)=>n+' '+(n===1?s:p);
const bot=(u,t,k)=>{const i=LV.push({u,t,k})-1,r=window.__vtGet&&window.__vtGet(k||('yt:'+vid(u)));return`<button class="b p" type="button" onclick="__ytVer(${i})" style="white-space:nowrap">${r?'⏱️ Continuar '+__vtHm(r.t):'▶️ Assistir'}</button>`};
const pcss=document.createElement('style');pcss.textContent=`#ytPlayer{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px}
#ytPlayer .yt-box{width:min(980px,100%);max-height:100%;overflow:auto;background:var(--card);color:var(--ink);border-radius:14px}
#ytPlayer .yt-hd{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 12px}
#ytPlayer .yt-hd b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#ytPlayer .yt-v{position:relative;aspect-ratio:16/9;background:#000}#ytPlayer iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#ytPlayer .yt-ft{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:10px 12px;font-size:14px}
#ytPlayer .yt-ft a{color:var(--mut);font-size:13px}
body.yt-on{overflow:hidden}
@media(max-width:760px){#ytPlayer{padding:0;align-items:center}#ytPlayer .yt-box{border-radius:0}}
.aulas-grupo-h{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 12px;margin:32px 0 12px}
.aulas-grupo-h h2{margin:0}
.aulas-grupo-h .sub{margin:0;font-size:14px}
.aulas-esc{margin:18px 0 0}
.aulas-esc .chip{font-size:14px;padding:7px 14px}
p.aulas-escola{margin:-4px 0 10px;font-size:14px}
.sala-v.sala-fora{aspect-ratio:auto;height:auto;background:var(--hov);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:28px 16px;text-align:center;border-radius:12px}
.sala-v.sala-fora p{margin:0}
.gran-lista{display:grid;gap:24px;margin-top:20px}
.card.gran-curso{padding:0;overflow:hidden;margin:0}
.gran-curso header{padding:18px 20px 14px;background:var(--gc);color:var(--gt)}
.gran-curso header h2{margin:0;color:inherit;font-size:21px;line-height:1.25;text-wrap:balance}
.gran-curso header p{margin:4px 0 10px;font-size:14px;color:inherit}
.gran-curso header .aulas-prog{color:inherit;margin:0}
.gran-curso header .meter{background:var(--gm)}.gran-curso header .meter i{background:var(--gt)}
.gran-slmb{--gc:#0f3742;--gt:#fff;--gm:rgba(255,255,255,.25)}
.gran-red{--gc:#f2b705;--gt:#2a1f00;--gm:rgba(42,31,0,.2)}
.gran-out{--gc:var(--hov);--gt:var(--ink);--gm:var(--line)}
.gran-mat{display:grid;grid-template-columns:minmax(0,1fr) minmax(120px,260px) 14px;align-items:center;gap:4px 18px;width:100%;min-height:56px;padding:10px 20px;border:0;border-radius:0;border-top:1px solid var(--line);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.gran-mat:first-child{border-top:0}.gran-mat:hover{background:var(--hov)}.gran-mat:focus-visible{outline:3px solid var(--acc);outline-offset:-3px}
.gran-mat b{font-size:16px;line-height:1.3}.gran-mat .aulas-prog{margin:0}.gran-mat .aulas-prog span{min-width:86px;text-align:right;font-variant-numeric:tabular-nums}
.gran-ir{font-size:20px;color:var(--mut)}
.gran-nota{margin:0;padding:10px 20px 12px;border-top:1px solid var(--line);font-size:13px;color:var(--mut)}
@media(max-width:620px){.gran-curso header{padding:16px 16px 12px}.gran-mat{grid-template-columns:minmax(0,1fr) 14px;padding:10px 16px}.gran-mat .aulas-prog{grid-column:1;grid-row:2}.gran-ir{grid-column:2;grid-row:1/3}.gran-nota{padding:10px 16px 12px}}`;document.head.appendChild(pcss);
window.__ytFecha=()=>{if(window.__pipFecha)__pipFecha(true);const at=window.__ytAtual;if(at&&at.tocou&&window.__vtTick)window.__vtTick(at.k,at.t,at.d,true);window.__ytAtual=null;const o=document.getElementById('ytPlayer');if(o)o.remove();document.body.classList.remove('yt-on')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')__ytFecha()});
window.__ytVer=i=>{const v=LV[i];if(!v)return;const id=vid(v.u);__ytFecha();const vk=v.k||('yt:'+id),vr=ondeP(vk);window.__ytAtual={k:vk,t:vr?vr.t:0,d:vr?vr.d:0};
 const o=document.createElement('div');o.id='ytPlayer';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',v.t);
 o.innerHTML=`<div class="yt-box"><div class="yt-hd"><b>${esc(v.t)}</b><button class="b" type="button" onclick="__ytFecha()">✕ Fechar</button></div>
 <div class="yt-v">${id?`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1${vr?'&start='+vr.t:''}&origin=${encodeURIComponent(location.origin)}" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:''}</div>
 <div class="yt-ft">${v.k?`<label><input type="checkbox" ${vistaK(v.k)?'checked':''} onchange="__ytMarca('${cod(v.k)}',this.checked,this)"> marcar como vista</label>`:'<span></span>'}${id?'<button class="b pip-bt" type="button" onclick="__pip(this)">📺 Imagem em imagem</button>':''}<a href="${esc(v.u)}" target="_blank" rel="noopener">O vídeo não abriu aqui? Abrir no YouTube</a></div></div>`;
 o.onclick=e=>{if(e.target===o)__ytFecha()};document.body.appendChild(o);document.body.classList.add('yt-on');const fr=o.querySelector('iframe');if(fr&&window.__ytOuvir)__ytOuvir(fr);o.querySelector('.yt-hd button').focus()};
const busca=(ph)=>`<div class="bar" style="margin-top:8px"><input id="aq" placeholder="${ph}" value="${esc(AQ)}" oninput="AQ=this.value;window.__aulasFiltra&&__aulasFiltra()" style="width:280px;max-width:100%"></div>`;
const vista=k=>`<td style="white-space:nowrap"><label><input type="checkbox" ${vistaK(k)?'checked':''} onchange="__ytMarca('${cod(k)}',this.checked,this)"> vista</label></td>`;
const SEP='\n',chaves=k=>String(k).split(SEP).filter(Boolean),vistaK=k=>chaves(k).some(x=>S.aulaOk[x]);
const oculta=k=>{try{return chaves(k).some(x=>S.aulaNao&&S.aulaNao[x])}catch(e){return false}};
/* minuto para abrir o vídeo: vale também para a aula que já contou como vista (aos 90%), senão ela reabria no começo */
const ondeP=k=>{const r=window.__vtRec&&__vtRec(k);return r&&r.t>=5?r:null};
const TXA=a=>'aula '+a.n+' '+a.t;
let SHOWO=false,AV=null,LADO=false;try{LADO=localStorage.getItem('sala_lado')==='0'}catch(e){}
/* escola escolhida na lista de cursos (fica guardada neste aparelho) */
let ESC='inst';try{const e=localStorage.getItem('aulas_escola');ESC=['gran','ld'].includes(e)?e:'inst'}catch(e){}
const guardaEsc=e=>{ESC=e;try{localStorage.setItem('aulas_escola',e)}catch(x){}};
window.__aulasAbre=i=>{AC=i;AV=null;AQ='';render();window.scrollTo(0,0)};
window.__aulasEsc=e=>{guardaEsc(['gran','ld'].includes(e)?e:'inst');render();window.scrollTo(0,0)};
const botSala=(ci,ai,k)=>{const r=window.__vtGet&&window.__vtGet(k);return`<button class="b p" type="button" onclick="__salaIr(${ci},${ai})" style="white-space:nowrap">${r?'⏱️ Continuar '+__vtHm(r.t):'▶️ Assistir'}</button>`};
window.__ytOculta=(k,v)=>{if(!S.aulaNao)S.aulaNao={};for(const x of chaves(decodeURIComponent(k))){if(v)S.aulaNao[x]=true;else delete S.aulaNao[x]}save();render()};
window.__ytMostraO=()=>{SHOWO=!SHOWO;render()};
window.__salaIr=(ci,ai)=>{if(page!=='aulas')go('aulas');AC=ci;AV=ai;AQ='';render();window.scrollTo(0,0)};
(window.__onde=window.__onde||{}).aulas={le:()=>AC==null?null:[AC,AV],poe:v=>{AC=v[0];AV=v[1]}};window.__salaVai=i=>{AV=i;render();window.scrollTo(0,0)};
window.__salaLado=()=>{LADO=!LADO;try{localStorage.setItem('sala_lado',LADO?'0':'1')}catch(e){}const sl=document.querySelector('.sala'),tg=document.getElementById('salaTg');if(sl)sl.classList.toggle('fechada',LADO);if(tg)tg.setAttribute('aria-expanded',LADO?'false':'true')};
window.__salaSai=()=>{window.__ytFecha&&__ytFecha();AV=null;render()};
window.__salaMarca=(k,i,v,el)=>{if(!window.__okMarca(v,el))return;for(const x of chaves(decodeURIComponent(k))){if(v)S.aulaOk[x]=true;else delete S.aulaOk[x]}save();const b=document.getElementById('si'+i);if(b){b.classList.toggle('vista',v);const n=b.querySelector('.n');if(n){const a=(window.AULAS_INST||[])[AC];n.textContent=v?'✓':(a&&a.aulas[i]?a.aulas[i].n:'')}}};
window.__aulaOculta=oculta;window.__aulaK=u=>kaula(u);
window.__aulasZera=()=>{MAPA=null;MI=null;window.__aulasV=(window.__aulasV||0)+1};
window.__ytMarca=(k,v,el)=>{if(!window.__okMarca(v,el))return;for(const x of chaves(decodeURIComponent(k))){if(v)S.aulaOk[x]=true;else delete S.aulaOk[x]}save();render()};
let MAPA=null;const mapa=()=>{if(MAPA)return MAPA;MAPA={};const Y=window.YT||{};for(const f in Y){const id=vid(Y[f]);if(id)(MAPA[id]=MAPA[id]||[]).push(f)}
 /* aula do Gran que ganhou cópia no YouTube: a marca de vista feita antes continua valendo */
 for(const c of window.AULAS_INST||[])for(const a of c.aulas||[]){if(!a.g||!a.u)continue;const id=vid(a.u);if(id)(MAPA[id]=MAPA[id]||[]).push('gran:'+a.g)}return MAPA};
/* aula que abre no site do Gran (sem cópia no YouTube): chave própria, para a marca de vista */
const gid=u=>{const m=/^https:\/\/www\.grancursosonline\.com\.br\/aluno\/.*\/v\/([^\/?#]+)$/.exec(String(u||''));if(!m)return'';try{return decodeURIComponent(m[1])}catch(e){return m[1]}};
const kaula=u=>{const id=vid(u),g=id?'':gid(u);if(g)return'gran:'+g;return['yt:'+id,...(mapa()[id]||[])].join(SEP)};
/* para as Horas de estudo: o vídeo pertence a qual curso, qual é o número e o título da aula */
let MI=null,MIn=-1;window.__aulaInfo=k=>{const id=(String(k||'').match(/yt:([\w-]{11})/)||[])[1];if(!id)return null;const AI=window.AULAS_INST||[];
 if(!MI||MIn!==AI.length){MI={};MIn=AI.length;for(const c of AI)for(const a of c.aulas||[]){if(!a.u)continue;const v=vid(a.u);if(v&&!MI[v])MI[v]={curso:c.nome,n:a.n,t:a.t}}}
 return MI[id]||null};
window.EXTRA=window.EXTRA||{};
window.EXTRA.aulas=function(){LV=[];window.__aulasFiltra=null;const AI=window.AULAS_INST||[],CN=window.YT_CANAL||[],qq=()=>String(AQ||'').toLowerCase();
 /* a busca só troca a lista (sem redesenhar a página), para o teclado do iPhone não bagunçar a tela */
 const liga=f=>{window.__aulasFiltra=()=>{const el=document.getElementById('aulasLista');if(el)el.innerHTML=f()};return`<div class="aulas-lista" id="aulasLista">${f()}</div>`};
 const vt=k=>window.__vtGet?window.__vtGet(k):null,
hm=window.__vtHm||(x=>x);
 const prog=(f,t)=>`<div class="aulas-prog"><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${f}"><i style="width:${t?Math.round(f/t*100):0}%"></i></div><span>${f}/${t} vistas</span></div>`;
 const botGran=(u,sl)=>`<a class="b p" href="${esc(u)}"${sl?` onclick="setTimeout(()=>__salaIr(${sl[0]},${sl[1]}),80)"`:''} target="_blank" rel="noopener" style="white-space:nowrap;text-decoration:none" title="Abre no site do Gran, com a sua conta">▶️ Assistir no Gran</a>`;
 const pdf=(c,n)=>window.__matTem&&__matTem(c.nome,n)?' <span class="tem-pdf">📄 PDF</span>':'';
 const dur=k=>{const v=(window.__durAula&&__durAula(k))||(vt(k)||{}).d||0;return v?`<span class="aula-d">${window.__durTxt(v)}</span> `:''};
 const linha=(n,tt,u,k,sl,px)=>{if(!u)return`<div class="aula fora"><span class="aula-n">${n}</span><span class="aula-t">${esc(tt)}<small>Só no site do curso</small></span></div>`;
  const v=vistaK(k),r=vt(k);
  return`<div class="aula${v?' vista':''}${oculta(k)?' oculta':''}"><span class="aula-n">${v?'✓':n}</span><span class="aula-t">${dur(k)}${esc(tt)}${px||''}${r?`<small>Parou em ${hm(r.t)}${r.d?` de ${hm(r.d)}`:''}</small>`:''}</span>
  <span class="aula-a">${!vid(u)&&gid(u)?botGran(u,sl):sl?botSala(sl[0],sl[1],k):bot(u,n?`Aula ${n} · ${tt}`:tt,k)}<label class="aula-v"><input type="checkbox" ${v?'checked':''} onchange="__ytMarca('${cod(k)}',this.checked,this)"> vista</label>${k.indexOf('yt:')===0||k?(oculta(k)?`<button type="button" class="aula-x rest" title="Mostrar de novo" aria-label="Mostrar de novo" onclick="__ytOculta('${cod(k)}',false)">↩</button>`:`<button type="button" class="aula-x" title="Não quero mais ver esta aula" aria-label="Não quero mais ver esta aula" onclick="__ytOculta('${cod(k)}',true)">✕</button>`):''}</span></div>`};
 if(AC==='canal'){
  app.innerHTML=`<div class="bar"><button class="b" onclick="__aulasAbre(null)">‹ Voltar</button></div><h1 class="aulas-h">Canal do Instituto Diplomacia</h1><p class="sub">${CN.length} vídeos públicos</p>${busca('Buscar vídeo...')}
  ${liga(()=>__fz.filtra(CN,x=>x.t,AQ).map(x=>linha('',x.t,x.u,'yt:'+vid(x.u))).join('')||'<p class="empty">Nenhum vídeo com esse nome.</p>')}`;return}

 if(AC!==null&&AI[AC]&&AV!==null&&AI[AC].aulas[AV]&&AI[AC].aulas[AV].u){const c=AI[AC],a=c.aulas[AV],k=kaula(a.u),id=vid(a.u),vr=ondeP(k);
  const com=c.aulas.map((x,i)=>x.u&&(i===AV||!oculta(kaula(x.u)))?{x,i}:null).filter(Boolean),pos=com.findIndex(o=>o.i===AV),ant=com[pos-1],prox=com[pos+1],nv=com.filter(o=>vistaK(kaula(o.x.u))).length;
  const itens=()=>c.aulas.map((x,i)=>{if(!x.u)return`<div class="sala-it fora"><span class="n">${x.n}</span><span class="t">${esc(x.t)}<small>Só no site do curso</small></span></div>`;
    const kk=kaula(x.u),v=vistaK(kk),r=vt(kk);return`<button type="button" class="sala-it${i===AV?' atual':''}${v?' vista':''}" id="si${i}" onclick="__salaVai(${i})"${i===AV?' aria-current="true"':''}><span class="n">${v?'✓':x.n}</span><span class="t">${dur(kk)}${esc(x.t)}${pdf(c,x.n)}${r&&!v?`<small>Parou em ${hm(r.t)}</small>`:''}</span></button>`}).join('');
  /* esta aula já está aberta: só atualiza a lista. O player nunca é recriado, para o vídeo não parar nem voltar */
  const viva=id&&document.querySelector('#app .sala[data-id="'+id+'"]');
  if(viva&&window.__salaOn&&viva.querySelector('.sala-v iframe,.sala-v video')){const LL=document.getElementById('salaLista'),ck=document.getElementById('salaCk');if(LL){const y=LL.scrollTop;LL.innerHTML=itens();LL.scrollTop=y}if(ck)ck.checked=vistaK(k);return}
  window.__ytFecha&&__ytFecha();window.__ytAtual={k,t:vr?vr.t:0,d:vr?vr.d:0};window.__salaOn=true;
  app.innerHTML=`<div class="bar"><button class="b" type="button" onclick="__salaSai()">‹ ${esc(rotulo(c))}</button><button class="b sala-tg" type="button" id="salaTg" onclick="__salaLado()" title="Mostrar ou esconder a lista de aulas" aria-label="Mostrar ou esconder a lista de aulas" aria-expanded="${LADO?'false':'true'}">☰</button></div>
  <div class="sala${LADO?' fechada':''}" data-id="${id||''}"><div class="sala-main">
   <div class="sala-v${id?'':' sala-fora'}">${id?`<iframe id="salaFr" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1${vr?'&start='+vr.t:''}&origin=${encodeURIComponent(location.origin)}" title="${esc(a.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:`${botGran(a.u)}`}</div>
   <h1 class="aulas-h sala-t">Aula ${a.n} · ${esc(a.t)}</h1>
   <div class="sala-bar"><label class="aula-v"><input type="checkbox" id="salaCk" ${vistaK(k)?'checked':''} onchange="__salaMarca('${cod(k)}',${AV},this.checked,this)"> marcar como vista</label>
    <span>${ant?`<button class="b" type="button" onclick="__salaVai(${ant.i})">‹ Anterior</button>`:''}${prox?`<button class="b p" type="button" onclick="__salaVai(${prox.i})">Próxima ›</button>`:''}</span>
    ${id?'<button class="b pip-bt" type="button" onclick="__pip(this)">📺 Imagem em imagem</button>':''}${id?`<a href="${esc(a.u)}" target="_blank" rel="noopener">Não abriu? Abrir no YouTube</a>`:''}</div>
   <div class="card sala-mat" id="salaMat"><p class="sub">⏳ PDFs…</p></div>
  </div><div class="sala-lat"><h2>Aulas do curso</h2>${prog(nv,com.length)}<div class="sala-lista" id="salaLista">${itens()}</div></div></div>`;
  const fr=document.getElementById('salaFr');if(fr&&window.__ytOuvir)__ytOuvir(fr);
  const at=document.getElementById('si'+AV),LL=document.getElementById('salaLista');if(at&&LL)LL.scrollTop=Math.max(0,at.offsetTop-LL.clientHeight/3);window.scrollTo(0,0);
  const meu=AV;
  window.__matIdx&&__matIdx().then(ix=>{const el=document.getElementById('salaMat');if(!el||AV!==meu)return;
   const{a:d,o:res}=__matDe(ix,c.nome,a.n);if(!d.length&&!res.length){el.remove();return}
   const li=o=>`<li><a href="#" onclick="__matAbre(${o.i});return false">📄 ${esc(__matNome(o.m[1]))}</a> <span class="sub">${(o.m[3]/1048576).toFixed(1)} MB</span></li>`;
   el.innerHTML=(d.length?`<h2>PDF desta aula</h2><div class="mat-bt">${d.map(o=>`<button type="button" class="b p" onclick="__matAbre(${o.i})">📄 ${esc(__matNome(o.m[1]))}</button>`).join('')}</div>`:'')+(res.length?`<details><summary>Outros PDFs do curso (${res.length})</summary><ul class="sala-ul">${res.map(li).join('')}</ul></details>`:'')+'<div id="matM" class="sub"></div>'}).catch(()=>{const el=document.getElementById('salaMat');if(el)el.innerHTML='<p class="sub">⚠️ Não consegui carregar os PDFs agora.</p>'});
  return}
 if(AC!==null&&AI[AC]){const c=AI[AC],com=c.aulas.filter(a=>a.u&&!oculta(kaula(a.u))),f=com.filter(a=>vistaK(kaula(a.u))).length,nO=c.aulas.filter(a=>a.u&&oculta(kaula(a.u))).length;guardaEsc(ehGran(c)?'gran':'inst');
  app.innerHTML=`<div class="bar"><button class="b" onclick="__aulasAbre(null)">‹ Voltar</button></div><h1 class="aulas-h">${esc(ehGran(c)?matDe(c):c.nome)}</h1><p class="sub aulas-escola">${escola(c)}</p>${prog(f,com.length)}${busca('Buscar aula...')}
  ${liga(()=>__fz.filtra(c.aulas,TXA,AQ).filter(a=>SHOWO||!a.u||!oculta(kaula(a.u))).map(a=>linha(a.n,a.t,a.u,a.u?kaula(a.u):'',[AC,c.aulas.indexOf(a)],pdf(c,a.n))).join('')||'<p class="empty">Nenhuma aula com esse nome.</p>')}${nO?`<p class="aulas-oc"><button type="button" class="b" onclick="__ytMostraO()">${SHOWO?'Esconder':'Mostrar'} ocultas (${nO})</button></p>`:''}`;return}
 /* cursos separados por escola, sem perder o índice de cada um em AULAS_INST */
 const ins=[],gra=[];AI.forEach((c,i)=>(ehGran(c)?gra:ins).push(i));
 const nVid=L=>L.reduce((n,i)=>n+AI[i].aulas.filter(a=>a.u).length,0),tI=nVid(ins),tG=nVid(gra);
 const E=ESC==='ld'&&window.__ldLista?'ld':gra.length&&ESC==='gran'?'gran':'inst',daE=c=>(ehGran(c)?'gran':'inst')===E;
 const abas=gra.length?`<div class="chips aulas-esc" role="group" aria-label="Escolher a escola">${[['inst','Instituto Diplomacia',tI],['gran','Gran Cursos Online',tG],...(window.__ldLista?[['ld','Linguagem Diplomática',__ldN]]:[])].map(([v,t,n])=>`<button type="button" class="chip${E===v?' on':''}" aria-pressed="${E===v}" onclick="__aulasEsc('${v}')">${t} <span class="chip-n">${n}</span></button>`).join('')}</div>`:'';
 /* aulas começadas e não terminadas, da mais recente para a mais antiga (só da escola escolhida) */
 const cont=[],visto=new Set();AI.forEach(c=>{if(!daE(c))return;c.aulas.forEach(a=>{if(!a.u)return;const id=vid(a.u);if(visto.has(id))return;const k=kaula(a.u),r=vt(k);if(oculta(k))return;if(r&&!vistaK(k)){visto.add(id);cont.push({c,a,k,r})}})});
 cont.sort((x,y)=>(y.r.ts||0)-(x.r.ts||0));
 const blocoCont=cont.length?`<h2>Continuar</h2><div class="aulas-cont">${cont.slice(0,3).map(x=>`<div class="card aula-cont"><span class="sub">${esc(rotulo(x.c))}</span><b>Aula ${x.a.n} · ${esc(x.a.t)}</b>
  <div class="meter"><i style="width:${x.r.d?Math.min(100,Math.round(x.r.t/x.r.d*100)):0}%"></i></div>${botSala(AI.indexOf(x.c),x.c.aulas.indexOf(x.a),x.k)}</div>`).join('')}</div>`:'';
 const cartao=i=>{const c=AI[i],com=c.aulas.filter(a=>a.u&&!oculta(kaula(a.u))),f=com.filter(a=>vistaK(kaula(a.u))).length,sem=c.aulas.filter(a=>!a.u).length;
  return`<button type="button" class="card aulas-curso" onclick="__aulasAbre(${i})"><b>${esc(nomeC(c))}</b><span class="sub">${pl(com.length,'vídeo','vídeos')}${(n=>n?` · ${n===com.length?'abre':pl(n,'abre','abrem')} no site do Gran`:'')(com.filter(a=>!vid(a.u)).length)}${sem?` · ${sem} só no site do curso`:''}</span>${prog(f,com.length)}</button>`};
 const grupo=(cls,tit,info,itens)=>`<section class="aulas-grupo ${cls}"><div class="aulas-grupo-h"><h2>${tit}</h2><span class="sub">${info}</span></div><div class="aulas-cursos">${itens}</div></section>`;
 const conta=i=>{const com=AI[i].aulas.filter(a=>a.u&&!oculta(kaula(a.u)));return[com.filter(a=>vistaK(kaula(a.u))).length,com.length,com.filter(a=>!vid(a.u)).length]};
 const blocoGran=g=>{const L=gra.filter(i=>grupoDe(AI[i])===g);if(!L.length)return'';const N=L.map(conta),f=N.reduce((s,x)=>s+x[0],0),t=N.reduce((s,x)=>s+x[1],0),fora=N.reduce((s,x)=>s+x[2],0);
  return`<section class="card gran-curso gran-${g.k}" aria-labelledby="gran-${g.k}"><header><h2 id="gran-${g.k}">${g.n}</h2><p>${[g.s,pl(L.length,...g.u),pl(t,'aula','aulas')].filter(Boolean).join(', ')}</p>${prog(f,t)}</header>
  <div class="gran-mats">${L.map((i,j)=>{const[a,b]=N[j];return`<button type="button" class="gran-mat" onclick="__aulasAbre(${i})"><b>${esc(matDe(AI[i]))}</b>${prog(a,b)}<span class="gran-ir" aria-hidden="true">›</span></button>`}).join('')}</div></section>`};
 app.innerHTML=`<h1>Minhas aulas</h1>${abas}${blocoCont}
 ${E==='inst'?grupo('aulas-inst','Instituto Diplomacia',`${pl(ins.length,'curso','cursos')} · ${pl(tI,'vídeo','vídeos')}`,ins.map(cartao).join('')+`<button type="button" class="card aulas-curso" onclick="__aulasAbre('canal')"><b>Canal do Instituto Diplomacia</b><span class="sub">${CN.length} vídeos públicos</span></button>`)
  :E==='ld'?__ldLista():`<div class="gran-lista">${GRUPOS.map(blocoGran).join('')}</div>`}`};
/* Painel: a última aula começada e não terminada */
function painelAula(){if(document.getElementById('painelAula'))return;const hero=document.querySelector('#app > .hero');if(!hero)return;
 const AI=window.AULAS_INST||[];let x=null;
 AI.forEach(c=>c.aulas.forEach(a=>{if(!a.u)return;const k=kaula(a.u),r=window.__vtGet&&window.__vtGet(k);if(r&&!oculta(k)&&!vistaK(k)&&(!x||(r.ts||0)>(x.r.ts||0)))x={c,a,k,r}}));
 if(!x)return;LV=[];const pc=x.r.d?Math.min(100,Math.round(x.r.t/x.r.d*100)):0;
 hero.insertAdjacentHTML('afterend',`<div class="card aula-cont painel-aula" id="painelAula"><span class="painel-aula-l">Continuar assistindo</span><b>Aula ${x.a.n} · ${esc(x.a.t)}</b><span class="sub">${esc(rotulo(x.c))}</span><div class="meter"><i style="width:${pc}%"></i></div>${botSala(AI.indexOf(x.c),x.c.aulas.indexOf(x.a),x.k)}</div>`)}
const rp=window.render;window.render=function(){if(window.__salaOn&&!(page==='aulas'&&AC!==null&&AV!==null)){if(!(window.__pipAberto&&__pipAberto()))window.__ytFecha&&__ytFecha();window.__salaOn=false;if(page!=='aulas')AV=null}const o=rp.apply(this,arguments);try{if(page==='inicio'&&window.__privOk)painelAula()}catch(e){}return o};
window.__aulaVista=u=>{try{return vistaK(kaula(u))}catch(e){return false}};
})();
}catch(e){__falha('aulas_pg',e)}

try{
/* Questões do Instituto Diplomacia: itens Certo/Errado por matéria (dados protegidos por senha) */
(function(){
let I=[],P=[];window.__instRecarrega=()=>{const o=window.INST||{};I=o.q||[];P=o.p||[]};window.__instRecarrega();
S.inst=S.inst||{};
const F={m:'',st:'',pg:0,b:''},LT={C:'Certo',E:'Errado'};
const R=x=>S.inst[x.id]!=null,OK=x=>R(x)&&x.g&&S.inst[x.id]===x.g,ER=x=>R(x)&&x.g&&S.inst[x.id]!==x.g;
const NOTA=x=>!!(x.ec&&x.ev&&x.ev!==x.g);
const est=(x,k)=>k==='nota'?NOTA(x):k==='nao'?!R(x):k==='fei'?R(x):k==='ok'?OK(x):ER(x);
const TXI=x=>x.t+' '+(x.x!=null?P[x.x]||'':'');
function fil(){const q=F.b.trim()?__fz.acha(I,TXI,F.b):null;return I.filter(x=>(!F.m||x.m===F.m)&&(!q||q.m.has(x))&&(!F.st||window.PIN.has(x.id)||est(x,F.st)))}
window.instSet=(k,v)=>{window.PIN.clear();F[k]=v;F.pg=0;render()};
window.instPg=n=>{window.PIN.clear();F.pg=n;render();scrollTo(0,0)};
window.instResp=(id,r)=>{window.PIN.add(id);const x=I.find(i=>i.id===id);
 if(S.inst[id]===r)delete S.inst[id];else{S.inst[id]=r;if(x&&x.g){const mc=window.__matCod?__matCod(x.m):'';S.hist.push(mc?[Date.now(),r===x.g?1:0,mc]:[Date.now(),r===x.g?1:0])}if(!S.dias.includes(hoje()))S.dias.push(hoje())}
 save();const y=scrollY;render();scrollTo(0,y)};
const css=document.createElement('style');css.textContent='.inst-q .txt{white-space:pre-wrap}.inst-q details{margin:4px 0 10px}.inst-q summary{cursor:pointer;font-weight:600;color:var(--acc);padding:6px 0}.inst-q details .txt{max-height:60vh;overflow:auto;padding:10px 12px;border:1px solid var(--line);border-radius:10px;margin-top:6px}';document.head.appendChild(css);
function card(x){const r=S.inst[x.id];
 const tx=x.x!=null?`<details><summary>📖 Ler o texto</summary><div class="txt">${esc(P[x.x]||'')}</div></details>`:'';
 const meta=`<div class="meta"><span class="tag">${esc(x.m)}</span><span>Instituto · questão ${x.n}${x.d?' · discursiva':''}</span>${x.rv?'<span class="tag" style="background:#fef3c7;color:#92400e" title="O gabarito desta questão veio com erro no arquivo e será conferido no site do Instituto">⚠️ gabarito em revisão</span>':''}</div>`;
 if(x.d)return`<div class="q inst-q">${meta}${tx}<div class="txt">${esc(x.t)}</div></div>`;
 const fb=r?`<div class="fb ${r===x.g?'ok':'bad'}"><b>${r===x.g?'✔ Você acertou.':'✘ Você errou.'} Gabarito: ${LT[x.g]}.</b>${x.rv?'<div class="eq-lbl" style="margin:6px 0 2px;color:#b45309">⚠️ Gabarito em revisão: o gabarito desta matéria veio embaralhado no arquivo. Até a conferência no site do Instituto, confie mais na explicação abaixo.</div>':''}${x.e?(x.ec?(NOTA(x)?`<div class="eq-lbl" style="margin:6px 0 2px">📝 Nota do Claude (não oficial): eu marcaria ${LT[x.ev]}</div>`:'<div class="eq-lbl" style="margin:6px 0 2px">Explicação feita por Claude (não oficial)</div>'):'')+esc(x.e):''}</div>`:'';
 return`<div class="q inst-q" id="i${x.id}">${meta}${tx}<div class="txt">${esc(x.t)}</div>
 <div class="ans"><button class="b ${r==='C'?'sel'+(x.g?(x.g==='C'?' acerto':' erro'):''):(r&&x.g==='C'?'gab':'')}" title="Clique de novo para desmarcar" onclick="instResp('${x.id}','C')">Certo</button><button class="b ${r==='E'?'sel'+(x.g?(x.g==='E'?' acerto':' erro'):''):(r&&x.g==='E'?'gab':'')}" title="Clique de novo para desmarcar" onclick="instResp('${x.id}','E')">Errado</button></div>${fb}</div>`}
function pagina(){const L=fil(),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));F.pg=Math.min(F.pg,pgs-1);
 const B0=I.filter(x=>!F.m||x.m===F.m),cnt={'':B0.length,fei:B0.filter(R).length,ok:B0.filter(OK).length,err:B0.filter(ER).length,nao:B0.filter(x=>!R(x)).length,nota:B0.filter(NOTA).length};
 const ce=B0.filter(x=>R(x)&&x.g),ac=ce.filter(OK).length,ms=[...new Set(I.map(x=>x.m))];
 const o=(v,t,c)=>`<option value="${esc(v)}" ${v===c?'selected':''}>${esc(t)}</option>`;
 const chips=[['','Todos'],['fei','✋ Marcados'],['ok','✅ Certos'],['err','❌ Errados'],['nao','Não respondidos'],['nota','📝 Com nota do Claude']].map(([k,t])=>`<button type="button" class="chip${F.st===k?' on':''}" ${F.st===k?'aria-pressed="true"':''} onclick="instSet('st','${k}')">${t} <span class="chip-n">${cnt[k]}</span></button>`).join('');
 app.innerHTML=`<h1>Questões do Instituto</h1><p class="sub">${L.length} itens · ${cnt.fei} respondidos${ce.length?` · ${ac} certos de ${ce.length}`:''}</p>
 <div class="filtros${window.__filtOn?' on':''}">
 <div class="bar filtros-c"><select onchange="instSet('m',this.value)">${o('','Todas as matérias',F.m)}${ms.map(m=>o(m,m,F.m)).join('')}</select>
 <input placeholder="Buscar palavra" value="${esc(F.b)}" onchange="instSet('b',this.value)" style="flex:1;min-width:160px"></div>
 <div class="chips rolo">${btFiltros([F.m,F.b].filter(Boolean).length)}${chips}</div></div>
 ${L.slice(F.pg*POR,F.pg*POR+POR).map(card).join('')||'<p class="sub">Nenhum item com esses filtros.</p>'}
 <div class="pager"><button class="b" ${F.pg?'':'disabled'} onclick="instPg(${F.pg-1})">‹ Anterior</button><span>${F.pg+1} / ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="instPg(${F.pg+1})">Próxima ›</button></div>`}
window.EXTRA=Object.assign(window.EXTRA||{},{inst:pagina});
if(typeof DESC!=='undefined')DESC.inst='Itens Certo/Errado do banco de questões do Instituto Diplomacia, por matéria.';
})();
}catch(e){__falha('inst_app',e)}

try{
/* Provas anteriores da Prefeitura de São Luís de Montes Belos (ITAME): dados protegidos, em sistema/slmb.dat */
(function(){
let D=null,indo=null,falhou=false;S.slmb=S.slmb||{};
const F={c:'',m:'',st:'',b:'',pg:0},LET=['A','B','C','D','E'],MEU='Fiscal de Tributos Municipais';
const R=q=>S.slmb[q.id]!=null,OK=q=>R(q)&&S.slmb[q.id]===q.g,ER=q=>R(q)&&S.slmb[q.id]!==q.g,TESTE={fei:R,ok:OK,err:ER,nao:q=>!R(q)};
const COD={'Legislação do Município':'LG','Direito Tributário':'DI','Direito Administrativo':'DI','Direito Constitucional':'DI','Direito Urbanístico':'DI','Contabilidade Pública':'EC','Raciocínio Lógico':'RL','Matemática':'MA','Informática':'IN','Língua Portuguesa':'LP','Língua Inglesa':'LI','Redação Oficial':'RD','Geografia':'GE','História':'HB','Biologia':'CN','Medicina':'CN','Saúde Pública':'CN','Enfermagem':'CN','Odontologia':'CN','Farmácia':'CN','Fisioterapia':'CN','Fonoaudiologia':'CN','Nutrição':'CN'};
const puro=h=>h.replace(/<[^>]+>/g,' ').toLowerCase();
const TXS=q=>puro(q.t+' '+q.a.join(' ')+' '+(q.x?D.p[q.x]:''));
const base=()=>{const b=F.b.trim()?__fz.acha(D.q,TXS,F.b):null;return D.q.filter(q=>(!F.c||q.c.includes(F.c))&&(!F.m||q.m===F.m)&&(!b||b.m.has(q)))};
const mesmo=()=>{const y=scrollY;render();scrollTo(0,y)};
window.slSet=(k,v)=>{window.PIN.clear();F[k]=v;if(k==='c'&&F.m&&!D.q.some(q=>q.m===F.m&&(!v||q.c.includes(v))))F.m='';F.pg=0;render()};
window.slPg=n=>{window.PIN.clear();F.pg=n;render();scrollTo(0,0)};
window.slResp=(id,i)=>{const q=D.q.find(x=>x.id===id);if(!q||R(q))return;window.PIN.add(id);S.slmb[id]=i;
 S.hist.push([Date.now(),i===q.g?1:0,COD[q.m]||'CU']);if(!S.dias.includes(hoje()))S.dias.push(hoje());save();mesmo()};
window.slLimpa=id=>{window.PIN.add(id);delete S.slmb[id];save();mesmo()};
const css=document.createElement('style');css.textContent=`.sl-q .eq-txt p{margin:0 0 .7em}.sl-q .eq-txt p.dir{text-align:right;font-size:.88em;color:var(--mut)}
.sl-q img{display:block;max-width:100%;height:auto;margin:8px 0;border-radius:8px;background:#fff}.sl-q .eq-alt img{margin:2px 0}
.sl-q .tab{overflow-x:auto;margin:0 0 12px}.sl-q table{border-collapse:collapse}.sl-q td{border:1px solid var(--line);padding:6px 10px;vertical-align:top}.sl-q td p{margin:0}
.sl-q details{margin:0 0 14px}.sl-q summary{cursor:pointer;font-weight:600;color:var(--acc);min-height:44px;display:flex;align-items:center}
.fra{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.86em;line-height:1.25;margin:0 .15em}.fra i{font-style:normal;padding:0 .2em}.fra i+i{border-top:1px solid currentColor}`;document.head.appendChild(css);
const pinta=h=>h.replace(/<img data-i="(\d+)">/g,(t,n)=>{const i=D.i[+n];return i?`<img src="${i[0]}" width="${i[1]}" height="${i[2]}" loading="lazy" alt="Figura da questão">`:''}).replace(/<table>/g,'<div class="tab"><table>').replace(/<\/table>/g,'</table></div>');
function card(q){const r=S.slmb[q.id],f=r!=null,st=i=>!f?'':i===q.g?'ok':i===r?'bad':'';
 const alts=q.a.map((a,i)=>`<button class="eq-alt ${st(i)}" onclick="slResp('${q.id}',${i})"><span class="l">${LET[i]}</span><span class="tx">${pinta(a)}</span><span class="eq-cut" role="button" title="Riscar esta alternativa" onclick="event.stopPropagation();cpaCut(this)">✂️</span></button>`).join('');
 const side=f?`<div class="eq-side"><div class="eq-fb ${r===q.g?'ok':'bad'}"><div class="res">${r===q.g?'Você acertou! ✅':`Você marcou ${LET[r]}. A correta é ${LET[q.g]}. ❌`}</div></div><button class="eq-link" onclick="slLimpa('${q.id}')">↺ Limpar resposta</button></div>`:'';
 const cg=F.c||(q.c.includes(MEU)?MEU:q.c[0]);
 return `<div class="q eq txt sl-q" id="eq${q.id}"><div class="eq-hd"><span class="tag">${esc(q.m)}</span><span>ITAME ${q.y} · ${esc(cg)}</span></div><div class="eq-body"><div class="eq-main">${q.x?`<details open><summary>Texto da questão</summary><div class="eq-txt">${pinta(D.p[q.x])}</div></details>`:''}<div class="eq-txt" style="font-weight:600">${pinta(q.t)}</div><div class="eq-alts">${alts}</div></div>${side}</div></div>`}
function pagina(){
 if(!D){app.innerHTML=`<h1>São Luís de Montes Belos</h1><p class="sub">${falhou?'Não consegui abrir as questões. Confira a internet.':'Abrindo as questões…'}</p>${falhou?'<button class="b p" onclick="slDenovo()">Tentar de novo</button>':''}`;if(!falhou)traz();return}
 const B=base(),L=B.filter(q=>!F.st||window.PIN.has(q.id)||TESTE[F.st](q)),POR=10,pgs=Math.max(1,Math.ceil(L.length/POR));F.pg=Math.min(F.pg,pgs-1);
 const fe=B.filter(R).length,ac=B.filter(OK).length,o=(v,t,c)=>`<option value="${esc(v)}" ${v===c?'selected':''}>${esc(t)}</option>`,n=(k,v)=>D.q.filter(q=>k==='c'?q.c.includes(v):q.m===v&&(!F.c||q.c.includes(F.c))).length;
 const cs=[...new Set(D.q.flatMap(q=>q.c))].sort((a,b)=>(b===MEU)-(a===MEU)||a.localeCompare(b,'pt')),ms=[...new Set(D.q.filter(q=>!F.c||q.c.includes(F.c)).map(q=>q.m))];
 const chips=[['','Todas',B.length],['fei','✋ Marcadas',fe],['ok','✅ Certas',ac],['err','❌ Erradas',fe-ac],['nao','Não respondidas',B.length-fe]].map(([k,t,c])=>`<button type="button" class="chip${F.st===k?' on':''}" ${F.st===k?'aria-pressed="true"':''} onclick="slSet('st','${k}')">${t} <span class="chip-n">${c}</span></button>`).join('');
 app.innerHTML=`<h1>São Luís de Montes Belos</h1><p class="sub">${L.length} questões · ${fe} ${fe===1?'respondida':'respondidas'}${fe?` · ${ac} ${ac===1?'certa':'certas'}`:''}</p>
 <div class="filtros${window.__filtOn?' on':''}"><div class="bar filtros-c"><select aria-label="Cargo" onchange="slSet('c',this.value)">${o('','Todos os cargos',F.c)}${cs.map(c=>o(c,`${c} (${n('c',c)})`,F.c)).join('')}</select>
 <select aria-label="Matéria" onchange="slSet('m',this.value)">${o('','Todas as matérias',F.m)}${ms.map(m=>o(m,`${m} (${n('m',m)})`,F.m)).join('')}</select>
 <input placeholder="Buscar palavra" value="${esc(F.b)}" onchange="slSet('b',this.value)" style="flex:1;min-width:160px"></div>
 <div class="chips rolo">${btFiltros([F.c,F.m,F.b].filter(Boolean).length)}${chips}</div></div>
 ${L.slice(F.pg*POR,F.pg*POR+POR).map(card).join('')||'<p class="sub">Nenhuma questão com esses filtros.</p>'}
 <div class="pager"><button class="b" ${F.pg?'':'disabled'} onclick="slPg(${F.pg-1})">‹ Anterior</button><span>${F.pg+1} / ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="slPg(${F.pg+1})">Próxima ›</button></div>`}
const busca=()=>D?Promise.resolve():indo||(indo=Promise.resolve(window.__privCarga).then(()=>window.__privTraz('slmb.dat')).then(o=>{D=o}).finally(()=>{indo=null}));
function traz(){if(indo||D)return;busca().catch(()=>{falhou=true}).finally(()=>{if(page==='slmb')render()})}
/* a página de revisão usa as mesmas questões */
window.__slmb={dados:()=>D,traz:busca,pinta,cod:m=>COD[m]||'CU',cod0:m=>COD[m]||''};
window.slDenovo=()=>{falhou=false;render()};
window.EXTRA=Object.assign(window.EXTRA||{},{slmb:pagina});
if(typeof DESC!=='undefined')DESC.slmb='Provas anteriores do concurso da prefeitura, com gabarito.';
})();
}catch(e){__falha('slmb_q',e)}

try{
/* Resumos de véspera e glossário com modo teste. Texto próprio, escrito a partir das fontes oficiais listadas em cada tema.
   Respostas em S.rsq = {questão: 'C'|'E'}; termos em S.gl = {termo: {n: 1 sabia | 0 não sabia, t}} */
(function(){
const T=[{"id":"tratados","m":"Direito","t":"Tratados: do texto à obrigação","i":[["Conta o conteúdo, não o nome","Tratado é acordo escrito e regido pelo Direito Internacional. Pode se chamar convenção, pacto, protocolo ou acordo. A Convenção de Viena de 1969 cuida só dos tratados entre Estados."],["Quem fala pelo Estado","Chefe de Estado, chefe de governo e chanceler não precisam de carta de plenos poderes. O chefe de missão diplomática fica dispensado apenas para adotar o texto de tratado com o país onde serve."],["Reserva tem limite","Serve para excluir ou modificar o efeito de uma cláusula. Não cabe se o tratado proíbe ou se contraria o objeto e a finalidade dele."],["Cumprir de boa-fé","Tratado em vigor obriga as partes (pacta sunt servanda, art. 26). O direito interno não serve de desculpa para descumprir (art. 27)."],["Jus cogens derruba tratado","Se o tratado já nasce contra norma imperativa, é nulo (art. 53). Se a norma imperativa surge depois, o tratado se torna nulo e se extingue (art. 64)."],["Posição no Brasil","Em regra, vale como lei ordinária. Direitos humanos fora do rito especial: acima das leis e abaixo da Constituição (STF, 2008). Aprovado pelo rito do art. 5º, § 3º: equivale a emenda."]],"d":["Caminho no Brasil",["Negociação e assinatura","Congresso aprova (decreto legislativo)","Presidente ratifica","Presidente promulga (decreto)"],"A ratificação obriga o Brasil lá fora; a promulgação faz o tratado valer aqui dentro."],"l":[["1969","Convenção de Viena sobre o Direito dos Tratados é concluída"],["1980","Entra em vigor no plano internacional"],["1986","Nova convenção, para tratados com organizações internacionais; ainda não vigora"],["2004","Emenda 45 cria o rito do art. 5º, § 3º"],["2009","Brasil ratifica a Convenção de 1969, com reserva aos arts. 25 e 66"]],"x":[["Assinar já obriga sempre","Em regra, obriga só a não frustrar o objeto do tratado até a ratificação"],["O Congresso ratifica","O Congresso aprova; quem ratifica é o Presidente"],["Denúncia e nulidade são iguais","Denúncia encerra para o futuro; nulidade ataca a validade do tratado"]],"g":[["Ratificação","Ato pelo qual o Estado confirma, no plano internacional, que aceita ficar obrigado pelo tratado."],["Reserva","Declaração unilateral para excluir ou modificar o efeito de cláusulas do tratado para quem a faz."],["Adesão","Entrada em tratado de cuja assinatura o Estado não participou."],["Denúncia","Ato unilateral de saída de um tratado."],["Jus cogens","Norma imperativa, aceita pela comunidade internacional como um todo, que não admite acordo em contrário."],["Rebus sic stantibus","Mudança fundamental das circunstâncias; só em casos restritos permite sair do tratado."],["Plenos poderes","Documento que autoriza alguém a representar o Estado na conclusão de um tratado."],["Promulgação","Decreto presidencial que torna o tratado obrigatório dentro do Brasil."]],"q":[["A Convenção de Viena de 1969 dispensa o ministro das Relações Exteriores de apresentar plenos poderes para atos de conclusão de tratados.","C","Art. 7: chefes de Estado, chefes de governo e chanceleres são dispensados pela função."],["No Brasil, a ratificação de tratado é ato do Congresso Nacional, feito por decreto legislativo.","E","O decreto legislativo aprova o texto. Quem ratifica é o Presidente da República."],["Um Estado pode invocar sua lei interna para justificar o descumprimento de tratado em vigor.","E","O art. 27 proíbe. A exceção do art. 46 é outra: violação manifesta de regra interna fundamental sobre competência para concluir tratados."],["O surgimento de nova norma de jus cogens torna nulo e extingue o tratado existente que com ela conflite.","C","É a regra do art. 64."],["O Brasil promulgou a Convenção de Viena de 1969 com reserva aos artigos 25 e 66.","C","Decreto nº 7.030, de 2009. O art. 25 trata de aplicação provisória; o 66, de solução de controvérsias."],["A Convenção de 1969 rege tanto tratados entre Estados quanto tratados entre Estados e organizações internacionais.","E","Ela trata dos tratados entre Estados. Os que envolvem organizações são objeto da convenção de 1986."],["Reserva incompatível com o objeto e a finalidade do tratado é admitida quando o tratado não menciona reservas.","E","No silêncio do tratado, a incompatibilidade continua proibida (art. 19)."],["Tratado de direitos humanos aprovado em cada Casa do Congresso, em dois turnos, por três quintos dos votos, equivale a emenda constitucional.","C","Art. 5º, § 3º, da Constituição."]],"f":[["Convenção de Viena de 1969","https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d7030.htm"],["Constituição de 1988","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"],["Tratados com força de emenda","https://www.planalto.gov.br/ccivil_03/constituicao/quadro_dec.htm"]]},{"id":"csnu","m":"Política Internacional","t":"Conselho de Segurança da ONU","i":[["Quinze membros","Cinco permanentes (China, Estados Unidos, França, Reino Unido e Rússia) e dez eleitos pela Assembleia Geral por dois anos, sem reeleição imediata."],["Nove votos decidem","Assunto de procedimento: nove votos quaisquer. Os demais: nove votos sem voto contrário de membro permanente. Esse voto contrário é o veto."],["Abstenção não é veto","Na prática do órgão, a abstenção de um permanente não impede a decisão. A Corte de Haia confirmou isso no parecer da Namíbia, em 1971."],["Decisão obriga","Os membros da ONU aceitam cumprir as decisões do Conselho (art. 25). Resoluções da Assembleia sobre paz são, em regra, recomendações."],["Capítulo VI e Capítulo VII","O VI busca solução pacífica. O VII permite medidas sem força, como sanções (art. 41), e com força armada (art. 42)."],["Reformar é difícil","Emenda à Carta exige dois terços da Assembleia e ratificação por dois terços dos membros, com todos os permanentes (art. 108)."]],"d":["Como o Capítulo VII avança",["Constata ameaça ou ruptura da paz (art. 39)","Pode pedir medidas provisórias (art. 40)","Sanções sem uso da força (art. 41)","Ação militar (art. 42)"],"O Conselho pode ir direto à força se julgar que as sanções seriam inadequadas."],"l":[["1945","Carta de São Francisco cria o Conselho, com 11 membros"],["1950","Resolução \"Unidos pela Paz\": a Assembleia pode agir quando o veto trava o Conselho"],["1965","Entra em vigor a ampliação de 11 para 15 membros"],["1971","A República Popular da China passa a ocupar o assento chinês"],["2004","Brasil, Alemanha, Índia e Japão formam o G4"],["2022 e 2023","Brasil cumpre seu 11º mandato eletivo"]],"x":[["Todo tema aceita veto","Questões de procedimento não aceitam"],["O membro eleito pode emendar mandatos","A Carta proíbe a reeleição imediata"],["Legítima defesa depende de autorização prévia","É direito do atacado; precisa ser comunicada ao Conselho (art. 51)"]],"g":[["Veto","Voto contrário de membro permanente que impede decisão não procedimental do Conselho."],["Capítulo VII","Parte da Carta que trata de ameaças à paz e permite sanções e uso da força."],["G4","Brasil, Alemanha, Índia e Japão, que se apoiam por assentos permanentes no Conselho."],["Unidos pelo Consenso","Grupo contrário a novos assentos permanentes nacionais; reúne países como Itália, Argentina e Paquistão."],["Consenso de Ezulwini","Posição comum africana: ao menos dois assentos permanentes com veto e cinco não permanentes."],["Responsabilidade ao proteger","Conceito levado pelo Brasil à ONU em 2011: a ação para proteger civis deve ser responsável, limitada e acompanhada."],["Legítima defesa","Uso da força pelo Estado que sofre ataque armado, até o Conselho agir (art. 51)."]],"q":[["A abstenção de membro permanente impede a aprovação de resolução não procedimental no Conselho de Segurança.","E","Pela prática consolidada, só o voto contrário bloqueia."],["Os membros não permanentes são eleitos pela Assembleia Geral para mandatos de dois anos, vedada a reeleição imediata.","C","Art. 23 da Carta."],["O Conselho de Segurança só pode autorizar o uso da força depois de aplicar sanções econômicas.","E","O art. 42 permite agir se o Conselho considerar que as medidas do art. 41 seriam ou se mostraram inadequadas."],["Emenda à Carta que amplie o Conselho depende da ratificação de todos os membros permanentes.","C","Art. 108: dois terços dos membros, incluídos todos os permanentes."],["A Carta da ONU, em 1945, previa um Conselho de Segurança com quinze membros.","E","Eram onze. A ampliação para quinze entrou em vigor em 1965."],["O G4 reúne Brasil, Alemanha, Índia e Japão em torno da ampliação do Conselho de Segurança.","C","Os quatro defendem novos assentos permanentes e não permanentes e se apoiam mutuamente."],["O Estado que exerce legítima defesa deve comunicar imediatamente ao Conselho as medidas adotadas.","C","Exigência do art. 51."],["As sanções previstas no art. 41 da Carta incluem o envio de forças armadas.","E","O art. 41 trata de medidas sem emprego de força armada. A força está no art. 42."]],"f":[["Carta da ONU","https://www.un.org/en/about-us/un-charter/full-text"],["Parecer da Namíbia (1971)","https://www.icj-cij.org/case/53"],["Livro FUNAG: O Conselho de Segurança","https://funag.gov.br/loja/download/1075-conselho%20-seguranca-das-nacoes-unidas.pdf"]]},{"id":"mercosul","m":"Política Internacional","t":"Mercosul","i":[["Integração entre governos","Os órgãos são intergovernamentais. Não há autoridade acima dos Estados, como existe em parte na União Europeia."],["Três órgãos decidem","Conselho do Mercado Comum, Grupo Mercado Comum e Comissão de Comércio. As decisões são por consenso, com todos os Estados Partes presentes."],["Norma precisa entrar em cada país","As regras são obrigatórias, mas, quando necessário, dependem de incorporação ao direito interno de cada sócio."],["União aduaneira imperfeita","Há tarifa externa comum, com exceções. A livre circulação total, prevista no Tratado de Assunção, não foi alcançada."],["Cláusula democrática","O Protocolo de Ushuaia permite suspender o país onde há ruptura democrática. Atingiu a Venezuela em 2017."],["Bloco em movimento","A Bolívia concluiu sua adesão em 2024. O acordo com a União Europeia foi assinado em janeiro de 2026 e tem aplicação provisória da parte comercial desde 1º de maio de 2026."]],"d":["Quem faz o quê",["Conselho do Mercado Comum: conduz a política","Grupo Mercado Comum: executa","Comissão de Comércio: cuida da tarifa externa comum"],"Os três têm capacidade decisória; Parlamento, foro consultivo e secretaria não têm."],"l":[["1991","Tratado de Assunção: Argentina, Brasil, Paraguai e Uruguai"],["1994","Protocolo de Ouro Preto dá a estrutura e a personalidade jurídica"],["1998","Protocolo de Ushuaia: compromisso democrático"],["2002","Protocolo de Olivos: solução de controvérsias"],["2005","Protocolo que cria o Parlamento do Mercosul"],["2012","Venezuela entra; Paraguai fica suspenso por um período"],["2017","Venezuela é suspensa pela cláusula democrática"],["2024","Bolívia conclui a adesão"],["2026","Acordo com a União Europeia: assinatura e aplicação provisória"]],"x":[["O Tratado de Assunção deu personalidade jurídica ao bloco","Foi o Protocolo de Ouro Preto"],["O Tribunal Permanente de Revisão é de 1991","Veio com o Protocolo de Olivos, de 2002"],["Suspensão é expulsão","O país suspenso continua membro, sem exercer direitos"]],"g":[["Tarifa externa comum","Imposto de importação igual, cobrado pelos sócios sobre produtos de fora do bloco."],["União aduaneira","Livre comércio entre os sócios mais tarifa externa comum."],["Mercado comum","União aduaneira mais livre circulação de serviços, capitais e pessoas."],["Intergovernamental","Modelo em que as decisões dependem do acordo entre governos, sem órgão acima deles."],["FOCEM","Fundo do Mercosul que financia projetos para reduzir as diferenças entre os sócios."],["Tribunal Permanente de Revisão","Instância do Protocolo de Olivos, com sede em Assunção, que revisa laudos arbitrais."],["Estado Associado","País com acordo com o bloco e participação em reuniões, sem adotar a tarifa externa comum."]],"q":[["O Protocolo de Ouro Preto conferiu ao Mercosul personalidade jurídica de Direito Internacional.","C","Art. 34 do Protocolo, de 1994."],["As decisões dos órgãos do Mercosul são tomadas por maioria qualificada dos Estados Partes.","E","São por consenso e com a presença de todos os Estados Partes (art. 37)."],["O Parlamento do Mercosul integra o grupo de órgãos com capacidade decisória definido em Ouro Preto.","E","Capacidade decisória têm o Conselho, o Grupo e a Comissão de Comércio."],["A presidência do Conselho do Mercado Comum é rotativa, em ordem alfabética, por seis meses.","C","Art. 5 do Protocolo de Ouro Preto."],["A Venezuela deixou de ser membro do Mercosul em 2017, quando foi expulsa do bloco.","E","Ela foi suspensa em seus direitos e obrigações, com base no Protocolo de Ushuaia."],["O Tribunal Permanente de Revisão foi previsto no Protocolo de Olivos.","C","O protocolo é de 2002 e o tribunal tem sede em Assunção."],["Por ser supranacional, o Mercosul dispensa a incorporação de suas normas ao direito interno dos Estados Partes.","E","O bloco é intergovernamental, e as normas são incorporadas quando necessário."],["A parte comercial do acordo entre Mercosul e União Europeia passou a ser aplicada de forma provisória em maio de 2026.","C","A assinatura foi em 17 de janeiro de 2026 e a aplicação provisória começou em 1º de maio."]],"f":[["Tratado de Assunção","https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/d0350.htm"],["Protocolo de Ouro Preto","https://www.planalto.gov.br/ccivil_03/decreto/d1901.htm"],["Protocolo de Olivos","https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/decreto/d4982.htm"],["Comissão Europeia: aplicação do acordo","https://portugal.representation.ec.europa.eu/atualidade-e-eventos/atualidade/acordo-comercial-provisorio-ue-mercosul-entra-em-aplicacao-2026-04-30_pt"]]},{"id":"fronteiras","m":"História do Brasil","t":"Fronteiras coloniais, de Tordesilhas a Badajoz","i":[["A linha de 1494 não segurou","Tordesilhas dividiu as terras por um meridiano a 370 léguas a oeste de Cabo Verde. A ocupação portuguesa foi muito além dele."],["O Prata é o ponto de atrito","Portugal fundou a Colônia do Sacramento em 1680, diante de Buenos Aires. Ela trocou de mãos várias vezes."],["Utrecht olha para o norte e o sul","Em 1713, a França reconheceu o limite no Oiapoque. Em 1715, a Espanha devolveu Sacramento a Portugal."],["Madri muda a lógica","Em 1750, a posse efetiva (uti possidetis) e os acidentes naturais viram critério. Alexandre de Gusmão foi o principal negociador português."],["A troca que deu em guerra","Portugal cederia Sacramento e receberia os Sete Povos das Missões. A resistência dos guaranis levou à Guerra Guaranítica."],["Vai e volta até 1801","El Pardo anulou Madri. Santo Ildefonso, em 1777, deixou Sacramento e as Missões com a Espanha. Em 1801, os luso-brasileiros tomaram as Missões."]],"d":["Sequência dos tratados",["Tordesilhas, 1494","Utrecht, 1713 e 1715","Madri, 1750","El Pardo, 1761","Santo Ildefonso, 1777","Badajoz, 1801"],"O contorno do Brasil vem mais da ocupação e da negociação do que do primeiro tratado."],"l":[["1494","Tratado de Tordesilhas"],["1580 a 1640","União Ibérica facilita o avanço além da linha"],["1680","Fundação da Colônia do Sacramento"],["1713","Utrecht com a França: limite no Oiapoque"],["1715","Utrecht com a Espanha: Sacramento volta a Portugal"],["1750","Tratado de Madri"],["1753 a 1756","Guerra Guaranítica"],["1761","Tratado de El Pardo anula Madri"],["1777","Tratado de Santo Ildefonso"],["1801","Paz de Badajoz; Missões sob domínio luso-brasileiro"]],"x":[["Madri foi confirmado em 1761","El Pardo o anulou"],["Santo Ildefonso deu as Missões a Portugal","Ficaram com a Espanha; Portugal as tomou em 1801"],["Uti possidetis nasceu com Rio Branco","O critério já sustentou Madri, em 1750"]],"g":[["Uti possidetis","Critério que dá o território a quem o ocupa de fato."],["Sete Povos das Missões","Aldeamentos jesuíticos guaranis a leste do rio Uruguai, no atual Rio Grande do Sul."],["Colônia do Sacramento","Povoação portuguesa de 1680 na margem norte do Prata, no atual Uruguai."],["Alexandre de Gusmão","Diplomata nascido em Santos, principal negociador português do Tratado de Madri."],["Mapa das Cortes","Mapa usado na negociação de Madri, com traçado que favorecia os argumentos portugueses."],["União Ibérica","Período de 1580 a 1640 em que o rei da Espanha também era rei de Portugal."],["Guerra Guaranítica","Conflito em que guaranis das Missões resistiram à transferência prevista em Madri."]],"q":[["O Tratado de Madri adotou a posse efetiva como critério para definir os limites entre domínios de Portugal e Espanha na América.","C","É o uti possidetis, somado ao uso de rios e montes como marcos."],["Pelo Tratado de Madri, Portugal receberia a Colônia do Sacramento e cederia os Sete Povos das Missões.","E","Era o contrário: cederia Sacramento e receberia os Sete Povos."],["O Tratado de El Pardo, de 1761, anulou o Tratado de Madri.","C","Os limites voltaram à situação anterior, sem demarcação resolvida."],["O Tratado de Santo Ildefonso garantiu a Portugal a posse da Colônia do Sacramento e das Missões.","E","Em 1777, as duas ficaram com a Espanha. Portugal recuperou a ilha de Santa Catarina."],["Em Utrecht, em 1713, a França reconheceu direitos portugueses na região ao sul do Oiapoque.","C","O texto seria decisivo na disputa do Amapá, resolvida em 1900 a favor do Brasil."],["A União Ibérica reforçou o respeito à linha de Tordesilhas pelos colonos portugueses.","E","Com um só rei, a linha perdeu importância prática e o avanço para o interior ficou mais fácil."],["A região dos Sete Povos das Missões passou ao domínio luso-brasileiro em 1801.","C","A conquista ocorreu durante a guerra daquele ano, e a paz de Badajoz não determinou a devolução."],["O princípio do uti possidetis foi usado pela primeira vez na questão do Acre.","E","Já havia fundamentado o Tratado de Madri, mais de um século e meio antes."]],"f":[["Livro FUNAG: As fronteiras do Brasil","https://funag.gov.br/biblioteca-nova/produto/loc_pdf/401/1/fronteiras_do_brasil_as"],["Livro FUNAG: Navegantes, bandeirantes, diplomatas","https://funag.gov.br/biblioteca-nova/produto/1-39-navegantes_bandeirantes_diplomatas_um_ensaio_sobre_a_formacao_das_fronteiras_do_brasil"]]},{"id":"abolicao","m":"História do Brasil","t":"Fim do tráfico e abolição","i":[["A lei de 1831 não pegou","Declarou livres os africanos que entrassem no Brasil, mas o tráfico ilegal continuou em grande escala."],["Pressão inglesa","O Bill Aberdeen, de 1845, autorizou a marinha britânica a apreender navios negreiros brasileiros e julgá-los em tribunais ingleses."],["1850 fecha o tráfico","A Lei Eusébio de Queirós tratou a importação de escravos como pirataria. No mesmo mês veio a Lei de Terras."],["1871: livre com condição","Os filhos de escravas nasciam livres. Aos 8 anos deles, o senhor escolhia entre indenização de 600 mil-réis e usar os serviços do menor até os 21."],["1885: liberdade com serviço","Aos 60 anos o escravo era libertado, mas devia três anos de trabalho, com limite aos 65."],["1888: sem indenização","A Lei Áurea extinguiu a escravidão sem pagar os senhores e sem medidas de apoio aos libertos."]],"d":["Abolição por etapas",["Fim legal do tráfico, 1831","Fim efetivo do tráfico, 1850","Ventre livre, 1871","Sexagenários, 1885","Abolição, 1888"],"Cada lei adiou a mudança seguinte; fugas e movimento abolicionista aceleraram o fim."],"l":[["1826","Convenção com a Grã-Bretanha promete o fim do tráfico"],["1831","Lei de 7 de novembro, conhecida como Lei Feijó"],["1845","Bill Aberdeen"],["1850","Lei Eusébio de Queirós, em 4 de setembro"],["1871","Lei do Ventre Livre, em 28 de setembro"],["1884","Ceará e Amazonas acabam com a escravidão"],["1885","Lei dos Sexagenários"],["1888","Lei Áurea, em 13 de maio"]],"x":[["A lei de 1850 acabou com a escravidão","Acabou com a entrada de escravos"],["Os filhos libertos em 1871 ficavam logo com o Estado","Em regra, ficavam com o senhor da mãe, que podia usar seus serviços"],["A Lei Áurea indenizou os senhores","Não houve indenização"]],"g":[["Lei para inglês ver","Expressão ligada à lei de 1831, feita sob pressão britânica e pouco aplicada."],["Bill Aberdeen","Lei britânica de 1845 que permitia apreender navios negreiros brasileiros."],["Ingênuos","Nome dado aos filhos de escravas nascidos livres após a lei de 1871."],["Fundo de emancipação","Recursos públicos criados em 1871 para libertar escravos em cada província."],["Pecúlio","Economias que o escravo podia formar e usar para comprar a alforria."],["Tráfico interprovincial","Venda de escravos do Norte para o Sudeste cafeeiro, forte depois de 1850."],["Caifazes","Grupo abolicionista paulista que ajudava fugas de escravos nos anos 1880."]],"q":[["A Lei Eusébio de Queirós considerou pirataria a importação de escravos.","C","É o que determina a Lei nº 581, de 1850."],["O Bill Aberdeen foi aprovado pelo Parlamento brasileiro em 1845.","E","É lei britânica, contestada pelo governo imperial."],["Pela lei de 1871, o senhor podia usar os serviços dos filhos livres de suas escravas até os 21 anos deles.","C","Era uma das duas opções quando a criança fazia 8 anos. A outra era a indenização do Estado."],["A Lei dos Sexagenários libertou os escravos de 60 anos sem exigir nada deles.","E","Exigia três anos de serviços ao ex-senhor, com limite aos 65 anos."],["A Lei Áurea previu indenização aos proprietários de escravos.","E","Não previu, o que afastou parte dos fazendeiros da Monarquia."],["A lei de 7 de novembro de 1831 declarou livres os escravos que entrassem no Brasil a partir de então.","C","Apesar do texto, o tráfico seguiu até 1850."],["O fim do tráfico atlântico interrompeu a transferência de escravos entre províncias brasileiras.","E","O comércio interno cresceu, com destino às áreas de café."],["O Ceará aboliu a escravidão antes da Lei Áurea.","C","Foi em 1884, quatro anos antes."]],"f":[["Lei de 1831","https://www.planalto.gov.br/ccivil_03/leis/lim/lim-7-11-1831.htm"],["Lei Eusébio de Queirós","https://www.planalto.gov.br/ccivil_03/leis/lim/lim581.htm"],["Lei do Ventre Livre","https://www.planalto.gov.br/ccivil_03/leis/lim/lim2040.htm"],["Lei dos Sexagenários","https://www.planalto.gov.br/ccivil_03/leis/lim/lim3270.htm"],["Lei Áurea","https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm"]]},{"id":"entreguerras","m":"História Mundial","t":"Entreguerras, de Versalhes a 1939","i":[["Versalhes pesa sobre a Alemanha","O tratado atribuiu responsabilidade à Alemanha e a seus aliados (art. 231), impôs reparações, perdas territoriais e limites militares."],["Liga sem os Estados Unidos","Wilson propôs a Liga das Nações, mas o Senado americano não aprovou o Tratado de Versalhes."],["Liga com pouca força","As decisões exigiam, em regra, unanimidade, e não havia exército próprio. Japão, Alemanha e Itália saíram nos anos 1930."],["Anos de distensão","Locarno, em 1925, garantiu as fronteiras do oeste alemão. O Pacto Briand-Kellogg, em 1928, condenou a guerra como política nacional."],["A crise de 1929 muda tudo","Protecionismo, desemprego e radicalização abriram espaço para governos expansionistas."],["Apaziguamento","Em Munique, em 1938, a Alemanha recebeu os Sudetos sem que a Tchecoslováquia participasse da decisão. Não evitou a guerra."]],"d":["Escalada dos anos 1930",["Japão na Manchúria, 1931","Itália na Etiópia, 1935","Renânia remilitarizada, 1936","Áustria e Sudetos, 1938","Pacto germano-soviético e Polônia, 1939"],"Cada agressão sem resposta forte tornou a seguinte mais provável."],"l":[["1918","Catorze Pontos de Wilson"],["1919","Tratado de Versalhes"],["1920","Liga das Nações começa a funcionar"],["1925","Tratados de Locarno"],["1926","Alemanha entra na Liga; Brasil anuncia a saída"],["1928","Pacto Briand-Kellogg"],["1931","Invasão da Manchúria"],["1933","Hitler no poder; Japão e Alemanha anunciam a saída da Liga"],["1935","Itália invade a Etiópia"],["1938","Anexação da Áustria e Acordo de Munique"],["1939","Pacto germano-soviético e invasão da Polônia"]],"x":[["Locarno garantiu todas as fronteiras alemãs","Só as do oeste, com França e Bélgica"],["Os Estados Unidos foram membros fundadores da Liga","Nunca entraram"],["A Tchecoslováquia assinou Munique","Assinaram Alemanha, Itália, França e Reino Unido"]],"g":[["Apaziguamento","Política de ceder a exigências de Hitler para evitar a guerra."],["Segurança coletiva","Ideia de que a agressão contra um Estado deve ser respondida por todos."],["Anschluss","Anexação da Áustria pela Alemanha, em março de 1938."],["Sudetos","Região da Tchecoslováquia de maioria alemã, entregue à Alemanha em Munique."],["Mandatos","Antigas colônias alemãs e áreas otomanas administradas por potências sob supervisão da Liga."],["Plano Dawes","Acordo de 1924 que reorganizou o pagamento das reparações alemãs, com crédito americano."],["Espaço vital","Ideia nazista de expansão territorial para o leste europeu."]],"q":[["O Senado dos Estados Unidos não aprovou o Tratado de Versalhes, e o país ficou fora da Liga das Nações.","C","A Liga nasceu sem uma das principais potências."],["Os Tratados de Locarno garantiram as fronteiras orientais da Alemanha com a Polônia.","E","A garantia foi para o oeste. O leste ficou em aberto."],["O Pacto Briand-Kellogg previa sanções militares automáticas contra o Estado agressor.","E","Ele condenava a guerra, mas não trazia mecanismo de execução."],["A Tchecoslováquia não participou da negociação do Acordo de Munique.","C","O acordo foi fechado por Alemanha, Itália, França e Reino Unido."],["O Brasil foi membro da Liga das Nações e anunciou sua saída em 1926.","C","O motivo foi a disputa por assento permanente no Conselho."],["O pacto germano-soviético de 1939 tinha protocolo secreto sobre esferas de influência no leste europeu.","C","O protocolo tratava da Polônia, dos países bálticos, da Finlândia e da Bessarábia."],["A Alemanha foi membro fundador da Liga das Nações.","E","Entrou em 1926, depois de Locarno."],["As decisões políticas da Liga das Nações eram tomadas, em regra, por maioria simples.","E","A regra geral era a unanimidade."]],"f":[["Tratado de Versalhes","https://avalon.law.yale.edu/subject_menus/versailles_menu.asp"],["Pacto da Liga das Nações","https://avalon.law.yale.edu/20th_century/leagcov.asp"],["Locarno","https://avalon.law.yale.edu/20th_century/locarno_001.asp"],["Briand-Kellogg","https://avalon.law.yale.edu/20th_century/kbpact.asp"],["Acordo de Munique","https://avalon.law.yale.edu/imt/munich1.asp"],["Pacto germano-soviético","https://avalon.law.yale.edu/20th_century/nonagres.asp"]]},{"id":"omc","m":"Economia","t":"Comércio mundial, do GATT à OMC","i":[["GATT foi solução provisória","A Organização Internacional do Comércio não saiu do papel. O acordo de 1947 ficou como regra do comércio por quase meio século."],["Nação mais favorecida","Vantagem dada a um membro vale para todos os demais membros (art. I)."],["Tratamento nacional","Depois de entrar no país, o produto importado não pode ser tratado pior que o nacional (art. III)."],["Exceções importam","Uniões aduaneiras e áreas de livre comércio são aceitas sob condições (art. XXIV). Há também tratamento especial para países em desenvolvimento."],["OMC vai além de bens","Desde 1995 cobre serviços (GATS) e propriedade intelectual (TRIPS), além de ter sistema próprio de solução de controvérsias."],["Apelação travada","O Órgão de Apelação está parado desde dezembro de 2019, porque os Estados Unidos bloquearam a escolha de novos membros."]],"d":["Uma disputa na OMC",["Consultas entre as partes","Painel analisa o caso","Apelação (hoje sem funcionar)","Cumprimento ou retaliação autorizada"],"O relatório só deixa de ser adotado se todos concordarem: é o consenso negativo."],"l":[["1944","Bretton Woods cria o FMI e o Banco Mundial"],["1947","GATT é assinado; Brasil é parte original"],["1948","GATT começa a valer de forma provisória"],["1979","Cláusula de Habilitação favorece países em desenvolvimento"],["1986 a 1994","Rodada Uruguai"],["1995","OMC começa a funcionar, em 1º de janeiro"],["2001","Rodada Doha é lançada; China entra na OMC"],["2019","Órgão de Apelação para"],["2024","OMC chega a 166 membros"]],"x":[["A OMC nasceu em Bretton Woods","De lá vieram FMI e Banco Mundial"],["Nação mais favorecida é privilégio a um país","É o contrário: estende a vantagem a todos os membros"],["A OMC aplica as retaliações","Ela autoriza; quem aplica é o país vencedor"]],"g":[["Nação mais favorecida","Regra que estende a todos os membros a vantagem dada a um deles."],["Tratamento nacional","Proibição de tratar o produto importado pior que o nacional depois da entrada."],["Dumping","Venda ao exterior por preço abaixo do normal, em geral o praticado no mercado de origem."],["Medida compensatória","Tarifa que neutraliza subsídio dado pelo país exportador."],["Salvaguarda","Proteção temporária contra aumento de importações que causa prejuízo grave."],["Consenso negativo","Decisão adotada, a menos que todos sejam contra."],["TRIPS","Acordo da OMC sobre propriedade intelectual ligada ao comércio."],["GATS","Acordo da OMC sobre comércio de serviços."],["Cláusula de Habilitação","Decisão de 1979 que permite preferências para países em desenvolvimento."]],"q":[["O princípio da nação mais favorecida obriga a estender aos demais membros vantagem concedida a um parceiro.","C","Art. I do GATT, com exceções como as do art. XXIV."],["A OMC foi criada na conferência de Bretton Woods, em 1944.","E","Ela resultou da Rodada Uruguai e começou em 1995."],["O tratamento nacional impede qualquer cobrança de tarifa sobre produto importado.","E","A tarifa na entrada é permitida. A regra vale para o tratamento interno depois disso."],["O GATT admite, sob condições, a formação de uniões aduaneiras e áreas de livre comércio.","C","Art. XXIV."],["No sistema da OMC, o relatório de um painel só é adotado se houver consenso a favor.","E","Vale o consenso negativo: é adotado, salvo se todos forem contra ou se houver apelação."],["O Órgão de Apelação da OMC não julga casos novos desde dezembro de 2019, por falta de membros.","C","As nomeações foram bloqueadas pelos Estados Unidos."],["O acordo TRIPS trata do comércio de serviços.","E","TRIPS é propriedade intelectual. Serviços estão no GATS."],["O Brasil foi parte original do GATT.","C","O país estava entre as 23 partes originais do acordo de 1947."]],"f":[["GATT de 1947","https://www.wto.org/english/docs_e/legal_e/gatt47_e.htm"],["Acordos da OMC no Brasil","https://www.planalto.gov.br/ccivil_03/decreto/antigos/d1355.htm"],["OMC: caso do algodão","https://www.wto.org/english/tratop_e/dispu_e/cases_e/ds267_e.htm"]]},{"id":"clima","m":"Geografia","t":"Regime do clima, do Rio a Belém","i":[["A base é de 1992","A Convenção do Clima nasceu na Rio-92 com um princípio central: responsabilidades comuns, porém diferenciadas."],["Kyoto cobrou de alguns","O protocolo de 1997 fixou metas obrigatórias só para países desenvolvidos."],["Paris cobra de todos","Desde 2015, cada país apresenta sua própria contribuição (NDC). O objetivo é ficar bem abaixo de 2 °C, com esforço para 1,5 °C."],["Obrigação de processo","É obrigatório apresentar e atualizar a NDC. O número prometido não tem punição se falhar."],["Ciclo de cinco anos","A cada cinco anos vem nova NDC, que deve avançar em relação à anterior. O primeiro balanço global foi em 2023."],["Entra e sai dos Estados Unidos","O país saiu do Acordo de Paris em 2020, voltou em 2021 e saiu de novo em 27 de janeiro de 2026."]],"d":["Ciclo do Acordo de Paris",["País apresenta a NDC","Relata o que fez","Balanço global avalia o conjunto","Nova NDC, mais ambiciosa"],"A pressão vem da transparência e da comparação, não de multa."],"l":[["1988","Criação do IPCC"],["1992","Convenção do Clima, na Rio-92"],["1997","Protocolo de Kyoto"],["2005","Kyoto entra em vigor"],["2015","Acordo de Paris, na COP21"],["2016","Paris entra em vigor, em 4 de novembro"],["2017","Brasil promulga o acordo"],["2023","Primeiro balanço global"],["2025","COP30, em Belém"],["2026","Segunda saída dos Estados Unidos do acordo"]],"x":[["Kyoto obrigou o Brasil a cortar emissões","As metas eram só dos países desenvolvidos"],["Paris fixa a meta de cada país","Cada país define a sua"],["O IPCC negocia tratados","Ele reúne e avalia a ciência; quem negocia são as COPs"]],"g":[["NDC","Contribuição nacionalmente determinada: o plano climático que cada país apresenta."],["Mitigação","Redução das emissões ou aumento da captura de gases de efeito estufa."],["Adaptação","Ajuste aos efeitos da mudança do clima."],["Balanço global","Avaliação coletiva do Acordo de Paris, feita a cada cinco anos."],["Mercado de carbono","Sistema de compra e venda de direitos ou créditos de emissão."],["Perdas e danos","Prejuízos climáticos que a adaptação não evita; têm fundo próprio criado na COP27."],["REDD+","Mecanismo que recompensa a redução de emissões por desmatamento e degradação florestal."],["Responsabilidades comuns, porém diferenciadas","Todos devem agir, e mais quem mais contribuiu para o problema e tem mais recursos."]],"q":[["O Protocolo de Kyoto fixou metas obrigatórias de redução para países em desenvolvimento, como o Brasil.","E","As metas valiam para países desenvolvidos e economias em transição."],["O Acordo de Paris prevê que cada nova contribuição nacional represente avanço em relação à anterior.","C","É o princípio da progressão, no art. 4."],["O Acordo de Paris prevê multa para o país que não atingir sua meta.","E","O sistema se apoia em transparência e revisão, sem punição."],["O primeiro balanço global do Acordo de Paris foi realizado em 2023.","C","Data prevista no art. 14, com repetição a cada cinco anos."],["Os Estados Unidos deixaram o Acordo de Paris mais de uma vez.","C","As saídas tiveram efeito em novembro de 2020 e em janeiro de 2026."],["O Acordo de Paris tem como objetivo limitar o aquecimento a exatamente 2 °C.","E","O objetivo é ficar bem abaixo de 2 °C, com esforços para 1,5 °C."],["A Convenção-Quadro sobre Mudança do Clima foi aberta à assinatura na Rio-92.","C","Ela entrou em vigor em 1994."],["O IPCC é o órgão que negocia as metas de emissão entre os países.","E","Ele avalia o conhecimento científico. A negociação ocorre nas Conferências das Partes."]],"f":[["Convenção do Clima","https://www.planalto.gov.br/ccivil_03/decreto/d2652.htm"],["Acordo de Paris","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9073.htm"],["ONU: aviso da saída dos Estados Unidos","https://treaties.un.org/doc/Publication/CN/2025/CN.71.2025-Eng.pdf"]]},{"id":"crase","m":"Língua Portuguesa","t":"Crase e regência","lt":"Exemplos","i":[["Crase é soma","É a preposição a com o artigo a, ou com aquele, aquela, aquilo. Sem as duas partes, não há acento."],["Teste do masculino","Troque a palavra feminina por uma masculina. Se virar \"ao\", use crase: \"foi à reunião\", \"foi ao encontro\"."],["Onde não vai","Antes de verbo, de palavra masculina em geral, de pronome pessoal e de \"a\" no singular diante de plural."],["Onde é opcional","Antes de nome de mulher, antes de possessivo feminino no singular (minha, sua) e depois de \"até\"."],["Locução feminina leva acento","À noite, às vezes, às pressas, à medida que, à espera de."],["Tudo começa no verbo","A regência diz se há preposição. \"Obedecer\", \"referir-se\" e \"aspirar\" (desejar) pedem a."]],"d":["Como decidir",["O termo anterior pede a preposição a?","O termo seguinte aceita o artigo a?","Duas respostas sim: crase","Uma resposta não: sem crase"],"Olhe primeiro para o verbo ou nome, depois para a palavra feminina."],"l":[["à","Referiu-se à proposta brasileira."],["a","Referiu-se a propostas antigas."],["àquele","O texto faz menção àquele tratado."],["a","Começou a negociar cedo."],["à / a","Levou a carta até à fronteira, ou até a fronteira."],["sem a","O ato implicou sanções."]],"x":[["Assistiu o debate (ver)","Assistiu ao debate"],["Prefiro negociar do que lutar","Prefiro negociar a lutar"],["O acordo visa à fortalecer","O acordo visa a fortalecer: antes de verbo não há crase"]],"g":[["Regência","Relação entre um verbo ou nome e o complemento que ele pede, com ou sem preposição."],["Objeto indireto","Complemento do verbo ligado por preposição obrigatória."],["Locução adverbial","Grupo de palavras com valor de advérbio, como \"às pressas\"."],["Verbo transitivo direto","Verbo que pede complemento sem preposição obrigatória."],["Complemento nominal","Termo com preposição que completa o sentido de um nome: \"respeito à lei\"."]],"q":[["Em \"O chanceler referiu-se à proposta\", o acento indica a fusão da preposição pedida pelo verbo com o artigo feminino.","C","Quem se refere, refere-se a algo. \"Proposta\" está com artigo."],["Está correta a frase \"O país passou à exigir reciprocidade\".","E","\"Exigir\" é verbo e não aceita artigo. O certo é \"passou a exigir\"."],["Na frase \"Não me refiro a propostas antigas\", falta o acento indicativo de crase em \"a\".","E","\"Propostas\" está no plural e o \"a\" está no singular: há só preposição."],["Em \"O acordo visa à redução de tarifas\", \"visar\" tem sentido de pretender.","C","Nesse sentido, a tradição gramatical pede a preposição a."],["Em \"caminhou até à fronteira\", o acento pode ser retirado sem prejuízo da correção.","C","Depois de \"até\", a preposição a é facultativa."],["A regência \"A decisão implicou em sanções\", com sentido de acarretar, é a recomendada pela gramática tradicional.","E","Nesse sentido, o verbo é direto: \"implicou sanções\"."],["A frase \"Prefiro a negociação do que o conflito\" segue a norma-padrão.","E","O certo é \"prefiro a negociação ao conflito\"."],["A expressão \"às vezes\", com sentido de \"de vez em quando\", leva acento por ser locução adverbial feminina.","C","O mesmo ocorre em \"à noite\" e \"às pressas\"."]],"f":[["Acordo Ortográfico","https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm"]]},{"id":"virgula","m":"Língua Portuguesa","t":"Vírgula e relações entre orações","lt":"Conectivos","i":[["O que a vírgula não separa","Sujeito e verbo, verbo e complemento. O tamanho do sujeito não muda a regra."],["Explicar ou restringir","Com vírgulas, a oração adjetiva explica e vale para todos. Sem vírgulas, restringe a uma parte."],["Ordem trocada","Oração adverbial no começo da frase é separada por vírgula. Adjunto adverbial longo deslocado também."],["Termo intercalado usa par","Aposto, vocativo e expressão no meio da frase ficam entre duas vírgulas. Uma só está errada."],["Conectivo carrega ideia","Trocar \"embora\" por \"porque\" muda a relação. Na reescrita, confira a ideia e o modo do verbo."],["Ponto e vírgula organiza","Separa itens longos e orações que já têm vírgulas por dentro."]],"d":["Conferir uma reescrita",["O sentido é o mesmo?","A relação entre as orações continua?","O verbo está no modo certo?","A pontuação continua correta?"],"O item da banca pode acertar a gramática e errar o sentido, ou o contrário."],"l":[["Concessão","embora, conquanto, ainda que, apesar de"],["Oposição","mas, porém, todavia, entretanto"],["Causa","porque, visto que, já que, na medida em que"],["Condição","se, caso, desde que, contanto que"],["Proporção","à medida que, à proporção que"],["Conclusão","portanto, logo, por conseguinte"]],"x":[["À medida que e na medida em que são iguais","A primeira indica proporção; a segunda, causa"],["Conquanto indica condição","Indica concessão; condição é \"contanto que\""],["Toda vírgula antes de \"e\" é erro","É aceita, por exemplo, quando os sujeitos são diferentes"]],"g":[["Oração adjetiva restritiva","Limita o sentido do termo anterior e não leva vírgula."],["Oração adjetiva explicativa","Acrescenta informação sobre o termo inteiro e vem entre vírgulas."],["Aposto","Termo que explica ou identifica outro."],["Concessão","Ideia de obstáculo que não impede o fato principal."],["Coesão","Ligação entre as partes do texto por conectivos, pronomes e repetições."],["Anáfora","Retomada de algo já dito no texto, muitas vezes por pronome."]],"q":[["Na frase \"Os países que ratificaram o tratado devem cumpri-lo\", a falta de vírgulas indica que só parte dos países o ratificou.","C","A oração é restritiva: limita o grupo de países."],["Está correta a pontuação de \"A assinatura do acordo entre os dois países, representou um avanço\".","E","A vírgula separa o sujeito do verbo."],["\"Conquanto\" pode substituir \"embora\" sem mudar a relação de sentido.","C","Os dois são concessivos e pedem, em regra, o subjuntivo."],["\"Porquanto\" e \"conquanto\" têm o mesmo valor.","E","\"Porquanto\" indica causa ou explicação; \"conquanto\", concessão."],["Em \"Quando a reunião terminou, os ministros viajaram\", a vírgula separa oração adverbial anteposta.","C","A oração de tempo vem antes da principal."],["\"À medida que o comércio crescia, os conflitos diminuíam\" expressa proporção.","C","Um fato acompanha o outro."],["Trocar \"se\" por \"caso\", em \"Se o país assinar o acordo\", dispensa mudança no verbo.","E","Fica \"caso o país assine\": muda para o presente do subjuntivo."],["Em \"Brasília, capital do país sedia o encontro\", a pontuação está correta.","E","Falta a segunda vírgula do aposto, depois de \"país\"."]],"f":[["Acordo Ortográfico","https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm"]]},{"id":"concordancia","m":"Língua Portuguesa","t":"Concordância nos pontos que caem","lt":"Exemplos","i":[["Ache o sujeito","O verbo concorda com o núcleo do sujeito, mesmo que ele venha depois ou esteja longe."],["Haver no sentido de existir","Fica no singular: \"houve negociações\". O auxiliar também: \"deve haver acordos\"."],["Existir concorda","\"Existem dúvidas\", \"devem existir dúvidas\"."],["Tempo no singular","\"Faz dois anos\", \"há dois anos\"."],["O \"se\" muda tudo","Com verbo direto, há voz passiva e o verbo concorda: \"assinaram-se acordos\". Com verbo indireto, singular: \"trata-se de acordos\"."],["Dois jeitos corretos","\"A maioria dos países votou\" ou \"votaram\"."]],"d":["Verbo com \"se\"",["O verbo pede preposição?","Não: o termo é sujeito, e o verbo concorda","Sim: sujeito indeterminado, verbo no singular"],"\"Vendem-se casas\", mas \"precisa-se de tradutores\"."],"l":[["haver","Houve muitos protestos."],["existir","Existiram muitos protestos."],["fazer","Faz dez anos que o acordo vigora."],["se passivo","Firmaram-se dois tratados."],["se indeterminado","Trata-se de temas sensíveis."],["sujeito posposto","Faltaram, na reunião, dois ministros."]],"x":[["Haviam muitas dúvidas","Havia muitas dúvidas"],["Tratam-se de questões difíceis","Trata-se de questões difíceis"],["Fazem anos que não há acordo","Faz anos que não há acordo"]],"g":[["Verbo impessoal","Verbo sem sujeito, usado na terceira pessoa do singular."],["Voz passiva sintética","Passiva feita com verbo e \"se\": \"assinou-se o acordo\"."],["Sujeito indeterminado","Sujeito que existe, mas não é identificado."],["Expressão partitiva","Termo como \"a maioria de\" ou \"parte de\", que aceita dois tipos de concordância."],["Silepse","Concordância com a ideia, e não com a palavra escrita."]],"q":[["Na frase \"Deve haver soluções\", o auxiliar fica no singular porque \"haver\" é impessoal.","C","A impessoalidade passa para o auxiliar."],["Trocar \"houve\" por \"existiu\" em \"Houve divergências\" mantém a correção.","E","\"Existir\" tem sujeito: \"existiram divergências\"."],["Está correta a frase \"Assinaram-se os protocolos adicionais\".","C","\"Os protocolos adicionais\" é o sujeito da passiva."],["Está correta a frase \"Tratam-se de medidas urgentes\".","E","\"Tratar-se de\" fica no singular."],["Em \"A maioria dos delegados aprovaram o texto\", a concordância é aceita.","C","O verbo pode concordar com \"maioria\" ou com \"delegados\"."],["A frase \"Fazem três décadas que o bloco existe\" segue a norma-padrão.","E","\"Fazer\", indicando tempo, é impessoal: \"faz três décadas\"."],["Em \"Restou, depois de tantas reuniões, muitas dúvidas\", o verbo está correto.","E","O sujeito é \"muitas dúvidas\": \"restaram\"."],["Em \"Precisa-se de intérpretes\", o verbo está no singular porque o sujeito é indeterminado.","C","\"De intérpretes\" é objeto indireto."]],"f":[["Acordo Ortográfico","https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm"]]},{"id":"falsos","m":"Língua Inglesa","t":"Falsos cognatos e verbos modais","lt":"Falsos cognatos","i":[["Parece, mas não é","\"Eventually\" é \"por fim\", não \"eventualmente\". \"Actually\" é \"na verdade\", não \"atualmente\"."],["Modal tem força","\"Must\" é forte, \"should\" recomenda, \"may\" e \"might\" abrem possibilidade."],["Texto jurídico usa shall","Em tratados, \"shall\" cria obrigação. \"Should\" fica no campo da recomendação."],["Não pode e não precisa","\"Must not\" proíbe. \"Do not have to\" diz que não é necessário."],["Cuidado do autor","\"May\", \"appear to\" e \"arguably\" suavizam a afirmação. Item que transforma isso em certeza costuma estar errado."],["Modal no passado","\"Must have left\" é dedução. \"Should have left\" é crítica: devia, mas não saiu."]],"d":["Da certeza à dúvida",["will","must","should","may","might"],"Suba ou desça um degrau e o sentido da frase muda."],"l":[["actually","na verdade"],["eventually","por fim, com o tempo"],["policy","política pública, diretriz"],["to pretend","fingir"],["to assume","supor"],["comprehensive","abrangente"],["ultimately","em última análise"],["to realize","perceber"]],"x":[["Must not é \"não precisa\"","É proibição"],["Politics e policy são iguais","Politics é a atividade política; policy é a diretriz"],["Sensible é sensível","É sensato; sensível é \"sensitive\""]],"g":[["Hedge","Palavra ou expressão que deixa a afirmação menos categórica."],["Shall","Modal que, em texto jurídico, indica obrigação."],["Notwithstanding","Apesar de, não obstante."],["Hitherto","Até então, até agora."],["Albeit","Embora, ainda que."],["To undermine","Enfraquecer aos poucos."],["Staunch","Firme, convicto, como em \"staunch ally\"."]],"q":[["In \"The parties eventually reached an agreement\", the adverb means that the agreement was occasional.","E","\"Eventually\" quer dizer \"por fim, depois de algum tempo\"."],["\"Members shall refrain from the use of force\" expresses an obligation.","C","Em texto jurídico, \"shall\" obriga."],["\"States must not intervene\" and \"States do not have to intervene\" are equivalent.","E","A primeira proíbe; a segunda só diz que não é necessário."],["In \"The reform may reduce tensions\", the author presents the result as certain.","E","\"May\" indica possibilidade."],["\"Comprehensive agreement\" can be understood as a wide-ranging agreement.","C","\"Comprehensive\" é \"abrangente\"."],["In \"He should have consulted his allies\", it is implied that he did not consult them.","C","\"Should have\" com particípio critica algo que não foi feito."],["\"Actually\" could be replaced by \"currently\" without change in meaning.","E","\"Actually\" é \"na verdade\"; \"currently\" é \"atualmente\"."],["In \"The minister must have known about the plan\", the speaker draws a conclusion about the past.","C","\"Must have\" indica dedução."]],"f":[["Carta da ONU em inglês","https://www.un.org/en/about-us/un-charter/full-text"]]},{"id":"gramingles","m":"Língua Inglesa","t":"Gramática inglesa que derruba item","lt":"Estruturas","i":[["Passado simples ou present perfect","Tempo terminado pede passado simples: \"in 1945 it ended\". Ligação com o presente pede \"has ended\"."],["Inversão depois de negativa","\"Never\", \"rarely\" e \"not only\" no começo invertem: \"Never had the Council been so divided\"."],["Subjuntivo","Depois de \"recommend\", \"demand\" e \"insist\", o verbo fica na forma base: \"that he resign\"."],["Condicionais","Hipótese no presente: \"if I were\". Hipótese no passado: \"if they had signed, war would have been avoided\"."],["Condicional sem if","\"Had they signed\" é o mesmo que \"if they had signed\"."],["Although e despite","\"Although\" vem com oração. \"Despite\" e \"in spite of\" vêm com nome ou -ing."]],"d":["Três condicionais",["Possível: if it rains, we will stay","Irreal agora: if I knew, I would tell","Irreal no passado: if I had known, I would have told"],"Quanto mais irreal, mais o verbo recua no tempo."],"l":[["Hardly ... when","Hardly had he arrived when the talks began."],["No sooner ... than","No sooner had it ended than it resumed."],["Were it not for","Were it not for aid, they would fail."],["Lest","They kept quiet lest talks collapse."],["So + adjetivo","So fragile was the truce that it failed."],["The more, the more","The longer they wait, the harder it gets."]],"x":[["Despite of the crisis","Despite the crisis, ou in spite of the crisis"],["Informations, advices","Information e advice não têm plural"],["If I would know","If I knew"]],"g":[["Inversion","Troca da ordem entre sujeito e auxiliar para dar ênfase."],["Mandative subjunctive","Forma base do verbo depois de pedido, ordem ou recomendação."],["Uncountable noun","Nome sem plural, como \"information\", \"advice\" e \"evidence\"."],["Phrasal verb","Verbo com partícula que forma sentido próprio, como \"carry out\" (executar)."],["Lest","Para que não, com receio de que."],["Dangling modifier","Expressão inicial que não se liga ao sujeito certo da frase."]],"q":[["\"Rarely has diplomacy been so difficult\" is grammatically correct.","C","Advérbio negativo no começo pede inversão."],["\"Had the states ratified it, the treaty would be in force\" expresses a hypothetical situation.","C","É \"if the states had ratified it\", sem o \"if\"."],["\"The committee recommended that he resigns\" follows formal standard usage of the subjunctive.","E","O uso formal pede a forma base: \"that he resign\"."],["\"Despite\" could replace \"although\" in \"Although the talks failed, dialogue continued\" with no other change.","E","\"Despite\" pede nome ou -ing: \"despite the failure of the talks\"."],["\"The League has collapsed in 1939\" is correct in standard English.","E","Data encerrada pede passado simples: \"collapsed in 1939\"."],["The noun \"evidence\" is normally uncountable in English.","C","Usa-se \"a piece of evidence\"."],["In \"They carried out the reform\", the phrasal verb means \"postponed\".","E","\"Carry out\" é executar. Adiar é \"put off\"."],["\"No sooner had the war ended than a new crisis began\" indicates that the two events were close in time.","C","A estrutura mostra sequência imediata."]],"f":[["Carta da ONU em inglês","https://www.un.org/en/about-us/un-charter/full-text"],["Manual editorial da ONU: grafia","https://www.un.org/dgacm/en/content/editorial-manual/spelling"]]},{"id":"imperio","m":"História do Brasil","t":"Império: das Regências à queda","i":[["Pai longe, filho criança","D. Pedro I abdicou em 1831. O herdeiro tinha 5 anos, e regentes governaram até 1840."],["Mais poder às províncias, depois menos","O Ato Adicional de 1834 criou assembleias provinciais. A lei de 1840 recuou e recentralizou."],["Revoltas por todo lado","Cabanagem, Farroupilha, Sabinada e Balaiada tiveram causas e grupos sociais diferentes."],["Poder Moderador","O imperador escolhia o ministério e podia dissolver a Câmara. O parlamentarismo funcionava de cima para baixo."],["Café e estabilidade","Dos anos 1850 em diante, o café do Sudeste sustentou o Estado e a conciliação entre os partidos."],["Fim por desgaste","Questão religiosa, questão militar, abolição e republicanos paulistas isolaram a Coroa até 15 de novembro de 1889."]],"d":["Fases da política imperial",["Regências, 1831 a 1840","Regresso conservador e Maioridade","Conciliação, anos 1850","Crise, a partir de 1868","República, 1889"],"O sistema dependia do imperador, e a crise o deixou sem aliados."],"l":[["1824","Constituição outorgada, com quatro poderes"],["1831","Abdicação de D. Pedro I"],["1834","Ato Adicional"],["1835","Começam a Cabanagem e a Farroupilha"],["1840","Lei de Interpretação e Golpe da Maioridade"],["1847","Criação do cargo de presidente do Conselho de Ministros"],["1868","Queda do gabinete Zacarias"],["1870","Manifesto Republicano"],["1889","Proclamação da República"]],"x":[["O Ato Adicional criou o Poder Moderador","Ele veio na Constituição de 1824"],["A Farroupilha foi uma revolta de escravos","Foi liderada por estancieiros gaúchos"],["O parlamentarismo brasileiro copiava o inglês","No Brasil, o imperador escolhia o gabinete, e a eleição se ajustava a ele"]],"g":[["Poder Moderador","Quarto poder da Constituição de 1824, exercido pelo imperador."],["Regresso","Movimento conservador que reduziu a autonomia das províncias no fim das Regências."],["Parlamentarismo às avessas","Nome dado ao sistema em que o imperador escolhia o ministério, e só depois se formava a maioria."],["Conciliação","Período dos anos 1850 com liberais e conservadores no mesmo governo."],["Padroado","Direito do imperador de interferir em cargos da Igreja Católica."],["Questão militar","Conflitos dos anos 1880 entre oficiais do Exército e o governo."],["Guarda Nacional","Força civil criada em 1831, controlada pelas elites locais."]],"q":[["O Ato Adicional de 1834 criou assembleias legislativas provinciais.","C","Elas substituíram os conselhos gerais das províncias."],["A Lei de Interpretação do Ato Adicional, de 1840, ampliou a autonomia das províncias.","E","Ela reduziu essa autonomia. É medida do Regresso."],["O Poder Moderador permitia ao imperador dissolver a Câmara dos Deputados.","C","Era atribuição prevista na Constituição de 1824."],["A Cabanagem ocorreu no Grão-Pará e teve forte participação popular.","C","Indígenas, negros e mestiços pobres chegaram a tomar Belém."],["A Farroupilha terminou com a independência definitiva do Rio Grande do Sul.","E","Terminou em 1845, com acordo e volta ao Império."],["No Segundo Reinado, o gabinete era escolhido pela Câmara, sem participação do imperador.","E","O imperador escolhia o presidente do Conselho de Ministros."],["A queda do gabinete Zacarias, em 1868, contribuiu para a radicalização dos liberais.","C","Os liberais tinham maioria na Câmara e viram a troca como abuso do Poder Moderador."],["O Manifesto Republicano de 1870 defendia a manutenção da Monarquia com reformas.","E","Defendia a República e a federação."]],"f":[["Constituição de 1824","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao24.htm"],["Ato Adicional","https://www.planalto.gov.br/ccivil_03/leis/lim/lim16.htm"],["Lei de Interpretação","https://www.planalto.gov.br/ccivil_03/leis/lim/lim105.htm"]]},{"id":"prata","m":"História do Brasil","t":"Política externa do Império","i":[["Reconhecimento caro","Portugal reconheceu a Independência em 1825, com indenização. A Grã-Bretanha mediou e renovou vantagens comerciais."],["Cisplatina perdida","A guerra com as Províncias Unidas terminou em 1828, com a criação do Uruguai."],["Fim das vantagens inglesas","O tratado de comércio não foi renovado e expirou em 1844. A Tarifa Alves Branco aumentou os impostos de importação."],["Equilíbrio no Prata","O Império queria rios livres e nenhum vizinho dominante. Por isso combateu Rosas em 1851 e 1852."],["Guerra do Paraguai","Entre 1864 e 1870, Brasil, Argentina e Uruguai enfrentaram Solano López. O Paraguai saiu arrasado, e o Exército brasileiro, fortalecido."],["Fronteiras por negociação","O Império usou o uti possidetis em tratados com vizinhos e recusou, na maior parte dos casos, negociar em conjunto."]],"d":["Intervenções no Prata",["Guerra da Cisplatina, 1825 a 1828","Campanha contra Oribe e Rosas, 1851 e 1852","Intervenção no Uruguai, 1864","Guerra do Paraguai, 1864 a 1870"],"O objetivo se repete: navegação livre e nenhum poder único na região."],"l":[["1825","Tratado de reconhecimento com Portugal"],["1828","Convenção Preliminar de Paz cria o Uruguai"],["1844","Tarifa Alves Branco"],["1845","Bill Aberdeen"],["1852","Batalha de Caseros: queda de Rosas"],["1863","Rompimento com a Grã-Bretanha (Questão Christie)"],["1865","Tratado da Tríplice Aliança"],["1867","Abertura do Amazonas à navegação internacional"],["1870","Fim da Guerra do Paraguai"]],"x":[["O Brasil venceu a Guerra da Cisplatina","Perdeu a província, que virou o Uruguai"],["A Questão Christie foi com a França","Foi com a Grã-Bretanha"],["A Tríplice Aliança incluía o Chile","Eram Brasil, Argentina e Uruguai"]],"g":[["Tarifa Alves Branco","Aumento dos impostos de importação em 1844, com fim de arrecadar mais."],["Questão Christie","Crise com a Grã-Bretanha que levou ao rompimento em 1863, reatado em 1865."],["Blancos e colorados","Partidos rivais do Uruguai, em cuja disputa o Brasil interveio."],["Tríplice Aliança","Acordo de 1865 entre Brasil, Argentina e Uruguai contra o governo de Solano López."],["Livre navegação","Direito de usar os rios internacionais; no Prata, era vital para chegar a Mato Grosso."],["Missão Paraná","Atuação de Honório Hermeto no Prata, nos anos 1850, para firmar a posição brasileira."]],"q":[["A Convenção Preliminar de Paz de 1828 resultou na independência do Uruguai.","C","A mediação foi britânica."],["A Tarifa Alves Branco reduziu os impostos sobre produtos importados.","E","Ela os elevou, com objetivo principal de arrecadar."],["O Império apoiou Juan Manuel de Rosas para manter o equilíbrio no Prata.","E","O Brasil se aliou a Urquiza e ao governo de Montevidéu contra ele."],["Na Questão Christie, o Brasil rompeu relações com a Grã-Bretanha.","C","O rompimento foi em 1863, com reatamento em 1865."],["O interesse em chegar a Mato Grosso pelos rios ajuda a explicar a política brasileira no Prata.","C","A ligação por terra era lenta e difícil."],["O Tratado da Tríplice Aliança foi firmado por Brasil, Argentina e Uruguai em 1865.","C","O alvo declarado era o governo de Solano López."],["O Império defendia abertamente a navegação livre no Prata e no Amazonas desde 1822.","E","No Amazonas, resistiu até a década de 1860; a abertura veio no fim de 1866, com efeito em 1867."],["O reconhecimento da Independência por Portugal ocorreu sem contrapartida financeira.","E","Houve indenização de 2 milhões de libras."]],"f":[["Livro FUNAG: As fronteiras do Brasil","https://funag.gov.br/biblioteca-nova/produto/loc_pdf/401/1/fronteiras_do_brasil_as"]]},{"id":"riobranco","m":"História do Brasil","t":"Rio Branco e a Primeira República","i":[["Virada para o continente","A República trocou o eixo monárquico europeu por proximidade maior com os Estados Unidos e a América."],["Fronteiras resolvidas","Rio Branco venceu as arbitragens de Palmas, em 1895, e do Amapá, em 1900, antes de ser ministro."],["Acre por negociação","O Tratado de Petrópolis, de 1903, trouxe o Acre em troca de áreas menores, 2 milhões de libras e a ferrovia Madeira-Mamoré."],["Aliança não escrita","A embaixada em Washington, de 1905, com Joaquim Nabuco, marcou a aproximação com os Estados Unidos."],["Política dos governadores","Presidente e oligarquias estaduais se apoiavam. Coronelismo e voto controlado garantiam o arranjo."],["Brasil na guerra e na Liga","Entrou na Primeira Guerra em 1917, foi à Conferência de Paz e anunciou a saída da Liga em 1926."]],"d":["Fronteiras com Rio Branco",["Palmas, com a Argentina, 1895","Amapá, com a França, 1900","Acre, com a Bolívia, 1903","Lagoa Mirim, com o Uruguai, 1909","Peru, 1909"],"Arbitragem, compra, troca e cessão: o método mudava conforme o caso."],"l":[["1891","Primeira Constituição republicana"],["1895","Laudo de Cleveland dá Palmas ao Brasil"],["1900","Laudo suíço dá o Amapá ao Brasil"],["1902 a 1912","Rio Branco é chanceler"],["1903","Tratado de Petrópolis"],["1904","Laudo do rei da Itália divide a área do Pirara"],["1907","Rui Barbosa na Conferência da Haia"],["1917","Brasil declara guerra à Alemanha"],["1926","Anúncio da saída da Liga das Nações"]],"x":[["Rio Branco defendeu o Brasil no Pirara","O advogado da causa foi Joaquim Nabuco"],["O Acre foi ganho por arbitragem","Foi negociado direto com a Bolívia"],["A Constituição de 1891 manteve o Poder Moderador","Ela adotou presidencialismo e três poderes"]],"g":[["Aliança não escrita","Expressão do historiador Bradford Burns para a aproximação entre Brasil e Estados Unidos."],["Política dos governadores","Arranjo de Campos Sales: apoio federal às oligarquias em troca de apoio no Congresso."],["Coronelismo","Poder de chefes locais sobre os eleitores, em troca de favores do Estado."],["Convênio de Taubaté","Acordo de 1906 entre estados produtores para sustentar o preço do café."],["Bolivian Syndicate","Companhia estrangeira que recebeu da Bolívia a concessão do Acre; o Brasil a indenizou."],["Pacto ABC","Tentativa de acordo entre Argentina, Brasil e Chile, assinado em 1915 e não efetivado."],["Encilhamento","Crise de especulação e inflação no começo da República."]],"q":[["O Tratado de Petrópolis previu pagamento à Bolívia e a construção de uma ferrovia pelo Brasil.","C","Foram 2 milhões de libras e a Madeira-Mamoré."],["A disputa de Palmas foi decidida por arbitragem do presidente dos Estados Unidos.","C","O laudo de Grover Cleveland, de 1895, foi favorável ao Brasil."],["A questão do Pirara foi totalmente favorável ao Brasil.","E","O laudo dividiu a área e deu a maior parte à Grã-Bretanha."],["Joaquim Nabuco foi o primeiro embaixador do Brasil em Washington.","C","A representação virou embaixada em 1905."],["A política dos governadores buscava limitar o poder das oligarquias estaduais.","E","Ela as reconhecia, em troca de apoio ao governo federal."],["O Brasil permaneceu neutro durante toda a Primeira Guerra Mundial.","E","Declarou guerra à Alemanha em outubro de 1917."],["Rio Branco cedeu ao Uruguai, em 1909, direitos sobre a Lagoa Mirim e o rio Jaguarão.","C","A iniciativa reforçou a imagem de boa vizinhança."],["O Convênio de Taubaté tratou da redução da produção industrial paulista.","E","Tratou da valorização do café."]],"f":[["Tratado de Petrópolis","https://www.planalto.gov.br/ccivil_03/decreto/1900-1909/d05161.html"],["Constituição de 1891","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao91.htm"],["Livro FUNAG: Joaquim Nabuco, embaixador","https://funag.gov.br/loja/download/880-Joaquim_Nabuco_Vol._I.pdf"],["Livro FUNAG: A Questão do Rio Pirara","https://funag.gov.br/loja/download/574-Questao_do_Rio_Pirara_1829-1904_A.pdf"]]},{"id":"vargas","m":"História do Brasil","t":"Era Vargas, 1930 a 1945","i":[["Três fases","Governo Provisório (1930 a 1934), governo constitucional (1934 a 1937) e Estado Novo (1937 a 1945)."],["Estado forte e centralizado","Interventores nos estados, novos ministérios e controle da economia em crise."],["Trabalho como base política","Justiça do Trabalho, salário mínimo e CLT vieram com sindicatos ligados ao Estado."],["Indústria com o Estado","A Companhia Siderúrgica Nacional, a Vale do Rio Doce e conselhos técnicos marcaram o período."],["Equidistância pragmática","O governo negociou com Estados Unidos e Alemanha ao mesmo tempo, até a guerra fechar o espaço."],["Guerra e queda","O Brasil declarou guerra em agosto de 1942 e mandou a FEB à Itália em 1944. Lutar contra ditaduras enfraqueceu a ditadura em casa."]],"d":["Do pragmatismo à aliança",["Comércio com os dois lados, anos 1930","Negociação da siderúrgica, 1940","Rompimento com o Eixo, janeiro de 1942","Declaração de guerra, agosto de 1942","FEB na Itália, 1944"],"O alinhamento foi negociado, com aço e armas em troca de apoio e bases."],"l":[["1930","Revolução leva Vargas ao poder"],["1932","Código Eleitoral, com voto feminino, e revolta paulista"],["1934","Nova Constituição"],["1935","Levantes comunistas"],["1937","Golpe do Estado Novo"],["1941","Criação da Companhia Siderúrgica Nacional"],["1942","Declaração de guerra ao Eixo"],["1943","CLT e encontro com Roosevelt em Natal"],["1945","Vargas é deposto em outubro"]],"x":[["A Constituição de 1937 foi votada","Foi outorgada; a de 1934 foi promulgada"],["A CLT é de 1930","É de 1943"],["O Plano Cohen era um plano comunista real","Era documento forjado, usado para justificar o golpe"]],"g":[["Interventor","Governante de estado nomeado por Vargas."],["Estado Novo","Ditadura de 1937 a 1945, sem Congresso nem partidos."],["Equidistância pragmática","Expressão de Gerson Moura para o jogo entre Estados Unidos e Alemanha."],["DIP","Órgão de propaganda e censura criado em 1939."],["Queremismo","Movimento de 1945 a favor da permanência de Vargas."],["Acordos de Washington","Entendimentos de 1942: materiais estratégicos brasileiros, em troca de crédito e armas."],["Corporativismo","Organização da sociedade por categorias profissionais, sob tutela do Estado."]],"q":[["O Código Eleitoral de 1932 instituiu o voto feminino e o voto secreto.","C","Também criou a Justiça Eleitoral."],["A Constituição de 1937 foi elaborada por assembleia constituinte eleita.","E","Foi outorgada por Vargas."],["Na década de 1930, o Brasil manteve comércio importante tanto com os Estados Unidos quanto com a Alemanha.","C","Com a Alemanha havia comércio compensado."],["O Brasil entrou na Segunda Guerra logo após a invasão da Polônia.","E","Declarou guerra só em agosto de 1942, depois de ataques a navios brasileiros."],["O apoio americano à siderúrgica nacional fez parte da negociação do alinhamento brasileiro.","C","O crédito foi acertado em 1940."],["O Plano Cohen serviu de pretexto para o golpe de 1937.","C","Era um documento falso, atribuído aos comunistas."],["No Estado Novo, os partidos políticos funcionaram normalmente.","E","Foram extintos em dezembro de 1937."],["A sindicalização do período garantiu total autonomia dos sindicatos diante do Estado.","E","Os sindicatos dependiam de reconhecimento e controle do Ministério do Trabalho."]],"f":[["Governo Provisório","https://www.planalto.gov.br/ccivil_03/decreto/1930-1949/d19398.htm"],["Código Eleitoral","https://www.planalto.gov.br/ccivil_03/decreto/1930-1949/d21076.htm"],["Constituição de 1934","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao34.htm"],["CLT","https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm"],["Livro FUNAG: Relações exteriores do Brasil 1939-1950","https://funag.gov.br/loja/download/998-Relacoes_Exteriores_do_Brasil.pdf"]]},{"id":"republica46","m":"História do Brasil","t":"Da democracia de 1946 à ditadura","i":[["Democracia com limites","A Constituição de 1946 trouxe eleições e partidos nacionais. Analfabetos não votavam, e o Partido Comunista foi cassado em 1947."],["Desenvolvimento em disputa","Vargas criou BNDE e Petrobras. JK abriu ao capital estrangeiro e cumpriu metas, com inflação e dívida."],["OPA e Política Externa Independente","JK lançou a Operação Pan-Americana em 1958. Jânio e Jango buscaram autonomia na Guerra Fria."],["Crise e golpe","A renúncia de Jânio, o parlamentarismo de 1961 e a disputa pelas reformas levaram ao golpe de 1964."],["Ditadura por atos","Os atos institucionais concentraram poder. O AI-5, de 1968, fechou o Congresso e suspendeu garantias."],["Do alinhamento ao pragmatismo","Castello se aproximou dos Estados Unidos. Geisel adotou o Pragmatismo Responsável, com China, África e acordo nuclear alemão."]],"d":["Política externa por governo",["Dutra: alinhamento","JK: Operação Pan-Americana","Jânio e Jango: independente","Castello: interdependência","Geisel: pragmatismo responsável"],"Mesmo com mudanças de regime, a busca por desenvolvimento se repete."],"l":[["1946","Nova Constituição"],["1953","Criação da Petrobras"],["1954","Suicídio de Vargas"],["1956","Posse de JK e Plano de Metas"],["1958","Operação Pan-Americana"],["1961","Renúncia de Jânio e parlamentarismo"],["1964","Golpe militar e AI-1"],["1968","AI-5"],["1974","Relações com a República Popular da China"],["1979","Lei de Anistia"],["1985","Fim do regime militar"]],"x":[["A Política Externa Independente apoiava a União Soviética","Defendia autonomia, sem adesão a um bloco"],["Jango assumiu com plenos poderes em 1961","Assumiu sob parlamentarismo; o presidencialismo voltou em 1963"],["Diretas Já elegeu o presidente","A emenda foi rejeitada; Tancredo venceu no Colégio Eleitoral"]],"g":[["Plano de Metas","Programa de JK com metas de energia, transporte, alimentação, indústria de base e educação."],["Operação Pan-Americana","Proposta de JK, em 1958, para que os Estados Unidos financiassem o desenvolvimento da América Latina."],["Política Externa Independente","Linha de 1961 a 1964: autonomia, novos mercados, descolonização e não intervenção."],["Três Ds","Desarmamento, desenvolvimento e descolonização: discurso de Araújo Castro na ONU em 1963."],["Pragmatismo Responsável","Política externa de Geisel, guiada por interesse, e não por ideologia."],["Milagre econômico","Forte crescimento entre 1968 e 1973, com dívida e concentração de renda."],["Atos institucionais","Normas de exceção usadas pela ditadura acima da Constituição."]],"q":[["A Operação Pan-Americana, de 1958, associava desenvolvimento econômico e segurança do continente.","C","JK dizia que a pobreza abria espaço para crises políticas."],["A Política Externa Independente propôs a saída do Brasil da OEA.","E","O Brasil ficou na OEA e se absteve na suspensão de Cuba, em 1962."],["O parlamentarismo foi adotado em 1961 como saída para a posse de João Goulart.","C","Os ministros militares eram contra a posse."],["O AI-5 foi editado no governo Castello Branco.","E","Foi no governo Costa e Silva, em 13 de dezembro de 1968."],["O governo Geisel estabeleceu relações diplomáticas com a República Popular da China.","C","Foi em agosto de 1974."],["O Brasil foi o primeiro país a reconhecer o governo do MPLA em Angola, em 1975.","C","O gesto mostrou a autonomia do Pragmatismo Responsável."],["A Lei de Anistia de 1979 beneficiou apenas os opositores do regime.","E","A aplicação alcançou também agentes da repressão, por crimes conexos."],["A emenda das Diretas Já foi aprovada em 1984.","E","Não alcançou os votos necessários na Câmara."]],"f":[["Constituição de 1946","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao46.htm"],["Emenda do parlamentarismo","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc_anterior1988/emc04-61.htm"],["AI-5","https://www.planalto.gov.br/ccivil_03/ait/ait-05-68.htm"],["Lei de Anistia","https://www.planalto.gov.br/ccivil_03/leis/l6683.htm"],["Livro FUNAG: Política Externa Independente","https://funag.gov.br/loja/download/839-PolItica_Externa_Independente.pdf"]]},{"id":"revolucoes","m":"História Mundial","t":"Revoluções e o mundo do século XIX","i":[["Independência americana","Em 1776, as colônias justificaram a ruptura com direitos naturais. A Constituição de 1787 criou uma federação com três poderes."],["França em fases","Monarquia constitucional, República jacobina, Diretório e Napoleão. Cada fase tem grupos e objetivos próprios."],["Haiti radical","A revolta de escravizados levou à abolição e à independência em 1804."],["Viena reorganiza","O Congresso de 1815 buscou equilíbrio de poder e legitimidade das dinastias."],["Indústria muda tudo","Começou na Inglaterra, com algodão, carvão e vapor. A segunda fase trouxe aço, química e eletricidade."],["Nações novas","As revoluções de 1848 falharam no curto prazo. Itália e Alemanha se unificaram até 1871."]],"d":["Revolução Francesa",["Assembleia e monarquia constitucional, 1789 a 1792","Convenção e Terror, 1792 a 1794","Diretório, 1795 a 1799","Consulado e Império, 1799 a 1815"],"O movimento radicaliza até 1794 e depois recua."],"l":[["1776","Declaração de Independência dos Estados Unidos"],["1789","Revolução Francesa"],["1804","Independência do Haiti"],["1815","Congresso de Viena e Waterloo"],["1823","Doutrina Monroe"],["1830","Revolução em Paris"],["1848","Primavera dos Povos"],["1861","Reino da Itália"],["1865","Fim da Guerra Civil americana"],["1871","Império Alemão"]],"x":[["O Terror foi obra de Napoleão","Foi dos jacobinos, em 1793 e 1794"],["O Congresso de Viena quis punir a França","A França voltou logo ao grupo das potências"],["A Doutrina Monroe autorizava intervenções","Isso veio com o Corolário Roosevelt, em 1904"]],"g":[["Concerto Europeu","Entendimento entre as potências para manter o equilíbrio depois de 1815."],["Santa Aliança","Pacto de 1815 entre Rússia, Áustria e Prússia, de fundo cristão e conservador."],["Jacobinos","Grupo radical que dirigiu a República francesa em 1793 e 1794."],["Zollverein","União aduaneira alemã de 1834, liderada pela Prússia."],["Realpolitik","Política guiada por força e interesse, ligada a Bismarck."],["Risorgimento","Movimento pela unificação da Itália."],["Cartismo","Movimento de trabalhadores ingleses por voto e reformas, dos anos 1830 e 1840."]],"q":[["O Congresso de Viena buscou o equilíbrio de poder entre as potências europeias.","C","Ao lado dele estava o princípio da legitimidade."],["A independência do Haiti manteve a escravidão no novo país.","E","Ela nasceu de uma revolta de escravizados e confirmou a abolição."],["O Zollverein deu à Prússia posição central na integração econômica alemã.","C","A Áustria ficou de fora."],["A primeira fase da Revolução Industrial se baseou em petróleo e eletricidade.","E","Baseou-se em carvão, vapor, ferro e tecidos de algodão."],["As revoluções de 1848 garantiram democracias estáveis em toda a Europa Central.","E","Quase todas foram derrotadas em pouco tempo."],["A mensagem de Monroe, de 1823, opunha-se a novas colonizações europeias na América.","C","Também prometia não interferir nas questões da Europa."],["O Império Alemão foi proclamado em Versalhes, em 1871.","C","Foi durante a guerra contra a França."],["O período do Terror coincidiu com o governo do Diretório.","E","O Terror é anterior, da Convenção jacobina."]],"f":[["Doutrina Monroe","https://avalon.law.yale.edu/19th_century/monroe.asp"],["Proclamação de Emancipação","https://avalon.law.yale.edu/19th_century/emancipa.asp"]]},{"id":"imperialismo","m":"História Mundial","t":"Imperialismo, guerra e descolonização","i":[["Corrida por territórios","A partir dos anos 1870, potências disputaram África e Ásia por mercados, matérias-primas, prestígio e estratégia."],["Berlim fixa regras","A conferência de 1884 e 1885 exigiu ocupação efetiva. Ela não desenhou sozinha todo o mapa da África."],["Alianças rivais","Tríplice Aliança de um lado, Tríplice Entente do outro. A crise de julho de 1914 virou guerra geral."],["1917 muda a guerra","Os Estados Unidos entraram, e a Rússia saiu após a Revolução Bolchevique."],["Descolonização em ondas","Ásia logo depois de 1945, África sobretudo em 1960, colônias portuguesas em 1974 e 1975."],["Terceiro Mundo organizado","Bandung, em 1955, e o Movimento dos Não Alinhados, em 1961, abriram espaço fora dos dois blocos."]],"d":["Da crise à guerra, 1914",["Atentado de Sarajevo, 28 de junho","Áustria-Hungria ataca a Sérvia","Rússia mobiliza","Alemanha declara guerra à Rússia e à França","Reino Unido entra após a invasão da Bélgica"],"As alianças e os planos militares deixaram pouco tempo para negociar."],"l":[["1839 a 1842","Primeira Guerra do Ópio"],["1885","Fim da Conferência de Berlim"],["1905","Japão vence a Rússia"],["1914","Começa a Primeira Guerra"],["1917","Revolução Russa e entrada dos Estados Unidos"],["1947","Independência da Índia e do Paquistão"],["1955","Conferência de Bandung"],["1956","Crise de Suez"],["1960","Ano da África e Resolução 1514 da ONU"],["1962","Independência da Argélia"],["1975","Independência de Angola e Moçambique"]],"x":[["A Itália lutou desde 1914 ao lado da Alemanha","Ficou neutra e entrou em 1915 pela Entente"],["Bandung criou o Movimento dos Não Alinhados","Ele surgiu em Belgrado, em 1961"],["A Etiópia foi colônia desde Berlim","Venceu a Itália em Adua, em 1896, e só foi ocupada nos anos 1930"]],"g":[["Ocupação efetiva","Exigência de presença real para reconhecer a posse de áreas costeiras na África."],["Weltpolitik","Política mundial alemã de Guilherme II, com expansão naval e colonial."],["Tríplice Entente","França, Rússia e Reino Unido."],["Autodeterminação","Direito de um povo decidir seu destino político."],["Não alinhamento","Recusa de aderir a um dos blocos da Guerra Fria."],["Neocolonialismo","Dependência econômica e política que continua depois da independência."],["Apartheid","Regime de segregação racial da África do Sul, de 1948 ao começo dos anos 1990."]],"q":[["A Conferência de Berlim exigiu ocupação efetiva para novas posses no litoral africano.","C","Também tratou da navegação nos rios Congo e Níger."],["A vitória japonesa sobre a Rússia, em 1905, foi vista como sinal de limite ao domínio europeu.","C","Uma potência asiática derrotou uma europeia."],["A Conferência de Bandung reuniu países da Ásia e da África.","C","Foi na Indonésia, em 1955."],["A Resolução 1514 da Assembleia Geral, de 1960, defendeu a continuidade do sistema colonial.","E","Ela pediu o fim rápido do colonialismo."],["A independência da Argélia ocorreu sem conflito armado.","E","Houve guerra contra a França de 1954 a 1962."],["A Rússia permaneceu na Primeira Guerra até o armistício de novembro de 1918.","E","Saiu com o Tratado de Brest-Litovsk, em março de 1918."],["Na crise de Suez, Estados Unidos e União Soviética pressionaram pela retirada de britânicos e franceses.","C","O episódio mostrou a perda de força das antigas potências."],["As colônias portuguesas na África ficaram independentes antes das britânicas e francesas.","E","Foram das últimas, após a Revolução dos Cravos, de 1974."]],"f":[["Declaração da ONU sobre os povos coloniais","https://legal.un.org/avl/ha/dicc/dicc.html"],["Catorze Pontos de Wilson","https://avalon.law.yale.edu/20th_century/wilson14.asp"],["Corte de Haia: Saara Ocidental","https://www.icj-cij.org/case/61"]]},{"id":"guerrafria","m":"História Mundial","t":"Guerra Fria e seu fim","i":[["Contenção","A Doutrina Truman, de 1947, prometeu apoio a governos ameaçados. O Plano Marshall reergueu a Europa Ocidental."],["Alemanha é o centro","Bloqueio de Berlim em 1948, dois Estados em 1949 e Muro em 1961."],["Guerra quente na periferia","Coreia, Vietnã e Afeganistão mostram que o conflito direto entre os dois foi evitado, não a violência."],["Cuba, 1962","A União Soviética retirou os mísseis. Os Estados Unidos prometeram não invadir a ilha e, em segredo, tirar mísseis da Turquia."],["Distensão","Anos 1970: acordos SALT, aproximação entre Washington e Pequim, Ata de Helsinque."],["Fim rápido","Reformas de Gorbachev, queda do Muro em 1989, Alemanha unida em 1990 e fim da União Soviética em 1991."]],"d":["Ritmo do conflito",["Formação dos blocos, 1947 a 1953","Coexistência e crises, 1953 a 1962","Distensão, até 1979","Nova tensão, 1979 a 1985","Encerramento, 1985 a 1991"],"Crise e acordo se alternam; não é uma linha reta."],"l":[["1947","Doutrina Truman e Plano Marshall"],["1949","OTAN; vitória comunista na China"],["1950 a 1953","Guerra da Coreia"],["1955","Pacto de Varsóvia"],["1956","Repressão à Hungria"],["1961","Muro de Berlim"],["1962","Crise dos Mísseis"],["1968","Primavera de Praga; TNP é aberto à assinatura"],["1975","Fim da Guerra do Vietnã e Ata de Helsinque"],["1979","Soviéticos entram no Afeganistão"],["1989","Queda do Muro de Berlim"],["1991","Fim da União Soviética"]],"x":[["OTAN e Pacto de Varsóvia nasceram juntos","OTAN é de 1949; o Pacto, de 1955"],["China e União Soviética foram sempre aliadas","Romperam nos anos 1960"],["A distensão acabou com a disputa","A rivalidade continuou, sobretudo no Terceiro Mundo"]],"g":[["Contenção","Estratégia americana para impedir a expansão soviética, ligada a George Kennan."],["Coexistência pacífica","Linha de Kruschev: competir com o Ocidente sem guerra direta."],["Détente","Fase de redução das tensões, sobretudo nos anos 1970."],["Destruição mútua assegurada","Situação em que um ataque nuclear levaria à destruição dos dois lados."],["Glasnost","Abertura política e de informação no governo Gorbachev."],["Perestroika","Reforma econômica do governo Gorbachev."],["Ostpolitik","Aproximação da Alemanha Ocidental com o Leste, com Willy Brandt."]],"q":[["A Doutrina Truman foi anunciada em pedido de ajuda à Grécia e à Turquia.","C","O discurso ao Congresso é de março de 1947."],["O Plano Marshall foi recusado pelos países sob influência soviética.","C","Moscou viu a ajuda como instrumento americano."],["O Pacto de Varsóvia foi criado antes da OTAN.","E","É de 1955, seis anos depois."],["A Crise dos Mísseis terminou com a manutenção das armas soviéticas em Cuba.","E","Os mísseis foram retirados."],["A visita de Nixon a Pequim, em 1972, explorou a rivalidade entre China e União Soviética.","C","A aproximação deu aos Estados Unidos mais espaço diante de Moscou."],["A Guerra da Coreia terminou com um tratado de paz que unificou o país.","E","Houve armistício em 1953, sem tratado de paz e sem unificação."],["A Ata Final de Helsinque, de 1975, tratou de fronteiras e de direitos humanos na Europa.","C","Os compromissos de direitos humanos foram usados por opositores no Leste."],["A União Soviética deixou de existir em 1989, com a queda do Muro.","E","A dissolução foi em dezembro de 1991."]],"f":[["Discurso de Truman","https://avalon.law.yale.edu/20th_century/trudoc.asp"],["Tratado do Atlântico Norte","https://avalon.law.yale.edu/20th_century/nato.asp"]]},{"id":"teorias","m":"Política Internacional","t":"Teorias de Relações Internacionais","lt":"Autores e obras","i":[["Realismo: poder","Estados buscam poder ou segurança em um mundo sem autoridade central. Morgenthau olha a natureza humana; Waltz, a estrutura."],["Liberalismo: cooperação","Instituições, comércio e democracia reduzem conflitos. Keohane e Nye descrevem a interdependência complexa."],["Construtivismo: ideias","Interesses e identidades se formam na convivência. Para Wendt, a anarquia é o que os Estados fazem dela."],["Escola Inglesa: sociedade","Bull mostra que há regras e instituições comuns, mesmo sem governo mundial."],["Marxismo e dependência","Centro e periferia ocupam lugares desiguais na economia mundial. Aparecem Wallerstein, Cardoso e Faletto."],["Críticas","Cox pergunta a quem serve a teoria. Feministas e pós-coloniais mostram quem ficou de fora."]],"d":["Uma pergunta para cada teoria",["Realismo: quem tem mais poder?","Liberalismo: que instituição ajuda a cooperar?","Construtivismo: que ideia formou esse interesse?","Marxismo: quem ganha na economia mundial?"],"Se o item troca a pergunta de uma teoria pela de outra, está errado."],"l":[["Carr","Vinte anos de crise, 1939"],["Morgenthau","A política entre as nações, 1948"],["Bull","A sociedade anárquica, 1977"],["Keohane e Nye","Poder e interdependência, 1977"],["Waltz","Teoria da política internacional, 1979"],["Wendt","Teoria social da política internacional, 1999"],["Mearsheimer","A tragédia da política das grandes potências, 2001"]],"x":[["Anarquia é bagunça","É ausência de autoridade acima dos Estados"],["Neoliberais negam a anarquia","Aceitam, mas veem mais chance de cooperar"],["Waltz explica a guerra pela natureza humana","Ele explica pela estrutura do sistema"]],"g":[["Anarquia internacional","Falta de governo acima dos Estados."],["Dilema de segurança","Um Estado se arma para se defender e deixa os outros menos seguros."],["Balança de poder","Tendência ou política de impedir que um Estado domine os demais."],["Regime internacional","Princípios, normas, regras e procedimentos em torno dos quais as expectativas se encontram."],["Soft power","Capacidade de atrair e convencer, sem força nem pagamento; conceito de Joseph Nye."],["Paz democrática","Tese de que democracias quase não guerreiam entre si."],["Realismo ofensivo","Visão de Mearsheimer: os Estados buscam o máximo de poder."]],"q":[["Para Waltz, a estrutura anárquica do sistema internacional condiciona o comportamento dos Estados.","C","É a base do neorrealismo."],["Morgenthau explica a política internacional principalmente pelas instituições multilaterais.","E","Ele parte do interesse definido em termos de poder."],["O institucionalismo neoliberal reconhece a anarquia, mas sustenta que instituições facilitam a cooperação.","C","Elas reduzem incertezas e custos de negociação."],["Para o construtivismo de Wendt, interesses são dados fixos, anteriores à interação.","E","São formados socialmente, na interação."],["Hedley Bull distingue sistema internacional de sociedade internacional.","C","Na sociedade, os Estados reconhecem regras e instituições comuns."],["O dilema de segurança depende da intenção agressiva dos Estados envolvidos.","E","Ele surge mesmo quando todos querem só se defender."],["Realismo ofensivo e realismo defensivo divergem sobre quanto poder os Estados buscam.","C","Para o defensivo, poder demais provoca reação e reduz a segurança."],["Soft power é o uso de sanções econômicas para mudar a conduta de outro Estado.","E","É a capacidade de atrair. Sanção é coerção."]],"f":[["Livro FUNAG: Vinte anos de crise","https://funag.gov.br/biblioteca-nova/produto/1-1005-vinte_anos_de_crise_1919_1939"],["Livro FUNAG: A política entre as nações","https://funag.gov.br/biblioteca-nova/produto/1-986-politica_entre_as_nacoes_a"],["Livro FUNAG: A sociedade anárquica","https://funag.gov.br/biblioteca-nova/produto/1-599-sociedade_anarquica_a"]]},{"id":"brics","m":"Política Internacional","t":"BRICS, G20 e o Brasil","i":[["BRICS cresceu","Começou com cúpula de Brasil, Rússia, Índia e China em 2009. A África do Sul entrou em 2011, e novos membros vieram em 2024 e 2025."],["Sem tratado de criação","O BRICS é um foro de coordenação. Decide por consenso e não tem secretariado permanente."],["Banco próprio","O Novo Banco de Desenvolvimento, acertado em Fortaleza em 2014, financia infraestrutura e desenvolvimento sustentável."],["G20 ganhou peso em 2008","Existe desde 1999 para ministros da área financeira. Virou cúpula de líderes na crise de 2008."],["Brasil no comando","Presidiu o G20 em 2024, com a Aliança Global contra a Fome, e o BRICS em 2025, com cúpula no Rio."],["Interesses diferentes","Os membros do BRICS divergem sobre reforma da ONU, dólar e relação com o Ocidente."]],"d":["BRICS em etapas",["Quatro países, 2009","África do Sul, 2011","Novo Banco de Desenvolvimento, 2014","Expansão, 2024","Indonésia, 2025"],"Mais membros dão mais peso e tornam o consenso mais difícil."],"l":[["1999","Criação do G20 financeiro"],["2003","IBAS: Índia, Brasil e África do Sul"],["2008","Primeira cúpula de líderes do G20"],["2009","Primeira cúpula do BRIC, na Rússia"],["2014","Cúpula de Fortaleza cria o banco e o arranjo de reservas"],["2023","Cúpula de Joanesburgo convida novos membros"],["2024","Brasil preside o G20; categoria de parceiros do BRICS em Kazan"],["2025","Brasil preside o BRICS; entrada da Indonésia"],["2026","Índia preside o BRICS"]],"x":[["O BRICS é um bloco comercial","Não tem tarifa comum nem acordo de livre comércio"],["A Argentina entrou em 2024","Foi convidada e recusou"],["País parceiro é membro pleno","Participa de atividades, mas não tem os mesmos direitos"]],"g":[["Novo Banco de Desenvolvimento","Banco criado pelos países do BRICS, com sede em Xangai."],["Arranjo Contingente de Reservas","Compromisso de socorro mútuo do BRICS em crise de dólares."],["IBAS","Foro de Índia, Brasil e África do Sul, três democracias do Sul."],["Cooperação Sul-Sul","Cooperação entre países em desenvolvimento."],["Sherpa","Representante pessoal do líder na preparação de uma cúpula."],["Aliança Global contra a Fome e a Pobreza","Iniciativa lançada na presidência brasileira do G20, em 2024."],["Desdolarização","Busca por usar menos o dólar em comércio e reservas."]],"q":[["O BRICS foi criado por tratado que lhe deu personalidade jurídica.","E","É um foro de coordenação, sem tratado constitutivo."],["O acordo do Novo Banco de Desenvolvimento foi assinado na Cúpula de Fortaleza, em 2014.","C","A sede fica em Xangai."],["A Argentina, convidada em 2023, tornou-se membro pleno do BRICS em 2024.","E","O governo Milei recusou o convite."],["A Indonésia ingressou no BRICS como membro pleno em 2025.","C","O anúncio foi feito em janeiro, na presidência brasileira."],["O G20 passou a reunir líderes em cúpulas a partir da crise financeira de 2008.","C","Antes, reunia ministros da área econômica e presidentes de bancos centrais."],["A Aliança Global contra a Fome e a Pobreza foi lançada na presidência brasileira do G20.","C","O lançamento foi na cúpula do Rio, em novembro de 2024."],["O IBAS tem a mesma composição do BRICS original.","E","O IBAS tem só Índia, Brasil e África do Sul."],["As decisões do BRICS são tomadas por maioria simples.","E","São por consenso."]],"f":[["BRICS Brasil: perguntas frequentes","https://brics.br/en/about-the-brics/frequently-asked-questions-about-the-brics"]]},{"id":"macro","m":"Economia","t":"Macroeconomia aberta","lt":"Contas para lembrar","i":[["Balanço de pagamentos","Registra as transações entre residentes e não residentes. A conta corrente reúne bens, serviços e rendas."],["Déficit externo se financia","Conta corrente negativa quer dizer que o país usa poupança de fora, com capital externo ou reservas."],["Câmbio nominal e real","O real desconta os preços dos dois países. É ele que mede a competitividade."],["Trindade impossível","Não dá para ter, ao mesmo tempo, câmbio fixo, capital livre e política monetária autônoma."],["Câmbio flutuante com capital livre","A política monetária ganha força. A fiscal perde, porque juros maiores valorizam a moeda e reduzem exportações."],["Câmbio fixo com capital livre","Acontece o contrário: a fiscal ganha força e a monetária perde."]],"d":["Juros sobem com câmbio flutuante",["Entra capital externo","A moeda nacional se valoriza","Importar fica mais barato","Exportar fica mais difícil"],"O efeito supõe capital com liberdade para entrar e sair."],"l":[["Produto","Y = C + I + G + X − M"],["Conta corrente","poupança interna menos investimento"],["Câmbio real","câmbio nominal × preço de fora ÷ preço interno"],["Paridade de juros","juro interno = juro externo + desvalorização esperada"],["Juro real","juro nominal menos inflação, em conta aproximada"]],"x":[["Dólar mais caro é valorização do real","É desvalorização do real"],["Déficit em conta corrente é sempre ruim","Depende de como é financiado e usado"],["PIB e renda nacional são iguais","O PIB mede o produzido no país; a renda nacional desconta a renda enviada ao exterior"]],"g":[["Conta corrente","Parte do balanço de pagamentos com bens, serviços e rendas."],["Reservas internacionais","Ativos em moeda forte guardados pelo Banco Central."],["Paridade do poder de compra","Ideia de que o câmbio tende a igualar os preços entre países no longo prazo."],["Condição de Marshall-Lerner","A desvalorização melhora a balança se exportações e importações, juntas, reagirem bastante ao preço."],["Curva J","Depois da desvalorização, a balança pode piorar antes de melhorar."],["Doença holandesa","Exportação de recurso natural valoriza a moeda e prejudica a indústria."],["Esterilização","Ação do Banco Central para anular o efeito da compra de dólares sobre a moeda em circulação."],["Metas de inflação","Regime em que o Banco Central usa os juros para levar a inflação à meta; no Brasil, desde 1999."]],"q":[["Com câmbio fixo e livre movimento de capitais, o país perde autonomia na política monetária.","C","É a trindade impossível."],["Um déficit em conta corrente indica que o país investe menos do que poupa.","E","Indica o contrário: o investimento supera a poupança interna."],["No regime flutuante com alta mobilidade de capitais, a política monetária é eficaz para afetar o produto.","C","Resultado do modelo Mundell-Fleming."],["Se o dólar passa de 5 para 6 reais, o real se valorizou.","E","São necessários mais reais por dólar: o real se desvalorizou."],["A curva J descreve piora inicial da balança comercial depois de uma desvalorização.","C","As quantidades demoram a reagir aos novos preços."],["O câmbio real considera a diferença de preços entre os países.","C","Por isso serve para avaliar competitividade."],["Pagamento de juros da dívida externa é registrado na balança comercial.","E","Entra em rendas, dentro da conta corrente. A balança comercial é de bens."],["Uma alta dos juros internos, com o resto constante e capital livre, tende a desvalorizar a moeda nacional.","E","Tende a valorizar, porque atrai capital."]],"f":[["Metas de inflação","https://www.planalto.gov.br/ccivil_03/decreto/d3088.htm"],["Autonomia do Banco Central","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp179.htm"],["Lei do câmbio","https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14286.htm"]]},{"id":"constituicao","m":"Direito","t":"Constituição, nacionalidade e política externa","lt":"Quem faz o quê","i":[["Dez princípios para fora","O art. 4º reúne independência, direitos humanos, autodeterminação, não intervenção, igualdade, paz, solução pacífica, repúdio ao terrorismo e ao racismo, cooperação e asilo político."],["América Latina tem destaque","O parágrafo único do art. 4º manda buscar a integração dos povos latino-americanos."],["Nato por solo e por sangue","Quem nasce no Brasil é nato, salvo filho de estrangeiros a serviço do país deles. Filho de brasileiro nascido fora também pode ser nato."],["Outra nacionalidade não tira a brasileira","Desde a Emenda 131, de 2023, a perda depende de pedido expresso ou de naturalização cancelada pela Justiça."],["Cargos só para natos","Presidente e vice, presidentes da Câmara e do Senado, ministro do STF, diplomata, oficial das Forças Armadas e ministro da Defesa."],["Remédios constitucionais","Habeas corpus protege a liberdade de ir e vir. Mandado de segurança cobre direito líquido e certo. Mandado de injunção age na falta de norma."]],"d":["Extradição",["Brasileiro nato: nunca","Naturalizado: crime comum anterior à naturalização","Naturalizado: tráfico de drogas, a qualquer tempo","Estrangeiro: não por crime político ou de opinião"],"A proteção é total para o nato e parcial para os demais."],"l":[["Presidente","mantém relações com outros Estados e celebra tratados"],["Congresso","resolve em definitivo sobre tratados e autoriza declarar guerra"],["Senado","aprova chefes de missão diplomática e autoriza operações externas de crédito"],["STF","julga extradição e litígio entre Estado estrangeiro e a União ou estados"],["STJ","homologa sentença estrangeira"],["Justiça Federal","julga causas entre Estado estrangeiro e município ou pessoa residente no Brasil"]],"x":[["Naturalizado não pode ser ministro","Pode, exceto da Defesa"],["Mandado de segurança dá acesso aos meus dados","Para isso existe o habeas data"],["Todo deputado precisa ser nato","Só o presidente da Câmara"]],"g":[["Jus soli","Nacionalidade pelo lugar de nascimento."],["Jus sanguinis","Nacionalidade pela filiação."],["Extradição","Entrega de pessoa a outro país para ser processada ou cumprir pena."],["Expulsão","Retirada de estrangeiro condenado, com proibição de voltar por um prazo."],["Deportação","Retirada de quem está em situação migratória irregular."],["Habeas data","Ação para conhecer ou corrigir dados do próprio autor em registros públicos."],["Mandado de injunção","Ação usada quando a falta de norma impede o exercício de um direito constitucional."],["Quase-nacionalidade","Direitos de brasileiro dados a português residente, se houver reciprocidade."]],"q":[["A concessão de asilo político é princípio que rege o Brasil nas relações internacionais.","C","Está no art. 4º, inciso X."],["O brasileiro que adquire outra nacionalidade perde automaticamente a brasileira.","E","Desde a Emenda 131, de 2023, isso não causa a perda."],["O cargo da carreira diplomática é privativo de brasileiro nato.","C","Art. 12, § 3º."],["O brasileiro nato pode ser extraditado por tráfico internacional de drogas.","E","O nato não é extraditado. A exceção vale para o naturalizado."],["Os chefes de missão diplomática de caráter permanente são aprovados previamente pelo Senado.","C","Art. 52, IV, por voto secreto e após arguição em sessão secreta."],["O Congresso Nacional tem competência privativa para celebrar tratados internacionais.","E","Celebrar cabe ao Presidente. O Congresso resolve sobre eles."],["O mandado de injunção é cabível quando a falta de norma regulamentadora impede o exercício de direito constitucional.","C","Art. 5º, LXXI."],["Filho de diplomata estrangeiro a serviço de seu país, nascido em Brasília, é brasileiro nato.","E","É a exceção ao critério do solo."]],"f":[["Constituição de 1988","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"],["Emenda 131","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc131.htm"],["Lei de Migração","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13445.htm"]]},{"id":"direitos","m":"Direito","t":"Proteção internacional dos direitos humanos","i":[["Sistema da ONU","Declaração de 1948, dois Pactos de 1966 e tratados temáticos. Cada tratado principal tem um comitê que acompanha o cumprimento."],["Conselho de Direitos Humanos","Criado em 2006, tem 47 Estados e faz a Revisão Periódica Universal, que examina todos os membros da ONU."],["Comissão Interamericana","Tem sete membros e sede em Washington. Recebe petições de qualquer pessoa, grupo ou ONG reconhecida."],["Corte Interamericana","Tem sete juízes e sede em San José. Só Estados e a Comissão levam casos a ela."],["Antes, a Justiça do país","Em regra, é preciso esgotar os recursos internos e pedir em até seis meses da decisão final. Demora injustificada afasta a exigência."],["Sentença obriga","A decisão da Corte é definitiva e sem recurso. O Brasil aceita essa jurisdição desde 1998."]],"d":["Caminho de um caso contra o Brasil",["Recursos na Justiça brasileira","Petição à Comissão","Relatório e recomendações","Comissão leva o caso à Corte","Sentença e supervisão"],"A vítima não abre o caso direto na Corte, mas participa do processo."],"l":[["1948","Declaração Universal"],["1966","Pactos de Direitos Civis e de Direitos Econômicos"],["1969","Convenção Americana, em San José"],["1992","Brasil adere aos Pactos e à Convenção Americana"],["1998","Brasil aceita a jurisdição da Corte"],["2002","Brasil ratifica o Estatuto de Roma"],["2004","Emenda 45: rito especial e federalização de casos graves"],["2006","Criação do Conselho; caso Ximenes Lopes"]],"x":[["A Comissão condena Estados","Ela recomenda; quem profere sentença é a Corte"],["O TPI julga Estados","Julga pessoas"],["Corte de Haia e Corte Interamericana são o mesmo","A de Haia julga disputas entre Estados"]],"g":[["Esgotamento dos recursos internos","Exigência de tentar antes as vias da Justiça do próprio país."],["Controle de convencionalidade","Comparação das leis e atos do país com os tratados de direitos humanos."],["Revisão Periódica Universal","Exame da situação de direitos humanos de todos os membros da ONU, feito entre os Estados."],["Medidas provisórias","Ordens urgentes da Corte em caso extremamente grave, para evitar dano irreparável."],["Não devolução","Proibição de mandar alguém para lugar onde corra risco de perseguição."],["Complementaridade","O TPI só atua quando o país não quer ou não consegue julgar."],["Incidente de deslocamento","Passagem de caso grave de direitos humanos para a Justiça Federal."]],"q":[["Qualquer pessoa pode apresentar petição à Comissão Interamericana de Direitos Humanos.","C","Art. 44 da Convenção Americana."],["A vítima pode submeter seu caso diretamente à Corte Interamericana.","E","Só os Estados Partes e a Comissão podem (art. 61)."],["A sentença da Corte Interamericana é definitiva e inapelável.","C","Art. 67. Cabe apenas pedido de interpretação."],["O Brasil reconheceu a jurisdição obrigatória da Corte Interamericana em 1992.","E","Em 1992 aderiu à Convenção. O reconhecimento é de 1998."],["O esgotamento dos recursos internos é dispensado em caso de demora injustificada da Justiça.","C","É uma das exceções do art. 46."],["A Convenção Americana permite suspender o direito à vida em estado de emergência.","E","O direito à vida está entre os que não podem ser suspensos (art. 27)."],["A Revisão Periódica Universal alcança todos os Estados-membros da ONU.","C","É feita no Conselho de Direitos Humanos."],["O Tribunal Penal Internacional substitui a Justiça nacional sempre que há crime de guerra.","E","Ele é complementar: age se o Estado não quer ou não consegue."]],"f":[["Convenção Americana","https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm"],["Brasil aceita a jurisdição da Corte","https://www.planalto.gov.br/ccivil_03/decreto/2002/d4463.htm"],["Pacto de Direitos Civis e Políticos","https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/d0592.htm"],["Caso Ximenes Lopes","https://www.corteidh.or.cr/docs/casos/articulos/seriec_149_por.pdf"]]},{"id":"inflacao","m":"Economia","t":"Inflação, planos e Real","i":[["Inflação com memória","Contratos e salários corrigidos pela inflação passada levavam a alta para o mês seguinte. É a inflação inercial."],["Congelar não bastou","Cruzado, Bresser, Verão e Collor seguraram preços por pouco tempo. Faltou resolver gasto público e indexação."],["URV foi a novidade","Preços e contratos passaram a uma unidade estável, enquanto o cruzeiro real seguia circulando. Em 1º de julho de 1994, a URV virou real."],["Âncora cambial","De 1994 ao começo de 1999, o câmbio controlado e os juros altos ajudaram a segurar os preços, com déficit externo."],["Tripé desde 1999","Câmbio flutuante, metas de inflação e resultado fiscal positivo."],["Meta contínua","Desde 2025, a inflação em 12 meses é conferida todo mês. A meta é 3%, com tolerância de 1,5 ponto. Seis meses seguidos fora é descumprimento."]],"d":["As etapas do Plano Real",["Ajuste nas contas públicas, a partir de 1993","URV, desde 1º de março de 1994","Nova moeda, em 1º de julho de 1994"],"A desindexação veio pela troca de unidade, sem congelar preços."],"l":[["1964","PAEG cria a correção monetária"],["1986","Plano Cruzado"],["1987","Plano Bresser"],["1989","Plano Verão"],["1990","Plano Collor, com bloqueio de depósitos"],["1994","Plano Real"],["1999","Câmbio flutuante e metas de inflação"],["2000","Lei de Responsabilidade Fiscal"],["2021","Autonomia do Banco Central"],["2025","Começa a meta contínua"]],"x":[["O Plano Real congelou preços","Não houve congelamento"],["A URV era moeda em circulação","Era unidade de conta; pagava-se em cruzeiro real"],["Desinflação é queda de preços","É inflação menor; queda de preços é deflação"]],"g":[["Inflação de demanda","Alta de preços por procura maior que a capacidade de produzir."],["Inflação de custos","Alta causada por insumos, energia, câmbio ou salários mais caros."],["Inflação inercial","Inflação que se repete porque contratos copiam a passada."],["URV","Unidade Real de Valor, referência estável usada na passagem para o real."],["Senhoriagem","Ganho do governo ao emitir moeda."],["Selic","Taxa básica de juros, principal instrumento do Banco Central."],["IPCA","Índice do IBGE usado na meta de inflação."],["Âncora cambial","Uso do câmbio estável para segurar os preços."]],"q":[["A URV funcionou como unidade de conta antes da circulação do real.","C","Os pagamentos ainda eram feitos em cruzeiros reais."],["O Plano Real teve como base o congelamento geral de preços e salários.","E","Essa foi a marca de planos anteriores, como o Cruzado."],["A tese da inflação inercial destaca o papel da indexação.","C","A correção automática leva a inflação passada adiante."],["O regime de metas de inflação foi adotado no lançamento do Plano Real, em 1994.","E","Foi adotado em 1999, depois da mudança do câmbio."],["No sistema de meta contínua, o descumprimento ocorre quando a inflação fica seis meses seguidos fora do intervalo.","C","Regra do Decreto nº 12.079, de 2024."],["Entre 1994 e 1998, a valorização do câmbio favoreceu as exportações e gerou superávits externos crescentes.","E","O real valorizado estimulou importações e ampliou o déficit."],["O Plano Collor incluiu o bloqueio de depósitos e aplicações.","C","A medida tirou dinheiro de circulação em 1990."],["Se a inflação cai de 10% para 4% ao ano, os preços estão em queda.","E","Continuam subindo, só que mais devagar."]],"f":[["Lei da URV","https://www.planalto.gov.br/ccivil_03/leis/l8880.htm"],["Lei do Real","https://www.planalto.gov.br/ccivil_03/leis/l9069.htm"],["Metas de inflação (1999)","https://www.planalto.gov.br/ccivil_03/decreto/d3088.htm"],["Meta contínua","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d12079.htm"]]},{"id":"energia","m":"Geografia","t":"Energia no Brasil e no mundo","i":[["Duas matrizes","A energética inclui combustível de carro e indústria. A elétrica trata só da eletricidade. Confundir as duas derruba item."],["Brasil acima da média","Em 2025, as renováveis foram cerca de 49% da matriz energética e 86,8% da elétrica."],["Água em queda relativa","Hidrelétricas ainda lideram, mas eólica e solar já somam 26,4% da eletricidade. Seca é ponto fraco."],["Cana e biocombustível","O Proálcool nasceu após o choque de 1973. Hoje, etanol e biodiesel são parte da diplomacia brasileira."],["Pré-sal mudou a escala","O petróleo em águas ultraprofundas tornou o Brasil exportador. A lei de 2010 adotou a partilha na área."],["Geopolítica","Petróleo concentra poder na OPEP e em grandes produtores. A transição cria nova disputa, por lítio, cobre, níquel e terras raras."]],"d":["Regimes do petróleo no Brasil",["Monopólio da Petrobras, 1953 a 1997","Concessão, desde 1997","Partilha no pré-sal, desde 2010","Fim da operação obrigatória da Petrobras, 2016"],"Na concessão, o óleo é da empresa; na partilha, a União fica com parte dele."],"l":[["1953","Criação da Petrobras"],["1960","Criação da OPEP"],["1973","Primeiro choque do petróleo e Tratado de Itaipu"],["1975","Proálcool; acordo nuclear com a Alemanha Ocidental"],["1979","Segundo choque do petróleo"],["1997","Lei do Petróleo e criação da ANP"],["2010","Lei da partilha"],["2017","RenovaBio"],["2024","Leis do hidrogênio de baixo carbono e do Combustível do Futuro"]],"x":[["A matriz energética brasileira é quase toda renovável","É cerca de metade; a elétrica é que passa de 80%"],["Itaipu é só do Brasil","É binacional, com o Paraguai"],["Energia nuclear é renovável","Não é renovável, mas emite pouco carbono na geração"]],"g":[["Matriz energética","Conjunto das fontes usadas para toda a energia de um país."],["Matriz elétrica","Conjunto das fontes usadas para gerar eletricidade."],["Intermitência","Variação da geração solar e eólica conforme sol e vento."],["Usina a fio d'água","Hidrelétrica com reservatório pequeno, que depende da vazão do rio."],["Partilha","Regime em que empresa e União dividem o petróleo produzido."],["Hidrogênio verde","Hidrogênio feito com eletricidade renovável."],["Minerais críticos","Minérios essenciais e com risco de falta, como lítio e terras raras."],["Sistema Interligado Nacional","Rede que liga geração e consumo de quase todo o país."]],"q":[["No Brasil, a participação de renováveis é maior na matriz elétrica do que na energética.","C","Foram 86,8% contra cerca de 49% em 2025."],["Eólica e solar somadas já representam mais de um quinto da eletricidade brasileira.","C","Foram 26,4% em 2025, segundo a EPE."],["No regime de partilha, todo o petróleo extraído pertence à empresa contratada.","E","Isso é próximo da concessão. Na partilha, a União recebe parte do excedente em óleo."],["O Proálcool foi criado como resposta ao aumento do preço do petróleo nos anos 1970.","C","O programa é de 1975."],["A Petrobras continua obrigada por lei a operar todos os campos do pré-sal sob partilha.","E","A Lei nº 13.365, de 2016, trocou a obrigação por direito de preferência."],["Usinas a fio d'água têm grandes reservatórios, que garantem energia por vários anos secos.","E","Elas têm pouca armazenagem."],["A transição energética elimina disputas geopolíticas por recursos naturais.","E","Ela desloca a disputa para minerais, tecnologia e cadeias industriais."],["A Usina de Itaipu resulta de tratado entre Brasil e Paraguai.","C","O tratado é de 1973."]],"f":[["EPE: Balanço Energético Nacional 2026","https://www.epe.gov.br/pt/imprensa/noticias/epe-publica-o-relatorio-sintese-do-balanco-energetico-nacional-2026"],["Lei do Petróleo","https://www.planalto.gov.br/ccivil_03/leis/l9478.htm"],["Lei da partilha","https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12351.htm"],["Hidrogênio de baixo carbono","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14948.htm"]]},{"id":"populacao","m":"Geografia","t":"População, cidades e migração","i":[["Brasil cresce devagar","O Censo de 2022 contou 203 milhões de pessoas, com alta média de 0,52% ao ano desde 2010, a menor já medida."],["Menos filhos","A fecundidade caiu para perto de 1,6 filho por mulher. Abaixo de 2,1, a população tende a encolher com o tempo."],["Pico previsto","O IBGE projeta cerca de 220 milhões em 2041 e queda a partir de 2042."],["País urbano","Cerca de 87% vivem em cidades. A urbanização foi rápida e desigual, com periferias sem estrutura."],["Rede de cidades","São Paulo lidera, com metrópoles nacionais e regionais. Cidades médias ganharam peso nas últimas décadas."],["Gente que chega e que sai","O país recebe venezuelanos, haitianos e outros grupos, e tem milhões de brasileiros no exterior."]],"d":["Transição demográfica",["Natalidade e mortalidade altas","Mortalidade cai, população dispara","Natalidade cai, crescimento desacelera","As duas ficam baixas, população envelhece"],"O Brasil passou por isso bem mais rápido que a Europa."],"l":[["1872","Primeiro censo do Brasil"],["Anos 1960","A fecundidade começa a cair; a maioria passa a ser urbana na década"],["1988","Constituição traz capítulo de política urbana"],["1997","Lei do refúgio"],["2001","Estatuto da Cidade"],["2015","Estatuto da Metrópole"],["2017","Lei de Migração"],["2018","Começa a Operação Acolhida, em Roraima"],["2022","Censo conta 203 milhões"]],"x":[["Conurbação e metrópole são iguais","Conurbação é a junção física das cidades; metrópole é cidade com grande influência"],["Refugiado é todo migrante","Refugiado foge de perseguição ou de grave violação de direitos"],["Bônus demográfico é ter muitos jovens","É ter muita gente em idade de trabalhar para cada dependente"]],"g":[["Taxa de fecundidade","Número médio de filhos por mulher."],["Nível de reposição","Cerca de 2,1 filhos por mulher, o que mantém a população sem migração."],["Bônus demográfico","Período com proporção alta de pessoas em idade de trabalhar."],["Conurbação","União física de áreas urbanas de municípios vizinhos."],["Migração pendular","Deslocamento diário entre casa e trabalho ou estudo em outra cidade."],["Gentrificação","Valorização de bairro que expulsa moradores mais pobres."],["Função social da propriedade","Exigência de que o imóvel atenda ao interesse coletivo, conforme o plano diretor."],["Visto humanitário","Autorização para pessoa de país em crise grave, prevista na Lei de Migração."]],"q":[["O Censo de 2022 registrou a menor taxa média de crescimento populacional desde 1872.","C","A média foi de 0,52% ao ano."],["A fecundidade brasileira está acima do nível de reposição.","E","Está bem abaixo de 2,1 filhos por mulher."],["O bônus demográfico garante crescimento econômico, qualquer que seja a política adotada.","E","É uma oportunidade, que depende de emprego e educação."],["A conurbação é a junção de áreas urbanas de municípios diferentes.","C","Exemplo: a Grande São Paulo."],["A Lei de Migração, de 2017, manteve a lógica de segurança nacional do Estatuto do Estrangeiro.","E","Ela trocou essa lógica pela de direitos do migrante."],["A lei brasileira de refúgio inclui quem foge de grave e generalizada violação de direitos humanos.","C","É a definição ampliada da Lei nº 9.474, de 1997."],["O IBGE projeta que a população brasileira começará a diminuir na década de 2040.","C","A queda está prevista a partir de 2042."],["A urbanização brasileira foi lenta e acompanhada de infraestrutura para todos.","E","Foi rápida e desigual."]],"f":[["IBGE: população por idade e sexo","https://agenciadenoticias.ibge.gov.br/media/com_mediaibge/arquivos/ca93b770f7ef3931bd425cdea60c8b5c.pdf"],["Lei de Migração","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13445.htm"],["Lei do refúgio","https://www.planalto.gov.br/ccivil_03/leis/l9474.htm"],["Estatuto da Metrópole","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13089.htm"]]},{"id":"espanhol","m":"Língua Espanhola","t":"Espanhol: resumo e versão","lt":"Falsos amigos","i":[["O que a prova pede","Um resumo em espanhol de um texto em espanhol e uma versão do português para o espanhol. Vale 50 pontos cada parte."],["Resumir é escolher","Mantenha a tese e os argumentos principais, com palavras suas. Não ponha opinião nem exemplo secundário."],["Cuidado com o portunhol","Palavra parecida engana: \"todavía\" é \"ainda\"; \"sin embargo\" é \"no entanto\"."],["Preposição a com pessoa","Objeto direto de pessoa definida leva \"a\": \"El ministro recibió a los embajadores\"."],["Muy e mucho","\"Muy\" vem antes de adjetivo e advérbio. \"Mucho\" acompanha nome e verbo. Exceções: \"mucho mejor\", \"mucho mayor\"."],["Pronome no lugar certo","Infinitivo, gerúndio e imperativo afirmativo levam o pronome depois: \"decirlo\", \"dígame\". Nos outros casos, antes: \"lo dijo\"."]],"d":["Revisar a versão",["Artigos e contrações: al, del","Falsos amigos","Preposições dos verbos","Acentos e \"ñ\""],"Uma leitura para cada item encontra mais erros que uma só para tudo."],"l":[["todavía","ainda"],["sin embargo","no entanto"],["apellido","sobrenome"],["oficina","escritório"],["largo","comprido, longo"],["exquisito","refinado, delicioso"],["embarazada","grávida"],["desarrollo","desenvolvimento"]],"x":[["Muy importancia","Mucha importancia"],["La agua","El agua, mas \"las aguas\" e \"el agua fría\""],["Español y inglés","Español e inglés: \"y\" vira \"e\" antes do som de i"]],"g":[["Heterosemántico","Palavra parecida nas duas línguas, com sentido diferente."],["Heterogenérico","Palavra com gênero diferente: \"la leche\", \"el viaje\", \"la nariz\"."],["Heterotónico","Palavra com sílaba forte diferente: \"academia\", \"democracia\", \"nivel\"."],["Apócope","Perda do final da palavra: \"buen\", \"gran\", \"primer\", \"algún\"."],["Aunque","Embora, ainda que."],["Asimismo","Além disso, da mesma forma."],["No obstante","No entanto."]],"q":[["Em \"Todavía no hay acuerdo\", \"todavía\" quer dizer \"contudo\".","E","Quer dizer \"ainda\": \"Ainda não há acordo\"."],["A frase \"El presidente visitó a los refugiados\" usa corretamente a preposição \"a\".","C","O objeto direto é de pessoa definida."],["Está correta a forma \"Es una cuestión mucho importante\".","E","Antes de adjetivo, usa-se \"muy importante\"."],["\"Sin embargo\" pode ser traduzido por \"no entanto\".","C","É conectivo de oposição."],["A forma correta é \"uno buen acuerdo\".","E","É \"un buen acuerdo\", com apócope das duas palavras."],["Antes de \"Italia\", a conjunção \"y\" vira \"e\": \"Francia e Italia\".","C","A troca evita a repetição do som de i."],["Em um resumo, convém incluir a opinião do candidato sobre o texto.","E","O resumo reproduz as ideias do autor, com outras palavras."],["Em \"Quiero decirlo ahora\", o pronome vem depois do infinitivo.","C","Também se aceita \"lo quiero decir ahora\"."]],"f":[["Edital do CACD 2026","https://cdn.cebraspe.org.br/concursos/irbr_26_diplomacia/arquivos/0F832BA5F314E5ECB89C951F0212CD330DE6CC71ED33D3434909FE4A48653D3F.pdf"],["Dicionário da Real Academia Espanhola","https://dle.rae.es/"],["Carta Democrática Interamericana, em espanhol","https://www.oas.org/es/democratic-charter/"]]}];
const ORD=['Língua Portuguesa','Língua Inglesa','Língua Espanhola','Língua Francesa','História do Brasil','História Mundial','Política Internacional','Direito','Economia','Geografia'];
const SEQ='crase virgula concordancia falsos gramingles espanhol frances fronteiras imperio prata abolicao riobranco vargas republica46 revolucoes imperialismo entreguerras guerrafria teorias csnu mercosul brics tratados constituicao direitos macro inflacao omc energia clima populacao'.split(' ');
const nk=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const RQ=()=>S.rsq||(S.rsq={}),GL=()=>S.gl||(S.gl={});
T.forEach(t=>{t.qs=t.q.map((q,i)=>({id:t.id+'-'+(i+1),t:q[0],g:q[1],e:q[2],m:t.m,tt:t.t}))});
const TODAS=T.flatMap(t=>t.qs),TERMOS=[];{const v=new Set();for(const t of T)for(const[n,d]of t.g){const k=nk(n);if(v.has(k))continue;v.add(k);TERMOS.push({n,d,m:t.m,id:t.id})}TERMOS.sort((a,b)=>a.n.localeCompare(b.n,'pt'))}
window.__rs={T,TODAS,TERMOS};
let A=null;const F={q:'',m:'',st:''};let R=null;
window.__matPg=()=>{if(typeof page==='undefined'||!window.__matCod)return'';if(page==='vespera'&&A)return __matCod(A.m)||'';if(page==='glossario'&&R&&R.f[0])return __matCod(R.f[0].m)||'';return''};
const topoPg=()=>scrollTo(0,0),fica=()=>{const y=scrollY;render();scrollTo(0,y)};
(window.__onde=window.__onde||{}).vespera={le:()=>A&&A.id,poe:id=>{A=T.find(t=>t.id===id)||null}};
window.__rsAbre=id=>{A=T.find(t=>t.id===id)||null;if(page!=='vespera')go('vespera');else{render();topoPg()}};
window.__rsVai=k=>{const e=document.getElementById('rs-'+k);if(!e)return;const tp=document.getElementById('topo'),h=tp&&getComputedStyle(tp).display!=='none'?tp.getBoundingClientRect().height:0;scrollTo({top:e.getBoundingClientRect().top+scrollY-h-12,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
window.__rsResp=(id,l)=>{const q=TODAS.find(x=>x.id===id),r=RQ();if(!q||r[id])return;r[id]=l;const ok=l===q.g,c=window.__matCod?__matCod(q.m):'';S.hist=S.hist.filter(h=>h[4]!=='r:'+id||Date.now()-h[0]>864e5);S.hist.push([Date.now(),ok?1:0,c,0,'r:'+id]);if(!S.dias.includes(hoje()))S.dias.push(hoje());if(window.__dom)__dom('r:'+id,ok);save();try{side()}catch(e){}fica()};
window.__rsRefaz=()=>{if(!A)return;const r=RQ();A.qs.forEach(q=>delete r[q.id]);save();render();__rsVai('q')};
const conta=t=>{const r=RQ(),f=t.qs.filter(q=>r[q.id]);return[f.length,f.filter(q=>r[q.id]===q.g).length]};
function vespera(){if(A)return tema(A);const ms=[...new Set(T.map(t=>t.m))].sort((a,b)=>ORD.indexOf(a)-ORD.indexOf(b));
 app.innerHTML=`<h1>Resumos</h1>${ms.map(m=>`<h2>${m}</h2><div class="rs-g">${T.filter(t=>t.m===m).sort((a,b)=>SEQ.indexOf(a.id)-SEQ.indexOf(b.id)).map(t=>{const[f,c]=conta(t);return`<button type="button" class="card rs-c" onclick="__rsAbre('${t.id}')"><b>${esc(t.t)}</b><span class="sub">${f?`${c} de ${f} certas`:`${t.i.length} ideias, ${t.qs.length} questões`}</span></button>`}).join('')}</div>`).join('')}`}
function tema(t){const r=RQ(),[f,c]=conta(t);
 app.innerHTML=`<div class="bar"><button type="button" class="b" onclick="__rsAbre()">‹ Resumos</button><span class="pill">${esc(t.m)}</span></div>
 <article class="rs"><h1 class="rs-t">${esc(t.t)}</h1>
 <div class="chips rolo rs-ir">${[['i','Ideias'],['d','Esquema'],['l',t.lt||'Linha do tempo'],['x','Não confundir'],['g','Termos'],['q','Questões']].map(([k,n])=>`<button type="button" class="chip" onclick="__rsVai('${k}')">${n}</button>`).join('')}</div>
 <ol class="rs-i" id="rs-i">${t.i.map(([a,b])=>`<li><b>${esc(a)}</b><p>${esc(b)}</p></li>`).join('')}</ol>
 <section id="rs-d"><h2>${esc(t.d[0])}</h2><ol class="rs-d">${t.d[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="rs-con">${esc(t.d[2])}</p></section>
 <section id="rs-l"><h2>${esc(t.lt||'Linha do tempo')}</h2><ol class="rs-l${t.lt?' rs-lt':''}">${t.l.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol></section>
 <section id="rs-x"><h2>Não confundir</h2><div class="rs-x">${t.x.map(([a,b])=>`<div><p class="nao"><b>Errado</b> ${esc(a)}</p><p class="sim"><b>Certo</b> ${esc(b)}</p></div>`).join('')}</div></section>
 <section id="rs-g"><h2>Termos</h2><dl class="rs-dl">${t.g.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><button type="button" class="b" onclick="__glTesta('${t.id}')">Testar estes termos</button></section>
 <section id="rs-q"><h2>Questões</h2>${t.qs.map(q=>{const v=r[q.id],k=v===q.g;return`<div class="q" id="rsq-${q.id}" data-mat="${esc(q.m)}"><div class="txt">${esc(q.t)}</div><div class="ans">${[['C','Certo'],['E','Errado']].map(([l,n])=>`<button type="button" class="b${v===l?' sel '+(k?'acerto':'erro'):v&&q.g===l?' gab':''}" ${v?'disabled':''} onclick="__rsResp('${q.id}','${l}')">${n}</button>`).join('')}</div>${v?`<div class="fb ${k?'ok':'bad'}"><b>${k?'✔ Você acertou.':'✘ Você errou.'} Gabarito: ${q.g==='C'?'CERTO':'ERRADO'}</b>${esc(q.e)}</div>`:''}</div>`}).join('')}
 ${f===t.qs.length?`<div class="card rs-fim"><b>${c} de ${f} certas</b><button type="button" class="b" onclick="__rsRefaz()">Refazer</button></div>`:''}</section>
 <section><h2>Fontes</h2><ul class="rs-f">${t.f.map(([n,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('')}</ul></section></article>`}

/* ---------- glossário ---------- */
const est=x=>{const g=GL()[x.n];return g?(g.n?'sei':'nao'):''};
const TXT=x=>x.n+' '+x.d,lista=()=>{const n=__fz.acha(TERMOS,TXT,F.q),L=TERMOS.filter(x=>(!F.m||x.m===F.m)&&(!F.st||(F.st==='sei'?est(x)==='sei':est(x)!=='sei'))&&(!n||n.m.has(x)));return n&&n.ap?L.sort((a,b)=>n.m.get(a)-n.m.get(b)):L};
const linhas=()=>{const L=lista();return L.length?`<dl class="rs-dl card">${L.map(x=>`<div><dt>${esc(x.n)}${est(x)==='sei'?' <i class="gl-ok" title="Já sei">✓</i>':''}</dt><dd>${esc(x.d)}</dd></div>`).join('')}</dl>`:'<div class="empty">Nenhum termo encontrado.</div>'};
window.__glF=(k,v)=>{F[k]=v;if(k==='q'){const e=document.getElementById('glL');if(e)e.innerHTML=linhas();cont()}else fica()};
const cont=()=>{const b=document.getElementById('glT');if(b){const n=lista().length;b.textContent=`Testar ${n} ${n===1?'termo':'termos'}`;b.disabled=!n}};
const mist=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
window.__glTesta=id=>{const L=id?TERMOS.filter(x=>x.id===id):lista();if(!L.length)return;R={f:mist(L.slice()).sort((a,b)=>(est(a)==='sei')-(est(b)==='sei')),tot:L.length,ok:0,pri:0,viu:new Set(),ab:false,de:id||''};if(page!=='glossario')go('glossario');else{render();topoPg()}};
window.__glMostra=()=>{if(R){R.ab=true;render()}};
window.__glSei=n=>{if(!R||!R.ab)return;const x=R.f.shift();GL()[x.n]={n,t:Date.now()};if(!R.viu.has(x.n)){R.viu.add(x.n);if(n)R.pri++}if(n)R.ok++;else R.f.splice(Math.min(4,R.f.length),0,x);R.ab=false;if(!S.dias.includes(hoje()))S.dias.push(hoje());save();render();topoPg()};
window.__glSai=()=>{const d=R&&R.de;R=null;if(d)__rsAbre(d);else{render();topoPg()}};
function glossario(){if(R)return teste();const ms=[...new Set(TERMOS.map(x=>x.m))].sort((a,b)=>ORD.indexOf(a)-ORD.indexOf(b)),s=TERMOS.filter(x=>est(x)==='sei').length;
 app.innerHTML=`<h1>Glossário</h1><div class="bar gl-f"><input type="search" placeholder="Buscar termo" aria-label="Buscar termo" autocomplete="off" value="${esc(F.q)}" oninput="__glF('q',this.value)"><select aria-label="Matéria" onchange="__glF('m',this.value)"><option value="">Todas as matérias</option>${ms.map(m=>`<option${m===F.m?' selected':''}>${m}</option>`).join('')}</select></div>
 <div class="chips">${[['','Todos',TERMOS.length],['nao','Falta saber',TERMOS.length-s],['sei','Já sei',s]].map(([k,n,q])=>`<button type="button" class="chip${F.st===k?' on':''}" aria-pressed="${F.st===k}" onclick="__glF('st','${k}')">${n} <span class="chip-n">${q}</span></button>`).join('')}</div>
 <button type="button" class="b p gl-t" id="glT" onclick="__glTesta()"></button><div id="glL">${linhas()}</div>`;cont()}
function teste(){const x=R.f[0];if(!x){app.innerHTML=`<div class="card rs-fim gl-fim"><b>Todos os ${R.tot} termos lembrados</b><p class="sub">${R.pri} de primeira</p><button type="button" class="b p" onclick="__glSai()">Voltar</button></div>`;return}
 app.innerHTML=`<div class="dz-topo"><button type="button" class="b" onclick="__glSai()">‹ Sair</button><div class="meter"><i style="width:${Math.round(R.ok/R.tot*100)}%"></i></div><span class="dz-n">${R.f.length===1?'falta 1':'faltam '+R.f.length}</span></div>
 <div class="card gl-card"><span class="sub">${esc(x.m)}</span><b>${esc(x.n)}</b>${R.ab?`<p>${esc(x.d)}</p>`:''}</div>
 <div class="gl-b">${R.ab?`<button type="button" class="b" onclick="__glSei(0)">Não sabia</button><button type="button" class="b p" onclick="__glSei(1)">Sabia</button>`:`<button type="button" class="b p" onclick="__glMostra()">Mostrar resposta</button>`}</div>`}
document.addEventListener('keydown',e=>{if(typeof page==='undefined'||page!=='glossario'||!R||!R.f[0]||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName))return;
 if(!R.ab&&(e.key===' '||e.key==='Enter')){e.preventDefault();__glMostra()}else if(R.ab&&(e.key==='1'||e.key==='2')){e.preventDefault();__glSei(+e.key-1)}});
const st=document.createElement('style');st.textContent=`.rs-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}
.rs-c{margin:0;text-align:left;font:inherit;color:inherit;cursor:pointer;display:flex;flex-direction:column;gap:6px;min-height:92px;-webkit-appearance:none;appearance:none}.rs-c b{font-size:17px;line-height:1.3}.rs-c .sub{margin:auto 0 0;font-size:14px}.rs-c:hover{border-color:var(--acc)}.rs-c:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.rs{max-width:760px}.rs h1.rs-t{font-size:clamp(25px,5.4vw,34px);line-height:1.15;margin:4px 0 14px;text-wrap:balance}.rs h2{margin:36px 0 12px}.rs ol,.rs ul{list-style:none;margin:0;padding:0}
.rs-i{counter-reset:n;margin-top:18px!important}.rs-i li{counter-increment:n;position:relative;padding:14px 0 14px 44px;border-bottom:1px solid var(--line)}.rs-i li:before{content:counter(n);position:absolute;left:0;top:13px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--hov);color:var(--acc);font-weight:700;font-size:15px}.rs-i b{font-size:17.5px;line-height:1.35}.rs-i p{margin:4px 0 0;font-size:16.5px;line-height:1.6}
.rs-d li{position:relative;padding:11px 14px;border:1px solid var(--line);border-radius:12px;background:var(--card);line-height:1.4;font-weight:600}.rs-d li+li{margin-top:22px}.rs-d li+li:before{content:"↓";position:absolute;top:-22px;left:22px;color:var(--mut);font-weight:400;line-height:22px}.rs-d li:last-child{border-color:var(--ok);border-width:2px}.rs-con{margin:12px 0 0;line-height:1.6}
.rs-l li{display:grid;grid-template-columns:112px minmax(0,1fr);gap:14px;padding:9px 0;line-height:1.45}.rs-l li+li{border-top:1px solid var(--line)}.rs-l b{color:var(--acc);font-variant-numeric:tabular-nums}
.rs-l.rs-lt li{grid-template-columns:minmax(0,2fr) minmax(0,3fr)}.rs-l.rs-lt b{overflow-wrap:anywhere}.rs-x{display:grid;gap:10px}.rs-x>div{border:1px solid var(--line);border-radius:12px;background:var(--card);padding:12px 14px}.rs-x p{margin:0;line-height:1.5}.rs-x p+p{margin-top:6px}.rs-x .nao b{color:var(--bad)}.rs-x .sim b{color:var(--ok)}.rs-x b{margin-right:4px}
.rs-dl{margin:0 0 14px}.rs-dl>div{padding:11px 0;border-top:1px solid var(--line)}.rs-dl>div:first-child{border-top:0}.rs-dl dt{font-weight:700}.rs-dl dd{margin:3px 0 0;line-height:1.55}.rs-dl.card{padding:6px 18px}.gl-ok{color:var(--ok);font-style:normal}
.rs-f a{display:inline-flex;align-items:center;min-height:44px;color:var(--acc)}.rs-fim{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.rs-fim>b{font-size:18px}.gl-fim{flex-direction:column;text-align:center;padding:36px 20px;max-width:620px}.gl-fim .sub{margin:0}
.gl-f input,.gl-f select{flex:1 1 200px;min-width:0;min-height:44px;font-size:16px}.gl-t{width:100%;max-width:340px;min-height:48px;margin:14px 0 18px}
.gl-card{max-width:620px;min-height:240px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:12px;padding:28px 22px}.gl-card .sub{margin:0}.gl-card b{font-size:clamp(23px,6vw,30px);line-height:1.2;text-wrap:balance}.gl-card p{margin:0;font-size:17.5px;line-height:1.55;max-width:46ch}
.gl-b{display:flex;gap:10px;max-width:620px;margin-top:14px}.gl-b .b{flex:1;min-height:52px;font-size:16px}
@media(max-width:480px){.rs-l:not(.rs-lt) li{grid-template-columns:88px minmax(0,1fr);gap:10px}}`;document.head.appendChild(st);
window.EXTRA=Object.assign(window.EXTRA||{},{vespera,glossario});
const g0=window.go;window.go=function(p){if(p==='vespera'&&page==='vespera')A=null;if(page==='glossario'&&p!=='glossario')R=null;return g0.apply(this,arguments)};
})();
}catch(e){__falha('resumos',e)}

try{
/* Revisão dos erros: junta o que foi errado em todas as provas. Dois jeitos: revisar com intervalo (nível de certeza, como no Anki)
   ou refazer as erradas até não sobrar nenhuma. S.rv = {chave: {iv: dias, ef: facilidade, d: dia da próxima revisão, t, n, f: dia do último erro}} */
(function(){
if(!S.rv||typeof S.rv!=='object')S.rv={};
const F={pv:'',m:'',g:'hoje',pg:0},LET=['A','B','C','D','E'];let R=null,abriu=false;
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const tx=t=>`<div class="erz-tx">${esc(t)}</div>`,liga=t=>String(t||'').replace(/([^.!?:;”"\)])\n(?=[a-zà-úç(“"—–\-])/g,'$1 '),pode=k=>!window.fonteOk||fonteOk(k);
const hist=(m,ok)=>{const c=window.__matCod?__matCod(m):'';S.hist.push(c?[Date.now(),ok?1:0,c]:[Date.now(),ok?1:0]);if(!S.dias.includes(hoje()))S.dias.push(hoje())};
const CE=['Certo','Errado'],CEL=['C','E'];

/* ---------- bancos: cada um diz o que foi respondido, o que está errado e como mostrar e gravar ---------- */
const BANCOS={
 c:{n:'CACD',on:()=>pode('cacd'),precisa:'cacd',L:()=>Q,id:q=>q.id,
  r:q=>S.resp[q.id]&&S.resp[q.id].ok!==null?S.resp[q.id]:null,ruim:q=>S.resp[q.id].ok===false,foi:q=>!!S.resp[q.id].errou,
  pv:q=>String(q.ano),m:q=>q.materia,meta:q=>`CACD ${q.ano} · ${q.ref}`,res:q=>q.t,g:q=>CEL.indexOf(q.g),
  ver:q=>({t:tx(q.t),ap:BL[q.b]?tx(liga(BL[q.b])):'',al:CE,ce:true,ex:q.c?tx(q.c):''}),poe:(q,i)=>marca(q.id,CEL[i],false)},
 s:{n:'São Luís',on:()=>true,L:()=>{const D=window.__slmb&&__slmb.dados();return D?D.q:[]},id:q=>q.id,
  r:q=>S.slmb&&S.slmb[q.id]!=null?1:null,ruim:q=>S.slmb[q.id]!==q.g,foi:()=>false,
  pvs:q=>q.c,m:q=>q.m,meta:q=>`São Luís · ITAME ${q.y}`,res:q=>q.t.replace(/<[^>]+>/g,' '),g:q=>q.g,
  ver:q=>({cls:'sl-q',t:__slmb.pinta(q.t),ap:q.x?__slmb.pinta(__slmb.dados().p[q.x]):'',al:q.a.map(__slmb.pinta),ex:''}),
  poe:(q,i)=>{S.slmb[q.id]=i;S.hist.push([Date.now(),i===q.g?1:0,__slmb.cod(q.m)]);if(!S.dias.includes(hoje()))S.dias.push(hoje());save()}},
 i:{n:'Instituto',on:()=>true,L:()=>((window.INST||{}).q||[]).filter(x=>!x.d&&(x.g==='C'||x.g==='E')),id:q=>q.id,
  r:q=>S.inst&&S.inst[q.id]!=null?1:null,ruim:q=>S.inst[q.id]!==q.g,foi:()=>false,
  m:q=>q.m,meta:q=>`Instituto · questão ${q.n}`,res:q=>q.t,g:q=>CEL.indexOf(q.g),
  ver:q=>({t:tx(q.t),ap:q.x!=null?tx((INST.p||[])[q.x]||''):'',al:CE,ce:true,ex:(q.rv?'<p>⚠️ Gabarito em revisão</p>':'')+(q.e?tx(q.e):'')}),poe:(q,i)=>{S.inst[q.id]=CEL[i];hist(q.m,CEL[i]===q.g);save()}},
 e:{n:'Enem e Encceja',on:()=>pode('enem')||pode('encceja'),precisa:'enem',L:()=>ENEM.q.filter(q=>pode((q.prova||'Enem').toLowerCase())),id:q=>q.id,
  r:q=>S.er&&S.er[q.id]&&S.er[q.id].ok!==null?S.er[q.id]:null,ruim:q=>S.er[q.id].ok===false,foi:()=>false,
  pv:q=>(q.prova||'Enem')+' '+q.ano,m:q=>q.area,meta:q=>`${q.prova||'Enem'} ${q.ano} · questão ${q.n}`,res:q=>q.t||'',g:q=>LET.indexOf(q.g),
  ver:q=>window.__eVer(q),poe:(q,i)=>{const l=LET[i];S.er[q.id]={r:l,ok:l===q.g,t:Date.now(),n:((S.er[q.id]||{}).n||0)+1};if(!S.dias.includes(hoje()))S.dias.push(hoje());save()}},
 p:{n:'CPA Bahia',on:()=>pode('cpa'),precisa:'cpa',L:()=>((window.CPA||{}).q||[]).filter(q=>window.CPA_G&&CPA_G[q.id]),id:q=>q.id,
  r:q=>S.cpa&&S.cpa[q.id]?1:null,ruim:q=>S.cpa[q.id]!==CPA_G[q.id].g,foi:()=>false,
  m:q=>q.area,meta:q=>`CPA Bahia · questão ${q.n}`,res:q=>q.q||'',g:q=>Object.keys(q.alt||{}).indexOf(CPA_G[q.id].g),
  ver:q=>{const I=f=>`<img src="https://rebliug.github.io/itinerario-cacd-arquivos/cpa/img/${f}" alt="Figura da questão">`;return{t:(q.ap?tx(q.ap):'')+(q.fig||[]).map(I).join('')+tx(q.q),al:Object.values(q.alt).map(a=>esc(a.t)+(a.i?I(a.i):'')),ex:CPA_G[q.id].e?tx(CPA_G[q.id].e):''}},
  poe:(q,i)=>{const l=Object.keys(q.alt)[i];S.cpa[q.id]=l;hist(q.area,l===CPA_G[q.id].g);save()}},
 o:{n:'Simulado Solidário',on:()=>pode('cpa')||pode('encceja'),L:()=>(window.SSOL||[]).filter(q=>q.c>=0),id:q=>q.id,
  r:q=>S.ssol&&S.ssol[q.id]!=null?1:null,ruim:q=>S.ssol[q.id]!==q.c,foi:()=>false,
  m:q=>q.m,meta:q=>`Simulado Solidário · ${q.p}`,res:q=>q.q,g:q=>q.c,ver:q=>({t:tx(q.q),al:q.a.map(esc),ex:q.e?tx(q.e):''}),poe:(q,i)=>{S.ssol[q.id]=i;hist(q.m,i===q.c);save()}}};

BANCOS.r={n:'Resumos',on:()=>!!window.__rs,L:()=>__rs.TODAS,id:q=>q.id,r:q=>S.rsq&&S.rsq[q.id]!=null?1:null,ruim:q=>S.rsq[q.id]!==q.g,foi:()=>false,
 m:q=>q.m,meta:q=>'Resumo · '+q.tt,res:q=>q.t,g:q=>CEL.indexOf(q.g),ver:q=>({t:tx(q.t),al:CE,ce:true,ex:tx(q.e)}),poe:(q,i)=>{(S.rsq=S.rsq||{})[q.id]=CEL[i];hist(q.m,CEL[i]===q.g);save()}};

/* ---------- domínio: só conta como dominada com 3 acertos em dias diferentes; um erro zera ----------
   S.dm = {chave: {d: dias com acerto (até 3), e: já errou, t}} */
const DOM=3,dmDe=k=>(S.dm||{})[k],nDom=k=>{const v=dmDe(k);return v?v.d.length:0};
window.__dom=(k,ok)=>{const M=S.dm=S.dm||{},v=M[k],h=hoje();if(!ok){M[k]={d:[],e:1,t:Date.now()};return}const d=v?v.d.slice():[];if(d.length<DOM&&!d.includes(h))d.push(h);M[k]={d,...(v&&v.e?{e:1}:{}),t:Date.now()}};
/* vale para a resposta dada em qualquer página, não só aqui */
for(const[f,b]of[['marca','c'],['instResp','i'],['slResp','s'],['cpaResp','p'],['ssResp','o'],['eResp','e']]){const f0=window[f];if(typeof f0!=='function')continue;
 window[f]=function(id){const r=f0.apply(this,arguments);try{const B=BANCOS[b],q=b==='c'?byId[id]:B.L().find(q=>B.id(q)===id);if(q&&q.g!=='X'&&B.r(q)){__dom(b+':'+id,!B.ruim(q));save()}}catch(e){}return r}}
const bolas=k=>{const n=nDom(k);return`<i class="erz-b" title="${n} de ${DOM} dias com acerto" aria-label="${n} de ${DOM} dias com acerto">${'●'.repeat(n)}${'○'.repeat(DOM-n)}</i>`};

/* ---------- o que entra na revisão ---------- */
const itens=()=>{const o=[],hj=hoje();for(const b in BANCOS){const B=BANCOS[b];if(!B.on())continue;for(const q of B.L()){const id=B.id(q),k=b+':'+id,rv=S.rv[k],r=B.r(q);if(!r&&!rv)continue;const ruim=!!r&&B.ruim(q),dm=dmDe(k),nd=dm?dm.d.length:0,dom=!ruim&&nd>=DOM,foi=B.foi(q)||!!(dm&&dm.e);if(!ruim&&!rv&&!foi&&!dom)continue;
  o.push({k,b,q,ruim,rv,m:B.m(q),pvs:B.pvs?B.pvs(q):B.pv?[B.pv(q)]:[],dom,hoje:ruim||!dom&&(rv?rv.d<=hj:nd>0&&dm.d[nd-1]<hj)})}}return o};
const noFiltro=(L,semM)=>{const[b,p]=F.pv.split('|');return L.filter(x=>(!b||x.b===b)&&(!p||x.pvs.includes(p))&&(semM||!F.m||x.m===F.m))};
const GR={hoje:x=>x.hoje,err:x=>x.ruim,ok:x=>!x.ruim&&!x.dom,dom:x=>x.dom};
window.__errosN=()=>{let n=0;for(const b in BANCOS){const B=BANCOS[b];if(!B.on())continue;if(b==='s'){if(!(window.__slmb&&__slmb.dados())){n+=Object.keys(S.slmb||{}).length?+ls.get('itinerario_rv_s')||0:0;continue}}
  let m=0;for(const q of B.L())if(B.r(q)&&B.ruim(q))m++;n+=m;if(b==='s')ls.set('itinerario_rv_s',String(m))}return n};

/* ---------- intervalo de cada resposta ---------- */
const NOTAS=[['De novo','r0'],['Difícil','r1'],['Bom','r2'],['Fácil','r3']];
function dias(rv,n){if(!n)return 0;const iv=rv&&rv.iv||0,ef=rv&&rv.ef||2.5;if(iv<1)return rv&&rv.f===hoje()?[0,1,2,4][n]:[0,1,3,7][n];
 return Math.min(120,Math.max(iv+n,Math.round(iv*(n===1?1.2:n===2?ef:ef*1.3))))}
const rotIv=d=>d<1?'agora':d===1?'1 dia':d<30?d+' dias':d<45?'1 mês':Math.round(d/30)+' meses';
const diaMais=n=>{const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()+n);return dstr(x)};
function agenda(k,n){const v=S.rv[k],d=dias(v,n),ef=Math.max(1.3,Math.min(3,((v&&v.ef)||2.5)+[-.2,-.15,0,.15][n]));S.rv[k]={iv:d,ef:Math.round(ef*100)/100,d:diaMais(d),t:Date.now(),n:((v&&v.n)||0)+1,...(n?(v&&v.f?{f:v.f}:{}):{f:hoje()})};save()}
const quandoVolta=x=>{if(x.dom)return'';if(x.hoje)return'hoje';if(!x.rv)return'';const d=Math.round((new Date(x.rv.d+'T12:00')-new Date(hoje()+'T12:00'))/864e5);return d===1?'amanhã':'em '+rotIv(d)};

/* ---------- tela inicial ---------- */
const op=(v,t,s)=>`<option value="${esc(v)}"${v===s?' selected':''}>${esc(t)}</option>`;
function inicio(){const T=itens();if(F.pv&&!noFiltro(T,true).length&&!F.pv.startsWith('s'))F.pv='';const P=noFiltro(T,true);if(F.m&&!P.some(x=>x.m===F.m))F.m='';
 const L=noFiltro(T),nh=L.filter(GR.hoje).length,ne=L.filter(GR.err).length,nk=L.filter(GR.ok).length,nm=L.filter(GR.dom).length;
 let sel=op('',`Todas as provas (${T.length})`,F.pv);for(const b in BANCOS){const B=BANCOS[b],X=T.filter(x=>x.b===b);if(!X.length&&b!=='s'&&F.pv!==b)continue;const c={};X.forEach(x=>x.pvs.forEach(p=>c[p]=(c[p]||0)+1));
  const ps=Object.keys(c).sort((a,b2)=>b==='s'?(b2==='Fiscal de Tributos Municipais')-(a==='Fiscal de Tributos Municipais')||a.localeCompare(b2,'pt'):b2.localeCompare(a,'pt',{numeric:true}));
  sel+=`<optgroup label="${B.n}">${op(b,`${B.n}: tudo (${X.length})`,F.pv)}${ps.map(p=>op(b+'|'+p,`${b==='c'?'CACD ':''}${p} (${c[p]})`,F.pv)).join('')}</optgroup>`}
 const ms=[...new Set(P.map(x=>x.m))].sort((a,b)=>a.localeCompare(b,'pt')),V=L.filter(GR[F.g]),POR=15,pgs=Math.max(1,Math.ceil(V.length/POR));F.pg=Math.min(F.pg,pgs-1);
 app.innerHTML=`<h1>Revisão dos erros</h1>
 <div class="bar erz-f"><select aria-label="Prova" onchange="__rvF('pv',this.value)">${sel}</select><select aria-label="Matéria" onchange="__rvF('m',this.value)">${op('','Todas as matérias',F.m)}${ms.map(m=>op(m,`${m} (${P.filter(x=>x.m===m).length})`,F.m)).join('')}</select></div>
 <div class="er-abas" role="group" aria-label="Situação">${[['hoje','Para hoje',nh,'ch'],['err','Erradas',ne,'conv'],['ok','Já acertei',nk,'rec'],['dom','Dominadas',nm,'dom']].map(([k,t,n,c])=>`<button type="button" class="er-${c}${F.g===k?' on':''}" aria-pressed="${F.g===k}" onclick="__rvF('g','${k}')"><b>${n}</b><span>${t}</span></button>`).join('')}</div>
 <div class="bar erz-go"><button type="button" class="b p" ${nh?'':'disabled'} onclick="__rvVai('rev')">🧠 Revisar${nh?` ${nh}`:''}</button><button type="button" class="b" ${ne?'':'disabled'} onclick="__rvVai('zera')">🔁 Refazer até zerar${ne?` (${ne})`:''}</button></div>
 ${V.length?`<div class="card erz-lista">${V.slice(F.pg*POR,F.pg*POR+POR).map(x=>{const B=BANCOS[x.b];return`<button type="button" class="erz-l" onclick="__rvUma('${esc(x.k)}')"><span class="erz-l-t">${esc(B.res(x.q).replace(/\s+/g,' ').trim().slice(0,170)||B.meta(x.q))}</span><small><b>${esc(x.m)}</b> · ${esc(B.meta(x.q))}</small><em>${quandoVolta(x)}${bolas(x.k)}</em></button>`}).join('')}</div>${pgs>1?`<div class="pager"><button class="b" ${F.pg?'':'disabled'} onclick="__rvPg(-1)">‹ Anterior</button><span>${F.pg+1} / ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="__rvPg(1)">Próxima ›</button></div>`:''}`
  :`<div class="empty">${{hoje:'Nada para revisar hoje.',err:'Nenhuma errada.',ok:'Nada aqui ainda.',dom:'Nenhuma dominada ainda.'}[F.g]}</div>${L.length?'':`<div class="bar" style="justify-content:center"><button type="button" class="b" onclick="__rvResponder()">Responder questões</button></div>`}`}`}

/* ---------- rodada ---------- */
function rodada(){const x=R.f[0];if(!x)return fim();const B=BANCOS[x.b],v=B.ver(x.q),g=B.g(x.q),f=R.r!=null,ok=f&&R.r===g,rv=S.rv[x.k];
 const alts=v.al.map((a,i)=>`<button type="button" class="eq-alt ${f?(i===g?'ok':i===R.r?'bad':''):''}" ${f?'disabled':''} onclick="__rvResp(${i})"><span class="l">${v.ce?CEL[i]:LET[i]}</span><span class="tx">${a}</span></button>`).join('');
 app.innerHTML=`<div class="erz"><div class="dz-topo erz-topo"><button type="button" class="b" onclick="__rvSai()">‹ Sair</button><div class="meter"><i style="width:${Math.round(R.ok/(R.ok+R.f.length)*100)}%"></i></div><span class="dz-n">${R.f.length===1?'falta 1':'faltam '+R.f.length}</span></div>
 <div class="q eq txt ${v.cls||''}" data-mat="${esc(x.q.hu&&x.q.hu[0]?x.q.hu[0][0]:x.m)}"><div class="eq-hd"><span class="tag">${esc(x.m)}</span><span>${esc(B.meta(x.q))}</span></div>
 ${v.ap?`<details class="erz-ap"${R.ap===false?'':' open'} ontoggle="__rvAp(this.open)"><summary>Texto da questão</summary><div class="eq-txt">${v.ap}</div></details>`:''}
 <div class="eq-txt erz-en">${v.t}</div><div class="eq-alts${v.ce?' erz-ce':''}">${alts}</div>
 ${f?`<div class="eq-fb ${ok?'ok':'bad'}" aria-live="polite"><div class="res">${ok?'Você acertou! ✅':`Você marcou ${v.ce?CE[R.r]:LET[R.r]}. A correta é ${v.ce?CE[g]:LET[g]}. ❌`}${bolas(x.k)}</div>${v.ex?`<div class="ex">${v.ex}</div>`:''}</div>`:''}</div>
 ${f?`<div class="erz-pe">${R.modo==='zera'?`<button type="button" class="b p erz-prox" onclick="__rvNota(${ok?1:0})">Próxima ›</button>`
  :`<span>Nível de certeza</span><div class="erz-ns">${NOTAS.map(([t,c],n)=>!ok&&n?'':`<button type="button" class="b ${c}" onclick="__rvNota(${n})"><b>${t}</b><small>${rotIv(dias(rv,n))}</small></button>`).join('')}</div>`}</div>`:''}</div>`}
function fim(){const am=itens().filter(x=>!x.hoje&&x.rv).map(x=>x.rv.d).sort()[0];
 app.innerHTML=`<div class="erz"><div class="card erz-fim"><div class="erz-zero">0</div><b>${R.modo==='zera'?'Zerou! Nenhuma errada nesta rodada.':'Revisão de hoje concluída.'}</b><p class="sub">${R.tot} ${R.tot===1?'questão':'questões'} · ${R.pri} ${R.pri===1?'certa':'certas'} de primeira${am?` · próxima revisão ${am===diaMais(1)?'amanhã':'em '+am.slice(8)+'/'+am.slice(5,7)}`:''}</p><div class="bar" style="justify-content:center;margin:0"><button type="button" class="b p" onclick="__rvSai()">Voltar</button></div></div></div>`}
function pagina(){
 if(window.__slmb&&!__slmb.dados()&&!abriu){abriu=true;__slmb.traz().then(()=>{if(page==='erros'&&!R)render();side()}).catch(()=>{})}
 const quer=R?R.f.slice(0,1).map(x=>x.b):Object.keys(BANCOS).filter(b=>BANCOS[b].precisa&&itens().some(x=>x.b===b));
 for(const b of quer){const k=BANCOS[b].precisa;if(k&&window.__tem&&!__tem(k)){app.innerHTML='<div class="espera" role="status"><i></i><i></i><i></i><p>Carregando…</p></div>';__traz(k).then(()=>{if(page==='erros')render()},()=>{if(page==='erros')app.innerHTML='<div class="card" role="alert"><b>Não consegui carregar as questões</b><p class="sub">Confira a internet.</p><button type="button" class="b p" onclick="render()">Tentar de novo</button></div>'});return}}
 return R?rodada():inicio()}

/* ---------- ações ---------- */
window.__rvF=(k,v)=>{F[k]=v;F.pg=0;if(k==='pv')F.m='';const y=scrollY;render();scrollTo(0,y)};
window.__rvPg=d=>{F.pg+=d;render();scrollTo(0,0)};
window.__rvAp=v=>{if(R)R.ap=v};
const mistura=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const comeca=(modo,L)=>{if(!L.length)return;for(const x of L)if(x.ruim&&S.rv[x.k])S.rv[x.k].iv=0; /* errou de novo em outro lugar: recomeça o intervalo */
 R={modo,f:L,tot:L.length,ok:0,pri:0,viu:new Set(),r:null,ap:true};render();scrollTo(0,0)};
window.__rvVai=modo=>comeca(modo,mistura(noFiltro(itens()).filter(modo==='zera'?GR.err:GR.hoje)));
window.__rvUma=k=>{const x=itens().find(x=>x.k===k);if(x)comeca('rev',[x])};
window.__rvSai=()=>{R=null;try{side()}catch(e){}render();scrollTo(0,0)};
window.__rvResp=i=>{if(!R||R.r!=null||!R.f[0])return;const x=R.f[0],B=BANCOS[x.b],ok=i===B.g(x.q);B.poe(x.q,i);__dom(x.k,ok);save();R.r=i;if(!R.viu.has(x.k)){R.viu.add(x.k);if(ok)R.pri++}if(!ok)agenda(x.k,0);try{side()}catch(e){}const y=scrollY;render();scrollTo(0,y);
 const p=document.querySelector('.erz-pe');if(p&&p.getBoundingClientRect().bottom>innerHeight)document.querySelector('.erz .eq-fb').scrollIntoView({block:'center'})};
/* acertou com certeza: sai da rodada e volta no dia marcado; "De novo" ou erro: volta daqui a pouco, até não sobrar nenhuma */
window.__rvNota=n=>{if(!R||R.r==null)return;const x=R.f.shift(),ok=R.r===BANCOS[x.b].g(x.q);R.r=null;if(!ok)n=0;
 if(n){agenda(x.k,n);R.ok++}else{if(ok)agenda(x.k,0);R.f.splice(R.modo==='zera'?R.f.length:Math.min(5,R.f.length),0,x)}render();scrollTo(0,0)};
window.__rvResponder=()=>{const[b,p]=F.pv.split('|');if(b==='s'||!b){go('slmb');if(p)slSet('c',p)}else go({c:'questoes',i:'inst',e:'enem',p:'hub',o:'ssol',r:'vespera'}[b])};
document.addEventListener('keydown',e=>{if(typeof page==='undefined'||page!=='erros'||!R||!R.f[0]||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;const k=e.key.toUpperCase(),B=BANCOS[R.f[0].b];
 if(R.r==null){const ce=['c','i','r'].includes(R.f[0].b),i=(ce?CEL:LET).indexOf(k);if(i>=0&&document.querySelectorAll('.erz .eq-alt')[i]){e.preventDefault();__rvResp(i)}}
 else if(R.modo==='rev'&&/^[1-4]$/.test(k)){const ok=R.r===B.g(R.f[0].q);if(ok||k==='1'){e.preventDefault();__rvNota(+k-1)}}
 else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();__rvNota(R.r===B.g(R.f[0].q)?(R.modo==='zera'?1:2):0)}});
const ir=window.__instRecarrega;window.__instRecarrega=function(){if(ir)ir.apply(this,arguments);setTimeout(()=>{if(typeof page!=='undefined'&&page==='erros'&&!R&&!window.__arranque)render()},0)};
const css=document.createElement('style');css.textContent=`.erz-f select{flex:1 1 230px;min-width:0;max-width:100%}
.erz-b{font-style:normal;letter-spacing:2px;color:var(--ok);font-size:13px}.erz-l em{display:flex;flex-direction:column;align-items:flex-end;gap:2px}.erz .res .erz-b{margin-left:10px}.er-abas:has(.er-dom){grid-template-columns:repeat(4,minmax(0,1fr))}.er-dom b{color:var(--acc)}.erz-go .b{flex:1 1 180px;min-height:48px}.erz-go{margin-bottom:18px}
.erz-lista{padding:4px 0}.erz-l{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 14px;width:100%;padding:13px 18px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}.erz-l:last-child{border-bottom:0}.erz-l:hover{background:var(--hov)}
.erz-l-t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:15px;line-height:1.45}.erz-l small{color:var(--mut);font-size:13px;grid-column:1}.erz-l small b{display:inline;font-size:inherit}.erz-l em{grid-column:2;grid-row:1/3;align-self:center;font-style:normal;font-weight:650;font-size:13.5px;color:var(--mut);white-space:nowrap}
.erz{max-width:820px}.erz-topo{margin-bottom:14px}.erz-tx{white-space:pre-wrap}.erz .eq-txt{white-space:normal}.erz-en{font-weight:600}.erz .eq-txt img,.erz .eq-alt img{max-width:100%;height:auto;border-radius:8px;background:#fff}
.erz-ap{margin:0 0 14px}.erz-ap summary{cursor:pointer;font-weight:600;color:var(--acc);min-height:44px;display:flex;align-items:center}.erz-ce{flex-direction:row}.erz-ce .eq-alt{align-items:center}.erz-ce .eq-alt .l{margin-top:0}
.erz-pe{position:sticky;bottom:calc(var(--erz-b,0px) + 10px);z-index:5;margin-top:14px;padding:12px;border:1px solid var(--line);border-radius:16px;background:var(--card);box-shadow:0 8px 24px rgba(0,0,0,.14)}.erz-pe>span{display:block;margin:0 0 8px;font-size:13.5px;font-weight:600;color:var(--mut)}
.erz-ns{display:flex;gap:8px}.erz-ns .b{flex:1 1 0;min-width:0;min-height:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:6px 4px;border-width:2px}.erz-ns b{font-size:15px}.erz-ns small{font-size:12.5px;color:var(--mut);font-weight:500}
.erz-ns .r0{border-color:var(--bad)}.erz-ns .r1{border-color:var(--warn)}.erz-ns .r2{border-color:var(--ok)}.erz-ns .r3{border-color:var(--acc)}.erz-prox{width:100%;min-height:48px}
.erz-fim{text-align:center;padding:34px 20px}.erz-zero{font:700 64px/1 var(--ui);color:var(--ok);margin-bottom:10px}
@media(max-width:760px){.erz-pe{--erz-b:84px}#app .bar.erz-f{display:flex;flex-direction:column;align-items:stretch}#app .bar.erz-f select{flex:none;width:100%}}`;document.head.appendChild(css);
window.EXTRA=Object.assign(window.EXTRA||{},{erros:pagina});
if(typeof DESC!=='undefined')DESC.erros='O que você errou em todas as provas, para revisar ou refazer até zerar.';
})();
}catch(e){__falha('revisa',e)}

try{
/* Matéria mais fraca: junta tudo o que você já fez no site, pesando a dificuldade de cada prova
   (CACD > Instituto > Enem > Encceja e CPA) e as horas de estudo de cada matéria,
   e destaca a matéria com borda laranja onde ela aparece */
(function(){
const sem=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const HB='História do Brasil',HM='História Mundial',GE='Geografia',PI='Política Internacional',EC='Economia',DI='Direito',LP='Língua Portuguesa',LI='Língua Inglesa';
/* o mesmo assunto tem nomes diferentes no banco, no Instituto e nas aulas */
const memoC=new Map();
const chave=nome=>{const k=String(nome||'');let v=memoC.get(k);if(v===undefined){v=chave0(k);if(memoC.size<4000)memoC.set(k,v)}return v};
const chave0=nome=>{const s=sem(nome);
 if(/matem/.test(s))return'';
 if(/portugu/.test(s))return LP;if(/ingl/.test(s))return LI;
 if(/histor/.test(s)&&/brasil/.test(s))return HB;if(/histor/.test(s)&&/mund/.test(s))return HM;
 if(/geogr/.test(s))return GE;if(/politic/.test(s)&&/internac/.test(s))return PI;
 if(/econ/.test(s))return EC;if(/direito|\bdip\b/.test(s))return DI;return''};
window.__materiaChave=chave;
/* questões de Humanas do Enem e do CPA: descobre pelo texto se são de História, Geografia etc. */
const RX={ge:/\b(clima|relevo|solo|bacia|hidrograf|urbaniz|metropol|populac|demograf|migra|agropecu|agricult|agronegoc|industri|energ|mapa|latitude|territor|regi[aã]o|bioma|cerrado|amazon|desmat|ambient|recursos naturais|paisag|cartograf|fuso|carvao|petrol|mineraç|transgen)/g,
 hi:/\b(seculo|imperi|colon|escrav|revoluc|monarq|republica|ditadura|independenc|feudal|medieval|renascen|iluminis|absolutis|antiguidade|grecia|roma|idade media|nazis|fascis|guerra mundial|industrializa[cç][aã]o inglesa|1[5-9]\d\d)/g,
 br:/\b(brasil|brasileir|getulio|vargas|dom pedro|canudos|ditadura militar|bandeirant|quilomb|abolic|tiradentes|inconfid)/g,
 pi:/\b(onu|otan|guerra fria|globaliza|geopolit|relac(o|õ)es internacionais|diplomac|multilateral|uniao europeia|mercosul|brics|organizac(a|ã)o mundial)/g,
 di:/\b(constituic|constitucional|direitos humanos|juridic|estado de direito|codigo civil|tribunal)/g};
const conta=(t,r)=>(t.match(r)||[]).length;
/* questão de História: Brasil ou Mundial; se o texto não disser, divide entre as duas */
const soHist=(txt,id,pronto)=>{const h=humanas(txt,id,pronto).filter(([m])=>m===HB||m===HM);return h.length?h:[[HB,.5],[HM,.5]]};
/* o assunto de cada questão sai do texto dela, que não muda: descobre uma vez só */
const memoH=new Map();
window.__humanas0=t=>humanas0(t);
function humanas(txt,id,pronto){if(pronto)return pronto;if(!id)return humanas0(txt);let v=memoH.get(id);if(!v){v=humanas0(txt);memoH.set(id,v)}return v}
function humanas0(txt){const t=sem(txt),g=conta(t,RX.ge),h=conta(t,RX.hi),b=conta(t,RX.br),p=conta(t,RX.pi),d=conta(t,RX.di);
 if(p>=2&&p>=g&&p>=h)return[[PI,1]];if(d>=2&&d>=g&&d>=h)return[[DI,1]];
 if(g>h)return[[GE,1]];if(h>0)return b>0?[[HB,1]]:[[HM,1]];
 return[[HB,.3],[HM,.3],[GE,.3],[PI,.1]]}
/* dificuldade: o acerto esperado de quem está pronto para o CACD em cada prova, e quanto cada prova conta */
const PROVA={cacd:{p:.65,w:1,n:'no CACD'},inst:{p:.65,w:.9,n:'no Instituto'},enem:{p:.8,w:.6,n:'no Enem'},encceja:{p:.88,w:.45,n:'no Encceja'},cpa:{p:.87,w:.45,n:'no CPA'},cpaef:{p:.92,w:.35,n:'no CPA'},ssol:{p:.87,w:.4,n:'no Simulado Solidário'}};
const lista=v=>Array.isArray(v)?v:(v&&Array.isArray(v.q)?v.q:[]);
const pc=x=>Math.round(x*100)+'%';
const hmF=s=>{s=Math.round(s||0);const h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?h+'h'+(m?String(m).padStart(2,'0'):''):m+'min'};
/* a conta só é refeita quando o progresso ou as aulas mudam (ou a cada 5 minutos, por causa das datas) */
let memoF=null,memoK='';
window.__fraca=function(){
 if(typeof Q==='undefined'||typeof MAT==='undefined'||typeof S==='undefined')return null;
 const AI=window.AULAS_INST,k=[window.__rev,S._t,window.__privOk?1:0,AI?AI.length:0,window.__aulasV||0,(window.ENEM&&window.ENEM.q||[]).length,Math.floor(Date.now()/3e5)].join('|');
 if(k===memoK)return memoF;const r=conta0();memoF=r;memoK=k;return r};
function conta0(){
 const M={};for(const m of MAT)M[m]={num:0,w:0,ult:0,fontes:{}};
 const soma=(m,f,ok,peso,t)=>{const x=M[m];if(!x)return;const P=PROVA[f],w=P.w*peso;x.num+=w*(ok-P.p);x.w+=w;if(t&&t>x.ult)x.ult=t;
  const z=x.fontes[f]||(x.fontes[f]={c:0,n:0});z.n+=peso;z.c+=ok*peso};
 /* CACD (Cebraspe): chute certo vale meio acerto */
 for(const q of Q){const r=S.resp&&S.resp[q.id];if(!r||r.ok==null)continue;soma(q.materia,'cacd',r.ok?(r.chute?.5:1):0,1,r.t)}
 /* Simulados do Instituto */
 const ri=S.inst||{};for(const x of lista(window.INST)){const a=ri[x.id];if(a==null||!x.g)continue;soma(chave(x.m),'inst',a===x.g?1:0,1,0)}
 /* Enem e Encceja */
 const re=S.er||{};for(const x of lista(window.ENEM)){const r=re[x.id];if(!r||r.ok==null)continue;const f=/^x/.test(x.id)||/encceja/i.test(x.prova||'')?'encceja':'enem',ok=r.ok?1:0;
  if(x.area==='Linguagens'){if(x.lang==='en')soma(LI,f,ok,1,r.t);else if(x.lang!=='es')soma(LP,f,ok,1,r.t)}
  else if(x.area==='Ciências Humanas')for(const[m,k]of humanas(x.t||'','e'+x.id,x.hu))soma(m,f,ok,k,r.t);
  else if(x.area==='Matemática')soma(EC,f,ok,.3,r.t)}
 /* CPA Bahia */
 const rc=S.cpa||{},G=window.CPA_G||{};for(const x of lista(window.CPA)){const a=rc[x.id],g=(G[x.id]||{}).g||x.g;if(a==null||!g)continue;
  const f=x.nivel==='ef'?'cpaef':'cpa',ok=a===g?1:0,d=String(x.cod||'').slice(4,6),txt=(d==='HI'||d==='FH')&&!x.hu?(x.t||'')+' '+(x.ap||'')+' '+(x.p||''):'';
  if(d==='LP')soma(LP,f,ok,1,0);else if(d==='LI')soma(LI,f,ok,1,0);else if(d==='GE')soma(GE,f,ok,1,0);
  else if(d==='HI')for(const[m,k]of soHist(txt,'c'+x.id,x.hu))soma(m,f,ok,k,0);
  else if(d==='FH')for(const[m,k]of humanas(txt,'c'+x.id,x.hu))soma(m,f,ok,k,0);
  else if(x.area==='Matemática')soma(EC,f,ok,.3,0)}
 /* Simulado Solidário */
 const rs=S.ssol||{};for(const x of lista(window.SSOL)){const a=rs[x.id];if(a==null||x.c==null)continue;const ok=a===x.c?1:0,mm=sem(x.m);
  if(/matem/.test(mm))soma(EC,'ssol',ok,.3,0);else if(/histor/.test(mm))for(const[m,k]of soHist(x.t||'','s'+x.id))soma(m,'ssol',ok,k,0);
  else{const k=chave(x.m);if(k)soma(k,'ssol',ok,1,0)}}
 /* aulas assistidas de cada matéria */
 const V={};for(const c of(window.AULAS_INST||[])){if(/\bSLMB\b/.test(c.nome))continue; /* outro concurso: não entra no foco do CACD */ const k=chave(c.nome);if(!k||!M[k])continue;const v=V[k]||(V[k]={f:0,t:0});
  for(const a of c.aulas){if(!a.u)continue;v.t++;if(window.__aulaVista&&window.__aulaVista(a.u))v.f++}}
 /* peso de cada matéria na prova do CACD (pela quantidade de itens no banco oficial) */
 const nQ={};for(const q of Q)nQ[q.materia]=(nQ[q.materia]||0)+1;const totQ=Q.length||1,maxS=Math.max(...MAT.map(m=>(nQ[m]||0)/totQ));
 const Wt=MAT.reduce((s,m)=>s+M[m].w,0),agora=Date.now();let best=null;
 /* horas líquidas de cada matéria nos últimos 14 dias (aulas, questões, simulados, cronômetro e o que você lançou);
    só pesa quando já há pelo menos 30 min com matéria anotada */
 const HR=window.__hrMateria?window.__hrMateria(14):null,Ht=HR?MAT.reduce((s,m)=>s+(HR[m]||0),0):0;
 for(const m of MAT){const x=M[m],share=(nQ[m]||0)/totQ,D=x.num/(x.w+5);
  const U=Wt>0?Math.max(0,1-(x.w/Wt)/Math.max(share,1e-6)):1,v=V[m],Vc=v&&v.t?v.f/v.t:1,dias=x.ult?(agora-x.ult)/864e5:99,R=Math.min(1,dias/21);
  const Hm=HR&&HR[m]||0,Hs=Ht>=1800?Hm/Ht:null,UH=Hs==null?0:Math.max(0,1-Hs/Math.max(share,1e-6));
  const parte={des:1.5*Math.max(0,-D),pou:.1*U,aul:.06*(1-Vc),tem:.04*R,hor:.12*UH},imp=.85+.3*share/maxS;
  const nota=imp*(parte.des+parte.pou+parte.aul+parte.tem+parte.hor);
  if(!best||nota>best.nota)best={mat:m,nota,parte,D,share,U,v,dias,fontes:x.fontes,peso:x.w,Wt,Hm,Hs,Ht}}
 if(!best)return null;
 /* explicação em palavras simples, com os dois motivos que mais pesaram */
 const b=best,fr=[];
 const gap=([f,z])=>PROVA[f].w*(PROVA[f].p-z.c/z.n);
 const des=Object.entries(b.fontes).filter(([f,z])=>z.n>=3&&z.c/z.n<PROVA[f].p).sort((a,c)=>gap(c)-gap(a)).slice(0,2)
  .map(([f,z])=>`acerto de ${pc(z.c/z.n)} ${PROVA[f].n} (meta ${pc(PROVA[f].p)})`);
 const motivos=[['des',b.parte.des,des.length?des.join(' e '):''],
  ['pou',b.parte.pou,b.Wt>0?`vale ${pc(b.share)} da prova e teve ${pc(b.peso/b.Wt)} do seu treino`:'nenhuma questão respondida'],
  ['aul',b.parte.aul,b.v&&b.v.t?`${b.v.f} de ${b.v.t} aulas vistas`:''],
  ['tem',b.parte.tem,b.dias<99?`${Math.round(b.dias)} dias sem praticar`:''],
  ['hor',b.parte.hor,b.Hs!=null?`${hmF(b.Hm)} em 14 dias (${pc(b.Hs)} do seu tempo; vale ${pc(b.share)} da prova)`:'']].filter(x=>x[2]&&x[1]>0).sort((a,c)=>c[1]-a[1]).slice(0,2).map(x=>x[2]);
 b.motivo=motivos.join(' · ')||'precisa de mais atenção agora';
 b.porque=b.motivo.charAt(0).toUpperCase()+b.motivo.slice(1);
 return b}
/* o Painel e o botão "Praticar" passam a usar o mesmo cálculo */
window.focoDoDia=function(){const f=window.__fraca();return f?[f.mat,f.porque]:[MAT[0],'menos praticada']};

function marca(){const f=window.__fraca();if(!f)return;const alvo=f.mat,app=document.getElementById('app');if(!app)return;
 app.querySelectorAll('.aulas-curso').forEach(c=>{const b=c.querySelector('b');if(b&&chave(b.textContent)===alvo){c.classList.add('foco-mat');c.title='Sua matéria mais fraca'}});
 app.querySelectorAll('.q .tag').forEach(t=>{if(chave(t.textContent)===alvo){t.classList.add('foco-tag');t.title='Sua matéria mais fraca'}});
 app.querySelectorAll('#chm .chip').forEach(c=>{if(chave(c.textContent)===alvo){c.classList.add('foco-mat');c.title='Sua matéria mais fraca'}});
 app.querySelectorAll('.card').forEach(c=>{const b=c.querySelector(':scope > b');if(b&&/^Foco de hoje/.test(b.textContent))c.classList.add('foco-mat')});
 app.querySelectorAll('div.lin').forEach(l=>{const b=l.querySelector('b');if(b&&b.textContent.trim()===alvo){l.classList.add('foco-mat');l.title='Sua matéria mais fraca'}});
 app.querySelectorAll('table tr').forEach(tr=>{const td=tr.querySelector('td');if(td&&td.textContent.trim()===alvo){tr.classList.add('foco-mat');td.title='Sua matéria mais fraca'}})}
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);try{marca()}catch(e){}return o};
})();
}catch(e){__falha('foco',e)}

try{
/* Modo deslizar: questões Certo/Errado uma por vez, no estilo Tinder, feito para o celular.
   Arrastar para a direita = Certo, para a esquerda = Errado. Tocar no texto mostra o ajuste do tamanho da letra. */
(function(){
const LS='itinerario_dz',LF='itinerario_dz_fs';
const ler=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const grava=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const CF=Object.assign({banco:'cacd',mat:'',st:'nao',n:20},ler(LS,{}));
let FS=Math.max(14,Math.min(32,+ler(LF,18)||18));
let R=null,chute=false,barra=false,anda=false;
const LT={C:'Certo',E:'Errado'};
const chave=s=>window.__materiaChave?window.__materiaChave(s):String(s).toLowerCase();
const calmo=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* junta as linhas quebradas no meio da frase dos textos das provas */
const arruma=t=>String(t||'').replace(/([^.!?:;”"\)])\n(?=[a-zà-úç(“"—–\-])/g,'$1 ');
const embaralha=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- bancos ---------- */
const inst=()=>{const o=window.INST||{};return window.__privOk&&Array.isArray(o.q)&&o.q.length?o:null};
function itens(banco){
 if(banco==='inst'){const o=inst();if(!o)return[];const P=o.p||[];
  return o.q.filter(x=>!x.d&&(x.g==='C'||x.g==='E')).map(x=>({id:x.id,b:'inst',m:x.m,g:x.g,t:x.t,txt:x.x!=null?(P[x.x]||''):'',ex:x.e||'',rv:!!x.rv,meta:'Instituto · questão '+x.n}))}
 return Q.filter(q=>q.g==='C'||q.g==='E').map(q=>({id:q.id,b:'cacd',m:q.materia,g:q.g,t:q.t,txt:arruma(BL[q.b]||''),ex:q.c||'',meta:`CACD ${q.ano} · ${q.turno} · ${q.ref}`}))}
function resp(x){if(x.b==='inst'){const r=S.inst&&S.inst[x.id];return r?{r,ok:r===x.g}:null}const r=S.resp[x.id];return r?{r:r.r,ok:r.ok}:null}
const filtra=L=>L.filter(x=>(!CF.mat||x.m===CF.mat)&&(CF.st==='tudo'||(CF.st==='nao'?!resp(x):!!(resp(x)&&resp(x).ok===false))));

/* ---------- telas ---------- */
const op=(v,t,sel)=>`<option value="${esc(v)}"${String(v)===String(sel)?' selected':''}>${esc(t)}</option>`;
function inicio(){
 if(CF.banco==='inst'&&!inst())CF.banco='cacd';
 const L=itens(CF.banco),mats=[...new Set(L.map(x=>x.m))].sort((a,b)=>a.localeCompare(b,'pt'));
 if(CF.mat&&!mats.includes(CF.mat))CF.mat='';
 const f=window.__fraca&&window.__fraca(),sug=f&&mats.find(m=>chave(m)===chave(f.mat)),n=filtra(L).length;
 app.innerHTML=`<div class="dz dz-ini"><h1>Modo deslizar</h1>
 <div class="card dz-cfg">
  <label>Banco<select onchange="__dzCfg('banco',this.value)">${op('cacd','Provas do CACD',CF.banco)}${inst()?op('inst','Questões do Instituto',CF.banco):''}</select></label>
  ${inst()?'':'<p class="sub dz-obs">Para usar os simulados do Instituto, abra a aba Instituto uma vez.</p>'}
  <label>Matéria<select onchange="__dzCfg('mat',this.value)">${op('','Todas',CF.mat)}${mats.map(m=>op(m,m,CF.mat)).join('')}</select></label>
  ${sug&&CF.mat!==sug?`<button type="button" class="b dz-sug" onclick="__dzCfg('mat',this.dataset.m)" data-m="${esc(sug)}">Sugestão: ${esc(sug)}, sua matéria mais fraca</button>`:''}
  <label>Quais questões<select onchange="__dzCfg('st',this.value)">${op('nao','Só as que nunca respondi',CF.st)}${op('err','Só as que errei',CF.st)}${op('tudo','Todas',CF.st)}</select></label>
  <label>Quantas por rodada<select onchange="__dzCfg('n',this.value)">${op(10,'10',CF.n)}${op(20,'20',CF.n)}${op(30,'30',CF.n)}${op(0,'Todas',CF.n)}</select></label>
  <p class="sub dz-obs">${n?`${n} ${n===1?'questão':'questões'} com esse filtro.`:'Nenhuma questão com esse filtro. Troque a matéria ou escolha “Todas”.'}</p>
  <button type="button" class="b p dz-go"${n?'':' disabled'} onclick="__dzComeca()">Começar</button>
 </div></div>`}

function topo(){const tot=R.L.length;
 return`<div class="dz-topo"><button type="button" class="b" onclick="__dzSair()">‹ Sair</button><div class="meter"><i style="width:${Math.round(R.i/tot*100)}%"></i></div><span class="dz-n">${Math.min(R.i+1,tot)} de ${tot}</span></div>`}
function fonte(){return`<div class="dz-fonte${barra?' on':''}" role="group" aria-label="Tamanho da letra"><span>Letra</span>
 <button type="button" class="b" onclick="__dzFonte(-2)" aria-label="Diminuir a letra">A−</button><output>${FS}</output>
 <button type="button" class="b" onclick="__dzFonte(2)" aria-label="Aumentar a letra">A+</button>
 <button type="button" class="b" onclick="__dzBarra(false)" aria-label="Fechar ajuste da letra">✕</button></div>`}
function cartao(){const x=R.L[R.i];
 app.innerHTML=`<div class="dz" style="--dz-fs:${FS}px">${topo()}
 <article class="dz-carta" id="dzCarta" aria-label="Questão ${R.i+1} de ${R.L.length}">
  <span class="dz-selo dz-c" aria-hidden="true">Certo ✓</span><span class="dz-selo dz-e" aria-hidden="true">✗ Errado</span>
  <div class="meta"><span class="tag">${esc(x.m)}</span><span>${esc(x.meta)}</span></div>
  ${x.txt?`<details class="dz-texto"${R.abre?' open':''} ontoggle="__dzTexto(this.open)"><summary>📖 Texto da questão</summary><div class="dz-ler dz-base">${esc(x.txt)}</div></details>`:''}
  <div class="dz-ler dz-item">${esc(x.t)}</div>
 </article>
 <div class="dz-rodape">${fonte()}
  <div class="dz-acoes"><button type="button" class="b dz-bt dz-bt-e" onclick="__dzResp('E')">✗ Errado</button>
  ${x.b==='cacd'?`<button type="button" class="b dz-chute${chute?' on':''}" aria-pressed="${chute}" onclick="__dzChute(this)">🤔 Chute</button>`:'<span></span>'}
  <button type="button" class="b dz-bt dz-bt-c" onclick="__dzResp('C')">Certo ✓</button></div>
  <button type="button" class="dz-pular" onclick="__dzPula()">Pular esta questão</button></div></div>`;
 liga(document.getElementById('dzCarta'),false)}
function retorno(){const x=R.L[R.i],u=R.res[R.res.length-1];
 app.innerHTML=`<div class="dz" style="--dz-fs:${FS}px">${topo()}
 <article class="dz-carta dz-fb ${u.ok?'ok':'bad'}" id="dzCarta" aria-live="polite">
  <div class="dz-veredito">${u.ok?'✅ Você acertou':'❌ Você errou'}</div>
  <p class="dz-gab">Você marcou <b>${LT[u.r]}</b>${u.chute?' (chute)':''}. Gabarito: <b>${LT[x.g]}</b>.</p>
  ${x.rv?'<p class="dz-aviso">⚠️ O gabarito desta matéria está em revisão. Confie mais na explicação.</p>':''}
  <div class="dz-ler dz-item dz-mini">${esc(x.t)}</div>
  ${x.ex?`<div class="dz-ex"><b>Explicação</b><div class="dz-ler">${esc(x.ex)}</div></div>`:'<p class="sub">Esta questão ainda não tem explicação escrita.</p>'}
 </article>
 <div class="dz-rodape">${fonte()}<div class="dz-acoes dz-acoes2"><button type="button" class="b" onclick="__dzDesfaz()">↩ Desfazer</button>
 <button type="button" class="b p dz-prox" onclick="__dzProx()">${R.i+1<R.L.length?'Próxima ›':'Ver resultado ›'}</button></div></div></div>`;
 liga(document.getElementById('dzCarta'),true)}
function fim(){const n=R.res.length,ok=R.res.filter(r=>r.ok).length,er=R.res.filter(r=>!r.ok).length,pul=R.L.length-n;
 app.innerHTML=`<div class="dz dz-fim"><h1>Rodada concluída</h1><div class="card">
 <p class="dz-placar">${n?`<b>${ok}</b> de ${n} certas (${Math.round(ok/n*100)}%)`:'Nenhuma questão respondida.'}</p>
 ${pul>0?`<p class="sub">${pul} ${pul===1?'questão pulada':'questões puladas'}.</p>`:''}
 <div class="bar" style="margin:0">${er?`<button type="button" class="b p" onclick="__dzRevisa()">Refazer as ${er} que errei</button>`:''}
 <button type="button" class="b${er?'':' p'}" onclick="__dzNova()">Nova rodada</button><button type="button" class="b" onclick="go('inicio')">Voltar ao Painel</button></div></div></div>`}
function pagina(){if(!R)return inicio();if(R.fase==='q'&&R.i>=R.L.length)R.fase='fim';
 if(R.fase==='fim')return fim();if(R.fase==='fb')return retorno();return cartao()}

/* ---------- gesto de arrastar ---------- */
function liga(el,fb){if(!el)return;let ativo=false,x0=0,y0=0,dx=0,arr=false,dec=false;
 const sC=el.querySelector('.dz-c'),sE=el.querySelector('.dz-e');
 const selos=a=>{if(sC)sC.style.opacity=dx>0?a:0;if(sE)sE.style.opacity=dx<0?a:0};
 const volta=()=>{el.classList.remove('arrasta');el.classList.add('volta');el.style.transform='';selos(0);setTimeout(()=>el.classList.remove('volta'),260)};
 const ini=(x,y,t)=>{if(anda||t.closest('button,summary,a,select,input,textarea,output'))return false;if(ativo&&arr)volta();ativo=true;x0=x;y0=y;dx=0;arr=false;dec=false;return true};
 /* devolve true quando o gesto é horizontal (aí a página não deve rolar) */
 const move=(x,y)=>{if(!ativo)return false;const mx=x-x0,my=y-y0;
  if(!dec){if(Math.abs(mx)<8&&Math.abs(my)<8)return false;dec=true;
   if(Math.abs(mx)>Math.abs(my)){arr=true;el.classList.add('arrasta');try{getSelection().removeAllRanges()}catch(e){}}else{ativo=false;return false}}
  if(!arr)return false;dx=mx;el.style.transform=`translateX(${dx}px) rotate(${dx/26}deg)`;if(!fb)selos(Math.min(1,Math.abs(dx)/110));return true};
 const fim=t=>{if(!ativo)return;ativo=false;
  if(!arr){if(!dec&&t&&t.closest&&t.closest('.dz-ler'))__dzBarra(!barra);return}
  arr=false;const lim=Math.min(100,el.offsetWidth*.25);
  if(Math.abs(dx)<lim)return volta();
  const d=dx>0?1:-1;anda=true;el.classList.remove('arrasta');el.classList.add('sai');el.style.transform=`translateX(${d*innerWidth*1.1}px) rotate(${d*20}deg)`;
  setTimeout(()=>{anda=false;fb?__dzProx():grava1(d>0?'C':'E')},calmo()?0:200)};
 const cancela=()=>{if(!ativo)return;ativo=false;if(arr){arr=false;volta()}};
 el.style.touchAction='pan-y';
 if('ontouchstart' in window){ /* iPhone/Android: eventos de toque, que o Safari entrega sem cancelar */
  el.addEventListener('touchstart',e=>{if(e.touches.length>1){cancela();return}const t=e.touches[0];ini(t.clientX,t.clientY,e.target)},{passive:true});
  el.addEventListener('touchmove',e=>{const t=e.touches[0];if(move(t.clientX,t.clientY)&&e.cancelable)e.preventDefault()},{passive:false});
  el.addEventListener('touchend',e=>fim(e.target));
  el.addEventListener('touchcancel',cancela);
 }else{
  let pid=null;
  el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(ini(e.clientX,e.clientY,e.target))pid=e.pointerId});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;if(move(e.clientX,e.clientY)){try{el.setPointerCapture(pid)}catch(x){}}});
  el.addEventListener('pointerup',e=>{if(e.pointerId!==pid)return;pid=null;fim(e.target)});
  el.addEventListener('pointercancel',e=>{if(e.pointerId!==pid)return;pid=null;cancela()});
 }}

/* ---------- ações ---------- */
function grava1(r){if(!R||R.fase!=='q')return;const x=R.L[R.i],ok=r===x.g;let u;
 if(x.b==='cacd'){const prev=S.resp[x.id]?JSON.parse(JSON.stringify(S.resp[x.id])):null;marca(x.id,r,chute);u={id:x.id,r,ok,chute,t:S.resp[x.id].t,prev}}
 else{S.inst=S.inst||{};const prev=S.inst[x.id],T=Date.now();S.inst[x.id]=r;const mc=window.__matCod?__matCod(x.m):'';S.hist.push(mc?[T,ok?1:0,mc]:[T,ok?1:0]);if(!S.dias.includes(hoje()))S.dias.push(hoje());if(window.__dom)__dom('i:'+x.id,ok);save();u={id:x.id,r,ok,t:T,prev}}
 R.res.push(u);R.fase='fb';chute=false;try{side()}catch(e){}render();scrollTo(0,0)}
window.__dzResp=r=>{if(anda||!R||R.fase!=='q')return;const el=document.getElementById('dzCarta');
 if(!el||calmo())return grava1(r);const d=r==='C'?1:-1;anda=true;el.classList.add('sai');el.style.transform=`translateX(${d*innerWidth*1.1}px) rotate(${d*20}deg)`;
 const s=el.querySelector(d>0?'.dz-c':'.dz-e');if(s)s.style.opacity=1;setTimeout(()=>{anda=false;grava1(r)},200)};
window.__dzDesfaz=()=>{if(!R||R.fase!=='fb')return;const u=R.res.pop(),x=R.L[R.i],i=S.hist.findIndex(h=>h[0]===u.t);if(i>=0)S.hist.splice(i,1);
 if(x.b==='cacd'){if(u.prev)S.resp[x.id]=u.prev;else delete S.resp[x.id]}else{if(u.prev)S.inst[x.id]=u.prev;else delete S.inst[x.id]}
 save();try{side()}catch(e){}R.fase='q';render()};
window.__dzProx=()=>{if(!R||R.fase!=='fb'||anda)return;R.i++;R.fase=R.i>=R.L.length?'fim':'q';render();scrollTo(0,0)};
window.__dzPula=()=>{if(!R||R.fase!=='q'||anda)return;R.i++;if(R.i>=R.L.length)R.fase='fim';chute=false;render();scrollTo(0,0)};
window.__dzComeca=ids=>{const L=itens(CF.banco);let c=ids?L.filter(x=>ids.includes(x.id)):filtra(L);embaralha(c);if(!ids&&+CF.n)c=c.slice(0,+CF.n);
 if(!c.length)return render();R={L:c,i:0,res:[],fase:'q',abre:R?R.abre:false};chute=false;render();scrollTo(0,0)};
window.__dzRevisa=()=>{if(!R)return;const ids=R.res.filter(r=>!r.ok).map(r=>r.id);__dzComeca(ids)};
window.__dzNova=()=>{R=null;render();scrollTo(0,0)};
window.__dzSair=()=>{R=null;render();scrollTo(0,0)};
window.__dzCfg=(k,v)=>{CF[k]=k==='n'?+v:v;if(k==='banco')CF.mat='';grava(LS,CF);render()};
window.__dzChute=b=>{chute=!chute;if(b){b.classList.toggle('on',chute);b.setAttribute('aria-pressed',chute)}};
window.__dzTexto=v=>{if(R)R.abre=v};
window.__dzFonte=d=>{FS=Math.max(14,Math.min(32,FS+d));grava(LF,FS);const z=document.querySelector('.dz');if(z)z.style.setProperty('--dz-fs',FS+'px');
 const o=document.querySelector('.dz-fonte output');if(o)o.textContent=FS};
window.__dzBarra=v=>{barra=!!v;const b=document.querySelector('.dz-fonte');if(b)b.classList.toggle('on',barra)};
window.__dzDe=b=>{CF.banco=b==='inst'?'inst':'cacd';CF.mat='';grava(LS,CF);R=null;go('deslizar')};

/* setas do teclado no computador: → Certo, ← Errado; na explicação, qualquer seta passa para a próxima */
document.addEventListener('keydown',e=>{if(typeof page==='undefined'||page!=='deslizar'||!R||e.altKey||e.ctrlKey||e.metaKey)return;
 const t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT|BUTTON|SUMMARY)$/.test(t.tagName))return;
 if(R.fase==='q'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();__dzResp(e.key==='ArrowRight'?'C':'E')}
 else if(R.fase==='fb'&&(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.key==='Enter')){e.preventDefault();__dzProx()}});

/* os simulados do Instituto abriram depois: atualiza a tela inicial */
const ir=window.__instRecarrega;window.__instRecarrega=function(){if(ir)ir.apply(this,arguments);if(typeof page!=='undefined'&&page==='deslizar'&&!R)setTimeout(render,0)};

/* atalho nas telas de questões */
const r0=window.render;window.render=function(){const r=r0.apply(this,arguments);try{atalho()}catch(e){}return r};
function atalho(){if(page!=='questoes'&&page!=='inst')return;const ap=document.getElementById('app');if(!ap||document.getElementById('dzAtalho'))return;
 const b=document.createElement('button');b.type='button';b.id='dzAtalho';b.className='b dz-atalho';b.textContent='👆 Modo deslizar';b.onclick=()=>__dzDe(page);
 const h=ap.querySelector('h1');if(h)h.after(b);else ap.prepend(b)}

if(typeof DESC!=='undefined')DESC.deslizar='Uma questão por vez: arraste para a direita se for Certo, para a esquerda se for Errado.';
window.EXTRA=Object.assign(window.EXTRA||{},{deslizar:pagina});
})();
}catch(e){__falha('deslizar',e)}

try{
/* Aulas ao vivo (agenda do Instituto): links ficam criptografados e abrem com a senha */
(function(){
window.AGENDA_INST=window.AGENDA_INST||null;
const DIAS=['Seg','Ter','Qua','Qui','Sex','Sáb'],NOMES={Seg:'Segunda',Ter:'Terça',Qua:'Quarta',Qui:'Quinta',Sex:'Sexta','Sáb':'Sábado'};
let NV='Iniciante';
const H=document.createElement('style');H.textContent=`.av-n{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.av-n button{flex:0 0 auto}
.av-d{margin:14px 0 6px;font-weight:600}.av-l{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:10px 0;border-top:1px solid var(--line)}
.av-l .t{min-width:0;flex:1 1 220px}.av-l .h{color:var(--mut);font-size:13px}.av-l .b{white-space:nowrap}.av-sem{color:var(--mut);font-size:13px}`;document.head.appendChild(H);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.__avNv=n=>{NV=n;render()};
function pagina(){const A=window.AGENDA_INST;
 if(!A){app.innerHTML='<h1>Aulas ao vivo</h1><div class="card">Sem dados.</div>';return}
 const L=A.niveis[NV]||[];
 let h=`<h1>Aulas ao vivo</h1><div class="sub">Grade do Instituto · atualizada em ${E(A.atualizado)}</div>
 <div class="av-n">${Object.keys(A.niveis).map(n=>`<button class="b ${n==NV?'p':''}" onclick="__avNv('${n}')">${n}</button>`).join('')}</div><div class="card">`;
 for(const d of DIAS){const it=L.filter(x=>x[0]===d);if(!it.length)continue;
  h+=`<div class="av-d">${NOMES[d]}</div>`+it.map(x=>`<div class="av-l"><div class="t"><b>${E(x[2])}</b><div class="h">${E(x[1])} · ${E(x[3])}</div></div>${x[4]?`<a class="b p" href="${E(x[4])}" target="_blank" rel="noopener">Entrar na sala</a>`:'<span class="av-sem">link ainda não publicado</span>'}</div>`).join('')}
 h+='</div>';
 if((A.avisos||[]).length)h+=`<h2 style="margin-top:18px">Avisos e grupos</h2><div class="card">${A.avisos.map(x=>`<div class="av-l"><div class="t">${E(x[0])}</div><a class="b" href="${E(x[1])}" target="_blank" rel="noopener">Abrir</a></div>`).join('')}</div>`;
 if((A.datas||[]).length)h+=`<h2 style="margin-top:18px">Datas</h2><div class="card">${A.datas.map(x=>`<div class="av-l"><div class="t"><b>${E(x[0])}</b> · ${E(x[1])}</div></div>`).join('')}</div>`;
 app.innerHTML=h}
window.EXTRA=Object.assign(window.EXTRA||{},{aovivo:pagina});
if(typeof DESC!=='undefined')DESC.aovivo='Links das aulas ao vivo do Instituto, por nível.';
})();
}catch(e){__falha('aovivo',e)}

try{
/* Lista de estudos: temas do caderno, com marcação de "já estudei" (sincroniza com o resto do progresso) */
(function(){
const BASE=[
{id:'kongo',t:'História do Kongo (Congo)',ok:1},
{id:'belgica',t:'História da Bélgica',ok:1},
{id:'otomano',t:'Império Otomano'},
{id:'marrocos',t:'História de Marrocos'},
{id:'americana',t:'História americana'},
{id:'inglesa',t:'História inglesa'},
{id:'hamas',t:'História do Hamas'},
{id:'malvinas',t:'História das Ilhas Malvinas'},
{id:'westfalia',t:'Soberania de Westfália',ok:1},
{id:'carta-onu',t:'Carta de São Francisco (ONU)',ir:['documentos','Abrir a Carta']},
{id:'3poderes',t:'Os 3 poderes'},
{id:'cpi',t:'O que é uma CPI'},
{id:'comuna',t:'Comuna de Paris',ok:1},
{id:'verger',t:'Filosofia de Verger',nota:'leitura da letra incerta no caderno'},
{id:'subprime',t:'Subprime',ok:1},
{id:'vietna',t:'Guerra do Vietnã',ok:1},
{id:'intenso',t:'Filme “Intenso Agora” (2017)'},
{id:'conc-perfeita',t:'Concorrência perfeita',ok:1},
{id:'receita-marg',t:'Receita marginal',ok:1},
{id:'abissinia',t:'Abissínia'},
{id:'etiopia',t:'Etiópia'},
{id:'berlim',t:'Conferência de Berlim'},
{id:'liberia',t:'História da Libéria'},
{id:'golfo',t:'Guerra do Golfo'},
{id:'zimbabue',t:'História do Zimbábue'},
{id:'tanzania',t:'História da Tanzânia'}];
const H=document.createElement('style');H.textContent=`.ls-bar{height:10px;border-radius:6px;background:var(--line);overflow:hidden;margin:8px 0 14px}.ls-bar i{display:block;height:100%;background:var(--gold,#c9a227)}
.ls-add{display:flex;gap:8px;margin:0 0 14px}.ls-add input{flex:1;min-width:0;padding:11px 12px;border-radius:10px;border:1px solid var(--line);background:transparent;color:inherit;font-size:16px}
.ls-r{display:flex;align-items:center;gap:12px;padding:12px 4px;border-top:1px solid var(--line)}.ls-r:first-child{border-top:0}
.ls-c{flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:2px solid var(--mut);background:transparent;color:inherit;font-size:16px;line-height:1;cursor:pointer;padding:0}
.ls-r.ok .ls-c{background:var(--gold,#c9a227);border-color:var(--gold,#c9a227);color:#111}.ls-r.ok .ls-t b{font-weight:500;color:var(--mut);text-decoration:line-through}
.ls-t{flex:1;min-width:0}.ls-t .n{color:var(--mut);font-size:13px}.ls-x{flex:0 0 auto}`;document.head.appendChild(H);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st=()=>{S.lista=S.lista||{};S.lista.ok=S.lista.ok||{};S.lista.extra=S.lista.extra||[];return S.lista};
const todos=()=>BASE.concat(st().extra.map(e=>({id:e.id,t:e.t,custom:1})));
const feito=x=>{const L=st();return x.id in L.ok?!!L.ok[x.id]:!!x.ok};
window.__lsT=id=>{const x=todos().find(y=>y.id===id);if(!x)return;st().ok[id]=!feito(x);save();render()};
window.__lsAdd=()=>{const i=document.getElementById('lsIn'),t=(i&&i.value||'').trim();if(!t)return;st().extra.push({id:'x'+Date.now(),t});save();render()};
window.__lsDel=id=>{if(!confirm('Apagar este tema da lista?'))return;const L=st();L.extra=L.extra.filter(e=>e.id!==id);delete L.ok[id];save();render()};
function linha(x){const ok=feito(x);
 return`<div class="ls-r ${ok?'ok':''}"><button class="ls-c" aria-label="${ok?'Desmarcar':'Marcar como estudado'}" onclick="__lsT('${x.id}')">${ok?'✓':''}</button>
 <div class="ls-t"><b>${E(x.t)}</b>${x.nota?`<div class="n">${E(x.nota)}</div>`:''}</div>
 ${x.ir?`<button class="b ls-x" onclick="go('${x.ir[0]}')">${E(x.ir[1])}</button>`:''}${x.custom?`<button class="b ls-x" aria-label="Apagar" onclick="__lsDel('${x.id}')">🗑</button>`:''}</div>`}
function pagina(){const L=todos(),f=L.filter(feito),p=L.filter(x=>!feito(x)),pc=L.length?Math.round(f.length/L.length*100):0;
 app.innerHTML=`<h1>Lista de estudos</h1>
 <div class="card"><b>${f.length} de ${L.length} estudados</b> · ${pc}%<div class="ls-bar"><i style="width:${pc}%"></i></div>
 <div class="ls-add"><input id="lsIn" placeholder="Novo tema para estudar" enterkeyhint="done" onkeydown="if(event.key==='Enter')__lsAdd()"><button class="b p" onclick="__lsAdd()">Adicionar</button></div></div>
 <h2 style="margin-top:18px">Falta estudar (${p.length})</h2><div class="card">${p.length?p.map(linha).join(''):'Nada pendente. 🎉'}</div>
 <h2 style="margin-top:18px">Já estudados (${f.length})</h2><div class="card">${f.length?f.map(linha).join(''):'Ainda nenhum.'}</div>`}
window.EXTRA=Object.assign(window.EXTRA||{},{lista:pagina});
if(typeof DESC!=='undefined')DESC.lista='Temas do caderno para estudar, com os que você já estudou marcados.';
})();
}catch(e){__falha('lista_estudos',e)}

try{
/* Materiais em PDF dos cursos: cada PDF fica criptografado no site e só abre depois da senha */
(function(){
const X=window.EXTRA=window.EXTRA||{};const ARQ='https://rebliug.github.io/itinerario-cacd-arquivos/';
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
let idx=null,key=null,carr=null,filtro='';
const senha=()=>{try{return localStorage.getItem('itinerario_priv')||''}catch(e){return ''}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function carrega(){
 const r=await fetch(ARQ+'materiais/idx.dat',{cache:'no-cache'});if(!r.ok)throw new Error('idx');
 const b=new Uint8Array(await r.arrayBuffer());if(String.fromCharCode(...b.slice(0,4))!=='ICM1')throw new Error('formato');
 const salt=b.slice(4,20),iv=b.slice(20,32),ct=b.slice(32);
 const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(senha())),'PBKDF2',false,['deriveKey']);
 key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,ct);
 idx=JSON.parse(await new Response(new Response(pt).body.pipeThrough(new DecompressionStream('gzip'))).text())}
window.__matAbre=async(i,el)=>{const it=idx[i];const w=window.open('','_blank');
 const m=document.getElementById('matM');if(m)m.textContent='⏳ Abrindo "'+it[1]+'"…';
 try{const r=await fetch(ARQ+'materiais/'+it[2]);if(!r.ok)throw new Error('arq');const b=new Uint8Array(await r.arrayBuffer());
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12));
  const u=URL.createObjectURL(new Blob([pt],{type:'application/pdf'}));
  if(w)w.location=u;else location.href=u;if(m)m.textContent=''}
 catch(e){if(w)w.close();if(m)m.textContent='⚠️ Não consegui abrir esse PDF agora. Confira a internet.'}};
/* qual PDF é de qual aula: curso (10 primeiras letras) → código do material → números das aulas.
   Ligado pela data e pelo tema; o que não tem aula certa fica só na lista do curso */
const LIG={cacdpilula:{'01':[1],'02':[1]},
 linguaingl:{'01':[2],'02':[2],'03':[4],'05':[6],'06':[8],'07':[10],'08':[11],'11':[13]},
 linguafran:{'01':[1],'02':[1],'03':[1],'04':[2],'05':[3],'06':[1],'07':[4],'08':[5],'09':[5],'10':[6],'11':[7],'12':[8],'13':[9],'14':[10],'15':[11],'16':[12],'17':[12],'18':[13],'19':[14]},
 linguaespa:{'02':[1],'04':[2],'06':[5],'09':[9],'10':[10],'11':[11]},
 capacitaca:{'01':[1],'05':[9],'07':[10],'15':[17,19],'16':[17,19],'17':[17,19],'26':[10],'28':[10],'29':[10],'31':[10],'34':[18],'39':[21],'40':[23],'42':[22],'47':[18,24],'48':[24],'50':[24]},
 geografia:{'01':[1,5],'02':[3],'06':[14],'07':[13]},
 economia:{'01':[2,3],'02':[5],'07':[6]},
 linguaport:{'01':[2],'02':[2],'03':[4],'04':[6],'05':[8,10],'06':[9],'08':[11],'09':[12],'11':[14]},
 aulasmagna:{'02':[5]},
 historiado:{'01':[1],'02':[3],'04':[5],'06':[7],'07':[8],'09':[9],'11':[10],'12':[11],'13':[12]},
 direitoint:{'01':[2,3],'02':[2,3],'04':[5],'06':[20,22],'07':[8],'08':[14],'09':[17],'10':[13],'12':[24],'13':[26],'DIP 01':[2,3],'DIP 03':[9],'DIP 05':[11,12]},
 politicain:{'PEB 01':[2],'PEB 02':[5],'PEB 03':[8],'PEB 04':[11],'PEB 06':[14],'PEB 07':[17],'PEB 08':[19],'PEB 09':[21],'PEB 10':[23],'PEB 11':[25],'PEB 12':[27],'PI 01':[3],'PI 02':[3],'PI 03':[6],'PI 05':[9],'PI 06':[15],'PI 08':[20],'PI 09':[20],'PI 10':[22],'PI 11':[26],'PI 12':[28]},
 historiamu:{'01':[1],'03':[3],'04':[5],'05':[7],'07':[9],'08':[10],'09':[8],'12':[11],'13':[12],'14':[13]},
 granslmbli:{'01':[1]}};
const ck=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,10);
const codM=n=>(/Material ((?:DIP |PEB |PI )?\d+)/.exec(n)||[])[1]||'';
/* a aula n do curso tem PDF? (sem precisar baixar a lista) */
window.__matTem=(curso,n)=>{const L=LIG[ck(curso)];return!!L&&Object.keys(L).some(c=>L[c].includes(+n))};
/* PDFs do curso, separados: os desta aula e os outros */
window.__matDe=(ix,curso,n)=>{const c=ck(curso),L=LIG[c]||{},a=[],o=[];ix.forEach((m,i)=>{const mc=/^gran/i.test(m[0])?ck(m[0]+String(m[1]).split('/')[0]):ck(m[0]);if(mc!==c)return;((L[codM(m[1])]||[]).includes(+n)?a:o).push({i,m})});return{a,o}};
window.__matNome=n=>String(n).split(' / ').pop().replace(/^Material (?:DIP |PEB |PI )?\d+ - /,'').replace(/_/g,' ').trim();
window.__matIdx=()=>idx?Promise.resolve(idx):(carr=carr||carrega()).then(()=>{carr=null;return idx},e=>{carr=null;throw e});
window.__matFiltro=v=>{filtro=v;lista();const i=document.getElementById('matQ');if(i){i.focus();i.setSelectionRange(v.length,v.length)}};
const TXM=it=>it[0]+' '+it[1];
function lista(){if(!idx)return'';const q=__fz.acha(idx,TXM,filtro),g={};
 idx.forEach((it,i)=>{if(q&&!q.m.has(it))return;(g[it[0]]=g[it[0]]||[]).push(i)});
 const h=Object.keys(g).map(c=>`<h2>${esc(c)} <span class="sub" style="font-weight:400">· ${g[c].length}</span></h2><table>${g[c].map(i=>`<tr><td><a href="#" onclick="__matAbre(${i});return false">${esc(idx[i][1])}</a></td><td class="sub" style="white-space:nowrap">${(idx[i][3]/1048576).toFixed(1)} MB</td></tr>`).join('')}</table>`).join('');
 document.getElementById('matL').innerHTML=h||'<p class="sub">Nenhum PDF encontrado.</p>'}
X.materiais=function(){
 app.innerHTML=`<h1>Materiais em PDF</h1><input id="matQ" type="search" placeholder="Buscar por matéria ou aula" style="width:100%;max-width:460px" oninput="__matFiltro(this.value)" value="${esc(filtro)}"><div id="matM" class="sub"></div><div id="matL"><p class="sub">⏳ Carregando…</p></div>`;
 if(idx)return lista();
 (carr=carr||carrega()).then(()=>{carr=null;if(page==='materiais')lista()}).catch(e=>{carr=null;const l=document.getElementById('matL');if(l)l.innerHTML='<p class="sub">⚠️ Não consegui abrir a lista. Confira a internet ou saia e entre de novo com a senha.</p>'})};
})();
}catch(e){__falha('materiais',e)}

try{
/* Entrada rápida: um link com a chave e a senha conecta este aparelho sem digitar nada */
(function(){const h=location.hash||'';if(h.indexOf('#entrar=')!==0)return;
 try{let b=h.slice(8).replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';const o=JSON.parse(atob(b));
  if(o.k){const old=localStorage.getItem('itinerario_gh_chave');localStorage.setItem('itinerario_gh_chave',String(o.k).trim());if(old!==o.k)localStorage.removeItem('itinerario_gh_gist')}
  if(o.p)localStorage.setItem('itinerario_priv',String(o.p).toUpperCase().replace(/[^A-Z0-9]/g,''));
  window.__entrouPorLink=true}catch(e){}
 try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}})();
}catch(e){__falha('acesso',e)}

try{
/* Simulado Solidário e links das aulas: ficam criptografados no site e abrem com a senha */
(function(){
const PK='itinerario_priv',ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
window.__privOk=false;let carregando=null,ruim='';
/* links novos das aulas em tempo real: o PC publica sistema/links.dat e o site confere sozinho */
let chaveLinks='',ultimo='',lendo=false;
async function atualiza(){if(!chaveLinks||lendo||!window.__privOk||document.hidden)return;lendo=true;
 try{const r=await fetch('sistema/links.dat?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const b=new Uint8Array(await r.arrayBuffer());
  const marca=b.length+':'+String(b.slice(4,16));if(marca===ultimo||String.fromCharCode(...b.slice(0,4))!=='ICL1')return;
  const k=await crypto.subtle.importKey('raw',Uint8Array.from(atob(chaveLinks),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
  const L=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(4,16)},k,b.slice(16))));ultimo=marca;
  let n=0;for(const c of window.AULAS_INST||[])for(const a of c.aulas||[]){const m=/^https:\/\/www\.grancursosonline\.com\.br\/aluno\/.*\/v\/([^\/?#]+)$/.exec(a.u||'');if(!m)continue;const g=decodeURIComponent(m[1]);if(/^https:\/\/youtu\.be\/[\w-]{11}$/.test(L[g]||'')){a.g=g;a.u=L[g];n++}}
  if(!n)return;window.__aulasZera&&__aulasZera();
  /* não redesenha em cima de um vídeo tocando nem de quem está digitando */
  const f=document.activeElement;if((page==='aulas'||page==='inicio')&&!document.querySelector('#salaFr,#ytPlayer')&&!(f&&f.tagName==='INPUT'&&f.type!=='checkbox')){const y=scrollY;render();scrollTo(0,y)}
 }catch(e){}finally{lendo=false}}
window.__linksAtualiza=atualiza;
/* outros arquivos protegidos com a mesma chave (questões de São Luís) */
window.__privTraz=async n=>{const r=await fetch(__arq(n));if(!r.ok)throw new Error(n);const b=new Uint8Array(await r.arrayBuffer());if(!chaveLinks||String.fromCharCode(...b.slice(0,4))!=='ICL1')throw new Error('chave');
 const k=await crypto.subtle.importKey('raw',Uint8Array.from(atob(chaveLinks),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(4,16)},k,b.slice(16));return JSON.parse(await new Response(new Response(pt).body.pipeThrough(new DecompressionStream('gzip'))).text())};setInterval(atualiza,60000);document.addEventListener('visibilitychange',atualiza);
/* a chave tirada da senha fica guardada neste aparelho (não dá para copiar nem ler), para não refazer a conta pesada a cada abertura */
const banco=()=>new Promise((ok,no)=>{const r=indexedDB.open('itin-chave',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const kPega=async id=>{try{const d=await banco();return await new Promise(ok=>{const q=d.transaction('k').objectStore('k').get(id);q.onsuccess=()=>{ok(q.result||null);d.close()};q.onerror=()=>{ok(null);d.close()}})}catch(e){return null}};
const kPoe=async(id,k)=>{try{const d=await banco(),t=d.transaction('k','readwrite'),o=t.objectStore('k');o.clear();o.put(k,id);t.oncomplete=()=>d.close()}catch(e){}};
async function abre(senha){const r=await fetch(__arq('privado.dat'));if(!r.ok)throw new Error('arquivo');
 const b=new Uint8Array(await r.arrayBuffer());if(String.fromCharCode(...b.slice(0,4))!=='ICP1')throw new Error('formato');
 const salt=b.slice(4,20),iv=b.slice(20,32),ct=b.slice(32);
 const sb=new TextEncoder().encode(norm(senha)),id=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new Uint8Array([...salt,...sb])))].join('.');
 let pt=null;const kg=await kPega(id);if(kg)try{pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},kg,ct)}catch(e){}
 if(!pt){const km=await crypto.subtle.importKey('raw',sb,'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
  try{pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},k,ct)}catch(e){const er=new Error('senha');er.senha=true;throw er}
  kPoe(id,k)}
 const txt=await new Response(new Response(pt).body.pipeThrough(new DecompressionStream('gzip'))).text();const o=JSON.parse(txt);
 window.SSOL=o.ssol||[];window.INST=o.inst||{};window.__instRecarrega&&window.__instRecarrega();window.YT=o.yt||{};window.YT_EXTRA=o.ytx||{};window.AULAS_INST=o.ai||[];window.YT_CANAL=o.canal||[];window.AGENDA_INST=o.ag||null;window.__privOk=true;chaveLinks=o.lk||'';ultimo='';setTimeout(atualiza,300);
 window.__ssolRecarrega&&window.__ssolRecarrega()}
/* telas que mudam quando as aulas ficam disponíveis; não redesenha em cima de quem está digitando ou vendo aula */
const redesenha=()=>{const f=document.activeElement;if(window.__arranque||!(TIT[page]||page==='inicio'||page==='horas')||document.querySelector('#salaFr,#ytPlayer')||(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox'&&f.id!=='pvS'))return;const y=scrollY;render();if(Math.abs(scrollY-y)>1)scrollTo(0,y)};
const X=window.EXTRA=window.EXTRA||{},orig={ssol:X.ssol,aulas:X.aulas,inst:X.inst,aovivo:X.aovivo,materiais:X.materiais,slmb:X.slmb},TIT={ssol:'Simulado Solidário',aulas:'Minhas aulas',inst:'Questões do Instituto',aovivo:'Aulas ao vivo',materiais:'Materiais em PDF',slmb:'São Luís de Montes Belos'};
function tranca(k){app.innerHTML=`<h1>${TIT[k]}</h1><div class="card" style="max-width:460px;display:flex;flex-direction:column;gap:10px">
 <div>🔒 Protegido por senha</div>
 <input id="pvS" type="password" placeholder="Senha" autocomplete="off" style="width:100%" onkeydown="if(event.key==='Enter')__pvAbre()">
 <button class="b p" id="pvB" onclick="__pvAbre()">Abrir</button><div id="pvM" class="sub" style="margin:0"></div></div>`;
 if(carregando){document.getElementById('pvM').textContent='⏳ Abrindo…'}}
const lembra=v=>{ls.set(PK,v);try{if(S._pv!==v){S._pv=v;save()}}catch(e){}};
function tenta(){const sv=ls.get(PK)||(typeof S!=='undefined'&&S&&S._pv)||'';if(!sv||carregando||window.__privOk||sv===ruim)return;
 carregando=abre(sv).then(()=>lembra(sv)).catch(e=>{if(e&&e.senha){ruim=sv;if(ls.get(PK)===sv)ls.set(PK,'')}})
  .finally(()=>{carregando=null;redesenha()});window.__privCarga=carregando}
for(const k of ['ssol','aulas','inst','aovivo','materiais','slmb'])if(orig[k])X[k]=function(){if(window.__privOk)return orig[k].apply(this,arguments);tenta();tranca(k)};
window.__pvAbre=async()=>{const i=document.getElementById('pvS'),m=document.getElementById('pvM'),bt=document.getElementById('pvB');const v=i&&i.value;if(!norm(v)){i&&i.focus();return}
 bt.disabled=true;m.textContent='⏳ Abrindo…';
 try{await abre(v);lembra(norm(v));render()}
 catch(e){bt.disabled=false;m.textContent=e.senha?'❌ Senha errada. Confira e tente de novo.':'⚠️ Não consegui abrir agora. Confira a internet.'}};
tenta();
})();
}catch(e){__falha('privado',e)}

try{
/* Versão site: esconde o que fica só no PC e avisa quando falta uma imagem */
(function(){
const SO_PC=new Set(['provas','vcpa']);window.__soPC=SO_PC;
const s1=window.side;
/* tira essas páginas também do MENU, para não aparecerem nas Ferramentas do painel */
const tira=()=>{if(window.MENU)for(const g of MENU)g[1]=g[1].filter(x=>!SO_PC.has(x[0]))};
window.side=function(){s1.apply(this,arguments);tira();document.querySelectorAll('#side button').forEach(b=>{const m=(b.getAttribute('onclick')||'').match(/go\('(\w+)'/);if(m&&SO_PC.has(m[1]))b.remove()})};
tira();
const falta=(el,txt)=>{if(!el||el.dataset.wFalta)return;el.dataset.wFalta=1;const d=document.createElement('div');d.textContent=txt;
 d.style.cssText='padding:14px;border:1px dashed #8a9a90;border-radius:10px;margin:8px 0;font-size:15px';el.replaceWith(d)};
document.addEventListener('error',e=>{const el=e.target;if(!el||!el.tagName)return;
 if(el.tagName==='IMG')falta(el,'🖼️ A imagem desta questão ainda não foi enviada para o site.');
 else if(el.tagName==='VIDEO')falta(el,'🎬 Este vídeo fica só no seu PC.');
 else if(el.tagName==='SOURCE')falta(el.parentElement,'🎬 Este vídeo fica só no seu PC.')},true);
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href')||'';
 if(/^(https?:|#|mailto:|tel:|blob:|data:)/i.test(h))return;e.preventDefault();alert('📁 Esse arquivo fica só no seu PC.')},true);
})();
}catch(e){__falha('web',e)}

try{
/* Lembra até que minuto você assistiu cada videoaula. Várias formas de conferir:
   1) onde parou (último minuto), 2) ponto mais longe, 3) trechos realmente vistos (% da aula),
   4) histórico de sessões (dia, de-até), 5) marcação manual "parei aqui", 6) estimativa pelo relógio
   quando o player não informa o minuto. Vai junto com o progresso (sincroniza site e app do PC). */
(function(){
const ks=k=>String(k).split('\n').filter(Boolean);
const hm=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,'0');return h?h+':'+p(m)+':'+p(x):m+':'+p(x)};
window.__vtHm=hm;
const B=30; /* tamanho de cada trecho, em segundos */
const bits={nov:n=>'0'.repeat(Math.ceil(n/4)),
 get:(c,i)=>{const h=parseInt(c[i>>2]||'0',16);return (h>>(i&3))&1},
 set:(c,i)=>{let a=c.split('');while(a.length<=(i>>2))a.push('0');a[i>>2]=(parseInt(a[i>>2],16)|(1<<(i&3))).toString(16);return a.join('')},
 or:(x,y)=>{x=x||'';y=y||'';let o='';for(let i=0;i<Math.max(x.length,y.length);i++)o+=(parseInt(x[i]||'0',16)|parseInt(y[i]||'0',16)).toString(16);return o},
 conta:c=>{let n=0;for(const ch of c||'')n+=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4][parseInt(ch,16)];return n}};
window.__vtBits=bits;
const visto=k=>{try{return ks(k).some(x=>(S.aulaOk&&S.aulaOk[x])||(S.vt&&S.vt[x]&&S.vt[x].ok))}catch(e){return false}};
window.__vtVisto=visto;
/* registro completo (mesmo de aula já vista) */
const rec=k=>{try{const v=S.vt||{};let b=null;for(const x of ks(k)){const r=v[x];if(r&&(!b||(r.ts||0)>(b.ts||0)))b=r}return b}catch(e){return null}};
window.__vtRec=rec;
const pct=r=>{if(!r||!r.d)return 0;const n=Math.ceil(r.d/B);return Math.min(100,Math.round(bits.conta(r.c)/n*100))};
window.__vtPct=pct;
window.__vtGet=k=>{try{if(visto(k))return null;const b=rec(k);return b&&b.t>=5?b:null}catch(e){return null}};
const grava=lento=>{window.__ghLento=!!lento;try{save()}catch(e){}finally{window.__ghLento=false}};
/* sessão aberta de cada vídeo neste aparelho */
const ses={};
window.__vtSet=(k,t,d,lento,o)=>{try{o=o||{};if(!S.vt)S.vt={};t=Math.floor(t||0);d=Math.floor(d||0)||((rec(k)||{}).d||0);
 const p=rec(k)||{},c0=p.c||'';let c=c0;
 if(o.de!=null&&d){for(let i=Math.floor(o.de/B);i<=Math.floor(t/B);i++)c=bits.set(c,i)}
 const fimReal=d>60&&t>=d-15,cob=d?bits.conta(c)/Math.ceil(d/B):0,fim=fimReal||cob>=0.9;
 const r={t:fimReal?0:t,d,ts:Date.now(),m:Math.max(p.m||0,t),c,l:(p.l||[]).slice(-19)};
 if(p.z)r.z=p.z;
 if(o.manual)r.man=Date.now();else if(p.man)r.man=p.man;
 if(o.est)r.e=t;else if(p.e&&!o.manual)r.e=p.e;
 const s=ses[k];if(s){const ult=r.l[r.l.length-1];const it={i:s.i,de:s.de,ate:t,dev:(navigator.userAgent.match(/Android|iPhone|iPad|Windows|Mac/)||['?'])[0]};
  if(ult&&ult.i===s.i)r.l[r.l.length-1]=it;else r.l.push(it)}
 if(fim)r.ok=1;
 for(const x of ks(k))S.vt[x]=r;if(fim&&S.aulaOk&&!navigator.webdriver)for(const x of ks(k))S.aulaOk[x]=true;
 grava(lento&&!fim)}catch(e){}};
/* durante o vídeo: grava a cada 5 s; ao pausar, fechar ou sair: na hora */
const ult={};
const trava={}; /* logo depois de apagar, ignora os avisos atrasados do player */
window.__vtTick=(k,t,d,forca)=>{if(!k)return;const agora=Date.now();if(trava[k]>agora)return;const u=ult[k]||(ult[k]={l:0,t:-1,w:0,de:null});
 if(!ses[k])ses[k]={i:agora,de:Math.floor(t||0)};
 /* trecho contínuo desde o último aviso: conta como assistido */
 let de=null;if(u.t>=0&&t>u.t&&t-u.t<=((agora-u.w)/1000)*2.2+3)de=u.de!=null?u.de:u.t;
 if(de==null)u.de=t;else u.de=de;
 u.w=agora;
 if(!forca&&(agora-u.l<5000||t<5)){u.t=t;return}
 if(forca&&Math.abs(t-u.t)<1&&agora-u.l<5000)return;
 u.l=agora;u.t=t;window.__vtSet(k,t,d,!forca,{de:u.de});u.de=t};
window.__vtFimSes=k=>{delete ses[k];delete ult[k]};

/* vídeos do computador (app do PC) */
const chave=v=>v.dataset.vk||('v:'+decodeURIComponent((v.currentSrc||v.src||'').split('?')[0].split('/').pop()));
const tocou=v=>v.played&&v.played.length>0;
document.addEventListener('loadedmetadata',e=>{const v=e.target;if(!v||v.tagName!=='VIDEO'||v.dataset.vtOk)return;v.dataset.vtOk='1';v.dataset.vtAt=String(Date.now());
 const r=+v.dataset.t0>5?{t:+v.dataset.t0}:rec(chave(v));if(r&&r.t>=5&&r.t<(v.duration||1e9)-15){try{v.currentTime=r.t}catch(x){}}
 if(window.__ghAgora)window.__ghAgora()},true);
document.addEventListener('timeupdate',e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.dataset.vtOk&&!v.paused)window.__vtTick(chave(v),v.currentTime,v.duration)},true);
['pause','ended'].forEach(n=>document.addEventListener(n,e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.dataset.vtOk&&tocou(v))window.__vtTick(chave(v),v.currentTime,v.duration,true)},true));

/* vídeos do YouTube: o player avisa o minuto por mensagem; reforça o pedido a cada 5 s */
window.__ytAtual=null;
const yt=(fr,func,args)=>{try{fr.contentWindow.postMessage(JSON.stringify({event:'command',func,args:args||[],id:1,channel:'widget'}),'*')}catch(e){}};
window.__ytOuvir=fr=>{const a=window.__ytAtual;if(!a||!fr)return;a.ifr=fr;a.aberto=Date.now();window.__vtFimSes(a.k);a.ok=false;a.msg=0;a.t0=a.t||0;
 const chama=()=>{if(window.__ytAtual!==a)return;try{fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(e){}
  setTimeout(chama,a.ok?5000:700)};
 fr.addEventListener('load',chama);chama();
 if(window.__ghAgora)window.__ghAgora()};
window.addEventListener('message',e=>{const a=window.__ytAtual;if(!a||!a.ifr||e.source!==a.ifr.contentWindow)return;
 let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(x){return}if(!d||typeof d!=='object')return;a.ok=true;a.msg=Date.now();
 let i=d.info;if(d.event==='onStateChange'&&typeof i==='number')i={playerState:i};if(!i||typeof i!=='object')return;
 if(typeof i.duration==='number'&&i.duration>0)a.d=i.duration;
 if(typeof i.currentTime==='number')a.t=i.currentTime;
 if(typeof i.playerState==='number'&&i.playerState!==a.st){a.st=i.playerState;if(a.st===-1&&a.bom>30)a.volta=a.bom;else if(a.st===0)a.bom=a.volta=0; /* -1 no meio da aula: o player do YouTube recarregou sozinho */
  if(a.st===1){a.tocou=true;a.tocWall=Date.now();if(a.volta){const v=a.volta;a.volta=0;if(a.t<v-5){a.t=v;yt(a.ifr,'seekTo',[v,true]);return}}}else if((a.st===2||a.st===0)&&a.tocou)window.__vtTick(a.k,a.t,a.d,true)}
 if(a.st===1){a.bom=a.t;window.__vtTick(a.k,a.t,a.d)}});
/* estimativa pelo relógio: se o player não informar nada por 15 s, conta o tempo de tela aberta */
setInterval(()=>{const a=window.__ytAtual;if(!a||!a.ifr)return;const ag=Date.now();
 if(document.visibilityState!=='visible'){a.vis=null;return}
 if(!a.ok||ag-(a.msg||0)>15000){a.sem=true;if(a.vis==null)a.vis=ag;a.estT=(a.estT||0)+5;
  const t=(a.t0||0)+a.estT;if(a.estT%30===0)window.__vtSet(a.k,t,a.d||0,true,{est:1})}else a.sem=false},5000);

const salvaTudo=()=>{const a=window.__ytAtual;if(a&&a.tocou)window.__vtTick(a.k,a.t,a.d,true);
 document.querySelectorAll('video[data-vt-ok]').forEach(v=>{if(tocou(v))window.__vtTick(chave(v),v.currentTime,v.duration,true)})};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')salvaTudo()});
window.addEventListener('pagehide',salvaTudo);window.addEventListener('blur',salvaTudo);document.addEventListener('freeze',salvaTudo);

window.addEventListener('progresso-sync',()=>{const ag=Date.now(),a=window.__ytAtual;
 if(a&&a.ifr&&ag-(a.aberto||0)<30000){const r=window.__vtGet(a.k);if(r&&r.t>(a.t||0)+5){a.t=r.t;yt(a.ifr,'seekTo',[r.t,true])}}
 document.querySelectorAll('video[data-vt-ok]').forEach(v=>{if(ag-(+v.dataset.vtAt||0)>30000)return;const r=window.__vtGet(chave(v));
  if(r&&r.t>v.currentTime+5&&r.t<(v.duration||1e9)-15){try{v.currentTime=r.t}catch(e){}}})});

/* painel "Onde eu parei" embaixo do vídeo aberto */
const lerHM=s=>{const p=String(s).trim().split(':').map(Number);if(p.some(isNaN)||!p.length)return null;return p.reduce((a,b)=>a*60+b,0)};
window.__vtIr=t=>{const a=window.__ytAtual;if(!a||!a.ifr)return;a.t=t;yt(a.ifr,'seekTo',[t,true]);yt(a.ifr,'playVideo')};
window.__vtAqui=()=>{const a=window.__ytAtual;if(!a)return;const inp=document.getElementById('vtMan');let t=inp&&inp.value?lerHM(inp.value):a.t;
 if(t==null){alertaVT('Escreva assim: 1:05:30');return}
 window.__vtSet(a.k,t,a.d||0,false,{manual:1});a.t=t;a.t0=t;a.estT=0;if(inp)inp.value='';alertaVT('📌 Guardado: parei em '+hm(t));pinta()};
const alertaVT=m=>{const el=document.getElementById('vtMsg');if(el){el.textContent=m;setTimeout(()=>{if(el.textContent===m)el.textContent=''},4000)}};
const dia=ts=>{try{return new Date(ts).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
/* trechos assistidos viram faixas na barra (cada trecho = 30 s) */
const faixas=(r,d)=>{if(!d||!r||!r.c)return'';const n=Math.ceil(d/B),out=[];let ini=-1;
 for(let i=0;i<=n;i++){const on=i<n&&bits.get(r.c,i);if(on&&ini<0)ini=i;if(!on&&ini>=0){out.push([ini,i]);ini=-1}}
 return out.slice(0,80).map(([x,y])=>`<i style="left:${(x/n*100).toFixed(2)}%;width:${((y-x)/n*100).toFixed(2)}%"></i>`).join('')};
const pinta=()=>{const a=window.__ytAtual;const lugar=document.querySelector('.sala-bar')||document.querySelector('#ytPlayer .yt-ft');
 let p=document.getElementById('vtInfo');
 if(!a||!lugar){if(p)p.remove();return}
 if(!p){p=document.createElement('div');p.id='vtInfo';p.className='vt-info';lugar.insertAdjacentElement('afterend',p)}
 const r=rec(a.k)||{},d=a.d||r.d||0,pc=pct(Object.assign({},r,{d})),longe=d?Math.min(100,(r.m||0)/d*100):0;
 const ses=(r.l||[]).slice(-6).reverse().map(s=>`<li>${dia(s.i)}: de ${hm(s.de)} até ${hm(s.ate)} <small>(${s.dev})</small></li>`).join('');
 const det=p.querySelector('details'),aberto=det?det.open:false;
 const html=`<div class="vt-top"><div class="vt-bar">${faixas(r,d)}${r.m?`<b style="left:${longe.toFixed(2)}%"></b>`:''}</div><button type="button" class="b vt-ap-b" onclick="__vtApAbre(this)">🗑 Apagar</button></div><details class="vt-det"${aberto?' open':''}><summary>
  <span class="vt-txt">${r.t>=5||r.m>=5?`Parou em ${a.sem?'≈ ':''}<b>${hm(r.t||0)}</b>`:'Ainda não começou'}${d?` <span class="vt-de">de ${hm(d)}</span>`:''}<span class="vt-pc"> · <b>${pc}%</b> assistido</span></span>
  <span class="vt-mais">Detalhes</span></summary>
  <div class="vt-corpo">
   <div class="vt-l3"><button class="b" type="button" onclick="__vtIr(${r.t||0})">⏪ Onde parei (${hm(r.t||0)})</button><button class="b" type="button" onclick="__vtIr(${r.m||0})">⏩ Mais longe (${hm(r.m||0)})</button></div>
   <div class="vt-l3"><label for="vtMan">Parei em</label><input id="vtMan" placeholder="1:05:30" inputmode="numeric" size="8"><button class="b p" type="button" onclick="__vtAqui()">📌 Guardar</button><span id="vtMsg" role="status"></span></div>
   ${ses?`<div><b class="vt-sub">Últimas vezes que você assistiu</b><ul>${ses}</ul></div>`:''}
  </div></details>`;
 const foco=document.activeElement&&p.contains(document.activeElement);
 const chave=html.replace(/<details class="vt-det"( open)?>/,'');
 if(!foco&&p.dataset.h!==chave){p.innerHTML=html;p.dataset.h=chave}};
/* ---------- apagar o progresso: tudo ou só uma faixa ---------- */
/* z = hora da última limpeza: na junção com outro aparelho, vale quem apagou por último (senão as faixas voltariam) */
let desf=null;
const regrava=(k,n)=>{const g=Date.now();n=Object.assign(n,{z:g,ts:g});if(!S.vt)S.vt={};for(const x of ks(k))S.vt[x]=n;delete ses[k];delete ult[k];trava[k]=g+2500;grava(false)};
const cobre=(c,d)=>d?bits.conta(c)/Math.ceil(d/B):0;
window.__vtApaga=(k,de,ate)=>{const r=rec(k);if(!r)return false;desf={k,r:JSON.parse(JSON.stringify(r))};const n=JSON.parse(JSON.stringify(r)),a=window.__ytAtual;
 if(de==null){n.t=0;n.m=0;n.c='';n.l=[];delete n.ok;delete n.man;delete n.e;regrava(k,n);
  if(a&&a.k===k){a.t=0;a.t0=0;a.estT=0;a.tocou=false;if(a.ifr){yt(a.ifr,'pauseVideo');yt(a.ifr,'seekTo',[0,true])}}return true}
 const i0=Math.floor(de/B),i1=Math.ceil(ate/B),h=(n.c||'').split('');
 for(let i=i0;i<i1;i++)if(h[i>>2])h[i>>2]=(parseInt(h[i>>2],16)&~(1<<(i&3))).toString(16);
 n.c=h.join('');let u=0;for(let i=0;i<n.c.length*4;i++)if(bits.get(n.c,i))u=i+1;
 const ini=i0*B,fim=i1*B;if((n.m||0)>ini&&n.m<=fim)n.m=Math.min(u*B,n.d||1e9);if((n.t||0)>ini&&n.t<=fim)n.t=ini;
 if(cobre(n.c,n.d)<.9)delete n.ok;regrava(k,n);return true};
window.__vtDesfaz=()=>{if(!desf)return;regrava(desf.k,desf.r);desf=null;pinta();painelAp('↩️ Voltou como estava.')};
let AP=null;
const faixaEm=(r,d,t)=>{const n=Math.ceil(d/B);let i=Math.min(n-1,Math.floor(t/B));if(!r.c||!bits.get(r.c,i))return null;let x=i,y=i+1;while(x>0&&bits.get(r.c,x-1))x--;while(y<n&&bits.get(r.c,y))y++;return[x*B,Math.min(d,y*B)]};
function painelAp(msg){const a=window.__ytAtual,vi=document.getElementById('vtInfo');let p=document.getElementById('vtApaga');if(!a||!vi){if(p)p.remove();AP=null;return}
 const r=rec(a.k)||{},d=Math.floor(a.d||r.d||0),tem=(r.c&&bits.conta(r.c)>0)||r.t||r.m;
 if(!AP||AP.k!==a.k){const f=d&&r.c?faixaEm(r,d,[...Array(Math.ceil(d/B)).keys()].find(i=>bits.get(r.c,i))*B||0):null;AP={k:a.k,de:f?f[0]:0,ate:f?f[1]:d}}
 if(!p){p=document.createElement('div');p.id='vtApaga';p.className='vt-info vt-ap';vi.insertAdjacentElement('afterend',p)}
 p.innerHTML=`<div class="vt-ap-h"><b>Apagar progresso</b><button type="button" class="b" onclick="__vtApFecha()">Fechar</button></div>
  ${msg?`<p class="vt-ap-m" role="status">${msg}${desf&&desf.k===a.k?' <button type="button" class="b" onclick="__vtDesfaz()">Desfazer</button>':''}</p>`:''}
  ${tem?`${d?`<div class="vt-bar vt-bar2" onclick="__vtApToca(event)">${faixas(r,d)}<u id="vtSel"></u></div>
   ${[['de','De'],['ate','Até']].map(([c,n])=>`<div class="vt-ap-l"><label for="vtA_${c}">${n}</label><input id="vtA_${c}" inputmode="numeric" onchange="__vtApTxt('${c}',this.value)"><input type="range" aria-label="${n}" id="vtR_${c}" min="0" max="${d}" step="${B}" oninput="__vtApSet('${c}',+this.value)"></div>`).join('')}
   <button type="button" class="b p" id="vtApF" onclick="__vtApVai()"></button>`:''}
   <button type="button" class="b vt-ap-t" onclick="__vtApVai(1)">🗑 Apagar tudo</button>`:'<p class="vt-nota">Nada marcado neste vídeo.</p>'}`;
 if(tem&&d)apPinta(d)}
const apPinta=d=>{const e=i=>document.getElementById(i);if(!e('vtSel'))return;
 for(const c of['de','ate']){e('vtA_'+c).value=hm(AP[c]);e('vtR_'+c).value=AP[c]>=d-B&&c==='ate'?d:AP[c]}
 e('vtSel').style.cssText=`left:${AP.de/d*100}%;width:${Math.max(.6,(AP.ate-AP.de)/d*100)}%`;const f=e('vtApF');f.textContent=`Apagar de ${hm(AP.de)} até ${hm(AP.ate)}`;f.disabled=AP.ate<=AP.de};
const apD=()=>{const a=window.__ytAtual;return a?Math.floor(a.d||(rec(a.k)||{}).d||0):0};
window.__vtApSet=(c,v)=>{const d=apD();if(!AP||!d)return;v=Math.max(0,Math.min(d,v));if(d-v<B&&c==='ate')v=d;AP[c]=v;if(AP.ate<AP.de)AP[c==='de'?'ate':'de']=v;apPinta(d)};
window.__vtApTxt=(c,v)=>{const t=lerHM(v);if(t!=null)window.__vtApSet(c,t);else apPinta(apD())};
window.__vtApToca=e=>{const a=window.__ytAtual,d=apD();if(!a||!d||!AP)return;const q=e.currentTarget.getBoundingClientRect(),f=faixaEm(rec(a.k)||{},d,Math.max(0,(e.clientX-q.left)/q.width*d));if(f){AP.de=f[0];AP.ate=f[1];apPinta(d)}};
window.__vtApVai=tudo=>{const a=window.__ytAtual;if(!a||!AP)return;if(tudo&&!confirm('Apagar todo o progresso deste vídeo?'))return;
 const x=AP.de,y=AP.ate;if(!tudo&&y<=x)return;if(!window.__vtApaga(a.k,tudo?null:x,y))return;AP=null;pinta();painelAp(tudo?'✓ Progresso apagado.':`✓ Apagado de ${hm(x)} até ${hm(y)}.`)};
window.__vtApFecha=()=>{const p=document.getElementById('vtApaga');if(p)p.remove();AP=null};
window.__vtApAbre=b=>{if(b)b.blur();if(document.getElementById('vtApaga'))window.__vtApFecha();else painelAp()};
setInterval(()=>{const p=document.getElementById('vtApaga');if(p&&(!AP||!window.__ytAtual||window.__ytAtual.k!==AP.k||!document.getElementById('vtInfo')))window.__vtApFecha()},1000);
setInterval(pinta,2000);
const css=document.createElement('style');css.textContent=`.vt-info{margin:12px 0 4px;padding:12px 14px;background:var(--card);border:1px solid var(--line);border-radius:12px;font-size:14px;line-height:1.45}
.vt-info summary{display:flex;align-items:center;gap:10px;cursor:pointer;list-style:none;min-height:28px}
.vt-info summary::-webkit-details-marker{display:none}
.vt-info .vt-txt{min-width:0}.vt-info .vt-de{color:var(--mut)}
.vt-info .vt-mais{margin-left:auto;flex:none;font-size:13px;font-weight:650;color:var(--acc)}
.vt-info .vt-mais::after{content:"";display:inline-block;width:6px;height:6px;margin-left:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-3px)}
.vt-info details[open] .vt-mais::after{transform:rotate(-135deg) translateY(-1px)}
.vt-bar{position:relative;height:8px;border-radius:99px;background:var(--line);margin:4px 0 10px}
.vt-bar i{position:absolute;top:0;bottom:0;min-width:2px;background:var(--ok,#1f7a45);border-radius:99px}
.vt-bar b{position:absolute;top:-4px;width:3px;height:16px;margin-left:-1px;background:var(--gold,#c9973a);border-radius:2px}
.vt-top{display:flex;align-items:center;gap:14px;margin-bottom:6px}.vt-top .vt-bar{flex:1;margin:0}:root .vt-ap-b{flex:none;min-height:36px;padding:0 12px;font-size:13px}
.vt-ap{display:flex;flex-direction:column;gap:12px}.vt-ap-h{display:flex;align-items:center;justify-content:space-between}
.vt-ap-m{margin:0;font-weight:600;color:var(--ok)}.vt-ap-m .b{margin-left:8px}
.vt-bar2{height:22px;border-radius:7px;margin:4px 0;cursor:pointer;overflow:hidden}.vt-bar2 i{border-radius:0}
.vt-bar2 u{position:absolute;top:0;bottom:0;background:rgba(214,48,49,.5);border:2px solid #d63031;box-sizing:border-box;pointer-events:none}
.vt-ap-l{display:grid;grid-template-columns:2.2em 6em minmax(0,1fr);gap:10px;align-items:center}.vt-ap-l label{font-weight:600}.vt-info .vt-ap-l input{width:100%;min-width:0;box-sizing:border-box}.vt-info .vt-ap-l input[type=range]{padding:0;border:0;min-height:36px;accent-color:#d63031}
:root .vt-ap .vt-ap-t{color:#c62828}:root[data-tema=escuro] .vt-ap .vt-ap-t{color:#ff8a80}
.vt-corpo{display:flex;flex-direction:column;gap:10px;margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}
.vt-l3{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.vt-l3 label{font-weight:600}
.vt-info input{width:7.5em;padding:8px 10px;border-radius:9px;border:1px solid var(--line);background:transparent;color:inherit;font:inherit}
.vt-nota{margin:0;font-size:13px;color:var(--mut)}
.vt-sub{font-size:13px}
.vt-info ul{margin:4px 0 0 18px;padding:0;font-size:13px}
.vt-aviso{margin-top:10px;padding:8px 10px;border-radius:9px;background:var(--warnb,#fff3d6);color:var(--warn,#9a6400);font-size:13px}
#vtMsg{font-weight:600;font-size:13px}
@media(max-width:760px){.vt-l3 .b{flex:1 1 auto}}`;document.head.appendChild(css);
})();

/* Aba "Minhas aulas": o menu sempre abre a lista de cursos, e o botão voltar do celular sai do curso para a lista */
(function(){
if(typeof window.go!=='function'||typeof window.render!=='function'||typeof AC==='undefined')return;
let visto=history.state;
for(const m of ['pushState','replaceState']){const o=history[m];history[m]=function(){const r=o.apply(this,arguments);visto=history.state;return r}}
const g=window.go;
window.go=function(p,f){if(p==='aulas'&&!f){AC=null;AQ=''}return g.apply(this,arguments)};
const r=window.render;
window.render=function(){
 if(page==='aulas'){const s=history.state;
  if(s!==visto){visto=s;if(s&&s.p==='aulas'){AC=s.ac==null?null:s.ac;AQ=''}}
  else{const atual=s&&s.p==='aulas'&&s.ac!=null?s.ac:null;
   if(AC!==atual)try{
    if(AC==null)history.back();
    else{const ns=Object.assign({},s||{},{p:'aulas',ac:AC});if(atual==null)history.pushState(ns,'');else history.replaceState(ns,'')}}catch(e){}}}
 return r.apply(this,arguments)};
})();
}catch(e){__falha('video_tempo',e)}

try{
/* Sem internet: o vídeo vem da cópia baixada no site; se não tiver, do servidor local do PC com o HD (127.0.0.1:8777) */
(function(){
const BASE='http://127.0.0.1:8777';
const nk=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const toks=t=>nk(t).replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(w=>w.length>2);
const PASTAS=[
 [/gran/,/sob medida|redacao/,/^gran reda/],[/gran/,/./,/^gran slmb/],
 [/pilula|matematica para economia/,0,/^01/],[/ingles/,0,/^02/],[/frances/,0,/^03/],[/espanhol/,0,/^04/],[/capacita/,0,/^05/],
 [/geografia/,0,/^07/],[/economia/,0,/^08/],[/portugues/,0,/^11/],[/plantao/,0,/^13/],[/magna/,0,/^14/],
 [/historia do brasil/,0,/^15/],[/direito/,0,/^16/],[/politica internacional/,0,/^17/],[/historia mundial/,0,/^18/],
 [/mentoria/,0,/^mentoria/],[/simulado|correc/,0,/^(correcoes de simulado|simulado)/]];
const pastaDe=c=>{const n=nk(c);for(const [a,b,r] of PASTAS){if(a.test(n)&&(!b||b.test(n)))return r}return null};
let IDX=null,TS=0;
const carrega=()=>{if(IDX&&Date.now()-TS<60000)return Promise.resolve(IDX);
 const ct=new AbortController(),to=setTimeout(()=>ct.abort(),2500);
 return fetch(BASE+'/indice',{signal:ct.signal}).then(r=>r.json()).then(j=>{clearTimeout(to);IDX=j&&j.ok?j:null;if(IDX)for(const f of IDX.arquivos){f._ft=toks(f.t);f._pn=nk(f.p)}TS=Date.now();return IDX}).catch(()=>{clearTimeout(to);IDX=null;return null})};
const dk=t=>{const s=nk(t),m=s.match(/(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/);if(!m)return'';const y=m[3].length===2?'20'+m[3]:m[3];return(+m[1])+'-'+(+m[2])+'-'+y+((s.match(/manha|tarde|noite/)||[''])[0])};
const acha=(idx,info)=>{const pf=pastaDe(info.curso);if(!pf)return null;const tt=toks(info.t);let best=null,bs=0;
 for(const f of idx.arquivos){if(!pf.test(f._pn))continue;const ft=f._ft,inter=tt.filter(w=>ft.includes(w)).length,jac=inter/((new Set([...tt,...ft])).size||1);
  let s=jac;const cap=pf.source==='^05',d1=dk(info.t);if(d1&&d1===dk(f.t))s+=3;else if(f.n===info.n&&(!cap||jac>=0.2||!tt.length||!ft.length))s+=2;if(s>bs){bs=s;best=f}}
 return bs>=0.5?best:null};
window.__hdCobertura=async()=>{const idx=await carrega();if(!idx)return null;const r={total:0,ok:0,falta:[]};for(const c of (window.AULAS_INST||[]))for(const a of c.aulas||[]){if(!a.u)continue;r.total++;const f=achaId(idx,vidDe(a.u),{curso:c.nome,n:a.n,t:a.t});if(f)r.ok++;else r.falta.push(c.nome+' Nº'+a.n)}return r};
const vidDe=u=>{const m=String(u||'').match(/(?:youtu\.be\/|[?&]v=|\/embed\/)([\w-]{11})/);return m?m[1]:''};
const achaId=(idx,id,base)=>{let f=base?acha(idx,base):null;if(f)return f;
 for(const c of (window.AULAS_INST||[]))for(const a of c.aulas||[]){if(!a.u||vidDe(a.u)!==id)continue;f=acha(idx,{curso:c.nome,n:a.n,t:a.t});if(f)return f}
 return null};
const idDe=fr=>{const m=String(fr.src||'').match(/\/embed\/([\w-]{11})/);return m?m[1]:''};
window.__hdArquivo=async id=>{const idx=await carrega();if(!idx)return null;const f=achaId(idx,id,window.__aulaInfo&&window.__aulaInfo('yt:'+id));if(!f)return false;
 return{url:BASE+'/v/'+f.rel.split('/').map(encodeURIComponent).join('/'),nome:f.rel.split('/').pop()}};
/* o vídeo do YouTube está tocando? então não mexe nele, mesmo que a conferência da internet tenha falhado */
const tocando=fr=>{const a=window.__ytAtual;return !!a&&a.ifr===fr&&a.st===1&&Date.now()-(a.msg||0)<4000};
const troca=(fr,f,id,src)=>{const box=fr.parentElement;if(!box||tocando(fr))return;const v=document.createElement('video');
 const at=window.__ytAtual;if(at&&at.ifr===fr&&at.t>5)v.dataset.t0=String(at.t);
 v.controls=true;v.autoplay=true;v.playsInline=true;v.preload='metadata';v.dataset.vk='yt:'+id;
 v.src=src||BASE+'/v/'+f.rel.split('/').map(encodeURIComponent).join('/');
 const ab=getComputedStyle(box).position!=='static';
 v.style.cssText=ab?'position:absolute;inset:0;width:100%;height:100%;background:#000':'display:block;width:100%;aspect-ratio:16/9;background:#000';
 box.replaceChild(v,fr)};
const aviso=(fr,txt)=>{const box=fr.parentElement;if(!box||box.querySelector('.hd-av'))return;const d=document.createElement('div');d.className='hd-av';
 d.style.cssText='position:absolute;left:0;right:0;bottom:0;padding:8px 12px;font-size:13px;background:rgba(0,0,0,.75);color:#fff;z-index:2';d.textContent=txt;box.appendChild(d)};
const semNet=()=>{if(navigator.onLine===false)return Promise.resolve(true);const ct=new AbortController(),to=setTimeout(()=>ct.abort(),3500);
 return fetch('https://www.youtube-nocookie.com/favicon.ico',{mode:'no-cors',cache:'no-store',signal:ct.signal}).then(()=>false,()=>true).then(x=>{clearTimeout(to);return x})};
const trata=fr=>{if(fr.dataset.hdOk)return;fr.dataset.hdOk='1';const id=idDe(fr);if(!id||!window.__aulaInfo)return;
 const info=window.__aulaInfo('yt:'+id);if(!info&&!window.AULAS_INST)return;
 semNet().then(async sem=>{if(!sem||!fr.isConnected)return;const bx=window.__bxUrl&&await window.__bxUrl(id).catch(()=>null);if(bx){if(fr.isConnected)troca(fr,null,id,bx);return}
  const idx=await carrega();if(!fr.isConnected)return;const f=idx&&achaId(idx,id,info);
  if(f)troca(fr,f,id);else if(!tocando(fr))aviso(fr,idx?'Sem internet e esta aula não está no HD.':'Sem internet e o servidor do HD não está ligado neste PC.')})};
const varre=n=>{if(n.nodeType!==1)return;if(n.tagName==='IFRAME'&&/youtube-nocookie\.com\/embed\//.test(n.src||''))trata(n);else if(n.querySelectorAll)n.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach(trata)};
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(varre)}).observe(document.documentElement,{childList:true,subtree:true});
/* caiu a internet: o que já carregou continua tocando; só troca pelo HD quando o vídeo parar de verdade */
let esperaOff=null;const semRede=()=>{clearTimeout(esperaOff);if(navigator.onLine!==false)return;document.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach(fr=>{if(tocando(fr)){esperaOff=setTimeout(semRede,3000);return}delete fr.dataset.hdOk;trata(fr)})};
window.addEventListener('offline',()=>{esperaOff=setTimeout(semRede,8000)});
})();
}catch(e){__falha('local',e)}

try{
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
   return pinta(bar,id,'erro',ios?'No iPhone ainda não dá para baixar.':'O PC não respondeu.')}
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
 if(st==='nada')h=`<button class="b" type="button" data-a="baixa">⬇️ Baixar</button>`;
 else if(st==='busca')h=`<span class="bx-st">Procurando a aula…</span>`;
 else if(st==='pc'){const p=Math.floor(x.pct||0),fs={comecando:'O PC está começando a baixar do YouTube…',atualizando:'O PC está atualizando o baixador…',juntando:'O PC está juntando vídeo e áudio…'};h=`<span class="bx-st">${fs[x.fase]||'O PC está baixando do YouTube…'} <b>${x.fase==='baixando'?p+'%':''}</b></span><progress max="100" value="${p}"></progress><button class="b" type="button" data-a="cancela">Cancelar</button>`}
 else if(st==='baixando'){const p=x.tot?Math.floor(x.n/x.tot*100):0;h=`<span class="bx-st">${x.txt||'Baixando…'} <b>${x.tot?p+'%':mb(x.n)}</b>${x.tot?' ('+mb(x.n)+' de '+mb(x.tot)+')':''}</span><progress max="100" value="${p}"></progress><button class="b" type="button" data-a="cancela">Cancelar</button>`}
 else if(st==='ok')h=`<span class="bx-st">✅ <b>Baixada</b></span><button class="b" type="button" data-a="salva">💾 Salvar como</button><button class="b" type="button" data-a="apaga">🗑️ Apagar</button>`;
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
}catch(e){__falha('baixar',e)}

try{
/* Lista de aulas: tocar em qualquer lugar da linha abre a aula, como nas plataformas de curso */
document.addEventListener('click',e=>{const l=e.target.closest('.aula');if(!l||l.classList.contains('fora'))return;
 if(e.target.closest('button,a,input,label,select,textarea'))return;
 const b=l.querySelector('.aula-a > .b');if(b)b.click()});
}catch(e){__falha('linha_aula',e)}

try{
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
}catch(e){__falha('sync',e)}

try{
/* Layout mais simples:
   - painel: só o essencial; números e gráfico guardados em "Meus números"
   - Ferramentas: lista fácil de ler (ícone + nome), que se esconde com ☰
   - computador: o menu lateral se esconde com ☰ e o site lembra a escolha */
(function(){
const ler=(k,p)=>{try{const v=localStorage.getItem(k);return v==null?p:v==='1'}catch(e){return p}};
const gravar=(k,v)=>{try{localStorage.setItem(k,v?'1':'0')}catch(e){}};
let liga=true,ferAberto=ler('fer_aberto',true),menuAberto=ler('menu_aberto',true);
window.__painelSimples=v=>{gravar('painel_simples',v);liga=v;try{render()}catch(e){location.reload()}};

const css=document.createElement('style');css.textContent=`
/* ---------- painel simples ---------- */
body.simples #app > .hero > p{display:none}
body.simples #app > .hero .bar{display:flex;flex-wrap:wrap;gap:8px}
body.simples #app > .hero .bar::-webkit-scrollbar{display:none}
body.simples #app > .hero .bar > *{flex:0 0 auto}
body.simples details.mais{margin:14px 0 0}
body.simples details.mais > summary{display:flex;align-items:center;gap:10px;cursor:pointer;padding:13px 16px;background:var(--card);border:1px solid var(--line);border-radius:var(--r,14px);font-weight:650;list-style:none}
body.simples details.mais > summary::-webkit-details-marker{display:none}
body.simples details.mais > summary::after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid var(--mut);border-bottom:2px solid var(--mut);transform:rotate(45deg) translateY(-2px);transition:transform .15s}
body.simples details.mais[open] > summary::after{transform:rotate(-135deg) translateY(-2px)}
body.simples details.mais[open] > summary{margin-bottom:12px}

/* ---------- Ferramentas: cabeçalho com ☰ e lista legível ---------- */
.fer-tg{display:flex;align-items:center;gap:12px;width:100%;margin:26px 0 10px;padding:0;border:0;background:none;color:var(--ink);font:700 19px/1.2 var(--ui);cursor:pointer;text-align:left}
.fer-tg .tres{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:10px;background:var(--card);border:1px solid var(--line);font-size:18px;line-height:1}
.fer-tg .est{margin-left:auto;font:600 13px/1 var(--ui);color:var(--mut)}
.fer-tg:focus-visible{outline:3px solid var(--gold,#c9973a);outline-offset:3px;border-radius:10px}
body.simples .at-wrap.fechado{display:none}
body.simples #app .at-wrap{display:block;background:var(--card);border:1px solid var(--line);border-radius:var(--r,14px);padding:14px 14px 6px;grid-template-columns:none}
body.simples #app .at-wrap .atalhos{display:block;margin:0 0 12px}
body.simples #app .at-wrap .atalhos h3{display:block;font:650 13px/1.2 var(--ui);color:var(--mut);margin:4px 6px 6px}
body.simples #app .at-wrap .at-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:2px 10px}
body.simples #app .at-wrap .at{display:flex;flex-direction:row;align-items:center;gap:12px;text-align:left;width:100%;min-height:48px;padding:7px 8px;border:0;border-radius:10px;background:none;box-shadow:none;color:var(--ink);cursor:pointer}
body.simples #app .at-wrap .at:hover{background:var(--acc2)}
body.simples #app .at-wrap .at:focus-visible{outline:3px solid var(--gold,#c9973a);outline-offset:1px}
body.simples #app .at-wrap .at .ic{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:var(--acc2);font-size:19px;margin:0}
body.simples #app .at-wrap .at .nm{font:600 15px/1.3 var(--ui);color:var(--ink);display:block;-webkit-line-clamp:unset;overflow:visible}
body.simples #app .at-wrap .at .ds{display:none}
@media(max-width:760px){
 body.simples #app .at-wrap{padding:10px 8px 2px}
 body.simples #app .at-wrap .at-grid{grid-template-columns:1fr 1fr;gap:2px 6px}
 body.simples #app .at-wrap .at{gap:9px;padding:7px 6px}
 body.simples #app .at-wrap .at .ic{width:34px;height:34px;font-size:18px}
 body.simples #app .at-wrap .at .nm{font-size:14px}
}

/* ---------- computador: ☰ esconde o menu lateral ---------- */
#menuTg,#menuAbre{display:none}
@media(min-width:761px){
 aside .logo{font-size:17px;font-stretch:110%}
 aside .logo #menuTg{display:grid;place-items:center;order:9;margin-left:auto;flex:none;width:32px;height:32px;padding:0;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#fff;font:400 17px/1 var(--ui);cursor:pointer}
 aside .logo #menuTg:hover{background:rgba(255,255,255,.16)}
 #menuTg:focus-visible,#menuAbre:focus-visible{outline:3px solid var(--gold,#c9973a);outline-offset:2px}
 body.menu-fechado aside#side{display:none}
 body.menu-fechado #menuAbre{display:grid;place-items:center;position:fixed;z-index:90;left:16px;top:16px;width:40px;height:40px;padding:0;border:0;border-radius:11px;background:var(--side);color:#fff;font:400 19px/1 var(--ui);box-shadow:0 2px 10px rgba(0,0,0,.18);cursor:pointer}
 body.menu-fechado main#app{padding-left:76px}
}
/* ---------- player (sala de aula) ---------- */
body.na-sala #app > .bar{display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px}
body.na-sala #app > .bar > button:first-child{min-width:0;max-width:calc(100% - 110px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.na-sala #app > .bar .sala-tg{flex:none;white-space:nowrap}
body.na-sala h1.sala-t{font-size:21px;line-height:1.3;margin:14px 0 10px}
body.na-sala .sala-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding:0 0 12px}
body.na-sala .sala-bar > span{order:1;display:flex;gap:8px}
body.na-sala .sala-bar label.aula-v{order:2;margin-left:auto;display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);font-weight:650;font-size:14px;cursor:pointer}
body.na-sala .sala-bar label.aula-v:has(input:checked){background:var(--okb);border-color:var(--ok);color:var(--ok)}
body.na-sala .sala-bar label.aula-v input{width:18px;height:18px;margin:0;accent-color:var(--ok)}
body.na-sala .sala-bar > a{order:3;flex-basis:100%;font-size:12.5px;color:var(--mut)}
@media(min-width:761px){body.na-sala main#app{max-width:1460px}}
@media(max-width:760px){
 body.na-sala h1.sala-t{font-size:18px;margin:12px 0 8px}
 body.na-sala .sala-bar > span{flex:1 1 100%}
 body.na-sala .sala-bar > span .b{flex:1}
 body.na-sala .sala-bar label.aula-v{order:0;margin-left:0}
 body.na-sala .sala-v{margin:0 -14px;border-radius:0}
}
.troca-painel{display:block;width:max-content;margin:20px auto 6px;font-size:13px;color:var(--mut)}`;
document.head.appendChild(css);

/* botão ☰ do menu lateral (computador): um dentro do menu para esconder, outro fixo para mostrar de volta */
const naSala=()=>document.body.classList.contains('na-sala');
const fechado=()=>naSala()?!document.body.classList.contains('sala-menu'):!menuAberto;
const trocaMenu=()=>{if(naSala())document.body.classList.toggle('sala-menu');else{menuAberto=!menuAberto;gravar('menu_aberto',menuAberto)}pintaMenu();const f=document.getElementById(fechado()?'menuAbre':'menuTg');if(f)f.focus()};
const pintaMenu=()=>{document.body.classList.toggle('menu-fechado',fechado());
 let ab=document.getElementById('menuAbre');
 if(!ab){ab=document.createElement('button');ab.id='menuAbre';ab.type='button';ab.textContent='☰';ab.title='Mostrar o menu';ab.setAttribute('aria-label','Mostrar o menu');ab.onclick=trocaMenu;document.body.appendChild(ab)}
 const logo=document.querySelector('aside#side .logo');
 if(logo&&!logo.querySelector('#menuTg')){const b=document.createElement('button');b.id='menuTg';b.type='button';b.textContent='☰';b.title='Esconder o menu';b.setAttribute('aria-label','Esconder o menu');b.onclick=trocaMenu;logo.appendChild(b)}};
const side=document.getElementById('side');if(side)new MutationObserver(pintaMenu).observe(side,{childList:true});

window.__ferTg=()=>{ferAberto=!ferAberto;gravar('fer_aberto',ferAberto);const w=document.querySelector('#app > .at-wrap'),t=document.querySelector('.fer-tg');
 if(w)w.classList.toggle('fechado',!ferAberto);if(t){t.setAttribute('aria-expanded',ferAberto?'true':'false');const e=t.querySelector('.est');if(e)e.textContent=ferAberto?'esconder':'mostrar'}};

const curto=n=>n.replace(/^\s*\d{4}-\d{4}\s*·\s*/,'').replace(/^INICIANTES\s*-\s*/i,'').replace(/^CACD Pílulas\s*·\s*/i,'');
const sala=()=>{const na=!!document.querySelector('#app .sala');document.body.classList.toggle('na-sala',na);if(!na){document.body.classList.remove('sala-menu');return}
 const bb=document.querySelector('#app > .bar > button:first-child');if(bb&&!bb.dataset.curto){bb.dataset.curto='1';const t=bb.textContent.replace(/^‹\s*/,'');bb.title=t;bb.textContent='‹ '+curto(t)}
 const tg=document.getElementById('salaTg');if(tg&&!tg.dataset.txt){tg.dataset.txt='1';tg.textContent='☰ Aulas'}};
/* nomes de curso sem o prefixo longo ("2026-2027 · INICIANTES - ") em todas as telas */
const PREF=/\b20\d\d-20\d\d\s*·\s*INICIANTES\s*-\s*|CACD Pílulas\s*·\s*/g;
const COMNOME=new Set(['inicio','aulas','aovivo','materiais','horas','inst','slmb','lista']);let ultNo=null,ultN=-1;
const limpaNomes=()=>{const app=document.getElementById('app');if(!app||typeof page==='undefined'||!COMNOME.has(page))return;
 if(app.lastElementChild===ultNo&&app.childElementCount===ultN)return;ultNo=app.lastElementChild;ultN=app.childElementCount;const w=document.createTreeWalker(app,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){if(PREF.test(n.nodeValue)){PREF.lastIndex=0;n.nodeValue=n.nodeValue.replace(PREF,'')}PREF.lastIndex=0}};
const arruma=()=>{sala();pintaMenu();try{limpaNomes()}catch(e){}document.body.classList.toggle('simples',liga);const app=document.getElementById('app');if(!app)return;
 const hero=app.querySelector(':scope > .hero');if(!hero||page!=='inicio')return; /* só no painel */
 if(!liga)return;
 if(app.querySelector('details.mais'))return;
 const grid=app.querySelector(':scope > .grid'),g2=app.querySelector(':scope > .g2'),foco=g2&&g2.querySelector('.foco-mat');
 if(foco)hero.insertAdjacentElement('afterend',foco);
 const d=document.createElement('details');d.className='mais';d.open=true;d.innerHTML='<summary>📊 Meus números e gráfico</summary>';
 if(grid)d.appendChild(grid);if(g2)d.appendChild(g2);
 app.appendChild(d)};
const r=window.render;if(typeof r==='function')window.render=function(){const x=r.apply(this,arguments);try{arruma()}catch(e){}return x};
new MutationObserver(()=>{try{arruma()}catch(e){}}).observe(document.getElementById('app')||document.body,{childList:true,subtree:false});
if(document.body)arruma();else document.addEventListener('DOMContentLoaded',arruma);
})();
}catch(e){__falha('simples',e)}

try{
/* Fontes oficiais: tratados, leis, casos e livros públicos, só com o link do original. Aparece na página Documentos */
(function(){
const D=[["Direito Internacional",[["Carta da ONU, texto integral (em inglês)","https://www.un.org/en/about-us/un-charter/full-text"],["Estatuto da Corte Internacional de Justiça","https://www.icj-cij.org/statute"],["Viena 1969: Direito dos Tratados","https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d7030.htm"],["Viena 1961: Relações Diplomáticas","https://www.planalto.gov.br/ccivil_03/decreto/antigos/d56435.htm"],["Viena 1963: Relações Consulares","https://www.planalto.gov.br/ccivil_03/decreto/d61078.htm"],["Estatuto de Roma (TPI)","https://www.planalto.gov.br/ccivil_03/decreto/2002/d4388.htm"],["Convenções de Genebra de 1949","https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D42121.htm"],["Protocolos Adicionais I e II às Convenções de Genebra","https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/D0849.htm"],["Responsabilidade internacional dos Estados, CDI 2001","https://legal.un.org/ilc/texts/instruments/english/draft_articles/9_6_2001.pdf"],["Costume internacional, CDI 2018","https://legal.un.org/ilc/texts/instruments/english/draft_articles/1_13_2018.pdf"],["Jus cogens, CDI 2022","https://legal.un.org/ilc/texts/instruments/english/draft_articles/1_14_2022.pdf"],["Mar territorial, zona contígua e ZEE","https://www.planalto.gov.br/ccivil_03/leis/l8617.htm"],["Convenção de Palermo: crime organizado","https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/decreto/d5015.htm"],["Convenção de Mérida: corrupção","https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/decreto/d5687.htm"],["Convenção de Budapeste: crime cibernético","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/D11491.htm"],["Tratado sobre o Comércio de Armas","https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/d11173.htm"]]],["Casos da Corte de Haia",[["Admissão de Estados na ONU (1948)","https://www.icj-cij.org/case/3"],["Reparação de danos à ONU (1949)","https://www.icj-cij.org/case/4"],["Pescarias: Reino Unido e Noruega (1951)","https://www.icj-cij.org/case/5"],["Asilo: Colômbia e Peru (1950)","https://www.icj-cij.org/case/7"],["Reservas à Convenção do Genocídio (1951)","https://www.icj-cij.org/case/12"],["Certas despesas da ONU (1962)","https://www.icj-cij.org/case/49"],["Barcelona Traction (1970)","https://www.icj-cij.org/case/50"],["Plataforma continental do Mar do Norte (1969)","https://www.icj-cij.org/case/51"],["Namíbia (1971)","https://www.icj-cij.org/case/53"],["Testes nucleares (1974)","https://www.icj-cij.org/case/58"],["Saara Ocidental (1975)","https://www.icj-cij.org/case/61"],["Reféns em Teerã (1980)","https://www.icj-cij.org/case/64"],["Nicarágua contra Estados Unidos (1986)","https://www.icj-cij.org/case/70"],["Timor Leste (1995)","https://www.icj-cij.org/case/84"],["Genocídio: Bósnia (2007)","https://www.icj-cij.org/case/91"],["Gabčíkovo-Nagymaros (1997)","https://www.icj-cij.org/case/92"],["Armas nucleares (1996)","https://www.icj-cij.org/case/95"],["LaGrand (2001)","https://www.icj-cij.org/case/104"],["Mandado de prisão: Congo e Bélgica (2002)","https://www.icj-cij.org/case/121"],["Muro na Palestina (2004)","https://www.icj-cij.org/case/131"],["Kosovo (2010)","https://www.icj-cij.org/case/141"],["Imunidades do Estado: Alemanha e Itália (2012)","https://www.icj-cij.org/case/143"],["Obrigação de julgar ou extraditar: Bélgica e Senegal (2012)","https://www.icj-cij.org/case/144"],["Honduras contra Brasil (2009)","https://www.icj-cij.org/case/147"],["Chagos (2019)","https://www.icj-cij.org/case/169"],["Genocídio: Gâmbia e Mianmar","https://www.icj-cij.org/case/178"],["Mudança do clima (2025)","https://www.icj-cij.org/case/187"]]],["Direitos Humanos",[["Pacto de Direitos Civis e Políticos","https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/d0592.htm"],["Pacto de Direitos Econômicos, Sociais e Culturais","https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/d0591.htm"],["Convenção Americana (Pacto de San José)","https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm"],["Protocolo de San Salvador","https://www.planalto.gov.br/ccivil_03/decreto/d3321.htm"],["Convenção de Belém do Pará: violência contra a mulher","https://www.planalto.gov.br/ccivil_03/decreto/1996/d1973.htm"],["CEDAW: discriminação contra a mulher","https://www.planalto.gov.br/ccivil_03/decreto/2002/d4377.htm"],["Discriminação racial (ONU, 1965)","https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D65810.html"],["Convenção Interamericana contra o Racismo","https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/D10932.htm"],["Convenção contra a Tortura","https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/d0040.htm"],["Desaparecimento forçado","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/decreto/d8767.htm"],["Estatuto dos Refugiados (1951)","https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/d50215.htm"],["Protocolo dos Refugiados (1967)","https://www.planalto.gov.br/ccivil_03/decreto/1970-1979/d70946.htm"],["Lei brasileira de refúgio","https://www.planalto.gov.br/ccivil_03/leis/l9474.htm"],["Lei de Migração","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13445.htm"],["Estatuto dos Apátridas (1954)","https://www.planalto.gov.br/ccivil_03/decreto/2002/d4246.htm"],["Corte Interamericana: Ximenes Lopes","https://www.corteidh.or.cr/docs/casos/articulos/seriec_149_por.pdf"],["Corte Interamericana: Fazenda Brasil Verde","https://www.corteidh.or.cr/docs/casos/articulos/seriec_318_por.pdf"],["Corte Interamericana: Favela Nova Brasília","https://www.corteidh.or.cr/docs/casos/articulos/seriec_333_por.pdf"],["Corte Interamericana: Povo Xucuru","https://www.corteidh.or.cr/docs/casos/articulos/seriec_346_por.pdf"],["Corte Interamericana: Herzog","https://www.corteidh.or.cr/docs/casos/articulos/seriec_353_por.pdf"]]],["Direito Interno",[["Constituição de 1988","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"],["Tratados com força de emenda constitucional","https://www.planalto.gov.br/ccivil_03/constituicao/quadro_dec.htm"],["Emenda 45: tratados de direitos humanos e reforma do Judiciário","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc45.htm"],["Emenda 131: perda da nacionalidade","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc131.htm"],["Lei da ADI e da ADC","https://www.planalto.gov.br/ccivil_03/leis/l9868.htm"],["Lei da ADPF","https://www.planalto.gov.br/ccivil_03/leis/l9882.htm"],["Crimes de responsabilidade","https://www.planalto.gov.br/ccivil_03/leis/l1079.htm"],["Forças Armadas: organização e emprego","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp97.htm"],["Faixa de fronteira","https://www.planalto.gov.br/ccivil_03/leis/l6634.htm"]]],["História do Brasil",[["Constituição de 1824","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao24.htm"],["Lei Feijó: africanos livres (1831)","https://www.planalto.gov.br/ccivil_03/leis/lim/lim-7-11-1831.htm"],["Ato Adicional (1834)","https://www.planalto.gov.br/ccivil_03/leis/lim/lim16.htm"],["Interpretação do Ato Adicional (1840)","https://www.planalto.gov.br/ccivil_03/leis/lim/lim105.htm"],["Lei Eusébio de Queirós (1850)","https://www.planalto.gov.br/ccivil_03/leis/lim/lim581.htm"],["Lei de Terras (1850)","https://www.planalto.gov.br/ccivil_03/leis/l0601-1850.htm"],["Lei do Ventre Livre (1871)","https://www.planalto.gov.br/ccivil_03/leis/lim/lim2040.htm"],["Lei dos Sexagenários (1885)","https://www.planalto.gov.br/ccivil_03/leis/lim/lim3270.htm"],["Lei Áurea (1888)","https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm"],["Constituição de 1891","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao91.htm"],["Tratado de Petrópolis: Acre (1904)","https://www.planalto.gov.br/ccivil_03/decreto/1900-1909/d05161.html"],["Governo Provisório de Vargas (1930)","https://www.planalto.gov.br/ccivil_03/decreto/1930-1949/d19398.htm"],["Código Eleitoral (1932)","https://www.planalto.gov.br/ccivil_03/decreto/1930-1949/d21076.htm"],["Constituição de 1934","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao34.htm"],["CLT (1943)","https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm"],["Constituição de 1946","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao46.htm"],["Criação da Petrobras (1953)","https://www.planalto.gov.br/ccivil_03/leis/l2004.htm"],["Emenda do parlamentarismo (1961)","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc_anterior1988/emc04-61.htm"],["AI-1 (1964)","https://www.planalto.gov.br/ccivil_03/ait/ait-01-64.htm"],["AI-2 (1965)","https://www.planalto.gov.br/ccivil_03/ait/ait-02-65.htm"],["Constituição de 1967","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao67.htm"],["AI-5 (1968)","https://www.planalto.gov.br/ccivil_03/ait/ait-05-68.htm"],["Lei de Anistia (1979)","https://www.planalto.gov.br/ccivil_03/leis/l6683.htm"],["Livro FUNAG: As fronteiras do Brasil","https://funag.gov.br/biblioteca-nova/produto/loc_pdf/401/1/fronteiras_do_brasil_as"],["Livro FUNAG: Navegantes, bandeirantes, diplomatas","https://funag.gov.br/biblioteca-nova/produto/1-39-navegantes_bandeirantes_diplomatas_um_ensaio_sobre_a_formacao_das_fronteiras_do_brasil"]]],["História Mundial",[["Doutrina Monroe (1823)","https://avalon.law.yale.edu/19th_century/monroe.asp"],["Tratado de Guadalupe Hidalgo (1848)","https://avalon.law.yale.edu/19th_century/guadhida.asp"],["Proclamação de Emancipação (1863)","https://avalon.law.yale.edu/19th_century/emancipa.asp"],["Catorze Pontos de Wilson (1918)","https://avalon.law.yale.edu/20th_century/wilson14.asp"],["Tratado de Versalhes (1919)","https://avalon.law.yale.edu/subject_menus/versailles_menu.asp"],["Pacto da Liga das Nações (1919)","https://avalon.law.yale.edu/20th_century/leagcov.asp"],["Locarno (1925)","https://avalon.law.yale.edu/20th_century/locarno_001.asp"],["Pacto Briand-Kellogg (1928)","https://avalon.law.yale.edu/20th_century/kbpact.asp"],["Acordo de Munique (1938)","https://avalon.law.yale.edu/imt/munich1.asp"],["Pacto germano-soviético (1939)","https://avalon.law.yale.edu/20th_century/nonagres.asp"],["Carta do Atlântico (1941)","https://avalon.law.yale.edu/wwii/atlantic.asp"],["Conferência de Teerã (1943)","https://avalon.law.yale.edu/wwii/tehran.asp"],["Conferência de Ialta (1945)","https://avalon.law.yale.edu/wwii/yalta.asp"],["Conferência de Potsdam (1945)","https://avalon.law.yale.edu/20th_century/decade17.asp"],["Estatuto do Tribunal de Nuremberg (1945)","https://avalon.law.yale.edu/imt/imtconst.asp"],["Doutrina Truman (1947)","https://avalon.law.yale.edu/20th_century/trudoc.asp"],["Tratado do Atlântico Norte: OTAN (1949)","https://avalon.law.yale.edu/20th_century/nato.asp"],["Independência dos povos coloniais (ONU, 1960)","https://legal.un.org/avl/ha/dicc/dicc.html"],["Nova Ordem Econômica Internacional (ONU, 1974)","https://legal.un.org/avl/ha/ga_3201/ga_3201.html"]]],["Política Internacional",[["TIAR (1947)","https://avalon.law.yale.edu/20th_century/decad061.asp"],["Carta da OEA (1948)","https://avalon.law.yale.edu/20th_century/decad062.asp"],["Carta Democrática Interamericana (2001)","https://www.oas.org/es/democratic-charter/"],["Tratado de Assunção: Mercosul","https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/d0350.htm"],["Protocolo de Ouro Preto","https://www.planalto.gov.br/ccivil_03/decreto/d1901.htm"],["Protocolo de Olivos","https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/decreto/d4982.htm"],["Tratado de Tlatelolco","https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/d1246.htm"],["Tratado de Não Proliferação Nuclear (TNP)","https://www.planalto.gov.br/ccivil_03/decreto/d2864.htm"],["Resolução 242 do Conselho de Segurança","https://avalon.law.yale.edu/20th_century/un242.asp"],["Pacto para o Futuro (ONU, 2024)","https://www.un.org/sites/un2.un.org/files/sotf-pact_for_the_future_adopted.pdf"],["Membros atuais do Conselho de Segurança","https://www.un.org/securitycouncil/content/current-members"],["Livro FUNAG: O Conselho de Segurança","https://funag.gov.br/loja/download/1075-conselho%20-seguranca-das-nacoes-unidas.pdf"],["Livro FUNAG: Política Externa Independente","https://funag.gov.br/loja/download/839-PolItica_Externa_Independente.pdf"],["Livro FUNAG: A integração Brasil-Argentina","https://funag.gov.br/loja/download/683-integracao_brasil_argentina.pdf"],["Livro FUNAG: Vinte anos de crise","https://funag.gov.br/biblioteca-nova/produto/1-1005-vinte_anos_de_crise_1919_1939"],["Livro FUNAG: A política entre as nações","https://funag.gov.br/biblioteca-nova/produto/1-986-politica_entre_as_nacoes_a"]]],["Economia",[["Acordos da OMC (Rodada Uruguai)","https://www.planalto.gov.br/ccivil_03/decreto/antigos/d1355.htm"],["GATT de 1947","https://www.wto.org/english/docs_e/legal_e/gatt47_e.htm"],["OMC: algodão, Brasil e Estados Unidos","https://www.wto.org/english/tratop_e/dispu_e/cases_e/ds267_e.htm"],["OMC: aeronaves, Canadá contra Brasil","https://www.wto.org/english/tratop_e/dispu_e/cases_e/ds46_e.htm"],["OMC: aeronaves, Brasil contra Canadá","https://www.wto.org/english/tratop_e/dispu_e/cases_e/ds70_e.htm"],["Plano Real","https://www.planalto.gov.br/ccivil_03/leis/l9069.htm"],["Metas de inflação","https://www.planalto.gov.br/ccivil_03/decreto/d3088.htm"],["Autonomia do Banco Central","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp179.htm"],["Lei de Responsabilidade Fiscal","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm"],["Arcabouço fiscal","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp200.htm"],["Reforma tributária: Emenda 132","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm"],["Lei da Reciprocidade Econômica","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15122.htm"],["Lei do câmbio","https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14286.htm"],["Defesa da concorrência","https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12529.htm"],["Mercado de carbono","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l15042.htm"]]],["Geografia",[["Convenção do Clima","https://www.planalto.gov.br/ccivil_03/decreto/d2652.htm"],["Acordo de Paris","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9073.htm"],["Código Florestal","https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm"],["Unidades de conservação (SNUC)","https://www.planalto.gov.br/ccivil_03/leis/l9985.htm"],["Aquífero Guarani","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d11893.htm"],["Bioeconomia","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d12044.htm"],["Estatuto da Metrópole","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13089.htm"],["Lei do Petróleo","https://www.planalto.gov.br/ccivil_03/leis/l9478.htm"],["Partilha do pré-sal","https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12351.htm"],["Hidrogênio de baixo carbono","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14948.htm"],["Livro FUNAG: Estocolmo, Rio, Joanesburgo","https://funag.gov.br/loja/download/903-Estocolmo_Rio_Joanesburgo.pdf"]]]];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nk=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let q='',m='';window.__fofD=D;
const st=document.createElement('style');st.textContent=`.fof{margin-top:34px}.fof-f{display:flex;gap:8px;margin:10px 0 14px}.fof-f select,.fof-f input{flex:1 1 0;min-width:0;width:100%;font-size:16px;min-height:44px;padding:9px 10px;border-radius:10px}
.fof h3{margin:20px 0 4px;font-size:16px}.fof h3 small{color:var(--mut);font-weight:500}
.fof ul{list-style:none;margin:0;padding:0;columns:2;column-gap:28px}.fof li{break-inside:avoid;border-bottom:1px solid var(--line)}
.fof li a{display:flex;align-items:center;min-height:44px;padding:6px 2px;color:var(--ink);text-decoration:none;line-height:1.35}.fof li a:hover{color:var(--acc);background:var(--hov)}.fof li a:focus-visible{outline:3px solid var(--acc);outline-offset:-3px}
@media(max-width:760px){.fof ul{columns:1}}@media(max-width:430px){.fof-f{flex-wrap:wrap}.fof-f>*{flex-basis:100%!important}}`;document.head.appendChild(st);
const TUDO=D.flatMap(([t,l])=>l.map(x=>(x.t=t,x))),TXF=x=>x[0]+' '+x.t;
function lista(){const n=__fz.acha(TUDO,TXF,q);let h='';D.forEach(([t,l],i)=>{if(m!==''&&+m!==i)return;const r=l.filter(x=>!n||n.m.has(x));
 if(r.length)h+=`<h3>${t} <small>${r.length}</small></h3><ul>${r.map(x=>`<li><a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a></li>`).join('')}</ul>`});
 return h||'<p class="sub">Nada encontrado.</p>'}
const pinta=()=>{const e=document.getElementById('fofL');if(e)e.innerHTML=lista()};
window.__fofQ=v=>{q=v;pinta()};window.__fofM=v=>{m=v;pinta()};
window.__fontesOf=()=>`<section class="fof"><h2>Fontes oficiais</h2><div class="fof-f"><input type="search" placeholder="Buscar tratado, lei ou caso" aria-label="Buscar fonte oficial" autocomplete="off" value="${esc(q)}" oninput="__fofQ(this.value)"><select aria-label="Matéria" onchange="__fofM(this.value)"><option value="">Todas as matérias</option>${D.map((d,i)=>`<option value="${i}"${String(i)===m?' selected':''}>${d[0]}</option>`).join('')}</select></div><div id="fofL">${lista()}</div></section>`;
})();
}catch(e){__falha('fontes_of',e)}

try{
/* Documentos de referência (texto oficial), com leitura feita para o celular */
(function(){
window.DOCS=window.DOCS||[];
const X=window.EXTRA=window.EXTRA||{};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nk=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
let DA=null,DQ='';
const css=document.createElement('style');css.textContent=`
.doc-lista{display:grid;gap:12px}.doc-lista .card{text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:4px;font:inherit;color:inherit;-webkit-appearance:none;appearance:none}
.doc-top{position:-webkit-sticky;position:sticky;top:var(--doc-t,0px);z-index:20;background:var(--bg);margin:0 -14px;padding:8px 14px;display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line,rgba(127,127,127,.25))}
.doc-top select,.doc-top input{flex:1 1 0;min-width:0;width:100%;font-size:16px;padding:9px 10px;border-radius:10px;-webkit-appearance:none;appearance:none}
.doc-top select{background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 16px) 50%,calc(100% - 11px) 50%;background-size:5px 5px;background-repeat:no-repeat;padding-right:28px;text-overflow:ellipsis}
.doc-fs{flex:none;display:flex;gap:4px}.doc-fs button{min-width:40px;padding:8px 0;font-size:15px}
.doc-prog{position:absolute;left:0;bottom:-1px;height:2px;background:var(--acc,#2a7);width:0}
.doc-ler{max-width:68ch;margin:0 auto;font-size:var(--doc-fs,18px);line-height:1.7;-webkit-text-size-adjust:100%;text-size-adjust:100%;overflow-wrap:break-word;word-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}
.doc-ler h2{font-size:1.12em;line-height:1.3;margin:1.8em 0 .4em;scroll-margin-top:calc(var(--doc-t,0px) + 70px)}.doc-ler h2 small{display:block;font-size:.72em;font-weight:500;opacity:.7}
.doc-ler h3{font-size:.82em;margin:1.4em 0 .2em;opacity:.75;font-weight:600}
.doc-art{margin:0 0 1.1em;scroll-margin-top:calc(var(--doc-t,0px) + 70px)}.doc-art b{display:block;font-size:.85em;margin-bottom:.15em}
.doc-art p{margin:0 0 .45em}.doc-pre{font-style:italic}
.doc-sub{opacity:.75;font-size:15px}
.doc-topo{position:fixed;right:calc(14px + env(safe-area-inset-right));bottom:calc(var(--doc-b,0px) + 16px);z-index:30;border-radius:50% !important;width:48px !important;height:48px !important;min-height:0 !important;padding:0 !important;font-size:20px;box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:opacity .2s}
.doc-topo.on{opacity:1;pointer-events:auto}
.doc-ler mark{background:#f5d76e;color:#111;border-radius:3px;padding:0 2px}
@media(max-width:430px){.doc-top{flex-wrap:wrap}.doc-top input{flex-basis:100%;order:3}}
@media(max-width:760px){.doc-ler{font-size:var(--doc-fs,17.5px);line-height:1.72;padding:0 env(safe-area-inset-right) 0 env(safe-area-inset-left)}}`;document.head.appendChild(css);
const ps=x=>x.split('\n').map(p=>`<p>${p}</p>`).join('');
const AC={a:'aáàâã',e:'eéê',i:'ií',o:'oóôõ',u:'uúü',c:'cç'},hl=(h,ws)=>{if(!ws||!ws.length)return h;const r=new RegExp('('+ws.map(w=>w.replace(/[^a-z0-9]/g,'').replace(/[aeiouc]/g,c=>'['+AC[c]+']')).filter(Boolean).join('|')+')','gi');return h.replace(/>([^<]+)</g,(m,t)=>'>'+t.replace(r,'<mark>$1</mark>')+'<')};
const TXD=x=>x.x;const ARTS=new WeakMap();
function corpo(d){let A=ARTS.get(d);if(!A)ARTS.set(d,A=d.caps.flatMap(c=>c.a));const q=DQ.trim(),num=/^(art(igo)?\.?\s*)?(\d{1,3})$/i.exec(q);
 const ac=q&&!num?__fz.acha(A,TXD,q):null;let h='',n=0;
 if(!q)h+=`<h2 id="dc-pre">Preâmbulo</h2><p class="doc-pre">${esc(d.pre)}</p>`;
 d.caps.forEach(c=>{let a='';c.a.forEach(x=>{const ok=!q||(num?x.n==+num[3]:!ac||ac.m.has(x));if(!ok)return;n++;
   a+=(x.s&&!q?`<h3>${esc(x.s)}</h3>`:'')+`<div class="doc-art" id="dc-a${x.n}"><b>Artigo ${x.n}</b>${hl(ps(esc(x.x)),ac&&ac.ws)}</div>`});
  if(a)h+=`<h2 id="dc-c${c.c}"><small>Capítulo ${c.c}</small>${esc(c.t)}</h2>`+a});
 if(q&&!n)h='<p class="sub">Nenhum artigo encontrado.</p>';
 if(q&&n)h=`<p class="doc-sub">${n} artigo${n>1?'s':''} encontrado${n>1?'s':''}</p>`+h;
 return h}
const FS='itinerario_docfs',lsg=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lss=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function ajusta(){const r=document.documentElement,tp=document.getElementById('topo'),ab=document.getElementById('abas');
 const vis=e=>e&&getComputedStyle(e).display!=='none';
 r.style.setProperty('--doc-t',(vis(tp)?tp.getBoundingClientRect().height:0)+'px');
 r.style.setProperty('--doc-b',(vis(ab)?Math.max(0,Math.round(innerHeight-ab.getBoundingClientRect().top)):0)+'px');
 const f=lsg(FS);if(f)r.style.setProperty('--doc-fs',f+'px')}
function rola(){const bt=document.querySelector('.doc-topo'),pr=document.querySelector('.doc-prog');if(!bt)return;const y=window.pageYOffset||document.documentElement.scrollTop,h=document.documentElement.scrollHeight-window.innerHeight;bt.classList.toggle('on',y>600);if(pr)pr.style.width=(h>0?Math.min(100,y/h*100):0)+'%'}
addEventListener('scroll',rola,{passive:true});addEventListener('resize',()=>{if(document.querySelector('.doc-ler'))ajusta()});addEventListener('orientationchange',()=>setTimeout(ajusta,300));
window.__docFonte=d=>{const cur=parseFloat(lsg(FS))||(innerWidth<=760?17.5:18),n=Math.max(14,Math.min(26,cur+d));lss(FS,n);document.documentElement.style.setProperty('--doc-fs',n+'px')};
const vaiPara=el=>{if(!el)return;const t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--doc-t'))||0;window.scrollTo(0,el.getBoundingClientRect().top+(window.pageYOffset||0)-t-64)};
window.__docBusca=v=>{DQ=v;const el=document.getElementById('docCorpo');if(el)el.innerHTML=corpo(DOCS[DA])};
window.__docVai=v=>{if(!v)return;DQ='';const i=document.getElementById('docQ');if(i)i.value='';const el=document.getElementById('docCorpo');el.innerHTML=corpo(DOCS[DA]);vaiPara(document.getElementById(v))};
(window.__onde=window.__onde||{}).documentos={le:()=>DA,poe:i=>{DA=i}};
window.__docAbre=i=>{DA=i;DQ='';render();window.scrollTo(0,0)};
X.documentos=function(){
 if(DA!==null&&DOCS[DA]){const d=DOCS[DA];
  app.innerHTML=`<div class="bar"><button class="b" onclick="DA=null;render()">‹ Documentos</button></div>
  <h1>${esc(d.t)}</h1><p class="doc-sub">${esc(d.alt)} · ${esc(d.sub)}</p>
  <div class="doc-top"><select onchange="__docVai(this.value);this.value=''" aria-label="Ir para capítulo"><option value="">📑 Capítulos</option><option value="dc-pre">Preâmbulo</option>${d.caps.map(c=>`<option value="dc-c${c.c}">${c.c} · ${esc(c.t)}</option>`).join('')}</select>
  <input id="docQ" type="search" placeholder="Buscar artigo ou palavra" enterkeyhint="search" autocomplete="off" autocorrect="off" value="${esc(DQ)}" oninput="__docBusca(this.value)" aria-label="Buscar artigo"><span class="doc-fs"><button class="b" onclick="__docFonte(-1)" aria-label="Diminuir letra">A−</button><button class="b" onclick="__docFonte(1)" aria-label="Aumentar letra">A+</button></span><i class="doc-prog"></i></div>
  <article lang="pt-BR" class="doc-ler" id="docCorpo">${corpo(d)}</article>
  <p class="doc-sub" style="max-width:68ch;margin:2em auto">Fonte: <a href="${d.fonte}" target="_blank" rel="noopener">texto oficial no Planalto</a></p>
  <button class="b p doc-topo" onclick="window.scrollTo(0,0)" aria-label="Voltar ao topo">↑</button>`;ajusta();rola();return}
 app.innerHTML=`<h1>Documentos</h1>
 <div class="doc-lista">${DOCS.map((d,i)=>`<button class="card" onclick="__docAbre(${i})"><b>📜 ${esc(d.t)}</b><span class="doc-sub">${esc(d.alt)} · ${d.caps.reduce((n,c)=>n+c.a.length,0)} artigos</span></button>`).join('')}</div>${window.__fontesOf?__fontesOf():''}`};
window.DA=null;Object.defineProperty(window,'DA',{get:()=>DA,set:v=>{DA=v}});
})();
}catch(e){__falha('documentos',e)}

try{
/* Minhas redações: correção da IA (prompt do CACD) + revisão do Claude. Entra no topo de "Redação e discursivas". */
(function(){
const R=window.REDACOES=[{
 id:'2026-12-04-idiomas',
 data:'2026-12-04',
 tema:'A importância de aprender idiomas para o futuro profissional',
 proposta:'Tema livre',
 titulo:'A importancia para aprender idiomas para o futuro profissional',
 ia:'Claude Opus 5.5, em outra conversa (2ª correção)',
 obsIa:'A 1ª correção tinha um erro de conta (49 erros no quadro e 55 na tabela); esta é a refeita.',
 linhas:22,A1:2.5,B1:2,C1:4,NE1:55,CGPL1:0,PTL1:43,LP1:0,semZero:8.5,
 cat:{G:17,P:15,M:17,V:6},
 veredito:'Nota zero por CGPL1 zerado e extensão muito abaixo do mínimo.',
 zero:['55 erros: com 50 o CGPL1 já é zero, e CGPL1 zero zera a redação','22 de 65 linhas: −43 pontos'],
 claude:[
  'A nota 0/70 está certa. Conferi a conta e a soma das categorias: 17 + 15 + 17 + 6 = 55.',
  'Só o tamanho já garante o zero: com 22 linhas (−43), nem um texto perfeito passaria de 27/70. Para 65 linhas você precisa de umas 3 vezes mais texto, perto de 800 palavras.',
  'Na minha leitura há uns 50 erros claros. Marquei com ⚖️ os 5 que considero discutíveis (nº 1, 8, 21, 24 e 37). Mesmo sem eles sobram 50, o número que zera a gramática.',
  'São 2,5 erros por linha. Mais da metade (32 de 55) é de grafia, acento e pontuação, os erros que mais rápido se corrigem com treino.',
  'O 8,5 de 45 no conteúdo é justo. O texto aconselha o leitor ("você", "comece! nunca pare") em vez de analisar o tema. A melhor ideia é a de ver o outro como semelhante.',
  'Outro lado: o tema foi livre, no estilo ENEM. No CACD a proposta costuma partir de uma citação mais abstrata, então vale treinar com temas de provas antigas.',
  'A IA que corrigiu também é Claude, então esta revisão não é independente. Para uma segunda opinião de verdade, rode o mesmo prompt no ChatGPT ou no Gemini.'],
 crit:{
  A1:'Dá para ver introdução, desenvolvimento e conclusão, mas o 2º parágrafo tem 11 linhas e mistura vários assuntos. O registro é informal ("você", "te ver", "e etc.") e o final soa como propaganda ("mas comece! nunca pare"). A letra se lê com algum esforço.',
  B1:'A tese não fica clara ("capacidade técnica e a linguística de poder evoluir psicologicamente"). Os argumentos aparecem em lista, sem ordem de importância. "10 minuto de meditação" não tem relação com idiomas, e "decisivo para uma demissão" não é explicado. Não há contra-argumento.',
  C1:'A melhor ideia é "você vê no outros você e não um estranho", mas ela não é desenvolvida. O texto descreve e não problematiza: faltam causas, a dimensão histórica, a desigualdade no acesso a idiomas e o plano internacional.'},
 erros:[
  ['Atualmente com… globalizado umas → Atualmente, em… globalizado, um','P'],['umas → um','M'],['das maiores → dos maiores','M'],
  ['é capacidade → é a capacidade (paralelismo)','M'],['tecnica → técnica','G'],['a linguística de poder evoluir… (período truncado)','M'],
  ['mental mente → mentalmente','G'],['psicologicamente e mentalmente (redundância)','V'],['mentalmente, na → mentalmente. Na','P'],
  ['facil → fácil','G'],['pratico → prática','G'],['apredendo → aprendendo','G'],['é aprendendo → é aprender','M'],
  ['Apredendo → Aprendendo','G'],['idioma novo se → idioma novo, pode-se','P'],['e etc. → etc.','V'],['mior → maior','G'],
  ['mente abertas → mente aberta','M'],['conhecimentos, a pessoa → conhecimentos.','P'],['a pessoa ter… começa a se tornar natural','M'],
  ['"mente mais aberta" repetido','V'],['natural, em certo → natural. Em certo','P'],['no outros → no outro','M'],
  ['vê no outro você → vê a si mesmo no outro','M'],['Pensar que… (período sem oração principal)','M'],['10 minuto → 10 minutos','M'],
  ['produtivo que talvez → produtivo; que talvez','P'],['não é apenas → não seja apenas','M'],['obrigação mas → obrigação, mas','P'],
  ['paço → passo','G'],['a frente → à frente','M'],['intrasociais → intrassociais','G'],['intrassociais, quando → . Quando','P'],
  ['acontece as → acontece, as','P'],['proximas → próximas','G'],['te ver → vê-lo (tratamento misturado)','M'],
  ['olhos, uma promoção → olhos; uma promoção','P'],['facil → fácil','G'],['promovido a relações exteriores → ao setor de relações exteriores','V'],
  ['fato decisivo → fator decisivo','V'],['contratação, faz ter → contratação. Além disso','P'],['faz ter → permite','V'],
  ['acesso de → acesso a','M'],['video aulas → videoaulas','G'],['online, a → online. A','P'],
  ['neurolo elasticidade → neuroplasticidade','G'],['expande os conhecimentos → expande-se, e os conhecimentos','P'],['facil → fácil','G'],
  ['ruim a habilidade → ruim. A habilidade','P'],['auto desenvolver → autodesenvolver','G'],['para vida → para a vida','M'],
  ['pessoa → pessoal','G'],['habilidade… bom → boa','M'],['bom, aprenda → bom. Aprenda','P'],['! nunca → ! Nunca','G']],
 discutiveis:[1,8,21,24,37],
 duvidosos:['erros do título ("importancia", "para aprender")','"colarinho rosa", termo que existe mas aparece sem explicação','uso de "você" (pesou no A1 em vez de contar como erro)','vírgula antes de "quando" (l. 6)','"10" em algarismos'],
 par:[['1','Tese','Cita a globalização','Tese clara, em uma frase'],['2','Mentalidade e convívio','Ideia de alteridade','Foco; cortar meditação e happy hour'],
  ['3','Ganhos práticos','Mercado de trabalho','Explicar e dar exemplo concreto'],['4','Conclusão','Retoma a carreira','Síntese impessoal, sem imperativo']],
 repIntro:'Você usou "colarinho rosa" e neuroplasticidade, mas os dois aparecem soltos, sem servir ao argumento. Caberiam:',
 rep:['Wittgenstein: os limites da linguagem são os limites do mundo.','Todorov, A conquista da América: a relação com o outro.','Joseph Nye: idioma como soft power.','CPLP: a língua como instrumento da política externa brasileira.','Oswald de Andrade, antropofagia: absorver o estrangeiro sem perder a identidade.'],
 reescrita:{par:'§ 2',texto:'Além do ganho técnico, aprender outra língua transforma o modo como o indivíduo percebe o outro. Ao internalizar expressões e estruturas de uma cultura distinta, o estudante descobre que categorias tidas como universais são, em grande medida, convenções locais, e passa a enxergar no estrangeiro não um estranho, mas um semelhante que organiza o mundo de outra forma. Essa abertura repercute também nas relações de trabalho: quem se habitua a negociar sentidos entre línguas tende a ouvir com mais atenção, a rever hábitos arraigados e a cooperar com mais facilidade. Daí decorre, muitas vezes, um reconhecimento profissional que nenhum certificado, por si só, garantiria.'},
 prior:['Reduzir os erros para menos de 10: o CGPL1 sai de 0 para mais de 20 pontos. Comece por grafia, acento e pontuação (32 dos 55 erros).',
  'Chegar a 65 linhas: elimina os 43 pontos de desconto. Uma estrutura possível são 5 parágrafos de cerca de 13 linhas.',
  'Montar tese, 2 argumentos e um contraponto: pode render cerca de 15 a 20 pontos somando A1, B1 e C1.'],
 parInicio:[1,5,16,20],
 texto:['Atualmente com um mundo globalizado umas das maiores diferenciais',
  'para um profissional de colarinho rosa é capacidade tecnica e a linguística',
  'de poder evoluir psicologicamente e mental mente, na modernidade a forma mais',
  'facil e pratico é apredendo um ou mais idiomas.',
  'Apredendo um idioma novo se pode conhecer outros estudantes, fazer networking',
  'com professores e etc. A mior mudança é na sua mentalidade quando você',
  'começa a estudar e ter a sua mente abertas para novos conhecimentos, a pessoa',
  'ter uma mente mais aberta para novas formas de viver começa a se tornar natural,',
  'em certo momento você vê no outros você e não um estranho. Pensar que talvez exista',
  'uma forma melhor de tratar o seu chefe ou então que fazendo 10 minuto de',
  'meditação antes do seu serviço pode ser mais produtivo que talvez aquele',
  'seu happy hour não é apenas obrigação mas que talvez seja hora de',
  'dar um paço a frente nas relações intrasociais, quando isso acontece as pessoas',
  'ficam mais proximas, o chefe começa a te ver com outros olhos, uma promoção',
  'fica mais facil.',
  'Com um idioma você pode ser promovido a relações exteriores da sua empresa',
  'ou até ser o fato decisivo para uma demissão ou contratação, faz ter',
  'mais acesso de video aulas e de cursos online, a neurolo elasticidade',
  'do seu cérebro expande os conhecimentos se tornam de facil compreensão.',
  'Começar algo novo nunca vai ser ruim a habilidade de se auto desenvolver',
  'para a sua carreira ou para vida pessoa sempre será bom, aprenda inglês, russo,',
  'francês ou até mandarim, mas comece! nunca pare.']
}];

const PROMPT=`Você é examinador da prova escrita de Língua Portuguesa do CACD (Concurso de Admissão à Carreira de Diplomata, Instituto Rio Branco), banca Cebraspe. Corrija a redação que está no fim desta mensagem como a banca corrigiria: com rigor, sem condescendência e sem elogio vazio. Quero a nota que eu tiraria de verdade, não uma nota de incentivo.

## REGRAS OFICIAIS (CACD 2026 – Edital nº 2, de 10/02/2026, Anexo IV)
- Redação (LP1) sobre tema geral: texto dissertativo-argumentativo em norma-padrão.
- Extensão: mínimo 65 e máximo 70 linhas.
- Valor: 70 pontos (a prova de Português vale 100: redação 70 + resumo 30).
- A1 (até 10): apresentação, impressão geral do texto, legibilidade, estilo e coerência.
- B1 (até 10): argumentação.
- C1 (até 25): capacidade de análise e reflexão.
- CGPL1 (até 25): correção gramatical e propriedade da linguagem. CGPL1 = 25 − 0,5 × NE1 (NE1 = número de erros; nunca fica negativo).
- PTL1: menos 1 ponto para cada linha que faltar para chegar a 65.
- Nota final: LP1 = A1 + B1 + C1 + CGPL1 − PTL1 (mínimo 0).
- Nota zero: fuga ao tema proposto ou CGPL1 igual a zero (50 erros ou mais).

## COMO CORRIGIR
1. Leia a proposta e o texto inteiro antes de dar qualquer nota.
2. Tema: diga se atendi plenamente, se tangenciei ou se fugi. Fuga = nota zero.
3. Linhas: use o número que eu informar. Se eu mandar foto, conte as linhas da folha. Se o texto vier digitado sem esse número, conte as palavras, estime as linhas manuscritas (10 a 12 palavras por linha) e deixe claro que é estimativa. Se passar de 70 linhas, avise: na folha oficial o excedente não seria considerado.
4. Erros (NE1): marque todos. Cada ocorrência conta 1, mesmo repetida. Categorias:
   - grafia e acentuação;
   - pontuação;
   - morfossintaxe (concordância, regência, crase, colocação pronominal, tempos e modos verbais, paralelismo, estrutura do período);
   - propriedade vocabular (palavra imprópria, repetição viciosa, ambiguidade, coloquialismo).
   O que for discutível vai numa lista separada de "duvidosos" e não entra no NE1.
5. A1, B1 e C1: notas com até duas casas decimais, cada uma justificada com trechos do texto entre aspas. Faixas de referência (não oficiais), para manter as correções consistentes:
   - A1 e B1: 0–3 fraco | 4–6 mediano | 7–8 bom | 9–10 excelente
   - C1: 0–8 superficial | 9–15 razoável | 16–20 bom | 21–25 excelente
   O que pesa em cada critério:
   - A1: estrutura (introdução, desenvolvimento e conclusão), parágrafos equilibrados, progressão sem contradições, clareza, concisão, registro formal e impessoal, ausência de clichês e de prolixidade. Se o texto estiver digitado, não avalie a legibilidade e avise.
   - B1: tese explícita, argumentos consistentes e hierarquizados, exemplos pertinentes, contra-argumentação, conectivos lógicos e conclusão coerente com a tese.
   - C1: profundidade, problematização (e não só descrição), causas e consequências, várias perspectivas (histórica, política, econômica, social, ética e internacional), repertório bem aproveitado (história, filosofia, literatura, relações internacionais, política externa brasileira) e maturidade de pensamento. Citação solta ou decorativa não pontua.
   Use como régua as melhores redações publicadas nos Guias de Estudos do CACD (FUNAG): nota alta exige reflexão própria e madura, não resumo de manual.

## O QUE ENTREGAR (nesta ordem)
1. Resultado em 3 linhas: nota final sobre 70, veredito em uma frase, maior força e maior fraqueza.
2. Quadro de notas: A1, B1, C1, NE1, CGPL1, linhas, PTL1 e LP1 (sobre 70 e em %).
3. Adequação ao tema.
4. Análise de A1, B1 e C1, com trechos citados.
5. Tabela de erros: nº | trecho original | correção | regra e categoria. Depois, a lista de duvidosos.
6. Parágrafo a parágrafo: função de cada um, o que funciona e o que falta.
7. Repertório: o que usei e se foi bem aproveitado; mais 3 a 5 repertórios que caberiam neste tema.
8. Reescrita-modelo do meu parágrafo mais fraco, no nível de nota máxima, mantendo a minha ideia.
9. Plano para a próxima redação: 3 prioridades em ordem de impacto, com quantos pontos cada uma pode render.
10. Por último, este JSON preenchido, dentro de um bloco de código e sem mudar os nomes dos campos:
{
  "ia": "nome da IA que corrigiu",
  "data_redacao": "AAAA-MM-DD",
  "tempo_minutos": 0,
  "tema": "título curto do tema",
  "linhas": 0,
  "linhas_estimadas": false,
  "fuga_ao_tema": false,
  "A1": 0,
  "B1": 0,
  "C1": 0,
  "NE1": 0,
  "CGPL1": 0,
  "PTL1": 0,
  "LP1": 0,
  "erros": {"grafia_acentuacao": 0, "pontuacao": 0, "morfossintaxe": 0, "propriedade_vocabular": 0},
  "fortes": ["", ""],
  "fracos": ["", ""],
  "prioridades": ["", "", ""],
  "veredito": ""
}

## REGRAS GERAIS
- Responda em português do Brasil.
- Não arredonde a nota para cima e não dê ponto por esforço.
- Não invente dados, datas, citações nem números da banca (nota de corte, médias). Se não tiver certeza, não use.
- Não reescreva a redação inteira.
- Se a proposta não vier junto, deduza o tema pelo texto e avise que a análise de adequação ficou limitada.

## MEUS DADOS
Data em que escrevi:
Tempo que levei:
Linhas na folha (se escrevi à mão):

## PROPOSTA / TEMA
[cole aqui o tema e os textos de apoio]

## MINHA REDAÇÃO
[cole aqui a redação ou envie a foto da folha]`;

const dBR=s=>s.split('-').reverse().join('/');
const n2=x=>fmt(x);
const CATN={G:'grafia/acento',P:'pontuação',M:'morfossintaxe',V:'vocabulário'};
let RS=null;

function css(){if(document.getElementById('red-css'))return;const s=document.createElement('style');s.id='red-css';s.textContent=`
.red-nota{display:flex;align-items:baseline;gap:8px;font-family:var(--ui)}
.red-nota b{font-size:56px;line-height:1;font-weight:800;letter-spacing:-.02em}
.red-nota span{color:var(--mut);font-size:17px;font-weight:600}
.red-zero{border-left:4px solid var(--bad);background:var(--badb);padding:10px 12px;border-radius:10px;margin-top:12px}
.red-zero ul,.red-ol{margin:6px 0 0;padding-left:20px}
.red-zero li,.red-ol li{margin:4px 0}
.red-li{list-style:none;padding:0;margin:8px 0 0}
.red-li li{padding:9px 0;border-top:1px solid var(--line);line-height:1.5}
.red-li li:first-child{border-top:0}
.red-card{margin-top:12px}
.red-card>summary{cursor:pointer}
.red-tab{width:100%;margin-top:8px}
.red-tab td,.red-tab th{font-size:13.5px;padding:6px 8px;vertical-align:top;text-align:left}
.red-txt{font-size:14.5px;line-height:1.75;margin-top:8px}
.red-txt div{padding-left:30px;position:relative}
.red-txt div i{position:absolute;left:0;width:22px;text-align:right;color:var(--mut);font-size:12px;font-style:normal}
.red-txt div.np{margin-top:10px}
.red-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.red-row .t{flex:1;min-width:190px}`;document.head.appendChild(s)}

function secao(){const L=R.slice().sort((a,b)=>b.data.localeCompare(a.data));
 const med=L.reduce((a,r)=>a+r.LP1,0)/L.length,mx=Math.max(...L.map(r=>r.LP1));
 return `<h2>Minhas redações</h2>${L.length>1?`<p class="sub" style="margin-top:0">${L.length} redações · média ${n2(med)} · melhor ${n2(mx)} de 70</p>`:''}
 ${L.map(r=>`<div class="card" style="margin-top:10px"><div class="red-row"><div class="t"><div class="sub" style="margin:0">${dBR(r.data)} · ${esc(r.proposta)}</div><div style="font-weight:600;margin-top:2px">${esc(r.tema)}</div></div><span class="pill">${n2(r.LP1)} de 70</span><button class="b p" onclick="__redAbre('${r.id}')">Ver correção</button></div></div>`).join('')}
 <div class="bar" style="margin-top:10px"><button class="b" onclick="__redCopia(this)">📋 Copiar prompt de correção</button></div>
 <textarea id="red-pr" class="rasc" style="height:120px;margin-top:8px" hidden readonly></textarea>`}

function detalhe(r){css();
 const k=(t,v,de)=>`<div class="kpi"><small>${t}</small><b>${v}</b><small>${de}</small></div>`;
 const pal=r.texto.join(' ').match(/\S+/g).length;
 app.innerHTML=`<div class="bar"><button class="b" onclick="__redFecha()">‹ Voltar</button><b>Redação · ${dBR(r.data)}</b><span class="pill">${esc(r.proposta)}</span></div>
 <h1 style="margin-top:14px">${esc(r.tema)}</h1>
 <div class="card"><div class="red-nota"><b>${n2(r.LP1)}</b><span>de 70</span></div><p style="margin:8px 0 0">${esc(r.veredito)}</p>
 ${r.zero&&r.zero.length?`<div class="red-zero"><b>Por que zerou</b><ul>${r.zero.map(z=>`<li>${esc(z)}</li>`).join('')}</ul>${r.semZero!=null?`<div class="sub" style="margin:6px 0 0">Sem essas duas regras, o conteúdo somaria ${n2(r.semZero)} de 45.</div>`:''}</div>`:''}
 <p class="sub" style="margin:10px 0 0">Corrigida por ${esc(r.ia)}. ${esc(r.obsIa||'')}</p></div>
 <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr));margin-top:12px">
 ${k('A1 · estilo',n2(r.A1),'de 10')}${k('B1 · argumentos',n2(r.B1),'de 10')}${k('C1 · análise',n2(r.C1),'de 25')}${k('CGPL1 · gramática',n2(r.CGPL1),'de 25 · '+r.NE1+' erros')}${k('Linhas',r.linhas,'mínimo 65 · −'+r.PTL1)}</div>
 <div class="card red-card"><b>🧠 O que eu achei (Claude)</b><ul class="red-li">${r.claude.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
 <div class="card red-card"><b>📝 Critérios</b><ul class="red-li">${['A1','B1','C1'].map(c=>`<li><b>${c} (${n2(r[c])})</b> ${esc(r.crit[c])}</li>`).join('')}</ul></div>
 <div class="card red-card"><b>🚀 Prioridades para a próxima</b><ol class="red-ol">${r.prior.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>
 <details class="card red-card"><summary><b>❌ ${r.NE1} erros</b> <span class="sub" style="margin:0">· ${Object.keys(r.cat).map(c=>c+' '+r.cat[c]).join(' · ')}</span></summary>
 <p class="sub" style="margin:8px 0 0">${Object.keys(CATN).map(c=>c+' = '+CATN[c]).join(' · ')} · ⚖️ = discutível na minha revisão</p>
 <table class="red-tab"><tr><th>Nº</th><th>Original → correção</th><th>Cat.</th></tr>${r.erros.map((e,i)=>`<tr><td>${i+1}${r.discutiveis.includes(i+1)?' ⚖️':''}</td><td>${esc(e[0])}</td><td>${e[1]}</td></tr>`).join('')}</table>
 <p class="sub" style="margin:10px 0 0"><b>Duvidosos (fora da conta):</b> ${r.duvidosos.map(esc).join(' · ')}</p></details>
 <details class="card red-card"><summary><b>🧩 Parágrafo a parágrafo</b></summary><table class="red-tab"><tr><th>§</th><th>Função</th><th>Funciona</th><th>Falta</th></tr>${r.par.map(p=>`<tr>${p.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table></details>
 <details class="card red-card"><summary><b>📚 Repertório</b></summary><p style="margin:8px 0 0">${esc(r.repIntro)}</p><ul class="red-ol">${r.rep.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
 <details class="card red-card"><summary><b>✍️ Reescrita-modelo do ${esc(r.reescrita.par)}</b></summary><p style="margin:8px 0 0;line-height:1.65">${esc(r.reescrita.texto)}</p></details>
 <details class="card red-card"><summary><b>📄 Meu texto</b> <span class="sub" style="margin:0">· ${r.linhas} linhas · ${pal} palavras</span></summary>
 <p style="margin:10px 0 0;font-weight:600">${esc(r.titulo)}</p><div class="red-txt">${r.texto.map((l,i)=>`<div class="${r.parInicio.includes(i+1)&&i?'np':''}"><i>${i+1}</i>${esc(l)}</div>`).join('')}</div></details>`}

window.__redAbre=id=>{RS=id;render();scrollTo(0,0)};
window.__redFecha=()=>{RS=null;render();scrollTo(0,0)};
window.__redCopia=function(b){const ok=()=>{b.textContent='✔ Prompt copiado';setTimeout(()=>{b.textContent='📋 Copiar prompt de correção'},2500)};
 const fb=()=>{const w=document.getElementById('red-pr');if(!w)return;w.hidden=false;w.value=PROMPT;w.focus();w.select();try{if(document.execCommand('copy'))ok()}catch(e){}};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(PROMPT).then(ok,fb);else fb()};

window.EXTRA=Object.assign(window.EXTRA||{},{discursivas:function(){
 if(RS!=null){const r=R.find(x=>x.id===RS);if(r)return detalhe(r);RS=null}
 discursivas();if(DI!=null)return;css();
 const s=app.querySelector('h1');if(s)s.insertAdjacentHTML('afterend',secao());else app.insertAdjacentHTML('afterbegin',secao())}});

/* clicar no menu sai da correção aberta */
const _go=window.go;if(typeof _go==='function'&&!_go.__red){const g=function(){RS=null;return _go.apply(this,arguments)};g.__red=1;window.go=g}
})();
}catch(e){__falha('redacoes',e)}

try{
/* Horas de estudo: quanto você estudou por dia, em horas LÍQUIDAS (aula: no máximo a duração dela; questões e o resto: o tempo de estudo) e
   BRUTAS (tempo na tela sem o tempo parado: vídeo sem tocar e ninguém mexendo), separadas em ativas e passivas e por matéria. Nenhum dado é jogado fora: cada dia fica anotado no diário,
   e o que você apaga só deixa de contar. Vai junto com o progresso online. */
(function(){
/* tipos de estudo: passivos (aula e leitura) embaixo, ativos em cima */
const CAT=[
 {k:'aula',n:'Aulas',ic:'🎬',at:0},
 {k:'leit',n:'Leitura',ic:'📖',at:0},
 {k:'quest',n:'Questões',ic:'📚',at:1},
 {k:'sim',n:'Simulados',ic:'⏱️',at:1},
 {k:'red',n:'Redação',ic:'✍️',at:1},
 {k:'rev',n:'Revisão',ic:'🧠',at:1}];
const CK=Object.fromEntries(CAT.map(c=>[c.k,c]));
/* repertório: vídeo, podcast ou leitura que ajuda na prova mas não é aula. Fica guardado junto das horas, com conta própria, fora da meta */
const REP={k:'rep',n:'Repertório',ic:'🌍',at:0},CATR=[...CAT,REP],CR=Object.assign({},CK,{rep:REP});
/* matérias do CACD com um código curto e fixo (é o que fica gravado em cada resposta) */
const MATS=[['LP','Língua Portuguesa'],['LI','Língua Inglesa'],['LF','Língua Francesa'],['LE','Língua Espanhola'],['HB','História do Brasil'],['HM','História Mundial'],['GE','Geografia'],['PI','Política Internacional'],['EC','Economia'],['DI','Direito'],['RD','Redação'],
 ['LG','Legislação'],['RL','Raciocínio Lógico'],['IN','Informática'],['IE','Inteligência Emocional'],['MA','Matemática'],['CN','Ciências da Natureza'],['CU','Ciência e Cultura'],['OE','Orientação de Estudos']];
const MN=Object.fromEntries(MATS);
/* um curso de redação (ex.: Redação Sob Medida, do Gran) que não é de nenhuma matéria da prova conta como Redação */
const codDe=nome=>{if(!nome)return'';const t=String(nome).normalize('NFC');
 if(/racioc[ií]nio l[oó]gico/i.test(t))return'RL';if(/inform[aá]tica/i.test(t))return'IN';if(/intelig[eê]ncia emocional/i.test(t))return'IE';if(/^(gran — slmb · )?legisla[cç][aã]o/i.test(t))return'LG';
 const e=MATS.find(x=>x[1]===t);if(e)return e[0];
 const n=window.__materiaChave?window.__materiaChave(nome):t,e2=MATS.find(x=>x[1]===n);if(e2)return e2[0];
 if(/portug/i.test(t))return'LP';if(/franc[eê]s|francesa/i.test(t))return'LF';if(/espanh/i.test(t))return'LE';if(/matem[aá]tica/i.test(t))return/econom|p[ií]lula/i.test(t)?'EC':'MA';
 if(/ci[eê]ncias da natureza/i.test(t))return'CN';if(/^linguagens/i.test(t))return'LP';
 if(/atua[cç][aã]o internacional|paradiplomacia|miss[aã]o goi[aá]s|\bPEB\b|expedi[cç][aã]o nacional/i.test(t))return'PI';
 if(/geopol[ií]tica|terras raras|minerais/i.test(t))return'GE';
 if(/simulado de setembro - 16\/09/i.test(t))return'HM'; /* correção de HM feita pelo Delmo, que também dá HB */
 if(/\bHB\b/.test(t))return'HB';if(/\bHM\b/.test(t))return'HM';if(/\bPI\b|\bGiovanni\b/.test(t))return'PI';if(/\bDIR\b/.test(t))return'DI';if(/\bGEO\b/.test(t))return'GE';if(/Gustavo Afiune/.test(t))return'LI';if(/\bDelmo\b/.test(t))return'HB';
 if(/legisla[cç][aã]o/i.test(t))return'LG';
 if(/reda[cç][aã]o|an[aá]lise por bancas|discursiv/i.test(t))return'RD';
 if(/plant[aã]o|conclave|tutorial|lucas brum|pedro henrique/i.test(t))return'OE';
 return''};
/* cada módulo do curso é de uma matéria só; nestes, que misturam matérias, quem decide é o título de cada aula */
const MISTO=/simulado|mentoria|aulas? magna/i;
const matAula=(curso,tit)=>MISTO.test(curso)?(codDe(tit)||'OE'):(codDe(curso)||codDe(tit));
/* a mesma aula pode estar num módulo misto e no módulo da matéria: vale o da matéria */
window.__aulaMat=k=>{const id=(String(k||'').match(/yt:([\w-]{11})/)||[])[1];if(!id)return'';let m='';
 for(const c of window.AULAS_INST||[])for(const a of c.aulas||[])if(a.u&&String(a.u).includes(id)){if(!MISTO.test(c.nome))return matAula(c.nome,a.t);m=m||matAula(c.nome,a.t)}return m};
window.__matCod=codDe;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=()=>{if(!S.horas||typeof S.horas!=='object'||Array.isArray(S.horas))S.horas={};return S.horas};
const DI=()=>{if(!S.diario||typeof S.diario!=='object'||Array.isArray(S.diario))S.diario={};return S.diario};
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const DEV=(()=>{let d=ls.get('itinerario_dev');if(!d){d=Math.random().toString(36).slice(2);ls.set('itinerario_dev',d)}return d})();
const hs=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h.toString(36)};

/* ---------- formatos ---------- */
const hm=s=>{s=Math.max(0,Math.round(s||0));let h=Math.floor(s/3600),m=Math.round(s%3600/60);if(m===60){h++;m=0}return h?(m?`${h}h ${m}min`:`${h}h`):`${m}min`};
const hk=s=>{s=Math.max(0,Math.round(s||0));let h=Math.floor(s/3600),m=Math.round(s%3600/60);if(m===60){h++;m=0}return h?(m?`${h}h${String(m).padStart(2,'0')}`:`${h}h`):(m?`${m}min`:'–')};
const rel=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,'0');return(h?h+':'+p(m):m)+':'+p(x)};
const fh=h=>{const i=Math.floor(h),m=Math.round((h-i)*60);return m?`${i}h${String(m).padStart(2,'0')}`:`${i}h`};
const pc=(a,b)=>b>0?Math.round(a/b*100)+'%':'–';
const dataDe=d=>{const[y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd,12)};
const ontem=()=>{const x=new Date();x.setDate(x.getDate()-1);return dstr(x)};
const rotDia=d=>d===hoje()?'Hoje':d===ontem()?'Ontem':dataDe(d).toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'}).replace('.','');
const rotDiaAno=d=>{const x=dataDe(d);return x.getFullYear()===new Date().getFullYear()?rotDia(d):x.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'})};
const hora=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const ultDias=n=>{const L=[],b=new Date();b.setHours(12,0,0,0);for(let i=n-1;i>=0;i--){const x=new Date(b);x.setDate(b.getDate()-i);L.push(dstr(x))}return L};
const diasDesde=d0=>{const L=[],b=dataDe(hoje()),x=dataDe(d0);while(x<=b){L.push(dstr(x));x.setDate(x.getDate()+1)}return L};

/* ---------- meta e cronômetro (com pausa: só conta o tempo sem as pausas) ---------- */
const meta=()=>{const m=H()._meta,h=m&&+m.h;return h>0?h:4};
const crono=()=>{const c=H()._crono;return c&&c.on&&c.i&&CR[c.c]?c:null};
const rodando=()=>{const c=crono();return!!(c&&!c.pz)};
const tempos=c=>{const ag=Date.now(),b=ag-c.i,p=(c.p||0)+(c.pz?ag-c.pz:0);return{liq:Math.max(0,b-p)/1000,bru:b/1000}};
let catSel=CR[ls.get('itinerario_hr_cat')]?ls.get('itinerario_hr_cat'):'leit',matSel=MN[ls.get('itinerario_hr_mat')]?ls.get('itinerario_hr_mat'):'';
/* um período pode passar da meia-noite: cada dia fica com a sua parte */
function lancaPeriodo(cat,m,ini,fim,fr){let a=ini;while(a<fim){const z=new Date(a);z.setHours(24,0,0,0);const b=Math.min(fim,z.getTime());
 if(b-a>=1000){const br=(b-a)/1000,r={d:dstr(a),c:cat,s:Math.round(br*fr),b:Math.round(br),rf:Math.round(br*fr),o:'crono',i:a,f:b,t:Date.now()};if(m)r.m=m;H()['cr_'+a+'_'+DEV]=r}a=b}}
window.__hrSel=k=>{if(!CR[k])return;catSel=k;ls.set('itinerario_hr_cat',k);document.querySelectorAll('.hr-cats .chip').forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
window.__hrMatSel=v=>{matSel=MN[v]?v:'';ls.set('itinerario_hr_mat',matSel)};
window.__hrCrono=()=>{if(crono())return;grava();H()._crono={on:1,c:catSel,m:matSel,i:Date.now(),p:0,pz:0,t:Date.now()};save();render()};
window.__hrPausa=()=>{const c=crono();if(!c)return;const ag=Date.now(),n=Object.assign({},c);if(n.pz){n.p=(n.p||0)+(ag-n.pz);n.pz=0}else n.pz=ag;n.t=ag;H()._crono=n;save();render()};
window.__hrPara=descarta=>{const c=crono();if(!c)return;const fim=Date.now(),T=tempos(c);
 if(!descarta&&T.bru>8*3600&&!confirm(`O cronômetro ficou ligado ${hm(T.bru)}. Lançar esse tempo todo? (Se não, toque em Descartar e lance o tempo certo à mão.)`))return;
 H()._crono={on:0,t:fim};if(!descarta&&T.liq>=30)lancaPeriodo(c.c,c.m||'',c.i,fim,T.bru>0?T.liq/T.bru:1);
 aviso=descarta?'Cronômetro descartado.':T.liq>=30?`Lançado: ${CR[c.c].n}, ${hm(T.liq)}.`:'Menos de 30 segundos: não lancei.';save();render()};
window.__hrMeta=d=>{const v=Math.max(.5,Math.min(14,Math.round((meta()+d)*2)/2));H()._meta={h:v,t:Date.now()};save();render()};

/* ---------- contagem automática ----------
   aula: líquido = tempo com o vídeo tocando, no máximo a duração da aula no dia; bruto = todo o tempo com a aula aberta (pausas até 5 min)
   questões, revisão, flashcards, redação e documentos: medido na tela, de segundo em segundo, na matéria da questão que está à vista.
   Parado até 2 min é leitura e conta. Mais que isso fica em espera: conta se você responder em até 10 min (15 nas matérias de conta) ou mexer
   em até 5 min; se passar, o site pergunta se você estava estudando. Escrever no Rascunho do tablet vale como prova (r.c = 'pres').
   aula: 60 min tocando sem nenhum sinal (mouse, toque, tecla, pausa, pulo) também vira pergunta
   bruto = tempo na tela (parado até 5 min) */
let ultAt=Date.now(),ultMsg=0,ultPlay=0;
/* parado (idle): vídeo sem tocar e 1 minuto sem mexer o mouse, tocar na tela ou digitar. Esse tempo sai do bruto refinado */
const PARADO=60;let ultMov=Date.now(),mx0=-1,my0=-1;
addEventListener('mousemove',e=>{if(e.screenX!==mx0||e.screenY!==my0){mx0=e.screenX;my0=e.screenY;ultMov=Date.now()}},{passive:true,capture:true});
['pointerdown','touchstart','keydown','wheel','scroll','input'].forEach(n=>addEventListener(n,()=>{ultAt=Date.now()},{passive:true,capture:true}));
addEventListener('message',e=>{const a=window.__ytAtual;if(a&&a.ifr&&e.source===a.ifr.contentWindow)ultMsg=Date.now()});
const PAG={questoes:'quest',deslizar:'quest',inst:'quest',slmb:'quest',salvas:'quest',erros:'quest',enem:'quest',hub:'quest',cpa:'quest',ssol:'quest',flash:'rev',discursivas:'red',documentos:'leit',materiais:'leit',vespera:'leit',glossario:'rev'};
/* matéria da questão que está no meio da tela */
const HUM=new Map();
function matTela(){const c=innerHeight/2;let b=null,bd=1e9;for(const e of document.querySelectorAll('#app .q,#app .dz-carta')){const r=e.getBoundingClientRect(),d=r.top>c?r.top-c:r.bottom<c?c-r.bottom:0;if(d<bd){bd=d;b=e}}
 if(!b)return'';let t=b.dataset.mat||'';if(!t){const g=b.querySelector('.tag');t=g?g.textContent.trim():''}
 if(t==='Ciências Humanas'){const id=b.id.replace(/^eq/,'');if(!HUM.size)for(const q of[...((window.ENEM||{}).q||[]),...((window.CPA||{}).q||[])])if(q.hu&&q.hu[0])HUM.set(q.id,q.hu[0][0]);t=HUM.get(id)||'História do Brasil'}
 return t?(window.__slmb&&__slmb.cod0(t))||codDe(t)||'CU':''}
const CONTA={MA:1,RL:1,EC:1,CN:1};
/* tempo em dúvida: guardado como registro próprio (c:'duv') até você responder Sim ou Não */
function duvida(e){if(!(e.s>=180&&e.s<=3600*4))return;const h=H(),k=e.id||'dv_'+Date.now().toString(36)+DEV.slice(0,3);h[k]={c:'duv',d:hoje(),t:Date.now(),tp:e.tp,m:e.m||'',s:Math.round(e.s),h:Object.fromEntries(Object.entries(e.h).map(([a,b])=>[a,Math.round(b)])),...(e.k?{k:e.k,n:e.n||'',dur:e.dur||0}:{})};return k}
const duvidas=()=>{const lim=diaAtras(7);return Object.entries(H()).filter(([k,r])=>r&&r.c==='duv'&&!r.x&&r.d>=lim).sort((a,b)=>a[1].t-b[1].t)};
const diaAtras=n=>{const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()-n);return dstr(x)};
function credita(e){const h=H(),key=e.k?'av_'+e.d+'_'+hs(e.k)+'_'+DEV:'tl_'+e.d+'_'+e.tp+(e.m?'_'+e.m:'')+'_'+DEV;let r=h[key];if(!r||r.x)r=h[key]={d:e.d,c:e.k?'aula':e.tp,o:e.k?'auto':'tela',m:e.m||'OE',s:0,b:0,rf:0,...(e.k?{l:0,n:e.n,dur:e.dur}:{})};
 if(e.k){r.l=(+r.l||0)+e.s;r.s=r.dur?Math.min(r.l,r.dur):r.l}else r.s=(+r.s||0)+e.s;r.b=Math.max(+r.b||0,r.s);r.rf=Math.max(+r.rf||0,r.s);r.h5=h5De(r)||{};for(const k in e.h)r.h5[k]=(+r.h5[k]||0)+e.h[k];r.t=Date.now()}
window.__hrDuv=(k,sim)=>{const h=H(),e=h[k];if(e&&!e.x){if(sim)credita(e);h[k]={c:'duv',d:e.d,x:1,t:Date.now()};save()}const a=document.getElementById('hrDuv');if(a)a.remove();if(page==='horas'){const y=scrollY;render();scrollTo(0,y)}setTimeout(pergunta,400)};
/* segundos escritos no tablet dentro do trecho em dúvida */
const noTablet=e=>{let s=0;for(const k in H()){const r=H()[k];if(r&&r.c==='pres'&&r.d===e.d&&r.h5)for(const j in e.h)s+=Math.min(e.h[j],+r.h5[j]||0)}return s};
function pergunta(){if(document.hidden||document.getElementById('hrDuv')||window.__arranque)return;for(const[k,e]of duvidas()){if(noTablet(e)>=e.s*.25){credita(e);H()[k]={c:'duv',d:e.d,x:1,t:Date.now()};save();continue}
  if(page==='horas'||(e.k&&e.t>Date.now()-60000&&videoAgora()&&videoAgora().toc&&Date.now()-Math.max(ultAt,ultMov)>5000))return;
  const a=document.createElement('div');a.id='hrDuv';a.setAttribute('role','alertdialog');a.setAttribute('aria-label','Tempo em dúvida');a.innerHTML=`<b>Estava estudando?</b><span>${hm(e.s)} sem sinal · ${E(MN[e.m]||CR[e.tp].n)}</span><div><button type="button" class="b p" onclick="__hrDuv('${E(k)}',1)">Sim, contar</button><button type="button" class="b" onclick="__hrDuv('${E(k)}',0)">Não</button></div>`;document.body.appendChild(a);return}}
function cartaoDuv(){const L=duvidas().filter(([,e])=>noTablet(e)<e.s*.25);return L.length?`<div class="card hr-duv"><b>Estava estudando?</b>${L.map(([k,e])=>{const j=Object.keys(e.h).map(Number).sort((a,b)=>a-b);return`<div class="hr-r"><div class="hr-r-t"><b>${E(MN[e.m]||CR[e.tp].n)} · ${hm(e.s)}</b><small>${rotDia(e.d)}${j.length?`, ${hx(j[0]*5)} às ${hx((j[j.length-1]+1)*5)}`:''}${e.n?' · '+E(e.n):''}</small></div><button type="button" class="b p" onclick="__hrDuv('${E(k)}',1)">Contar</button><button type="button" class="b" onclick="__hrDuv('${E(k)}',0)">Não</button></div>`}).join('')}</div>`:''}
/* fecha a espera: conta, pergunta ou descarta */
function fechaEsp(resp){if(!ESP.s)return;const e=PT[ESP.c],[tp,m]=ESP.c.split('|'),lim=resp?(CONTA[m]?900:600):300;if(e&&ESP.s+LEU<=lim)contaTela(e,ESP.s,ESP.h);else if(ESP.s<3600)duvida({tp,m,s:ESP.s,h:ESP.h});ESP.s=0;ESP.h={}}
const LEU=120,ESP={c:'',s:0,h:{},m:''};let ultInt=Date.now();
const contaTela=(p,s,h)=>{p.liq+=s;for(const k in h)(p.h||(p.h={}))[k]=(p.h[k]||0)+h[k]};
/* marca as respostas dadas agora: o tempo delas já foi medido na tela */
function respondeu(ag){let n=0;for(let i=S.hist.length-1;i>=0&&S.hist[i]&&S.hist[i][0]>=ag-5000;i--){const x=S.hist[i];if(!x[3]){if(x[2]===undefined)x[2]='';x[3]=1;n++}}
 if(page==='enem'||page==='erros')for(const k in S.er||{}){const r=S.er[k];if(r&&r.t>=ag-5000&&!r.v){r.v=1;n++}}return n}
function videoAgora(){const a=window.__ytAtual;
 if(a&&a.leve)return null; /* vídeo de descanso: contado à parte, no relax.js */
 if(a&&a.ifr&&a.ifr.isConnected)return{k:String(a.k||'yt'),toc:a.st===1&&Date.now()-ultMsg<15000,dur:+a.d||0};
 const vs=[...document.querySelectorAll('video')].filter(v=>v.currentSrc||v.src);if(!vs.length)return null;
 const v=vs.find(x=>!x.paused&&!x.ended)||vs[0],src=v.currentSrc||v.src;
 return{k:'v:'+(v.dataset.vk||src),toc:!v.paused&&!v.ended&&v.readyState>2,dur:isFinite(v.duration)?v.duration:0,src}}
function infoVideo(v){let m='',n='';const inf=window.__aulaInfo&&window.__aulaInfo(v.k);
 if(inf){m=window.__aulaMat(v.k)||matAula(inf.curso,inf.t);n=`${inf.curso} · aula ${inf.n}${inf.t?' · '+inf.t:''}`}
 else{const pl=document.getElementById('ytPlayer');n=pl&&pl.getAttribute('aria-label')||'';if(v.src){let a=v.src;try{a=decodeURIComponent(a)}catch(e){}n=n||a.split('/').pop();m=codDe(a)}}
 if(!m&&n)m=codDe(n);return{m,n:String(n).slice(0,90)}}
/* em que horário o tempo líquido aconteceu: r.h5 = {5 minutos do dia, 0 a 287: segundos}; r.h0 = desde quando esse registro mede isso */
const N5=288,cinco=t=>{const x=new Date(t);return x.getHours()*12+Math.floor(x.getMinutes()/5)};
/* medidas antigas, por hora (hh) e meia hora (h2): espalha por igual dentro do período */
const h5De=r=>{if(r.h5)return r.h5;const v=r.h2||r.hh,k=r.h2?6:12;if(!v)return null;const o={};for(const h in v)for(let i=0;i<k;i++)o[h*k+i]=(+v[h]||0)/k;return o};
const poeH=(p,t,s)=>{const h=cinco(t);(p.h||(p.h={}))[h]=(p.h[h]||0)+s};
const juntaH=(r,p,ag)=>{if(!p.h)return;if(!r.h5){const v=h5De(r);r.h5=v||{};if(!v)r.h0=ag-p.liq*1000;delete r.hh;delete r.h2}for(const h in p.h)r.h5[h]=Math.round((+r.h5[h]||0)+p.h[h]);p.h=null};
const PV={},PT={};let ult=Date.now(),ultGrava=Date.now();
function matRecente(dia){const h=H();let m='',t=-1;for(const k in h){if(k[0]==='_')continue;const q=h[k];if(q&&typeof q==='object'&&q.c!=='rep'&&(!dia||q.d===dia)&&MN[q.m]&&!q.x&&(q.t||0)>t){t=q.t||0;m=q.m}}return m}
function grava(){const h=H(),dia=hoje(),ag=Date.now();let mud=false;
 for(const k in PV){const p=PV[k];if(p.ds>=180&&p.ds!==p.dg&&(!p.di||!(h[p.di]||{}).x)){p.dg=p.ds;const i=p.info||{};p.di=duvida({id:p.di,tp:'aula',m:i.m||'',s:p.ds,h:p.dh,k,n:i.n||'',dur:Math.round(p.dur||0)})||p.di;mud=true}}
 for(const k in PV){const p=PV[k];if(p.liq<1&&p.bru<1)continue;const key='av_'+dia+'_'+hs(k)+'_'+DEV;let r=h[key];
  if(!r||r.x)r=h[key]={d:dia,c:'aula',o:'auto',s:0,b:0,l:0,rf:0};if(r.rf==null)r.rf=+r.l||+r.s||0;
  if(p.info){if(p.info.m)r.m=p.info.m;if(p.info.n)r.n=p.info.n}if(!r.m)r.m=matRecente('')||'OE';if(p.dur>0)r.dur=Math.round(p.dur);
  r.b=Math.round((+r.b||0)+p.bru);r.rf=Math.round(r.rf+p.ref);r.l=Math.round((+r.l||0)+p.liq);r.s=r.dur?Math.min(r.l,r.dur):r.l;juntaH(r,p,ag);r.t=ag;p.liq=0;p.bru=0;p.ref=0;mud=true}
 for(const k in PT){const p=PT[k];if(p.liq<1&&p.bru<1)continue;const[c,mt]=k.split('|'),key='tl_'+dia+'_'+c+(mt?'_'+mt:'')+'_'+DEV;let r=h[key];
  if(!r||r.x)r=h[key]={d:dia,c,o:'tela',s:0,b:0,rf:0};if(r.rf==null)r.rf=+r.s||0;if(mt)r.m=mt;if(!r.m)r.m=c==='red'?'RD':matRecente(dia)||matRecente('')||'OE';r.b=Math.round((+r.b||0)+p.bru);r.rf=Math.round(r.rf+p.ref);r.s=Math.round((+r.s||0)+p.liq);juntaH(r,p,ag);r.t=ag;p.liq=0;p.bru=0;p.ref=0;mud=true}
 ultGrava=ag;if(mud){window.__ghLento=true;try{save()}catch(e){}finally{window.__ghLento=false}}}
setInterval(()=>{const ag=Date.now(),gap=ag-ult;ult=ag;
 /* com o cronômetro correndo o tempo já está sendo contado nele */
 if(!rodando()){const v=videoAgora(),dt=Math.min(gap,v&&v.toc?65000:5000)/1000,vis=document.visibilityState==='visible',inat=(ag-ultAt)/1000,mexeu=Math.max(ultAt,ultMov),ativo=ag-mexeu<PARADO*1000,c=PAG[page];
  /* aula tocando tem preferência; com a aula pausada, a página de questões aberta é que conta */
  if(v&&(v.toc||!c)){if(v.toc)ultPlay=ag;const aberto=vis&&(ag-ultPlay<300000||inat<300);if(c&&vis)respondeu(ag);
   if(v.toc||aberto){const p=PV[v.k]||(PV[v.k]={liq:0,bru:0,ref:0,dur:0});if(v.dur>0)p.dur=v.dur;if(!p.info)p.info=infoVideo(v);if(v.toc){const a=window.__ytAtual;if(a){if(Math.abs((a.t||0)-(p.vt||0))>20)p.sj=ag;p.vt=a.t||0}
     p.sin=Math.max(p.sin||ag,mexeu,p.sj||0);if(ag-p.sin>36e5){p.ds=(p.ds||0)+dt;const x=cinco(ag);(p.dh||(p.dh={}))[x]=(p.dh[x]||0)+dt}else{if(p.ds){if(p.ds<180){p.liq+=p.ds;for(const j in p.dh)(p.h||(p.h={}))[j]=(p.h[j]||0)+p.dh[j]}p.ds=0;p.dh=null;p.di=''}p.liq+=dt;poeH(p,ag,dt)}}p.bru+=dt;if(v.toc||(vis&&ativo))p.ref+=dt}}
  else if(vis&&c){const m=c==='quest'?matTela():window.__matPg?__matPg():'',k=m?c+'|'+m:c,p=PT[k]||(PT[k]={liq:0,bru:0,ref:0}),pa=(ag-mexeu)/1000,resp=respondeu(ag);
   if(ESP.s&&(mexeu>ultInt||resp))fechaEsp(resp);if(ESP.s&&ESP.c!==k)ESP.c=k;
   ultInt=mexeu;ESP.c=k;if(inat<300)p.bru+=dt;if(ativo)p.ref+=dt;
   if(pa<LEU){p.liq+=dt;poeH(p,ag,dt)}else if(ESP.s<3600){ESP.s+=dt;const x=cinco(ag);ESP.h[x]=(ESP.h[x]||0)+dt}}
  else if(ESP.s)fechaEsp(0);
  if(ag-mexeu<3000&&ag%4000<1000)pergunta()}
 if(ag-ultGrava>30000)grava()},1000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')grava()});
addEventListener('pagehide',()=>{fechaEsp(0);grava()});

/* ---------- conta de cada dia ---------- */
const memoSim=new Map();
/* quanto de cada matéria tinha o simulado: os novos guardam isso; nos antigos vem da prova oficial ou das matérias escolhidas */
function matSim(s){const key=s.d+'|'+(s.tipo||'');if(memoSim.has(key))return memoSim.get(key);const o={};
 if(s.mat&&typeof s.mat==='object'){for(const n in s.mat){const c=codDe(n);if(c)o[c]=(o[c]||0)+(+s.mat[n]||0)}}
 else{const t=String(s.tipo||''),mo=t.match(/CACD (\d{4}) · (manhã|tarde)/);
  if(mo&&typeof Q!=='undefined'){for(const q of Q)if(String(q.ano)===mo[1]&&q.turno===mo[2]){const c=codDe(q.materia);if(c)o[c]=(o[c]||0)+1}}
  else for(const part of t.split(/,\s*/)){const c=codDe(part);if(c)o[c]=1}}
 memoSim.set(key,o);return o}
/* confere a matéria de cada registro pelo módulo e pelo título da aula (v7: acabou "Geral e outras") */
/* confere uma vez a cada vez que o site abre: outro aparelho com o site antigo aberto ainda pode gravar a matéria errada */
let conferiu=false;
function migra(){if(conferiu&&!Object.values(H()).some(r=>r&&r.m==='GR'))return;const h=H(),L=Object.keys(h).filter(k=>k[0]!=='_'&&h[k]&&typeof h[k]==='object');
 const AI=window.AULAS_INST||[];if(!AI.length&&L.some(k=>/ · aula /.test(h[k].n||'')))return; /* espera a lista de aulas, porque o nome guardado é cortado */
 const inteiro=(c,t)=>{const x=AI.find(y=>y.nome===c),a=t&&x&&x.aulas.find(y=>String(y.t).startsWith(t));return a?a.t:t};
 let n=0;const poe=(r,m)=>{if(m&&r.m!==m){r.m=m;r.t=Date.now();n++}};
 for(const k of L){const r=h[k];if(r.c==='rep'){if(r.m==='GR')poe(r,'CU');continue}if(r.o==='man'&&r.m&&r.m!=='GR')continue;
  const p=/^(.*?) · aula [^·]+(?: · (.*))?$/.exec(r.n||'');if(p)poe(r,matAula(p[1],inteiro(p[1],p[2]||'')));else if(r.n)poe(r,codDe(r.n));if(r.m==='GR')r.m=''}
 /* tempo de tela sem nome: fica na matéria estudada mais perto, no mesmo dia ou no dia mais próximo */
 for(const k of L){const r=h[k];if(r.m||r.x||!(r.c==='aula'||r.o==='tela'||r.o==='auto'))continue;if(r.c==='red'){poe(r,'RD');continue}let b='',bd=1e18;
  for(const j of L){const q=h[j];if(j!==k&&q.c!=='rep'&&MN[q.m]&&!q.x){const dd=Math.abs((q.i||q.t||0)-(r.i||r.t||0))+(q.d===r.d?0:1e12);if(dd<bd){bd=dd;b=q.m}}}
  poe(r,b||'OE')}
 conferiu=true;if(!n&&h._mig&&h._mig.v>=7)return;h._mig={v:7,t:Date.now()};if(n){const D=DI();for(const d in D)if(D[d])D[d].f=''}
 window.__ghLento=true;try{save()}catch(e){}finally{window.__ghLento=false}}
function indice(){migra();const I={hist:{},rec:{},pres:{},sims:{},er:{},respT:{},cr:[],ini:''};const pr=d=>{if(d&&(!I.ini||d<I.ini))I.ini=d};
 for(const h of S.hist||[]){if(!h||!h[0])continue;const d=dstr(h[0]);(I.hist[d]=I.hist[d]||[]).push(h);pr(d)}
 const h=H();for(const k in h){if(k[0]==='_')continue;const r=h[k];if(r&&r.c==='pres'&&r.d&&r.h5){(I.pres[r.d]=I.pres[r.d]||[]).push(r);pr(r.d);continue}if(!r||typeof r!=='object'||!r.d||!CK[r.c])continue;(I.rec[r.d]=I.rec[r.d]||[]).push(r);pr(r.d);if(!r.x&&r.o==='crono'&&r.i&&r.f)I.cr.push([r.i,r.f])}
 for(const s of[].concat(S.sims||[],S.etests||[])){if(s&&s.d){const d=dstr(s.d);(I.sims[d]=I.sims[d]||[]).push(s);pr(d)}}
 for(const k in S.er||{}){const r=S.er[k];if(r&&r.t&&!r.v){const d=dstr(r.t);(I.er[d]=I.er[d]||[]).push(r.t);pr(d)}}
 /* respostas antigas do CACD, gravadas antes de guardar a matéria: acha a matéria pelo mesmo instante da resposta */
 if(typeof Q!=='undefined')for(const q of Q){const r=S.resp&&S.resp[q.id];if(r&&r.t)I.respT[r.t]=q.materia}
 const c=crono();if(c&&!c.pz)I.cr.push([c.i,Date.now()]);
 for(const d in DI())pr(d);
 return I}
/* horas do relógio de um dia: h[0..287], de 5 em 5 minutos, em segundos líquidos. Antes de 23/12/2026 a hora não era medida;
   nesses registros ela é estimada pelas sessões guardadas de cada vídeo (S.vt[..].l). sem = tempo lançado sem hora */
function novaH(d){const h=Array(N5).fill(0),z=dataDe(d);z.setHours(0,0,0,0);const t0=z.getTime();z.setDate(z.getDate()+1);const t1=z.getTime();let falta=0,sem=0,ap=0,corte=t1,certo=true;
 const poe=(a,b,s)=>{a=Math.max(a,t0);b=Math.min(b,t1);if(!(s>0))return;if(b-a<1000){h[cinco(Math.min(Math.max(a,t0),t1-1))]+=s;return}
  for(let x=a;x<b;){const y=new Date(x);y.setMinutes(y.getMinutes()-y.getMinutes()%5+5,0,0);const f=Math.min(b,y.getTime());h[cinco(x)]+=s*(f-x)/(b-a);x=f}};
 const reg=(r,s)=>{if(r.o==='crono'&&r.i&&r.f){poe(r.i,r.f,s);return}if(r.o==='man'){sem+=s;return}
  let u=0;const g=h5De(r);if(g){let q=0;for(const k in g)q+=+g[k]||0;u=Math.min(q,s);if(q>0)for(const k in g)h[k]+=(+g[k]||0)*u/q;if(r.h0)corte=Math.min(corte,r.h0)}if(s-u>=1)falta+=s-u};
 const fim=()=>{if(falta>=30){const W=[];let w=0;if(!(window.AULAS_INST||[]).length)certo=false;
   for(const k in S.vt||{}){if(k.slice(0,3)!=='yt:'||!window.__aulaInfo||!window.__aulaInfo(k))continue;const l=(S.vt[k]&&S.vt[k].l||[]).slice().sort((a,b)=>a.i-b.i);
    l.forEach((x,i)=>{if(!(x.i<corte&&x.i<t1))return;let s=Math.max(0,(x.ate||0)-(x.de||0));if(l[i+1])s=Math.min(s,(l[i+1].i-x.i)/1000);if(s<5||x.i+s*1000<=t0)return;W.push([x.i,s]);w+=s})}
   if(w>=60){for(const[i,s]of W)poe(i,i+s*1000,falta*s/w);ap=1}else sem+=falta}
  return{h:h.map(x=>Math.round(x)),ap,sem:Math.round(sem),certo}};
 return{poe,reg,fim}}
function calcDia(d,I){const L={},B={},M={},R={},HR=novaH(d);let temR=false;for(const c of CAT){L[c.k]=0;B[c.k]=0;R[c.k]=0}
 const addM=(m,s)=>{if(s>0){const k=MN[m]?m:'';M[k]=(M[k]||0)+s}};
 const dentro=t=>I.cr.some(([a,b])=>t>=a&&t<=b);
 for(const r of I.rec[d]||[]){if(r.x)continue;const s=+r.s||0,b=r.b!=null?+r.b:s;L[r.c]+=s;B[r.c]+=b;if(r.rf!=null)temR=true;R[r.c]+=r.rf!=null?+r.rf:s;addM(r.m,s);HR.reg(r,s)}
 /* simulados e testes de nota: a duração, dividida entre as matérias pelo número de itens */
 const fins=[];
 for(const s of I.sims[d]||[]){fins.push(s.d);if(!(s.dur>0)||dentro(s.d))continue;const du=Math.min(s.dur,6*3600);L.sim+=du;B.sim+=du;R.sim+=du;HR.poe(s.d-du*1000,s.d,du);
  const o=matSim(s),tt=Object.values(o).reduce((a,b)=>a+b,0);if(tt)for(const m in o)addM(m,du*o[m]/tt);else addM('',du)}
 /* respostas antigas, de antes da medida na tela (24/12/2026): o tempo entre uma resposta e a seguinte (pausa de mais de 6 min conta 2 min), na matéria da questão respondida;
    as respostas lançadas de uma vez na entrega de um simulado ficam de fora, porque o simulado já conta */
 const ev=[];
 for(const x of I.hist[d]||[]){const t=x[0];if(x[3]||dentro(t)||fins.some(f=>t<=f&&t>=f-15000))continue;ev.push([t,MN[x[2]]?x[2]:codDe(I.respT[t])])}
 for(const t of I.er[d]||[])if(!dentro(t)&&!fins.some(f=>t<=f&&t>=f-15000))ev.push([t,'']);
 ev.sort((a,b)=>a[0]-b[0]);let p=0;for(const[t,m]of ev){const s=p&&t-p<=6*60000?(t-p)/1000:120;L.quest+=s;addM(m,s);HR.poe(t-s*1000,t,s);p=t}
 const HH=HR.fim();
 /* escrita no tablet: em cada 5 minutos vale o maior entre o que o computador mediu e o que foi escrito, para nada contar em dobro */
 for(const r of I.pres[d]||[])for(const k in r.h5){const ex=Math.min(300,+r.h5[k]||0)-HH.h[k];if(ex<1)continue;let q=null,qd=13;for(const x of I.rec[d]||[])if(!x.x&&x.h5&&MN[x.m])for(const j in x.h5){const w=Math.abs(j-k);if(+x.h5[j]>0&&w<qd){qd=w;q=x}}
  const c=q?(q.c==='aula'?'rev':q.c):'quest';HH.h[k]+=ex;L[c]+=ex;addM(r.m||(q&&q.m)||'MA',ex)}
 const o=resumo(L,B,M,temR?R:null);o.H=HH;return o}
/* totR = o bruto que aparece na tela: sem o tempo parado. Só existe a partir de 23/12/2026, quando começou a ser medido.
   totB = tudo o que passou na tela, guardado no diário para não perder dado, mas nunca mostrado */
function resumo(L,B,M,R){let totR=R?0:null,tot=0,totB=0,at=0,pa=0;for(const c of CAT){B[c.k]=Math.max(B[c.k],L[c.k]);if(R){R[c.k]=Math.min(B[c.k],Math.max(+R[c.k]||0,L[c.k]));totR+=R[c.k]}tot+=L[c.k];totB+=B[c.k];if(c.at)at+=L[c.k];else pa+=L[c.k]}return{L,B,M,R:R||null,tot,totB,totR,at,pa}}
/* diário: cada dia fica anotado (líquido, bruto e matérias) e não muda mais, a não ser que chegue coisa nova daquele dia */
const comp=o=>{const r={};for(const k in o){const v=Math.round(o[k]);if(v>0)r[k]=v}return r};
function fp(d,I){const r=I.rec[d]||[];let mx=0;for(const x of r)if((x.t||0)>mx)mx=x.t;return[(I.hist[d]||[]).length,(I.er[d]||[]).length,(I.sims[d]||[]).length,r.length,mx].join('.')+(I.pres[d]?'p'+Math.max(...I.pres[d].map(x=>x.t||0)):'')}
const guardaH=(sn,H)=>{if(!H.certo)return;delete sn.h;delete sn.h2;sn.h5=comp(H.h);if(H.ap)sn.ha=1;if(H.sem)sn.hs=H.sem};
function dia(d,I){const D=DI(),f=fp(d,I),sn=D[d];
 if(sn&&sn.f===f&&d!==hoje()){const L={},B={};for(const c of CAT){L[c.k]=+(sn.l&&sn.l[c.k])||0;B[c.k]=+(sn.b&&sn.b[c.k])||0}const o=resumo(L,B,Object.assign({},sn.m||{}),sn.r?Object.assign({},sn.r):null);
  if(sn.h5){o.H={h:Array.from({length:N5},(_,i)=>+sn.h5[i]||0),ap:sn.ha||0,sem:sn.hs||0}}else{o.H=calcDia(d,I).H;guardaH(sn,o.H)}return o}
 const o=calcDia(d,I);if(o.tot>=1||o.totB>=1||sn)D[d]={f,t:Date.now(),l:comp(o.L),b:comp(o.B),m:comp(o.M),...(o.R?{r:comp(o.R)}:{})},guardaH(D[d],o.H);return o}
let memoHR=null,memoHRt=0;
window.__hrMateria=n=>{try{if(memoHR&&memoHR.n===n&&Date.now()-memoHRt<3000)return memoHR.o;const I=indice(),o={};
 for(const d of ultDias(n)){const x=dia(d,I);for(const c in x.M)if(MN[c])o[MN[c]]=(o[MN[c]]||0)+x.M[c]}
 memoHR={n,o};memoHRt=Date.now();return o}catch(e){return null}};
window.__hrDia=d=>{grava();const I=indice();return dia(d||hoje(),I)};

/* ---------- pedaços da página ---------- */
const cor=k=>`var(--h-${k})`;
function barraMeta(o,m){const esc_=Math.max(m,o.tot)||1,falta=Math.max(0,m-o.tot);
 const seg=CAT.filter(c=>o.L[c.k]>=30).map(c=>`<i style="flex-grow:${o.L[c.k]/esc_};background:${cor(c.k)}"></i>`).join('')+(falta>0?`<i class="falta" style="flex-grow:${falta/esc_}"></i>`:'');
 return`<div class="hr-meta-bar" role="img" aria-label="${hm(o.tot)} líquidas de ${fh(meta())} de meta">${seg}</div>`}
function leg14M(d14,T){const t={};for(const d of d14)for(const c in T[d].M)t[c]=(t[c]||0)+T[d].M[c];
 const L=[...MATS.map(([c,n])=>[c,n]),['','Sem matéria']].filter(([c])=>(t[c]||0)>=30).sort((a,b)=>t[b[0]]-t[a[0]]);
 return L.length?`<ul class="hr-leg hr-leg14 hr-leg14m">${L.map(([c,n])=>`<li><i style="background:${MC[c]}"></i><span>${n}</span><b>${hm(t[c])}</b></li>`).join('')}</ul>`:''}
function legenda(o,nq){const grupo=(at,t)=>{const R=o.R||{},L=CAT.filter(c=>c.at===at&&(o.L[c.k]>=30||R[c.k]>=60));if(!L.length)return'';
  return`<li class="hr-lg-h">${t}</li>`+L.map(c=>{const l=o.L[c.k],b=R[c.k]||0;
  return`<li><i style="background:${cor(c.k)}"></i><span>${c.n}</span><b>${hm(l)}</b><em>${[c.k==='quest'&&nq?`${nq} ${nq===1?'respondida':'respondidas'}${l>=30?', '+rel(l/nq)+' cada':''}`:'',b-l>=60?'bruto '+hk(b):''].filter(Boolean).join(' · ')}</em></li>`}).join('')};
 const h=grupo(0,'Passivas')+grupo(1,'Ativas');return h?`<ul class="hr-leg">${h}</ul>`:''}
function mini(o){return`<div class="hr-mini"><div><small>Bruto</small><b>${o.totR!=null?hk(o.totR):'–'}</b><small>${o.totR>=60?'aproveitou '+pc(o.tot,o.totR):''}</small></div>
 <div><small>Ativas</small><b>${hk(o.at)}</b><small>${o.tot>=60?pc(o.at,o.tot)+' do líquido':''}</small></div>
 <div><small>Passivas</small><b>${hk(o.pa)}</b><small>${o.tot>=60?pc(o.pa,o.tot)+' do líquido':''}</small></div></div>`}
let vis14=ls.get('itinerario_hr_vis')==='mat'?'mat':'tipo';
const MC={LP:'#2f6fdb',LI:'#e0902a',LF:'#8b5cf6',LE:'#e5484d',HB:'#0f9d7a',HM:'#14a3b8',GE:'#7c9a2d',PI:'#d6409f',EC:'#b45f06',DI:'#5b6578',RD:'#c2410c',LG:'#64748b',RL:'#7e6bb5',IN:'#0284c7',IE:'#db2777',MA:'#ca8a04',CN:'#16a34a',CU:'#9333ea',OE:'#78716c','':'#9aa4a6'};
const itens=o=>vis14==='mat'?[...MATS.map(([c,n])=>({k:c,n,v:o.M[c]||0,b:0})),{k:'',n:'Sem matéria',v:o.M['']||0,b:0}].filter(x=>x.v>=30).map(x=>({k:x.k,n:x.n,v:x.v,b:0,cor:MC[x.k]})):CAT.filter(c=>o.L[c.k]>=30).map(c=>({k:c.k,n:c.n,v:o.L[c.k],b:(o.R||{})[c.k]||0,cor:cor(c.k)}));
window.__hrVis=v=>{vis14=v==='mat'?'mat':'tipo';ls.set('itinerario_hr_vis',vis14);render()};
function detalhe(d,o){const it=itens(o);
 return`<b>${rotDia(d)}</b> · ${o.tot>=30?`${hm(o.tot)} líquidas${o.totR!=null?` · ${hm(o.totR)} brutas`:''} · ${pc(o.at,o.tot)} ativas`:'nada registrado'}${it.length?`<span class="hr-det-l">${it.map(c=>`<span><i style="background:${c.cor}"></i>${c.n} ${hk(c.v)}${c.b-c.v>=60?` <em>(bruto ${hk(c.b)})</em>`:''}</span>`).join('')}</span>`:''}`}
let GD={};
window.__hrVer=d=>{const o=GD[d];if(!o)return;const el=document.getElementById('hrDet');if(el)el.innerHTML=detalhe(d,o);
 document.querySelectorAll('.hr-col').forEach(b=>b.classList.toggle('hr-on',b.dataset.d===d));
 document.querySelectorAll('.hr-x span').forEach(s=>s.classList.toggle('hr-on',s.dataset.d===d))};
function grafico(dias,T){GD={};for(const d of dias)GD[d]=T[d];
 const m=meta()*3600,mx=Math.max(m,...dias.map(d=>T[d].tot)),passo=mx<=5*3600?3600:mx<=10*3600?2*3600:4*3600,topo=Math.ceil(mx*1.1/passo)*passo,y=v=>(v/topo*100).toFixed(2)+'%';
 const ticks=[];for(let v=0;v<=topo;v+=passo)ticks.push(v);
 const cols=dias.map(d=>{const o=T[d],it=itens(o);
  const lab=`${rotDia(d)}: ${o.tot>=30?hm(o.tot)+' líquidas'+(o.totR!=null?', '+hm(o.totR)+' brutas':''):'nada registrado'}${it.length?'. '+it.map(c=>`${c.n} ${hm(c.v)}`).join(', '):''}`;
  return`<button type="button" class="hr-col${d===hoje()?' hr-on':''}" data-d="${d}" aria-label="${E(lab)}" onclick="__hrVer('${d}')" onmouseenter="__hrVer('${d}')" onfocus="__hrVer('${d}')"><span class="hr-pilha" style="height:${y(o.tot)}">${it.map(c=>`<i style="flex-grow:${c.v};background:${c.cor}"></i>`).join('')}</span></button>`}).join('');
 const xs=dias.map(d=>`<span data-d="${d}" class="${d===hoje()?'hr-on':''}">${+d.slice(8)}</span>`).join('');
 return`<div class="hr-graf" role="group" aria-label="Horas líquidas por dia nos últimos ${dias.length} dias, com a meta de ${fh(meta())}">
  <div class="hr-y" aria-hidden="true">${ticks.map(v=>`<span style="bottom:${y(v)}">${v?Math.round(v/3600)+'h':'0'}</span>`).join('')}</div>
  <div class="hr-plot">${ticks.slice(1).map(v=>`<i class="hr-gl" style="bottom:${y(v)}"></i>`).join('')}
   <div class="hr-cols" style="grid-template-columns:repeat(${dias.length},minmax(0,1fr))">${cols}</div>
   <div class="hr-metal" style="bottom:${y(m)}" aria-hidden="true"></div></div>
  <div class="hr-mlab" aria-hidden="true"><span style="bottom:${y(m)}">Meta<br>${fh(meta())}</span></div>
  <div class="hr-x" aria-hidden="true" style="grid-template-columns:repeat(${dias.length},minmax(0,1fr))">${xs}</div></div>`}
/* por matéria: barras das horas líquidas; a marca mostra quanto seria se o tempo seguisse o peso da matéria na prova */
let perMat='30',nDiario=30,todosRegs=false,aviso='';
window.__hrPer=v=>{perMat=v;render();const el=document.getElementById('hrMat');if(el)el.scrollIntoView({block:'nearest'})};
window.__hrMais=()=>{nDiario+=60;render()};
window.__hrTodos=()=>{todosRegs=true;render()};
function porMateria(I){const dias=perMat==='tudo'?(I.ini?diasDesde(I.ini):[hoje()]):ultDias(+perMat),o={};let sem=0;
 for(const d of dias){const x=dia(d,I);for(const c in x.M){if(MN[c])o[c]=(o[c]||0)+x.M[c];else sem+=x.M[c]}}
 const nQ={};let tq=0;if(typeof Q!=='undefined')for(const q of Q){const c=codDe(q.materia);if(c){nQ[c]=(nQ[c]||0)+1;tq++}}
 /* a marca do peso na prova usa só as matérias que têm questões (Redação fica fora da conta) */
 const tot=MATS.reduce((s,[c])=>s+(o[c]||0),0),totR=MATS.reduce((s,[c])=>s+(nQ[c]?(o[c]||0):0),0),ref=c=>tq&&totR?totR*(nQ[c]||0)/tq:0;
 const L=MATS.map(([c,n])=>({c,n,v:o[c]||0,r:ref(c)})).filter(x=>x.v>=30||x.r>0).sort((a,b)=>b.v-a.v||b.r-a.r),mx=Math.max(1,...L.map(x=>Math.max(x.v,x.r)),sem);
 const f=window.__fraca&&window.__fraca();
 return`<div class="card hr-mat" id="hrMat"><div class="hr-topo"><b>Por matéria</b>
  <div class="chips hr-per" role="group" aria-label="Período">${[['7','7 dias'],['30','30 dias'],['tudo','Tudo']].map(([v,t])=>`<button type="button" class="chip${perMat===v?' on':''}" aria-pressed="${perMat===v}" onclick="__hrPer('${v}')">${t}</button>`).join('')}</div></div>
  ${tot+sem>=60?`<p class="sub hr-mat-s"><i class="hr-tk-ex" aria-hidden="true"></i> = peso na prova</p><div class="hr-mrs">${L.map(x=>`<div class="hr-mr${f&&f.mat===x.n?' foco':''}"><span class="hr-mn">${E(x.n)}</span><span class="hr-mb" role="img" aria-label="${E(x.n)}: ${hm(x.v)}; pelo peso na prova seria ${hm(x.r)}"><i style="width:${(x.v/mx*100).toFixed(1)}%"></i>${x.r?`<u style="left:${(x.r/mx*100).toFixed(1)}%"></u>`:''}</span><b>${hk(x.v)}</b></div>`).join('')}
   ${sem>=60?`<div class="hr-mr sem"><span class="hr-mn">Sem matéria</span><span class="hr-mb"><i style="width:${(sem/mx*100).toFixed(1)}%"></i></span><b>${hk(sem)}</b></div>`:''}</div>`
   :'<p class="sub" style="margin:0">Sem horas com matéria nesse período.</p>'}</div>`}
/* repertório */
const repL=()=>Object.entries(H()).filter(([k,r])=>k[0]!=='_'&&r&&r.c==='rep'&&!r.x&&r.d&&+r.s>=1);
const repDe=ds=>repL().reduce((s,[,r])=>s+(ds.includes(r.d)?+r.s:0),0);
let repTodos=false;window.__hrRepTodos=()=>{repTodos=true;render()};
window.__hrRepNovo=()=>{const d=document.getElementById('hrLanca'),s=document.getElementById('hrC'),n=document.getElementById('hrN');if(!d||!s)return;d.open=true;s.value='rep';if(n)n.placeholder='Ex.: vídeo sobre a China e a soja';d.scrollIntoView({block:'center'});if(n)n.focus({preventScroll:true})};
function cartaoRep(){const L=repL().filter(([,r])=>+r.s>=30).sort((a,b)=>b[1].d.localeCompare(a[1].d)||(b[1].t||0)-(a[1].t||0)),d30=ultDias(30),M={};
 for(const[,r]of L)if(d30.includes(r.d)){const m=MN[r.m]?r.m:'CU';M[m]=(M[m]||0)+(+r.s)}
 const mt=Object.entries(M).sort((a,b)=>b[1]-a[1]);
 return`<div class="card hr-rep" id="hrRep"><div class="hr-topo"><b>🌍 Repertório</b><button type="button" class="b" onclick="__hrRepNovo()">Lançar repertório</button></div>
  <div class="hr-mini"><div><small>Hoje</small><b>${hk(repDe([hoje()]))}</b></div><div><small>7 dias</small><b>${hk(repDe(ultDias(7)))}</b></div><div><small>30 dias</small><b>${hk(repDe(d30))}</b></div></div>
  ${mt.length?`<ul class="hr-leg hr-leg14m">${mt.map(([c,s])=>`<li><i style="background:${MC[c]}"></i><span>${MN[c]}</span><b>${hm(s)}</b></li>`).join('')}</ul>`:''}
  ${L.length?(repTodos?L:L.slice(0,5)).map(([k,r])=>`<div class="hr-r"><i class="hr-sw" style="background:${MC[MN[r.m]?r.m:'CU']}"></i><div class="hr-r-t"><b>${E(r.n||'Repertório')}</b><small>${rotDia(r.d)} · ${hm(r.s)}${MN[r.m]?' · '+E(MN[r.m]):''}</small></div><button type="button" class="b hr-del" aria-label="Apagar este repertório" onclick="__hrDel('${E(k)}')">🗑</button></div>`).join('')+(!repTodos&&L.length>5?`<button type="button" class="b hr-mais" onclick="__hrRepTodos()">Mostrar todos os ${L.length}</button>`:'')
   :'<p class="sub" style="margin:0">Nada lançado ainda.</p>'}</div>`}
const optMat=sel=>`<option value="">Sem matéria</option>${MATS.map(([c,n])=>`<option value="${c}"${c===sel?' selected':''}>${n}</option>`).join('')}`;

/* ---------- por horário: um dia e a média ----------
   cada ponto = minutos estudados em 1 hora; o intervalo (10, 15, 30 ou 60 min) é de quanto em quanto tempo essa hora anda.
   Quanto menor o intervalo, mais pontos e mais suave a linha */
let hdDia='',hdN=[7,14,30].includes(+ls.get('itinerario_hr_hn'))?+ls.get('itinerario_hr_hn'):14,hdG=[10,15,30,60].includes(+ls.get('itinerario_hr_gap'))?+ls.get('itinerario_hr_gap'):10;
const hrPinta=()=>{const e=document.getElementById('hrHora');if(e)e.outerHTML=cartaoHora(indice())};
window.__hrHd=d=>{SELH.d=null;hdDia=d>=hoje()?'':d;hrPinta()};
window.__hrHn=n=>{hdN=n;ls.set('itinerario_hr_hn',String(n));hrPinta()};
window.__hrGap=n=>{hdG=n;ls.set('itinerario_hr_gap',String(n));hrPinta()};
const hx=m=>{m%=1440;const q=m%60;return Math.floor(m/60)+'h'+(q?String(q).padStart(2,'0'):'')},faixaH=m=>`${hx(m)} às ${hx(m+60)}`,mi=s=>{const m=Math.round(s/60);return m>=60?hk(s):m+' min'};
/* da hora a até o fim da hora b: [[minuto em que a hora começa, segundos estudados nela, altura da linha], ...]
   a altura é a média com os vizinhos de até 25 min (pesos em sino), para a linha não ter quina; em 1 h é o valor puro */
const janelas=(h,a,b)=>{const L=[],so=k=>{let v=0;for(let i=0;i<12;i++)v+=h[k+i]||0;return Math.min(3600,v)};
 for(let m=a*60;m<=b*60;m+=hdG){const v=so(m/5);let y=v;if(hdG<60){let w=0;y=0;for(let j=-5;j<=5;j++){const q=1+Math.cos(Math.PI*j/6);w+=q;y+=q*so(m/5+j)}y/=w}L.push([m,v,y])}return L};
const picoJ=L=>L.reduce((x,y)=>y[1]>x[1]?y:x,L[0]);
/* curva suave que passa por todos os pontos sem inventar pico nem descer abaixo de zero (cúbica monótona) */
function curva(P){const n=P.length,D=[],m=[];for(let i=0;i<n-1;i++)D.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
 for(let i=0;i<n;i++){const a=D[i-1],b=D[i];m.push(i===0||i===n-1||a*b<=0?0:2*a*b/(a+b))}
 const f=x=>x.toFixed(1);let s=`M${f(P[0][0])} ${f(P[0][1])}`;for(let i=0;i<n-1;i++){const[x,y]=P[i],[X,Y]=P[i+1],d=(X-x)/3;s+=`C${f(x+d)} ${f(y+m[i]*d)} ${f(X-d)} ${f(Y-m[i+1]*d)} ${f(X)} ${f(Y)}`}return s}
let GH={};
/* trecho escolhido com o dedo (segurar e arrastar): SELH[gráfico] = [minuto inicial, minuto final], de 5 em 5 min */
const SELH={d:null,m:null};
const somaSel=(h,[a,b])=>{let v=0;for(let k=a/5;k<b/5;k++)v+=h[k]||0;return v};
const textoSel=(id,h)=>{const q=SELH[id],v=somaSel(h,q),f=q[1]%1440?hx(q[1]):'24h';return`${hx(q[0])} às ${f}: ${v>=30?(id==='m'?'média de ':'')+mi(v):'nada'}`};
function graficoH(id,L,a,b,rot,fixo,h){const mx=Math.max(...L.map(x=>x[2])),topo=fixo?3600:Math.max(600,Math.ceil(mx/600)*600),tk=[topo/2,topo],tot=(b-a+1)*60,X=m=>(m+30-a*60)/tot*1000,Y=v=>100-v/topo*100,cv=curva([[0,Y(L[0][2])],...L.map(([m,,y])=>[X(m),Y(y)]),[1000,Y(L[L.length-1][2])]]);
 GH[id]={L,topo,a,tot,i:-1,h};const q=SELH[id],pc=m=>((m-a*60)/tot*100).toFixed(2)+'%',sl=q?` style="left:${pc(q[0])};right:${(100-(q[1]-a*60)/tot*100).toFixed(2)}%"`:' hidden';const hs=[],ps=b-a<6?1:b-a<12?2:3;for(let h=a;h<=b+1;h+=ps)hs.push(h);
 return`<div class="hh-g"><div class="hh-y" aria-hidden="true">${tk.map(v=>`<span style="bottom:${v/topo*100}%">${Math.round(v/60)}${v===topo?' min':''}</span>`).join('')}</div>
  <div class="hh-p" tabindex="0" role="img" aria-label="${E(rot)}: ${L.filter(x=>x[0]%60===0&&x[1]>=60).map(x=>faixaH(x[0])+', '+mi(x[1])).join('; ')||'nada'}" onpointermove="__hrHm(event,this,'${id}')" onpointerdown="__hrHd0(event,this,'${id}')" onpointerup="__hrHs(event,this,'${id}')" onpointercancel="__hrHs(event,this,'${id}')" oncontextmenu="event.preventDefault()" onkeydown="__hrHk(event,this,'${id}')">${tk.map(v=>`<i class="hr-gl" style="bottom:${v/topo*100}%"></i>`).join('')}<svg class="hh-s" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path class="hh-ar" d="${cv}L1000 100L0 100Z"/><path class="hh-li" d="${cv}"/></svg><div class="hh-se"${sl}></div><u class="hh-cu" hidden></u><b class="hh-pt" hidden></b></div>
  <div class="hh-x" aria-hidden="true">${hs.map(h=>`<span style="left:${(h-a)/(b-a+1)*100}%">${h%24}h</span>`).join('')}</div></div>`}
function marcaH(el,id,i){const g=GH[id];if(!g)return;i=Math.max(0,Math.min(g.L.length-1,i));if(g.i===i)return;g.i=i;const[m,v,y]=g.L[i],x=(m+30-g.a*60)/g.tot*100+'%',c=el.querySelector('.hh-cu'),p=el.querySelector('.hh-pt');
 c.hidden=p.hidden=false;c.style.left=p.style.left=x;p.style.bottom=y/g.topo*100+'%';const t=el.closest('.hh-g').nextElementSibling;if(t)t.textContent=`${faixaH(m)}: ${v>=30?mi(v):'nada'}`}
/* tocar mostra a hora daquele ponto; segurar e arrastar escolhe um trecho; pegar numa ponta do trecho ajusta só ela */
let ARR=null;
const minEm=(e,el,g)=>{const q=el.getBoundingClientRect();return Math.max(0,Math.min(g.tot,(e.clientX-q.left)/q.width*g.tot))+g.a*60};
const linhaH=el=>el.closest('.hh-g').nextElementSibling;
function pintaSel(el,id){const g=GH[id],q=SELH[id],b=el.querySelector('.hh-se');if(!q){b.hidden=true;return}
 b.hidden=false;b.style.left=(q[0]-g.a*60)/g.tot*100+'%';b.style.right=100-(q[1]-g.a*60)/g.tot*100+'%';el.querySelector('.hh-cu').hidden=el.querySelector('.hh-pt').hidden=true;g.i=-1;const t=linhaH(el);if(t)t.textContent=textoSel(id,g.h)}
window.__hrHd0=(e,el,id)=>{const g=GH[id];if(!g||(e.pointerType==='mouse'&&e.button))return;const m=minEm(e,el,g),q=SELH[id],px=g.tot/el.getBoundingClientRect().width,perto=(e.pointerType==='mouse'?8:20)*px;let fixo=m,ajuste=false;
 if(q){const d0=Math.abs(m-q[0]),d1=Math.abs(m-q[1]);if(Math.min(d0,d1)<=perto){fixo=d0<d1?q[1]:q[0];ajuste=true}}
 ARR={id,el,x:e.clientX,fixo,ajuste,andou:false,p:e.pointerId};try{el.setPointerCapture(e.pointerId)}catch(x){}};
window.__hrHm=(e,el,id)=>{const g=GH[id];if(!g)return;
 if(ARR&&ARR.id===id&&ARR.p===e.pointerId){if(!ARR.andou&&Math.abs(e.clientX-ARR.x)<6)return;ARR.andou=true;const m=minEm(e,el,g),pg=Math.min(8,2.5*g.tot/el.getBoundingClientRect().width),c=v=>{const w=Math.round(v/30)*30;return Math.abs(v-w)<=pg?w:Math.round(v/5)*5};let a=c(Math.min(m,ARR.fixo)),b=c(Math.max(m,ARR.fixo));if(b-a<5){if(b+5<=g.a*60+g.tot)b=a+5;else a=b-5}SELH[id]=[a,b];pintaSel(el,id);return}
 if(e.pointerType==='mouse'&&!SELH[id])marcaH(el,id,Math.round((minEm(e,el,g)-g.a*60-30)/hdG))};
window.__hrHs=(e,el,id)=>{const g=GH[id],A=ARR;ARR=null;if(!A||!g||A.id!==id||A.andou||e.type==='pointercancel')return;SELH[id]=null;pintaSel(el,id);g.i=-1;marcaH(el,id,Math.round((minEm(e,el,g)-g.a*60-30)/hdG))};
window.__hrHk=(e,el,id)=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0,g=GH[id];if(!d||!g)return;e.preventDefault();
 if(e.shiftKey){const q=SELH[id]||[g.a*60+(g.i<0?0:g.L[g.i][0]-g.a*60),g.a*60+(g.i<0?0:g.L[g.i][0]-g.a*60)+(d>0?0:5)];SELH[id]=[q[0],Math.max(q[0]+5,Math.min(g.a*60+g.tot,q[1]+d*5))];pintaSel(el,id);return}
 SELH[id]=null;pintaSel(el,id);marcaH(el,id,g.i<0?0:g.i+d)};
function cartaoHora(I){const D30=ultDias(30),T={};for(const d of D30)T[d]=dia(d,I);const ds=hdDia||hoje();if(!T[ds])T[ds]=dia(ds,I);
 const H=T[ds].H,som=H.h.reduce((x,y)=>x+y,0),mais=(d,n)=>{const x=dataDe(d);x.setDate(x.getDate()+n);return dstr(x)};
 const com=ultDias(hdN).filter(d=>T[d].H.h.reduce((x,y)=>x+y,0)>=60),med=Array.from({length:N5},(_,k)=>com.length?com.reduce((s,d)=>s+T[d].H.h[k],0)/com.length:0);
 /* só o trecho com estudo: da primeira hora estudada até a última; hoje vai até a hora de agora, nunca além dela */
 const faixa=(h,k,fim)=>{let a=-1,b=-1;for(let i=0;i<24;i++){let v=0;for(let j=0;j<12;j++)v+=h[i*12+j]||0;if(v>=(k==='d'?60:30)){if(a<0)a=i;b=i}}if(a<0)return null;if(fim!=null)b=Math.max(b,fim);const q=SELH[k];if(q){a=Math.min(a,Math.floor(q[0]/60));b=Math.max(b,Math.ceil(q[1]/60)-1)}return[a,b]};
 const fd=faixa(H.h,'d',ds===hoje()?new Date().getHours():null),fm=faixa(med,'m'),J=fd?janelas(H.h,...fd):[[0,0,0]],M=fm?janelas(med,...fm):[[0,0,0]],pj=picoJ(J),pm=picoJ(M);
 const obs=[H.ap?'horário aproximado':'',H.sem>=60?mi(H.sem)+' sem horário':''].filter(Boolean).join(' · ');
 return`<div class="card hh" id="hrHora"><div class="hr-topo"><b>Hora por hora</b><div class="hh-nav"><button type="button" class="b" aria-label="Dia anterior" onclick="__hrHd('${mais(ds,-1)}')">‹</button><span>${rotDia(ds)}</span><button type="button" class="b" aria-label="Dia seguinte"${ds===hoje()?' disabled':''} onclick="__hrHd('${mais(ds,1)}')">›</button></div></div>
  <div class="hh-gap"><span>Intervalo</span><div class="chips hr-per" role="group" aria-label="Intervalo da linha">${[10,15,30,60].map(n=>`<button type="button" class="chip${n===hdG?' on':''}" aria-pressed="${n===hdG}" onclick="__hrGap(${n})">${n===60?'1 h':n+' min'}</button>`).join('')}</div></div>
  ${fd?graficoH('d',J,...fd,'Minutos líquidos por hora, '+rotDia(ds),true,H.h):''}
  <p class="hh-d" aria-live="polite">${SELH.d?textoSel('d',H.h):som>=60?`${hm(som)} · mais das ${faixaH(pj[0])} (${mi(pj[1])})`:'Nada com horário neste dia'}</p>${obs?`<p class="sub hh-o">${obs}</p>`:''}
  <div class="hr-topo hh-t"><b>Média por hora</b><div class="chips hr-per" role="group" aria-label="Período da média">${[7,14,30].map(n=>`<button type="button" class="chip${n===hdN?' on':''}" aria-pressed="${n===hdN}" onclick="__hrHn(${n})">${n} dias</button>`).join('')}</div></div>
  ${fm?graficoH('m',M,...fm,'Média de minutos líquidos por hora',false,med):''}
  <p class="hh-d" aria-live="polite">${SELH.m?textoSel('m',med):com.length?`Pico das ${faixaH(pm[0])}: média de ${mi(pm[1])}`:'Nada com horário nesse período'}</p>${com.length?`<p class="sub hh-o">média de ${com.length} dia${com.length>1?'s':''} com estudo</p>`:''}</div>`}

/* ---------- total até o CACD: 6.000 h líquidas (estimativa), prova em meados do ano ---------- */
const PL={tot:6000,g:[['História do Brasil e Mundial',['HB','HM'],1400],['Economia e Direito',['EC','DI','LG'],1300],['Política Internacional e Geografia',['PI','GE'],1200],['Português e Redação',['LP','RD'],1100],['Inglês e Espanhol',['LI','LE'],1000]],
 f:[['2027-03-31','até mar/2027',4],['2027-06-30','abr a jun/2027',5.5],['9999','de jul/2027 até a prova',7]]};
const planoAno=()=>{const p=H()._plano;return p&&+p.a===2030?2030:2029};
window.__hrPlano=a=>{H()._plano={a:a===2030?2030:2029,t:Date.now()};save();render()};
const n0=v=>Math.round(v).toLocaleString('pt-BR');
/* só soma o que cai no CACD: Raciocínio Lógico, Informática, Inteligência Emocional etc. ficam de fora */
const NOPL=new Set(['',...PL.g.flatMap(g=>g[1])]);
function contaPlano(I){let s=0;const M={};for(const d of(I.ini?diasDesde(I.ini):[hoje()])){const x=dia(d,I);for(const c in x.M){M[c]=(M[c]||0)+x.M[c];if(NOPL.has(c))s+=x.M[c]}}
 const feito=Math.max(0,s)/3600,falta=Math.max(0,PL.tot-feito),ano=planoAno(),dias=Math.max(1,Math.round((new Date(ano,6,1,12)-dataDe(hoje()))/864e5));
 return{feito,falta,ano,dias,pd:falta/dias,M}}
function cartaoPlano(I){const p=contaPlano(I),hj=hoje(),fx=PL.f.findIndex(f=>hj<=f[0]),pct=Math.min(100,p.feito/PL.tot*100);
 return`<div class="card hr-plano" id="hrPlano"><div class="hr-topo"><b>🎯 Total até o CACD</b><div class="chips hr-per" role="group" aria-label="Ano da prova">${[2029,2030].map(a=>`<button type="button" class="chip${p.ano===a?' on':''}" aria-pressed="${p.ano===a}" onclick="__hrPlano(${a})">${a}</button>`).join('')}</div></div>
  <div class="hr-big">${n0(p.falta)} h <span>faltam</span></div>
  <div class="hr-meta-bar" role="img" aria-label="${n0(p.feito)} de ${n0(PL.tot)} horas"><i style="flex-grow:${pct};background:var(--acc)"></i><i class="falta" style="flex-grow:${100-pct}"></i></div>
  <div class="hr-mini hr-pl-m"><div><small>Total</small><b>${n0(PL.tot)} h</b><small></small></div><div><small>Já fez</small><b>${n0(p.feito)} h</b><small>${pct.toLocaleString('pt-BR',{maximumFractionDigits:1})}%</small></div><div><small>Precisa por dia</small><b>${hk(p.pd*3600)}</b><small>até jul/${p.ano}</small></div></div>
  ${p.ano===2029?`<ul class="hr-pl-f">${PL.f.map((f,i)=>`<li class="${i===fx?'on':''}"><span>${i===fx?'▶ ':''}${f[1]}</span><b>${fh(f[2])} por dia</b></li>`).join('')}</ul>`:''}
  <div class="hr-mrs">${PL.g.map(([n,cs,t])=>{const v=cs.reduce((a,c)=>a+(p.M[c]||0),0)/3600,w=Math.min(100,v/t*100);return`<div class="hr-pl-g"><span>${n}</span><b>faltam ${n0(Math.max(0,t-v))} h</b><div class="hr-pl-b" role="img" aria-label="${n}: ${n0(v)} de ${n0(t)} horas"><i style="width:${w.toFixed(1)}%"></i></div><small>${hk(v*3600)} de ${n0(t)} h</small></div>`}).join('')}</div></div>`}

/* ---------- horas acumuladas, com a linha da meta (dá para tirar) ----------
   cada ponto: [posição de 0 a 1, segundos acumulados, rótulo, segundos da meta até ali] */
let acP=['hoje','7','30','tudo','prova'].includes(ls.get('itinerario_hr_ac'))?ls.get('itinerario_hr_ac'):'hoje',acM=ls.get('itinerario_hr_acm')!=='0',GA=null;
const acPinta=()=>{const e=document.getElementById('hrAcum');if(e)e.outerHTML=cartaoAcum(indice())};
/* linha a cada quantos minutos ele quiser; muito apertado vira o menor espaço que ainda dá para ler */
window.__hrAcN=v=>{const n=Math.round(+v);if(n>0){acL[acP]=n/60;ls.set('itinerario_hr_acl',JSON.stringify(acL))}acPinta()};
window.__hrAcP=p=>{SELA=null;acPers=false;acP=p;ls.set('itinerario_hr_ac',p);acPinta()};
/* de quanto em quanto ficam as linhas do gráfico (0 = automático), guardado por período */
let acL={};try{acL=JSON.parse(ls.get('itinerario_hr_acl')||'{}')||{}}catch(e){acL={}}
let acPers=false;window.__hrAcL=v=>{acPers=v==='p';if(acPers){if(!acL[acP]){const mx=GA?GA.topo:4;acL[acP]=mx<=8?.25:mx<=60?2.5:Math.round(mx/12);ls.set('itinerario_hr_acl',JSON.stringify(acL))}acPinta();const i=document.querySelector('#hrAcum .ha-pn input');if(i){i.focus();i.select()}return}acL[acP]=+v||0;ls.set('itinerario_hr_acl',JSON.stringify(acL));acPinta()};
const passosL=mx=>[.5,1,2,3,4,5,10,20,50,100,200,500,1000,2000].filter(v=>mx/v>1.2&&mx/v<=16);
window.__hrAcM=()=>{acM=!acM;ls.set('itinerario_hr_acm',acM?'1':'0');acPinta()};
const hz=v=>v<30?'0h':v>=36e5?n0(v/3600)+' h':hk(v);
/* a meta até a prova segue as fases do plano (4 h, 5h30, 7 h por dia), ajustadas para fechar nas 6.000 h */
function linhaPlano(ini,ano){const L=[0],x=dataDe(ini),f=new Date(ano,6,1,12);let t=0;while(x<f){const d=dstr(x);t+=(ano===2029?PL.f.find(q=>d<=q[0])[2]:1)*pesoDia(d);L.push(t);x.setDate(x.getDate()+1)}return L.map(v=>v/t*PL.tot*3600)}
/* Ritmo do dia: ninguém estuda em linha reta. Simula 300 dias possíveis entre 8h e o fim do dia de estudo (entre 18h e 19h, regra dele): refeições em hora incerta, banheiro,
   interrupções, distração, trechos perdidos e foco que sobe e desce; pesa também as horas em que ele estudou nos últimos 30 dias.
   lin = um dia plausível (o mais irregular que ainda cabe na faixa), lo/hi = faixa onde caem 8 de cada 10 dias. Muda a cada dia, mas fica igual durante o dia. */
const sorteio=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=h+0x6D2B79F5|0;let x=Math.imul(h^h>>>15,1|h);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}};
/* horário de estudo escolhido por ele: [começo, fim, foi escolhido?]; sem escolha, 8h às 19h */
const horario=()=>{const q=H()._hor;return q&&q.f>q.i?[q.i,q.f,true]:[8,19,false]};
window.__hrHor=(q,v)=>{let[i,f]=horario();v=+v;if(q==='i'){i=v;if(f<i+1)f=Math.min(24,i+1)}else{f=v;if(i>f-1)i=Math.max(0,f-1)}H()._hor={i,f,t:Date.now()};save();SELA=null;acPinta()};
let RT={k:''};
/* o que o histórico inteiro diz: em que horas ele estuda, com mais peso para dias recentes e para o mesmo dia da semana */
let PFk='',PFv=null;
function perfil(hj,I){const c=hj+'|'+(I.ini||'');if(PFk===c&&PFv)return PFv;const wd=dataDe(hj).getDay(),L=[],b=new Float64Array(288);
 for(const d of I.ini?diasDesde(I.ini):[]){if(d>=hj)continue;const h=dia(d,I).H.h;let t=0;for(let k=0;k<288;k++)t+=h[k];if(t<1200)continue;
  const w=Math.pow(.5,(dataDe(hj)-dataDe(d))/864e5/21)*(dataDe(d).getDay()===wd?1.6:1);L.push({d,h,t,w});for(let k=0;k<288;k++)b[k]+=h[k]*w}
 const D=new Float64Array(288);for(let k=0;k<288;k++){let a=0,p=0;for(let j=-9;j<=9;j++){const q=k+j;if(q<0||q>287)continue;const g=Math.exp(-j*j/32);a+=b[q]*g;p+=g}D[k]=a/p}
 PFk=c;return PFv={n:L.length,L,d:D}}
/* previsão do dia: do que ele já fez até agora, continua como em cada dia do histórico e vê quando (e se) a meta chega.
   Pesam mais os dias recentes, o mesmo dia da semana e os dias que, a esta hora, iam parecidos com hoje */
function previsao(hj,I,m){const PF=perfil(hj,I);if(PF.n<3)return null;const o=dia(hj,I),ag=new Date(),kn=Math.min(287,Math.floor((ag.getHours()*60+ag.getMinutes())/5)),T=[];let ws=0,wb=0;
 let ja=null,v=0;for(let k=0;k<=kn;k++){v+=o.H.h[k];if(ja===null&&v+(o.H.sem||0)>=m)ja=k+1}
 for(const q of PF.L){let a=o.tot,b=null,ate=0;for(let k=0;k<=kn;k++)ate+=q.h[k];const w=q.w*(.15+.85*Math.exp(-(((ate-o.tot)/3600)**2)/2));for(let k=kn+1;k<288;k++){a+=q.h[k];if(b===null&&a>=m)b=k+1}T.push({w,b,f:a});ws+=w;if(b!==null)wb+=w}
 const qt=(L,k,p)=>{L=L.slice().sort((x,y)=>x[k]-y[k]);const t=L.reduce((s,x)=>s+x.w,0);let c=0;for(const x of L){c+=x.w;if(c>=t*p-1e-9)return x[k]}return L[L.length-1][k]},B=T.filter(x=>x.b!==null);
 const H24=Array.from({length:24},(_,h)=>{let s=0;for(let k=h*12;k<h*12+12;k++)s+=PF.d[k];return[h,s]}),mx=Math.max(...H24.map(x=>x[1])),bl=[];for(const[h,s]of H24.filter(x=>x[1]>=mx*.65)){const u=bl[bl.length-1];if(u&&u[1]===h){u[1]=h+1;u[2]=Math.max(u[2],s)}else bl.push([h,h+1,s])}
 const hf=horario()[1],rest=hf-(ag.getHours()+ag.getMinutes()/60);
 return{n:PF.n,ja,ch:wb/ws,B:B.length?[qt(B,'b',.1),qt(B,'b',.5),qt(B,'b',.9)]:null,f:qt(T,'f',.5),fortes:bl.sort((a,b)=>b[2]-a[2]).slice(0,2).sort((a,b)=>a[0]-b[0]),hf,falta:m-o.tot,ph:rest>.25?(m-o.tot)/rest:0}}
const hk5=k=>{const t=hx(k*5);return t==='0h'?'24h':t};
function cartaoPrev(I){const m=meta()*3600,p=previsao(hoje(),I,m);if(!p)return'';const pc=Math.round(p.ch*20)*5,ch=p.ja?'':pc<5?'menos de 5%':pc>95?'mais de 95%':pc+'%';
 return`<div class="ha-pv">${p.ja?`<div><small>Meta batida</small><b>${hk5(p.ja)}</b></div>`:`<div><small>Chance de bater a meta</small><b>${ch}</b></div>${p.B&&p.ch>=.05?`<div><small>Horário provável</small><b>${p.B[0]===p.B[2]?hk5(p.B[1]):`${hk5(p.B[0])} a ${hk5(p.B[2])}`}</b></div>`:p.ph>0&&p.ph<=3600?`<div><small>Para bater até as ${hx(p.hf*60)}</small><b>${hk(p.ph)} por hora</b></div>`:`<div><small>Falta para a meta</small><b>${hk(p.falta)}</b></div>`}`}<div><small>No seu ritmo, o dia fecha em</small><b>${hk(p.f)}</b></div><div><small>Horas mais fortes</small><b>${p.fortes.map(([a,b])=>`${a}h–${b}h`).join(', ')}</b></div></div>`}
function ritmo(hj,I){const[HI,HF,ESC]=horario(),kc=hj+'|'+HI+'|'+HF,jan=HF-HI,esc=Math.min(1,jan/10);if(RT.k===kc)return RT;
 const R=sorteio('dia'+hj),en=(a,b)=>a+R()*(b-a),gs=(m,d)=>m+d*Math.sqrt(-2*Math.log(1-R()))*Math.cos(6.2832*R()),dom=dataDe(hj).getDay()===0;
 const PF=perfil(hj,I),W=PF.n/(PF.n+3);let md0=0,nk=0;for(let k=HI*12;k<HF*12;k++){md0+=PF.d[k];nk++}md0=md0/nk||0;
 /* cada 5 minutos pesa conforme o quanto ele costuma estudar naquela hora (quanto mais dias registrados, mais o histórico manda) */
 const peso=k=>md0?(1-W)+W*(.12+.88*PF.d[k]/md0):1;
 const sims=[];for(let n=0;n<300;n++){const g=new Float64Array(289),x=new Float64Array(288),f1=en(0,6.28),f2=en(0,6.28),ini=ESC?gs(HI+.1,.12):gs(8.9,.4),ult=en(HF-Math.min(1,jan*.1),HF);
  for(let t=Math.max(HI,ini);t<ult;){const fim=t+en(.35,1.7),q=en(.55,1.45);for(let k=Math.round(t*12);k<Math.min(Math.round(ult*12),Math.round(fim*12));k++)x[k]=q*(1+.35*Math.sin(k/14+f1)+.2*Math.sin(k/6+f2))*peso(k);t=fim+Math.min(1.2,.08+Math.exp(gs(-1.6,.8)))}
  const para=(h,d)=>{for(let k=Math.max(0,Math.round(h*12));k<Math.min(288,Math.round((h+d)*12));k++)x[k]=0};
  if(jan>=5){para(gs(12.3,.4),en(.7,1.5));para(gs(16.1,.6),en(.15,.6));if(HF>20.5)para(gs(19.4,.4),en(.4,1))}
  for(let i=(4+R()*4)*esc|0;i--;)para(en(HI+jan*.05,HF-jan*.05),en(.07,.2));for(let i=R()*4*esc|0;i--;)para(en(HI+jan*.1,HF-jan*.1),en(.15,1.2)*esc);if(R()<.35)para(en(HI+jan*.1,HF-jan*.25),en(1,2.5)*esc);if(dom&&!ESC)para(17,gs(3,.25));
  for(let k=0;k<288;k++)g[k+1]=g[k]+x[k];if(g[288]>0)sims.push(g.map(v=>v/g[288]))}
 const lo=[],hi=[],md=[];for(let k=0;k<289;k++){const c=sims.map(g=>g[k]).sort((a,b)=>a-b);lo.push(c[c.length*.1|0]);hi.push(c[c.length*.9|0]);md.push(c.reduce((a,b)=>a+b,0)/c.length)}
 let lin=md,bd=-1;for(const g of sims){let e=0,f=0;for(let k=0;k<289;k++){e+=(g[k]-md[k])**2;if(g[k]<lo[k]-.004||g[k]>hi[k]+.004)f++}if(f<12&&e>bd){bd=e;lin=g}}
 return RT={k:kc,lin,lo,hi}}
/* ninguém estuda mais de 1 hora em 1 hora: a linha da meta e a faixa sobem no máximo 55 minutos por hora (60 quando o horário é apertado).
   Se a meta não cabe no horário escolhido, devolve null, e a tela mostra o erro no lugar da linha */
function cabeNoRelogio(Z,m,HI,HF){const n=(HF-HI)*12;if(m>n*300)return null;const p=m<=n*276?276:300,li=Z.lin.map(v=>v*m),lo=Z.lo.map(v=>v*m),hi=Z.hi.map(v=>v*m);
 for(let k=287;k>=0;k--){li[k]=Math.max(li[k],li[k+1]-p);lo[k]=Math.max(lo[k],lo[k+1]-p)}for(let k=1;k<289;k++)hi[k]=Math.max(li[k],Math.min(hi[k],hi[k-1]+p));return{lin:li,lo,hi}}
const mOn=()=>acM&&!(GA&&GA.erro);
/* peso de cada dia nos períodos longos: domingo rende menos, há dias fracos, fortes e dias perdidos (sempre o mesmo para a mesma data) */
const pesoDia=d=>{const R=sorteio('peso'+d),a=R(),b=R();return(dataDe(d).getDay()===0?.6:1)*(a<.07?.08:a<.2?.45:.75+b*.65)};
function dadosAcum(I){const hj=hoje(),m=meta()*3600,P=[],MT=[],X=[];let fim;
 if(acP==='hoje'){const H=dia(hj,I).H,ag=new Date(),kn=Math.ceil((ag.getHours()*60+ag.getMinutes())/5);const[HI,HF]=horario();let a=Math.max(0,Math.floor(HI)-2),b=Math.min(23,Math.ceil(HF));H.h.forEach((v,k)=>{if(v>=1){a=Math.min(a,Math.floor(k/12));b=Math.max(b,Math.floor(k/12))}});
  const N=(b+1-a)*12;let v=0;const Z=cabeNoRelogio(ritmo(hj,I),m,HI,HF),pt=k=>Z?[Z.lin[k],'',Z.lo[k],Z.hi[k]]:[0,'',0,0],hd=v=>hx(v*60)==='0h'&&v?'24h':hx(v*60),resta=HF*3600-(ag.getHours()*3600+ag.getMinutes()*60),falta=m-dia(hj,I).tot;
  const erro=!Z?`${fh(meta())} de estudo não cabem entre ${hd(HI)} e ${hd(HF)}, que são ${fh(HF-HI)}.`:'',aviso1=Z&&resta>0&&falta>resta?`Faltam ${hk(falta)} e só resta ${hk(resta)} até as ${hd(HF)}. A meta não cabe mais nesse horário.`:'';P.push([0,0,a+'h',...pt(a*12)]);for(let k=a*12;k<Math.min(kn,(b+1)*12);k++){v+=H.h[k];P.push([(k+1-a*12)/N,v,hx((k+1)*5)==='0h'?'24h':hx((k+1)*5),...pt(k+1)])}
  if(H.sem)P[P.length-1][1]+=H.sem;const xh=h=>(h-a)/(b+1-a);const FX=[[],[]];for(let k=a*12;k<=(b+1)*12;k+=3){const x=xh(k/12);if(Z){MT.push([x,Z.lin[k]]);FX[0].push([x,Z.hi[k]]);FX[1].unshift([x,Z.lo[k]])}}for(let h=Math.ceil(a/3)*3;h<=b+1;h+=3)X.push([(h-a)/(b+1-a),h+'h']);fim=Z?m:0;return{P,MT,X,FX:Z?[...FX[0],...FX[1]]:null,fim,sem:H.sem||0,h0:a,h1:b+1,erro,aviso:aviso1}}
 const pr=acP==='prova',ds=acP==='tudo'||pr?(I.ini?diasDesde(I.ini):[hj]):ultDias(+acP).filter(d=>d===hj||(I.ini&&d>=I.ini)),ln=pr?linhaPlano(ds[0],planoAno()):null,N=pr?ln.length-1:ds.length,wa=[0];if(!pr){for(const d of ds)wa.push(wa[wa.length-1]+pesoDia(d));const t=wa[ds.length];wa.forEach((w,i)=>{wa[i]=w/t*m*N})}let v=0;P.push([0,0,'Início',0]);
 ds.forEach((d,i)=>{const o=dia(d,I);if(pr){for(const c in o.M)if(NOPL.has(c))v+=o.M[c]}else v+=o.tot;P.push([(i+1)/N,v,rotDiaAno(d),pr?ln[i+1]:wa[i+1]])});
 if(pr){for(let i=0;i<N;i+=7)MT.push([i/N,ln[i]]);MT.push([1,ln[N]]);const x=dataDe(ds[0]);for(let y=x.getFullYear()+1;y<=planoAno();y++){const q=Math.round((new Date(y,0,1,12)-x)/864e5)/N;if(q>.04&&q<.97)X.push([q,String(y)])}}
 else{const p=Math.max(1,Math.ceil(N/120));for(let i=0;i<N;i+=p)MT.push([i/N,wa[i]]);MT.push([1,m*N]);const e=Math.max(1,Math.ceil(N/6));for(let i=N-1;i>=0;i-=e)X.unshift([(i+1)/N,dataDe(ds[i]).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})])}
 return{P,MT,X,fim:pr?ln[N]:m*N}}
const textoAcum=p=>{const d=p[1]-p[3];return`${p[2]}: ${hz(p[1])}${mOn()?` · meta até aqui ${hz(p[3])} (${p[6]&&p[1]>=p[5]-30&&p[1]<=p[6]+30?'dentro do normal':Math.abs(d)<30?'em dia':hz(Math.abs(d))+(d>0?' à frente':' atrás')})`:''}`};
/* trecho escolhido no acumulado: segurar e arrastar. SELA = {d: dia em que foi feito, i, j: pontos inicial e final} */
let SELA=null,ARA=null;
const textoSelA=()=>{const{P,sem}=GA,{i,j}=SELA,u=j===P.length-1,v=P[j][1]-P[i][1]-(u?sem:0),mt=P[j][3]-P[i][3],n=j-i,q=acP==='hoje'?`${P[i][2]} às ${P[j][2]}`:n===1?P[j][2]:`${P[i+1][2]} a ${P[j][2]} (${n} dias)`;return`${q}: ${v<30?'nada':v<36e5?mi(v):hz(v)}${mOn()?` · meta no trecho ${hz(mt)}`:''}`};
const posSelA=()=>[GA.P[SELA.i][0]*100,100-GA.P[SELA.j][0]*100];
function pintaSelA(el){const b=el.querySelector('.hh-se'),t=el.closest('.hh-g').nextElementSibling;if(!SELA){b.hidden=true;return}const[l,d]=posSelA();b.hidden=false;b.style.left=l+'%';b.style.right=d+'%';el.querySelector('.hh-cu').hidden=el.querySelector('.hh-pt').hidden=true;GA.i=-1;if(t)t.textContent=textoSelA()}
/* cor e opacidade de cada linha: tocar na linha abre; vai junto com o progresso */
const LN=[['li','Seu estudo','--acc',100],['mt','Meta','--ink',60],['fx','Faixa','--ink',9],['gl','Grade','--line',100]];let CORs=null;
const corDe=k=>{const c=H()._cor||{};return c[k]||null},corV=v=>{const c=getComputedStyle(document.documentElement).getPropertyValue(v).trim(),x=document.createElement('canvas').getContext('2d');x.fillStyle=c;return x.fillStyle};
const corEst=()=>LN.map(([k])=>{const c=corDe(k);return c?`--k-${k}:${c.c};--o-${k}:${c.o/100}`:''}).filter(Boolean).join(';');
window.__hrCor=k=>{CORs=k&&!CORs?k:null;acPinta()};
window.__hrCorS=k=>{CORs=k;acPinta()};
window.__hrCorV=(q,v,fim)=>{const l=LN.find(x=>x[0]===CORs);if(!l)return;const T=H()._cor=H()._cor||{},a=T[CORs]||{c:corV(l[2]),o:l[3]};a[q]=q==='o'?+v:v;T[CORs]=a;const e=document.getElementById('hrAcum');e.style.setProperty('--k-'+CORs,a.c);e.style.setProperty('--o-'+CORs,a.o/100);const n=e.querySelector('.ha-co output');if(n)n.textContent=a.o+'%';if(fim){save();if(q==='c')acPinta()}};
window.__hrCor0=()=>{if(H()._cor){delete H()._cor[CORs];save()}acPinta()};
function cartaoCor(){const l=LN.find(x=>x[0]===CORs);if(!l)return'';const a=corDe(CORs)||{c:corV(l[2]),o:l[3]};
 return`<div class="ha-co"><div class="chips" role="group" aria-label="Linha">${LN.map(([k,t])=>`<button type="button" class="chip${k===CORs?' on':''}" aria-pressed="${k===CORs}" onclick="__hrCorS('${k}')">${t}</button>`).join('')}</div>
 <div class="ha-sw">${['#0e6070','#2563eb','#7c3aed','#db2777','#dc2626','#ea8a00','#16a34a','#64748b'].map(c=>`<button type="button" style="background:${c}" aria-label="Cor ${c}" aria-pressed="${a.c===c}" onclick="__hrCorV('c','${c}',1)"></button>`).join('')}<label><input type="color" value="${a.c}" aria-label="Outra cor" oninput="__hrCorV('c',this.value)" onchange="__hrCorV('c',this.value,1)"></label></div>
 <label class="ha-op">Opacidade<input type="range" min="5" max="100" step="5" value="${a.o}" oninput="__hrCorV('o',this.value)" onchange="__hrCorV('o',this.value,1)"><output>${a.o}%</output></label>
 <div class="ha-cb"><button type="button" class="b" onclick="__hrCor0()">Voltar ao padrão</button><button type="button" class="b p" onclick="__hrCor(null)">Pronto</button></div></div>`}
/* qual linha está embaixo do dedo: distância até o traço, em pixels. Com o mouse vale também a grade e a faixa */
function linhaEm(e,el){const q=el.getBoundingClientRect(),px=e.clientX-q.left,py=e.clientY-q.top,X=x=>x*q.width,Y=v=>q.height*(1-v/3600/GA.topo),rato=e.pointerType==='mouse';
 const dist=L=>{let m=1e9;for(let i=1;i<L.length;i++){const x1=X(L[i-1][0]),y1=Y(L[i-1][1]),x2=X(L[i][0]),y2=Y(L[i][1]);if(px<Math.min(x1,x2)-20||px>Math.max(x1,x2)+20)continue;const dx=x2-x1,dy=y2-y1,k=Math.max(0,Math.min(1,((px-x1)*dx+(py-y1)*dy)/(dx*dx+dy*dy||1)));m=Math.min(m,Math.hypot(px-x1-k*dx,py-y1-k*dy))}return m};
 const a=dist(GA.P),b=mOn()?dist(GA.MT):1e9;if(Math.min(a,b)<=(rato?7:14))return a<=b?'li':'mt';if(!rato)return null;
 if(GA.LY.some(v=>Math.abs(Y(v)-py)<=3)||GA.GV.some(x=>Math.abs(X(x)-px)<=3))return'gl';
 if(mOn()&&GA.FX){const n=GA.FX.length/2,x=px/q.width,k=L=>{for(let i=1;i<L.length;i++){const A=L[i-1][0]<=L[i][0]?L[i-1]:L[i],B=A===L[i]?L[i-1]:L[i];if(x>=A[0]&&x<=B[0])return Y(A[1]+(B[1]-A[1])*(x-A[0])/(B[0]-A[0]||1))}return null},hi=k(GA.FX.slice(0,n)),lo=k(GA.FX.slice(n));if(hi!==null&&lo!==null&&py>=hi&&py<=lo)return'fx'}
 return null}
function cartaoAcum(I){const D=dadosAcum(I),acL0=acM&&!D.erro,u=D.P[D.P.length-1],mx=Math.max(u[1],acM?D.fim:0,1800)/3600,pss=passosL(mx),pq=acL[acP]||0,ps=pss.includes(pq)?pq:pq?Math.max(pq,Math.ceil(mx/48*60)/60):0,pers=acPers||ps>0&&!pss.includes(pq),topo=ps?Math.ceil(mx/ps-1e-6)*ps:[.5,1,2,3,4,6,8,10,12,16,20,24,30,40,50,60,80,100,120,160,200,240,300,400,500,600,800,1000,1200,1600,2000,3000,4000,5000,6000,8000,10000].find(v=>v>=mx)||Math.ceil(mx),yh=v=>100-v/3600/topo*100,XY=L=>L.map(([x,v])=>[x*1000,yh(v)]);
 const LY=ps?Array.from({length:Math.round(topo/ps)},(_,i)=>(i+1)*ps):[topo/2,topo],dh=D.h0!=null&&ps&&ps<=3?ps:0,GV=[],pulo=Math.ceil(LY.length/26);if(dh){const nv=D.h1-D.h0,e=Number.isInteger(dh)?dh:1;D.X=[];for(let h=Math.ceil(D.h0/e)*e;h<=D.h1;h+=e)D.X.push([(h-D.h0)/nv,h+'h']);if(nv/dh<=(innerWidth<700?30:60))for(let i=Math.ceil(D.h0/dh-1e-6);i*dh<=D.h1+1e-6;i++)GV.push((i*dh-D.h0)/nv);else for(const q of D.X)GV.push(q[0])}
 const hr=horario(),opH=(a,b,v)=>{let t='';for(let h=a;h<=b;h+=.5)t+=`<option value="${h}"${h===v?' selected':''}>${hx(h*60)==='0h'&&h?'24h':hx(h*60)}</option>`;return t};
 GA={erro:D.erro||'',P:D.P,MT:D.MT,FX:D.FX||null,LY,GV,topo,i:-1,sem:D.sem||0};if(SELA&&(SELA.d!==hoje()||SELA.j>=D.P.length))SELA=null;const cv=D.P.length>1?curva(XY(D.P)):'',rt=v=>{const q=Math.round(v*60);return q<60?q+' min':q%60?Math.floor(q/60)+'h'+String(q%60).padStart(2,'0'):n0(q/60)+' h'};
 return`<div class="card hh" id="hrAcum" style="${corEst()}"><div class="hr-topo"><b>Horas acumuladas</b><button type="button" class="chip ha-bt${acM?' on':''}" aria-pressed="${acM}" onclick="__hrAcM()"><i></i>Linha da meta</button></div>
  <div class="chips hr-per ha-per" role="group" aria-label="Período">${[['hoje','Hoje'],['7','7 dias'],['30','30 dias'],['tudo','Tudo'],['prova','Prova']].map(([v,t])=>`<button type="button" class="chip${acP===v?' on':''}" aria-pressed="${acP===v}" onclick="__hrAcP('${v}')">${t}</button>`).join('')}<span class="ha-cfg">${pss.length?`<label class="ha-ln">Linhas<select onchange="__hrAcL(this.value)"><option value="0">Automático</option>${pss.map(v=>`<option value="${v}"${!pers&&v===ps?' selected':''}>a cada ${rt(v)}</option>`).join('')}<option value="p"${pers?' selected':''}>Personalizado</option></select></label>${pers?`<label class="ha-pn">a cada<input type="number" inputmode="numeric" min="1" step="1" value="${Math.round((ps||.25)*60)}" onchange="__hrAcN(this.value)" onkeydown="if(event.key==='Enter')this.blur()">min</label>`:''}`:''}<button type="button" class="ha-cr" aria-expanded="${!!CORs}" aria-label="Cores das linhas" title="Cores das linhas" onclick="__hrCor('li')"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s6.5 6.6 6.5 11.2A6.5 6.5 0 0 1 5.5 14.2C5.5 9.6 12 3 12 3z"/><path d="M9 14.5a3 3 0 0 0 3 3" stroke-linecap="round"/></svg></button></span></div>
  ${acP==='hoje'&&acM?`<div class="ha-hr"><label>Começo<select onchange="__hrHor('i',this.value)">${opH(0,23,hr[0])}</select></label><label>Fim<select onchange="__hrHor('f',this.value)">${opH(1,24,hr[1])}</select></label></div>${D.erro||D.aviso?`<p class="ha-er" role="alert"><b>${D.erro?'Erro na meta':'Não dá mais tempo'}</b> ${D.erro||D.aviso}${D.erro?` <button type="button" class="b" onclick="__hrHor('f',${Math.min(24,Math.ceil((hr[0]+meta()*1.15)*2)/2)})">Arrumar o horário</button>`:''}</p>`:''}`:''}
  <div class="hh-g"${LY.length>5?` style="grid-template-rows:${Math.max(130,Math.min(520,LY.length*22))}px auto"`:''}><div class="hh-y" aria-hidden="true">${LY.filter((v,i)=>(i+1)%pulo===0).map(v=>`<span style="bottom:${v/topo*100}%">${rt(v)}</span>`).join('')}</div>
  <div class="hh-p" tabindex="0" role="img" aria-label="${E(textoAcum(u))}" onpointermove="__hrAc(event,this)" onpointerdown="__hrAc0(event,this)" onpointerup="__hrAcS(event,this)" onpointercancel="__hrAcS(event,this)" oncontextmenu="event.preventDefault()" onkeydown="__hrAcK(event,this)">${LY.map(v=>`<i class="hr-gl" style="bottom:${v/topo*100}%"></i>`).join('')}${dh?GV.map(x=>`<i class="ha-gv" style="left:${(x*100).toFixed(2)}%"></i>`).join(''):''}<svg class="hh-s" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">${acL0?`${D.FX?`<path class="ha-fx" d="M${XY(D.FX).map(q=>q[0].toFixed(1)+' '+q[1].toFixed(2)).join('L')}Z"/>`:''}<path class="ha-mt" d="${curva(XY(D.MT))}"/>`:''}<path class="hh-ar" d="${cv}L${u[0]*1000} 100L0 100Z"/><path class="hh-li" d="${cv}"/></svg><div class="hh-se"${SELA?` style="left:${posSelA()[0]}%;right:${posSelA()[1]}%"`:' hidden'}></div><u class="hh-cu" hidden></u><b class="hh-pt"${SELA?' hidden':''} style="left:${u[0]*100}%;bottom:${u[1]/3600/topo*100}%"></b></div>
  <div class="hh-x${D.X.length>9?' muito':''}" aria-hidden="true">${D.X.map(([x,t])=>`<span style="left:${(x*100).toFixed(2)}%">${t}</span>`).join('')}</div></div>
  <p class="hh-d" aria-live="polite">${SELA?textoSelA():textoAcum(u)}</p>${cartaoCor()}${acP==='hoje'&&acM?cartaoPrev(I):''}</div>`}
function marcaA(el,i){if(!GA)return;i=Math.max(0,Math.min(GA.P.length-1,i));if(GA.i===i)return;GA.i=i;const q=GA.P[i],c=el.querySelector('.hh-cu'),p=el.querySelector('.hh-pt');c.hidden=p.hidden=false;c.style.left=p.style.left=q[0]*100+'%';p.style.bottom=q[1]/3600/GA.topo*100+'%';const t=el.closest('.hh-g').nextElementSibling;if(t)t.textContent=textoAcum(q)}
const pertoA=(e,el)=>{const q=el.getBoundingClientRect(),x=(e.clientX-q.left)/(q.width||1);let b=0;GA.P.forEach((p,i)=>{if(Math.abs(p[0]-x)<Math.abs(GA.P[b][0]-x))b=i});return b};
/* no dia de hoje, perto de uma meia hora redonda o trecho gruda nela */
const grudaA=(b,el)=>{if(acP!=='hoje')return b;const px=GA.P.length>1?(GA.P[1][0]-GA.P[0][0])*el.getBoundingClientRect().width:9,r=Math.min(GA.P.length-1,Math.round(b/6)*6);return r%6===0&&Math.abs(r-b)*px<=5?r:b};
window.__hrAc0=(e,el)=>{if(!GA||(e.pointerType==='mouse'&&e.button))return;const w=el.getBoundingClientRect().width,b=pertoA(e,el);let fixo=b;if(SELA){const x=e.clientX-el.getBoundingClientRect().left,d0=Math.abs(GA.P[SELA.i][0]*w-x),d1=Math.abs(GA.P[SELA.j][0]*w-x);if(Math.min(d0,d1)<=(e.pointerType==='mouse'?8:20))fixo=d0<d1?SELA.j:SELA.i}
 ARA={x:e.clientX,fixo,andou:false,p:e.pointerId};try{el.setPointerCapture(e.pointerId)}catch(x){}};
window.__hrAc=(e,el)=>{if(!GA)return;if(ARA&&ARA.p===e.pointerId){if(!ARA.andou&&Math.abs(e.clientX-ARA.x)<6)return;ARA.andou=true;const n=GA.P.length-1;if(n<1)return;const f=grudaA(ARA.fixo,el),b=grudaA(pertoA(e,el),el);let i=Math.min(f,b),j=Math.max(f,b);if(i===j){if(j<n)j++;else i--}SELA={d:hoje(),i,j};pintaSelA(el);return}
 if(e.pointerType==='mouse'&&!SELA)marcaA(el,pertoA(e,el))};
window.__hrAcS=(e,el)=>{const A=ARA;ARA=null;if(!A||!GA||A.andou||e.type==='pointercancel')return;const tinha=SELA;SELA=null;pintaSelA(el);GA.i=-1;marcaA(el,pertoA(e,el));const k=tinha?null:linhaEm(e,el);if(k){if(k!==CORs)__hrCorS(k)}else if(CORs&&!tinha&&e.pointerType==='mouse')__hrCor(null)};
window.__hrAcK=(e,el)=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||!GA)return;e.preventDefault();const n=GA.P.length-1;
 if(e.shiftKey&&n>0){const q=SELA||{i:Math.min(n-1,GA.i<0?0:GA.i),j:Math.min(n-1,GA.i<0?0:GA.i)};SELA={d:hoje(),i:q.i,j:Math.max(q.i+1,Math.min(n,q.j+d))};pintaSelA(el);return}
 SELA=null;pintaSelA(el);marcaA(el,(GA.i<0?n:GA.i)+d)};

function pagina(){grava();const I=indice(),dias=ultDias(30),T={};for(const d of dias)T[d]=dia(d,I);
 const hj=hoje(),o=T[hj],m=meta()*3600,c=crono();
 const d7=dias.slice(-7),a7=dias.slice(-14,-7),soma=(L,f)=>L.reduce((s,d)=>s+T[d][f],0),s7=soma(d7,'tot'),sA=soma(a7,'tot'),dif=s7-sA,at7=soma(d7,'at');
 const naMeta=d7.filter(d=>T[d].tot>=m).length,melhor=dias.reduce((b,d)=>T[d].tot>T[b].tot?d:b,dias[dias.length-1]);
 const d14=dias.slice(-14),t14={};for(const k of CAT)t14[k.k]=d14.reduce((s,d)=>s+T[d].L[k.k],0);
 const regs=Object.entries(H()).filter(([k,r])=>k[0]!=='_'&&r&&typeof r==='object'&&!r.x&&r.o!=='tela'&&CK[r.c]&&r.d>=dias[16]&&(+r.s>=30||+r.b>=30)).sort((a,b)=>((b[1].i||b[1].t||0)-(a[1].i||a[1].t||0)));
 const orig=r=>r.o==='auto'?(r.n?E(r.n):'vídeo no site'):r.o==='crono'?`cronômetro, ${hora(r.i)}–${hora(r.f)}`:'lançado à mão';
 const tdias=(I.ini?diasDesde(I.ini):[hj]).reverse(),vis=tdias.slice(0,nDiario);
 const av=aviso;aviso='';const T0=c?tempos(c):null;
 app.innerHTML=`<h1>Horas de estudo</h1>
 ${cartaoDuv()}<div class="card hr-hoje"><div class="hr-topo"><span class="hr-lab">Hoje</span>
   <span class="hr-meta">Meta por dia <button type="button" class="b hr-mm" onclick="__hrMeta(-.5)" aria-label="Diminuir a meta">−</button><b>${fh(meta())}</b><button type="button" class="b hr-mm" onclick="__hrMeta(.5)" aria-label="Aumentar a meta">+</button></span></div>
  <div class="hr-big">${hm(o.tot)} <span>líquidas</span></div>${barraMeta(o,m)}
  <p class="sub hr-falta">${o.tot>=m?'✅ Meta de hoje batida.':`Faltam ${hm(m-o.tot)}`}</p>${mini(o)}${legenda(o,(I.hist[hj]||[]).length+Object.values(S.er||{}).filter(r=>r&&r.t&&dstr(r.t)===hj).length)}</div>
 <div class="card hr-crono${c?' on':''}" id="hrCrono">${c?`<span class="hr-lab">⏱️ Cronômetro ${c.pz?'pausado':'ligado'} · ${E(CR[c.c].n)}${c.m&&MN[c.m]?' · '+E(MN[c.m]):''}</span>
   <div class="hr-big hr-crono-t">${rel(T0.liq)}</div><p class="sub hr-crono-s">Começou às ${hora(c.i)}${dstr(c.i)!==hj?' de '+rotDia(dstr(c.i)).toLowerCase():''}</p>
   <div class="bar" style="margin:0"><button type="button" class="b" onclick="__hrPausa()">${c.pz?'▶ Continuar':'⏸ Pausar'}</button><button type="button" class="b p" onclick="__hrPara()">■ Parar e lançar</button><button type="button" class="b" onclick="if(confirm('Descartar o tempo deste cronômetro?'))__hrPara(1)">Descartar</button></div>`
  :`<span class="hr-lab">⏱️ Cronômetro</span>
   <div class="chips hr-cats">${CATR.map(k=>`<button type="button" class="chip${k.k===catSel?' on':''}" data-k="${k.k}" aria-pressed="${k.k===catSel}" onclick="__hrSel('${k.k}')">${k.ic} ${k.n}</button>`).join('')}</div>
   <label class="hr-cr-m">Matéria<select onchange="__hrMatSel(this.value)">${optMat(matSel)}</select></label>
   <button type="button" class="b p hr-go" onclick="__hrCrono()">▶ Começar</button>`}
  ${av?`<p class="hr-aviso" role="status">${E(av)}</p>`:''}</div>
 <div class="grid hr-kpis">
  <div class="card kpi"><small>Últimos 7 dias</small><b>${hk(s7)}</b><small>${sA>=60?`${dif>=0?'↑':'↓'} ${hk(Math.abs(dif))} ${dif>=0?'a mais':'a menos'} que na semana antes`:''}</small></div>
  <div class="card kpi"><small>Média por dia</small><b>${hk(s7/7)}</b><small></small></div>
  <div class="card kpi"><small>Dias na meta</small><b>${naMeta} de 7</b><small>meta ${fh(meta())}</small></div>
  <div class="card kpi"><small>Estudo ativo</small><b>${pc(at7,s7)}</b><small>do líquido</small></div></div>
 <div class="card hr-gcard"><div class="hr-topo"><b>Últimos 14 dias</b><div class="chips hr-per" role="group" aria-label="Separar por">${[['tipo','Por tipo'],['mat','Por matéria']].map(([v,t])=>`<button type="button" class="chip${vis14===v?' on':''}" aria-pressed="${vis14===v}" onclick="__hrVis('${v}')">${t}</button>`).join('')}</div></div><div style="height:10px"></div>
  ${grafico(d14,T)}<div class="hr-det" id="hrDet" aria-live="polite"></div>
  ${vis14==='mat'?leg14M(d14,T):''}${vis14!=='mat'&&CAT.some(k=>t14[k.k]>=30)?`<ul class="hr-leg hr-leg14">${CAT.filter(k=>t14[k.k]>=30).map(k=>`<li><i style="background:${cor(k.k)}"></i><span>${k.n}</span><b>${hm(t14[k.k])}</b><em>${k.at?'ativa':'passiva'}</em></li>`).join('')}</ul>`:''}
  ${T[melhor].tot>=30?`<p class="sub" style="margin:6px 0 0;font-size:13px">Melhor dia em 30 dias: ${hm(T[melhor].tot)} (${rotDia(melhor).toLowerCase()})</p>`:''}</div>
 ${cartaoHora(I)}
 ${cartaoAcum(I)}
 ${porMateria(I)}
 ${cartaoRep()}
 <details class="card hr-lanca" id="hrLanca"${lancaAb()?' open':''} ontoggle="__hrLancaAb(this.open)"><summary><b>Lançar tempo à mão</b></summary><div style="height:10px"></div>
  <div class="hr-form">
   <label>O que<select id="hrC">${CATR.map(k=>`<option value="${k.k}"${k.k===catSel?' selected':''}>${k.n}</option>`).join('')}</select></label>
   <label>Matéria<select id="hrMt">${optMat(matSel)}</select></label>
   <label>Dia<input type="date" id="hrD" value="${hj}" max="${hj}"></label>
   <span class="hr-f-t"><label>Horas<input type="number" id="hrH" min="0" max="16" step="1" inputmode="numeric" value="0"></label><label>Minutos<input type="number" id="hrM" min="0" max="59" step="5" inputmode="numeric" value="30"></label></span>
   <label class="hr-f-n">Anotação (opcional)<input id="hrN" maxlength="120" placeholder="Ex.: simulado no site do Instituto"></label></div>
  <div class="chips hr-rap" aria-label="Tempos prontos">${[[0,15],[0,30],[1,0],[2,0],[4,0]].map(([h,mm])=>`<button type="button" class="chip" onclick="__hrRap(${h},${mm})">${h?h+'h':''}${mm?mm+'min':''}</button>`).join('')}</div>
  <button type="button" class="b p" onclick="__hrLanca()">Lançar</button></details>
 <h2>Registros</h2><div class="card hr-regs">${regs.length?(todosRegs?regs:regs.slice(0,8)).map(([k,r])=>{const b=r.rf!=null?+r.rf:+r.s;
   return`<div class="hr-r"><i class="hr-sw" style="background:${cor(r.c)}"></i><div class="hr-r-t"><b>${E(CK[r.c].n)} · ${hm(r.s)}${b-(+r.s||0)>=60?` <em>(bruto ${hm(b)})</em>`:''}</b><small>${rotDia(r.d)} · ${orig(r)}${r.m&&MN[r.m]&&!(r.o==='auto'&&r.n&&r.n.includes(MN[r.m]))?' · '+E(MN[r.m]):''}${r.n&&r.o!=='auto'?' · '+E(r.n):''}</small></div><button type="button" class="b hr-del" aria-label="Apagar este registro" onclick="__hrDel('${E(k)}')">🗑</button></div>`}).join('')
   +(!todosRegs&&regs.length>8?`<button type="button" class="b hr-mais" onclick="__hrTodos()">Mostrar todos os ${regs.length} registros</button>`:'')
   :'<p class="sub" style="margin:0">Nenhum registro nos últimos 14 dias.</p>'}</div>
 <details class="mais hr-dia"${diaAb()?' open':''} ontoggle="__hrDiaAb(this.open)"><summary>📅 Diário</summary><div class="card hr-tab">
  <div class="sem-cartao"><table><tr><th>Dia</th><th>Líquido</th><th>Bruto</th><th>Ativas</th><th>Passivas</th></tr>${vis.map(d=>{const x=T[d]||dia(d,I);
   return`<tr class="${x.tot>=60?'':'hr-dz'}"><td>${rotDiaAno(d)}</td><td><b>${hk(x.tot)}</b></td><td>${x.totR!=null?hk(x.totR):'–'}</td><td>${hk(x.at)}</td><td>${hk(x.pa)}</td></tr>`}).join('')}</table></div>
  ${tdias.length>vis.length?`<button type="button" class="b hr-mais" onclick="__hrMais()">Mostrar mais dias (${tdias.length-vis.length} antes)</button>`:''}</div></details>
 ${cartaoPlano(I)}`}
/* Diário recolhido: só o título, até ele abrir (fica guardado neste aparelho) */
const diaAb=()=>ls.get('hr_diario')==='1';window.__hrDiaAb=v=>ls.set('hr_diario',v?'1':'0');
window.__hrRap=(h,m)=>{const a=document.getElementById('hrH'),b=document.getElementById('hrM');if(a)a.value=h;if(b)b.value=m};
const lancaAb=()=>{try{return localStorage.getItem('hr_lanca_aberto')==='1'}catch(e){return false}};
window.__hrLancaAb=v=>{try{localStorage.setItem('hr_lanca_aberto',v?'1':'0')}catch(e){}};
window.__hrLanca=()=>{const v=id=>(document.getElementById(id)||{}).value||'';const c=v('hrC'),mt=v('hrMt'),d=v('hrD')||hoje(),s=Math.round(((+v('hrH')||0)*60+(+v('hrM')||0))*60),n=v('hrN').trim();
 if(!CR[c])return;if(s<60){alert('Coloque quanto tempo você estudou.');return}if(s>16*3600){alert('No máximo 16 horas por lançamento.');return}
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||d>hoje()){alert('Escolha um dia até hoje.');return}
 const k='m_'+Date.now()+'_'+DEV,r={d,c,s,b:s,rf:s,o:'man',t:Date.now()};if(MN[mt])r.m=mt;if(n)r.n=n.slice(0,120);H()[k]=r;
 aviso='';save();render();const el=document.getElementById('hrLanca');if(el){el.open=true;(el.querySelector('summary')||el).insertAdjacentHTML('afterend',`<p class="hr-aviso" role="status">✓ Lançado: ${E(CR[c].n)}${MN[mt]?' de '+E(MN[mt]):''}, ${hm(s)} (${rotDia(d).toLowerCase()}).</p>`);el.scrollIntoView({block:'nearest'})}};
window.__hrDel=k=>{const r=H()[k];if(!r)return;if(!confirm(`Apagar ${CR[r.c]?CR[r.c].n:'registro'}, ${hm(r.s)} (${rotDia(r.d).toLowerCase()})? Ele deixa de contar, mas fica guardado.`))return;if(r.o==='rep'&&r.k&&window.__rxRep){window.__rxRep(r.k,0);render();return}H()[k]=Object.assign({},r,{x:1,t:Date.now()});save();render()};

/* horas líquidas de vários dias, para o Painel */
window.__hrDias=ds=>{const I=indice();return{meta:meta()*3600,tot:ds.map(d=>dia(d,I).tot)}};
/* ---------- painel: horas de hoje, com o cronômetro ---------- */
function painelHoras(){if(document.getElementById('painelHoras'))return;const hero=document.querySelector('#app > .hero')||document.getElementById('hmHoras');if(!hero)return;
 grava();const I=indice(),hj=hoje(),o=dia(hj,I),m=meta()*3600,c=crono();
 const ap=document.getElementById('painelAula')||hero;
 ap.insertAdjacentHTML('afterend',`<div class="card hr-painel" id="painelHoras">
  <div class="hr-topo"><span class="hr-lab">⏳ Horas de estudo hoje</span><button type="button" class="b" onclick="go('horas')">Ver tudo</button></div>
  <div class="hr-p-n"><b>${hm(o.tot)}</b><span class="sub">líquidas de ${fh(meta())}</span></div>${barraMeta(o,m)}
  ${o.totR>=60?`<p class="sub hr-p-it">Bruto ${hk(o.totR)} · ativas ${hk(o.at)} · passivas ${hk(o.pa)}</p>`:''}
  ${(()=>{const p=contaPlano(I);return`<p class="sub hr-p-it">🎯 CACD: faltam <b>${n0(p.falta)} h</b> de ${n0(PL.tot)} · ${hk(p.pd*3600)} por dia até jul/${p.ano}</p>`})()}
  ${repDe([hj])>=60?`<p class="sub hr-p-it">🌍 Repertório ${hk(repDe([hj]))}</p>`:''}
  ${c?`<div class="hr-p-cr"><span>⏱️ ${E(CR[c.c].n)} · <b class="hr-crono-t">${rel(tempos(c).liq)}</b>${c.pz?' (pausado)':''}</span><span class="hr-p-bt"><button type="button" class="b" onclick="__hrPausa()" aria-label="${c.pz?'Continuar':'Pausar'}">${c.pz?'▶':'⏸'}</button><button type="button" class="b p" onclick="__hrPara()">■ Parar</button></span></div>`
   :`<button type="button" class="b hr-p-go" onclick="go('horas');setTimeout(()=>{const e=document.getElementById('hrCrono');e&&e.scrollIntoView({block:'center'})},60)">▶ Cronômetro</button>`}</div>`)}
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);try{if(page==='inicio')painelHoras()}catch(e){console.error(e)}return o};
/* o relógio do cronômetro anda sozinho na tela */
setInterval(()=>{const c=crono();if(!c)return;const a=rel(tempos(c).liq);
 document.querySelectorAll('.hr-crono-t').forEach(e=>{if(e.textContent!==a)e.textContent=a})},1000);

/* ---------- visual ---------- */
const st=document.createElement('style');st.textContent=`
:root{--h-aula:#257de0;--h-leit:#f47230;--h-quest:#00b894;--h-sim:#f2a600;--h-red:#ee7fac;--h-rev:#008a17}
:root[data-tema=escuro]{--h-aula:#338ced;--h-leit:#e76624;--h-quest:#00a888;--h-sim:#d28e05;--h-red:#e24d8b;--h-rev:#0aac23}
@media (prefers-color-scheme:dark){:root:not([data-tema=claro]){--h-aula:#338ced;--h-leit:#e76624;--h-quest:#00a888;--h-sim:#d28e05;--h-red:#e24d8b;--h-rev:#0aac23}}
.hr-topo{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.hr-lab{font-weight:650;font-size:14.5px;color:var(--mut)}
.hr-meta{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;color:var(--mut)}.hr-meta b{color:var(--ink);font-size:15px;min-width:38px;text-align:center}
:root .hr-meta .hr-mm{min-height:34px;min-width:34px;padding:0;border-radius:50%;font-size:18px;line-height:1}
.hr-big{font-weight:700;font-size:50px;line-height:1.05;letter-spacing:-.02em;margin:8px 0 12px}
.hr-big span{font-size:16px;font-weight:600;letter-spacing:0;color:var(--mut)}
.hr-meta-bar{display:flex;gap:2px;height:10px;border-radius:999px;overflow:hidden;background:var(--card)}
.hr-meta-bar i{display:block;flex-basis:0;min-width:3px}.hr-meta-bar i.falta{background:var(--line);min-width:0}
.hr-falta{margin:8px 0 12px}
.hr-mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 14px;padding:12px;border-radius:12px;background:var(--hov)}
.hr-mini>div{display:flex;flex-direction:column;gap:1px;min-width:0}.hr-mini small{font-size:12.5px;color:var(--mut);line-height:1.3}.hr-mini small:first-child{font-weight:650}
.hr-mini b{font-size:22px;line-height:1.15}
.hr-leg{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px 18px}
.hr-leg li{display:grid;grid-template-columns:10px minmax(0,1fr) 5.2em 6.4em;align-items:center;column-gap:8px;font-size:14px;min-width:0}
.hr-leg.hr-leg14m li{grid-template-columns:10px minmax(0,1fr) auto}.hr-leg li b{text-align:right}.hr-leg li em{text-align:right}
.hr-leg li span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hr-leg li i,.hr-det-l i{flex:none;width:10px;height:10px;border-radius:3px;display:inline-block}
.hr-leg li b{font-weight:650;white-space:nowrap}.hr-leg li em{font-style:normal;font-size:12.5px;color:var(--mut);white-space:nowrap;min-width:0}
.hr-leg li.zero{color:var(--mut)}.hr-leg li.zero b{font-weight:500}
.hr-leg .hr-lg-h{display:block;grid-column:1/-1;font-size:12.5px;font-weight:700;color:var(--mut);margin-top:4px}
.hr-hoje .hr-leg{grid-template-columns:1fr}
.hh{margin-bottom:14px}.hh-nav{display:flex;align-items:center;gap:6px}.hh-nav span{min-width:7.2em;text-align:center;font-weight:650;font-size:14px}:root .hh-nav .b{min-width:40px;min-height:40px;padding:0;font-size:20px;line-height:1}.hh-nav .b:disabled{opacity:.35}
.hh-g{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:130px auto;column-gap:8px;margin-top:16px}
.hh-y{position:relative;min-width:36px;white-space:nowrap;font-size:11.5px;color:var(--mut)}.hh-y span{position:absolute;right:0;transform:translateY(50%);line-height:1}
.hh-p{position:relative;border-bottom:1px solid var(--mut);cursor:crosshair;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.hh-se{position:absolute;top:0;bottom:0;background:color-mix(in srgb,var(--acc) 20%,transparent);border:solid var(--acc);border-width:0 2px;pointer-events:none}.hh-se[hidden]{display:none}.hh-se::before,.hh-se::after{content:'';position:absolute;top:50%;width:8px;height:26px;margin-top:-13px;border-radius:5px;background:var(--acc)}.hh-se::before{left:-5px}.hh-se::after{right:-5px}.hh-p:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.hh-cu{position:absolute;top:0;bottom:0;width:1px;background:var(--mut);pointer-events:none}.hh-pt{position:absolute;width:12px;height:12px;margin:0 0 -6px -6px;box-sizing:border-box;border-radius:50%;background:var(--acc);border:2px solid var(--card);pointer-events:none}.hh-cu[hidden],.hh-pt[hidden]{display:none}
.hh-gap{display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap}.hh-gap>span{font-size:13.5px;font-weight:600;color:var(--mut)}.hh-gap .chip{padding-left:11px;padding-right:11px}
.hh-s{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.hh-li{fill:none;stroke:var(--acc);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}.hh-ar{fill:var(--acc);opacity:.12}
.hh-x{grid-column:2;position:relative;height:16px;margin-top:5px;font-size:11px;color:var(--mut)}.hh-x span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.hh-d{margin:10px 0 0;font-size:14.5px;font-weight:600}.hh-o{margin:2px 0 0;font-size:13px}.hh-t{display:flex;margin-top:22px}
.hr-duv{margin-bottom:14px}#hrDuv{position:fixed;z-index:210;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 96px);margin:0 auto;max-width:380px;padding:16px;border-radius:18px;border:1px solid var(--line);background:var(--card);color:var(--ink);box-shadow:0 14px 40px rgba(0,0,0,.28);display:flex;flex-direction:column;gap:4px}#hrDuv span{color:var(--mut);font-size:14px}#hrDuv div{display:flex;gap:8px;margin-top:10px}#hrDuv .b{flex:1;min-height:46px}
.ha-er{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:12px 0 0;padding:11px 14px;border-radius:12px;background:var(--badb);color:var(--bad);font-size:14.5px;line-height:1.4}.ha-er::before{content:"!";flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--bad);color:var(--card);font-weight:800;font-size:14px}.ha-er .b{margin-left:auto}.ha-hr{display:flex;gap:16px;margin-top:10px}.ha-hr label{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;color:var(--mut);min-width:0}.ha-hr select{color:var(--ink);font-weight:500;min-height:38px;width:auto}@media(max-width:560px){.ha-hr{gap:10px}.ha-hr label{flex:1}.ha-hr select{flex:1;min-width:0}}
.ha-pn{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;color:var(--mut)}.ha-pn input{width:5.2em;min-height:38px;color:var(--ink);font-weight:600}
#hrAcum .hh-li{stroke:var(--k-li,var(--acc));opacity:var(--o-li,1)}#hrAcum .hh-ar{fill:var(--k-li,var(--acc))}#hrAcum .hh-pt{background:var(--k-li,var(--acc))}#hrAcum .ha-mt{stroke:var(--k-mt,var(--ink));opacity:var(--o-mt,.6)}#hrAcum .ha-fx{fill:var(--k-fx,var(--ink));opacity:var(--o-fx,.09)}#hrAcum .hr-gl,#hrAcum .ha-gv{border-color:var(--k-gl,var(--line));opacity:var(--o-gl,1)}
.ha-pv{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:14px;padding:12px 14px;border-radius:12px;background:var(--hov)}.ha-pv div{display:flex;flex-direction:column;justify-content:space-between;gap:2px;min-width:0}.ha-pv small{font-size:12.5px;color:var(--mut);line-height:1.3}.ha-pv b{font-size:17px;line-height:1.25}@media(max-width:760px){.ha-pv{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ha-co{margin-top:12px;padding:14px;border:1px solid var(--line);border-radius:14px;display:grid;gap:12px}.ha-co .chips{gap:6px}.ha-sw{display:flex;flex-wrap:wrap;gap:8px}:root .ha-sw button{width:36px;height:36px;min-height:0;padding:0;border-radius:50%;border:2px solid var(--card);box-shadow:0 0 0 1px var(--line)}:root .ha-sw button[aria-pressed=true]{box-shadow:0 0 0 2.5px var(--ink)}.ha-sw input{width:44px;height:36px;min-height:0;padding:2px;border-radius:10px;cursor:pointer}.ha-op{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600}.ha-op input{flex:1;min-width:0;padding:0;accent-color:var(--acc)}.ha-op output{min-width:3em;text-align:right;font-variant-numeric:tabular-nums}.ha-cb{display:flex;gap:8px}
.ha-gv{position:absolute;top:0;bottom:0;width:0;border-left:1px solid var(--line);opacity:.7}.ha-cfg{display:flex;align-items:center;gap:10px;margin-left:auto}.ha-ln{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;color:var(--mut)}.ha-ln select{color:var(--ink);font-weight:500;min-height:38px;width:auto}:root .ha-cr{flex:none;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;min-height:0;padding:0;border-radius:11px;border:1px solid var(--line);background:var(--card);color:var(--ink);box-shadow:none}:root .ha-cr[aria-expanded=true]{background:var(--acc);border-color:var(--acc);color:#fff}@media(max-width:760px){.ha-cfg{margin-left:0;width:100%;flex-wrap:wrap}.ha-ln{flex:1 1 200px;min-width:0}.ha-ln select{flex:1;min-width:0}.ha-pn{order:3}.hh-x.muito span:nth-child(even){display:none}}
@media(max-width:380px){.ha-per .chip{padding-left:7px;padding-right:7px;font-size:13px}}.ha-fx{fill:var(--ink);opacity:.09}.chips.ha-per{margin-top:14px}.chips.ha-per{gap:6px}.ha-per .chip{padding-left:9px;padding-right:9px}.ha-bt{display:inline-flex;align-items:center;gap:8px}.ha-bt i{width:18px;border-top:2.5px dashed currentColor}.ha-mt{fill:none;stroke:var(--ink);opacity:.6;stroke-width:2;stroke-dasharray:6 6;vector-effect:non-scaling-stroke}
.hr-plano{margin-top:14px}.hr-pl-m{margin-top:14px}
.hr-pl-f{list-style:none;margin:0 0 16px;padding:0;font-size:14px}.hr-pl-f li{display:flex;justify-content:space-between;gap:10px;padding:7px 10px;border-radius:9px;color:var(--mut)}.hr-pl-f li.on{background:var(--acc2);color:var(--ink)}
.hr-pl-g{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;font-size:14px}.hr-pl-g b{white-space:nowrap}.hr-pl-g small{color:var(--mut);font-size:12.5px}
.hr-pl-b{grid-column:1/-1;height:8px;border-radius:99px;background:var(--line);overflow:hidden}.hr-pl-b i{display:block;height:100%;min-width:2px;background:var(--acc)}
.hr-crono{margin-top:14px}.hr-crono .hr-big{margin:4px 0 2px}.hr-crono.on{border-color:var(--acc);box-shadow:inset 0 0 0 1px var(--acc)}
.hr-crono-s{margin:0 0 12px}.hr-crono-b{font-variant-numeric:tabular-nums}
.hr-cats{margin:4px 0 10px}.hr-go{min-width:140px}
.hr-cr-m{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600;color:var(--mut);max-width:320px;margin:0 0 12px}.hr-cr-m select{color:var(--ink);font-weight:400}
.hr-aviso{margin:10px 0 0;padding:8px 12px;border-radius:10px;background:var(--okb);color:var(--ok);font-weight:600;font-size:14px}
.hr-lanca .hr-aviso{margin:0 0 10px}
.hr-kpis{margin:14px 0}
.hr-gcard{margin-bottom:14px}
.hr-graf{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:190px auto;column-gap:8px}
.hr-y{position:relative;min-width:22px;font-size:11.5px;color:var(--mut);font-variant-numeric:tabular-nums}
.hr-y span{position:absolute;right:0;transform:translateY(50%);line-height:1}
.hr-plot{position:relative;border-bottom:1px solid var(--mut)}
.hr-gl{position:absolute;left:0;right:0;height:0;border-top:1px solid var(--line)}
.hr-cols{position:absolute;inset:0;display:grid;align-items:end}
.hr-col{height:100%;display:flex;align-items:flex-end;justify-content:center;border:0;background:none;padding:0;margin:0;cursor:pointer;min-width:0;border-radius:6px 6px 0 0}
.hr-col:focus-visible{outline:2px solid var(--acc);outline-offset:1px}
.hr-col.hr-on{background:var(--hov)}
.hr-pilha{display:flex;flex-direction:column-reverse;gap:2px;width:min(20px,72%);border-radius:4px 4px 0 0;overflow:hidden}
.hr-pilha i{display:block;flex-basis:0;min-height:2px}
.hr-metal{position:absolute;left:0;right:0;height:0;border-top:1.5px dashed var(--mut);pointer-events:none;z-index:2}
.hr-mlab{position:relative;min-width:34px}.hr-mlab span{position:absolute;left:0;transform:translateY(50%);font-size:11px;font-weight:650;line-height:1.15;color:var(--mut);white-space:nowrap}
.hr-x{grid-column:2;display:grid;margin-top:6px;font-size:11px;color:var(--mut);text-align:center;font-variant-numeric:tabular-nums}
.hr-x span{white-space:nowrap;overflow:visible}.hr-x span.hr-on{color:var(--ink);font-weight:700}
.hr-det:empty{display:none}
.hr-det{margin:12px 0 10px;padding:10px 12px;border-radius:12px;background:var(--hov);font-size:14.5px;line-height:1.5;min-height:46px}
.hr-det em,.hr-r-t em{font-style:normal;color:var(--mut);font-weight:400}
.hr-det-l{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:2px;color:var(--mut);font-size:13.5px}.hr-det-l span{display:inline-flex;align-items:center;gap:6px}
.hr-mat{margin-bottom:14px}.hr-per{margin:0}.hr-mat-s{margin:4px 0 12px;font-size:13.5px}
.hr-tk-ex{display:inline-block;width:2px;height:12px;background:var(--ink);vertical-align:-1px;margin:0 2px}
.hr-mrs{display:flex;flex-direction:column;gap:8px}
.hr-mr{display:grid;grid-template-columns:minmax(0,9.5em) minmax(0,1fr) 3.6em;align-items:center;column-gap:10px;font-size:14px}
.hr-mn{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hr-mb{position:relative;height:14px;border-radius:0 4px 4px 0;background:none}
.hr-mb i{position:absolute;left:0;top:0;bottom:0;background:var(--acc);border-radius:0 4px 4px 0;min-width:0}
.hr-mb u{position:absolute;top:-3px;bottom:-3px;width:2px;margin-left:-1px;background:var(--ink);border-radius:1px}
.hr-mr b{text-align:right;font-weight:650;white-space:nowrap}
.hr-mr.foco .hr-mn{font-weight:700}.hr-mr.foco .hr-mn::before{content:"🎯 "}
.hr-mr.sem{color:var(--mut)}.hr-mr.sem .hr-mb i{background:var(--line)}
.hr-ind{margin:14px 0 0;padding:10px 12px;border-radius:12px;background:var(--acc2);font-size:14px;line-height:1.45}
.hr-rep{margin-bottom:14px}.hr-rep-s{margin:6px 0 12px;font-size:13.5px}.hr-rep .hr-r:last-child{border-bottom:0}
.hr-lanca{margin-top:14px}
.hr-lanca>summary{display:flex;align-items:center;gap:10px;cursor:pointer;list-style:none;min-height:28px}
.hr-lanca>summary::-webkit-details-marker{display:none}
.hr-lanca>summary::after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid var(--mut);border-bottom:2px solid var(--mut);transform:rotate(45deg) translateY(-2px);transition:transform .15s}
.hr-lanca[open]>summary::after{transform:rotate(-135deg) translateY(-2px)}
.hr-form{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:10px}
.hr-form label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600;color:var(--mut);min-width:0}
.hr-form select,.hr-form input{width:100%;min-width:0;color:var(--ink);font-weight:400}
.hr-f-t{display:grid;grid-template-columns:1fr 1fr;gap:10px;min-width:0}
.hr-f-n{grid-column:1/-1}
.hr-rap{margin:0 0 12px}
.hr-regs{padding-top:6px;padding-bottom:10px}
.hr-r{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}
.hr-sw{flex:none;width:10px;height:30px;border-radius:4px}
.hr-r-t{flex:1;min-width:0}.hr-r-t b{display:block;font-size:15px}.hr-r-t small{display:block;color:var(--mut);font-size:13px;line-height:1.35;overflow-wrap:anywhere}
:root .hr-del{flex:none;min-height:38px;min-width:38px;padding:0;border-radius:10px}
.hr-regs-n{margin:10px 0 0;font-size:13px}.hr-mais{margin-top:10px;width:100%}
.hr-tab .sem-cartao{overflow-x:auto;-webkit-overflow-scrolling:touch}.hr-tab table{width:100%}.hr-tab td,.hr-tab th{white-space:nowrap;font-variant-numeric:tabular-nums}.hr-tab tr.hr-dz td{color:var(--mut)}
.hr-painel{margin-top:14px}
.hr-p-n{display:flex;align-items:baseline;gap:8px;margin:6px 0 10px}.hr-p-n b{font-size:34px;line-height:1.05;letter-spacing:-.02em}
.hr-p-it{margin:8px 0 10px;font-size:13.5px}
.hr-p-cr{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px 8px 12px;border-radius:12px;background:var(--acc2);font-size:14.5px}
.hr-p-cr b{font-variant-numeric:tabular-nums}.hr-p-bt{display:flex;gap:6px}
.hr-p-go{width:100%}
@media(max-width:760px){
 .hr-big{font-size:46px}.hr-big span{font-size:15px}
 .hr-graf{grid-template-rows:170px auto}
 .hr-form{grid-template-columns:repeat(2,minmax(0,1fr))}
 .hr-f-t{grid-column:1/-1}
 .hr-leg{grid-template-columns:1fr}
 .hr-leg li{font-size:14px}
 .hr-mini{gap:6px;padding:10px}.hr-mini b{font-size:19px}.hr-mini small{font-size:11.5px}
 .hr-mr{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"n v" "b b";row-gap:5px;column-gap:8px;font-size:14px}
 .hr-mr .hr-mn{grid-area:n}.hr-mr b{grid-area:v}.hr-mr .hr-mb{grid-area:b;height:12px}
 .hr-mrs{gap:12px}
 .hr-tab th,.hr-tab td{padding:9px 7px;font-size:13.5px}
 .hr-leg li{grid-template-columns:10px minmax(0,1fr) 4.9em 6.2em}
}`;document.head.appendChild(st);

window.EXTRA=Object.assign(window.EXTRA||{},{horas:pagina});
if(typeof DESC!=='undefined')DESC.horas='Horas líquidas e brutas por dia, estudo ativo e passivo, por matéria, com cronômetro, meta e diário.';
})();
}catch(e){__falha('horas',e)}

try{
/* Notas: o caderno (notas.js) só é baixado quando a página abre, para não pesar no resto do site */
(function(){
(window.__onde=window.__onde||{}).rascunho={v:null,le(){return this.v},poe(id){this.v=id}};
let indo=null,car=null;const app=document.getElementById('app');
window.EXTRA=Object.assign(window.EXTRA||{},{rascunho:()=>{app.innerHTML='<h1>Note</h1><div class="espera" role="status"><i></i><i></i><i></i><p>Carregando…</p></div>';if(indo)return;indo=carrega();
 indo.then(()=>{if(page==='rascunho')render()},()=>{indo=null;if(page==='rascunho')app.innerHTML='<h1>Note</h1><div class="card" role="alert"><b>As notas ainda não foram baixadas neste aparelho.</b><p class="sub">Confira a internet.</p><button type="button" class="b p" onclick="render()">Tentar de novo</button></div>'})}});
/* os arquivos do Note: baixados ao entrar na página, ou antes, quando chega um pedido para entrar numa nota (porta.js) */
const traz=n=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=__arq(n);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)});
let rd=null;window.__trazRede=()=>rd||(rd=window.__rede?Promise.resolve():traz('rede.js'),rd.catch(()=>{rd=null}),rd);
function carrega(){if(car)return car;
 car=Promise.all([traz('nota_folhas.js').then(()=>traz('notas.js')).then(()=>traz('nota_mais.js').catch(()=>{})),window.__trazRede().catch(()=>{})]).then(()=>window.__rede?traz('nota_rede.js').then(()=>traz('nota_hist.js')).catch(()=>{}):0);
 car.catch(()=>{car=null});return car}
window.__noteCarga=carrega;
/* lembretes marcados nas notas: avisa na hora, em qualquer página do site */
const G=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},P=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toca([t,id,nome]){const o=document.createElement('div');o.className='card';o.setAttribute('role','alertdialog');o.setAttribute('aria-label','Lembrete');o.style.cssText='position:fixed;right:16px;bottom:16px;z-index:620;width:min(360px,calc(100vw - 32px));display:grid;gap:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);visibility:visible';o.innerHTML=`<b>Lembrete: ${esc(nome)}</b><div class="bar" style="margin:0"><button type="button" class="b p" data-a>Abrir a nota</button><button type="button" class="b" data-m>Daqui a 10 min</button><button type="button" class="b" data-f>Fechar</button></div>`;document.body.appendChild(o);
 o.onclick=e=>{const b=e.target.closest('button');if(!b)return;o.remove();if('a'in b.dataset){if(window.__nt&&document.getElementById('rsc'))__nt.abre(id);else{__onde.rascunho.poe(id);if(typeof go==='function')go('rascunho')}}else if('m'in b.dataset){let L=[];try{L=JSON.parse(G('itin_nt_lb')||'[]')}catch(x){}L.push([Date.now()+6e5,id,nome]);P('itin_nt_lb',JSON.stringify(L))}};
 try{if(window.Notification&&Notification.permission==='granted'){const n={body:nome,icon:'icone-180.png',tag:'note'+id};navigator.serviceWorker&&navigator.serviceWorker.getRegistration().then(r=>r?r.showNotification('Lembrete',n):new Notification('Lembrete',n)).catch(()=>{})}}catch(e){}}
setInterval(()=>{let L;try{L=JSON.parse(G('itin_nt_lb')||'[]')}catch(e){L=[]}const ag=Date.now(),V=L.filter(x=>x[0]<=ag);if(!V.length)return;P('itin_nt_lb',JSON.stringify(L.filter(x=>x[0]>ag)));P('itin_nt_lbv',(G('itin_nt_lbv')+' '+V.map(x=>x[0]+x[1]).join(' ')).slice(-900));V.forEach(toca)},15000);
if(typeof DESC!=='undefined')DESC.rascunho='Caderno para escrever com a caneta.';
})();
}catch(e){__falha('rascunho',e)}

try{
/* Tema (sistema, claro ou escuro) e layout para celular */
(function(){
const TK='itinerario_tema',R=document.documentElement,MQ=matchMedia('(max-width:760px)');
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const OP=[['sistema','🖥️','Sistema'],['claro','☀️','Claro'],['escuro','🌙','Escuro']];
const atual=()=>{const t=ls.get(TK);return t==='claro'||t==='escuro'?t:'sistema'};
const icone=()=>OP.find(o=>o[0]===atual())[1];

const css=document.createElement('style');css.id='visualcss';css.textContent=`
:root[data-tema=escuro]{color-scheme:dark}:root[data-tema=claro]{color-scheme:light}
.temaBtn{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid var(--acc);background:var(--acc);color:#fff;font-size:17px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.18)}
.temaBtn:focus-visible,#menuBtn:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
#acoes{position:fixed;top:12px;right:18px;z-index:60;display:flex;gap:8px;align-items:center}#acoes #fonteBtn{position:static}
#temaMenu{position:fixed;z-index:120;min-width:190px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:6px;box-shadow:0 12px 32px rgba(0,0,0,.25)}
#temaMenu button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;border:0;background:none;color:inherit;font:inherit;font-size:15px;padding:8px 12px;border-radius:10px;cursor:pointer;text-align:left}
#temaMenu button:hover,#temaMenu button.on{background:var(--acc2)}#temaMenu button.on::after{content:"✓";margin-left:auto;color:var(--acc);font-weight:700}
#topo,#veu{display:none}
@media(max-width:760px){
 #topo{display:flex;position:sticky;top:0;z-index:70;align-items:center;gap:6px;height:56px;padding:0 8px 0 4px;background:var(--side);color:#fff;box-shadow:0 1px 0 rgba(0,0,0,.25)}
 #menuBtn{flex:none;width:44px;height:44px;border:0;background:none;color:#fff;font-size:24px;line-height:1;border-radius:10px;cursor:pointer}
 #topoT{flex:1;min-width:0;font-family:var(--serif,Georgia,serif);font-size:18px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #topo #ghSelo{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.18)!important;box-shadow:none}
 #topo #ghSelo{position:static!important;flex:none;font-size:0!important;width:38px;height:38px;padding:0!important;border-radius:50%!important;display:inline-flex;align-items:center;justify-content:center}
 #topo #ghSelo::before{content:attr(data-ic);font-size:17px;line-height:1}
 #fonteBox{top:62px;left:10px;right:10px;width:auto;z-index:95}
 aside{position:fixed;top:0;left:0;bottom:0;width:min(84vw,320px);height:100%;display:block;overflow-y:auto;overflow-x:hidden;padding:14px 12px 28px;z-index:90;transform:translateX(-105%);transition:transform .22s ease}
 body.menu-on aside{transform:none;box-shadow:8px 0 30px rgba(0,0,0,.35)}
 aside .grp{display:block}aside .logo{display:flex}
 aside button{width:100%;white-space:normal;min-height:44px}
 #veu{display:block;position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:85;opacity:0;pointer-events:none;transition:opacity .2s}
 body.menu-on #veu{opacity:1;pointer-events:auto}body.menu-on{overflow:hidden}
 main{padding:16px 14px 40px}
 h1{font-size:26px}.hero{padding:22px 18px}.hero h1{font-size:30px}
 .grid:has(>.kpi){grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .kpi{padding:14px}.kpi b{font-size:26px}.kpi small{font-size:12.5px}
 .bar{gap:6px}.bar button.b{padding:7px 11px;font-size:14px}
 .bar select,.bar input{max-width:100%;min-width:0}
}
@media (prefers-reduced-motion:reduce){aside,#veu{transition:none}}`;
document.head.appendChild(css);

/* menu de tema */
let menu=null;
function fechaMenu(){if(menu){menu.remove();menu=null}}
function abreMenu(btn){if(menu){fechaMenu();return}
 menu=document.createElement('div');menu.id='temaMenu';menu.setAttribute('role','menu');
 menu.innerHTML=OP.map(([k,ic,t])=>`<button type="button" role="menuitemradio" aria-checked="${k===atual()}" data-t="${k}" class="${k===atual()?'on':''}"><span>${ic}</span>${t}</button>`).join('');
 document.body.appendChild(menu);const r=btn.getBoundingClientRect(),w=menu.offsetWidth;
 menu.style.top=(r.bottom+8)+'px';menu.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';
 menu.onclick=e=>{const b=e.target.closest('button[data-t]');if(!b)return;escolhe(b.dataset.t);fechaMenu()};
 const f=menu.querySelector('.on');f&&f.focus()}
function escolhe(t){if(t==='sistema'){R.removeAttribute('data-tema');ls.set(TK,'')}else{R.setAttribute('data-tema',t);ls.set(TK,t)};try{corBarra()}catch(e){}
 document.querySelectorAll('.temaBtn').forEach(b=>{b.textContent=icone();b.title='Tema: '+OP.find(o=>o[0]===atual())[2]})}
function botao(){const b=document.createElement('button');b.type='button';b.className='temaBtn';b.textContent=icone();
 b.title='Tema: '+OP.find(o=>o[0]===atual())[2];b.setAttribute('aria-label','Escolher tema: sistema, claro ou escuro');b.onclick=e=>{e.stopPropagation();abreMenu(b)};return b}
document.addEventListener('click',e=>{if(menu&&!menu.contains(e.target))fechaMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){fechaMenu();fechaGaveta()}});

/* barra do topo e gaveta do menu (celular) */
const topo=document.createElement('div');topo.id='topo';
topo.innerHTML='<button type="button" id="menuBtn" aria-label="Abrir menu" aria-expanded="false">☰</button><span id="topoT">Itinerário CACD</span>';
const veu=document.createElement('div');veu.id='veu';
document.body.insertBefore(topo,document.body.firstChild);document.body.appendChild(veu);
const tb=botao(),acoes=document.createElement('div');acoes.id='acoes';document.body.appendChild(acoes);
function abreGaveta(){document.body.classList.add('menu-on');document.getElementById('menuBtn').setAttribute('aria-expanded','true')}
function fechaGaveta(){document.body.classList.remove('menu-on');const m=document.getElementById('menuBtn');m&&m.setAttribute('aria-expanded','false')}
topo.querySelector('#menuBtn').onclick=()=>document.body.classList.contains('menu-on')?fechaGaveta():abreGaveta();
veu.onclick=fechaGaveta;
document.getElementById('side').addEventListener('click',e=>{if(e.target.closest('button')&&MQ.matches)fechaGaveta()});
/* guarda os elementos: quando o menu lateral é redesenhado eles saem do documento e o getElementById não os acha mais */
let EF=null,EG=null,EC=null,EFT=null;
function encaixa(){const f=EF=EF||document.getElementById('fonteBtn'),g=EG=EG||document.getElementById('ghSelo'),sd=document.getElementById('side');
 /* Provas e tema no alto do menu lateral, no computador e no celular; o salvamento online fica no rodapé dele (computador) ou na barra de cima (celular) */
 if(!EC){EC=document.createElement('div');EC.id='sideCtl'}if(!EFT){EFT=document.createElement('div');EFT.id='sideFoot'}const c=EC,ft=EFT;
 if(f&&f.parentNode!==c)c.appendChild(f);if(tb.parentNode!==c)c.appendChild(tb);if(MQ.matches){if(g&&g.parentNode!==topo)topo.appendChild(g)}else if(g&&g.parentNode!==ft)ft.appendChild(g);
 if(sd){const lg=sd.querySelector('.logo');if(c.parentNode!==sd||c.previousElementSibling!==lg){lg?lg.after(c):sd.prepend(c)}if(ft.parentNode!==sd||sd.lastElementChild!==ft)sd.appendChild(ft)}
 window.__atuBt&&__atuBt(topo,ft,MQ.matches);if(!MQ.matches)fechaGaveta()}
window.__encaixaTopo=encaixa;
/* a caixa "Quais provas mostrar" abre ao lado do botão quando ele está no menu lateral */
(function(){const f=document.getElementById('fonteBtn'),bx=document.getElementById('fonteBox');if(!f||!bx)return;
 f.addEventListener('click',()=>{if(MQ.matches){bx.style.left=bx.style.top=bx.style.right='';return}
  const r=f.getBoundingClientRect(),sd=document.getElementById('side'),x=sd?sd.getBoundingClientRect().right:r.right;bx.style.right='auto';bx.style.left=Math.round(x+10)+'px';bx.style.top=Math.round(Math.max(8,Math.min(r.top,innerHeight-bx.offsetHeight-8)))+'px'})})();
MQ.addEventListener?MQ.addEventListener('change',encaixa):MQ.addListener(encaixa);
const TOPO_CURTO={discursivas:'Discursivas',backup:'Backup',inst:'Instituto',slmb:'São Luís',documentos:'Documentos',erros:'Revisão',salvas:'Salvas',simulado:'Simulados',materiais:'Materiais',provas:'Provas',horas:'Horas',agenda:'Agenda',lista:'Lista',enem:'Enem',boletim:'Boletim',rascunho:'Note'};
const nrm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
/* a cor da barra do iPhone (acima do site) acompanha a barra de cima, em qualquer tema ou prova */
const metaCor=document.querySelector('meta[name=theme-color]');let corAnt='';
let corK='';const MQE=matchMedia('(prefers-color-scheme:dark)');
function corBarra(){if(!metaCor)return;const k=R.className+'|'+(R.getAttribute('data-tema')||'')+'|'+MQE.matches;if(k===corK)return;corK=k;const c=getComputedStyle(R).getPropertyValue('--side').trim();if(c&&c!==corAnt){corAnt=c;metaCor.setAttribute('content',c)}}
function titulo(){corBarra();const on=document.querySelector('#side button.on');let t='Itinerário CACD';
 if(on){const c=on.cloneNode(true);c.querySelectorAll('.ic,.badge').forEach(x=>x.remove());t=c.textContent.trim()||t}
 document.getElementById('topoT').textContent=(typeof page!=='undefined'&&TOPO_CURTO[page])||t;
 /* no celular o título já está na barra de cima: some o h1 que repete o mesmo nome */
 const h=document.querySelector('main h1');if(h){const a=nrm(h.textContent),b=nrm(t);h.classList.toggle('dup',!!a&&!!b&&(a===b||a.startsWith(b+' ')||b.startsWith(a+' ')))}}
const s0=window.side;window.side=function(){const r=s0.apply(this,arguments);titulo();encaixa();return r};
const r0=window.render;window.render=function(){const r=r0.apply(this,arguments);titulo();return r};
/* abas de baixo (celular): as páginas mais usadas e o menu completo */
const SVG={inicio:'<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
 questoes:'<path d="M9.5 6.5H20M9.5 12H20M9.5 17.5H20"/><path d="m3.5 6.6 1.4 1.4 2.4-2.8M3.5 12.1l1.4 1.4 2.4-2.8M3.5 17.6l1.4 1.4 2.4-2.8"/>',
 inst:'<path d="M3 20.5h18"/><path d="M5 20.5V10.5a3.5 3.5 0 0 1 7 0v10M12 20.5V10.5a3.5 3.5 0 0 1 7 0v10"/>',
 deslizar:'<rect x="6.5" y="4" width="11" height="15" rx="2.5"/><path d="M3 9l-1 2 1 2M21 9l1 2-1 2"/>',aulas:'<rect x="3" y="5" width="18" height="14" rx="3.5"/><path d="M10.3 9.4v5.2l4.5-2.6z"/>',
 simulado:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.6M9.5 2.8h5M12 2.8V6M18.3 6.9l1.5-1.5"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',outro:'<rect x="4.5" y="4.5" width="15" height="15" rx="4"/>'};
const CURTO={inicio:'Painel',questoes:'Questões',inst:'Instituto',slmb:'São Luís',aulas:'Aulas',deslizar:'Deslizar',simulado:'Simulados',enem:'Enem',hub:'CPA',ssol:'Solidário',flash:'Flashcards',erros:'Revisão',rascunho:'Note',vespera:'Resumos',glossario:'Glossário'};
/* uma aba para cada coisa: painel, questões, deslizar, simulados e aulas (o banco do Instituto fica no menu e no modo deslizar) */
const PREF=['inicio','questoes','deslizar','simulado','aulas'];
const abas=document.createElement('nav');abas.id='abas';abas.setAttribute('aria-label','Páginas principais');
/* faixa que esmaece o texto da página atrás e embaixo da cápsula, para não aparecer letra cortada junto da barra */
const abasFundo=document.createElement('div');abasFundo.id='abasFundo';abasFundo.setAttribute('aria-hidden','true');document.body.appendChild(abasFundo);document.body.appendChild(abas);
let abasK='';
function desenhaAbas(){if(window.__arranque)return;const nomes={},fora=window.__soPC;for(const g of MENU)for(const[k,,t]of g[1])if(!(fora&&fora.has(k)))nomes[k]=t;
 const tem=Object.keys(nomes);let L=PREF.filter(k=>k in nomes);for(const k of tem){if(L.length>=5)break;if(!L.includes(k))L.push(k)}
 const pg=L.includes(page)?page:(window.__grupoDe&&__grupoDe(page))||page,chave=L.join(',')+'|'+pg+'|'+page;if(chave===abasK)return;abasK=chave;
 abas.innerHTML=L.map(id=>`<button type="button" data-p="${id}" class="${id===pg?'on':''}" ${id===page?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${SVG[id]||SVG.outro}</svg><span class="rot">${CURTO[id]||nomes[id]}</span></button>`).join('')
  +`<button type="button" data-menu="1" class="${L.includes(pg)?'':'on'}" aria-label="Abrir o menu completo"><svg viewBox="0 0 24 24" aria-hidden="true">${SVG.menu}</svg><span class="rot">Menu</span></button>`}
abas.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.menu){abreGaveta();return}fechaGaveta();go(b.dataset.p)};
/* rolando para baixo, as abas descem e saem da frente do texto; rolando para cima, no começo ou no fim da página, voltam */
let yAnt=Math.max(0,window.scrollY||0),acum=0;const mostraAbas=()=>{acum=0;document.body.classList.remove('abas-off')};window.__mostraAbas=mostraAbas;
addEventListener('scroll',()=>{if(!MQ.matches)return;const y=Math.max(0,window.scrollY||0),d=y-yAnt;yAnt=y;
 const fim=y+innerHeight>=document.documentElement.scrollHeight-48;
 if(y<80||fim||document.body.classList.contains('menu-on')){mostraAbas();return}
 if(d===0)return;if((d>0)!==(acum>0))acum=0;acum+=d;
 if(acum>28)document.body.classList.add('abas-off');else if(acum<-20)mostraAbas()},{passive:true});
const s1=window.side;window.side=function(){const r=s1.apply(this,arguments);desenhaAbas();return r};
/* antes de redesenhar a página, fecha o teclado (no iPhone, trocar o campo em foco desloca a tela) */
const campo=el=>!!el&&/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)&&!/^(checkbox|radio|button|submit|range|file)$/i.test(el.type||'');
const r1=window.render;window.render=function(){const ae=document.activeElement,ap=document.getElementById('app');if(campo(ae)&&ap&&ap.contains(ae))ae.blur();const r=r1.apply(this,arguments);desenhaAbas();return r};
const g1=window.go;window.go=function(){mostraAbas();return g1.apply(this,arguments)};
/* teclado aberto: esconde as abas de baixo; teclado fechado: confere se o iPhone deixou a tela deslocada */
document.addEventListener('focusin',e=>{if(campo(e.target))document.body.classList.add('digitando')});
document.addEventListener('focusout',()=>setTimeout(()=>{if(!campo(document.activeElement)){document.body.classList.remove('digitando');realinha(true)}},150));
const VV=window.visualViewport,topoEl=topo;
function realinha(forca){if(!VV||!MQ.matches)return;
 if(campo(document.activeElement)||Math.abs((VV.scale||1)-1)>.01){abas.style.transform='';if(topoEl)topoEl.style.transform='';return}
 const off=Math.round(VV.offsetTop),fundo=Math.round(VV.offsetTop+VV.height-innerHeight);
 if(forca&&(off>1||fundo>1))try{window.scrollTo(window.scrollX,window.scrollY)}catch(e){}
 /* se mesmo assim ficou deslocada, puxa as barras para a parte visível */
 const off2=Math.round(VV.offsetTop),fundo2=Math.round(VV.offsetTop+VV.height-innerHeight);
 abas.style.transform=fundo2>1?`translateY(${fundo2}px)`:'';if(topoEl)topoEl.style.transform=off2>1?`translateY(${off2}px)`:''}
if(VV){let tv=null;const v=()=>{clearTimeout(tv);tv=setTimeout(()=>realinha(true),120)};VV.addEventListener('resize',v);VV.addEventListener('scroll',v);addEventListener('scroll',()=>realinha(false),{passive:true})}
window.__visPag=()=>{titulo();desenhaAbas()};
titulo();encaixa();desenhaAbas();try{MQE.addEventListener('change',corBarra)}catch(e){}addEventListener('load',corBarra);
})();

/* tabelas largas: embrulha cada uma numa caixa que rola de lado, para a página não ficar mais larga que a tela */
(function(){const ap=document.getElementById('app');if(!ap||!window.MutationObserver)return;
 const embrulha=()=>{for(const t of ap.querySelectorAll('table')){const p=t.parentElement;if(p&&!p.classList.contains('tbl-rolo')){
  const w=document.createElement('div');w.className='tbl-rolo';p.insertBefore(w,t);w.appendChild(t)}cartoes(t)}};
 /* no celular, tabelas com cabeçalho viram cartões: 1ª coluna é o título, as outras aparecem como "rótulo valor" */
 function cartoes(t){if(t.dataset.cart)return;const cab=t.rows[0];const ths=cab?[...cab.cells]:[];
  if(!cab||ths.length<3||ths.some(c=>c.tagName!=='TH')||t.classList.contains('heat')||t.classList.contains('red-tab')||t.closest('.sem-cartao')){t.dataset.cart='0';return}
  t.dataset.cart='1';t.classList.add('cartoes');cab.classList.add('cab');const lab=ths.map(c=>c.textContent.trim());
  for(let r=1;r<t.rows.length;r++)[...t.rows[r].cells].forEach((td,i)=>{td.dataset.l=lab[i]||'';
   td.classList.add(i===0?'tit':td.querySelector('button,a.b,label.b')?'acao':td.textContent.trim()?'dado':'vazio')})}
 new MutationObserver(embrulha).observe(ap,{childList:true,subtree:true});embrulha()})();
}catch(e){__falha('visual',e)}

try{
/* Pomodoro: foco e pausa que seguem contando em qualquer página do site (e mesmo recarregando).
   O ícone e o painel flutuam e podem ser arrastados para qualquer lugar; o painel também diminui.
   O relógio, os tempos e as opções ficam guardados no progresso e vão junto com o salvamento online:
   começou o foco no computador, o celular mostra o mesmo tempo correndo (e o contrário).
   O lugar do ícone e do painel fica em cada aparelho, porque cada tela tem um tamanho.
   Não lança horas: as Horas de estudo já contam sozinhas o que você faz no site. */
(function(){
const K='itinerario_pomo',KU='itinerario_pomo_ui',MQ=matchMedia('(max-width:760px)');
const FASE={foco:{n:'Foco',ic:'🍅'},curta:{n:'Pausa curta',ic:'☕'},longa:{n:'Pausa longa',ic:'☕'}};
const PAD={foco:25,curta:5,longa:15,cada:4,auto:false,som:true,acesa:false,aviso:false};
const LIM={foco:[1,120],curta:[1,60],longa:[1,90],cada:[2,8]};
const dia=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mmss=s=>{s=Math.max(0,Math.ceil(s-.05));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const hm=s=>{s=Math.round(s||0);const h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?h+'h'+(m?String(m).padStart(2,'0'):''):m+' min'};
const SV={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
 pausa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>',
 zera:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.5 4.5v4.6h4.6"/></svg>',
 pula:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 5.5v13l9.5-6.5z" fill="currentColor"/><path d="M17.5 5.5v13" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 abre:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/></svg>',
 menos:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>'};

/* ---------- opções e relógio: neste aparelho e no progresso (o salvamento online leva para os outros) ---------- */
const limpa=c=>{const o=Object.assign({},PAD,c&&typeof c==='object'?c:{});delete o.t;
 for(const k in LIM){const[a,b]=LIM[k];o[k]=Math.min(b,Math.max(a,Math.round(+o[k]||PAD[k])))}
 for(const k of['auto','som','acesa','aviso'])o[k]=!!o[k];return o};
const CAMPOS=['f','run','fim','resta','tot','n','dia','hn','hs'];
/* o que está no progresso; cada parte tem a hora em que mudou, e a mais nova vale (aceita o formato antigo) */
function doS(){try{const p=typeof S==='object'&&S&&S.pomo;if(!p||typeof p!=='object')return null;
 const c=p.cfg&&typeof p.cfg==='object'?p.cfg:null,st=p.st&&typeof p.st==='object'?p.st:null;
 return{c,ct:c?(+c.t||+p.t||0):0,st,stt:st?(+st.t||0):0}}catch(e){return null}}
function arruma(p){p.cfg=limpa(p.cfg);if(!FASE[p.f])p.f='foco';
 p.run=!!p.run&&+p.fim>0;if(p.run)p.fim=+p.fim;else delete p.fim;
 if(!(+p.tot>0))p.tot=p.cfg[p.f]*60;p.tot=+p.tot;
 if(!(+p.resta>=0)||+p.resta>p.tot)p.resta=p.tot;p.resta=+p.resta;
 p.n=Math.max(0,Math.round(+p.n||0));p.hn=+p.hn||0;p.hs=+p.hs||0;p.st=+p.st||0;p.ct=+p.ct||0;
 const hj=dia(Date.now());if(p.dia!==hj){p.dia=hj;p.hn=0;p.hs=0;if(!p.run&&p.f==='foco'&&p.resta>=p.tot)p.n=0}
 return p}
let P;
function le(){let p=null;try{p=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
 if(!p||typeof p!=='object')p={};
 const s=doS();
 if(s&&s.c&&s.ct>=(+p.ct||0)){p.cfg=s.c;p.ct=s.ct}
 if(s&&s.st&&s.stt>(+p.st||0)){for(const k of CAMPOS)p[k]=s.st[k];p.st=s.stt}
 return arruma(p)}
const guardaLocal=()=>{try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}};
/* manda para o progresso: o salvamento online sobe em alguns segundos e os outros aparelhos puxam */
function publica(){try{if(typeof S!=='object'||!S)return;const st={t:P.st};for(const k of CAMPOS)if(P[k]!==undefined)st[k]=P[k];
 S.pomo={cfg:Object.assign({},P.cfg,{t:P.ct}),st};if(typeof save==='function')save()}catch(e){}}
/* o relógio mudou aqui (começou, pausou, acabou…): vale desde agora, ou desde a hora em que a etapa acabou */
function grava(quando){P.st=quando||Date.now();guardaLocal();publica()}
function guardaCfg(){P.ct=Date.now();guardaLocal();publica()}
/* chegou do online um relógio ou uma opção mais nova (mexidos em outro aparelho) */
let reenvia=0;
function puxa(){const s=doS();if(!s)return;let mudou=false,velho=false;
 if(s.st&&s.stt>P.st){for(const k of CAMPOS)P[k]=s.st[k];P.st=s.stt;mudou=true;fechaAviso()}
 else if(P.st>s.stt)velho=true;
 if(s.c&&s.ct>P.ct){P.cfg=limpa(s.c);P.ct=s.ct;mudou=true}
 else if(P.ct>s.ct)velho=true;
 if(mudou){arruma(P);if(!P.run&&P.resta>=P.tot&&P.tot!==dur(P.f))P.tot=P.resta=dur(P.f);guardaLocal();P.run?acende():apaga();muda();preencheCfg()}
 /* o progresso ficou com uma versão mais velha que a deste aparelho: devolve a deste */
 if(velho&&!reenvia)reenvia=setTimeout(()=>{reenvia=0;const s2=doS();if(!s2||P.st>s2.stt||P.ct>s2.ct)publica()},1500)}
const resta=()=>P.run?Math.max(0,(P.fim-Date.now())/1000):P.resta;
const ocioso=()=>!P.run&&P.f==='foco'&&P.resta>=P.tot;
const dur=f=>P.cfg[f]*60;
/* o tempo de foco de verdade fica anotado no dia */
function soma(seg){const hj=dia(Date.now());if(P.dia!==hj){P.dia=hj;P.hn=0;P.hs=0}if(seg>=1)P.hs+=Math.round(seg)}
function etapa(f,liga){P.f=f;P.tot=P.resta=dur(f);P.run=!!liga;if(liga)P.fim=Date.now()+P.tot*1000;else delete P.fim}
/* fecha a etapa atual e prepara a próxima: depois do foco vem a pausa (a longa a cada N focos); depois de qualquer pausa, foco */
function avanca(completa,quieto){const f=P.f,fim=P.fim||Date.now();
 if(f==='foco'){if(completa){if(dia(fim)===dia(Date.now())){soma(P.tot);P.hn++}}else soma(P.tot-resta());P.n++}
 else if(f==='longa')P.n=0;
 const nx=f==='foco'?(P.n%P.cfg.cada===0?'longa':'curta'):'foco';
 etapa(nx,P.cfg.auto&&!quieto);return[f,nx]}

/* ---------- ações ---------- */
function muda(){relogio();atualiza()}
function comeca(){if(P.cfg.som)som0();if(P.run)return;P.fim=Date.now()+Math.max(1,P.resta)*1000;P.run=true;grava();acende();muda()}
function pausa(){if(!P.run)return;P.resta=Math.max(1,Math.ceil(resta()));P.run=false;delete P.fim;grava();apaga();muda()}
function zera(){if(P.f==='foco')soma(P.tot-resta());etapa(P.f,false);grava();apaga();muda()}
function pula(){if(P.cfg.som)som0();avanca(false,false);grava();P.run?acende():apaga();muda()}
function escolhe(f){if(!FASE[f]||f===P.f)return;if(P.f==='foco')soma(P.tot-resta());etapa(f,false);grava();apaga();muda()}
/* acabou o tempo: se outra aba já cuidou disso, só acompanha; se acabou faz tempo (site fechado), passa sem alarme */
function termina(){const ag=le();if(!ag.run||ag.fim!==P.fim){P=ag;muda();return}
 const quando=P.fim,quieto=Date.now()-P.fim>30*60000,[f,nx]=avanca(true,quieto);grava(quando);P.run?acende():apaga();if(!quieto)alerta(f,nx);muda()}

/* ---------- relógio ---------- */
let TM=0;
function relogio(){if(P.run&&!TM)TM=setInterval(tick,1000);else if(!P.run&&TM){clearInterval(TM);TM=0}}
function tick(){if(P.run&&resta()<=0){termina();return}atualiza()}

/* ---------- som, vibração, tela acesa e aviso do navegador ---------- */
let AC=null;
function som0(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=AC||new C();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function toca(f){if(!P.cfg.som)return;const a=som0();if(!a)return;const t0=a.currentTime+.05,N=f==='foco'?[880,880,1175]:[660,880];
 N.forEach((hz,i)=>{try{const o=a.createOscillator(),g=a.createGain(),t=t0+i*.3;o.type='sine';o.frequency.value=hz;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.26);
  o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.28)}catch(e){}})}
/* no iPhone o som só sai depois de um toque na página: o primeiro toque com o pomodoro correndo já libera */
addEventListener('pointerdown',()=>{if(P&&P.run&&P.cfg.som)som0()},{passive:true,capture:true});
let WL=null;
async function acende(){if(!P.cfg.acesa||!P.run||!('wakeLock' in navigator)||document.visibilityState!=='visible'||WL)return;
 try{WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}catch(e){WL=null}}
function apaga(){try{WL&&WL.release()}catch(e){}WL=null}
function notifica(t,c){if(!P.cfg.aviso||!('Notification' in window)||Notification.permission!=='granted'||document.visibilityState==='visible')return;
 try{const n=new Notification(t,{body:c,tag:'pomodoro',icon:'icone-180.png'});n.onclick=()=>{window.focus();n.close()}}catch(e){}}
const VIVO=document.createElement('div');VIVO.id='pomoVivo';VIVO.setAttribute('aria-live','polite');
VIVO.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';document.body.appendChild(VIVO);
function alerta(f,nx){toca(f);try{const ua=navigator.userActivation;if(navigator.vibrate&&(!ua||ua.hasBeenActive))navigator.vibrate([220,120,220,120,220])}catch(e){}
 const m=P.cfg[nx],nome=FASE[nx].n.toLowerCase(),txt=f==='foco'
  ?(P.run?`Foco concluído! A ${nome} de ${m} min já começou.`:`Foco concluído! Hora da ${nome} de ${m} min.`)
  :(P.run?`A pausa acabou. O próximo foco de ${m} min já começou.`:`A pausa acabou. Pronto para o próximo foco de ${m} min?`);
 VIVO.textContent=txt;notifica(f==='foco'?'🍅 Foco concluído':'☕ A pausa acabou',txt);if(!U.aberto)aviso(txt,nx)}

/* ---------- arrastar (dedo ou mouse) para qualquer lugar da tela ---------- */
let U={};try{U=JSON.parse(localStorage.getItem(KU)||'{}')||{}}catch(e){U={}}
const guardaU=()=>{try{localStorage.setItem(KU,JSON.stringify(U))}catch(e){}};
/* o lugar antigo do ícone no celular cobria o texto: começa preso na barra de cima (dá para arrastar para onde quiser) */
if(U.v!==2){U.v=2;if(MQ.matches)delete U.b;guardaU()}
const M=8;
/* coloca o elemento no lugar guardado (ou no lugar padrão), sem sair da tela */
function poe(el,pos,padrao){if(!el||!el.isConnected)return;const w=el.offsetWidth,h=el.offsetHeight;
 const p=pos&&isFinite(pos.x)&&isFinite(pos.y)?pos:padrao(w,h);
 el.style.left=Math.round(Math.min(Math.max(M,p.x),Math.max(M,innerWidth-w-M)))+'px';
 el.style.top=Math.round(Math.min(Math.max(M,p.y),Math.max(M,innerHeight-h-M)))+'px'}
/* um toque é clique; arrastar mais de 6 px move e não vale como clique (o movimento é ouvido na janela inteira,
   para o dedo ou o mouse não "escaparem" do ícone quando a mão vai rápido) */
function arrastavel(el,alca,solta){
 alca.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(e.pointerType==='mouse')e.preventDefault();
  const r=el.getBoundingClientRect(),s={id:e.pointerId,x0:e.clientX,y0:e.clientY,l:r.left,t:r.top,mov:false};
  const mv=ev=>{if(ev.pointerId!==s.id)return;const dx=ev.clientX-s.x0,dy=ev.clientY-s.y0;
   if(!s.mov){if(Math.hypot(dx,dy)<6)return;s.mov=true;if(el===BL&&presa)solta0();el.classList.add('pm-arrasta')}
   ev.preventDefault();const w=el.offsetWidth,h=el.offsetHeight;
   el.style.left=Math.round(Math.min(Math.max(4,s.l+dx),innerWidth-w-4))+'px';el.style.top=Math.round(Math.min(Math.max(4,s.t+dy),innerHeight-h-4))+'px'};
  const up=ev=>{if(ev.pointerId!==s.id)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   el.classList.remove('pm-arrasta');if(!s.mov)return;
   const f=x=>{x.stopImmediatePropagation();x.preventDefault()};el.addEventListener('click',f,{capture:true,once:true});setTimeout(()=>el.removeEventListener("click",f,{capture:true}),60);
   solta({x:parseFloat(el.style.left)||0,y:parseFloat(el.style.top)||0})};
  addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up)})}

/* ---------- ícone flutuante ---------- */
const BL=document.createElement('button');BL.type='button';BL.id='pomoBolha';BL.title='Pomodoro (arraste para mudar de lugar)';BL.setAttribute('aria-haspopup','dialog');
/* preso na barra de cima (celular, enquanto não for arrastado) ou flutuando */
let presa=false;
function lugarBL(){const t=document.getElementById('topo'),q=!!(MQ.matches&&t&&!U.b);if(q!==presa||!BL.isConnected){presa=q;BL.classList.toggle('presa',q);BL.style.left=BL.style.top='';
  if(q)t.insertBefore(BL,t.querySelector('#ghSelo'));else document.body.appendChild(BL)}else if(q&&BL.nextElementSibling===null&&t.querySelector('#ghSelo')&&t.lastElementChild===BL)t.insertBefore(BL,t.querySelector('#ghSelo'));
 if(!presa)poe(BL,U.b,padraoBolha)}
function solta0(){const r=BL.getBoundingClientRect();presa=false;BL.classList.remove('presa');document.body.appendChild(BL);BL.style.left=r.left+'px';BL.style.top=r.top+'px'}
/* lugar padrão: no celular, no canto de baixo à esquerda, acima das abas; no computador, à direita */
const padraoBolha=(w,h)=>MQ.matches?{x:14,y:innerHeight-h-100}:{x:innerWidth-w-24,y:innerHeight-h-84};
BL.addEventListener('click',()=>U.aberto?fecha():abre('cheio'));
arrastavel(BL,BL,p=>{const t=document.getElementById('topo');if(MQ.matches&&t&&p.y<t.getBoundingClientRect().bottom-20)delete U.b;else U.b=p;guardaU();lugarBL()});
let ultH='';
const base=()=>document.title.replace(/^(🍅|☕) \d+:\d\d · /,'');
function atualiza(){const r=resta(),f=FASE[P.f],oc=ocioso(),t=mmss(r),pr=P.tot?Math.min(1,Math.max(0,1-r/P.tot)):0;
 BL.classList.toggle('ativo',!oc);BL.classList.toggle('roda',P.run);BL.classList.toggle('pausa',P.f!=='foco');BL.style.setProperty('--p',pr.toFixed(4));
 const h=oc?'<span class="pm-ic" aria-hidden="true">🍅</span>':`<span class="pm-ic" aria-hidden="true">${f.ic}</span><span class="pm-t">${t}</span>`;
 if(h!==ultH){const larg=BL.offsetWidth;BL.innerHTML=h;ultH=h;if(!presa&&!BL.hidden&&BL.offsetWidth!==larg)poe(BL,{x:parseFloat(BL.style.left)||0,y:parseFloat(BL.style.top)||0},padraoBolha)}
 BL.setAttribute('aria-label',oc?'Abrir o pomodoro':`Abrir o pomodoro: ${f.n}${P.run?'':', parado'}, faltam ${t}`);
 const tb=base();document.title=P.run?`${f.ic} ${t} · ${tb}`:tb;
 if(box)atualizaBox(r,pr)}

/* ---------- painel (cheio ou pequeno) ---------- */
let box=null,refBolha=null;
const padraoPainel=(w,h)=>{if(MQ.matches){const t=document.getElementById('topo');return{x:(innerWidth-w)/2,y:(t?t.getBoundingClientRect().bottom:0)+8}}
 const r=refBolha;return r&&r.width?{x:r.right-w,y:r.top-h-10}:{x:innerWidth-w-24,y:innerHeight-h-24}};
function monta(){box=document.createElement('div');box.id='pomoBox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Pomodoro');
 box.innerHTML=`<div class="pm-cheio">
 <div class="pm-topo" title="Arraste para mudar de lugar"><span class="pm-grip" aria-hidden="true"></span><b>🍅 Pomodoro</b>
  <button type="button" class="pm-ib" data-a="mini" title="Diminuir" aria-label="Diminuir o pomodoro">${SV.menos}</button><button type="button" class="pm-ib" data-a="fecha" title="Fechar" aria-label="Fechar o pomodoro">${SV.x}</button></div>
 <div class="chips pm-fases" role="group" aria-label="Etapa">${Object.keys(FASE).map(f=>`<button type="button" class="chip" data-f="${f}">${FASE[f].n}</button>`).join('')}</div>
 <div class="pm-tempo" id="pmT"></div>
 <div class="meter pm-meter" aria-hidden="true"><i id="pmM"></i></div>
 <p class="pm-ciclo" id="pmC"></p>
 <div class="pm-acoes"><button type="button" class="b p pm-go" id="pmGo" data-a="go"></button><button type="button" class="b pm-ib2" data-a="zera" title="Zerar" aria-label="Zerar o tempo desta etapa">${SV.zera}</button><button type="button" class="b pm-ib2" data-a="pula" title="Pular para a próxima etapa" aria-label="Pular para a próxima etapa">${SV.pula}</button></div>
 <p class="sub pm-hoje" id="pmH"></p>
 <details class="pm-cfg"><summary>Ajustar tempos</summary>
  <div class="pm-grade">
   <label>Foco<span><input type="number" inputmode="numeric" min="1" max="120" data-c="foco"> min</span></label>
   <label>Pausa curta<span><input type="number" inputmode="numeric" min="1" max="60" data-c="curta"> min</span></label>
   <label>Pausa longa<span><input type="number" inputmode="numeric" min="1" max="90" data-c="longa"> min</span></label>
   <label>Pausa longa a cada<span><input type="number" inputmode="numeric" min="2" max="8" data-c="cada"> focos</span></label>
  </div>
  <label class="pm-ck"><input type="checkbox" data-k="auto"> Começar a próxima etapa sozinho</label>
  <label class="pm-ck"><input type="checkbox" data-k="som"> Tocar um som quando acabar</label>
  ${'wakeLock' in navigator?'<label class="pm-ck"><input type="checkbox" data-k="acesa"> Manter a tela acesa enquanto conta</label>':''}
  ${'Notification' in window?'<label class="pm-ck"><input type="checkbox" data-k="aviso"> Avisar também com o site em outra aba</label>':''}
  <p class="sub pm-nota" id="pmN"></p>
  <button type="button" class="b pm-lugar" data-a="lugar">Voltar o ícone e o painel para o lugar padrão</button>
 </details></div>
 <div class="pm-mini" title="Arraste para mudar de lugar"><span class="pm-mi-ic" id="pmMI" aria-hidden="true"></span><b class="pm-mi-t" id="pmMT"></b>
  <button type="button" class="pm-ib pm-mi-go" id="pmMG" data-a="go"></button><button type="button" class="pm-ib" data-a="cheio" title="Aumentar" aria-label="Aumentar o pomodoro">${SV.abre}</button><button type="button" class="pm-ib" data-a="fecha" title="Fechar" aria-label="Fechar o pomodoro">${SV.x}</button>
  <i class="pm-mi-bar" id="pmMB" aria-hidden="true"></i></div>`;
 document.body.appendChild(box);preencheCfg();
 box.addEventListener('click',clicaBox);box.addEventListener('change',mudaCfg);
 box.querySelector('.pm-cfg').addEventListener('toggle',()=>poe(box,U.p,padraoPainel));
 const solta=p=>{U.p=p;guardaU()};arrastavel(box,box.querySelector('.pm-topo'),solta);arrastavel(box,box.querySelector('.pm-mini'),solta)}
function preencheCfg(){if(!box)return;box.querySelectorAll('[data-c]').forEach(i=>{if(document.activeElement!==i)i.value=P.cfg[i.dataset.c]});box.querySelectorAll('[data-k]').forEach(i=>{i.checked=!!P.cfg[i.dataset.k]})}
/* mostra o que estava aberto: o painel (cheio ou pequeno) ou só o ícone */
function mostra(){if(U.aberto){if(!box)monta();box.classList.toggle('mini',U.modo==='mini');lugarBL();BL.hidden=!presa;atualiza();poe(box,U.p,padraoPainel)}
 else{if(box){box.remove();box=null}BL.hidden=false;atualiza();lugarBL()}}
function abre(m){refBolha=BL.hidden?null:BL.getBoundingClientRect();fechaAviso();U.aberto=true;U.modo=m||'cheio';guardaU();mostra();
 const g=box&&box.querySelector(U.modo==='mini'?'#pmMG':'#pmGo');if(g)g.focus({preventScroll:true})}
function fecha(){U.aberto=false;guardaU();mostra();BL.focus({preventScroll:true})}
function modo(m){U.modo=m;guardaU();box.classList.toggle('mini',m==='mini');atualiza();poe(box,U.p,padraoPainel);
 const g=box.querySelector(m==='mini'?'#pmMG':'#pmGo');if(g)g.focus({preventScroll:true})}
function atualizaBox(r,pr){const $=id=>box.querySelector('#'+id),cada=P.cfg.cada,t=mmss(r),f=FASE[P.f];
 box.classList.toggle('pausa',P.f!=='foco');box.classList.toggle('roda',P.run);
 $('pmT').textContent=t;$('pmM').style.width=(pr*100).toFixed(2)+'%';
 box.querySelectorAll('.pm-fases .chip').forEach(c=>{const on=c.dataset.f===P.f;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on?'true':'false')});
 $('pmGo').innerHTML=P.run?`${SV.pausa}<span>Pausar</span>`:`${SV.play}<span>${P.resta<P.tot?'Continuar':'Começar'}</span>`;
 const feitos=P.f==='longa'?cada:P.n%cada,rot=P.f==='foco'?`Foco ${feitos+1} de ${cada}`:f.n;
 $('pmC').innerHTML=`<span>${rot}${!P.run&&P.resta<P.tot?' · parado':''}</span><span class="pm-dots" role="img" aria-label="${feitos} de ${cada} focos até a pausa longa">${Array.from({length:cada},(_,i)=>`<i class="${i<feitos?'on':''}"></i>`).join('')}</span>`;
 $('pmH').textContent=P.hn||P.hs>=60?`Hoje: ${P.hn} ${P.hn===1?'foco completo':'focos completos'} · ${hm(P.hs)} de foco`:'Nenhum foco hoje ainda.';
 $('pmMI').textContent=f.ic;$('pmMT').textContent=t;$('pmMB').style.width=(pr*100).toFixed(2)+'%';
 const mg=$('pmMG'),ml=P.run?'Pausar':(P.resta<P.tot?'Continuar':'Começar');mg.innerHTML=P.run?SV.pausa:SV.play;mg.setAttribute('aria-label',ml);mg.title=ml}
function clicaBox(e){const a=e.target.closest('[data-a],[data-f]');if(!a)return;
 if(a.dataset.f){escolhe(a.dataset.f);return}
 const x=a.dataset.a;if(x==='fecha')fecha();else if(x==='mini')modo('mini');else if(x==='cheio')modo('cheio');
 else if(x==='go')P.run?pausa():comeca();else if(x==='zera')zera();else if(x==='pula')pula();
 else if(x==='lugar'){delete U.b;delete U.p;guardaU();refBolha=null;poe(box,null,padraoPainel);nota('Pronto: o ícone e o painel voltaram para o lugar padrão.')}}
const nota=t=>{const n=box&&box.querySelector('#pmN');if(n)n.textContent=t};
function mudaCfg(e){const i=e.target;
 if(i.dataset.c){const k=i.dataset.c,[a,b]=LIM[k],v=Math.min(b,Math.max(a,Math.round(+i.value||P.cfg[k])));i.value=v;P.cfg[k]=v;
  /* a etapa que ainda nem começou já passa a usar o tempo novo */
  if(k===P.f&&!P.run&&P.resta>=P.tot)P.tot=P.resta=v*60;guardaCfg();atualiza();return}
 if(!i.dataset.k)return;const k=i.dataset.k;P.cfg[k]=i.checked;nota('');
 if(k==='aviso'&&i.checked&&Notification.permission!=='granted'){
  Notification.requestPermission().then(p=>{if(p==='granted')return;P.cfg.aviso=false;guardaCfg();const c=box&&box.querySelector('[data-k=aviso]');if(c)c.checked=false;
   nota('O navegador não deixou o site mandar avisos. Dá para liberar nas configurações do navegador.')}).catch(()=>{})}
 if(k==='acesa')P.cfg.acesa?acende():apaga();
 if(k==='som'&&i.checked)som0();
 guardaCfg()}

/* ---------- aviso quando uma etapa acaba (com o painel fechado) ---------- */
let AV=null;
function aviso(txt,nx){fechaAviso();AV=document.createElement('div');AV.id='pomoAviso';if(nx!=='foco')AV.className='pausa';
 AV.innerHTML=`<p>${nx==='foco'?'☕':'🍅'} ${txt}</p><div class="pm-av-b">${P.run?'':`<button type="button" class="b p" data-a="go">${nx==='foco'?'Começar foco':'Começar pausa'}</button>`}<button type="button" class="b" data-a="x">Fechar</button></div>`;
 AV.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;e.stopPropagation();if(a.dataset.a==='go')comeca();fechaAviso()});
 document.body.appendChild(AV);posAviso()}
function fechaAviso(){if(AV){AV.remove();AV=null}}
function posAviso(){if(!AV)return;if(MQ.matches){const t=document.getElementById('topo');AV.style.top=Math.round(Math.max(0,t?t.getBoundingClientRect().bottom:0)+6)+'px'}else AV.style.top=''}

/* ---------- visual ---------- */
const st=document.createElement('style');st.id='pomoCss';st.textContent=`
#pomoBolha{position:fixed;z-index:210;left:0;top:0;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:52px;min-width:52px;padding:0;margin:0;border-radius:26px;
 border:1px solid rgba(255,255,255,.2);color:#fff;font:700 16px/1 var(--ui);font-variant-numeric:tabular-nums;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;
 background:linear-gradient(90deg,var(--pm-c) calc(var(--p,0)*100%),transparent 0),var(--side);box-shadow:0 8px 22px rgba(0,0,0,.28),0 2px 6px rgba(0,0,0,.14);--pm-c:rgba(245,196,49,.34)}
#pomoBolha[hidden]{display:none}
#pomoBolha.presa{position:static;height:36px;min-width:36px;border-radius:18px;gap:5px;font-size:14px;box-shadow:none;cursor:pointer;background:linear-gradient(90deg,var(--pm-c) calc(var(--p,0)*100%),transparent 0),rgba(255,255,255,.08)}
#pomoBolha.presa .pm-ic{font-size:17px}#pomoBolha.presa.ativo{padding:0 11px 0 9px}#pomoBolha.presa.ativo .pm-ic{font-size:15px}
#pomoBolha.pausa{--pm-c:rgba(90,207,140,.32)}
#pomoBolha.ativo{padding:0 16px 0 13px}
#pomoBolha .pm-ic{font-size:23px;line-height:1}
#pomoBolha.ativo .pm-ic{font-size:18px}
#pomoBolha.ativo:not(.roda) .pm-t{opacity:.72}
#pomoBolha:focus-visible{outline:2px solid var(--ipe);outline-offset:3px}
.pm-arrasta{cursor:grabbing!important;opacity:.94}
#pomoBox{position:fixed;z-index:211;left:0;top:0;width:min(350px,calc(100vw - 16px));max-height:calc(100vh - 16px);overflow:auto;margin:0;
 background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:0 16px 14px;box-shadow:0 18px 44px rgba(0,0,0,.3)}
#pomoBox.mini{width:auto;padding:0;overflow:hidden;border-radius:16px}
#pomoBox.mini .pm-cheio,#pomoBox:not(.mini) .pm-mini{display:none}
#pomoBox .pm-topo{position:relative;display:flex;align-items:center;gap:2px;margin:0 -8px 8px -4px;padding:16px 0 2px 4px;font-size:16px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
#pomoBox .pm-topo b{flex:1;min-width:0}
#pomoBox .pm-grip{position:absolute;left:50%;top:6px;width:38px;height:4px;margin-left:-19px;border-radius:2px;background:var(--line)}
#pomoBox .pm-ib{display:inline-grid;place-items:center;width:40px;height:40px;flex:none;padding:0;border:0;border-radius:12px;background:none;color:var(--mut);cursor:pointer}
#pomoBox .pm-ib:hover{background:var(--hov);color:var(--ink)}
#pomoBox .pm-ib svg,#pomoBox .pm-ib2 svg{width:18px;height:18px;display:block}
#pomoBox .pm-fases .chip{min-height:36px}
#pomoBox .pm-tempo{font:760 64px/1 var(--ui);font-stretch:112%;letter-spacing:-.02em;text-align:center;margin:20px 0 14px;font-variant-numeric:tabular-nums}
#pomoBox .pm-meter i{transition:width 1s linear}
#pomoBox.pausa .pm-meter i{background:var(--ok)}
#pomoBox .pm-ciclo{display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 14px;font-size:14px;color:var(--mut)}
#pomoBox .pm-dots{display:inline-flex;gap:5px}
#pomoBox .pm-dots i{width:9px;height:9px;border-radius:50%;border:1.5px solid var(--acc)}
#pomoBox .pm-dots i.on{background:var(--acc)}
#pomoBox .pm-acoes{display:flex;gap:8px}
#pomoBox .pm-acoes .b{min-height:48px;font-size:16px;cursor:pointer}
#pomoBox .pm-acoes .pm-go{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:700}
#pomoBox .pm-acoes .pm-go svg{width:18px;height:18px;flex:none}
#pomoBox .pm-ib2{width:54px;flex:none;display:inline-grid;place-items:center;padding:0}
#pomoBox .pm-hoje{text-align:center;margin:12px 0 2px;max-width:none}
#pomoBox .pm-cfg{margin-top:10px;border-top:1px solid var(--line);padding-top:6px}
#pomoBox .pm-cfg summary{cursor:pointer;font-weight:600;font-size:14.5px;padding:8px 0;color:var(--ink)}
#pomoBox .pm-grade{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin:6px 0 10px}
#pomoBox .pm-grade label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--mut)}
#pomoBox .pm-grade span{display:flex;align-items:center;gap:6px;color:var(--ink);font-size:14px}
#pomoBox .pm-grade input{width:66px;min-height:40px;padding:6px 8px;text-align:center}
#pomoBox .pm-ck{display:flex;align-items:center;gap:9px;font-size:14px;min-height:38px;cursor:pointer}
#pomoBox .pm-ck input{width:18px;height:18px;flex:none;accent-color:var(--acc)}
#pomoBox .pm-nota{margin:6px 0 0}#pomoBox .pm-nota:empty{display:none}
#pomoBox .pm-lugar{width:100%;min-height:42px;margin-top:10px;font-size:14px;cursor:pointer}
#pomoBox .pm-mini{position:relative;display:flex;align-items:center;gap:2px;padding:6px 6px 9px 12px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
#pomoBox .pm-mi-ic{font-size:18px;line-height:1}
#pomoBox .pm-mi-t{font:760 22px/1 var(--ui);font-stretch:108%;min-width:64px;margin:0 6px 0 6px;font-variant-numeric:tabular-nums}
#pomoBox .pm-mi-go{background:var(--acc);color:var(--onacc)}
#pomoBox .pm-mi-go:hover{background:var(--accd);color:var(--onacc)}
#pomoBox .pm-mi-bar{position:absolute;left:0;bottom:0;height:3px;width:0;background:var(--acc)}
#pomoBox.pausa .pm-mi-bar,#pomoBox.pausa .pm-mi-go{background:var(--ok)}
#pomoAviso{position:fixed;z-index:212;left:10px;right:10px;margin-left:auto;max-width:400px;display:flex;flex-direction:column;gap:10px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-left:4px solid var(--ipe);border-radius:16px;padding:12px 14px;box-shadow:0 14px 34px rgba(0,0,0,.25)}
#pomoAviso.pausa{border-left-color:var(--ok)}
#pomoAviso p{margin:0;font-size:15px;line-height:1.45}
#pomoAviso .pm-av-b{display:flex;gap:8px;justify-content:flex-end}
#pomoAviso .b{min-height:42px;cursor:pointer}
@media(min-width:761px){#pomoAviso{left:auto;right:24px;top:16px;width:360px}}
@media(prefers-reduced-motion:reduce){#pomoBox .pm-meter i{transition:none}}`;
document.head.appendChild(st);

/* ---------- liga tudo ---------- */
P=le();
/* primeira vez com o relógio sincronizado: o que este aparelho tem vai para o progresso */
{const s0=doS();if(!s0||(!s0.st&&P.st)||(!s0.c&&JSON.stringify(P.cfg)!==JSON.stringify(limpa({}))))publica()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box&&U.modo!=='mini'&&box.contains(document.activeElement))fecha()});
addEventListener('resize',()=>{if(box)poe(box,U.p,padraoPainel);if(!BL.hidden||presa)lugarBL();posAviso()});
/* o progresso pode ter chegado de outro aparelho (salvamento online): confere as opções */
const r0=window.render;if(typeof r0==='function')window.render=function(){const x=r0.apply(this,arguments);try{puxa()}catch(e){}return x};
/* outra aba mexeu no pomodoro */
addEventListener('storage',e=>{if(e.key===K){P=le();P.run?acende():apaga();muda();preencheCfg()}
 else if(e.key===KU){try{U=JSON.parse(e.newValue||'{}')||{}}catch(x){U={}}mostra()}});
/* voltou para o site (celular desbloqueado, outra aba): confere se a etapa acabou enquanto isso */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;puxa();if(P.run&&resta()<=0)termina();else{atualiza();if(P.run)acende()}});
mostra();
if(P.run&&resta()<=0)termina();else{muda();if(P.run)acende()}
})();
}catch(e){__falha('pomodoro',e)}

try{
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
}catch(e){__falha('pip',e)}

try{
/* Datas comemorativas: cada tema aparece só no próprio dia (relógio do aparelho) e some à meia-noite.
   FIXAS: 'dia/mês|nome|o que cai na tela'. MOVEIS: datas que mudam de ano para ano.
   Os enfeites não recebem clique e somem durante vídeo, simulado e rodada de questões. */
(function(){
const FIXAS=`1/1|Ano-Novo|🎆✨🥂
4/1|Dia Mundial do Braille|⠃⠗⠁⠊
6/1|Dia de Reis|👑⭐🎁
7/1|Dia do Leitor|📖📚
15/1|Dia do Compositor|🎼🎵
16/1|Dia da Comida Picante|🌶️🔥
20/1|Dia Mundial do Queijo|🧀
25/1|Dia da Bossa Nova|🎸🌊🎵
28/1|Dia do Lego|🟥🟦🟨🟩
30/1|Dia Mundial do Croissant|🥐
31/1|Dia da Zebra|🦓
1/2|Dia do Tomate|🍅
2/2|Dia da Marmota|🐹🌱
3/2|Dia de Alimentar os Pássaros|🐦🌾
5/2|Dia Mundial da Nutella|🍫🌰
7/2|Dia do Fettuccine Alfredo|🍝
9/2|Dia da Língua Grega|αβγδλπσω
14/2|Dia de São Valentim|💘🌹
15/2|Dia do Hipopótamo|🦛💧
17/2|Dia Mundial do Gato|🐱🐾🧶
19/2|Dia Mundial da Baleia|🐋💧
20/2|Dia do Muffin|🧁
21/2|Dia da Língua Materna|💬🗣️
26/2|Dia do Pistache|🥜💚
27/2|Dia do Urso Polar|🐻‍❄️❄️
2/3|Dia do Gato Resgatado|🐈🧡
3/3|Dia da Vida Selvagem|🦁🌿🦒
5/3|Dia da Música Clássica|🎻🎼
6/3|Dia do Biscoito Recheado|🍪🥛
7/3|Dia do Paleontólogo|🦕🦖🦴
8/3|Dia da Mulher|🌷💜
9/3|Dia da Almôndega|🍝🍅
10/3|Dia do Mario|🍄⭐
11/3|Dia Mundial da Pipoca|🍿
13/3|Dia da Torta de Coco|🥥🥧
14/3|Dia do Pi|π314159
16/3|Dia Mundial do Panda|🐼🎋
20/3|Dia Mundial do Sapo|🐸🌿
21/3|Dia do Pão Francês|🥖
22/3|Dia Mundial da Água|💧🌊
29/3|Dia Mundial do Piano|🎹🎵
1/4|Dia da Mentira|🤥🃏
2/4|Dia do Livro Infantil|📚🧸
4/4|Dia dos Animais de Rua|🐶🐱🧡
8/4|Dia da Astronomia|🔭🪐⭐
11/4|Dia da Escola de Samba|🥁🪘🎭
12/4|Dia do Voo Espacial|🚀⭐🌍
14/4|Dia Mundial do Café|☕
19/4|Dia dos Povos Indígenas|🌿🍃🦜
20/4|Dia do Diplomata|🕊️🌐🤝
21/4|Tiradentes|📜🕯️
22/4|Dia da Terra|🌎🌱
23/4|Dia Mundial do Livro|📚📖🌹
24/4|Dia do Churrasco|🥩🔥
25/4|Dia do Pinguim|🐧❄️
28/4|Dia do Cão-Guia|🦮💛
30/4|Dia do Jazz|🎷🎺🎵
1/5|Dia do Trabalho|🛠️👷
2/5|Dia Mundial do Atum|🐟🌊
4/5|Dia de Star Wars|🌌⭐🚀
5/5|Dia da Língua Portuguesa|ãçéõâàêí
6/5|Dia do Acordeon|🪗🎵
8/5|Dia das Aves Migratórias|🕊️🦆
11/5|Dia do Reggae|💚💛❤️🎵
13/5|Dia do Homus|🧆🫓
17/5|Dia da Pastelaria|🥐🍰
20/5|Dia Mundial das Abelhas|🐝🌼🍯
21/5|Dia do Chá|🍵🫖
23/5|Dia da Tartaruga|🐢🌿
24/5|Dia do Milho|🌽
26/5|Dia Mundial da Lontra|🦦💧
28/5|Dia do Hambúrguer|🍔🍟
30/5|Dia da Batata Frita|🍟
31/5|Dia do Papagaio|🦜🌴
1/6|Dia Mundial do Leite|🥛🐄
5/6|Dia do Meio Ambiente|🌳🍃
6/6|Dia da Língua Russa|ЖДЯФШЮИ
8/6|Dia dos Oceanos|🐠🐙🌊
12/6|Dia dos Namorados|💕🌹
16/6|Dia da Tartaruga Marinha|🐢🌊
18/6|Dia do Químico|🧪⚗️
21/6|Dia da Girafa|🦒🌿
24/6|São João|🌽🔥🎈
30/6|Dia do Asteroide|☄️⭐
1/7|Dia das Bibliotecas|📚
4/7|Independência dos Estados Unidos|🎆🗽
7/7|Dia Mundial do Chocolate|🍫
8/7|Dia da Ciência|🔬🧬
10/7|Dia da Pizza|🍕
11/7|Dia Mundial do Cavalo|🐎
12/7|Dia do Funk|🎤🔊
13/7|Dia Mundial do Rock|🎸🤘⚡
14/7|Dia do Tubarão|🦈🌊
16/7|Dia Mundial da Cobra|🐍🌿
17/7|Dia Mundial do Emoji|😀😎🤩🥳😂
20/7|Dia da Lua|🌙🚀⭐
21/7|Dia da Comida Não Saudável|🍩🍔🍟
22/7|Dia da Manga|🥭
24/7|Dia da Tequila|🌵🍋
26/7|Dia dos Avós|👵👴💛
28/7|Dia da Conservação da Natureza|🌳🦋
29/7|Dia do Tigre|🐅🌿
2/8|Dia do Livro de Colorir|🖍️🎨
4/8|Dia do Cookie|🍪
8/8|Dia Internacional do Gato|🐈🐾
9/8|Dia Internacional dos Povos Indígenas|🌿🍃
10/8|Dia Mundial do Leão|🦁
12/8|Dia Mundial do Elefante|🐘🌿
13/8|Dia do Lobo|🐺🌕
14/8|Dia do Lagarto|🦎🌵
15/8|Dia da Abelha|🐝🍯
17/8|Dia do Pão de Queijo|🧀☕
19/8|Dia do Orangotango|🦧🍃
22/8|Dia do Folclore|🌪️🧜‍♀️🐬🌕
26/8|Dia Mundial do Cachorro|🐶🦴🐾
29/8|Dia do Gamer|🎮🕹️👾
30/8|Dia do Tubarão-Baleia|🐋🌊
4/9|Dia da Sobremesa Extra|🍰🍮🍨
5/9|Dia da Amazônia|🌳🦜🐆
7/9|Independência do Brasil|💚💛
9/9|Dia do Cachorro-Quente|🌭
11/9|Dia do Cerrado|🌾🌻🐜
13/9|Dia do Programador|💻01{}
14/9|Dia da Capivara|🌿💧🍊
17/9|Dia da Música Country|🤠🎸
18/9|Dia dos Símbolos Nacionais|💚💛
19/9|Dia de Falar como um Pirata|🏴‍☠️🦜💰
21/9|Dia da Árvore|🌳🍃
22/9|Dia da Banana|🍌
23/9|Dia do Sorvete|🍦🍨
24/9|Dia do Gorila|🦍🍃
25/9|Dia do Coelho|🐇🥕
26/9|Dia Mundial dos Rios|🏞️💧
30/9|Dia do Tradutor|🌐💬📝
1/10|Dia Internacional do Café|☕
3/10|Dia das Abelhas|🐝🌼
4/10|Dia dos Animais|🐶🐱🐰🐾
5/10|Dia da Ave|🦜🦉
7/10|Dia do Compositor Brasileiro|🎼💛
12/10|Dia das Crianças|🎈🪁🧸
13/10|Dia do Ursinho de Pelúcia|🧸
14/10|Dia do Meteorologista|⛅🌧️⚡
16/10|Dia Mundial do Pão|🍞🥖
17/10|Dia da MPB|🎶🎸
20/10|Dia do Poeta|✒️📜
21/10|Dia da Maçã|🍎🍏
22/10|Dia do Caps Lock|ABCDEFG
23/10|Dia do Leopardo-das-Neves|🐆❄️
24/10|Dia das Nações Unidas|🕊️🌐
25/10|Dia do Macarrão|🍝
31/10|Halloween|🎃🦇👻
1/11|Dia Mundial do Veganismo|🥦🥕🥑
4/11|Dia do Inventor|💡⚙️
5/11|Dia do Cinema|🎬🍿
6/11|Dia do Riso|😂🤣
11/11|Dia do Origami|🦢📄
12/11|Dia do Hip Hop|🎤🎧
13/11|Dia da Gentileza|💛🤝
15/11|Proclamação da República|💚💛
17/11|Dia da Criatividade|🎨💡
19/11|Dia da Bandeira|💚💛
20/11|Dia da Consciência Negra|✊🏿💛
21/11|Dia da Televisão|📺
22/11|Dia do Músico|🎸🎹🥁
28/11|Dia do Planeta Vermelho|🪐🔴🚀
29/11|Dia da Onça-Pintada|🐆🌿
2/12|Dia do Samba|🪘🥁🎶
4/12|Dia do Guepardo|🐆💨
8/12|Dia do Viajante do Tempo|⏳🕰️🌀
10/12|Dia do Palhaço|🤡🎈
11/12|Dia do Tango|💃🌹
13/12|Dia do Forró|🪗🌵
14/12|Dia Mundial do Macaco|🐒🍌🐵
17/12|Dia do Suéter Feio|🧶🧦
18/12|Dia da Língua Árabe|ضصقعغفش
19/12|Dia do Muffin de Aveia|🧁🌾
21/12|Início do Verão|☀️🏖️🍉
22/12|Dia da Troca de Biscoitos|🍪
25/12|Natal|
27/12|Dia das Sobras|🍲🥡
29/12|Dia do Violoncelo|🎻🎶
31/12|Réveillon|🎆🥂✨`;
const F={};for(const l of FIXAS.split('\n')){const[d,n,e]=l.split('|');F[d]={n,e}}
const pascoa=Y=>{const q=(x,y)=>Math.floor(x/y),a=Y%19,b=q(Y,100),c=Y%100,g=q(b-q(b+8,25)+1,3),h=(19*a+b-q(b,4)-g+15)%30,l=(32+2*(b%4)+2*q(c,4)-h-c%4)%7,m=q(a+11*h+22*l,451),s=h+l-7*m+114;return new Date(Y,q(s,31)-1,s%31+1)};
const nesimo=(a,m,sem,n)=>{const p=new Date(a,m,1).getDay();return new Date(a,m,1+(sem-p+7)%7+(n-1)*7)};
const mais=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),ch=d=>d.getDate()+'/'+(d.getMonth()+1);
function festa(d){const a=d.getFullYear(),p=pascoa(a),M=[[mais(p,-47),'Carnaval','🎭🎉🪅'],[p,'Páscoa','🥚🐰🌷'],[nesimo(a,4,0,2),'Dia das Mães','💐💗'],[nesimo(a,7,0,2),'Dia dos Pais','👔💙'],[nesimo(a,10,4,4),'Dia de Ação de Graças','🦃🍂🥧']],k=ch(d);
 for(const[x,n,e]of M)if(ch(x)===k)return{n,e};return F[k]||null}
window.__festa=d=>festa(d||new Date());

/* ---------- enfeites desenhados ---------- */
const C=['#e23b3b','#f2b705','#2fa35a','#2f7fd6','#d653a5'];
const teia='<svg class="ft-c" viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="1.6">'+[0,18,36,54,72,90].map(g=>{const r=g*Math.PI/180;return`<path d="M0 0L${(195*Math.cos(r)).toFixed(1)} ${(195*Math.sin(r)).toFixed(1)}"/>`}).join('')+[40,75,112,150,186].map(R=>'<path d="M'+[0,18,36,54,72,90].map((g,i)=>{const r=g*Math.PI/180,q=(g-9)*Math.PI/180;return(i?`Q${(R*.86*Math.cos(q)).toFixed(1)} ${(R*.86*Math.sin(q)).toFixed(1)} `:'')+(R*Math.cos(r)).toFixed(1)+' '+(R*Math.sin(r)).toFixed(1)}).join('')+'"/>').join('')+'</g></svg>';
const faixa=(cls,w,h,c)=>`<svg class="ft-f ${cls}" width="100%" height="${h}"><defs><pattern id="ftP" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${c}</pattern></defs><rect width="100%" height="${h}" fill="url(#ftP)"/></svg>`;
const luzes=()=>faixa('ft-luz',200,34,'<path d="M0 4Q100 24 200 4" fill="none" stroke="#2c6b45" stroke-width="2"/>'+C.map((c,i)=>{const x=20+i*40,t=x/200,y=4+40*t*(1-t);return`<g class="ft-l${i%2}"><ellipse cx="${x}" cy="${y+9}" rx="5" ry="7.5" fill="${c}"/><rect x="${x-3}" y="${y-1}" width="6" height="4" fill="#2c6b45"/></g>`}).join(''));
const bandeiras=()=>faixa('',200,38,'<path d="M0 3Q100 15 200 3" fill="none" stroke="#8a6a3a" stroke-width="1.6"/>'+C.map((c,i)=>{const x=6+i*40,y=5+24*((x+14)/200)*(1-(x+14)/200);return`<path d="M${x} ${y}h28v26l-14-9l-14 9z" fill="${c}"/>`}).join(''));
const grafismo=()=>faixa('',48,22,'<rect width="48" height="22" fill="#a5281b"/><path d="M0 11L12 2L24 11L36 2L48 11L36 20L24 11L12 20Z" fill="#16100c"/><path d="M6 11L12 6.5L18 11L12 15.5ZM30 11L36 6.5L42 11L36 15.5Z" fill="#f0dcae"/>');
const ovo=(x,c,d,t)=>`<g transform="translate(${x} 4)"><path d="M17 0C27 0 34 15 34 26A17 17 0 0 1 0 26C0 15 7 0 17 0Z" fill="${c}"/>${t?`<path d="M1 20l5.500 5 5.500-5 5.500 5 5.500-5 5.500 5 4.500-4" fill="none" stroke="${d}" stroke-width="3"/>`:`<circle cx="11" cy="16" r="3" fill="${d}"/><circle cx="23" cy="20" r="3.600" fill="${d}"/><circle cx="13" cy="30" r="3.600" fill="${d}"/>`}</g>`;
const ovos=()=>faixa('ft-baixo',230,50,[['#f7a8c4','#fff',1],['#8ed1f0','#f2b705',0],['#f6d860','#e2578c',1],['#b7a0ea','#fff',0],['#8fd6a0','#f7f3c8',1]].map(([c,d,t],i)=>ovo(6+i*46,c,d,t)).join(''));
const ENF={'Natal':luzes,'Halloween':()=>teia+teia.replace('ft-c','ft-c ft-d'),'São João':bandeiras,'Páscoa':ovos,'Dia dos Povos Indígenas':grafismo,'Dia Internacional dos Povos Indígenas':grafismo};
const CORES={'Carnaval':C,'Ano-Novo':['#f2b705','#ffe08a','#c9d3d8'],'Réveillon':['#f2b705','#ffe08a','#c9d3d8'],'Independência do Brasil':['#16924a','#f2c705','#2453a8'],'Proclamação da República':['#16924a','#f2c705','#2453a8'],'Dia da Bandeira':['#16924a','#f2c705','#2453a8'],'Dia dos Símbolos Nacionais':['#16924a','#f2c705','#2453a8']};

/* ---------- o que cai ---------- */
const partes=t=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('pt',{granularity:'grapheme'}).segment(t)].map(s=>s.segment):[...t].filter(c=>!/[\uFE0F\u200D]/.test(c));
const ac=(a,b)=>a+Math.random()*(b-a);
function cai(f,larg){const g=larg>760?1.8:1,L=[],um=(cls,tx,css)=>{const t=ac(11,22);L.push(`<b class="${cls}" style="left:${ac(0,98).toFixed(1)}%;--v:${ac(-50,50).toFixed(0)}px;animation-duration:${t.toFixed(1)}s;animation-delay:-${ac(0,t).toFixed(1)}s;--y:${ac(5,90).toFixed(0)}vh;${css}">${tx}</b>`)};
 if(f.n==='Natal')for(let i=0;i<34*g;i++){const s=ac(4,10).toFixed(1);um('ft-n','',`width:${s}px;height:${s}px;opacity:${ac(.55,1).toFixed(2)}`)}
 const cor=CORES[f.n];if(cor)for(let i=0;i<20*g;i++)um('ft-p','',`background:${cor[i%cor.length]}`);
 const P=partes(f.e);if(P.length)for(let i=0;i<(cor?5:10)*g;i++)um('ft-e',P[i%P.length],`font-size:${ac(17,28).toFixed(0)}px`);
 return L.join('')}

const st=document.createElement('style');st.textContent=`
#festa{position:fixed;inset:0;z-index:55;overflow:hidden;pointer-events:none;contain:strict;user-select:none;-webkit-user-select:none}
#festa b{position:absolute;top:0;font-weight:700;line-height:1;color:var(--acc);will-change:transform;animation:ftCai linear infinite}
@keyframes ftCai{0%{transform:translate3d(0,-8vh,0) rotate(-12deg)}50%{transform:translate3d(var(--v),50vh,0) rotate(14deg)}100%{transform:translate3d(0,108vh,0) rotate(-12deg)}}
#festa .ft-e{opacity:.8}#festa .ft-n{border-radius:50%;background:#fff;box-shadow:0 0 0 1px rgba(80,130,165,.4),0 0 5px rgba(120,170,205,.6)}#festa .ft-p{width:7px;height:12px;border-radius:2px;opacity:.85}
#festa .ft-f{position:absolute;left:0;top:0;display:block}#festa .ft-baixo{top:auto;bottom:0}
#festa .ft-c{position:absolute;left:0;top:0;width:min(30vw,210px);color:var(--ink);opacity:.5}#festa .ft-d{left:auto;right:0;transform:scaleX(-1)}
#festa .ft-l0{animation:ftLuz 2.4s ease-in-out infinite}#festa .ft-l1{animation:ftLuz 2.4s ease-in-out -1.2s infinite}@keyframes ftLuz{50%{opacity:.4}}
body:has(#salaFr,#ytPlayer,#app video,#tm,.dz-q,#rsc) #festa,body.digitando #festa{display:none}
@media(max-width:760px){#festa{top:calc(64px + env(safe-area-inset-top));bottom:calc(84px + env(safe-area-inset-bottom))}}
@media(prefers-reduced-motion:reduce){#festa b{animation:none;transform:translateY(var(--y))}#festa .ft-l0,#festa .ft-l1{animation:none}}
@media print{#festa{display:none}}`;document.head.appendChild(st);

let dia='',el=null;
function lado(){if(!el)return;const s=document.getElementById('side'),r=s&&innerWidth>760?s.getBoundingClientRect():null;el.style.left=r&&r.left>=0&&r.width<innerWidth/2?r.right+'px':'0'}
function monta(){const h=new Date(),k=h.toDateString();if(k===dia)return;const virou=!!dia;dia=k;if(el){el.remove();el=null}
 const f=festa(h);if(f){el=document.createElement('div');el.id='festa';el.setAttribute('aria-hidden','true');el.innerHTML=(ENF[f.n]?ENF[f.n]():'')+cai(f,innerWidth);document.body.appendChild(el);lado()}
 if(virou){window.__rev=(window.__rev||0)+1;window.__confereTela&&__confereTela()}}
monta();setInterval(monta,15000);document.addEventListener('visibilitychange',monta);addEventListener('resize',lado);addEventListener('load',lado);
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);lado();return o};
})();
}catch(e){__falha('festas',e)}

try{
/* Painel: a próxima aula da prova que vem aí, as horas de hoje e da semana, o andamento por matéria e o treino do CACD */
(function(){
/* prova em contagem: quando a data passa, o Painel volta sozinho a mostrar só o CACD */
const PROVA={re:/\bSLMB\s*·\s*/,nome:'São Luís de Montes Belos',data:'2027-01-24'};
const E=s=>esc(String(s==null?'':s)),pl=(n,s,p)=>n+' '+(n===1?s:p);
const dia0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const faltam=()=>Math.round((new Date(PROVA.data+'T00:00:00')-dia0())/864e5);
const relog=t=>{t=Math.floor(t);const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=String(t%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+s:m+':'+s};
const vista=a=>window.__aulaVista&&__aulaVista(a.u),fora=a=>window.__aulaOculta&&__aulaOculta(__aulaK(a.u));
const reg=a=>window.__vtRec?__vtRec(__aulaK(a.u)):null;
const curto=n=>String(n).replace(/^\s*Gran\s*[—–-]\s*/i,'').replace(PROVA.re,'').replace(/^\s*20\d\d-20\d\d\s*·\s*/,'').replace(/^INICIANTES\s*-\s*/i,'');
function dados(){const AI=window.__privOk&&window.__aulaK?(window.AULAS_INST||[]):[],n=faltam(),hoje=dstr(new Date()),R={mats:[],tot:0,vistas:0,hoje:0,prox:null,outra:null,dias:n};
 let and=null,pri=null;
 AI.forEach((c,ci)=>{const da=n>=0&&PROVA.re.test(c.nome),m={ci,n:curto(c.nome),t:0,v:0};
  c.aulas.forEach((a,ai)=>{if(!a.u||fora(a))return;const v=vista(a),r=reg(a),x={c,a,ci,ai,r};
   if(da){m.t++;if(v){m.v++;if(r&&r.ts&&dstr(r.ts)===hoje)R.hoje++}else{if(!pri)pri=x;if(r&&r.t>=60&&(!and||r.ts>and.r.ts))and=x}}
   else if(!v&&r&&r.t>=60&&(!R.outra||r.ts>R.outra.r.ts))R.outra=x});
  if(da&&m.t){R.mats.push(m);R.tot+=m.t;R.vistas+=m.v}});
 R.prox=and||pri;if(!R.prox){R.prox=R.outra;R.outra=null}
 return R}
const botao=(x,cls)=>{const g=!/youtu\.?be/.test(x.a.u),c=x.r&&x.r.t>=60;return`<button type="button" class="b ${cls}" onclick="__salaIr(${x.ci},${x.ai})">▶ ${c?'Continuar em '+relog(x.r.t):'Assistir aula '+E(x.a.n)}${g?' (Gran)':''}</button>`};
function pagina(){
 const f=S.fontes||{},on=Object.keys(f).filter(k=>f[k]);
 if(on.length&&!(on.length===1&&on[0]==='cacd')&&on.length<Object.keys(f).length)return inicio(); /* outra prova escolhida no menu: painel dela */
 const D=dados(),x=D.prox,[foco,porq]=focoDoDia(),st=stats(Q),resp=Object.keys(S.resp).length,er=window.__errosN?__errosN():0,fc=fcDue().length,ag=S.agenda[new Date().getDay()]||[];
 const temP=D.mats.length>0,rest=D.tot-D.vistas,ritmo=temP&&rest?Math.ceil(rest/Math.max(1,D.dias)):0;
 const data=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}),dp=PROVA.data.slice(8)+'/'+PROVA.data.slice(5,7);
 app.innerHTML=`<section class="hm-topo"><div class="hm-agora"><p class="hm-oi">Olá, Guilber! Hoje é ${data}${window.__festa&&__festa()?`, <b>${E(__festa().n)}</b>`:''}.</p>
  ${x?`<h1>${E(x.a.t)}</h1><p class="hm-de">${E(curto(x.c.nome))}, aula ${E(x.a.n)}</p>${x.r&&x.r.t>=60&&x.r.d?`<div class="meter"><i style="width:${Math.min(100,Math.round(x.r.t/x.r.d*100))}%"></i></div>`:''}
  <div class="hm-bt">${botao(x,'g')}<button type="button" class="b hm-lista" onclick="go('aulas');__aulasAbre(${x.ci})">Ver a lista</button></div>`
  :`<h1>Praticar ${E(foco)}</h1><p class="hm-de">${E(porq)}</p><div class="hm-bt"><button type="button" class="b g" onclick="go('questoes',{mat:'${foco}',st:'nao'})">Começar</button></div>`}</div>
  ${temP?`<div class="hm-conta"><b>${D.dias||'Hoje'}</b><span>${D.dias?(D.dias===1?'dia':'dias')+' para a prova':'é a prova'} de ${E(PROVA.nome)}${D.dias?', prevista para '+dp:''}</span></div>`:''}</section>
 <div class="hm-duas${temP?'':' hm-uma'}"><div class="hm-col"><i id="hmHoras" hidden></i></div>
  ${temP?`<section class="card hm-curso"><h2>São Luís: ${D.vistas} de ${D.tot} aulas</h2>
   ${ritmo?`<p class="sub">Hoje você viu <b>${D.hoje}</b>. Para terminar até a véspera, são <b>${ritmo} por dia</b>.</p>`:'<p class="sub">Você terminou todas as aulas do curso.</p>'}
   <div class="hm-mats">${D.mats.map(m=>`<button type="button" onclick="go('aulas');__aulasAbre(${m.ci})"><span>${E(m.n)}</span><em>${m.v} de ${m.t}</em><span class="meter"><i style="width:${(m.v/m.t*100).toFixed(1)}%"></i></span></button>`).join('')}</div></section>`:''}</div>
 ${ag.length?`<div class="card ag-hoje"><b>Agenda de hoje</b>${ag.map(b=>`<div class="blk ${b.ok?'done':''}"><span>${E(b.h)} · ${E(b.m)} · ${b.n} itens</span></div>`).join('')}</div>`:''}
 <section class="card hm-cacd"><div><h2>Treino do CACD: ${E(foco)}</h2><p class="sub">${E(porq)}</p></div>
  <div class="hm-bt"><button type="button" class="b p" onclick="go('questoes',{mat:'${foco}',st:'nao'})">Praticar</button><button type="button" class="b" onclick="go('simulado')">Fazer simulado</button>${er?`<button type="button" class="b" onclick="go('erros')">Rever ${pl(er,'erro','erros')}</button>`:''}${fc?`<button type="button" class="b" onclick="go('flash')">Revisar ${pl(fc,'flashcard','flashcards')}</button>`:''}</div>
  ${D.outra?`<div class="hm-outra"><span>Aula parada: <b>${E(D.outra.a.t)}</b></span>${botao(D.outra,'')}</div>`:''}</section>
 <details class="mais" open><summary>📊 Meus números e gráfico</summary><div class="grid">
  <div class="card kpi"><small>Itens respondidos</small><b>${resp}</b><small>de ${Q.length} · ${pct(resp/Q.length)} do acervo</small></div>
  <div class="card kpi"><small>Taxa de acerto</small><b>${st.tot?pct(st.taxa):'–'}</b><small>${st.c} certos · ${st.e} errados</small></div>
  <div class="card kpi"><small>Nota líquida (+1 / −0,25)</small><b>${fmt(st.nota)}</b><small>regra rigorosa (+1/−1): ${fmt(st.c-st.e)}</small></div>
  <div class="card kpi"><small>Dias seguidos</small><b>${seguidos()}</b><small>${pl(S.dias.length,'dia','dias')} de estudo no total</small></div></div>
  <div class="card" style="margin-top:14px"><b>Últimos 30 dias</b>${chartDias()}</div></details>`}
/* a semana entra dentro do cartão de horas, que é do horas.js */
function semana(){const c=document.getElementById('painelHoras');if(!c||!document.getElementById('hmHoras')||!window.__hrDias||c.querySelector('.hm-sem'))return;
 const ds=[];for(let i=6;i>=0;i--){const d=dia0();d.setDate(d.getDate()-i);ds.push(d)}
 const {meta,tot}=__hrDias(ds.map(d=>dstr(d))),mx=Math.max(meta,...tot),hm=s=>{const m=Math.round(s/60);return m<60?m+'min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'')};
 const el=document.createElement('div');el.className='hm-sem';el.setAttribute('role','img');el.setAttribute('aria-label','Horas nos últimos 7 dias: '+ds.map((d,i)=>d.toLocaleDateString('pt-BR',{weekday:'long'})+' '+hm(tot[i])).join(', '));
 el.innerHTML=ds.map((d,i)=>`<div class="${tot[i]>=meta?'ok':''}${i===6?' hoje':''}" title="${hm(tot[i])}"><em>${tot[i]>=60?hm(tot[i]):''}</em><i style="height:${Math.max(3,Math.round(tot[i]/mx*56))}px"></i><span>${i===6?'hoje':d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','')}</span></div>`).join('');
 const p=c.querySelector('.hr-p-cr,.hr-p-go');p?c.insertBefore(el,p):c.appendChild(el)}
window.EXTRA=window.EXTRA||{};EXTRA.inicio=pagina;
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);try{if(page==='inicio')semana()}catch(e){console.error(e)}return o};
const st=document.createElement('style');st.textContent=`
.hm-topo{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px 40px;align-items:center;padding:28px 30px 58px;border-radius:var(--r);background:var(--side);color:#fff}
:root[data-tema=escuro] .hm-topo{background:#0f2a33}
@media(prefers-color-scheme:dark){:root:not([data-tema=claro]) .hm-topo{background:#0f2a33}}
.hm-topo::after{content:"";position:absolute;left:0;right:0;bottom:0;height:30px;pointer-events:none;background:radial-gradient(circle at 50% 100%,transparent 12px,var(--arco) 12.8px,var(--arco) 14.4px,transparent 15.2px) 0 0/30px 15px repeat-x,linear-gradient(90deg,var(--arco) 1.6px,transparent 1.6px) 0 15px/30px 15px repeat-x}
.hm-topo p{margin:0;color:#cfe0e4}.hm-oi{font-size:14.5px}
.hm-topo h1{margin:14px 0 4px;color:#fff;font-size:30px;line-height:1.15;text-wrap:balance;overflow-wrap:anywhere}
.hm-de{font-size:15.5px}.hm-topo .meter{max-width:420px;margin-top:14px;background:rgba(255,255,255,.22)}.hm-topo .meter i{background:var(--ipe)}
.hm-bt{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.hm-bt .b{margin:0}
.hm-topo .hm-lista{background:transparent;color:#fff;border-color:rgba(255,255,255,.45)}.hm-topo .hm-lista:hover{background:rgba(255,255,255,.1)}
.hm-conta{display:flex;flex-direction:column;align-items:flex-end;text-align:right;max-width:190px}
.hm-conta b{font-size:84px;line-height:.9;font-weight:750;font-stretch:115%;letter-spacing:-.04em;color:var(--ipe)}
.hm-conta span{margin-top:10px;font-size:14px;line-height:1.35;color:#e4eef0}
.hm-duas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:14px}.hm-uma{grid-template-columns:1fr}
.hm-col{display:flex;min-width:0}.hm-col .hr-painel{margin:0;flex:1;min-width:0;display:flex;flex-direction:column}.hm-col .hr-p-go,.hm-col .hr-p-cr{margin-top:auto}
.hm-sem{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;margin:16px 0}
.hm-sem div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;color:var(--mut)}
.hm-sem em{font-style:normal;font-size:11.5px;min-height:16px;white-space:nowrap}.hm-sem i{width:100%;max-width:30px;border-radius:4px 4px 0 0;background:var(--acc);opacity:.45}
.hm-sem .ok i{opacity:1}.hm-sem .hoje span{font-weight:700;color:var(--ink)}
.hm-curso h2,.hm-cacd h2{margin:0;font-size:18px;line-height:1.3}.hm-curso .sub,.hm-cacd .sub{margin:4px 0 0;font-size:14px}.hm-curso .sub b{color:var(--ink)}
.hm-mats{margin:10px -10px -8px}
.hm-mats button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px 12px;width:100%;min-height:48px;padding:8px 10px;border:0;border-radius:10px;background:none;color:inherit;font:inherit;font-size:14.5px;text-align:left;cursor:pointer}
.hm-mats button:hover{background:var(--hov)}.hm-mats button:focus-visible{outline:3px solid var(--acc);outline-offset:-3px}
.hm-mats em{font-style:normal;font-size:13px;color:var(--mut)}.hm-mats .meter{grid-column:1/-1;display:block;height:6px}
.hm-cacd{margin-top:14px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px 24px;align-items:center}.hm-cacd .hm-bt{margin:0}
.hm-outra{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding-top:12px;border-top:1px solid var(--line);font-size:14px;color:var(--mut)}.hm-outra span{flex:1 1 220px;min-width:0}.hm-outra b{color:var(--ink);font-weight:600}
#app>details.mais{margin-top:14px}
@media(max-width:1000px){.hm-cacd{grid-template-columns:1fr}}
@media(max-width:760px){.hm-topo{grid-template-columns:minmax(0,1fr);padding:20px 18px 48px;gap:18px}.hm-topo h1{font-size:25px}
 .hm-conta{order:-1;flex-direction:row;align-items:center;gap:14px;max-width:none;text-align:left}.hm-conta b{font-size:52px}.hm-conta span{margin:0;max-width:210px}
 .hm-duas{grid-template-columns:1fr}.hm-bt .b{flex:1 1 40%}}`;document.head.appendChild(st);
})();
}catch(e){__falha('home',e)}

try{
/* Descanso: vídeos (grade, busca, "a seguir") e podcasts (capas, programa, tocador fixo embaixo).
   Só links: o vídeo toca no player do YouTube e o áudio vem do endereço oficial de cada podcast.
   O tempo daqui é contado à parte (S.leve) e não entra na meta de estudo. */
(function(){
const E=s=>esc(String(s==null?'':s));
const MT={HB:'História do Brasil',HM:'História Mundial',GE:'Geografia',PI:'Política Internacional',EC:'Economia',DI:'Direito',LP:'Português',LI:'Inglês',LE:'Espanhol',CU:'Ciência e cultura'};
const DEV=(()=>{try{return localStorage.getItem('itinerario_dev')||'x'}catch(e){return 'x'}})();
const lento=()=>{window.__ghLento=true;try{save()}catch(e){}finally{window.__ghLento=false}};
const hms=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x};
const falado=s=>{const m=Math.max(1,Math.round((s||0)/60));return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')};
const nv=v=>v>=1e6?(v/1e6).toFixed(v<1e7?1:0).replace('.',',').replace(',0','')+' mi de visualizações':v>=1e3?Math.round(v/1e3)+' mil visualizações':v?v+' visualizações':'';
const sem=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const carrega={};
function script(src){return carrega[src]||(carrega[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete carrega[src];s.remove();no()};document.head.appendChild(s)}))}
/* ordem que muda a cada dia, mas é a mesma durante o dia */
const semente=()=>{const d=new Date();return d.getFullYear()*1e4+d.getMonth()*100+d.getDate()};
function mistura(L,s){let a=(s||semente())>>>0;const r=()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 /* os melhores continuam aparecendo mais perto do começo */
 return L.map((x,i)=>[i/L.length*.9+r(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1])}
const espera=t=>`<p class="rx-aviso">${t}</p>`;
const tempoHoje=()=>{let n=0;const d=dstr(new Date());for(const k in S.leve||{})if(k.startsWith(d))n+=+S.leve[k].s||0;return n};
const linhaTempo=()=>{const n=tempoHoje();return n>=60?`Hoje: ${falado(n)}`:''};
function soma(s){const k=dstr(new Date())+'_'+DEV;S.leve=S.leve||{};const r=S.leve[k]||{s:0};S.leve[k]={s:Math.round((+r.s||0)+s),t:Date.now()}}
/* repertório: cada vídeo ou episódio só conta quando o Guilber lança. O tempo dele sai do descanso e vai para as horas, na conta de repertório (fora da meta) */
let IT={};try{IT=JSON.parse(localStorage.getItem('rx_it')||'{}')||{}}catch(e){}
const hx=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h.toString(36)};
const repOn=k=>!!(S.rep&&S.rep[k]&&S.rep[k].on);
const guardaIT=()=>{const L=dstr(new Date(Date.now()-14*864e5));for(const k in IT){for(const d in IT[k])if(d<L)delete IT[k][d];if(!Object.keys(IT[k]).length)delete IT[k]}try{localStorage.setItem('rx_it',JSON.stringify(IT))}catch(e){}};
function moveLeve(d,s){const k=d+'_'+DEV;S.leve=S.leve||{};S.leve[k]={s:Math.max(0,Math.round((+(S.leve[k]||{}).s||0)+s)),t:Date.now()}}
function poeRep(k,d,s,inf){if(!S.horas||typeof S.horas!=='object')S.horas={};S.horas['rp_'+d+'_'+hx(k)+'_'+DEV]={d,c:'rep',o:'rep',k,s:Math.round(s),b:Math.round(s),m:MT[inf.m]&&inf.m?inf.m:'CU',n:String(inf.n).slice(0,120),t:Date.now()}}
function infoIt(k){if(k.startsWith('yt:')){const x=POR[k.slice(3)];return x?{m:x.m,n:x.t+' · '+x.c}:null}return TOCA&&TOCA.k===k?{m:TOCA.p.m,n:TOCA.e[0]+' · '+TOCA.p.n}:null}
window.__rxRep=(k,on)=>{const inf=infoIt(k);if(on&&!inf)return;S.rep=S.rep||{};S.rep[k]={on:on?1:0,t:Date.now()};
 if(on)for(const d in IT[k]||{}){poeRep(k,d,IT[k][d],inf);moveLeve(d,-IT[k][d])}
 else for(const q in S.horas||{}){const r=S.horas[q];if(r&&r.c==='rep'&&r.k===k&&!r.x){r.x=1;r.t=Date.now();moveLeve(r.d,+r.s||0)}}
 save()};
function contaIt(k,s){const d=dstr(new Date()),o=IT[k]=IT[k]||{};o[d]=(+o[d]||0)+s;guardaIT();const inf=repOn(k)&&infoIt(k);if(inf)poeRep(k,d,o[d],inf);else soma(s)}
const txRep=k=>repOn(k)?'✓ No repertório':'Contar como repertório';
const cor=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return h};
const salvo=(o,id)=>!!(S[o]&&S[o][id]&&S[o][id].on);
const troca=(o,id)=>{S[o]=S[o]||{};S[o][id]={on:salvo(o,id)?0:1,t:Date.now()};save()};

/* ================= VÍDEOS ================= */
let VID=null,POR={},vM='',vG='',vB='',vC='',vN=0,VER=null,LISTA=[];
const chv=id=>'yt:'+id,visto=id=>window.__vtVisto&&__vtVisto(chv(id)),reg=id=>window.__vtRec?__vtRec(chv(id)):null;
async function temVideos(){if(VID)return;await script(__arq('videos.js'));const D=window.VIDEOS;VID=[];
 for(const m in D.m)for(const x of D.m[m]){const o={id:x[0],t:x[1],c:D.c[x[2]],f:(D.f||[])[x[2]]||'',d:x[3],v:x[4],g:D.g[x[5]],pv:x[7]||0,l:x[6]||(m==='LI'?'en':m==='LE'?'es':'pt'),m,b:''};o.b=sem(o.t+' '+o.c+' '+MT[m]+' '+o.g+(o.l==='en'?' ingles english':o.l==='es'?' espanhol espanol':''));VID.push(o);POR[o.id]=o}}
/* Inglês e Espanhol têm as aulas do idioma e também história, geopolítica etc. falados nele */
const IDI={LI:'en',LE:'es'},naAba=(x,m)=>x.m===m||(IDI[m]&&x.l===IDI[m]),temaDe=(x,m)=>x.m===m?x.g:MT[x.m];
const TXB=x=>x.b;
function filtraV(){let L=VID;
 if(vB)return __fz.filtra(L,TXB,vB).slice(0,300);
 if(vC)return L.filter(x=>x.c===vC).sort((a,b)=>b.v-a.v);
 if(vM==='salvos')return Object.entries(S.rxv||{}).filter(([,r])=>r.on).sort((a,b)=>b[1].t-a[1].t).map(([k])=>POR[k]).filter(Boolean);
 if(vM==='hist')return VID.map(x=>[x,reg(x.id)]).filter(x=>x[1]&&x[1].ts).sort((a,b)=>b[1].ts-a[1].ts).map(x=>x[0]);
 if(vM==='voce')return mistura(L.filter(x=>x.pv&&!visto(x.id)));
 if(vM==='nost')return L.filter(x=>x.c==='Canal Nostalgia').sort((a,b)=>b.v-a.v);
 if(vM){L=L.filter(x=>naAba(x,vM)&&(!vG||temaDe(x,vM)===vG));return mistura(L)}
 /* início: um pouco de cada matéria, sem o que já foi visto */
 const F={VC:6,HB:2,HM:3,GE:2,PI:2,EC:1,CU:1,DI:1,LP:1,LI:1,LE:1},Q={};for(const m in F)Q[m]=mistura(L.filter(x=>(m==='VC'?x.pv:x.m===m&&!x.pv)&&!visto(x.id)));
 const o=[];for(let i=0;o.length<800&&Object.values(Q).some(q=>q.length);i++){const r=[];for(const m in F)r.push(...Q[m].splice(0,F[m]));o.push(...mistura(r,semente()+i))}
 return o}
const capaV=(x,cl)=>{const r=reg(x.id),p=visto(x.id)?100:r&&r.d&&r.t>=5?Math.min(100,r.t/r.d*100):0;return`<span class="rv-capa ${cl||''}"><img loading="lazy" decoding="async" src="https://i.ytimg.com/vi/${x.id}/hqdefault.jpg" alt=""><em>${hms(x.d)}</em>${visto(x.id)?'<strong>✓ Visto</strong>':''}${p?`<i style="width:${p.toFixed(0)}%"></i>`:''}</span>`};
const parou=x=>{if(visto(x.id))return'';const r=reg(x.id);return r&&r.t>=10?`<small class="rv-par">Parou em ${hms(r.t)}${r.d?` · faltam ${falado(r.d-r.t)}`:''}</small>`:''};
const selo=x=>x.l==='en'?'Em inglês':x.l==='es'?'Em espanhol':'';
/* foto oficial do canal; sem foto (ou sem internet), a inicial do nome */
const av=x=>`<span class="rv-av" style="--h:${cor(x.c)}" aria-hidden="true">${E(x.c.trim()[0])}${x.f?`<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${E(x.f)}" alt="" onerror="this.remove()">`:''}</span>`;
const cartV=x=>`<article class="rv-c"><button type="button" class="rv-ab" data-v="${x.id}" aria-label="Assistir: ${E(x.t)}">${capaV(x)}</button>
 <div class="rv-inf">${av(x)}<div><button type="button" class="rv-t" data-v="${x.id}">${E(x.t)}</button><button type="button" class="rv-cn" data-c="${E(x.c)}">${E(x.c)}</button>${x.v?`<small>${nv(x.v)}</small>`:''}<small>${[MT[x.m],x.m!=='LI'&&x.m!=='LE'?selo(x):''].filter(Boolean).join(' · ')}</small>${parou(x)}</div>
 <button type="button" class="rv-sv${salvo('rxv',x.id)?' on':''}" data-s="${x.id}" aria-pressed="${salvo('rxv',x.id)}" aria-label="Salvar para ver depois" title="Salvar para ver depois">${ICO.marca}</button></div></article>`;
const ICO={marca:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4.5L6 20z"/></svg>',play:'<svg viewBox="0 0 24 24" class="ch" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',pausa:'<svg viewBox="0 0 24 24" class="ch" aria-hidden="true"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/></svg>',
 ant:'<svg viewBox="0 0 24 24" class="ch" aria-hidden="true"><path d="M6 5h2.2v14H6zM19 5v14L9 12z"/></svg>',prox:'<svg viewBox="0 0 24 24" class="ch" aria-hidden="true"><path d="M15.8 5H18v14h-2.2zM5 5l10 7-10 7z"/></svg>',x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',lupa:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>'};
const chip=(on,at,t)=>`<button type="button" class="rx-chip${on?' on':''}" aria-pressed="${on}" ${at}>${t}</button>`;
const buscaH=(id,ph,v)=>`<form class="rx-busca" role="search" onsubmit="return false"><input id="${id}" type="search" placeholder="${ph}" aria-label="${ph}" value="${E(v)}" autocomplete="off"><span>${ICO.lupa}</span></form>`;
function chipsV(){const mats=Object.keys(MT).filter(m=>VID.some(x=>x.m===m)&&m);
 let h=`<div class="rx-chips">${chip(!vM,'data-m=""','Tudo')}${VID.some(x=>x.pv)?chip(vM==='voce','data-m="voce"','Para você'):''}${chip(vM==='nost','data-m="nost"','Canal Nostalgia')}${mats.map(m=>chip(vM===m,`data-m="${m}"`,MT[m])).join('')}${chip(vM==='salvos','data-m="salvos"','Salvos')}${chip(vM==='hist','data-m="hist"','Histórico')}</div>`;
 if(MT[vM]){let g=[...new Set(VID.filter(x=>naAba(x,vM)).map(x=>temaDe(x,vM)))];if(IDI[vM]){const c=Object.values(MT);g=g.filter(t=>c.includes(t)).concat(g.filter(t=>!c.includes(t)))}h+=`<div class="rx-chips rx-sub">${chip(!vG,'data-g=""','Todos os temas')}${g.map(t=>chip(vG===t,`data-g="${E(t)}"`,E(t))).join('')}</div>`}
 return h}
let OBS=null;
function maisV(){const g=document.getElementById('rvGrade');if(!g)return;const L=LISTA.slice(vN,vN+24);g.insertAdjacentHTML('beforeend',L.map(cartV).join(''));vN+=L.length;const f=document.getElementById('rvFim');if(f&&vN>=LISTA.length)f.remove()}
function gradeV(){LISTA=filtraV();vN=0;const el=document.getElementById('rvLista');if(!el)return;
 const vazio=vB?'Nenhum vídeo com essas palavras.':vM==='salvos'?'Nada salvo ainda.':vM==='hist'?'Nenhum vídeo visto ainda.':'Você já viu tudo deste tema.';
 const c=!vM&&!vB&&!vC?VID.map(x=>[x,reg(x.id)]).filter(x=>x[1]&&x[1].t>=30&&!visto(x[0].id)).sort((a,b)=>b[1].ts-a[1].ts).slice(0,4).map(x=>x[0]):[];
 el.innerHTML=(vC?`<div class="rv-canal">${av(LISTA[0]||{c:vC})}<div><h2>${E(vC)}</h2><small>${LISTA.length} ${LISTA.length===1?'vídeo escolhido':'vídeos escolhidos'}</small></div><button type="button" class="b" data-c="">Fechar canal</button></div>`:'')
  +(c.length?`<h2 class="rx-h">Continuar assistindo</h2><div class="rv-grade">${c.map(cartV).join('')}</div><h2 class="rx-h">Para você hoje</h2>`:'')
  +(LISTA.length?'<div class="rv-grade" id="rvGrade"></div><div id="rvFim" class="rv-fim"></div>':espera(vazio));
 if(LISTA.length){maisV();OBS&&OBS.disconnect();const f=document.getElementById('rvFim');if(f){OBS=new IntersectionObserver(e=>{if(e[0].isIntersecting){maisV();const f2=document.getElementById('rvFim');if(f2){OBS.unobserve(f2);OBS.observe(f2)}}},{rootMargin:'900px'});OBS.observe(f)}}}
function seguintes(x){const T=mistura(VID.filter(y=>y.id!==x.id&&y.m===x.m&&y.g===x.g&&!visto(y.id)),cor(x.id)+1),O=mistura(VID.filter(y=>y.id!==x.id&&y.m===x.m&&y.g!==x.g&&!visto(y.id)),cor(x.id)+2);return T.slice(0,14).concat(O.slice(0,10))}
const autoLe=()=>{try{return localStorage.getItem('rx_auto')!=='0'}catch(e){return true}};
function telaVer(){const x=POR[VER];if(!x){VER=null;return paginaV()}
 const fr=document.getElementById('rvFr');if(fr&&fr.dataset.id===x.id)return; /* já está tocando: não recria o player */
 window.__ytFecha&&__ytFecha();paraPod();
 const r=window.__vtRec&&__vtRec(chv(x.id)),t0=r&&r.t>=10?r.t:0,sg=seguintes(x);PROX=sg[0]&&sg[0].id;
 app.innerHTML=`<div class="rx rv rv-ver"><div class="rv-esq"><button type="button" class="b rv-volta" data-volta>‹ Voltar aos vídeos</button>
  <div class="rv-play"><iframe id="rvFr" data-id="${x.id}" src="https://www.youtube-nocookie.com/embed/${x.id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1${t0?'&start='+t0:''}&origin=${encodeURIComponent(location.origin)}" title="${E(x.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
  <p class="rv-onde" id="rvOnde" role="status">${ondeTx(x)}</p><h1>${E(x.t)}</h1><div class="rv-dono">${av(x)}<div><button type="button" class="rv-cn" data-c="${E(x.c)}">${E(x.c)}</button><small>${[nv(x.v),MT[x.m],x.g!==x.c?x.g:''].filter(Boolean).map(E).join(' · ')}</small></div>
  <div class="rv-acoes"><button type="button" class="b" data-visto="${x.id}" aria-pressed="${visto(x.id)}">${visto(x.id)?'✓ Visto':'Marcar como visto'}</button><button type="button" class="b${repOn(chv(x.id))?' p':''}" data-rep="${chv(x.id)}" aria-pressed="${repOn(chv(x.id))}">${txRep(chv(x.id))}</button><button type="button" class="b${salvo('rxv',x.id)?' p':''}" data-s="${x.id}" data-txt="1">${salvo('rxv',x.id)?'Salvo':'Salvar'}</button><a class="b" href="https://www.youtube.com/watch?v=${x.id}" target="_blank" rel="noopener">Abrir no YouTube</a></div></div></div>
  <section class="rv-dir"><div class="rv-seg"><h2>A seguir</h2><label><input type="checkbox" id="rvAuto"${autoLe()?' checked':''}> Tocar em sequência</label></div>${sg.map(y=>`<button type="button" class="rv-l" data-v="${y.id}">${capaV(y,'p')}<span><b>${E(y.t)}</b><small>${E(y.c)}</small><small>${nv(y.v)}</small>${parou(y)}</span></button>`).join('')}</section></div>`;
 window.__ytAtual={k:chv(x.id),t:t0,d:x.d,leve:1};if(window.__ytOuvir)__ytOuvir(document.getElementById('rvFr'))}
let PROX=null;
/* recado embaixo do vídeo: de onde continuou ou se já viu até o fim */
function ondeTx(x){if(visto(x.id))return'✓ Você já viu este vídeo até o fim.';const r=reg(x.id);return r&&r.t>=10?`Você parou em ${hms(r.t)}. O vídeo continua daí.`:'O ponto em que você parar fica guardado.'}
function paginaV(){document.body.classList.add('pg-rx');
 if(!VID){app.innerHTML=`<div class="rx rv">${espera('Carregando os vídeos…')}</div>`;temVideos().then(()=>page==='videos'&&render()).catch(()=>{if(page==='videos')app.innerHTML=`<div class="rx rv">${espera('Não consegui carregar os vídeos. Confira a internet e abra de novo.')}</div>`});return}
 if(VER)return telaVer();
 app.innerHTML=`<div class="rx rv"><h1 class="rx-tit">Vídeos</h1>${buscaH('rvQ','Pesquisar entre '+VID.length.toLocaleString('pt-BR')+' vídeos',vB)}<div id="rvChips">${chipsV()}</div><div id="rvLista"></div><p class="rx-tempo">${linhaTempo()}</p></div>`;gradeV()}
(window.__onde=window.__onde||{}).videos={le:()=>VER,poe:id=>{VER=id}};window.__onde.podcasts={le:()=>pP,poe:i=>{pP=i}};
function abreV(id){VER=id;if(page!=='videos')go('videos');else render();scrollTo(0,0)}

/* ================= PODCASTS ================= */
let POD=null,pP=null,pM='',pB='',pN=60;
const AU=new Audio();AU.preload='none';let TOCA=null,FILA=[],ultS=0,dorme=0;
const hs=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h.toString(36)};
const chp=(p,e)=>hs(p.n+'|'+e[0]+'|'+e[1]),rp=k=>S.pod&&S.pod[k];
async function temPods(){if(POD)return;await script('sistema/podcasts.js?d='+dstr(new Date()));POD=window.PODCASTS.p;POD.forEach((p,i)=>{p.x=i;p.b=sem(p.n+' '+p.a+' '+MT[p.m])})}
const dataE=d=>d?new Date(d+'T12:00').toLocaleDateString('pt-BR',{day:'numeric',month:'short',year:'numeric'}).replace(/\./g,''):'';
const capaP=(p,cl)=>`<img class="${cl||''}" loading="lazy" decoding="async" src="${E(p.i)}" alt="">`;
const cartP=p=>`<div class="rp-c"><button type="button" class="rp-ab" data-p="${p.x}">${capaP(p)}<b>${E(p.n)}</b><small>${E(MT[p.m])}</small></button><button type="button" class="rp-pl" data-pt="${p.x}" aria-label="Tocar ${E(p.n)}">${ICO.play}</button></div>`;
const linhaE=(p,e,i,cp)=>{const k=chp(p,e),r=rp(k),at=TOCA&&TOCA.k===k,to=at&&!AU.paused;return`<div class="rp-e${at?' rp-on':''}" data-k="${k}"><button type="button" class="rp-ep" data-e="${p.x}:${i}" aria-label="${to?'Pausar':'Tocar'}: ${E(e[0])}">${to?ICO.pausa:ICO.play}</button>${cp?`<button type="button" class="rp-mini" data-p="${p.x}" aria-label="Abrir ${E(p.n)}">${capaP(p)}</button>`:''}
 <div class="rp-tx"><b>${E(e[0])}</b><small>${cp?E(p.n)+' · ':''}${[dataE(e[1]),e[2]?falado(e[2]):''].filter(Boolean).join(' · ')}${r&&r.ok?' · ouvido':r&&r.p>30?' · parou em '+hms(r.p):''}</small>${!cp&&e[4]?`<p>${E(e[4])}</p>`:''}${r&&!r.ok&&r.p>30&&r.d?`<span class="rp-bar"><i style="width:${Math.min(100,r.p/r.d*100).toFixed(0)}%"></i></span>`:''}</div>
 <button type="button" class="rv-sv${salvo('rxp',k)?' on':''}" data-sp="${k}" aria-pressed="${salvo('rxp',k)}" aria-label="Salvar episódio" title="Salvar episódio">${ICO.marca}</button></div>`};
let TE=null;const todosE=()=>{if(!TE){TE=[];POD.forEach(p=>p.e.forEach((e,i)=>TE.push([p,e,i])))}return TE},TXE=([p,e])=>e[0]+' '+p.n;
function corpoP(){
 if(pB){const P0=__fz.acha(POD,TXB,pB),E0=__fz.acha(todosE(),TXE,pB),so=P0&&E0&&(!P0.ap||!E0.ap),P=P0&&!(so&&P0.ap)?__fz.filtra(POD,TXB,pB):[],L=(E0&&!(so&&E0.ap)?__fz.filtra(todosE(),TXE,pB):[]).slice(0,60);FILA=L;
  return (P.length?`<h2 class="rx-h">Programas</h2><div class="rp-gr">${P.map(cartP).join('')}</div>`:'')+(L.length?`<h2 class="rx-h">Episódios</h2><div class="rp-lst">${L.map(([p,e,i])=>linhaE(p,e,i,1)).join('')}</div>`:'')+(!P.length&&!L.length?espera('Nada com essas palavras.'):'')}
 if(pP!==null){const p=POD[pP];FILA=p.e.map((e,i)=>[p,e,i]);return`<header class="rp-cab" style="--h:${cor(p.n)}">${capaP(p)}<div><small>Podcast · ${E(MT[p.m])}</small><h1>${E(p.n)}</h1><p>${E(p.d)}</p><small>${E(p.a)} · ${p.e.length} episódios</small></div></header>
  <div class="rp-ac"><button type="button" class="rp-gde" data-pt="${p.x}" aria-label="Tocar">${ICO.play}</button><button type="button" class="b" data-volta>‹ Todos os podcasts</button></div><div class="rp-lst">${p.e.slice(0,pN).map((e,i)=>linhaE(p,e,i)).join('')}</div>${p.e.length>pN?'<button type="button" class="b rp-mais" data-mais>Mostrar mais episódios</button>':''}`}
 if(pM==='salvos'){const L=todosE().filter(([p,e])=>salvo('rxp',chp(p,e)));FILA=L;return L.length?`<h2 class="rx-h">Episódios salvos</h2><div class="rp-lst">${L.map(([p,e,i])=>linhaE(p,e,i,1)).join('')}</div>`:espera('Nada salvo ainda.')}
 const and=todosE().map(x=>[x,rp(chp(x[0],x[1]))]).filter(x=>x[1]&&!x[1].ok&&x[1].p>30).sort((a,b)=>b[1].t-a[1].t).slice(0,5).map(x=>x[0]);
 if(pM){const P=POD.filter(p=>p.m===pM),N=P.flatMap(p=>p.e.slice(0,30).map((e,i)=>[p,e,i])).sort((a,b)=>b[1][1].localeCompare(a[1][1])).slice(0,30);FILA=N;
  return`<h2 class="rx-h">${E(MT[pM])}</h2><div class="rp-gr">${P.map(cartP).join('')}</div><h2 class="rx-h">Mais recentes</h2><div class="rp-lst">${N.map(([p,e,i])=>linhaE(p,e,i,1)).join('')}</div>`}
 const h=new Date().getHours(),oi=h<5?'Boa noite':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite',dest=['Xadrez Verbal','História FM','História em Meia Hora','Petit Journal','História Preta','Geopizza'].map(n=>POD.find(p=>p.n===n)).filter(Boolean);
 FILA=and;
 return`<h2 class="rp-oi">${oi}, Guilber</h2><div class="rp-rap">${dest.map(p=>`<button type="button" data-p="${p.x}">${capaP(p)}<b>${E(p.n)}</b></button>`).join('')}</div>${and.length?`<h2 class="rx-h">Continuar ouvindo</h2><div class="rp-lst">${and.map(([p,e,i])=>linhaE(p,e,i,1)).join('')}</div>`:''}
 ${Object.keys(MT).map(m=>{const P=POD.filter(p=>p.m===m);return P.length?`<div class="rp-hh"><h2 class="rx-h">${E(MT[m])}</h2><button type="button" data-pm="${m}">Mostrar tudo</button></div><div class="rp-fx">${P.map(cartP).join('')}</div>`:''}).join('')}`}
const chipsP=()=>`<div class="rx-chips">${chip(!pM&&pP===null,'data-pm=""','Início')}${Object.keys(MT).filter(m=>POD.some(p=>p.m===m)).map(m=>chip(pM===m,`data-pm="${m}"`,MT[m])).join('')}${chip(pM==='salvos','data-pm="salvos"','Salvos')}</div>`;
function paginaP(){document.body.classList.add('pg-rx');
 if(!POD){app.innerHTML=`<div class="rx rp"><div class="rp-m">${espera('Carregando os podcasts…')}</div></div>`;temPods().then(()=>page==='podcasts'&&render()).catch(()=>{if(page==='podcasts')app.innerHTML=`<div class="rx rp"><div class="rp-m">${espera('Não consegui carregar os podcasts. Confira a internet e abra de novo.')}</div></div>`});return}
 app.innerHTML=`<div class="rx rp"><nav class="rp-bib" aria-label="Programas"><h2>Sua biblioteca</h2>${POD.map(p=>`<button type="button" data-p="${p.x}"${pP===p.x?' aria-current="true"':''}>${capaP(p)}<span><b>${E(p.n)}</b><small>${E(MT[p.m])}</small></span></button>`).join('')}</nav>
 <div class="rp-m">${buscaH('rpQ','Buscar programa ou episódio',pB)}<div id="rpChips">${chipsP()}</div><div id="rpCorpo">${corpoP()}</div><p class="rx-tempo">${linhaTempo()}</p></div></div>`}
const refazP=()=>{if(page==='podcasts'&&POD){const c=document.getElementById('rpCorpo');if(c)c.innerHTML=corpoP()}};
/* tocador */
const bar=document.createElement('section');bar.id='rpBarra';bar.hidden=true;bar.setAttribute('aria-label','Tocador de podcast');
bar.innerHTML=`<button type="button" class="rb-q" data-b="abre"><img alt=""><span><b></b><small></small></span></button>
<div class="rb-c"><div class="rb-bt"><button type="button" data-b="ant" aria-label="Episódio anterior">${ICO.ant}</button><button type="button" data-b="-15" aria-label="Voltar 15 segundos">−15</button><button type="button" class="rb-p" data-b="play" aria-label="Tocar ou pausar">${ICO.play}</button><button type="button" data-b="30" aria-label="Avançar 30 segundos">+30</button><button type="button" data-b="prox" aria-label="Próximo episódio">${ICO.prox}</button></div>
<div class="rb-l"><span class="rb-t">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="Ponto do episódio"><span class="rb-d">0:00</span></div></div>
<div class="rb-o"><button type="button" data-b="rep" aria-pressed="false" title="Contar este episódio como repertório">Repertório</button><button type="button" data-b="vel" aria-label="Velocidade">1x</button><button type="button" data-b="sono" aria-label="Desligar sozinho">Timer</button><button type="button" data-b="fecha" aria-label="Fechar o tocador">${ICO.x}</button></div><p class="rb-er" role="status"></p>`;
document.body.appendChild(bar);
const $=q=>bar.querySelector(q),rng=$('input');let arr=false;
let vel=1;try{vel=+localStorage.getItem('rx_vel')||1}catch(e){}
function guarda(fim){if(!TOCA)return;const d=isFinite(AU.duration)&&AU.duration||TOCA.e[2]||0,p=AU.currentTime||0;if(!fim&&p<3)return;S.pod=S.pod||{};const ok=fim||(d>60&&p>d-30);S.pod[TOCA.k]={p:ok?0:Math.floor(p),d:Math.floor(d),t:Date.now(),...(ok||(rp(TOCA.k)||{}).ok?{ok:1}:{})};ultS=Date.now();lento()}
function livraBolha(){for(const id of ['pomoBolha','pomoBox']){const p=document.getElementById(id);if(!p)continue;p.style.translate='';if(bar.hidden)continue;const a=p.getBoundingClientRect(),b=bar.getBoundingClientRect();if(a.height&&a.bottom>b.top-6&&a.top<b.bottom&&a.right>b.left&&a.left<b.right)p.style.translate='0 '+Math.round(b.top-10-a.bottom)+'px'}}
setInterval(()=>{if(TOCA)livraBolha()},1500);
function pintaB(){const on=!!TOCA;if(bar.hidden===on)setTimeout(livraBolha,30);bar.hidden=!on;document.body.classList.toggle('pod-on',on);if(!on)return;const d=isFinite(AU.duration)&&AU.duration||TOCA.e[2]||0;
 $('.rb-p').innerHTML=AU.paused?ICO.play:ICO.pausa;$('.rb-t').textContent=hms(AU.currentTime);$('.rb-d').textContent=hms(d);if(!arr){rng.value=d?AU.currentTime/d*1000:0;rng.style.setProperty('--p',(d?AU.currentTime/d*100:0)+'%')}
 {const b=$('[data-b=rep]'),on=repOn(TOCA.k);b.textContent=on?'✓ Repertório':'Repertório';b.setAttribute('aria-pressed',on)}$('[data-b=vel]').textContent=String(vel).replace('.',',')+'x';$('[data-b=sono]').textContent=dorme?Math.max(1,Math.ceil((dorme-Date.now())/60000))+' min':'Timer'}
function toca(p,e,i,lista){const k=chp(p,e);if(TOCA&&TOCA.k===k){AU.paused?AU.play().catch(erroP):AU.pause();return}
 guarda();if(page==='videos'&&VER){}const a=window.__ytAtual;if(a&&a.ifr)try{a.ifr.contentWindow.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}),'*')}catch(x){}
 TOCA={k,p,e,i,l:lista&&lista.length?lista.slice():p.e.map((y,j)=>[p,y,j])};$('.rb-er').textContent='';
 const r=rp(k),t0=r&&r.p>15?r.p:0;AU.src=e[3];AU.playbackRate=AU.defaultPlaybackRate=vel;if(t0)AU.addEventListener('loadedmetadata',()=>{if(TOCA&&TOCA.k===k)try{AU.currentTime=t0}catch(x){}},{once:true});
 AU.play().catch(erroP);$('img').src=p.i;$('.rb-q b').textContent=e[0];$('.rb-q small').textContent=p.n;
 if('mediaSession' in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:e[0],artist:p.n,album:MT[p.m],artwork:[{src:p.i,sizes:'300x300'}]})}catch(x){}
 pintaB();refazP()}
const erroP=x=>{if(x&&x.name==='AbortError')return;if(TOCA)$('.rb-er').textContent=x&&x.name==='NotAllowedError'?'Toque no play para começar.':'Este episódio não abriu. Tente outro ou confira a internet.'};
function pula(n){if(!TOCA)return;const j=TOCA.l.findIndex(([p,e])=>chp(p,e)===TOCA.k),x=TOCA.l[j+n];if(x)toca(x[0],x[1],x[2],TOCA.l)}
function paraPod(){if(TOCA&&!AU.paused)AU.pause()}
AU.addEventListener('timeupdate',()=>{pintaB();if(Date.now()-ultS>20000)guarda()});
AU.addEventListener('pause',()=>{guarda();pintaB();refazP()});AU.addEventListener('play',()=>{$('.rb-er').textContent='';pintaB();refazP()});
AU.addEventListener('ended',()=>{guarda(true);pula(1)});AU.addEventListener('error',()=>{if(TOCA&&AU.getAttribute('src'))erroP()});
addEventListener('pagehide',()=>{if(TOCA&&!AU.paused)guarda()});
rng.oninput=()=>{arr=true;const d=isFinite(AU.duration)&&AU.duration||0;rng.style.setProperty('--p',rng.value/10+'%');$('.rb-t').textContent=hms(d*rng.value/1000)};
rng.onchange=()=>{const d=isFinite(AU.duration)&&AU.duration||0;if(d)AU.currentTime=d*rng.value/1000;arr=false};
const VEL=[1,1.25,1.5,1.75,2,.8],SONO=[0,15,30,60];let iS=0;
const ACT={rep:()=>__rxRep(TOCA.k,!repOn(TOCA.k)),play:()=>AU.paused?AU.play().catch(erroP):AU.pause(),'-15':()=>{AU.currentTime=Math.max(0,AU.currentTime-15)},'30':()=>{AU.currentTime=Math.min(AU.duration||1e9,AU.currentTime+30)},ant:()=>pula(-1),prox:()=>pula(1),
 vel:()=>{vel=VEL[(VEL.indexOf(vel)+1)%VEL.length];AU.playbackRate=AU.defaultPlaybackRate=vel;try{localStorage.setItem('rx_vel',vel)}catch(e){}},sono:()=>{iS=(iS+1)%SONO.length;dorme=SONO[iS]?Date.now()+SONO[iS]*60000:0},
 fecha:()=>{guarda();AU.pause();TOCA=null;AU.removeAttribute('src');AU.load();dorme=0;iS=0;refazP()},abre:()=>{pP=TOCA.p.x;pM='';pB='';pN=60;go('podcasts')}};
bar.onclick=e=>{const b=e.target.closest('[data-b]');if(b&&TOCA){ACT[b.dataset.b]();pintaB()}};
if('mediaSession' in navigator)for(const[a,f]of[['play','play'],['pause','play'],['seekbackward','-15'],['seekforward','30'],['previoustrack','ant'],['nexttrack','prox']])try{navigator.mediaSession.setActionHandler(a,()=>TOCA&&ACT[f]())}catch(e){}

/* ================= comum ================= */
document.getElementById('app').addEventListener('click',e=>{if(page!=='videos'&&page!=='podcasts')return;const q=s=>e.target.closest(s);let b;
 if(b=q('[data-s]')){troca('rxv',b.dataset.s);const on=salvo('rxv',b.dataset.s);if(b.dataset.txt){b.textContent=on?'Salvo':'Salvar';b.classList.toggle('p',on)}else{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}return}
 if(b=q('[data-sp]')){troca('rxp',b.dataset.sp);const on=salvo('rxp',b.dataset.sp);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);return}
 if(b=q('[data-visto]')){const id=b.dataset.visto,k=chv(id),on=!visto(id);S.aulaOk=S.aulaOk||{};if(on)S.aulaOk[k]=true;else{delete S.aulaOk[k];if(S.vt&&S.vt[k])S.vt[k]=Object.assign({},S.vt[k],{ok:0,ts:Date.now()})}save();b.textContent=on?'✓ Visto':'Marcar como visto';b.setAttribute('aria-pressed',on);const o=document.getElementById('rvOnde');if(o)o.textContent=ondeTx(POR[id]);return}
 if(b=q('[data-rep]')){const k=b.dataset.rep,on=!repOn(k);__rxRep(k,on);b.textContent=txRep(k);b.classList.toggle('p',on);b.setAttribute('aria-pressed',on);return}
 if(b=q('[data-v]'))return abreV(b.dataset.v);
 if(b=q('[data-c]')){vC=b.dataset.c;vB='';VER=null;render();scrollTo(0,0);return}
 if(b=q('[data-m]')){vM=b.dataset.m;vG='';vB='';vC='';render();return}
 if(b=q('[data-g]')){vG=b.dataset.g;document.getElementById('rvChips').innerHTML=chipsV();gradeV();return}
 if(b=q('[data-pt]')){const p=POD[+b.dataset.pt],a=p.e.map((y,j)=>[p,y,j]),x=a.find(y=>{const r=rp(chp(p,y[1]));return r&&!r.ok&&r.p>30})||a.find(y=>!(rp(chp(p,y[1]))||{}).ok)||a[0];if(TOCA&&TOCA.p===p)return ACT.play();return toca(x[0],x[1],x[2],a)}
 if(b=q('[data-p]')){pP=+b.dataset.p;pM='';pB='';pN=60;render();scrollTo(0,0);return}
 if(b=q('[data-pm]')){pM=b.dataset.pm;pP=null;pB='';render();scrollTo(0,0);return}
 if(b=q('[data-e]')){const[a,i]=b.dataset.e.split(':').map(Number),p=POD[a];return toca(p,p.e[i],i,FILA)}
 if(q('[data-mais]')){pN+=100;refazP();return}
 if(q('[data-volta]')){if(page==='videos')VER=null;else pP=null;render();scrollTo(0,0)}});
let tq=null;document.getElementById('app').addEventListener('input',e=>{const t=e.target;if(t.id==='rvQ'||t.id==='rpQ'){clearTimeout(tq);tq=setTimeout(()=>{if(t.id==='rvQ'){vB=t.value.trim();if(vB){vC='';vM='';vG=''}document.getElementById('rvChips').innerHTML=chipsV();gradeV()}else{pB=t.value.trim();if(pB)pP=null;document.getElementById('rpChips').innerHTML=chipsP();refazP()}},220)}});
document.getElementById('app').addEventListener('change',e=>{if(e.target.id==='rvAuto')try{localStorage.setItem('rx_auto',e.target.checked?'1':'0')}catch(x){}});
let fimDe='';
setInterval(()=>{const a=window.__ytAtual,v=a&&a.leve&&a.st===1,p=TOCA&&!AU.paused;if(v)contaIt(a.k,5);else if(p)contaIt(TOCA.k,5);
 if(v&&page==='videos'&&VER&&visto(VER)){const b=document.querySelector('[data-visto]');if(b&&b.getAttribute('aria-pressed')!=='true'){b.textContent='✓ Visto';b.setAttribute('aria-pressed','true');const o=document.getElementById('rvOnde');if(o)o.textContent=ondeTx(POR[VER])}}
 if(dorme&&Date.now()>dorme){dorme=0;iS=0;AU.pause()}
 if(a&&a.leve&&a.st===0&&a.tocou&&fimDe!==a.k){fimDe=a.k;if(page==='videos'&&autoLe()&&PROX)abreV(PROX)}},5000);
window.EXTRA=window.EXTRA||{};EXTRA.videos=paginaV;EXTRA.podcasts=paginaP;
const r0=window.render;window.render=function(){if(page!=='videos'){const a=window.__ytAtual;if(a&&a.leve){window.__ytFecha&&__ytFecha()}VER=null}document.body.classList.toggle('pg-pod',page==='podcasts');if(page!=='videos'&&page!=='podcasts')document.body.classList.remove('pg-rx');return r0.apply(this,arguments)};
/* tocar no item do menu ou na aba volta para o começo */
const g0=window.go;window.go=function(p){if(p==='videos'&&page==='videos')VER=null;return g0.apply(this,arguments)};

const st=document.createElement('style');st.textContent=`
@media(min-width:761px){body.pg-rx main#app{max-width:1680px;padding:22px 28px 90px}}
.rx button{font:inherit;color:inherit}.rx svg,#rpBarra svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;display:block}.rx svg.ch,#rpBarra svg.ch{fill:currentColor;stroke:none}
.rx button:focus-visible,#rpBarra button:focus-visible,.rx a:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.rx-tit{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.rx-busca{position:relative;max-width:600px;margin:0 auto 14px}.rx-busca input{width:100%;height:46px;border-radius:999px;padding:0 54px 0 20px;font-size:16px}.rx-busca span{position:absolute;right:18px;top:12px;color:var(--mut);pointer-events:none}.rx-busca input::-webkit-search-cancel-button{margin-right:6px}
.rx-chips{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:4px 0 10px}.rx-chips::-webkit-scrollbar{display:none}
.rx-chip{flex:none;min-height:36px;padding:0 14px;border:0;border-radius:9px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);font-size:14px!important;font-weight:600!important;cursor:pointer;white-space:nowrap}.rx-chip:hover{background:var(--hov)}.rx-chip.on{background:var(--ink);color:var(--bg);box-shadow:none}
.rx-sub{padding-top:0}.rx-sub .rx-chip{min-height:32px;border-radius:999px;font-weight:500!important}
.rx-h{margin:22px 0 12px;font-size:20px;line-height:1.25}.rx-aviso{padding:60px 16px;text-align:center;color:var(--mut)}.rx-tempo{margin:34px 0 0;text-align:center;font-size:13.5px;color:var(--mut)}
.rv-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:28px 16px;margin-top:8px}.rv-fim{height:40px}
.rv-c{min-width:0}.rv-ab{display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;border-radius:12px}
.rv-capa{position:relative;display:block;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--line)}.rv-capa img{width:100%;height:100%;object-fit:cover;display:block}
.rv-capa em{position:absolute;right:8px;bottom:8px;padding:1px 6px;border-radius:5px;background:rgba(0,0,0,.82);color:#fff;font:600 12px/1.5 var(--ui);font-style:normal}.rv-capa i{position:absolute;left:0;bottom:0;height:4px;background:var(--ipe)}
.rv-capa strong{position:absolute;left:8px;top:8px;padding:2px 8px;border-radius:5px;background:#17804a;color:#fff;font:650 12px/1.5 var(--ui)}.rv-par{color:var(--acc)!important;font-weight:600}.rv-onde{margin:12px 0 0;font-size:14px;color:var(--mut)}.rv-onde+h1{margin-top:6px}
.rv-ab:hover .rv-capa{border-radius:4px}.rv-ab .rv-capa{transition:border-radius .2s}
.rv-inf{display:grid;grid-template-columns:36px minmax(0,1fr) 36px;gap:12px;margin-top:12px}
.rv-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.rv-av{position:relative;overflow:hidden;flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:hsl(var(--h) 45% 34%);color:#fff;font-weight:700;font-size:16px;text-transform:uppercase}
.rv-t{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;width:100%;padding:0;border:0;background:none;text-align:left;font-weight:650!important;font-size:15.5px!important;line-height:1.35!important;cursor:pointer}
.rv-cn{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:4px;padding:0;border:0;background:none;color:var(--mut)!important;font-size:13.5px!important;text-align:left;cursor:pointer}.rv-cn:hover{color:var(--ink)!important}.rv-inf small{display:block;font-size:13px;color:var(--mut)}
.rv-sv{width:36px;height:36px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:none;color:var(--mut)!important;cursor:pointer}.rv-sv:hover{background:var(--hov)}.rv-sv.on{color:var(--acc)!important}.rv-sv.on svg{fill:currentColor}.rx .rv-sv svg{width:19px;height:19px}
.rv-canal{display:flex;align-items:center;gap:16px;margin:10px 0 18px}.rv-canal .rv-av{width:64px;height:64px;font-size:28px}.rv-canal h2{margin:0}.rv-canal small{color:var(--mut)}.rv-canal .b{margin-left:auto}
.rv-ver{display:grid;grid-template-columns:minmax(0,1fr) 390px;gap:24px;align-items:start}.rv-volta{margin:0 0 12px}
.rv-play{position:relative;aspect-ratio:16/9;max-height:76vh;background:#000;border-radius:14px;overflow:hidden}.rv-play iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.rv-ver h1{font-size:21px;line-height:1.3;margin:14px 0 12px;text-wrap:pretty}.rv-dono{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.rv-dono .rv-av{width:42px;height:42px}.rv-dono>div:nth-child(2){min-width:0;flex:1 1 200px}.rv-dono .rv-cn{margin:0;font-weight:650!important;font-size:15px!important;color:var(--ink)!important}.rv-dono small{font-size:13px;color:var(--mut)}
.rv-acoes{display:flex;gap:8px;flex-wrap:wrap}.rv-acoes .b{margin:0;border-radius:999px}.rv-acoes a.b{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:600;font-size:15px;text-decoration:none}.rv-acoes a.b:hover{border-color:var(--acc)}
.rv-dir{min-width:0}.rv-seg{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}.rv-seg h2{margin:0;font-size:17px}.rv-seg label{display:flex;gap:7px;align-items:center;font-size:13.5px;color:var(--mut)}
.rx .rv-dir .rv-l{display:grid;grid-template-columns:160px minmax(0,1fr);gap:10px;width:100%;margin:0 0 10px;padding:0;border:0;border-radius:8px;background:none;color:var(--ink);text-align:left;cursor:pointer;align-items:start}.rx .rv-dir .rv-l:hover{background:var(--hov)}
.rv-capa.p{border-radius:8px}.rv-l b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:14px;line-height:1.35;font-weight:650}.rv-l small{display:block;font-size:12.5px;color:var(--mut);margin-top:2px}
/* podcasts: ambiente escuro nos dois temas */
.rp{--pb:#0b1a1f;--p1:#10252c;--p2:#183640;--pt:#f0f6f7;--pm:#a3b8be;--ink:var(--pt);--mut:var(--pm);--card:var(--p2);--hov:var(--p2);--line:#24444e;--bg:#0b1a1f;--acc:#f2b705;display:grid;grid-template-columns:270px minmax(0,1fr);gap:8px;color:var(--pt)}
.rp-bib,.rp-m{background:var(--p1);border-radius:14px}.rp-bib{position:sticky;top:12px;max-height:calc(100vh - 40px);overflow-y:auto;padding:14px 8px;scrollbar-width:thin;scrollbar-color:var(--line) transparent}body.pod-on .rp-bib{max-height:calc(100vh - 130px)}
.rp-bib h2{margin:0 8px 10px;font-size:16px}.rp-bib button{display:grid;grid-template-columns:46px minmax(0,1fr);gap:12px;align-items:center;width:100%;padding:7px 8px;border:0;border-radius:8px;background:none;text-align:left;cursor:pointer}.rp-bib button:hover,.rp-bib button[aria-current]{background:var(--p2)}
.rp-bib img{width:46px;height:46px;border-radius:6px;background:var(--p2)}.rp-bib b,.rp-bib small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rp-bib b{font-size:14.5px;font-weight:600}.rp-bib small{font-size:12.5px;color:var(--pm)}.rp-bib [aria-current] b{color:var(--acc)}
.rp-m{padding:18px 22px 30px;min-width:0;overflow:hidden}.rp .rx-busca{margin:0 0 12px;max-width:440px}.rp .rx-busca input{background:var(--p2);border-color:transparent;color:var(--pt)}.rp .rx-chip{border-radius:999px;box-shadow:none}
.rp h1,.rp h2{color:var(--pt)}.rp-oi{margin:10px 0 14px;font-size:27px}
.rp-rap{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.rp-rap button{display:grid;grid-template-columns:64px minmax(0,1fr);align-items:center;gap:12px;padding:0 12px 0 0;border:0;border-radius:8px;overflow:hidden;background:var(--p2);text-align:left;cursor:pointer}.rp-rap button:hover{background:#21454f}.rp-rap img{width:64px;height:64px;display:block}.rp-rap b{font-size:14.5px;line-height:1.25}
.rp-hh{display:flex;align-items:baseline;justify-content:space-between;gap:12px}.rp-hh button{border:0;background:none;color:var(--pm)!important;font-size:13.5px!important;font-weight:650!important;cursor:pointer;min-height:36px}.rp-hh button:hover{text-decoration:underline}
.rp-fx{display:flex;gap:6px;overflow-x:auto;margin:0 -10px;scrollbar-width:none}.rp-fx::-webkit-scrollbar{display:none}.rp-fx .rp-c{flex:0 0 172px}.rp-gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin:0 -10px}
.rp-c{position:relative;border-radius:10px;min-width:0}.rp-c:hover{background:var(--p2)}.rp-ab{display:block;width:100%;padding:10px;border:0;background:none;text-align:left;cursor:pointer;border-radius:10px}.rp-ab img{width:100%;aspect-ratio:1;border-radius:8px;display:block;background:var(--p2);margin-bottom:9px;object-fit:cover}.rp-ab b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:14.5px;line-height:1.3;font-weight:650}.rp-ab small{font-size:13px;color:var(--pm)}
.rp-pl{position:absolute;right:18px;top:calc(100% - 20px);width:46px;height:46px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:var(--acc);color:#1d1600!important;cursor:pointer;opacity:0;transition:opacity .15s;top:auto;bottom:58px;box-shadow:0 6px 14px rgba(0,0,0,.4)}.rp-c:hover .rp-pl,.rp-pl:focus-visible{opacity:1}@media(hover:none){.rp-pl{display:none}}
.rp-cab{display:flex;gap:22px;align-items:flex-end;margin:0 -22px;padding:26px 22px 22px;background:linear-gradient(hsl(var(--h) 42% 30%),var(--p1))}.rp-cab img{width:190px;height:190px;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.45);flex:none}.rp-cab h1{margin:6px 0 8px;font-size:38px;line-height:1.08;text-wrap:balance}.rp-cab p{margin:0 0 8px;font-size:14px;color:#d5e1e4;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}.rp-cab small{color:#d5e1e4;font-size:13.5px}.rp-cab div{min-width:0}
.rp-ac{display:flex;align-items:center;gap:18px;margin:14px 0 10px}.rp-gde{width:58px;height:58px;display:grid;place-items:center;border:0;border-radius:50%;background:var(--acc);color:#1d1600!important;cursor:pointer}.rx .rp-gde svg{width:28px;height:28px}.rp .b{background:transparent;color:var(--pt);border-color:var(--line)}
.rp-e{display:flex;align-items:center;gap:14px;padding:12px 10px;border-radius:8px}.rp-e:hover{background:var(--p2)}.rp-e+.rp-e{border-top:1px solid rgba(255,255,255,.06)}.rp-ep{flex:none;width:40px;height:40px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.1);cursor:pointer}.rp-ep:hover{background:var(--acc);color:#1d1600!important}.rp-e.rp-on .rp-ep{background:var(--acc);color:#1d1600!important}
.rp-mini{flex:none;padding:0;border:0;background:none;cursor:pointer}.rp-mini img{width:44px;height:44px;border-radius:6px;display:block}.rp-tx{flex:1;min-width:0}.rp-tx b{display:block;font-size:15px;line-height:1.35;font-weight:600;overflow-wrap:anywhere}.rp-e.rp-on b{color:var(--acc)}.rp-tx small{font-size:13px;color:var(--pm)}.rp-tx p{margin:4px 0 0;font-size:13.5px;color:var(--pm);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.rp-bar{display:block;max-width:220px;height:4px;margin-top:8px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden}.rp-bar i{display:block;height:100%;background:var(--acc)}.rp-mais{margin:16px auto 0;display:block}
#rpBarra{--ink:#f0f6f7;position:fixed;left:8px;right:8px;bottom:8px;z-index:78;display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,1.3fr) minmax(0,1fr);align-items:center;gap:16px;padding:10px 16px;border-radius:14px;background:#081216;color:#f0f6f7;box-shadow:0 10px 30px rgba(0,0,0,.4)}#rpBarra[hidden]{display:none}
#rpBarra button{border:0;background:none;color:#cfdde0;font:600 13px/1 var(--ui);cursor:pointer;min-width:38px;min-height:38px;padding:0;display:grid;place-items:center;border-radius:8px}#rpBarra button:hover{color:#fff}
#rpBarra .rb-q{display:grid;grid-template-columns:54px minmax(0,1fr);gap:12px;align-items:center;text-align:left;justify-self:start;max-width:100%;place-items:normal}.rb-q{align-items:center!important}.rb-q img{width:54px;height:54px;border-radius:7px;background:#183640}.rb-q b,.rb-q small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.35}.rb-q b{font-size:14.5px;color:#fff}.rb-q small{font-size:12.5px;font-weight:400;color:#a3b8be}
.rb-bt{display:flex;justify-content:center;align-items:center;gap:10px}#rpBarra .rb-p{width:42px;height:42px;min-width:42px;border-radius:50%;background:#fff;color:#081216!important}
.rb-l{display:grid;grid-template-columns:52px minmax(0,1fr) 52px;gap:8px;align-items:center;font-size:12px;color:#a3b8be;font-variant-numeric:tabular-nums}.rb-t{text-align:right}
#rpBarra input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:20px;min-height:0;margin:0;padding:0;border:0;background:none;cursor:pointer;--p:0%}
#rpBarra input::-webkit-slider-runnable-track{height:4px;border-radius:9px;background:linear-gradient(90deg,#f2b705 var(--p),rgba(255,255,255,.25) var(--p))}#rpBarra input::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:13px;margin-top:-4.5px;border-radius:50%;background:#fff}
#rpBarra input::-moz-range-track{height:4px;border-radius:9px;background:rgba(255,255,255,.25)}#rpBarra input::-moz-range-progress{height:4px;background:#f2b705;border-radius:9px}#rpBarra input::-moz-range-thumb{width:13px;height:13px;border:0;border-radius:50%;background:#fff}
.rb-o{display:flex;justify-content:flex-end;gap:6px}.rb-er{grid-column:1/-1;margin:0;text-align:center;font-size:13px;color:#ffd97a}.rb-er:empty{display:none}
.rx .bx-bar{display:none}
body.pod-on main#app{padding-bottom:130px}
@media(max-width:1100px){.rv-ver{grid-template-columns:minmax(0,1fr)}.rp{grid-template-columns:minmax(0,1fr)}.rp-bib{display:none}}
@media(max-width:760px){.rv-grade{grid-template-columns:minmax(0,1fr);gap:22px;margin:8px -14px 0}.rv-grade .rv-capa{border-radius:0}.rv-grade .rv-inf{padding:0 14px}.rx-chips{margin:0 -14px;padding-left:14px;padding-right:14px;gap:8px}
 .rv-play{margin:0 -14px;border-radius:0;position:sticky;top:0;z-index:5}.rv-esq{display:contents}.rv-ver{display:block}.rv-ver h1{font-size:18.5px}.rv-dir{margin-top:22px!important}.rx .rv-dir .rv-l{grid-template-columns:140px minmax(0,1fr)}
 .rp{margin:0 -14px}.rp-m{border-radius:0;padding:14px 14px 24px}.rp-rap{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.rp-rap button{grid-template-columns:52px minmax(0,1fr);gap:8px}.rp-rap img{width:52px;height:52px}.rp-rap b{font-size:13px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}.rp-fx .rp-c{flex-basis:146px}.rp-gr{grid-template-columns:repeat(2,minmax(0,1fr))}
 .rp-cab{flex-direction:column;align-items:flex-start;margin:0 -14px;padding:18px 14px;gap:14px}.rp-cab img{width:150px;height:150px}.rp-cab h1{font-size:27px}.rp-e{gap:11px;padding:12px 2px}
 #rpBarra{left:10px;right:10px;bottom:calc(80px + env(safe-area-inset-bottom));grid-template-columns:minmax(0,1fr) auto;gap:6px 8px;padding:8px 10px}body.abas-off #rpBarra{bottom:calc(10px + env(safe-area-inset-bottom))}.rb-c{display:contents}.rb-bt{grid-column:2;grid-row:1;gap:0}.rb-bt [data-b=ant],.rb-bt [data-b=prox]{display:none!important}.rb-l{grid-column:1/-1;grid-row:2;grid-template-columns:auto minmax(0,1fr) auto}.rb-o{grid-column:1/-1;grid-row:3;justify-content:space-between}#rpBarra .rb-q{grid-template-columns:44px minmax(0,1fr)}.rb-q img{width:44px;height:44px}
 body.pod-on main#app{padding-bottom:calc(260px + env(safe-area-inset-bottom))}}
@media(prefers-reduced-motion:reduce){.rv-ab .rv-capa,.rp-pl{transition:none}}`;document.head.appendChild(st);
})();
}catch(e){__falha('relax',e)}

try{
/* números na tela sempre em dia, sem recarregar: Painel, Horas, Desempenho, Mapa, Salvas e Meus erros */
(function(){
const PAGS=['inicio','horas','desempenho','mapa','salvas','erros'];
/* __rev muda a cada gravação (e quando chega progresso de outro aparelho) */
const marca=()=>page+'|'+(window.__rev||0);
let vista='';
const ocupado=()=>{const f=document.activeElement;return !!document.querySelector('#salaFr,#ytPlayer,#app details[open]:not(.mais),#pomoAviso')||!!(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox')||String(getSelection()).length>0};
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);vista=marca();return o};
function confere(){if(document.hidden||!PAGS.includes(page)||ocupado())return;if(marca()===vista)return;const y=scrollY;render();scrollTo(0,y)}
setInterval(confere,10000);
document.addEventListener('visibilitychange',confere);
/* outra aba do mesmo aparelho gravou: usa o que ela gravou */
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;try{const n=JSON.parse(e.newValue);if((n._t||0)<(S._t||0))return;for(const k in DEF)if(n[k]==null)n[k]=DEF[k];S=n;window.__rev++;side();confere()}catch(x){}});
window.__confereTela=confere;
})();
}catch(e){__falha('atualiza',e)}

try{
/* Menu unificado: páginas do mesmo assunto viram um item só no menu, com abas no alto da página.
   Nenhuma página some: o botão de cada uma continua no menu, só que escondido (as abas do celular e o título usam ele). */
(function(){
const GR=[
 {t:'Questões',ic:'📚',p:[['questoes','CACD'],['inst','Instituto'],['slmb','São Luís'],['deslizar','Modo deslizar'],['erros','Revisão'],['salvas','Salvas']]},
 {t:'Resumos',ic:'📝',p:[['vespera','Resumos'],['glossario','Glossário'],['flash','Flashcards']]},
 {t:'Simulados e redação',ic:'✍️',p:[['simulado','Simulados'],['discursivas','Redação e discursivas']]},
 {t:'Agenda e listas',ic:'🗓️',p:[['agenda','Agenda'],['lista','Lista de estudos'],['trilha','Trilha']]},
 {t:'Desempenho',ic:'📈',p:[['desempenho','Desempenho'],['mapa','Mapa de calor']]},
 {t:'Aulas',ic:'🎬',p:[['aulas','Minhas aulas'],['aovivo','Ao vivo']]},
 {t:'Documentos e PDFs',ic:'📄',p:[['materiais','Materiais em PDF'],['documentos','Documentos'],['provas','Provas e editais']]}];
const st=document.createElement('style');st.textContent=`aside button[hidden],aside .grp[hidden]{display:none}
aside button.on-grupo{background:rgba(255,255,255,.1);color:#fff;font-weight:650;box-shadow:inset 3px 0 0 var(--ipe)}
.sub-abas{display:flex;gap:4px;margin:0 0 20px;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
.sub-abas::-webkit-scrollbar{display:none}
.sub-abas button{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:8px 12px;border:0;border-bottom:3px solid transparent;border-radius:0;background:none;color:var(--mut);font:600 15px/1.2 var(--ui);cursor:pointer;white-space:nowrap}
.sub-abas button:hover{color:var(--ink);background:var(--hov)}
.sub-abas button[aria-current]{color:var(--acc);border-bottom-color:var(--acc)}
.sub-abas button:focus-visible{outline:3px solid var(--acc);outline-offset:-3px}
.sub-abas i{font-style:normal;font-size:12px;font-weight:700;padding:1px 7px;border-radius:999px;background:var(--ipe);color:#2a1f00}
.sub-abas ~ #dzAtalho,.sub-abas ~ * #dzAtalho{display:none}
@media(max-width:760px){.sub-abas{margin:-6px -14px 14px;padding:0 6px}.sub-abas button{min-height:44px;padding:8px 11px;font-size:14.5px}}
/* a aba já diz onde você está: o título repetido some da tela (continua lá para leitor de tela) */
#app:has(>.sub-abas)>h1:not(.sala-t),#app:has(>.sub-abas) .dz>h1{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`;document.head.appendChild(st);
/* página principal do grupo de cada página (para a aba de baixo) */
window.__grupoDe=p=>{const g=GR.find(g=>g.p.some(([k])=>k===p));return g?g.p[0][0]:''};
const idDe=b=>((b.getAttribute('onclick')||'').match(/go\('(\w+)'/)||[])[1];
let TEM={},NUM={};
function agrupa(){const sd=document.getElementById('side');if(!sd)return;TEM={};NUM={};
 sd.querySelectorAll('button').forEach(b=>{const k=idDe(b);if(!k||b.closest('.logo'))return;TEM[k]=b;const n=b.querySelector('.badge');if(n)NUM[k]=n.textContent});
 for(const g of GR){const L=g.p.filter(([k])=>TEM[k]);if(L.length<2)continue;const cab=TEM[L[0][0]];
  L.slice(1).forEach(([k])=>{TEM[k].hidden=true});
  const soma=L.reduce((s,[k])=>s+(+NUM[k]||0),0);
  cab.innerHTML=`<span class="ic">${g.ic}</span>${g.t}${soma?`<span class="badge">${soma}</span>`:''}`;
  if(L.some(([k])=>k===page)){cab.classList.add('on-grupo');cab.setAttribute('aria-current','page')}}
 /* título de seção que ficou sem nenhum item visível */
 sd.querySelectorAll('.grp').forEach(h=>{let v=false;for(let e=h.nextElementSibling;e&&e.tagName==='BUTTON';e=e.nextElementSibling)if(!e.hidden)v=true;h.hidden=!v})}
/* dentro de um simulado, de uma rodada, de um curso ou de um documento aberto as abas saem da frente */
function ocupado(){try{if(page==='simulado')return !!(SIM&&!SIM.fim&&document.getElementById('tm'));
 if(page==='deslizar')return !document.querySelector('#app .dz-ini');
 if(page==='aulas')return AC!==null;
 if(page==='vespera')return !!document.querySelector('#app .rs');if(page==='glossario')return !document.querySelector('#app .gl-f');
 if(page==='documentos'){const h=document.querySelector('#app h1');return !h||h.textContent.trim()!=='Documentos'}}catch(e){}return false}
function abas(){const app=document.getElementById('app'),at=app.querySelector(':scope > .sub-abas'),g=GR.find(g=>g.p.some(([k])=>k===page)),L=g?g.p.filter(([k])=>TEM[k]):[];
 if(L.length<2||ocupado()){if(at)at.remove();return}
 if(at&&at.dataset.p===page&&at===app.firstElementChild)return;if(at)at.remove();
 const n=document.createElement('nav');n.className='sub-abas';n.dataset.p=page;n.setAttribute('aria-label',g.t);
 n.innerHTML=L.map(([k,t])=>`<button type="button" data-k="${k}"${k===page?' aria-current="page"':''}>${t}${NUM[k]?`<i>${NUM[k]}</i>`:''}</button>`).join('');
 n.onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.k!==page)go(b.dataset.k)};
 app.prepend(n);const c=n.querySelector('[aria-current]');if(c&&n.scrollWidth>n.clientWidth)n.scrollLeft=Math.max(0,c.offsetLeft-n.clientWidth/2+c.offsetWidth/2)}
/* trocar de página não refaz o menu: só muda qual item fica aceso. Ele é refeito quando os números ou as provas escolhidas mudam */
let sigM='',sigP='';const s0=window.side;
const assina=()=>{return(window.__errosN?__errosN():0)+'|'+fcDue().length+'|'+JSON.stringify(S.fontes||{})};
function acende(){const sd=document.getElementById('side');sd.querySelectorAll('button.on,button.on-grupo').forEach(b=>{b.classList.remove('on','on-grupo');b.removeAttribute('aria-current')});
 const b=TEM[page];if(b)b.classList.add('on');for(const g of GR){const L=g.p.filter(([k])=>TEM[k]);if(L.length>1&&L.some(([k])=>k===page)){const c=TEM[L[0][0]];c.classList.add('on-grupo');c.setAttribute('aria-current','page')}}
 window.__visPag&&__visPag()}
window.side=function(){if(window.__arranque)return;const sg=assina(),sd=document.getElementById('side');
 if(sg===sigM&&sd.firstElementChild&&TEM.inicio&&TEM.inicio.isConnected){if(page!==sigP){sigP=page;acende()}return}
 const r=s0.apply(this,arguments);try{agrupa()}catch(e){console.error(e)}sigM=sg;sigP=page;return r};
/* várias telas redesenham a página por conta própria: as abas voltam sozinhas */
new MutationObserver(()=>{try{abas()}catch(e){}}).observe(document.getElementById('app'),{childList:true});
})();
}catch(e){__falha('menu_grupos',e)}

try{
/* Busca geral: páginas, resumos, termos, aulas, fontes, documentos e questões. Abre pela lupa ou com Ctrl+K */
(function(){
const nk=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),limpo=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
let bx=null,antes=null,mais={},T0=0;const C={};
/* cada grupo devolve [texto para procurar, título, detalhe, ação] e é montado uma vez só */
const GR=[
 ['pag','Páginas',()=>MENU.flatMap(g=>g[1]).filter(([k])=>k!=='inicio'||1).map(([k,,t])=>[nk(t),t,'',()=>go(k)]).concat([['boletim atualizacoes novidades','Boletim','',()=>go('boletim')]]),()=>MENU.length],
 ['res','Resumos',()=>window.__rs?__rs.T.map(t=>[nk([t.t,t.m,...t.i.flat(),...t.l.flat(),...t.x.flat()].join(' ')),t.t,t.m,()=>__rsAbre(t.id)]):[],()=>1],
 ['ter','Glossário',()=>window.__rs?__rs.TERMOS.map(x=>[nk(x.n+' '+x.d),x.n,x.d,()=>{go('glossario');__glF('st','');__glF('m','');__glF('q',x.n);const i=document.querySelector('.gl-f input');if(i)i.value=x.n}]):[],()=>1],
 ['aul','Aulas',()=>[...(window.__privOk?(window.AULAS_INST||[]).flatMap((c,i)=>c.aulas.map((a,j)=>[nk(a.t+' '+c.nome),`Aula ${a.n} · ${a.t}`,c.nome,()=>__salaIr(i,j)])):[]),...(window.__ldD||[]).flatMap(d=>d[2].map(t=>[nk(t+' '+d[0]),t,'Linguagem Diplomática · '+d[0],()=>{go('aulas');__aulasEsc('ld')}]))],()=>(window.__privOk?1:0)+'|'+(window.AULAS_INST||[]).length],
 ['fon','Fontes oficiais',()=>(window.__fofD||[]).flatMap(d=>d[1].map(x=>[nk(x[0]+' '+d[0]),x[0],d[0],()=>window.open(x[1],'_blank','noopener')])),()=>1],
 ['doc','Carta da ONU',()=>(window.DOCS||[]).flatMap((d,i)=>(d.caps||[]).flatMap(c=>c.a.map(x=>[nk(`artigo ${x.n} ${x.x}`),`Artigo ${x.n}`,limpo(x.x),()=>{go('documentos');__docAbre(i);__docVai('dc-a'+x.n)}]))),()=>__tem('docs')],
 ['cac','Questões do CACD',()=>__tem('cacd')?Q.map(q=>[nk(q.t+' '+(BL[q.b]||'')),limpo(q.t),`CACD ${q.ano} · ${q.materia} · ${q.ref}`,()=>go('questoes',{busca:q.t.slice(0,70)}),nk(q.t)]):[],()=>__tem('cacd')],
 ['ins','Questões do Instituto',()=>window.__privOk?((window.INST||{}).q||[]).map(q=>[nk(q.t),limpo(q.t),q.m,()=>{go('inst');instSet('m','');instSet('st','');instSet('b',q.t.slice(0,70))}]):[],()=>(window.__privOk?1:0)+'|'+((window.INST||{}).q||[]).length],
 ['slm','Questões de São Luís',()=>{const D=window.__slmb&&__slmb.dados();return D?D.q.map(q=>{const t=q.t.replace(/<[^>]+>/g,' ');return[nk(t),limpo(t),q.m,()=>{go('slmb');slSet('c','');slSet('m','');slSet('st','');slSet('b',t.trim().slice(0,70))}]}):[]},()=>!!(window.__slmb&&__slmb.dados())]];
const pega=([k,,f,v])=>{const s=String(v());if(!C[k]||C[k].s!==s){try{C[k]={s,L:f()}}catch(e){C[k]={s:'',L:[]}}}return C[k].L};
const palavras=t=>__fz.palavras(t),TX=x=>x[0];
/* primeiro como foi escrito; se quase nada aparecer, o mais parecido em cada grupo (abolissao → abolição) */
let PAR='',WS=[];
function acha(txt){const w=palavras(txt);PAR='';WS=w;if(!w.length||w.join('').length<2)return null;const n0=__fz.limpo(txt);
 const ord=(g,m)=>[...m].map(([x,c])=>{const t=x[4]||nk(x[1]);return[c+(t.startsWith(n0)?0:w.every(p=>t.includes(p))?.01:.02),x]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const G1=GR.map(g=>[g,__fz.acha(pega(g),TX,txt,{exato:1}).m]),n=G1.reduce((s,x)=>s+x[1].size,0);if(n>=3)return G1.map(([g,m])=>[g,ord(g,m)]).filter(x=>x[1].length);
 const G2=G1.map(([g,m])=>m.size?[g,m,null]:(r=>[g,r.m,r])(__fz.acha(pega(g),TX,txt)));let b=1e9;for(const[,m]of G2)for(const c of m.values())if(c<b)b=c;const lg=n?.6:b+.6,ws=new Set(n?w:[]);
 for(const x of G2){if(!x[2]||!x[2].ap)continue;for(const[k,c]of x[1])if(c>lg)x[1].delete(k);if(x[1].size)x[2].ws.forEach(a=>ws.add(a))}
 if(!n){for(const[g,m,r]of G2)if(!PAR&&r&&r.ap&&m.size&&Math.min(...m.values())===b){let top=null;for(const[k,c]of m)if(c===b){top=k;break}PAR=__fz.original(r.top,top[1]+' '+top[2]).join(' ')}}
 WS=[...ws];return G2.map(([g,m])=>[g,ord(g,m)]).filter(x=>x[1].length)}
/* mostra o pedaço onde a palavra aparece */
const marca=(s,w)=>{const n=nk(s);if(n.length!==s.length)return esc(s.slice(0,170));let i=-1;for(const p of w){i=n.indexOf(p);if(i>=0)break}const a=i>110?i-60:0,q=s.slice(a,a+170),m=n.slice(a,a+170),u=[];for(const p of w)for(let j=m.indexOf(p);j>=0;j=m.indexOf(p,j+p.length))u.push([j,j+p.length]);
 u.sort((x,y)=>x[0]-y[0]);let o=a?'… ':'',z=0;for(const[x,y]of u){if(x<z)continue;o+=esc(q.slice(z,x))+'<mark>'+esc(q.slice(x,y))+'</mark>';z=y}return o+esc(q.slice(z))+(a+170<s.length?' …':'')};
let ACT=[];
function pinta(){const v=bx.querySelector('input').value,o=bx.querySelector('.bg-r'),R=acha(v),w=WS;ACT=[];
 if(!R){o.innerHTML='';return}if(!R.length){o.innerHTML=`<p class="bg-v">${__tem('cacd')?'Nada encontrado.':'Carregando as questões…'}</p>`;return}
 o.innerHTML=(PAR?`<p class="bg-par">Resultados para <b>${esc(PAR)}</b></p>`:'')+R.map(([g,L])=>{const n=mais[g[0]]?40:4;return`<section><h3>${g[1]} <small>${L.length}</small></h3>${L.slice(0,n).map(x=>{const i=ACT.push(x[3])-1;return`<button type="button" class="bg-i" data-i="${i}"><b>${marca(x[1],w)}</b>${x[2]?`<small>${marca(x[2],w)}</small>`:''}</button>`}).join('')}${L.length>n&&!mais[g[0]]?`<button type="button" class="b bg-m" data-m="${g[0]}">Ver mais</button>`:''}</section>`}).join('')}
function fecha(){if(!bx||bx.hidden)return;bx.hidden=true;document.body.classList.remove('bg-on');if(antes&&antes.isConnected)antes.focus({preventScroll:true})}
function abre(){if(!bx){bx=document.createElement('div');bx.id='bg';bx.setAttribute('role','dialog');bx.setAttribute('aria-modal','true');bx.setAttribute('aria-label','Busca geral');
  bx.innerHTML='<div class="bg-c"><div class="bg-t"><input type="search" placeholder="Buscar no site" aria-label="Buscar no site" autocomplete="off" autocorrect="off" enterkeyhint="search"><button type="button" class="b">Fechar</button></div><div class="bg-r" aria-live="polite"></div></div>';document.body.appendChild(bx);
  bx.querySelector('input').oninput=()=>{mais={};clearTimeout(T0);T0=setTimeout(pinta,120)};bx.querySelector('.bg-t .b').onclick=fecha;
  bx.addEventListener('click',e=>{if(e.target===bx)return fecha();const i=e.target.closest('.bg-i'),m=e.target.closest('.bg-m');if(m){mais[m.dataset.m]=1;pinta()}else if(i){const f=ACT[+i.dataset.i];antes=null;fecha();f()}});
  bx.addEventListener('keydown',e=>{const L=[...bx.querySelectorAll('input,.bg-i')],i=L.indexOf(document.activeElement);if(e.key==='Escape'){e.stopPropagation();fecha()}else if(e.key==='ArrowDown'&&L[i+1]){e.preventDefault();L[i+1].focus()}else if(e.key==='ArrowUp'&&i>0){e.preventDefault();L[i-1].focus()}else if(e.key==='Enter'&&i===0&&L[1]){e.preventDefault();clearTimeout(T0);pinta();const p=bx.querySelector('.bg-i');p&&p.click()}
   else if(e.key==='Tab'){const Z=[...bx.querySelectorAll('input,button')],p=Z[0],u=Z[Z.length-1];if(e.shiftKey&&document.activeElement===p){e.preventDefault();u.focus()}else if(!e.shiftKey&&document.activeElement===u){e.preventDefault();p.focus()}}})}
 antes=document.activeElement;bx.hidden=false;document.body.classList.add('bg-on');const i=bx.querySelector('input');i.focus();i.select();if(i.value)pinta();
 for(const k of['docs','cacd'])if(!__tem(k))__traz(k).then(()=>{if(!bx.hidden&&i.value)pinta()}).catch(()=>{});
 if(window.__slmb&&!__slmb.dados())__slmb.traz().then(()=>{if(!bx.hidden&&i.value)pinta()}).catch(()=>{})}
window.__busca=abre;
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='k'){e.preventDefault();bx&&!bx.hidden?fecha():abre()}});
const bt=document.createElement('button');bt.type='button';bt.id='bgBt';bt.setAttribute('aria-label','Buscar no site');bt.title='Buscar (Ctrl+K)';bt.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>';bt.onclick=e=>{e.stopPropagation();abre()};
const MQ=matchMedia('(max-width:760px)');
function poe(){const t=document.getElementById('topo'),c=document.getElementById('sideCtl');if(MQ.matches){if(t&&bt.parentNode!==t){const n=document.getElementById('topoT');n?n.after(bt):t.appendChild(bt)}}else if(c&&bt.parentNode!==c)c.insertBefore(bt,c.lastElementChild)}
const s0=window.side;window.side=function(){const r=s0.apply(this,arguments);poe();return r};MQ.addEventListener?MQ.addEventListener('change',poe):MQ.addListener(poe);
const st=document.createElement('style');st.textContent=`#sideCtl:has(#bgBt) #fonteBtn{padding:0 8px;font-size:12.5px}#bgBt{flex:none;width:38px;height:38px;display:inline-flex;align-items:center;justify-content:center;padding:0;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#fff;cursor:pointer}#bgBt:hover{background:rgba(255,255,255,.13)}#bgBt svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}#topo #bgBt{width:36px;height:36px;border-radius:50%;margin-left:auto}#bgBt:focus-visible{outline:3px solid var(--ipe);outline-offset:2px}
#bg{position:fixed;inset:0;z-index:260;background:rgba(0,0,0,.55);display:flex;justify-content:center;align-items:flex-start;padding:8vh 16px 16px}#bg[hidden]{display:none}body.bg-on{overflow:hidden}
.bg-c{width:min(720px,100%);max-height:84vh;display:flex;flex-direction:column;background:var(--card);color:var(--ink);border-radius:16px;overflow:hidden}.bg-t{display:flex;gap:8px;padding:12px;border-bottom:1px solid var(--line)}.bg-t input{flex:1;min-width:0;min-height:46px;font-size:17px;margin:0}.bg-t .b{flex:none}
.bg-par{margin:6px 8px 0;font-size:14.5px;color:var(--mut)}.bg-par b{color:var(--ink)}
.bg-r{overflow-y:auto;overscroll-behavior:contain;padding:0 12px}.bg-r section{padding:6px 0 12px}.bg-r h3{margin:10px 8px 4px;font-size:14px;color:var(--mut)}.bg-r h3 small{font-weight:500}
.bg-i{display:block;width:100%;min-height:46px;padding:9px 8px;border:0;border-radius:10px;background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer;line-height:1.4}.bg-i:hover,.bg-i:focus-visible{background:var(--hov);outline:0}.bg-i:focus-visible{box-shadow:inset 0 0 0 2px var(--acc)}.bg-i b{display:block;font-weight:600;font-size:15.5px}.bg-i small{display:block;color:var(--mut);font-size:13.5px}.bg-i mark{background:#f5d76e;color:#111;border-radius:3px}.bg-m{margin:6px 8px}.bg-v{padding:18px 8px;color:var(--mut)}
@media(max-width:760px){#bg{padding:0}.bg-c{width:100%;height:100%;max-height:none;border-radius:0;padding-top:env(safe-area-inset-top)}.bg-r{padding-bottom:calc(20px + env(safe-area-inset-bottom))}}`;document.head.appendChild(st);
})();
}catch(e){__falha('busca',e)}

try{
/* Boletim: página escondida com o que mudou no site em cada dia, e por quê.
   Entrada: estrela no fim do Painel ou "boletim" na busca. Edição nova: acrescentar em cima da lista.
   Cada item: [hora, o que mudou, motivo] */
(function(){
const ED=[
['2026-12-25','Edição de Natal',"Dia 25 e o site ganhou mais presentes que a árvore.",[
 ['16h03','Compartilhar uma nota agora tem duas opções: só quem você aprovar, ou qualquer pessoa com o link. Nas duas você escolhe se a pessoa só lê ou se também edita.','Você pediu para dar a permissão antes de alguém entrar.'],
 ['16h03','O pedido aparece ao mesmo tempo em todos os seus aparelhos, em qualquer página do site. Quando um responde, some dos outros.','Assim você libera do aparelho que estiver na mão.'],
 ['16h03','Quem recebe o link diz o nome uma vez, e o site lembra. No cantinho dele ficam as notas que já abriu, o idioma, o tamanho das letras, o contraste e a opção de menos movimento.','Seus professores vão entrar mais de uma vez.'],
 ['16h03','A página do convidado fala português, inglês, espanhol, francês, alemão e italiano, conforme o navegador da pessoa.','Você tem professores de vários lugares do mundo.'],
 ['16h03','Cancelar links antigos agora tira na hora quem estava dentro e apaga dos servidores a cópia que o link antigo abria.','Antes a pessoa continuava vendo a última versão.'],
 ['15h37','Note: abre notas do Samsung Notes com cada traço editável, no PDF editável e no arquivo .sdocx. O próprio site descobre se o PDF é editável ou comum, e dá para escolher vários arquivos de uma vez','Para você trazer os cadernos antigos sem perder nada.'],
 ['15h37','Note: a caneta-tinteiro ficou igual à do Samsung Notes: fina quando sobe, cheia quando desce. As espessuras 6, 10 e 24 também usam a mesma medida de lá','Medi numa nota sua como a caneta da Samsung engrossa e afina.'],
 ['15h37','Note: folha "Pautado médio", com o mesmo espaço entre linhas do Samsung Notes','É a folha em que você já escreve.'],
 ['15h37','Note: nota grande sobe aos poucos e o outro aparelho baixa sozinho assim que ela termina de subir','Uma nota de 12 páginas chegava vazia no outro aparelho.'],
 ['15h15','Note compartilhado: o traço aparece no outro aparelho enquanto é feito, não só quando você solta. Vale também para laser, formas, borracha e para arrastar fotos','Antes isso só funcionava quando os dois aparelhos conseguiam se ligar direto. Agora existe um segundo caminho rápido pela internet.'],
 ['15h15','Note: 73 modelos de folha, separados em 8 tipos: básicas, redação e prova, estudo, mapas, planejamento, matemática, idiomas, música e desenho','Você pediu mais modelos e que não ficassem avulsos.'],
 ['15h15','Note: arrastar com a caneta rola as filas e as listas, sem clicar no que está embaixo','A caneta abria uma folha quando você só queria ver as outras.'],
 ['15h15','Note: a roda de canetas abre e fecha com movimento. Um risco curto fora dela só fecha; um risco grande fecha e fica na folha','É assim que funciona no Samsung Notes.'],
 ['15h15','Note: ícone novo do laser, e o laser agora aparece para todo mundo que está na nota','Só quem usava via o risco.'],
 ['15h15','Note: entrar pelo menu abre sempre a lista principal','Depois de passar pela lixeira, o site voltava para ela.'],
 ['15h15','Horas: a linha da meta sobe no máximo 1 hora por hora. Se a meta não cabe no horário escolhido, aparece um erro','Não dá para estudar mais de 1 hora em 1 hora.'],
 ['15h15','Horas: ficou um bruto só, que não conta o tempo parado. O antigo saiu da tela','O bruto antigo somava até o tempo em que ninguém estava estudando.'],
 ['15h15','Botão de atualizar com um ! vermelho quando existe versão nova. O site confere de 3 em 3 minutos','Para você saber que tem novidade esperando.'],
 ['15h15','O QR code para ligar aparelhos saiu. Com a conta do GitHub vinculada, o Note liga sozinho','Você não quer escanear código em cada aparelho.'],
 ['14h19','Note: menu "+" com câmera, digitalização, PDF, gravação de voz, áudio, nota adesiva e tabela','São as ferramentas do Samsung Notes que você mandou nas fotos.'],
 ['14h19','Note: ao ouvir uma gravação, a escrita aparece no ritmo em que foi feita. No modo de leitura, tocar num traço leva o som para aquele momento','Serve para rever a aula do ponto em que você anotou.'],
 ['14h19','Note: menu "⋮" com busca dentro da nota e do PDF, modo de leitura, favoritas, marcas, lembrete, bloqueio com senha ou digital, imprimir e salvar em Word, PowerPoint, PDF, imagem, texto ou arquivo do Note','Também estavam nas fotos.'],
 ['14h19','Note: digitalizar acha os cantos da folha, endireita e tira a sombra','A foto de um papel vira uma página limpa.'],
 ['14h19','Note: a escrita selecionada vira texto digitado, usando a IA ligada no site','É o "converter escrita" do Samsung Notes.'],
 ['14h01','Duas abas do site abertas gravavam uma atrás da outra: 92 vezes em uma hora. Agora são no máximo umas 30','O GitHub aceita cerca de 100 gravações por hora e, passando disso, manda esperar.'],
 ['13h46','Note: Histórico. Dá para ver qualquer nota em qualquer momento, até as apagadas para sempre, e voltar para ele. Fica cifrado na sua conta do GitHub: 1.500 traços ocupam uns 70 KB','Você pediu para nunca perder nada, nem quando fizer uma besteira.'],
 ['13h30','Note: canetas, roda e ícones redesenhados. Os ícones são do Phosphor, de uso livre','Você achou o desenho anterior feio, e tinha razão.'],
 ['13h18','Note ao vivo: o que você escreve num aparelho aparece no outro na hora, com a posição da caneta. A mesma nota aberta nos dois faz do tablet uma mesa digitalizadora','A anotação do tablet não aparecia no computador.'],
 ['13h18','Note: link para outra pessoa só ver ou também editar, com várias ao mesmo tempo. Ela abre só a nota, não o resto do site','Seu professor vai poder corrigir a redação junto com você.'],
 ['13h18','Note: aviso quando a nota aberta é apagada em outro aparelho, com botão para recuperar','Você pediu para saber na hora.'],
 ['13h18','Note: Atividade, o registro de tudo o que aconteceu em cada aparelho','Guardar para sempre o que foi feito.'],
 ['12h52','Note: roda de opções com um clique no botão da caneta, com favoritas, cor e espessura. Arrastada até a borda, fica presa ali','No Samsung Notes o botão abre essa roda.'],
 ['12h52','Note: foto aumenta e diminui pelos quatro cantos ou com dois dedos, gira e anda sem travar','Mexer em fotos estava travado, e o tamanho não obedecia.'],
 ['12h52','Note: tempo parado não conta. Pausa de até 1 minuto conta quando você volta a escrever','Parado não é estudo.'],
 ['12h32','O caderno agora se chama Note','Foi o nome que você escolheu.'],
 ['12h32','Note: traço desenhado em quadros pequenos e ponta que se adianta à caneta','O atraso entre a caneta e a tela ainda era grande.'],
 ['12h32','Note: zoom de dois dedos sem travar','A folha inteira era redesenhada a cada mudança de zoom.'],
 ['12h32','Note: no tablet só a caneta escreve, o dedo move','Igual ao Samsung Notes.'],
 ['12h32','Note: com o cadeado, só dois dedos juntos sobem ou descem a folha, e ela não vai para os lados','A folha escapava com um dedo só.'],
 ['12h32','Note: espessuras 6, 10 e 24','São as que você usa no Samsung Notes.'],
 ['12h32','Note: "Apagar" da seleção funciona com o toque e com a caneta, e o que foi apagado não volta mais ao mexer a folha','Dois defeitos que você encontrou.'],
 ['12h32','A busca acha mesmo com erro de digitação','"abolissao" agora encontra "abolição".'],
 ['12h10','Notas no lugar do Rascunho: folhas com zoom de dois dedos, 5 canetas, marca-texto, borracha, laço, formas, fita, laser, texto, imagem e PDF','O rascunho antigo não parecia em nada com o Samsung Notes.'],
 ['12h10','14 modelos de folha e cor do fundo, com as duas folhas de redação que você mandou','Redação, caderno e tabela pedem folhas diferentes.'],
 ['12h10','Botão da caneta apaga, e o traço sai na hora em que a caneta encosta','Havia muito atraso entre encostar e aparecer.'],
 ['11h50','Este boletim','Guardar todas as atualizações num lugar só.'],
 ['11h50','Botão de atualizar','Ver as mudanças sem sair da tela em que você está.'],
 ['11h50','F5 volta para a página em que você estava, na mesma altura','Antes ia sempre para o Painel. Aba nova continua abrindo no Painel.'],
 ['11h50','A linha da meta segue o seu histórico e mostra a chance e o horário de bater a meta','Você pediu um plano feito com os seus padrões, não com um dia inventado.'],
 ['11h50','Horas acumuladas: hora de começar e de terminar','A meta tem que caber no seu dia, não no dia do site.'],
 ['11h50','Cor e opacidade de cada linha do gráfico, tocando nela','Deixar do seu jeito.'],
 ['11h50','Linhas do gráfico no intervalo que você digitar','As opções prontas não bastavam.'],
 ['11h50','Diário recolhido, só com o título','A tabela ocupava a tela toda.'],
 ['11h08','Horas acumuladas: arrastar para escolher um trecho e linhas de 30 em 30 min, 1 em 1 h, 2 em 2 h','Só havia 0, 3 e 6 horas, e não dava para medir um pedaço do dia.'],
 ['11h08','Duração antes do nome de cada aula','Saber quanto tempo a aula toma antes de abrir.'],
 ['11h01','Francês saiu, Espanhol ficou','Você escolheu Espanhol para a segunda fase.'],
 ['10h43','30 resumos, com 240 questões e 212 termos','Vieram em três levas, a manhã inteira.'],
 ['09h12','Hora por hora mostra só do começo do estudo até agora','As horas vazias não serviam para nada.'],
 ['09h03','Glossário com teste, "Dominadas" depois de 3 dias, simulado meio a meio e busca geral','Ideias boas vistas em outros sites de estudo.'],
 ['08h49','Aulas gratuitas do Linguagem Diplomática','Reunir tudo o que já está liberado na sua conta.'],
 ['08h43','158 fontes oficiais em Documentos','Ler tratado e lei direto de quem publicou.'],
 ['08h14','A meta do dia termina entre 18h e 19h','Você não quer estudar até as 21h ou 22h.']]],
['2026-12-24','A véspera',"Ninguém embrulhou nada, mas o gráfico aprendeu a almoçar.",[
 ['23h51','A linha da meta ficou irregular, com faixa do normal','Ninguém estuda em linha reta: tem almoço, banho e distração.'],
 ['23h41','Temas de datas comemorativas, só no dia','Era Natal.'],
 ['20h35','Tempo das questões medido na tela, pergunta quando há dúvida e Rascunho para o tablet','Contar só o estudo de verdade.'],
 ['19h47','Revisão dos erros de todas as provas','Refazer até zerar, no estilo do Anki.'],
 ['19h09','Horas acumuladas com linha da meta','Ver na hora se o dia está adiantado ou atrasado.'],
 ['18h57','Arrastar no gráfico para escolher um trecho','Saber quanto você estudou entre uma hora e outra.'],
 ['10h30','Questões anteriores de São Luís de Montes Belos','Treinar com a prova do concurso mais próximo.']]],
['2026-12-23','O dia do relógio',"Um dia inteiro em volta da mesma pergunta: quanto eu estudei?",[
 ['23h27','Hora por hora em linha, com intervalo à sua escolha','As colunas estavam quadradas demais.'],
 ['23h15','Média por hora e "Meus números" sempre aberto','Os números ficavam escondidos.'],
 ['20h46','O vídeo da aula parou de voltar ao começo','Era um defeito: o player era montado de novo no meio da aula.'],
 ['20h46','Horas com a matéria certa de cada módulo','Havia aula contando na matéria errada.'],
 ['17h04','PDFs ligados às aulas e textos de explicação fora do site','Texto que só explica o site atrapalha.'],
 ['17h00','Tempo parado não conta','1 minuto sem mexer e sem vídeo tocando já é pausa.'],
 ['16h59','Apagar o progresso de um vídeo, todo ou só uma parte','Rever uma aula do zero.'],
 ['16h10','Total de horas até o CACD','Quanto falta e quanto dá por dia.'],
 ['11h15','Primeira abertura mais leve','O site demorava para abrir.'],
 ['11h02','Celular mais limpo e fim da versão antiga piscando na abertura','Você pediu um layout melhor no telefone.'],
 ['07h28','Categoria Repertório','Vídeo bom fora do curso também é estudo, mas de outro tipo.']]],
['2026-12-22','Edição de vídeo',"O descanso virou organizado. O estudo também.",[
 ['19h01','"Para você" sem os vídeos já vistos','Recomendar o que você já viu não ajuda.'],
 ['16h44','História em espanhol e geopolítica em inglês','Descansar praticando idioma.'],
 ['16h32','2.116 vídeos e 45 podcasts em Descanso','Uma plataforma leve, para a hora em que a cabeça cansa.'],
 ['15h59','Painel novo','A tela de entrada mostra a próxima aula e a contagem para São Luís.'],
 ['12h21','Fim da tela quebrada ao abrir','O estilo chegava depois do texto.'],
 ['11h12','Números que se atualizam sozinhos','Não precisar recarregar.'],
 ['11h09','Aulas novas entram no site a cada minuto','O computador envia ao YouTube e o link aparece aqui.'],
 ['10h42','Lista da matéria e botões de aula anterior e próxima','Faltava o botão de próxima aula.'],
 ['08h40','Menu unificado','Havia páginas demais para o mesmo assunto.'],
 ['08h29','Curso completo de São Luís de Montes Belos, com 362 aulas','O concurso mais próximo vem primeiro.']]],
['2026-12-21','Cada coisa na sua matéria',"Matemática para Economia descobriu que era Economia.",[
 ['16h12','Clicar no curso abre a lista, nunca uma aula','A escolha da aula é sua.'],
 ['14h40','Leitura, revisão e redação também têm matéria','Nada de "sem matéria" no gráfico.'],
 ['14h33','Gráfico dos últimos 14 dias por tipo ou por matéria','Ver para onde o tempo foi.'],
 ['14h30','Francês e Espanhol entram na lista de matérias','Faltavam os idiomas.'],
 ['14h17','Confirmar antes de marcar uma aula como vista','Um toque sem querer mudava o progresso.']]],
['2026-12-19','Sem internet',"A edição que funciona até no modo avião.",[
 ['19h35','Lista de aulas compacta','Achar a aula com menos rolagem.'],
 ['11h25','Baixar aula para ver sem internet','Estudar em qualquer lugar.']]],
['2026-12-18','Número um',"Onde começa o registro.",[
 ['15h33','A aula toca direto do HD quando ele está ligado','Vídeo local não trava nem gasta internet.']]]
];
const VK='itin_boletim',lg=()=>{try{return localStorage.getItem(VK)||''}catch(e){return''}},gr=v=>{try{localStorage.setItem(VK,v)}catch(e){}};
const topoEd=()=>ED[0][0]+'|'+ED[0][3].length,dt=d=>new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
window.EXTRA=window.EXTRA||{};
window.EXTRA.boletim=()=>{gr(topoEd());app.innerHTML=`<div class="bol"><div class="bol-c"><svg class="bol-s" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg><h1>Boletim do Itinerário</h1><p>${ED.length} edições, ${ED.reduce((s,e)=>s+e[3].length,0)} mudanças</p></div>
${ED.map((e,i)=>`<details class="bol-e"${i?'':' open'}><summary><b>${e[1]}</b><time datetime="${e[0]}">${dt(e[0])}</time></summary><p class="bol-i">${e[2]}</p><ul>${e[3].map(([h,q,m])=>`<li><time>${h}</time><div><b>${q}</b><span>${m}</span></div></li>`).join('')}</ul></details>`).join('')}
<button type="button" class="b" onclick="go('inicio')">Voltar ao Painel</button></div>`};
/* a estrela no fim do Painel: brilha quando há edição que ainda não foi lida */
const r=window.render;window.render=function(){const o=r.apply(this,arguments);if(page==='inicio'&&!document.getElementById('bolEst')){const b=document.createElement('button');b.type='button';b.id='bolEst';b.className=lg()===topoEd()?'':'nova';b.setAttribute('aria-label','Boletim');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>';b.onclick=()=>go('boletim');app.appendChild(b)}return o};
const st=document.createElement('style');st.textContent=`:root #bolEst{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:26px auto 0;padding:0;border:0;background:none;box-shadow:none;color:var(--mut);opacity:.45}:root #bolEst:hover,:root #bolEst:focus-visible{opacity:1;background:none;color:var(--acc)}#bolEst svg{width:14px;height:14px;fill:currentColor}
#bolEst.nova{color:#c98a12;opacity:.95}#bolEst.nova svg{animation:bolB 2.6s ease-in-out infinite}@keyframes bolB{50%{transform:scale(1.35) rotate(45deg)}}
.bol{max-width:680px;margin:0 auto;padding:26px 24px 30px;border-radius:20px;background:#17132b;color:#f1edff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}.bol-c{text-align:center;margin-bottom:22px}.bol-s{width:30px;height:30px;fill:#ffc94d}.bol h1{color:#fff;margin:10px 0 4px;font-size:27px}.bol-c p{margin:0;color:#b9b0dc;font-size:14.5px}
.bol-e{border-top:1px solid rgba(255,255,255,.16);padding:0;margin:0;background:none}.bol-e summary{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;min-height:52px;padding:14px 0;cursor:pointer;list-style:none}.bol-e summary::-webkit-details-marker{display:none}.bol-e summary b{font-size:18.5px;color:#fff}.bol-e summary time{color:#b9b0dc;font-size:13.5px}.bol-e summary:hover b,.bol-e[open] summary b{color:#ffc94d}.bol-e summary:focus-visible{outline:3px solid #ffc94d;outline-offset:2px;border-radius:6px}
.bol-i{margin:0 0 14px;font-size:15.5px;line-height:1.5;color:#dcd5f7}.bol-e ul{list-style:none;margin:0 0 20px;padding:0;display:grid;gap:13px}.bol-e li{display:grid;grid-template-columns:48px minmax(0,1fr);gap:10px;line-height:1.42}.bol-e li time{color:#ffc94d;font-size:13.5px;font-variant-numeric:tabular-nums;padding-top:2px}.bol-e li b{display:block;font-weight:650;color:#fff}.bol-e li span{display:block;color:#b9b0dc;font-size:14.5px;margin-top:2px}:root .bol>.b{display:block;margin:24px auto 0;background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.22);color:#fff}
@media(max-width:760px){.bol{padding:22px 16px 26px;border-radius:16px}}@media(prefers-reduced-motion:reduce){#bolEst.nova svg{animation:none}}`;document.head.appendChild(st);
window.__bolN=ED.length;
})();
}catch(e){__falha('boletim',e)}

try{
/* arrasta.js: arrastar com a caneta rola a lista, a fila ou a página, em vez de clicar no que está embaixo. Com o mouse vale só nas filas. */
(function(){
const FORA='.nt-area,.nt-rd,.nt-pg,input,select,textarea,[contenteditable],canvas,video,iframe,.hh-p,[data-parado]',FILA='.nt-nv,.nt-gp,.nt-bar,.chips,.nm-fl,[data-fila]';
let a=null,cl=0,rq=0;
const acha=(e,x)=>{for(let n=e;n&&n!==document.documentElement&&n!==document.body;n=n.parentElement){const s=getComputedStyle(n);if(x?n.scrollWidth>n.clientWidth+2&&/auto|scroll/.test(s.overflowX):n.scrollHeight>n.clientHeight+2&&/auto|scroll/.test(s.overflowY))return n}return x?null:document.scrollingElement};
addEventListener('pointerdown',e=>{a=null;cancelAnimationFrame(rq);if(e.button||e.pointerType==='touch'||!e.target.closest||e.target.closest(FORA))return;const m=e.pointerType==='mouse';if(m&&!e.target.closest(FILA))return;const X=acha(e.target,1),Y=m?null:acha(e.target,0);if(X||Y)a={id:e.pointerId,x:e.clientX,y:e.clientY,X,Y,v:0,t:e.timeStamp}},{capture:true,passive:true});
addEventListener('pointermove',e=>{if(!a||e.pointerId!==a.id)return;if(!(e.buttons||e.pressure)){a=null;return}const dx=e.clientX-a.x,dy=e.clientY-a.y;
 if(!a.on){if(Math.hypot(dx,dy)<7)return;a.h=a.X&&Math.abs(dx)>=Math.abs(dy)*.8;a.el=a.h?a.X:a.Y;if(!a.el){a=null;return}a.on=1;a.s=a.h?a.el.scrollLeft:a.el.scrollTop;a.u=a.h?e.clientX:e.clientY;document.documentElement.classList.add('arrastando');try{getSelection().removeAllRanges()}catch(z){}}
 const p=a.h?e.clientX:e.clientY,d=Math.max(1,e.timeStamp-a.t);a.v=a.v*.6+(a.u-p)/d*.4;a.u=p;a.t=e.timeStamp;const s=a.s-(a.h?dx:dy);if(a.h)a.el.scrollLeft=s;else a.el.scrollTop=s},{capture:true,passive:true});
const fim=e=>{if(!a||e.pointerId!==a.id)return;const g=a;a=null;if(!g.on)return;document.documentElement.classList.remove('arrastando');if(e.type!=='pointerup')return;cl=performance.now();let v=e.timeStamp-g.t<60?g.v:0,t=performance.now();
 const f=n=>{const d=Math.min(40,n-t);t=n;if(g.h)g.el.scrollLeft+=v*d;else g.el.scrollTop+=v*d;v*=Math.pow(.996,d);if(Math.abs(v)>.03)rq=requestAnimationFrame(f)};if(Math.abs(v)>.08)rq=requestAnimationFrame(f)};
addEventListener('pointerup',fim,true);addEventListener('pointercancel',fim,true);
/* o toque que terminou um arraste não clica */
addEventListener('click',e=>{if(performance.now()-cl<320&&e.detail){e.preventDefault();e.stopImmediatePropagation()}cl=0},true);
addEventListener('dragstart',e=>{if(a)e.preventDefault()},true);
const s=document.createElement('style');s.textContent='.arrastando,.arrastando *{user-select:none!important;-webkit-user-select:none!important;cursor:grabbing!important;scroll-behavior:auto!important;scroll-snap-type:none!important}';document.head.appendChild(s);
})();
}catch(e){__falha('arrasta',e)}

try{
/* porta.js: pedidos para entrar nas notas. Quem recebe um link "com permissão" bate na porta, e o pedido aparece ao mesmo tempo em todos os aparelhos da pessoa,
   em qualquer página do site. O primeiro que responder resolve, e o cartão some dos outros. Só liga quando existe algum link desse tipo (S.porta). */
(function(){
const ls=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let SL=null,K=null,indo=null,cx=null;const AB=new Map(),FEITO=new Set();
const script=n=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=__arq(n);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)});
const chaves=async()=>window.__rede.chave(await window.__rede.deSemente(ls('itinerario_gh_gist'),'-porta'));
/* endereço que pede permissão; p = o que a pessoa pede: v (ler) ou e (ler e editar) */
window.__portaLink=async(id,p)=>{const k=await window.__rede.deSemente(ls('itinerario_gh_gist'),'-porta'),q=await window.__rede.chave(k);if(!S.porta||!S.porta.on){S.porta={on:1,t:Date.now()};save()}liga();return(window.__SITE||'https://rebliug.github.io/itinerario-cacd/')+'note.html#p.'+window.__rede.pkCurta(q)+'.'+k.ak+'.'+id+'.'+p};
/* a nota, direto do banco deste aparelho; se ainda não chegou aqui, busca o caderno */
const nota=async id=>{const le=()=>new Promise(ok=>{const r=indexedDB.open('itin-notas');r.onupgradeneeded=()=>{r.transaction.abort()};r.onerror=()=>ok(null);r.onsuccess=()=>{const d=r.result;try{const q=d.transaction('n').objectStore('n').get(id);q.onsuccess=()=>{ok(q.result||null);d.close()};q.onerror=()=>{ok(null);d.close()}}catch(e){ok(null);d.close()}}});
 let n=await le();if(!n&&window.__noteCarga){try{await window.__noteCarga();await window.__nr.caderno()}catch(e){}for(let i=0;i<8&&!n;i++){n=await le();if(!n)await new Promise(r=>setTimeout(r,500))}}return n};
function liga(){if(indo||!ls('itinerario_gh_gist'))return indo;return indo=(async()=>{if(!window.__rede)await(window.__trazRede?window.__trazRede():script('rede.js'));K=await chaves();
 SL=await window.__rede.sala(K,{nome:()=>'Guilber',ap:'',confere:true,chega:(m,p)=>{if(m.a==='quer'&&!p.ed)pedido(m.p);else if(m.a==='resp'&&p.ed)some(m.r.id,m.r)}});
 const R=new Set();for(const x of await SL.busca())if(x.d[0]==='r'){R.add(x.c.id);FEITO.add(x.c.id+x.c.t)}
 for(const x of await window.__rede.pedidos(K))if(!R.has(x.c.id)||![...FEITO].some(f=>f===x.c.id+x.c.t))pedido(x.c);
 SL.acompanha(x=>{if(x.d[0]==='r')some(x.c.id,x.c)})})().catch(e=>{console.warn('porta',e);indo=null})}
function some(id,r){if(r)FEITO.add(id+r.t);const c=AB.get(id);if(!c)return;AB.delete(id);c.classList.add('sai');setTimeout(()=>{c.remove();if(cx&&!cx.children.length){cx.remove();cx=null}},260)}
async function pedido(p){if(!p||!p.id||!p.n||!p.dh||FEITO.has(p.id+p.t)||AB.has(p.id))return;AB.set(p.id,document.createElement('div'));const n=await nota(p.n);if(!AB.has(p.id))return;if(!n||!n.k||!n.k.sk||n.dl){AB.delete(p.id);return}
 if(!cx){cx=document.createElement('div');cx.className='pt-cx';cx.setAttribute('aria-live','assertive');document.body.appendChild(cx)}
 const c=document.createElement('div'),nm=String(p.nm||'Alguém').slice(0,30),ini=nm.split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join('');c.className='pt-c';c.setAttribute('role','alertdialog');c.setAttribute('aria-label',nm+' quer entrar em uma nota');
 c.innerHTML=`<span class="pt-i" aria-hidden="true">${E(ini)}</span><p><b>${E(nm)}</b> quer ${p.p==='e'?'editar':'ler'} “${E(n.t)}”<small>${E(p.ap||'')}${p.lg?' · '+E(p.lg):''}</small></p><div class="pt-b"><button type="button" class="b" data-r="n">Recusar</button><button type="button" class="b${p.p==='e'?'':' p'}" data-r="v">Só ler</button><button type="button" class="b${p.p==='e'?' p':''}" data-r="e">Ler e editar</button></div>`;
 AB.set(p.id,c);cx.appendChild(c);c.onclick=async e=>{const b=e.target.closest('button');if(!b||c.classList.contains('indo'))return;c.classList.add('indo');try{await responde(p,n,b.dataset.r)}catch(x){console.warn('porta',x);c.classList.remove('indo')}};
 try{if(document.hidden&&window.Notification&&Notification.permission==='granted')new Notification(nm+' quer entrar na nota',{body:n.t,tag:p.id})}catch(e){}}
async function responde(p,n,q){const RD=window.__rede,r={id:p.id,t:p.t,ok:q==='n'?0:1};if(q!=='n'){const kk=await RD.chave(n.k);r.v=await RD.fechaEnv(p.dh,{t:n.t,ed:q==='e',k:q==='e'?{sk:n.k.sk,ak:n.k.ak}:{pk:RD.pkCurta(kk),ak:n.k.ak}})}
 SL.vivo({a:'resp',r});some(p.id,r);await SL.guarda('r.'+p.id,r);if(window.__nr)window.__nr.reg(q==='n'?'recusou':'permitiu',n,{q:p.nm,e:q==='e'})}
const st=document.createElement('style');st.textContent=`.pt-cx{position:fixed;right:18px;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);z-index:640;display:grid;gap:12px;width:min(390px,calc(100vw - 24px));visibility:visible}.pt-c{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px 13px;align-items:center;padding:16px;border-radius:20px;background:var(--card,#fff);color:var(--ink,#13232a);box-shadow:0 14px 44px rgba(8,28,36,.34);border:1px solid var(--line,#d6dddf);animation:ptE .42s cubic-bezier(.2,1.3,.35,1)}
.pt-c p{margin:0;font-size:15.5px;line-height:1.35}.pt-c small{display:block;margin-top:3px;color:var(--mut,#56676e);font-size:13px}.pt-i{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#e4572e;color:#fff;font-weight:750;font-size:17px;animation:ptT 1.1s .3s ease-in-out 2}.pt-b{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pt-b .b{min-height:44px;padding:0 6px}.pt-c.indo{opacity:.6;pointer-events:none}.pt-c.sai{animation:ptS .24s ease-in forwards}
@keyframes ptE{from{transform:translateY(26px) scale(.94);opacity:0}}@keyframes ptS{to{transform:translateX(40px);opacity:0}}@keyframes ptT{0%,100%{transform:none}25%{transform:rotate(-13deg)}75%{transform:rotate(13deg)}}@media(max-width:900px){.pt-cx{right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 82px)}}@media(max-width:620px){.pt-cx{left:12px;width:auto}}@media(prefers-reduced-motion:reduce){.pt-c,.pt-i{animation:none!important}}`;document.head.appendChild(st);
/* aparelho que ainda não sabia do link recebe o aviso pelo progresso */
const vê=()=>{if(!SL&&typeof S!=='undefined'&&S.porta&&S.porta.on)liga()};setTimeout(vê,2500);setInterval(vê,4000);
window.__porta={get abertos(){return[...AB.keys()]},liga};
})();
}catch(e){__falha('porta',e)}

try{
/* Partida: todos os módulos já carregaram, então menu e tela são montados uma vez só.
   Antes de mostrar, espera o sw.js dizer se saiu versão nova (ele confere na internet enquanto o site carrega):
   se saiu, recarrega já na nova, sem mostrar a antiga. Com internet ruim não espera: abre com o que está guardado. */
(function(){
const VK='itin_volta',TK='itin_troca',ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
const SW=navigator.serviceWorker,TEM=!!SW&&(location.protocol==='https:'||/^(localhost|127\.)/.test(location.hostname));
const MINHA=(document.querySelector('meta[name=versao]')||{}).content||'';
let mostrou=false,nova=false,alvo='',mexeu=false,saiu=0,pediu=0,segue=null;
/* recarregou por causa de versão nova: volta para a mesma tela, no mesmo ponto */
let volta=null;try{volta=JSON.parse(ss.get(VK)||'null')}catch(e){}ss.set(VK,null);
if(!volta||!volta.p||Date.now()-volta.t>60000)volta=null;
/* F5 (ou voltar de outro site): abre onde estava. Aba nova começa no Painel, porque o sessionStorage é de cada aba */
const AK='itin_aqui';let nav='';try{nav=performance.getEntriesByType('navigation')[0].type}catch(e){}
if(!volta&&(nav==='reload'||nav==='back_forward'))try{volta=JSON.parse(ss.get(AK)||'null');if(!volta||!volta.p)volta=null}catch(e){volta=null}
const OND=window.__onde||{};
if(volta){page=volta.p;if(volta.F)F=Object.assign(F,volta.F);if(volta.o!=null&&OND[page])try{OND[page].poe(volta.o)}catch(e){}}
/* o que está na tela agora: página, filtros, o que foi aberto dentro dela e a altura */
const aqui=b=>{const o={p:page,F,y:Math.round(scrollY),t:Date.now()};if(b)o.b=1;if(OND[page])try{const v=OND[page].le();if(v!=null)o.o=v}catch(e){}return o};
const guarda=()=>{if(mostrou)ss.set(AK,JSON.stringify(aqui()))};
addEventListener('pagehide',guarda);addEventListener('beforeunload',guarda);
/* volta para a altura em que estava; insiste um pouco, porque aulas e questões chegam depois. Para se ele mexer na tela */
const rola=y=>{if(!y)return;let n=0;const f=()=>{if(mexeu||++n>40)return;const d=Math.abs(scrollY-y)>2;if(d)scrollTo(0,y);if(d||n<5)setTimeout(f,90)};requestAnimationFrame(f)};
function mostra(){if(mostrou)return;mostrou=true;clearTimeout(segue);window.__arranque=false;
 try{side()}catch(e){console.error(e);window.__erroGuarda&&__erroGuarda('partida, menu',e)}
 try{const s={p:page,F:JSON.parse(JSON.stringify(F))};if(page==='aulas'&&AC!=null)s.ac=AC;history.replaceState(s,'')}catch(e){}
 render();const q=document.getElementById('esq');if(q)q.remove();
 if(volta)rola(volta.y);
 if(volta&&volta.b)recado('Site atualizado.');
 /* com a tela pronta: primeiro as aulas (já pedidas), depois os textos das questões do CACD, sem atrapalhar */
 Promise.resolve(window.__privCarga).catch(()=>{}).then(()=>(window.requestIdleCallback||(f=>setTimeout(f,200)))(()=>__traz('cacd').catch(()=>{}),{timeout:1500}))}
/* nada tocando, nada sendo escrito, nenhuma rodada, simulado ou janela aberta */
const livre=()=>{if(!mostrou)return true;const f=document.activeElement;
 if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox')return false;
 if(document.querySelector('#salaFr,#ytPlayer,#app iframe,#app video,#rpBarra:not([hidden]),#lt.on,#pomoAviso,body.menu-on,.dz-q,#rsc'))return false;
 try{if(page==='teste'||page==='simulado'&&SIM&&!SIM.fim||page==='flash'&&FCI||page==='discursivas'&&DI!=null||page==='deslizar'&&!document.querySelector('.dz-ini'))return false}catch(e){}return true};
/* só tenta uma vez cada versão, para nunca ficar recarregando em círculo */
function troca(){if(!nova||!livre()||ss.get(TK)===alvo)return false;ss.set(TK,alvo);
 ss.set(VK,JSON.stringify(mostrou?aqui():Object.assign(volta||{p:page,F,y:0},{t:Date.now()})));location.reload();return true}
/* botão de atualizar: busca a versão nova e volta para a mesma tela, no mesmo ponto */
const bt=document.createElement('button');bt.type='button';bt.id='atuBtn';bt.title='Atualizar o site';bt.setAttribute('aria-label','Atualizar o site');
bt.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4L3 9.5"/><path d="M3 4v5.5h5.5"/><path d="M4 13a8 8 0 0 0 14.3 4L21 14.5"/><path d="M21 20v-5.5h-5.5"/></svg>';
let pedido=null,rc=null;
function recado(t){if(!rc){rc=document.createElement('div');rc.id='atuMsg';rc.setAttribute('role','status');document.body.appendChild(rc)}rc.textContent=t;rc.classList.add('on');clearTimeout(rc._t);rc._t=setTimeout(()=>rc.classList.remove('on'),2600)}
const marcaBt=()=>{bt.classList.toggle('tem',nova);bt.title=nova?'Versão nova: atualizar':'Atualizar o site';bt.setAttribute('aria-label',bt.title)};
const solta=t=>{clearTimeout(pedido);pedido=null;bt.classList.remove('gira');bt.disabled=false;if(t)recado(t)};
const jaVai=()=>{ss.set(TK,alvo);ss.set(VK,JSON.stringify(aqui(true)));location.reload()};
bt.onclick=()=>{if(pedido)return;if(navigator.onLine===false)return recado('Sem internet.');if(!TEM||!SW.controller){ss.set(VK,JSON.stringify(aqui(true)));location.reload();return}
 bt.classList.add('gira');bt.disabled=true;pedido=setTimeout(()=>{if(nova)jaVai();else solta('Não deu para conferir agora.')},20000);pede(false)};
/* com o menu lateral escondido (computador), o botão fica embaixo do ☰ */
let ond=null;const poe=()=>{if(!ond)return;const[t,c,cel]=ond,d=cel?t:document.body.classList.contains('menu-fechado')?document.body:c;if(d&&bt.parentNode!==d)d.appendChild(bt)};
window.__atuBt=(t,c,cel)=>{ond=[t,c,cel];poe()};new MutationObserver(poe).observe(document.body,{attributes:true,attributeFilter:['class']});window.__encaixaTopo&&__encaixaTopo();
if(!TEM){mostra();return}
const ate=ms=>{clearTimeout(segue);segue=setTimeout(mostra,Math.max(0,ms-performance.now()))};
SW.addEventListener('message',e=>{const d=e.data||{};
 if(d.itin==='baixando'){if(!mostrou){ate(8000);const q=document.getElementById('esq');if(q)q.classList.add('nova')}return}
 if(d.itin!=='versao'||!d.v)return;nova=!!MINHA&&d.v!==MINHA;alvo=d.v;marcaBt();if(pedido&&mostrou){if(nova)jaVai();else solta('Já está na versão mais nova.');return}
 if(!mostrou){if(!(nova&&troca()))mostra()}
 else if(nova&&!mexeu&&performance.now()<20000)troca()});
if(SW.startMessages)SW.startMessages();
const pede=x=>{pediu=Date.now();const m={itin:'confere',extras:!!x};if(SW.controller)SW.controller.postMessage(m);else SW.ready.then(r=>r.active&&r.active.postMessage(m)).catch(()=>{})};
for(const n of['pointerdown','keydown','wheel','touchmove'])addEventListener(n,()=>{mexeu=true},{capture:true,passive:true,once:true});
/* primeira visita (ainda sem cópia) ou sem internet: mostra direto; senão espera a resposta por até 1 segundo desde o começo */
if(SW.controller&&navigator.onLine!==false){pede(false);ate(1000)}else{mostra();if(navigator.onLine!==false)pede(false)}
SW.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
/* daqui a pouco adianta o que ainda não foi baixado (vídeos, imagem em imagem) */
setTimeout(()=>pede(true),6000);
/* com o site aberto, confere de 3 em 3 minutos: se saiu versão nova, o botão de atualizar ganha o ! */
setInterval(()=>{if(!document.hidden&&!nova&&navigator.onLine!==false&&Date.now()-pediu>170000)pede(false)},30000);
/* ao sair, já confere: se tiver versão nova, ela entra na volta */
document.addEventListener('visibilitychange',()=>{if(document.hidden){saiu=Date.now();if(Date.now()-pediu>60000)pede(false);return}
 if(nova&&Date.now()-saiu>5000)troca();else if(Date.now()-pediu>300000)pede(false)});
window.__versaoNova=()=>nova;
})();
}catch(e){__falha('partida',e)}
