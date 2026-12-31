/* passa o que a página leu para o fundo da extensão (só ele fala com o programa no 127.0.0.1) */
window.addEventListener('message',function(e){
  if(e.source!==window||!e.data||e.data.itinYt!==1)return;
  try{chrome.runtime.sendMessage({yt:e.data})}catch(x){}
});
