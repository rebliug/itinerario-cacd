/* contas, antes de tudo: apaga deste aparelho o que era de quem saiu da conta, e começa do Painel quando a conta mudou */
(function(){const C=window.__conta;if(!C)return;let F=[];try{F=JSON.parse(C.le('itin_conta_fora')||'[]')}catch(e){}
for(const id of F){const p='@'+id+'.';for(const k of Object.keys(localStorage))if(id?k.startsWith(p):k[0]!=='@'&&!/^(itin_conta|itin_rl_fora$|itinerario_(dev|erros)$)/.test(k))C.poe(k,null);
 for(const b of['itin-notas','itin-hist','itin-livros'].concat(id?[]:['itin-rascunho','itin-chave']))try{indexedDB.deleteDatabase(b+(id?'_'+id:''))}catch(e){}}
if(F.length)C.poe('itin_conta_fora',null);
try{if(sessionStorage.getItem('itin_troca_conta'))for(const k of['itin_troca_conta','itin_aqui','itin_volta'])sessionStorage.removeItem(k)}catch(e){}})();
