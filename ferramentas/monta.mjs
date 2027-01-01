/* Monta o site: node ferramentas/monta.mjs
   1. separa os bancos de questões em índice leve (dados_idx.js, carregado ao abrir) e textos (cacd.json, enem.json, cpa.json, docs.json, carregados depois),
      e confere que índice + textos dão exatamente os dados originais;
   2. junta os módulos (na ordem abaixo) em sistema/app.js, cada um isolado: se um falhar, os outros continuam;
   3. põe em cada arquivo do index.html a impressão digital do conteúdo (?h=), que é o que o sw.js usa para saber o que mudou;
   4. grava a versão do conjunto em <meta name="versao">.
   Rodar sempre depois de mexer em qualquer arquivo de sistema/ ou no index.html.
   links.dat e podcasts.js ficam de fora: o computador do Guilber publica esses dois sozinho. */
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import vm from 'node:vm';import assert from 'node:assert';import{fileURLToPath}from'node:url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')+'/',le=f=>fs.readFileSync(R+f,'utf8'),hash=b=>crypto.createHash('sha256').update(b).digest('hex').slice(0,12);
const grava=(f,t)=>{if(!fs.existsSync(R+f)||le(f)!==t)fs.writeFileSync(R+f,t)},kb=t=>Math.round(Buffer.byteLength(t)/1024)+' KB';
const novo=()=>{const c={console};c.window=c;return vm.createContext(c)},roda=(c,...L)=>{for(const f of L)vm.runInContext(le('sistema/'+f+'.js'),c,{filename:f+'.js'});return c};

/* ---------- 1. dados ---------- */
{const O=roda(novo(),'dados','enem','enem_expl','cpa','cpa_gab','docs_dados'),D=O.DADOS,E=O.ENEM.q,C=O.CPA.q,G=O.CPA_G;
 const fx=novo();roda(fx,'foco');const assunto=t=>JSON.parse(JSON.stringify(fx.__humanas0(t)));
 const col=(L,ks)=>Object.fromEntries(ks.map(k=>[k,L.map(q=>q[k]===undefined?null:q[k])]));
 const resto=(L,ks)=>[...new Set(L.flatMap(q=>Object.keys(q)))].filter(k=>!ks.includes(k)),sig=L=>hash(L.map(q=>q.id).join());
 const KQ=['id','ano','turno','materia','b','ref','g'],KE=['id','ano','dia','n','lang','area','g','prova','na'],KC=['id','nivel','area','n','cod'],KD=['ano','materia','tipo','titulo','prova'];
 const hE=E.map(q=>q.area==='Ciências Humanas'?assunto(q.t||''):null),hC=C.map(q=>/^(HI|FH)$/.test(String(q.cod||'').slice(4,6))?assunto((q.t||'')+' '+(q.ap||'')+' '+(q.p||'')):null);
 const I={sq:sig(D.q),se:sig(E),sc:sig(C),q:col(D.q,KQ),dq:col(D.dq,KD),provas:D.provas,disc:D.disc,e:{...col(E,KE),hu:hE},c:{...col(C,KC),hu:hC},g:Object.fromEntries(Object.entries(G).map(([k,v])=>[k,v.g]))};
 const idx=`/* gerado por ferramentas/monta.mjs: índice leve das questões; os textos vêm depois (textos.js) */
(function(){const I=${JSON.stringify(I)};
const abre=c=>{const ks=Object.keys(c),n=c[ks[0]].length,L=[];for(let i=0;i<n;i++){const o={};for(const k of ks){const v=c[k][i];if(v!==null)o[k]=v}L.push(o)}return L};
window.DADOS={sig:I.sq,q:abre(I.q),blocos:{},dq:abre(I.dq),provas:I.provas,disc:I.disc};window.ENEM={sig:I.se,q:abre(I.e)};window.ENEM_C={};window.CPA={sig:I.sc,q:abre(I.c)};window.CPA_G={};for(const k in I.g)window.CPA_G[k]={g:I.g[k]};window.DOCS=[]})();
`;
 const T={cacd:{sig:sig(D.q),q:col(D.q,resto(D.q,KQ)),blocos:D.blocos,dq:col(D.dq,resto(D.dq,KD))},enem:{sig:sig(E),q:col(E,resto(E,KE)),c:O.ENEM_C},cpa:{sig:sig(C),q:col(C,resto(C,KC)),e:Object.fromEntries(Object.entries(G).map(([k,v])=>[k,v.e]))},docs:O.DOCS};
 /* confere: índice + textos = originais */
 const V=novo();V.document={querySelector:()=>null};vm.runInContext(idx,V);vm.runInContext(le('sistema/textos.js'),V);
 for(const k in T)V.__enche[k](JSON.parse(JSON.stringify(T[k])));
 const igual=(a,b,o)=>assert.deepStrictEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)),o),semHu=L=>L.map(({hu,...q})=>q),ord=L=>L.map(q=>Object.fromEntries(Object.entries(q).filter(([,v])=>v!==null).sort(([a],[b])=>a<b?-1:1)));
 igual(ord(V.DADOS.q),ord(D.q),'CACD');igual(V.DADOS.blocos,D.blocos,'textos de apoio');igual(ord(V.DADOS.dq),ord(D.dq),'discursivas');igual(ord(semHu(V.ENEM.q)),ord(E),'Enem');igual(V.ENEM_C,O.ENEM_C,'explicações Enem');igual(ord(semHu(V.CPA.q)),ord(C),'CPA');igual(V.CPA_G,G,'gabarito CPA');igual(V.DOCS,O.DOCS,'documentos');
 grava('sistema/dados_idx.js',idx);for(const k in T)grava(`sistema/${k}.json`,JSON.stringify(T[k]));
 console.log('dados conferidos: índice',kb(idx),'| textos',Object.keys(T).map(k=>k+' '+kb(JSON.stringify(T[k]))).join(', '))}

