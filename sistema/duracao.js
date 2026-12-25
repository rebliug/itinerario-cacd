/* duração de cada aula, em segundos. O código é um resumo do vídeo: não mostra o link */
(function(){const D={};
const c=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16)};
window.__durAula=k=>{for(const x of String(k||'').split('\n')){const v=D[x.indexOf('gran:')===0?c('g:'+x.slice(5)):c('y:'+x.slice(3))];if(v)return v}return 0};
window.__durTxt=s=>{const m=Math.max(1,Math.round(s/60));return m<60?m+' min':Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')};
})();
