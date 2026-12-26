/* PDFs e questões das aulas de São Luís (Gran): protegidos com a mesma chave das aulas. O PDF abre pela aula; as questões entram na página São Luís */
(function(){
const ARQ='https://rebliug.github.io/itinerario-cacd-arquivos/gran/';let I=null,indo=null;
const idA=a=>{if(!a)return'';if(a.g)return a.g;const m=/^https:\/\/www\.grancursosonline\.com\.br\/aluno\/.*\/v\/([^\/?#]+)$/.exec(String(a.u||''));if(m)try{return decodeURIComponent(m[1])}catch(e){}return''};
const nm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
/* aula já com o link do YouTube e sem o código do Gran: acha pelo nome, quando só há uma com ele na matéria */
const acha=(c,a)=>{if(!I||!c||!/SLMB|São Luís/i.test(c.nome))return null;let k=idA(a);if(!I[k]){const t=nm(a.t),cn=nm(c.nome);let L=Object.keys(I).filter(x=>nm(I[x][4])===t);if(L.length>1)L=L.filter(x=>I[x][3].split(/[\s-]+/).some(w=>w.length>5&&cn.includes(nm(w))));k=L.length===1?L[0]:''}return k&&I[k]?{k,arq:I[k][0],tam:I[k][1],nq:I[k][2]}:null};
const traz=()=>I?Promise.resolve(I):indo||(indo=Promise.resolve(window.__privCarga).then(()=>__privTraz('gran_idx.dat')).then(o=>I=o).catch(()=>null).finally(()=>{indo=null}));
let ult=[];
window.__gp={traz,acha,
 selo:(c,a)=>{const x=acha(c,a);return!!(x&&x.arq)},
 html:async(c,a)=>{if(!/SLMB|São Luís/i.test(c.nome))return'';await traz();const x=acha(c,a);if(!x||!x.arq&&!x.nq)return'';
  return`<h2>${x.arq?'PDF':'Questões'} desta aula</h2><div class="mat-bt">${x.arq?`<button type="button" class="b p" onclick="__gp.abre('${x.arq}',this)">${__ico('arquivo')} Abrir PDF</button>`:''}${x.nq?`<button type="button" class="b" onclick="slAula('${x.k}')">${__ico('questoes')} ${x.nq===1?'1 questão':x.nq+' questões'} desta aula</button>`:''}</div>`},
 abre:async(arq,el)=>{const w=window.open('','_blank'),t=el.innerHTML;el.disabled=true;el.textContent='Abrindo…';
  try{const r=await fetch(ARQ+arq);if(!r.ok)throw 0;const u=URL.createObjectURL(new Blob([await __privAbre(await r.arrayBuffer())],{type:'application/pdf'}));if(w)w.location=u;else location.href=u;el.innerHTML=t}
  catch(e){if(w)w.close();el.textContent='Não abriu. Toque para tentar de novo'}el.disabled=false},
 /* da questão para a aula de onde ela veio */
 aula:k=>{const L=window.AULAS_INST||[];for(let i=0;i<L.length;i++)for(let j=0;j<L[i].aulas.length;j++){const x=acha(L[i],L[i].aulas[j]);if(x&&x.k===k)return[i,j]}return null}};
/* a lista de aulas mostra o selo do PDF assim que o índice chega */
setTimeout(()=>traz().then(o=>{if(o&&page==='aulas'&&window.__aulasFiltra)__aulasFiltra()}),4000);
})();
