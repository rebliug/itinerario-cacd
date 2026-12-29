/* Sorteio pelo histórico: questão errada aparece mais; acertada seguidas vezes aparece cada vez menos.
   De vez em quando entra uma das "dominadas" para conferir: acertou de novo, vai mais para frente; errou, volta a subir.
   window.__peso.ordena(ids, st): devolve os ids na ordem de sorteio. st(id) -> null (nunca viu) ou {ok: último certo, s: acertos seguidos, e: erros, t: quando}. */
(function(){
const DIA=864e5;
function peso(x,agora){if(!x)return 2.5;                          /* nunca viu: entra cedo */
 if(!x.ok)return 6+Math.min(6,(x.e||1)*1.5);                        /* errou da última vez: bem mais provável */
 const s=Math.max(1,+x.s||1),t=+x.t,intervalo=Math.pow(2.2,s); /* 1 acerto ~2 dias, 3 ~11, 5 ~50 */
 const base=1.2/Math.pow(2,s-1)+Math.min(1.5,(x.e||0)*.3);         /* já errou antes: um pouco mais */
 const f=t>0?Math.min(3,.4+(agora-t)/DIA/intervalo):1,w=Math.max(.02,base*f);   /* passou o tempo dela: volta a subir; sem data, nem sobe nem desce */
 return isFinite(w)?w:1}
const dominada=x=>x&&x.ok&&(x.s||1)>=3;
function ordena(ids,st){const agora=Date.now(),L=ids.map(id=>{const x=st(id);return{id,x,k:Math.pow(Math.random(),1/peso(x,agora))}});
 L.sort((a,b)=>b.k-a.k);                                            /* sorteio com peso sem repetir (Efraimidis–Spirakis) */
 /* conferência: 1 dominada a cada 12 posições (começando num ponto sorteado, para listas curtas também terem chance), entre as dominadas que ficaram para trás */
 const dom=L.filter(o=>dominada(o.x));if(!dom.length||L.length<8)return L.map(o=>o.id);
 const fora=new Set(),o=[],off=Math.floor(Math.random()*12);let d=0;for(let i=dom.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[dom[i],dom[j]]=[dom[j],dom[i]]}
 for(const it of L){if(fora.has(it.id))continue;if(o.length%12===off&&d<dom.length){let c=dom[d++];while(c&&fora.has(c.id))c=dom[d++];if(c){o.push(c.id);fora.add(c.id)}}
  if(!fora.has(it.id)){o.push(it.id);fora.add(it.id)}}
 return o}
/* CACD: S.resp[id]={ok,n,errou,t,s,e}; s e e só existem nas respostas novas, as antigas são estimadas */
const cacd=id=>{const r=window.S&&S.resp&&S.resp[id];if(!r||r.ok==null)return null;
 const s=r.s!=null?r.s:r.ok?(r.errou?1:(r.n||1)):0,e=r.e!=null?r.e:(r.errou||r.ok===false?1:0);return{ok:!!r.ok,s,e,t:r.t}};
window.__peso={ordena,peso,cacd};
})();
