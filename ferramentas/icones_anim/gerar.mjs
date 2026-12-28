// Gera sistema/icones.js: ícones Lucide (ISC, https://lucide.dev) com as animações da biblioteca "Icons in motion".
// Uso: node ferramentas/icones_anim/gerar.mjs   (data.json e pagina.html desta pasta guardam os 2.176 ícones e as animações)
import fs from 'fs';
const R=new URL('.',import.meta.url).pathname;
const D=JSON.parse(fs.readFileSync(R+'data.json','utf8'));
const pg=fs.readFileSync(R+'pagina.html','utf8'),ini=pg.indexOf('const genAnim'),fim=pg.indexOf('</script>',ini);
let fonte=pg.slice(ini,fim);
// corta o resto do script: fica só a função geradora
const corte=fonte.indexOf('return [name,');fonte=fonte.slice(0,fonte.indexOf('};',corte)+2);
const genAnim=new Function(fonte+';return genAnim')();
const A=Object.fromEntries(D.hand.concat(D.spec.map(genAnim)).map(a=>[a[0],a]));
const MAPA={casa:'house',questoes:'list-checks',note:'notebook',simulado:'timer',pena:'pen-tool',resumo:'file-text',aula:'video',docs:'files',horas:'hourglass',agenda:'calendar-days',grafico:'chart-line',tv:'tv',fone:'headphones',enem:'graduation-cap',alvo:'target',disco:'save',banco:'landmark',cidade:'building',desliza:'pointer',cerebro:'brain',estrela:'star',livro:'book-open',glossario:'book-bookmark',cartas:'gallery-horizontal-end',vivo:'radio',livros:'library',prova:'scroll-text',lista:'clipboard-list',bussola:'compass',fogo:'flame',mundo:'globe',sol:'sun',lua:'moon-star',tela:'monitor',chapeu:'graduation-cap',nuvem:'cloud-check',certo:'circle-check',errado:'circle-x',mao:'hand',tesoura:'scissors',tocar:'play',relogio:'alarm-clock',lixo:'trash-2',alfinete:'pin',aviso:'triangle-exclamation-point',quadro:'brush',pausa:'pause',arquivo:'file-text',quebra:'puzzle',maos:'handshake',pip:'picture-in-picture-2',nota:'notebook-pen',copia:'copy',mapa:'map',foto:'image',foguete:'rocket',ideia:'lightbulb',recebe:'download',ordem:'list-ordered'};
const I={},css=[],feito=new Set();
for(const[k,n]of Object.entries(MAPA)){const e=D.icons[n];if(!e)throw new Error('sem ícone '+n);
 I[k]=[n,e.map((x,i)=>x.replace(/^<(\w+)/,`<$1 class="e${i+1}" pathLength="1"`)).join('')];
 if(!feito.has(n)&&A[n]){feito.add(n);css.push(A[n][2].replace(/@(?=[ >])/g,`.ico.a-${n}.vai`).replace(/%(?=[a-z])/g,`lc-${n}-`))}}
const js=`/* icones.js: ícones Lucide (ISC, https://lucide.dev) animados; gerado por ferramentas/icones_anim/gerar.mjs */
window.__ico=(function(){const I=${JSON.stringify(I)};
const st=document.createElement('style');st.textContent=${JSON.stringify('.ico{overflow:visible}.ico *{transform-box:view-box}'+css.join('')+'.ico.vai,.ico.vai *{animation-iteration-count:1!important}@media(prefers-reduced-motion:reduce){.ico.vai,.ico.vai *{animation:none!important}}')};document.head.appendChild(st);
/* a animação toca uma vez: ao passar o mouse ou tocar no botão, e nos ícones do título ao abrir a tela. A caneta não dispara. */
const tempo=new WeakMap();
const toca=s=>{if(!s||tempo.has(s))return;s.classList.add('vai');tempo.set(s,setTimeout(()=>{s.classList.remove('vai');tempo.delete(s)},2800))};
const alvo=e=>{if(e.pointerType==='pen')return;const b=e.target.closest&&e.target.closest('button,a,summary,label,[onclick],[role=button]');if(!b||b.contains(e.relatedTarget))return;b.querySelectorAll('svg.ico').forEach((s,i)=>{if(i<3)toca(s)})};
addEventListener('pointerover',alvo,true);addEventListener('pointerdown',alvo,true);addEventListener('focusin',alvo,true);
addEventListener('load',()=>{const g=window.go;if(!g)return;window.go=function(){const r=g.apply(this,arguments);setTimeout(()=>[...document.querySelectorAll('#app h1 svg.ico,#app h2 svg.ico,#app .card svg.ico')].slice(0,8).forEach(toca),60);return r}});
return(n,c)=>{const x=I[n];return \`<svg class="ico\${c?' '+c:''}\${x?' a-'+x[0]:''}" viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\${x?x[1]:''}</svg>\`}})();
`;
fs.writeFileSync(R+'../../sistema/icones.js',js);console.log(Object.keys(I).length,'ícones',feito.size,'animados',js.length,'bytes');
