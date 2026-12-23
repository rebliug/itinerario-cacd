/* Monta o site: node ferramentas/monta.mjs
   1. junta os módulos (na ordem abaixo) em sistema/app.js, cada um isolado: se um falhar, os outros continuam;
   2. põe em cada arquivo do index.html a impressão digital do conteúdo (?h=), que é o que o sw.js usa para saber o que mudou;
   3. grava a versão do conjunto em <meta name="versao">.
   Rodar sempre depois de mexer em qualquer arquivo de sistema/ ou no index.html.
   links.dat e podcasts.js ficam de fora: o computador do Guilber publica esses dois sozinho. */
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import vm from 'node:vm';import{fileURLToPath}from'node:url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')+'/',le=f=>fs.readFileSync(R+f,'utf8'),hash=b=>crypto.createHash('sha256').update(b).digest('hex').slice(0,12);
const ORDEM='nucleo enem_app hub cpa_app videos_cpa ssol_app aulas_pg inst_app foco deslizar aovivo lista_estudos materiais acesso privado web video_tempo local baixar linha_aula sync simples documentos redacoes horas visual pomodoro pip home relax atualiza menu_grupos partida'.split(' ');
let app=`/* gerado por ferramentas/monta.mjs: não editar aqui, editar os módulos em sistema/ */
/* os estilos de cada módulo entram antes do tema, que sempre dá a palavra final */
{const H=document.head,T=H.querySelector('link[href*="tema.css"]'),a=H.appendChild;if(T)H.appendChild=function(n){return n&&n.tagName==='STYLE'&&T.parentNode===H?H.insertBefore(n,T):a.call(H,n)}}
function __falha(m,e){console.error(m,e);window.__erroGuarda&&__erroGuarda('módulo '+m,e)}
`;
for(const m of ORDEM){const c=le(`sistema/${m}.js`).trim();new vm.Script(c,{filename:m+'.js'});
 app+=m==='nucleo'?`\n${c}\n`:`\ntry{\n${c}\n}catch(e){__falha('${m}',e)}\n`}
new vm.Script(app,{filename:'app.js'});fs.writeFileSync(R+'sistema/app.js',app);
let h=le('index.html');const falta=[];
h=h.replace(/(<(?:script|link)\b[^>]*?\b(?:src|href)=")([^"?]+)(\?[^"]*)?(")/g,(t,a,u,q,b)=>{if(/^([a-z]+:|\/\/|#)/i.test(u))return t;if(!fs.existsSync(R+u)){falta.push(u);return t}
 return a+u+(/pip\.html$/.test(u)?'':'?h='+hash(fs.readFileSync(R+u)))+b});
if(falta.length){console.error('não achei:',falta);process.exit(1)}
h=h.replace(/(<meta name="versao" content=")[^"]*/,'$1');h=h.replace(/(<meta name="versao" content=")/,'$1'+hash(h));
fs.writeFileSync(R+'index.html',h);
console.log('app.js',Math.round(app.length/1024)+' KB','versão',(h.match(/name="versao" content="(\w+)/)||[])[1]);
