import {MAPA,T} from './lyfta_dados.mjs';import fs from 'fs';
const out={};let n=0;const falta=new Set();
for(const [f,ini,dur,B] of T){const t0=Date.parse(ini),N=B.reduce((a,b)=>a+b[1].split(',').length,0);let k=0;
 for(const [nome,ss] of B){const e=MAPA[nome];if(!e){falta.add(nome);continue}
  for(const s of ss.split(',')){const [kg,r]=s.split('x');const d=Math.round(t0+(k+.5)*dur*60000/N);out['ly'+f+k.toString(36)]=[e,+kg,r,d];k++;n++}}}
if(falta.size)throw new Error('sem mapa: '+[...falta]);
fs.writeFileSync(process.argv[2],`/* treino_hist.js: treinos do Lyfta de agosto a dezembro de 2026, lidos do histórico do Guilber em 31/12/2026.
   Entram uma vez no S.trs (chave ly...), sem repetir o que já existe no mesmo dia e exercício. Gerado por ferramentas/treino_lyfta. */
window.__trLyfta=${JSON.stringify(out)};\n`);
console.log(T.length,'treinos',n,'séries');
