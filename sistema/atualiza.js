/* números na tela sempre em dia, sem recarregar: Painel, Horas, Desempenho, Mapa, Salvas e Meus erros */
(function(){
const PAGS=['inicio','horas','analise','desempenho','mapa','salvas','erros'];
/* __rev muda a cada gravação (e quando chega progresso de outro aparelho) */
const marca=()=>page+'|'+(window.__rev||0);
let vista='';
const ocupado=()=>{const f=document.activeElement;return !!document.querySelector('#salaFr,#ytPlayer,#app details[open]:not(.mais),#pomoAviso')||!!(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.type!=='checkbox')||String(getSelection()).length>0};
const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);vista=marca();return o};
function confere(){if(document.hidden||!PAGS.includes(page)||ocupado())return;if(marca()===vista)return;const y=scrollY;render();scrollTo(0,y)}
setInterval(confere,10000);
document.addEventListener('visibilitychange',confere);
/* outra aba do mesmo aparelho gravou: usa o que ela gravou */
addEventListener('storage',e=>{if(e.key!==(window.__conta?__conta.nome(KEY):KEY)||!e.newValue)return;try{const n=JSON.parse(e.newValue);if((n._t||0)<(S._t||0))return;for(const k in DEF)if(n[k]==null)n[k]=DEF[k];S=n;window.__rev++;side();confere()}catch(x){}});
window.__confereTela=confere;
})();
