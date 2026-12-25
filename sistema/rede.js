/* rede.js: liga os aparelhos e as pessoas que têm a mesma nota.
   Guardar: eventos assinados e cifrados em servidores públicos e gratuitos (protocolo Nostr). O servidor não lê nada: a chave de ler fica só nos aparelhos e no link.
   Quem recebe o link de ver tem a chave de ler, mas não a de assinar, então não consegue mudar nada.
   Ao vivo: ligação direta entre os aparelhos (WebRTC). Enquanto ela não abre, ou se a rede não deixar, as mudanças vão pelos mesmos servidores. */
window.__rede=(function(){
const RL=window.__RL||['wss://relay.primal.net','wss://relay.snort.social','wss://offchain.pub','wss://nos.lol','wss://relay.damus.io'],RE=window.__RL?[]:['wss://purplerelay.com','wss://relay.nostr.net'],KG=30078,KV=20078;
const en=new TextEncoder(),de=new TextDecoder(),rnd=n=>crypto.getRandomValues(new Uint8Array(n)),seg=()=>Math.floor(Date.now()/1000);
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)},ub=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
const bu=u=>b64(u).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),ubu=t=>ub(t.replace(/-/g,'+').replace(/_/g,'/'));
let X=null,EU=null;const pronto=(async()=>{if(!window.__secp)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=__arq('secp.js');s.onload=ok;s.onerror=no;document.head.appendChild(s)});X=window.__secp;const sk=rnd(32);EU={sk,pk:X.hex(X.schnorr.getPublicKey(sk))}})();
const sha=async u=>new Uint8Array(await crypto.subtle.digest('SHA-256',typeof u==='string'?en.encode(u):u));

/* ---------- cifra: comprime e depois cifra ---------- */
const fluxo=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer());
async function cifra(K,o){let u=en.encode(JSON.stringify(o)),z=0;if(u.length>160&&window.CompressionStream)try{const c=await fluxo(u,CompressionStream);if(c.length<u.length){u=c;z=1}}catch(e){}const iv=rnd(12),v=new Uint8Array(u.length+1);v[0]=z;v.set(u,1);const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},K.ck,v)),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);return b64(r)}
async function decifra(K,t){const r=ub(t),v=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:r.subarray(0,12)},K.ck,r.subarray(12)));let u=v.subarray(1);if(v[0])u=await fluxo(u,DecompressionStream);return JSON.parse(de.decode(u))}
/* chaves de uma nota ou do caderno: sk assina (editar), pk confere, ak lê */
async function chave(o){await pronto;const K={sk:o.sk?(typeof o.sk==='string'?ubu(o.sk):o.sk):null,ab:typeof o.ak==='string'?ubu(o.ak):o.ak};K.pk=K.sk?X.hex(X.schnorr.getPublicKey(K.sk)):X.hex(ubu(o.pk));K.ck=await crypto.subtle.importKey('raw',K.ab,'AES-GCM',false,['encrypt','decrypt']);K.tag=X.hex(await sha('sala:'+K.pk)).slice(0,32);return K}
const nova=()=>({sk:bu(rnd(32)),ak:bu(rnd(16))}),pkCurta=K=>bu(X.un(K.pk));
/* caderno da pessoa: a mesma chave em todos os aparelhos dela, tirada do endereço secreto do progresso */
async function deSemente(t){const k=await crypto.subtle.importKey('raw',en.encode(t),'HKDF',false,['deriveBits']),d=async i=>new Uint8Array(await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt:en.encode('itinerario-note'),info:en.encode(i)},k,256));return{sk:bu(await d('assina')),ak:bu((await d('le')).slice(0,16))}}
const bruto=e=>JSON.stringify([0,e.pubkey,e.created_at,e.kind,e.tags,e.content]);
async function evento(K,kind,tags,content,ts){const e={pubkey:K.pk,created_at:ts||seg(),kind,tags,content},h=await sha(bruto(e));e.id=X.hex(h);e.sig=X.hex(await X.schnorr.signAsync(h,K.sk));return e}
async function confere(e){try{const h=await sha(bruto(e));return X.hex(h)===e.id&&await X.schnorr.verifyAsync(X.un(e.sig),h,X.un(e.pubkey))}catch(x){return false}}

