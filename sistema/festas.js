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
let nFt=0;const faixa=(cls,w,h,c)=>`<svg class="ft-f ${cls}" width="100%" height="${h}"><defs><pattern id="ftP${++nFt}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${c}</pattern></defs><rect width="100%" height="${h}" fill="url(#ftP${nFt})"/></svg>`;
const luz1=p=>C.map((c,i)=>{const x=20+i*40,t=x/200,y=4+40*t*(1-t);return i%2!==p?'':`<ellipse cx="${x}" cy="${y+9}" rx="5" ry="7.5" fill="${c}"/><rect x="${x-3}" y="${y-1}" width="6" height="4" fill="#2c6b45"/>`}).join(''),luzes=()=>faixa('ft-luz',200,34,'<path d="M0 4Q100 24 200 4" fill="none" stroke="#2c6b45" stroke-width="2"/>')+faixa('ft-luz ft-l0',200,34,luz1(0))+faixa('ft-luz ft-l1',200,34,luz1(1));/* cada metade das luzes é uma camada, e a placa de vídeo faz a troca sem redesenhar */
const bandeiras=()=>faixa('',200,38,'<path d="M0 3Q100 15 200 3" fill="none" stroke="#8a6a3a" stroke-width="1.6"/>'+C.map((c,i)=>{const x=6+i*40,y=5+24*((x+14)/200)*(1-(x+14)/200);return`<path d="M${x} ${y}h28v26l-14-9l-14 9z" fill="${c}"/>`}).join(''));
const grafismo=()=>faixa('',48,22,'<rect width="48" height="22" fill="#a5281b"/><path d="M0 11L12 2L24 11L36 2L48 11L36 20L24 11L12 20Z" fill="#16100c"/><path d="M6 11L12 6.5L18 11L12 15.5ZM30 11L36 6.5L42 11L36 15.5Z" fill="#f0dcae"/>');
const ovo=(x,c,d,t)=>`<g transform="translate(${x} 4)"><path d="M17 0C27 0 34 15 34 26A17 17 0 0 1 0 26C0 15 7 0 17 0Z" fill="${c}"/>${t?`<path d="M1 20l5.500 5 5.500-5 5.500 5 5.500-5 5.500 5 4.500-4" fill="none" stroke="${d}" stroke-width="3"/>`:`<circle cx="11" cy="16" r="3" fill="${d}"/><circle cx="23" cy="20" r="3.600" fill="${d}"/><circle cx="13" cy="30" r="3.600" fill="${d}"/>`}</g>`;
const ovos=()=>faixa('ft-baixo',230,50,[['#f7a8c4','#fff',1],['#8ed1f0','#f2b705',0],['#f6d860','#e2578c',1],['#b7a0ea','#fff',0],['#8fd6a0','#f7f3c8',1]].map(([c,d,t],i)=>ovo(6+i*46,c,d,t)).join(''));
const ENF={'Natal':luzes,'Halloween':()=>teia+teia.replace('ft-c','ft-c ft-d'),'São João':bandeiras,'Páscoa':ovos,'Dia dos Povos Indígenas':grafismo,'Dia Internacional dos Povos Indígenas':grafismo};
const CORES={'Carnaval':C,'Ano-Novo':['#f2b705','#ffe08a','#c9d3d8'],'Réveillon':['#f2b705','#ffe08a','#c9d3d8'],'Independência do Brasil':['#16924a','#f2c705','#2453a8'],'Proclamação da República':['#16924a','#f2c705','#2453a8'],'Dia da Bandeira':['#16924a','#f2c705','#2453a8'],'Dia dos Símbolos Nacionais':['#16924a','#f2c705','#2453a8']};

/* ---------- o que cai ---------- */
const partes=t=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('pt',{granularity:'grapheme'}).segment(t)].map(s=>s.segment):[...t].filter(c=>!/[\uFE0F\u200D]/.test(c));
const ac=(a,b)=>a+Math.random()*(b-a);
function cai(f,larg){const g=larg>760?1.8:1,L=[],um=(cls,tx,css)=>{const t=ac(11,22);L.push(`<b class="${cls}" style="left:${ac(0,98).toFixed(1)}%;--v:${ac(-50,50).toFixed(0)}px;animation-duration:${t.toFixed(1)}s,${ac(3.4,5.6).toFixed(1)}s;animation-delay:-${ac(0,t).toFixed(1)}s,-${ac(0,5).toFixed(1)}s;--y:${ac(5,90).toFixed(0)}vh;${css}">${tx}</b>`)};
 if(f.n==='Natal')for(let i=0;i<34*g;i++){const s=ac(4,10).toFixed(1);um('ft-n','',`width:${s}px;height:${s}px;opacity:${ac(.55,1).toFixed(2)}`)}
 const cor=CORES[f.n];if(cor)for(let i=0;i<20*g;i++)um('ft-p','',`background:${cor[i%cor.length]}`);
 const P=partes(f.e);if(P.length)for(let i=0;i<(cor?5:10)*g;i++)um('ft-e',P[i%P.length],`font-size:${ac(17,28).toFixed(0)}px`);
 return L.join('')}

const st=document.createElement('style');st.textContent=`
#festa{position:fixed;inset:0;z-index:55;overflow:hidden;pointer-events:none;contain:strict;user-select:none;-webkit-user-select:none}
#festa b{position:absolute;top:0;font-weight:700;line-height:1;color:var(--acc);will-change:transform,translate;animation:ftCai linear infinite,ftSwy 4.3s ease-in-out infinite alternate}
@keyframes ftCai{from{translate:0 -8vh}to{translate:0 108vh}}@keyframes ftSwy{from{transform:translateX(calc(var(--v)*-.5)) rotate(-12deg)}to{transform:translateX(calc(var(--v)*.5)) rotate(14deg)}}
#festa .ft-e{opacity:.8}#festa .ft-n{border-radius:50%;background:#fff;box-shadow:0 0 0 1px rgba(80,130,165,.4),0 0 5px rgba(120,170,205,.6)}#festa .ft-p{width:7px;height:12px;border-radius:2px;opacity:.85}
#festa .ft-f{position:absolute;left:0;top:0;display:block}#festa .ft-f:not(.ft-baixo){width:125%;transform:scale(.8);transform-origin:0 0}#festa .ft-baixo{top:auto;bottom:0}
#festa .ft-c{position:absolute;left:0;top:0;width:min(30vw,210px);color:var(--ink);opacity:.5}#festa .ft-d{left:auto;right:0;transform:scaleX(-1)}
#festa .ft-l0,#festa .ft-l1{will-change:opacity;animation:ftLuz 2.4s ease-in-out infinite}#festa .ft-l1{animation-delay:-1.2s}@keyframes ftLuz{50%{opacity:.4}}
body:has(#salaFr,#ytPlayer,#app video,#tm,.dz-q,#rsc) #festa,body.digitando #festa{display:none}:root[data-gr]:not([data-gr=ini]) #festa>b{display:none}
@media(max-width:760px){#festa{top:calc(64px + env(safe-area-inset-top));bottom:calc(84px + env(safe-area-inset-bottom))}/* no celular o enfeite é menor, para não cobrir o texto que começa logo abaixo do topo */#festa .ft-f:not(.ft-baixo){width:162%;transform:scale(.62);transform-origin:0 0}}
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