/* ---------- lista do que fica guardado para usar sem internet ---------- */
{const j=f=>JSON.parse(le('sistema/'+f)).q,cpa=j('cpa.json'),figs=new Set();
 for(const L of cpa.fig)for(const f of L||[])if(f)figs.add(f);
 for(const a of cpa.alt)for(const x of Object.values(a||{}))if(x&&x.i)figs.add(x.i);
 grava('sistema/offline.json',JSON.stringify({arquivos:['sistema/just.dat','sistema/links.dat'],fotos:fs.readdirSync(R+'fotos',{recursive:true}).map(f=>String(f).replace(/\\/g,'/')).filter(f=>/\.(jpe?g|png|webp|gif|svg)$/i.test(f)&&!/^modelo\//.test(f)).sort().map(f=>'fotos/'+f),
  figuras:{'enem/img/':[...new Set(j('enem.json').img.filter(Boolean))],'cpa/img/':[...figs]}}))}

/* ---------- 2. código ---------- */
const ORDEM='conta_ini textos icones nucleo peso aprox enem_app hub cpa_app videos_cpa ssol_app ld_aulas duracao hd aulas_pg inst_app slmb_q gran_pdf resumos revisa foco deslizar aovivo lista_estudos materiais acesso privado web video_tempo local baixar linha_aula sync conta simples fontes_of documentos livros redacoes horas analise agora sair tela_fundo rascunho visual pomodoro festas proximo home relax atualiza treino_pt sl_banco sl_just videos_q simulado_sl glossario_wiki glossario wiki_art wiki_foto wiki offline programa tesoura meu_hd treino robo menu_grupos busca boletim boletim_estrela arrasta arte vivo porta tablet_baixa baixadas controle alarme partida'.split(' ');
/* o que a tela do outro monitor não precisa */
const PULA=new Set(['treino_info','porta','controle','alarme','sair','pomodoro','hd','rascunho','boletim_estrela','tablet_baixa','atualiza','relax','arrasta','baixar','partida','arte','vivo','festas','busca','offline']);
let app=`/* gerado por ferramentas/monta.mjs: não editar aqui, editar os módulos em sistema/ */
/* os estilos de cada módulo entram antes do tema, que sempre dá a palavra final */
{const H=document.head,T=H.querySelector('link[href*="tema.css"]'),a=H.appendChild;if(T)H.appendChild=function(n){return n&&n.tagName==='STYLE'&&T.parentNode===H?H.insertBefore(n,T):a.call(H,n)}}
function __falha(m,e){console.error(m,e);window.__erroGuarda&&__erroGuarda('módulo '+m,e)}
`;
/* módulos de uma página só: saem do app.js e vêm quando a página abre (window.__PRECISA no textos.js, chave 'js:<módulo>'); ficam em sistema/p/ e também vão para o aparelho para funcionar sem internet */
const PAGINA={treino:['treino'],simsl:['sl_banco','sl_just','simulado_sl'],videosq:['videos_q'],boletim:['boletim']},NA_PAGINA=Object.values(PAGINA).flat();
/* a estrela do Painel precisa saber qual é a última edição sem baixar a página do Boletim */
{const m=le('sistema/boletim.js').match(/const ED=(\[[\s\S]*?\r?\n\]);/);const E=vm.runInNewContext('('+m[1]+')');app+=`window.__bolTopo=${JSON.stringify(E[0][0]+'|'+E[0][3].length)};\n`}
const encolhe=async c=>{try{const{execFileSync}=await import('node:child_process');const npx=process.platform==='win32'?'npx.cmd':'npx';const m=execFileSync(npx,['--yes','esbuild@0.24.2','--minify-whitespace','--minify-syntax','--loader=js','--charset=utf8','--legal-comments=none'],{input:c,maxBuffer:64<<20,stdio:['pipe','pipe','ignore'],shell:process.platform==='win32'}).toString();new vm.Script(m);return m.length>100?m:c}catch(e){return c}};
fs.mkdirSync(R+'sistema/p',{recursive:true});
for(const[k,L]of Object.entries(PAGINA)){let o=`/* gerado por ferramentas/monta.mjs a partir de ${L.map(m=>'sistema/'+m+'.js').join(', ')}: não editar aqui */\n`;for(const m of L){const c=le(`sistema/${m}.js`).trim();new vm.Script(c,{filename:m+'.js'});o+=`try{\n${await encolhe(c)}\n}catch(e){__falha('${m}',e)}\n`}grava(`sistema/p/${k}.js`,o)}
for(const m of ORDEM.filter(m=>!NA_PAGINA.includes(m))){const c=le(`sistema/${m}.js`).trim();new vm.Script(c,{filename:m+'.js'});
 app+=m==='nucleo'?`\n${c}\n`:`\n${PULA.has(m)?'if(!window.__soLe)':''}try{\n${c}\n}catch(e){__falha('${m}',e)}\n`}
new vm.Script(app,{filename:'app.js'});
/* encolhe o app.js (tira espaços e comentários, sem trocar nomes) com o esbuild; se o esbuild não estiver à mão, grava como está */
{const cru=app;try{const{execFileSync}=await import('node:child_process');const npx=process.platform==='win32'?'npx.cmd':'npx';
 const min=execFileSync(npx,['--yes','esbuild@0.24.2','--minify-whitespace','--minify-syntax','--loader=js','--charset=utf8','--legal-comments=none'],{input:app,maxBuffer:64<<20,stdio:['pipe','pipe','ignore'],shell:process.platform==='win32'}).toString();
 new vm.Script(min,{filename:'app.js'});if(min.length>1000)app=min;console.log('app.js encolhido de',kb(cru),'para',kb(app))}catch(e){console.log('esbuild não disponível: app.js sem encolher')}}
grava('sistema/app.js',app);

/* ---------- idiomas da página do convidado ---------- */
{const d={},r=[];for(const l of le('ferramentas/idiomas.txt').split('\n')){if(!l.trim()||l[0]==='#')continue;const c=l.split('|');if(c.length!==6){console.error('idiomas.txt, linha com',c.length,'colunas:',l);process.exit(1)}if(l[0]==='^')r.push(`[/${c[0]}/,${JSON.stringify(c.slice(1))}]`);else d[c[0]]=c.slice(1)}
 grava('sistema/idiomas.js',`/* gerado por ferramentas/monta.mjs a partir de ferramentas/idiomas.txt */\nwindow.__DIC={d:${JSON.stringify(d)},r:[${r.join(',')}]};\n`)}

/* ---------- 3 e 4. página ---------- */
let h=le('index.html');const falta=[];
/* pip.html e fontes têm nome fixo (quando mudam, mudam de nome) */
const marca=h=>h.replace(/(<(?:script|link)\b[^>]*?\b(?:src|href)=")([^"?]+)(\?[^"]*)?(")/g,(t,a,u,q,b)=>{if(/^([a-z]+:|\/\/|#)/i.test(u))return t;if(!fs.existsSync(R+u)){falta.push(u);return t}
 return a+u+(/pip\.html$|\.woff2$/.test(u)?'':'?h='+hash(fs.readFileSync(R+u)))+b});h=marca(h);
/* página de quem recebe o link de uma nota */
const nota=marca(le('note.html'));
if(falta.length){console.error('não achei:',falta);process.exit(1)}
h=h.replace(/(<meta name="versao" content=")[^"]*/,'$1');h=h.replace(/(<meta name="versao" content=")/,'$1'+hash(h));
grava('index.html',h);grava('note.html',nota);
console.log('app.js',kb(app),'versão',(h.match(/name="versao" content="(\w+)/)||[])[1]);
