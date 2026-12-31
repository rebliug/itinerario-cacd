/* manda para o programa do Itinerário, no próprio computador (porta 47321). Se o programa estiver fechado, não faz nada */
chrome.runtime.onMessage.addListener(function(m){
  if(!m||!m.yt)return;
  var y=m.yt,o={id:y.id,t:y.t,c:y.c,g:y.g,s:y.s,p:y.p};
  fetch('http://127.0.0.1:47321/yt',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)}).catch(function(){});
});
