/* Entrada rápida: um link com a chave e a senha conecta este aparelho sem digitar nada */
(function(){const h=location.hash||'';if(h.indexOf('#entrar=')!==0)return;
 try{let b=h.slice(8).replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';let tx=atob(b);try{tx=decodeURIComponent(escape(tx))}catch(e){}const o=JSON.parse(tx);
  const C=window.__conta,meu=localStorage.getItem('itinerario_gh_chave');
  /* este aparelho já está na conta de outra pessoa: o link entra como mais uma conta, sem mexer na que está aqui */
  if(o.k&&C&&meu&&meu!==o.k&&o.i&&o.i!==(JSON.parse(localStorage.getItem(KEY)||'{}').eu||{}).l){const L=JSON.parse(C.le('itin_contas')||'{}'),id=Object.keys(L).find(k=>L[k].l===o.i)||'l'+Math.random().toString(36).slice(2,9),p=id?'@'+id+'.':'';L[id]=L[id]||{n:o.n||o.i,l:o.i,c:o.c||'#6d3fc0'};
   C.poe('itin_contas',JSON.stringify(L));C.poe(p+'itinerario_gh_chave',String(o.k).trim());if(o.p)C.poe(p+'itinerario_priv',String(o.p).toUpperCase().replace(/[^A-Z0-9]/g,''));C.poe('itin_conta',id||null);sessionStorage.setItem('itin_conta',id);sessionStorage.setItem('itin_troca_conta','1');history.replaceState(null,'',location.pathname);location.reload();return}
  if(o.k){const old=localStorage.getItem('itinerario_gh_chave');localStorage.setItem('itinerario_gh_chave',String(o.k).trim());if(old!==o.k)localStorage.removeItem('itinerario_gh_gist')}
  if(o.p)localStorage.setItem('itinerario_priv',String(o.p).toUpperCase().replace(/[^A-Z0-9]/g,''));
  window.__entrouPorLink=true}catch(e){}
 try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}})();
