/* Núcleo do site: dados, progresso, navegação e as telas do CACD */
const D=window.DADOS,Q=D.q,BL=D.blocos,byId=Object.fromEntries(Q.map(q=>[q.id,q]));
const MAT=[...new Set(Q.map(q=>q.materia))].sort(),ANOS=[...new Set(Q.map(q=>q.ano))].sort((a,b)=>b-a);
const KEY='itinerario_cacd_v1';
let S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
const DEF={resp:{},hist:[],fav:{},nota:{},sims:[],dias:[],fc:{},fcp:[],agenda:{},disc:{},cor:[],ia:{prov:'',url:'http://localhost:11434',modelo:'qwen2.5:3b',chave:'',cmodelo:'claude-sonnet-5-5',ajuda:true,cpl:70},expl:{},aulaOk:{}};for(const k in DEF)if(S[k]==null)S[k]=DEF[k];
window.__okMarca=(v,el)=>{if(navigator.webdriver||!confirm(v?'Marcar esta aula como assistida?':'Desmarcar esta aula como assistida?')){if(el)el.checked=!v;return false}return true};
window.__rev=0;
const save=()=>{if(window.__soLe)return;window.__rev++;window.__ghSync&&window.__ghSync();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){window.__erroGuarda&&__erroGuarda('salvar',e);if(!window.__semEspaco){window.__semEspaco=1;(window.__avisoErro||alert)('⚠️ Não consegui salvar o progresso neste aparelho (a memória do navegador pode estar cheia). Se a sincronização estiver ligada, ele continua indo para o online.')}}};
const dstr=d=>{const z=new Date(d);return z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0')};
const hoje=()=>dstr(Date.now());
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>(Math.round(n*100)/100).toLocaleString('pt-BR');const pct=x=>Math.round(x*100)+'%';
const app=document.getElementById('app');
const MENU=[['Estudo',[['inicio',__ico('casa'),'Painel'],['questoes',__ico('questoes'),'Banco de questões'],['inst',__ico('banco'),'Questões do Instituto'],['slmb',__ico('cidade'),'São Luís de Montes Belos'],['simsl',__ico('simulado'),'Simulado São Luís'],['deslizar',__ico('desliza'),'Modo deslizar'],['erros',__ico('cerebro'),'Revisão dos erros'],['salvas',__ico('estrela'),'Questões salvas'],['rascunho',__ico('note'),'Anotações'],['simulado',__ico('simulado'),'Simulados'],['discursivas',__ico('pena'),'Redação e discursivas'],['wiki',__ico('glossario'),'Wiki'],['vespera',__ico('resumo'),'Resumos'],['glossario',__ico('glossario'),'Glossário'],['flash',__ico('cartas'),'Flashcards'],['aulas',__ico('aula'),'Minhas aulas'],['baixadas',__ico('baixar'),'Aulas baixadas'],['aovivo',__ico('vivo'),'Aulas ao vivo'],['livros',__ico('livro'),'Livros'],['materiais',__ico('livros'),'Materiais em PDF'],['documentos',__ico('docs'),'Documentos'],['provas',__ico('prova'),'Provas e editais']]],
 ['Planejamento',[['horas',__ico('horas'),'Horas de estudo'],['analise',__ico('ideia'),'Análise'],['agenda',__ico('agenda'),'Agenda'],['lista',__ico('lista'),'Lista de estudos'],['trilha',__ico('bussola'),'Trilha'],['desempenho',__ico('grafico'),'Desempenho'],['mapa',__ico('fogo'),'Mapa de calor']]],
 ['Descanso',[['treino',__ico('halter'),'Treino'],['videos',__ico('tv'),'Vídeos'],['podcasts',__ico('fone'),'Podcasts']]],
 ['Provas do Inep',[['enem',__ico('enem'),'Enem e Encceja'],['teste',__ico('alvo'),'Teste de nota']]],
 ['Ajustes',[['meuhd',__ico('disco'),'Meu HD'],['backup',__ico('arquivo'),'Backup do progresso'],['alarme',__ico('alvo'),'Alarme de foco']]]];
/* robô do WhatsApp e Claude Code (robo.js): só no programa do Windows, na conta do dono */
try{if(/ItinApp/.test(navigator.userAgent)&&/Windows/.test(navigator.userAgent)&&localStorage.getItem('itinerario_gh_chave'))MENU[MENU.length-1][1].unshift(['robo',__ico('conversa'),'Robô e Claude'])}catch(e){}
let page='inicio',F={ano:'',mat:'',turno:'',st:'',busca:'',pg:0};
/* enquanto os módulos carregam ninguém desenha: menu e tela são montados uma vez só, no fim (partida.js) */
window.__arranque=true;
function side(){if(window.__arranque)return;const nE=window.__errosN?__errosN():0,nF=fcDue().length;
 document.getElementById('side').innerHTML=`<div class="logo">Itinerário <i>CACD</i></div>`+MENU.map(([g,it])=>`<div class="grp">${g}</div>`+it.map(([k,ic,t])=>`<button class="${k==page?'on':''}" onclick="go('${k}')"><span class="ic" style="--ic:${window.__corPg?__corPg(k):''}">${ic}</span>${t}${k=='erros'&&nE?`<span class="badge">${nE}</span>`:''}${k=='flash'&&nF?`<span class="badge">${nF}</span>`:''}</button>`).join('')).join('')}
function go(p,f){if(TICK&&page==='simulado'&&SIM&&!SIM.fim&&p!=='simulado'&&!confirm('Sair do simulado em andamento? Ele continua salvo e você pode voltar.'))return;page=p;if(f)F=Object.assign({ano:'',mat:'',turno:'',st:'',busca:'',pg:0},f);side();render();scrollTo(0,0)}
/* a tela precisa dos textos das questões e eles ainda não chegaram: avisa que está carregando e desenha assim que chegarem */
let esperando='';
function espera(p,falta){app.innerHTML='<div class="espera" role="status"><i></i><i></i><i></i><p>Carregando…</p></div>';if(esperando===p)return;esperando=p;
 Promise.all(falta.map(__traz)).then(()=>{if(esperando===p)esperando='';if(page===p)render()},e=>{if(esperando===p)esperando='';window.__erroGuarda&&__erroGuarda('textos',e);
  if(page===p)app.innerHTML='<div class="card" role="alert"><b>Não consegui carregar as questões</b><p class="sub">Elas ainda não foram baixadas neste aparelho. Confira a internet.</p><button type="button" class="b p" onclick="render()">Tentar de novo</button></div>'})}
function render(){if(window.__arranque)return;const falta=(window.__PRECISA[page]||[]).filter(k=>!__tem(k));if(falta.length)return espera(page,falta);const X=window.EXTRA||{},P={inicio,questoes,salvas,flash,discursivas,simulado,agenda,trilha,desempenho,mapa,provas,backup,ia,aulas};let f=X[page]||P[page];
 /* página que não existe mais (link antigo, versão antiga salva): volta ao Painel em vez de quebrar */
 if(typeof f!=='function'){window.__erroGuarda&&__erroGuarda('página desconhecida','página "'+page+'"');page='inicio';f=X.inicio||P.inicio}
 document.body.classList.toggle('pg-treino',page==='treino');
 try{f()}catch(e){console.error(e);if(window.__telaErro)__telaErro(e,page);else throw e}}

/* ---------- respostas e estatística ---------- */
function marca(id,r,chute){window.PIN&&PIN.add(id);const q=byId[id],ok=q.g==='X'?null:r===q.g,T0=Date.now();{const p=S.resp[id],ps=p?(p.s!=null?p.s:p.ok?(p.errou?1:(p.n||1)):0):0,pe=p?(p.e!=null?p.e:(p.errou||p.ok===false?1:0)):0;S.resp[id]={r,ok,chute:!!chute,t:T0,n:(p?.n||0)+1,errou:(p?.errou)||ok===false,s:ok===true?ps+1:ok===false?0:ps,e:pe+(ok===false?1:0)}}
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
 app.innerHTML=`<div class="card hero"><h1>${window.__ola?__ola():'Olá!'}</h1><p>${new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})}</p>
 <div class="bar" style="margin:0"><button class="b g" onclick="go('questoes',{mat:'${foco}',st:'nao'})">Praticar ${foco}</button><button class="b" onclick="go('simulado')">Fazer simulado</button>${fcDue().length?`<button class="b" onclick="go('flash')">Revisar ${fcDue().length} flashcards</button>`:''}</div><div class="hero-por" id="heroPor">${porq}</div></div>
 ${ag.length?`<div class="card ag-hoje"><b>Agenda de hoje</b>${ag.map(b=>`<div class="blk ${b.ok?'done':''}"><span>${esc(b.h)} · ${esc(b.m)} · ${b.n} itens</span></div>`).join('')}</div>`:''}
 <div class="grid" style="margin-top:14px">
  <div class="card kpi"><small>Itens respondidos</small><b>${resp}</b><small>de ${Q.length} · ${pct(resp/Q.length)} do acervo</small></div>
  <div class="card kpi"><small>Taxa de acerto</small><b>${st.tot?pct(st.taxa):'–'}</b><small>${st.c} certos · ${st.e} errados</small></div>
  <div class="card kpi"><small>Nota líquida (+1 / −0,25)</small><b>${fmt(st.nota)}</b><small>regra rigorosa (+1/−1): ${fmt(st.c-st.e)}</small></div>
  <div class="card kpi"><small>Dias seguidos</small><b>${__ico('fogo')} ${seguidos()}</b><small>${S.dias.length} ${S.dias.length===1?'dia':'dias'} de estudo no total</small></div>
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
 ${BL[q.b]?`<button class="b txtbtn" onclick="abreTexto('${q.id}')">${__ico('livro')} Ler o texto</button>`:''}
 <div class="txt">${esc(q.t)}</div>
 <div class="ans${q.alt?' ans-alt':''}">${(q.alt?q.alt.map((a,k)=>['ABCDE'[k],'ABCDE'[k]+') '+esc(a)]):[['C','Certo'],['E','Errado']]).map(([v,lab])=>`<button class="b ${modo==='sim'?(SIM.r[q.id]===v?'sel':''):(r&&r.r===v?'sel '+(q.g==='X'?'':r.ok?'acerto':'erro'):(r&&!r.ok&&q.g===v?'gab':''))}" title="Clique de novo para desmarcar" onclick="resp('${q.id}','${v}','${modo}')">${lab}</button>`).join('')}
 ${modo==='sim'&&SIM.r[q.id]?`<button class="b" onclick="limpa('${q.id}')">Deixar em branco</button>`:''}
 ${modo==='sim'||!r?`<label class="chute"><input type="checkbox" id="ch${q.id}" ${modo==='sim'&&SIM.ch[q.id]?'checked':''}> <span>chutei</span></label>`:''}</div>
 ${modo!=='sim'&&r?fb(q,r):''}</div>`}
function fb(q,r){const note=`<textarea class="note" placeholder="Sua anotação sobre este item" onchange="S.nota['${q.id}']=this.value;if(!this.value)delete S.nota['${q.id}'];save()">${esc(S.nota[q.id]||'')}</textarea>`;
 if(q.g==='X')return`<div class="fb nul"><b>Item anulado pela banca (não conta ponto).</b>${esc(q.c)}${window.vidQ?vidQ(q.id,''):''}${note}</div>`;
 return `<div class="fb ${r.ok?'ok':'bad'}"><b>${r.ok?'✔ Você acertou.':'✘ Você errou.'} Gabarito oficial: ${q.alt?'LETRA '+q.g:q.g==='C'?'CERTO':'ERRADO'}</b>${q.c?esc(q.c):'<span style="color:var(--mut)">Comentário ainda não escrito para este item.</span>'}${vidQok(q.id,'',r.ok)}${note}</div>`}
/* acertou: os vídeos ficam guardados num link pequeno no canto, só para aprofundar; errou: aparecem abertos */
function vidQok(id,as,ok){const h=window.vidQ?vidQ(id,as):'';return h&&ok?`<details class="vq-mais"><summary>🎥 Ver vídeos explicativos</summary>${h}</details>`:h}
window.vidQok=vidQok;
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
 <div class="chips rolo">${btFiltros([F.ano,F.mat,F.turno,F.busca].filter(Boolean).length)}${(()=>{const sv=F.st;F.st='';const B=filtra();F.st=sv;const R=q=>S.resp[q.id],cn={'':B.length,fei:B.filter(R).length,cert:B.filter(q=>R(q)&&R(q).ok).length,err:B.filter(q=>R(q)&&R(q).ok===false).length,nao:B.filter(q=>!R(q)).length,fav:B.filter(q=>S.fav[q.id]).length,anul:B.filter(q=>q.g==='X').length};return [['','Todos'],['fei',__ico('mao')+' Marcados'],['cert',__ico('certo')+' Certos'],['err',__ico('errado')+' Errados'],['nao','Não respondidos'],['fav',__ico('estrela')+' Salvos'],['anul','Anulados']].map(([v,t])=>`<button type="button" class="chip${F.st===v?' on':''}" ${F.st===v?'aria-pressed="true"':''} onclick="PIN.clear();F.st='${v}';F.pg=0;render()">${t} <span class="chip-n">${cn[v]}</span></button>`).join('')})()}</div></div>
 ${L.slice(F.pg*POR,F.pg*POR+POR).map(q=>qCard(q,'q')).join('')||'<div class="empty">Nenhum item com esses filtros.</div>'}${pager(pgs)}`}
function pager(pgs){return `<div class="pager"><button class="b" ${F.pg?'':'disabled'} onclick="F.pg--;render();scrollTo(0,0)">‹ Anterior</button><span>${F.pg+1} / ${pgs}</span><button class="b" ${F.pg<pgs-1?'':'disabled'} onclick="F.pg++;render();scrollTo(0,0)">Próxima ›</button></div>`}
/* listas compridas (salvas e erros): 15 por página, cada uma lembra a sua */
const PGL={};window.__pgL=(k,d)=>{PGL[k]=(PGL[k]||0)+d;render();scrollTo(0,0)};
function fatia(k,L){const POR=15,n=Math.max(1,Math.ceil(L.length/POR)),p=PGL[k]=Math.max(0,Math.min(PGL[k]||0,n-1));
 return L.slice(p*POR,p*POR+POR).map(q=>qCard(q,'q')).join('')+(n>1?`<div class="pager"><button class="b" ${p?'':'disabled'} onclick="__pgL('${k}',-1)">‹ Anterior</button><span>${p+1} / ${n}</span><button class="b" ${p<n-1?'':'disabled'} onclick="__pgL('${k}',1)">Próxima ›</button></div>`:'')}
function salvas(){const L=Q.filter(q=>S.fav[q.id]||S.nota[q.id]);
 app.innerHTML=`<h1>Questões salvas</h1><div class="bar"><button type="button" class="b" onclick="go('erros')">‹ Revisão</button></div><p class="sub">${Object.keys(S.fav).length} favoritos · ${Object.keys(S.nota).length} itens com anotação</p>${L.length?fatia('salvas',L):'<div class="empty">Nenhuma questão salva.</div>'}`}

/* ---------- simulados ---------- */
let SIM=S.simAtual||null,TICK=null;const saveSim=()=>{S.simAtual=SIM;save()};
function simulado(){if(SIM&&!SIM.fim)return simRun();
 /* página só de simulados: o último resultado em cima, as três formas de começar e o histórico em lista curta */
 const H=S.sims.slice().sort((a,b)=>(b.d||0)-(a.d||0)),nE=Q.filter(q=>S.resp[q.id]&&S.resp[q.id].ok===false).length;
 const pc=s=>s.n?Math.round(s.nota/s.n*100):0,ul=H[0],u5=H.slice(0,5),med=u5.length?Math.round(u5.reduce((a,s)=>a+pc(s),0)/u5.length):0;
 const tm=seg=>{const m=Math.round((seg||0)/60);return m>=60?Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):''):m+'min'},tot=S.sims.reduce((a,s)=>a+(s.dur||0),0);
 const dt=d=>new Date(d).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).replace(',',' ·');
 const vis=new Set(MENU.flatMap(g=>g[1]).map(x=>x[0])),outros=[['ssol',__ico('maos'),'Simulado Solidário','CPA Bahia'],['teste',__ico('alvo'),'Teste de nota','Enem e Encceja']].filter(x=>vis.has(x[0]));
 app.innerHTML=`<h1>Simulados</h1>
 ${ul?`<div class="card sim-res"><div><small>Último</small><b>${fmt(ul.nota)}</b><small>${pc(ul)}% da nota máxima</small></div><div><small>Média dos últimos ${u5.length}</small><b>${med}%</b><small>da nota máxima</small></div><div><small>Feitos</small><b>${H.length}</b><small>${tot?tm(tot)+' de prova':'simulados'}</small></div></div>`:''}
 <div class="sim-op">
  <div class="card"><b>${__ico('arquivo')} Prova oficial completa</b>
   <div class="bar"><select id="oa" aria-label="Ano da prova">${ANOS.map(a=>`<option>${a}</option>`).join('')}</select><select id="ot" aria-label="Turno"><option>manhã</option><option>tarde</option></select></div>
   <label class="sim-chk"><input type="checkbox" id="otm" checked> Com tempo (5 h por turno)</label>
   <button type="button" class="b p sim-go" onclick="simOficial()">Começar prova</button></div>
  <div class="card"><b>${__ico('quebra')} Montar simulado</b>
   <div class="chips" id="chm">${MAT.map(m=>`<button type="button" class="chip" aria-pressed="false" onclick="this.classList.toggle('on');this.setAttribute('aria-pressed',this.classList.contains('on'))">${m}</button>`).join('')}</div>
   <div class="bar"><select id="sq" aria-label="Quantidade de itens">${[10,20,30,50,73,100].map(n=>`<option value="${n}">${n} itens</option>`).join('')}</select></div>
   <label class="sim-chk"><input type="checkbox" id="smeio" checked> Metade Certo, metade Errado</label>
   <details class="sim-mais"><summary>Mais opções</summary>
    <div class="bar"><select id="sa" aria-label="Ano"><option value="">Todos os anos</option>${ANOS.map(a=>`<option>${a}</option>`).join('')}</select>
    <select id="sn" aria-label="Ordem dos itens"><option value="peso">Pelo meu histórico (erradas mais, dominadas menos)</option><option value="nao">Priorizar não respondidos</option><option value="err">Priorizar errados</option><option value="">Aleatório</option></select></div>
    <label class="sim-chk"><input type="checkbox" id="stm" checked> Cronômetro no ritmo da prova</label></details>
   <button type="button" class="b p sim-go" onclick="simStart()">Gerar simulado</button></div>
  <div class="card"><b>${__ico('errado')} Refazer meus erros</b><p class="sub">${nE?`${nE} ${nE===1?'item que você errou e ainda não acertou':'itens que você errou e ainda não acertou'} de novo (até 60 por simulado).`:'Você ainda não tem itens errados para refazer.'}</p>
   <button type="button" class="b g sim-go" ${nE?'':'disabled'} onclick="simErros()">Gerar simulado dos erros</button></div>
 </div>
 ${outros.length?`<h2>Outros simulados</h2><div class="sim-outros">${outros.map(([k,ic,t,d])=>`<button type="button" class="card sim-outro" onclick="go('${k}')"><span aria-hidden="true">${ic}</span><b>${t}</b><small>${d}</small></button>`).join('')}</div>`:''}
 <h2>Histórico</h2>${H.length?`<div class="card sim-hist">${H.map(s=>`<div class="sim-h"><div class="sim-h-t"><b>${esc(s.tipo||'Gerador')}</b><small>${dt(s.d)} · ${s.n} itens${s.dur?' · '+tm(s.dur):''}</small><small>${s.c} certos · ${s.e} errados · ${s.b} em branco · +1/−1: ${fmt(s.c-s.e)}</small></div><div class="sim-h-n"><b>${fmt(s.nota)}</b><small>${pc(s)}%</small></div></div>`).join('')}</div>`:'<div class="empty">Nenhum simulado feito ainda.</div>'}`}
const SEG_ITEM=5*3600/120;
function novoSim(L,tipo,tempo){SIM={ids:L.map(q=>q.id),r:{},ch:{},ini:Date.now(),lim:tempo?Math.round(L.length*SEG_ITEM):0,fim:false,tipo};saveSim();simRun()}
function simOficial(){const L=Q.filter(q=>orig(q)&&q.ano==oa.value&&q.turno===ot.value);novoSim(L,`CACD ${oa.value} · ${ot.value}`,otm.checked)}
function simErros(){const L=umaDeQ(Q.filter(q=>S.resp[q.id]&&S.resp[q.id].ok===false).sort(()=>Math.random()-.5)).slice(0,60);if(!L.length)return alert('Você ainda não tem erros registrados.');novoSim(L,'Refazer erros',false)}
/* metade dos itens com gabarito Certo e metade Errado; se faltar de um lado, completa com o outro */
function meioAMeio(L,n){const c=L.filter(q=>q.g==='C'),e=L.filter(q=>q.g==='E');n=Math.min(n,L.length);let a=Math.floor(n/2)+(n%2&&Math.random()<.5?1:0),b=n-a;if(a>c.length){b+=a-c.length;a=c.length}if(b>e.length){a=Math.min(c.length,a+b-e.length);b=e.length}
 const o=[...c.slice(0,a),...e.slice(0,b)];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
function simStart(){const ms=[...document.querySelectorAll('#chm .chip.on')].map(x=>x.textContent),a=sa.value,n=+sq.value;
 let L=Q.filter(q=>(!a||q.ano==a)&&(!ms.length||ms.includes(q.materia))&&q.g!=='X').sort(()=>Math.random()-.5);
 if(sn.value==='peso'&&window.__peso){const P=new Map(__peso.ordena(L.map(q=>q.id),__peso.cacd).map((id,i)=>[id,i]));L.sort((x,y)=>P.get(x.id)-P.get(y.id))}
 if(sn.value==='nao')L.sort((x,y)=>(!!S.resp[x.id])-(!!S.resp[y.id]));if(sn.value==='err')L.sort((x,y)=>(S.resp[y.id]?.ok===false)-(S.resp[x.id]?.ok===false));
 L=umaDeQ(L);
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
 <h2>Correção</h2>${ids.map(id=>rr[id]?qCard(byId[id],'q'):qCard(byId[id],'q')+`<div class="fb nul" style="margin:-6px 0 14px"><b>Item ${byId[id].ref} ficou em branco. Gabarito: ${byId[id].g==='C'?'CERTO':byId[id].g==='E'?'ERRADO':'anulado'}</b>${esc(byId[id].c)}${window.vidQ?vidQ(id,''):''}</div>`).join('')}
 <button class="b p" onclick="render()">Novo simulado</button>`}

