/* Entrada rápida: um link com a chave e a senha conecta este aparelho sem digitar nada */
(function(){const h=location.hash||'';if(h.indexOf('#entrar=')!==0)return;
 try{let b=h.slice(8).replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';const o=JSON.parse(atob(b));
  if(o.k){const old=localStorage.getItem('itinerario_gh_chave');localStorage.setItem('itinerario_gh_chave',String(o.k).trim());if(old!==o.k)localStorage.removeItem('itinerario_gh_gist')}
  if(o.p)localStorage.setItem('itinerario_priv',String(o.p).toUpperCase().replace(/[^A-Z0-9]/g,''));
  window.__entrouPorLink=true}catch(e){}
 try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}})();