/* ---------- servidores ---------- */
const SK=new Map(),SUB=new Map(),FILA=new Map(),OU=new Set();let ligado=false,nS=0;
const abertos=()=>{let n=0;for(const r of SK.values())if(r.w&&r.w.readyState===1)n++;return n},avisa=()=>OU.forEach(f=>{try{f(abertos())}catch(e){}});
function liga(){if(ligado)return;ligado=true;RL.forEach(u=>abre(u,0));setTimeout(()=>{if(ligado&&abertos()<2)RE.forEach(u=>abre(u,0))},9000)}
function abre(u,n){let r=SK.get(u);if(!r)SK.set(u,r={u});clearTimeout(r.tm);let w;try{w=r.w=new WebSocket(u)}catch(e){return}const mt=setTimeout(()=>{if(w.readyState===0)try{w.close()}catch(e){}},12000);
 w.onopen=()=>{clearTimeout(mt);n=0;for(const[id,s]of SUB)w.send(JSON.stringify(['REQ',id,...s.f]));for(const f of FILA.values())if(!f.ok.has(u)&&!f.no.has(u))w.send(f.j);avisa()};
 w.onmessage=m=>{let d;try{d=JSON.parse(m.data)}catch(e){return}if(d[0]==='EVENT'){const s=SUB.get(d[1]),e=d[2];if(s&&e&&!s.vi.has(e.id)){s.vi.add(e.id);if(s.vi.size>6000)s.vi.clear();s.cb(e)}}else if(d[0]==='EOSE'){const s=SUB.get(d[1]);if(s&&s.fim)s.fim(u)}else if(d[0]==='OK'){const f=FILA.get(d[1]);if(f){(d[2]?f.ok:f.no).add(u);if(f.ok.size>=Math.min(2,abertos())){FILA.delete(d[1]);f.certo(true)}}}};
 w.onclose=()=>{clearTimeout(mt);if(r.w!==w)return;r.w=null;avisa();if(ligado)r.tm=setTimeout(()=>abre(u,n+1),Math.min(45000,1100*Math.pow(1.9,n))*(.8+Math.random()*.4))}}
/* voltou a internet ou a tela acendeu: não espera a próxima tentativa */
const acorda=()=>{if(ligado)for(const r of SK.values())if(!r.w)abre(r.u,0)};addEventListener('online',acorda);document.addEventListener('visibilitychange',()=>{if(!document.hidden)acorda()});
const paraTodos=j=>{for(const r of SK.values())if(r.w&&r.w.readyState===1)try{r.w.send(j)}catch(e){}};
function publica(ev,passa){return new Promise(certo=>{const f={j:JSON.stringify(['EVENT',ev]),ok:new Set(),no:new Set(),certo};FILA.set(ev.id,f);paraTodos(f.j);if(passa)setTimeout(()=>{if(FILA.delete(ev.id))certo(false)},4000)})}
function assina(f,cb,fim){const id='s'+(++nS)+Math.random().toString(36).slice(2,7),s={f,cb,fim,vi:new Set()};SUB.set(id,s);paraTodos(JSON.stringify(['REQ',id,...f]));return()=>{if(SUB.delete(id))paraTodos(JSON.stringify(['CLOSE',id]))}}
/* busca de uma vez: espera a resposta de dois servidores (ou 7 s) e fica com a versão mais nova de cada coisa */
function busca(f){return new Promise(ok=>{const M=new Map(),F=new Set();let t=0,fim=false;const acaba=()=>{if(fim)return;fim=true;clearTimeout(t0);clearTimeout(t);para();ok([...M.values()])},para=assina(f,e=>{const d=(e.tags.find(x=>x[0]==='d')||[])[1]||e.id,k=e.pubkey+d,a=M.get(k);if(!a||e.created_at>a.created_at)M.set(k,e)},u=>{F.add(u);if(F.size>=Math.min(2,Math.max(1,abertos()))&&!t)t=setTimeout(acaba,F.size>1?250:900)}),t0=setTimeout(acaba,7000)})}