/* a revisão dos erros fica em revisa.js */

/* ---------- flashcards (repetição espaçada) ---------- */
let FCI=null,FCV=false,FCD='';
/* os cartões do acervo são montados uma vez só; "para revisar" olha apenas os que já foram estudados */
const fcDe=q=>({id:q.id,deck:q.materia,f:q.t,v:`${q.g==='C'?'CERTO':'ERRADO'}${q.c?' — '+q.c:''}`,ctx:q.ref+' · CACD '+q.ano});
const fcMeus=()=>S.fcp.map((p,i)=>({id:'p'+i,deck:'Meu deck',f:p.f,v:p.v,ctx:p.m||'Pessoal'}));
const POSQ=new Map(Q.map((q,i)=>[q.id,i]));let FCB=null;
/* versões 2 e 3 (cacdv.json): entram no banco como itens comuns; a família (original, v2, v3) não se repete num mesmo simulado, e as provas oficiais e as contagens por prova usam só as originais */
const famQ=q=>q.base||q.id,umaDeQ=L=>{const v=new Set();return L.filter(q=>!v.has(famQ(q))&&v.add(famQ(q)))},orig=q=>!q.v;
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
 ${byId[c.id]&&BL[byId[c.id].b]?`<div style="text-align:center"><button class="b txtbtn" onclick="abreTexto('${c.id}')">${__ico('livro')} Ler o texto desta questão</button></div>`:''}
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
 <h2>Por prova</h2><table><tr><th>Prova</th><th>Respondidos</th><th>Acerto</th><th>Nota líquida</th></tr>${ANOS.flatMap(a=>['manhã','tarde'].map(t=>{const L=Q.filter(q=>orig(q)&&q.ano==a&&q.turno===t),s=stats(L);return`<tr><td>CACD ${a} · ${t}</td><td>${s.tot} / ${L.length}</td><td>${s.tot?pct(s.taxa):'–'}</td><td>${fmt(s.nota)}</td></tr>`})).join('')}</table>`}

/* ---------- mapa de calor ---------- */
const STOP=new Set('a o e de da do das dos que em no na nos nas um uma para por com como se ao à às os as é foi ser são mais mas ou entre sobre pelo pela pelos pelas sua seu suas seus não também já tal qual quando onde este esta esse essa isso texto julgue itens item seguir acerca respeito relação the of and to in a is that for as on with by be it its are from this an was which at or not has have were their his her they these can between been more than also into such other only most would there when after over correctly correct inferred according seguinte seguintes nesse nessa desse dessa dele dela cada sendo sido tem ter têm pode podem foram era eram assim mesmo mesma ainda bem vez período parágrafo primeiro segundo terceiro último trecho emprego sentido'.split(' '));
function termos(L,n){const c={};for(const q of L)for(const w of q.t.toLowerCase().normalize('NFC').match(/[a-záéíóúâêôãõçà\-]{5,}/g)||[]){if(!STOP.has(w))c[w]=(c[w]||0)+1}return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,n)}
function mapa(){const sel=F.mat||MAT[0];const cor=(v,max)=>`background:rgba(31,107,79,${(0.08+0.75*v/max).toFixed(2)});color:${v/max>.55?'#fff':'inherit'}`;
 const cnt=(m,a)=>Q.filter(q=>orig(q)&&q.materia===m&&q.ano==a).length,mx=Math.max(...MAT.flatMap(m=>ANOS.map(a=>cnt(m,a))));
 const ac=(m,a)=>{const s=stats(Q.filter(q=>orig(q)&&q.materia===m&&q.ano==a));return s.tot?s.taxa:null};
 app.innerHTML=`<h1>Mapa de calor</h1>
 <div class="g2"><div><b>Itens por matéria e ano</b><table class="heat" style="margin-top:8px"><tr><th>Matéria</th>${ANOS.map(a=>`<th style="text-align:center">${a}</th>`).join('')}</tr>${MAT.map(m=>`<tr><td>${m}</td>${ANOS.map(a=>{const v=cnt(m,a);return`<td style="${cor(v,mx)}">${v}</td>`}).join('')}</tr>`).join('')}</table></div>
 <div><b>Seu acerto por matéria e ano</b><table class="heat" style="margin-top:8px"><tr><th>Matéria</th>${ANOS.map(a=>`<th style="text-align:center">${a}</th>`).join('')}</tr>${MAT.map(m=>`<tr><td>${m}</td>${ANOS.map(a=>{const v=ac(m,a);return v==null?'<td style="color:var(--mut)">–</td>':`<td style="background:${v>=.7?'var(--okb)':v>=.5?'var(--warnb)':'var(--badb)'}">${pct(v)}</td>`}).join('')}</tr>`).join('')}</table></div></div>
 <h2>Termos que mais aparecem nos itens</h2><div class="bar"><select onchange="F.mat=this.value;render()">${MAT.map(m=>opt(m,m,sel)).join('')}</select></div>
 <div class="card"><div class="chips">${termos(Q.filter(q=>orig(q)&&q.materia===sel),40).map(([w,n])=>`<span class="chip" style="font-size:${12+Math.min(8,n)}px" onclick="go('questoes',{mat:'${sel}',busca:'${w}'})">${w} <b>${n}</b></span>`).join('')}</div></div>`}


/* ---------- aulas baixadas ---------- */
let AC=null,AQ='';
const aUrl=(p,n)=>encodeURI(p+'/'+n);
const aTipo=n=>/\.mp4$/i.test(n)?'🎬':/\.pdf$/i.test(n)?'📄':'📎';
function aulas(){const A=D.aulas||[];
 if(AC!==null&&A[AC]){const c=A[AC],q=AQ.toLowerCase(),L=c.arqs.map((a,i)=>[a,i]).filter(([a])=>a.n.toLowerCase().includes(q));
  const vids=c.arqs.filter(a=>/\.mp4$/i.test(a.n)),feitas=vids.filter(a=>S.aulaOk[c.pasta+'/'+a.n]).length;
  app.innerHTML=`<div class="bar"><button class="b" onclick="AC=null;AQ='';render()">‹ Voltar</button><b>${esc(c.nome)}</b><span class="pill">${feitas}/${vids.length} vídeos assistidos</span></div>
  <div class="bar" style="margin-top:8px"><input id="aq" placeholder="Buscar aula..." value="${esc(AQ)}" oninput="AQ=this.value;aulas();document.getElementById('aq').focus()" style="width:280px"></div>
  <div id="ply"></div><div class="card" style="margin-top:10px"><table>${L.map(([a])=>{const k=c.pasta+'/'+a.n,v=/\.mp4$/i.test(a.n);return`<tr><td>${aTipo(a.n)}</td><td>${v?`<a href="#" onclick="tocar(${AC},'${esc(a.n).replace(/'/g,"\\'")}');return false">${esc(a.n)}</a>${(r=>r?` <span class="sub">${__ico('relogio')} ${__vtHm(r.t)}</span>`:'')(window.__vtGet&&__vtGet(k))}`:`<a href="${aUrl(c.pasta,a.n)}" target="_blank">${esc(a.n)}</a>`}</td><td>${a.s} MB</td><td>${v?`<label><input type="checkbox" ${S.aulaOk[k]?'checked':''} onchange="if(!__okMarca(this.checked,this))return;S.aulaOk['${k.replace(/'/g,"\\'")}']=this.checked;save();aulas()"> visto</label>`:''}</td></tr>`}).join('')}</table></div>`;return}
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
