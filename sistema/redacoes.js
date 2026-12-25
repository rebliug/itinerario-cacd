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

function secao(){if(window.__dono&&!__dono())return'';const L=R.slice().sort((a,b)=>b.data.localeCompare(a.data));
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
 <div class="card red-card"><b>${__ico('cerebro')} O que eu achei (Claude)</b><ul class="red-li">${r.claude.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
 <div class="card red-card"><b>${__ico('nota')} Critérios</b><ul class="red-li">${['A1','B1','C1'].map(c=>`<li><b>${c} (${n2(r[c])})</b> ${esc(r.crit[c])}</li>`).join('')}</ul></div>
 <div class="card red-card"><b>${__ico('foguete')} Prioridades para a próxima</b><ol class="red-ol">${r.prior.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>
 <details class="card red-card"><summary><b>${__ico('errado')} ${r.NE1} erros</b> <span class="sub" style="margin:0">· ${Object.keys(r.cat).map(c=>c+' '+r.cat[c]).join(' · ')}</span></summary>
 <p class="sub" style="margin:8px 0 0">${Object.keys(CATN).map(c=>c+' = '+CATN[c]).join(' · ')} · ⚖️ = discutível na minha revisão</p>
 <table class="red-tab"><tr><th>Nº</th><th>Original → correção</th><th>Cat.</th></tr>${r.erros.map((e,i)=>`<tr><td>${i+1}${r.discutiveis.includes(i+1)?' ⚖️':''}</td><td>${esc(e[0])}</td><td>${e[1]}</td></tr>`).join('')}</table>
 <p class="sub" style="margin:10px 0 0"><b>Duvidosos (fora da conta):</b> ${r.duvidosos.map(esc).join(' · ')}</p></details>
 <details class="card red-card"><summary><b>${__ico('quebra')} Parágrafo a parágrafo</b></summary><table class="red-tab"><tr><th>§</th><th>Função</th><th>Funciona</th><th>Falta</th></tr>${r.par.map(p=>`<tr>${p.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table></details>
 <details class="card red-card"><summary><b>${__ico('livros')} Repertório</b></summary><p style="margin:8px 0 0">${esc(r.repIntro)}</p><ul class="red-ol">${r.rep.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
 <details class="card red-card"><summary><b>${__ico('pena')} Reescrita-modelo do ${esc(r.reescrita.par)}</b></summary><p style="margin:8px 0 0;line-height:1.65">${esc(r.reescrita.texto)}</p></details>
 <details class="card red-card"><summary><b>${__ico('arquivo')} Meu texto</b> <span class="sub" style="margin:0">· ${r.linhas} linhas · ${pal} palavras</span></summary>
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
