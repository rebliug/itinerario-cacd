// monta sistema/videos_q.js a partir dos arquivos desta pasta:
// conceitos.txt (chave | o que o vídeo explica), escolhas.tsv (chave, id do YouTube, título),
// duracao.tsv (id, canal, duração), mapa.txt (id da questão e seus conceitos), assuntos.json (assunto -> conceitos)
// uso: node ferramentas/videos/gera.mjs  (depois: node ferramentas/monta.mjs)
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const P=path.dirname(fileURLToPath(import.meta.url)),R=f=>fs.readFileSync(path.join(P,f),'utf8'),linhas=t=>t.split('\n').map(l=>l.replace(/\r$/,'')).filter(l=>l.trim()&&l[0]!='#');
const L={};for(const l of linhas(R('conceitos.txt'))){const[k,t]=l.split('|').map(x=>x.trim());L[k]=t}
const D={};for(const l of linhas(R('duracao.tsv'))){const[i,c,d]=l.split('\t');D[i]=[c,d]}
const C={};for(const l of linhas(R('escolhas.tsv'))){const[k,i,t]=l.split('\t');if(!L[k])throw new Error('conceito sem rótulo: '+k);if(!D[i])throw new Error('vídeo sem canal/duração: '+i);(C[k]=C[k]||[L[k],[]])[1].push([i,t,...D[i]])}
const Q={};for(const l of linhas(R('mapa.txt'))){const[id,...ks]=l.trim().split(/\s+/);for(const k of ks)if(!C[k])throw new Error('conceito sem vídeo: '+k+' em '+id);Q[id]=ks}
const A=JSON.parse(R('assuntos.json'));for(const a in A)for(const k of A[a])if(!C[k])throw new Error('assunto com conceito sem vídeo: '+a);
const js=`/* vídeos do YouTube que explicam os conceitos de cada questão. Gerado por ferramentas/videos/gera.mjs: não editar aqui.
   c: conceito -> [o que o vídeo explica, [[id, título, canal, duração], ...]]; q: id da questão (sem -v2/-v3) -> conceitos; a: assunto -> conceitos (questões ainda sem lista própria) */
(function(){
const V=window.__vq=${JSON.stringify({c:C,q:Q,a:A})};
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.vidQ=(id,as)=>{const ks=V.q[String(id).replace(/-v\\d$/,'')]||V.a[as]||[];if(!ks.length)return'';
 return\`<div class="vq"><b class="vq-h">🎥 Vídeos que explicam</b>\${ks.map(k=>{const c=V.c[k];return c?\`<div class="vq-c"><span>\${e(c[0])}</span>\${c[1].map(v=>\`<a class="vq-v" href="https://www.youtube.com/watch?v=\${v[0]}" target="_blank" rel="noopener"><i>▶</i><span><b>\${e(v[1])}</b><small>\${e(v[2])} · \${e(v[3])}</small></span></a>\`).join('')}</div>\`:''}).join('')}</div>\`};
const st=document.createElement('style');st.textContent='.vq{border-radius:14px;padding:14px 18px;margin:4px 0 14px;background:var(--hov);font-size:16px;line-height:1.45}.vq-h{display:block;margin:0 0 8px}.vq-c{margin:0 0 10px}.vq-c:last-child{margin:0}.vq-c>span{display:block;font-weight:600;margin:0 0 4px}.vq-v{display:flex;gap:10px;align-items:flex-start;padding:6px 8px;border-radius:10px;color:inherit;text-decoration:none}.vq-v:hover{background:rgba(127,127,127,.12)}.vq-v i{font-style:normal;color:#d1443a;flex:none}.vq-v small{display:block;opacity:.7}';document.head.appendChild(st);
})();
`;
fs.writeFileSync(path.join(P,'../../sistema/videos_q.js'),js);
console.log(Object.keys(C).length+' conceitos, '+Object.values(C).reduce((n,c)=>n+c[1].length,0)+' vídeos, '+Object.keys(Q).length+' questões');
