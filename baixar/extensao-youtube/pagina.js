/* roda dentro da página do YouTube: lê o vídeo atual do próprio player e passa para a ponte (ponte.js) */
(function(){
  function le(){
    try{
      var shorts=location.pathname.indexOf('/shorts')===0;
      var p=document.getElementById(shorts?'shorts-player':'movie_player')||document.getElementById('movie_player');
      var r=p&&p.getPlayerResponse?p.getPlayerResponse():null;
      var d=r&&r.videoDetails||{},m=r&&r.microformat&&r.microformat.playerMicroformatRenderer||{};
      var toca=!!(p&&p.getPlayerState&&p.getPlayerState()===1);
      var v=document.querySelector('video');if(v&&!v.paused&&!v.ended)toca=true;
      window.postMessage({itinYt:1,id:String(d.videoId||''),t:String(d.title||document.title||'').slice(0,300),c:String(d.author||'').slice(0,120),g:String(m.category||'').slice(0,60),s:shorts?1:0,p:toca?1:0},location.origin);
    }catch(e){}
  }
  setInterval(le,5000);le();
})();
