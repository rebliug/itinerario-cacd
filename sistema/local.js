/* Sem internet: o vídeo vem da cópia baixada no site; se não tiver, do servidor local do PC com o HD (127.0.0.1:8777) */
(function(){
const BASE='http://127.0.0.1:8777';
const nk=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const toks=t=>nk(t).replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(w=>w.length>2);
const PASTAS=[
 [/gran/,/sob medida|redacao/,/^gran reda/],[/gran/,/./,/^gran slmb/],
 [/pilula|matematica para economia/,0,/^01/],[/ingles/,0,/^02/],[/frances/,0,/^03/],[/espanhol/,0,/^04/],[/capacita/,0,/^05/],
 [/geografia/,0,/^07/],[/economia/,0,/^08/],[/portugues/,0,/^11/],[/plantao/,0,/^13/],[/magna/,0,/^14/],
 [/historia do brasil/,0,/^15/],[/direito/,0,/^16/],[/politica internacional/,0,/^17/],[/historia mundial/,0,/^18/],
 [/mentoria/,0,/^mentoria/],[/simulado|correc/,0,/^(correcoes de simulado|simulado)/]];
const pastaDe=c=>{const n=nk(c);for(const [a,b,r] of PASTAS){if(a.test(n)&&(!b||b.test(n)))return r}return null};
let IDX=null,TS=0;
const carrega=()=>{if(IDX&&Date.now()-TS<60000)return Promise.resolve(IDX);
 const ct=new AbortController(),to=setTimeout(()=>ct.abort(),2500);
 return fetch(BASE+'/indice',{signal:ct.signal}).then(r=>r.json()).then(j=>{clearTimeout(to);IDX=j&&j.ok?j:null;if(IDX)for(const f of IDX.arquivos){f._ft=toks(f.t);f._pn=nk(f.p)}TS=Date.now();return IDX}).catch(()=>{clearTimeout(to);IDX=null;return null})};
const dk=t=>{const s=nk(t),m=s.match(/(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/);if(!m)return'';const y=m[3].length===2?'20'+m[3]:m[3];return(+m[1])+'-'+(+m[2])+'-'+y+((s.match(/manha|tarde|noite/)||[''])[0])};
const acha=(idx,info)=>{const pf=pastaDe(info.curso);if(!pf)return null;const tt=toks(info.t);let best=null,bs=0;
 for(const f of idx.arquivos){if(!pf.test(f._pn))continue;const ft=f._ft,inter=tt.filter(w=>ft.includes(w)).length,jac=inter/((new Set([...tt,...ft])).size||1);
  let s=jac;const cap=pf.source==='^05',d1=dk(info.t);if(d1&&d1===dk(f.t))s+=3;else if(f.n===info.n&&(!cap||jac>=0.2||!tt.length||!ft.length))s+=2;if(s>bs){bs=s;best=f}}
 return bs>=0.5?best:null};
window.__hdCobertura=async()=>{const idx=await carrega();if(!idx)return null;const r={total:0,ok:0,falta:[]};for(const c of (window.AULAS_INST||[]))for(const a of c.aulas||[]){if(!a.u)continue;r.total++;const f=achaId(idx,vidDe(a.u),{curso:c.nome,n:a.n,t:a.t});if(f)r.ok++;else r.falta.push(c.nome+' Nº'+a.n)}return r};
const vidDe=u=>{const m=String(u||'').match(/(?:youtu\.be\/|[?&]v=|\/embed\/)([\w-]{11})/);return m?m[1]:''};
const achaId=(idx,id,base)=>{let f=base?acha(idx,base):null;if(f)return f;
 for(const c of (window.AULAS_INST||[]))for(const a of c.aulas||[]){if(!a.u||vidDe(a.u)!==id)continue;f=acha(idx,{curso:c.nome,n:a.n,t:a.t});if(f)return f}
 return null};
const idDe=fr=>{const m=String(fr.src||'').match(/\/embed\/([\w-]{11})/);return m?m[1]:''};
window.__hdArquivo=async id=>{const idx=await carrega();if(!idx)return null;const f=achaId(idx,id,window.__aulaInfo&&window.__aulaInfo('yt:'+id));if(!f)return false;
 return{url:BASE+'/v/'+f.rel.split('/').map(encodeURIComponent).join('/'),nome:f.rel.split('/').pop()}};
/* o vídeo do YouTube está tocando? então não mexe nele, mesmo que a conferência da internet tenha falhado */
const tocando=fr=>{const a=window.__ytAtual;return !!a&&a.ifr===fr&&a.st===1&&Date.now()-(a.msg||0)<4000};
const troca=(fr,f,id,src)=>{const box=fr.parentElement;if(!box||tocando(fr))return;const v=document.createElement('video');
 const at=window.__ytAtual;if(at&&at.ifr===fr&&at.t>5)v.dataset.t0=String(at.t);
 v.controls=true;v.autoplay=true;v.playsInline=true;v.preload='metadata';v.dataset.vk='yt:'+id;
 v.src=src||BASE+'/v/'+f.rel.split('/').map(encodeURIComponent).join('/');
 const ab=getComputedStyle(box).position!=='static';
 v.style.cssText=ab?'position:absolute;inset:0;width:100%;height:100%;background:#000':'display:block;width:100%;aspect-ratio:16/9;background:#000';
 box.replaceChild(v,fr)};
const aviso=(fr,txt)=>{const box=fr.parentElement;if(!box||box.querySelector('.hd-av'))return;const d=document.createElement('div');d.className='hd-av';
 d.style.cssText='position:absolute;left:0;right:0;bottom:0;padding:8px 12px;font-size:13px;background:rgba(0,0,0,.75);color:#fff;z-index:2';d.textContent=txt;box.appendChild(d)};
const semNet=()=>{if(navigator.onLine===false)return Promise.resolve(true);const ct=new AbortController(),to=setTimeout(()=>ct.abort(),3500);
 return fetch('https://www.youtube-nocookie.com/favicon.ico',{mode:'no-cors',cache:'no-store',signal:ct.signal}).then(()=>false,()=>true).then(x=>{clearTimeout(to);return x})};
const trata=fr=>{if(fr.dataset.hdOk)return;fr.dataset.hdOk='1';const id=idDe(fr);if(!id||!window.__aulaInfo)return;
 const info=window.__aulaInfo('yt:'+id);if(!info&&!window.AULAS_INST)return;
 semNet().then(async sem=>{if(!sem||!fr.isConnected)return;const bx=window.__bxUrl&&await window.__bxUrl(id).catch(()=>null);if(bx){if(fr.isConnected)troca(fr,null,id,bx);return}
  const idx=await carrega();if(!fr.isConnected)return;const f=idx&&achaId(idx,id,info);
  if(f)troca(fr,f,id);else if(!tocando(fr))aviso(fr,idx?'Sem internet e esta aula não está no HD.':'Sem internet e o servidor do HD não está ligado neste PC.')})};
const varre=n=>{if(n.nodeType!==1)return;if(n.tagName==='IFRAME'&&/youtube-nocookie\.com\/embed\//.test(n.src||''))trata(n);else if(n.querySelectorAll)n.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach(trata)};
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(varre)}).observe(document.documentElement,{childList:true,subtree:true});
/* caiu a internet: o que já carregou continua tocando; só troca pelo HD quando o vídeo parar de verdade */
let esperaOff=null;const semRede=()=>{clearTimeout(esperaOff);if(navigator.onLine!==false)return;document.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach(fr=>{if(tocando(fr)){esperaOff=setTimeout(semRede,3000);return}delete fr.dataset.hdOk;trata(fr)})};
window.addEventListener('offline',()=>{esperaOff=setTimeout(semRede,8000)});
})();
