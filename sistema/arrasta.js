/* arrasta.js: arrastar com a caneta rola a lista, a fila ou a página, em vez de clicar no que está embaixo. Com o mouse vale só nas filas. */
(function(){
const FORA='.nt-area,.nt-rd,.nt-pg,input,select,textarea,[contenteditable],canvas,video,iframe,.hh-p,[data-parado]',FILA='.nt-nv,.nt-gp,.nt-bar,.chips,.nm-fl,[data-fila]';
let a=null,cl=0,rq=0;
const acha=(e,x)=>{for(let n=e;n&&n!==document.documentElement&&n!==document.body;n=n.parentElement){const s=getComputedStyle(n);if(x?n.scrollWidth>n.clientWidth+2&&/auto|scroll/.test(s.overflowX):n.scrollHeight>n.clientHeight+2&&/auto|scroll/.test(s.overflowY))return n}return x?null:document.scrollingElement};
addEventListener('pointerdown',e=>{a=null;cancelAnimationFrame(rq);if(e.button||e.pointerType==='touch'||!e.target.closest||e.target.closest(FORA))return;const m=e.pointerType==='mouse';if(m&&!e.target.closest(FILA))return;const X=acha(e.target,1),Y=m?null:acha(e.target,0);if(X||Y)a={id:e.pointerId,x:e.clientX,y:e.clientY,X,Y,v:0,t:e.timeStamp}},{capture:true,passive:true});
addEventListener('pointermove',e=>{if(!a||e.pointerId!==a.id)return;if(!(e.buttons||e.pressure)){a=null;return}const dx=e.clientX-a.x,dy=e.clientY-a.y;
 if(!a.on){if(Math.hypot(dx,dy)<7)return;a.h=a.X&&Math.abs(dx)>=Math.abs(dy)*.8;a.el=a.h?a.X:a.Y;if(!a.el){a=null;return}a.on=1;a.s=a.h?a.el.scrollLeft:a.el.scrollTop;a.u=a.h?e.clientX:e.clientY;document.documentElement.classList.add('arrastando');try{getSelection().removeAllRanges()}catch(z){}}
 const p=a.h?e.clientX:e.clientY,d=Math.max(1,e.timeStamp-a.t);a.v=a.v*.6+(a.u-p)/d*.4;a.u=p;a.t=e.timeStamp;const s=a.s-(a.h?dx:dy);if(a.h)a.el.scrollLeft=s;else a.el.scrollTop=s},{capture:true,passive:true});
const fim=e=>{if(!a||e.pointerId!==a.id)return;const g=a;a=null;if(!g.on)return;document.documentElement.classList.remove('arrastando');if(e.type!=='pointerup')return;cl=performance.now();let v=e.timeStamp-g.t<60?g.v:0,t=performance.now();
 const f=n=>{const d=Math.min(40,n-t);t=n;if(g.h)g.el.scrollLeft+=v*d;else g.el.scrollTop+=v*d;v*=Math.pow(.996,d);if(Math.abs(v)>.03)rq=requestAnimationFrame(f)};if(Math.abs(v)>.08)rq=requestAnimationFrame(f)};
addEventListener('pointerup',fim,true);addEventListener('pointercancel',fim,true);
/* o toque que terminou um arraste não clica */
addEventListener('click',e=>{if(performance.now()-cl<320&&e.detail){e.preventDefault();e.stopImmediatePropagation()}cl=0},true);
addEventListener('dragstart',e=>{if(a)e.preventDefault()},true);
const s=document.createElement('style');s.textContent='.arrastando,.arrastando *{user-select:none!important;-webkit-user-select:none!important;cursor:grabbing!important;scroll-behavior:auto!important;scroll-snap-type:none!important}';document.head.appendChild(s);
})();