/* ---------- sala: quem está junto agora ---------- */
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
async function sala(K,o){await pronto;liga();const s={K,G:new Map(),q:0,fr:[],on:true},prova=K.sk?X.hex(await X.schnorr.signAsync(await sha('edita:'+K.pk+':'+EU.pk),K.sk)):'';
 const manda=async m=>{if(s.on)return publica(await evento(EU,KV,[['t',K.tag]],await cifra(K,m)),1)};
 const oi=para=>manda({a:'oi',para:para||'',nm:o.nome(),ap:o.ap,ed:prova}),muda=()=>o.pares&&o.pares([...s.G.values()].filter(p=>p.nm!=null));
 const sai=p=>{if(!s.G.delete(p.id))return;p.fim=1;if(p.pc)try{p.pc.close()}catch(e){}if(p.nm!=null&&o.saiu)o.saiu(p);muda()};
 const par=id=>{let p=s.G.get(id);if(!p)s.G.set(id,p={id,vs:new Set(),n:0,ic:[]});p.ult=Date.now();return p};
 const entrega=(p,j)=>{if(p.vs.has(j.q))return;p.vs.add(j.q);if(p.vs.size>4000)p.vs=new Set([...p.vs].slice(-1500));for(const m of j.m)try{o.chega(m,p)}catch(e){console.warn('sala',e)}};
 /* ligação direta */
 const canal=(p,dc)=>{dc.binaryType='arraybuffer';dc.onopen=()=>{p.dc=dc;p.n=0;muda();o.ligou&&o.ligou(p)};dc.onclose=()=>{if(p.dc!==dc)return;p.dc=null;muda();const t=p.ult;setTimeout(()=>{if(!p.dc&&p.ult===t)sai(p)},7000)};const Q=new Map();dc.onmessage=e=>{p.ult=Date.now();let j;try{j=JSON.parse(e.data)}catch(x){return}if(j.pt){const[id,i,n]=j.pt,a=Q.get(id)||[];a[i]=j.s;Q.set(id,a);let c=0;for(const x of a)if(x!=null)c++;if(c<n)return;Q.delete(id);j=JSON.parse(a.join(''))}entrega(p,j)}};
 const liga2=p=>{if(p.pc)try{p.pc.close()}catch(e){}const pc=p.pc=new RTCPeerConnection({iceServers:ICE});p.dc=null;let env=false;const L=[];pc.onicecandidate=e=>{if(!e.candidate)return;L.push(e.candidate.toJSON());if(env&&!p.it)p.it=setTimeout(()=>{p.it=0;manda({a:'ic',para:p.id,c:L.splice(0)})},150)};pc.onconnectionstatechange=()=>{if(p.pc===pc&&pc.connectionState==='failed'){p.dc=null;if(p.n<3&&EU.pk<p.id)setTimeout(()=>oferece(p),900);muda()}};pc.ondatachannel=e=>canal(p,e.channel);
  const espera=()=>new Promise(ok=>{if(pc.iceGatheringState==='complete')return ok();const t=setTimeout(ok,700);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);ok()}})});
  return{pc,envia:async()=>{await espera();L.length=0;env=true;await manda({a:'sd',para:p.id,d:{type:pc.localDescription.type,sdp:pc.localDescription.sdp}})}}};
 const oferece=async p=>{if(p.fim||p.dc||!window.RTCPeerConnection)return;p.n++;try{const l=liga2(p);canal(p,l.pc.createDataChannel('n'));await l.pc.setLocalDescription(await l.pc.createOffer());await l.envia();setTimeout(()=>{if(!p.dc&&!p.fim&&p.n<3&&s.G.has(p.id)&&p.pc===l.pc)oferece(p)},13000)}catch(e){console.warn('oferta',e)}};
 const trata=async(m,id)=>{if(m.a==='oi'){const novo=!s.G.has(id),p=par(id),an=p.nm;p.nm=String(m.nm||'').slice(0,40);p.ap=m.ap;if(m.ed&&!p.ed)try{p.ed=await X.schnorr.verifyAsync(X.un(m.ed),await sha('edita:'+K.pk+':'+id),X.un(K.pk))}catch(e){}if(an==null||an!==p.nm){muda();if(an==null&&o.entrou)o.entrou(p)}if(m.para!==EU.pk&&(novo||!p.dc))await oi(id);if(!p.dc&&!p.pc&&EU.pk<id)oferece(p);return}
  if(m.a==='tchau'){const p=s.G.get(id);if(p)sai(p);return}
  if(m.a==='fr'){const p=par(id);if(p.nm==null)oi(id);for(const j of m.L)entrega(p,j);return}
  if(m.para!==EU.pk)return;const p=par(id);
  if(m.a==='sd'){try{if(m.d.type==='offer'){const l=liga2(p);await l.pc.setRemoteDescription(m.d);for(const c of p.ic.splice(0))l.pc.addIceCandidate(c).catch(()=>{});await l.pc.setLocalDescription(await l.pc.createAnswer());await l.envia()}else if(p.pc&&p.pc.signalingState==='have-local-offer'){await p.pc.setRemoteDescription(m.d);for(const c of p.ic.splice(0))p.pc.addIceCandidate(c).catch(()=>{})}}catch(e){console.warn('sinal',e)}}
  else if(m.a==='ic'){for(const c of m.c)if(p.pc&&p.pc.remoteDescription)p.pc.addIceCandidate(c).catch(()=>{});else p.ic.push(c)}};
 const para=assina([{kinds:[KV],'#t':[K.tag],since:seg()-3}],async e=>{if(!s.on||e.pubkey===EU.pk)return;let m;try{m=await decifra(K,e.content)}catch(x){return}if((m.a==='oi'||o.confere)&&!await confere(e))return;trata(m,e.pubkey)});
 const direto=(p,t)=>{if(t.length<50000){p.dc.send(t);return}const id=Math.random().toString(36).slice(2,9),n=Math.ceil(t.length/48000);for(let i=0;i<n;i++)p.dc.send(JSON.stringify({pt:[id,i,n],s:t.slice(i*48000,(i+1)*48000)}))};
 const solta=()=>{s.ft=0;while(s.fr.length){const L=[];let n=0;while(s.fr.length&&(n<26000||!L.length)){const j=s.fr.shift();n+=JSON.stringify(j).length;L.push(j)}manda({a:'fr',L})}};
 /* manda para quem está junto; "leve" é o que só vale se chegar na hora (ponta da caneta, posição) */
 s.vivo=(m,leve)=>{if(!s.on||!s.G.size)return;const j={q:++s.q,m:[m]};let t='',falta=false;for(const p of s.G.values()){if(p.dc&&p.dc.readyState==='open'){if(leve&&p.dc.bufferedAmount>200000)continue;t=t||JSON.stringify(j);try{direto(p,t)}catch(e){falta=true}}else falta=true}if(falta&&!leve&&JSON.stringify(j).length<30000){s.fr.push(j);if(!s.ft)s.ft=setTimeout(solta,220)}};
 const TS=new Map(),pend=new Map();
 /* guarda uma parte (troca a anterior de mesmo nome); resolve quando dois servidores confirmam */
 s.guarda=async(d,c,tags)=>{if(!K.sk)return false;const ts=Math.max(seg(),(TS.get(d)||0)+1);TS.set(d,ts);const e=await evento(K,KG,[['d',d],...(tags||[])],await cifra(K,c),ts),a=pend.get(d);if(a&&FILA.has(a)){const f=FILA.get(a);FILA.delete(a);f.certo(false)}pend.set(d,e.id);return publica(e)};
 const abreEv=async e=>{if(o.confere&&!await confere(e))return null;const d=(e.tags.find(t=>t[0]==='d')||[])[1]||'';try{return{d,c:await decifra(K,e.content),t:e.created_at}}catch(x){return null}};
 s.busca=async f=>{const L=[];for(const e of await busca([Object.assign({kinds:[KG],authors:[K.pk]},f||{})])){const x=await abreEv(e);if(x){TS.set(x.d,Math.max(TS.get(x.d)||0,x.t));L.push(x)}}return L};
 let para2=null;s.acompanha=cb=>{para2&&para2();para2=assina([{kinds:[KG],authors:[K.pk],since:seg()-20}],async e=>{const x=await abreEv(e);if(x)cb(x)})};
 s.oi=()=>oi();s.pares=()=>[...s.G.values()];s.fecha=()=>{if(!s.on)return;manda({a:'tchau'});for(const p of s.G.values())if(p.pc)try{p.pc.close()}catch(e){}s.on=false;clearInterval(bate);para();para2&&para2();removeEventListener('pagehide',s.fecha);document.removeEventListener('visibilitychange',volta)};
 const volta=()=>{if(!document.hidden&&s.on)oi()};document.addEventListener('visibilitychange',volta);addEventListener('pagehide',s.fecha);
 const bate=setInterval(()=>{const ag=Date.now();for(const p of[...s.G.values()])if(!p.dc&&ag-p.ult>80000)sai(p);if(!document.hidden)oi()},28000);
 /* só se apresenta quando algum servidor está aberto */
 const comeca=()=>{if(abertos()){OU.delete(comeca);oi();setTimeout(()=>{if(s.on&&!s.G.size)oi()},1800)}};OU.add(comeca);comeca();return s}
/* lê o que está guardado sem entrar na sala */
async function le(K,f){await pronto;liga();const L=[];for(const e of await busca([Object.assign({kinds:[KG],authors:[K.pk]},f||{})])){const d=(e.tags.find(t=>t[0]==='d')||[])[1]||'';try{L.push({d,c:await decifra(K,e.content),t:e.created_at})}catch(x){}}return L}
return{pronto,chave,nova,le,deSemente,pkCurta,sala,abertos,ouve:f=>{OU.add(f);return()=>OU.delete(f)},liga,b64,ub,bu,ubu,get eu(){return EU&&EU.pk}}
})();
