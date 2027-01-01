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
 docs(o){DOCS.length=0;DOCS.push(...o)},
 /* versões 2 e 3 dos itens do CACD: entram no fim do banco, como itens comuns (nucleo.js evita repetir a família no mesmo simulado) */
 cacdv(o){for(const x of o.q){if(byId[x.id])continue;Q.push(x);byId[x.id]=x;POSQ.set(x.id,Q.length-1)}FCB=null}};
window.__enche=ENCHE;
const tem={},vez={};
window.__tem=k=>!!tem[k];
/* 'js:<módulo>': parte do site de uma página só (sistema/p/), baixada quando a página abre */
const trazJs=k=>new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=__arq('p/'+k.slice(3)+'.js');sc.onload=()=>{tem[k]=true;ok()};sc.onerror=()=>{sc.remove();no(new Error('parte '+k))};document.head.appendChild(sc)});
window.__traz=k=>tem[k]?Promise.resolve():/^js:/.test(k)?vez[k]||(vez[k]=trazJs(k).catch(e=>{delete vez[k];throw e})):vez[k]||(vez[k]=fetch(__arq(k+'.json')).then(r=>{if(!r.ok)throw new Error('texto '+k+' '+r.status);return r.json()}).then(o=>{ENCHE[k](o);tem[k]=true}).catch(e=>{delete vez[k];throw e}));
/* de quais textos cada tela precisa */
window.__PRECISA={questoes:['cacd','cacdv','js:videosq'],salvas:['cacd','cacdv','js:videosq'],simulado:['cacd','cacdv','js:videosq'],flash:['cacd','cacdv','js:videosq'],mapa:['cacd'],discursivas:['cacd'],deslizar:['cacd','cacdv','js:videosq'],enem:['enem'],teste:['enem','cacd'],hub:['cpa'],documentos:['docs'],treino:['js:treino'],simsl:['js:simsl','js:videosq'],slmb:['js:simsl','js:videosq'],boletim:['js:boletim']};
/* a página p com tudo o que ela precisa já aqui (para quem chama funções dela logo depois de abrir) */
window.__pgPronto=p=>Promise.all((window.__PRECISA[p]||[]).map(__traz));
})();
