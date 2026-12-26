/* Treino de Português: questões próprias, no formato de prova, com explicação na hora */
(function(){
/* [assunto, enunciado, [certa, erradas...], explicação] : a certa vem sempre primeiro aqui e é embaralhada na tela */
const O='Pronomes oblíquos',C='Colocação pronominal',K='Crase',V='Concordância',R='Regência';
const Q=[
[O,'Substituindo o termo destacado em "Entreguei <b>o relatório</b> ao chefe", a forma correta é:',['Entreguei-o ao chefe.','Entreguei-lhe ao chefe.','Entreguei-no ao chefe.','Entreguei-lo ao chefe.'],'"O relatório" é objeto direto (entregar algo): pronome o. "Lhe" substitui objeto indireto.'],
[O,'Substituindo o termo destacado em "O fiscal enviou a notificação <b>ao contribuinte</b>", tem-se:',['O fiscal enviou-lhe a notificação.','O fiscal enviou-o a notificação.','O fiscal enviou-no a notificação.','O fiscal enviou-se a notificação.'],'"Ao contribuinte" é objeto indireto (a quem): pronome lhe.'],
[O,'Ao substituir o complemento em "Vamos <b>analisar os processos</b>", a forma correta é:',['Vamos analisá-los.','Vamos analisar-lhes.','Vamos analisá-nos.','Vamos analisar-los.'],'Verbo terminado em r perde o r, ganha acento (analisá) e o pronome vira lo, los.'],
[O,'Ao substituir o complemento em "Os servidores <b>fizeram o cadastro</b>", a forma correta é:',['Os servidores fizeram-no.','Os servidores fizeram-lo.','Os servidores fizeram-o.','Os servidores fizeram-lhe.'],'Verbo terminado em som nasal (m, ão, õe): o pronome vira no, na, nos, nas.'],
[O,'Em "Fiz o trabalho e <b>quis entregá-lo</b> cedo", o pronome "lo" exerce a função de:',['objeto direto','objeto indireto','sujeito','complemento nominal'],'Entregar algo: "o trabalho" é objeto direto, retomado por lo.'],
[O,'Em "O livro não <b>lhe</b> pertence", o pronome "lhe" é:',['objeto indireto','objeto direto','adjunto adverbial','sujeito'],'Pertencer a alguém: verbo transitivo indireto.'],
[O,'Em "Roubaram-<b>me</b> a carteira", o pronome "me" tem valor:',['possessivo (a minha carteira)','de sujeito','de objeto direto','reflexivo'],'"Roubaram a minha carteira": o oblíquo indica posse.'],
[O,'Assinale a frase correta quanto ao emprego de "eu" e "mim".',['Este documento é para eu assinar.','Este documento é para mim assinar.','Entre eu e você não há segredos.','Trouxeram o processo para eu.'],'Antes de verbo no infinitivo, quando é quem pratica a ação: eu. Depois de preposição, sem verbo: mim ("entre mim e você").'],
[O,'Assinale a alternativa correta.',['Entre mim e o diretor não houve conflito.','Entre eu e o diretor não houve conflito.','Para mim fazer o cálculo, preciso dos dados.','O recurso chegou até eu ontem.'],'Depois de preposição (entre, até) usa-se o pronome oblíquo tônico: mim.'],
[O,'Qual é um pronome pessoal do caso oblíquo?',['nos','nós','eu','tu'],'Nós, eu e tu são retos (sujeito). Nos é oblíquo.'],
[O,'Em "Ela trouxe os documentos <b>consigo</b>", "consigo" significa:',['com ela mesma','com você, o ouvinte','com nós','com eles outros'],'Consigo é reflexivo: refere-se ao próprio sujeito.'],
[O,'Assinale a frase correta.',['Convidaram-na para a reunião.','Convidaram-lhe para a reunião.','Convidaram ela para a reunião.','Convidaram-la para a reunião.'],'Convidar é transitivo direto: a. Depois de som nasal, na.'],
[O,'Assinale a frase em que "o" é pronome oblíquo.',['Quando chegou, cumprimentei-o.','O servidor chegou cedo.','Não sei o que houve.','O mais importante é estudar.'],'Em "cumprimentei-o", o substitui uma pessoa. Nas outras é artigo ou pronome demonstrativo.'],
[O,'Complete: "Não ___ interessa saber se o prazo era ___."',['nos / para nós cumprirmos','nós / para nos cumprirmos','nos / para nos cumprirmos','nós / para nós cumprirmos'],'"Nos interessa" é objeto (oblíquo); "nós" é sujeito do infinitivo "cumprirmos".'],
[C,'Assinale a alternativa em que a colocação do pronome está correta, segundo a norma culta.',['Não me informaram o resultado.','Não informaram-me o resultado.','Me informaram o resultado.','Informarão-me o resultado.'],'Palavra negativa atrai o pronome (próclise).'],
[C,'Em "Jamais <b>se</b> esqueceu da data", ocorre:',['próclise','ênclise','mesóclise','erro de colocação'],'O pronome está antes do verbo, atraído por "jamais".'],
[C,'Assinale a frase com mesóclise correta.',['Entregar-te-ei o laudo amanhã.','Entregarei-te o laudo amanhã.','Não entregar-te-ei o laudo.','Te-entregarei o laudo amanhã.'],'Mesóclise: futuro do presente ou do pretérito sem palavra atrativa.'],
[C,'"Far-se-á o possível." O pronome está em:',['mesóclise','próclise','ênclise','posição incorreta'],'O pronome está no meio do verbo (fará + se).'],
[C,'Assinale a alternativa correta.',['Quando se trata de tributos, há regras próprias.','Quando trata-se de tributos, há regras próprias.','Quando trata de se tributos, há regras próprias.','Quando tratará-se de tributos, haverá regras.'],'Conjunção subordinativa (quando) atrai o pronome.'],
[C,'Assinale a alternativa correta quanto ao início da frase.',['Diga-me a verdade.','Me diga a verdade.','Lhe peço um favor.','Se fez silêncio na sala.'],'A norma culta não inicia frase com pronome oblíquo átono.'],
[C,'Em qual frase a próclise é obrigatória?',['Alguém ___ chamou na recepção (me).','O chefe ___ chamou (me).','Os alunos ___ reuniram (se).','Maria ___ explicou a matéria (lhe).'],'Pronome indefinido (alguém) atrai o oblíquo. Com sujeito comum, a próclise é facultativa.'],
[C,'Assinale a frase incorreta.',['Darei-lhe a resposta em breve.','Dar-lhe-ei a resposta em breve.','Não lhe darei a resposta.','Eu lhe darei a resposta.'],'Com verbo no futuro nunca se usa ênclise.'],
[C,'Assinale a frase incorreta.',['Tinha esquecido-se do prazo.','Tinha-se esquecido do prazo.','Não se tinha esquecido do prazo.','Ele se tinha esquecido do prazo.'],'Não se usa ênclise depois de particípio.'],
[C,'Complete corretamente: "Em ___ tratando de prazos, nada ___ pode adiar."',['se / se','se / -se','-se / se','-se / -se'],'"Em se tratando" (em + gerúndio pede próclise); "nada se pode" (palavra negativa atrai).'],
[C,'Em "Que Deus <b>o</b> proteja", a próclise se justifica porque a frase:',['exprime um desejo (optativa)','é interrogativa direta','está no futuro','começa por verbo'],'Frases optativas, com o sujeito antes do verbo, pedem próclise.'],
[C,'Assinale a alternativa correta.',['Quem lhe disse isso?','Quem disse-lhe isso?','Quem dirá-lhe isso?','Lhe quem disse isso?'],'Pronome interrogativo atrai o oblíquo.'],
[C,'Assinale a alternativa correta.',['Aqui se trabalha com seriedade.','Aqui trabalha-se com seriedade.','Aqui trabalha com se seriedade.','Se aqui trabalha com seriedade.'],'Advérbio sem vírgula atrai o pronome. Com vírgula ("Aqui, trabalha-se") seria ênclise.'],
[C,'Assinale a alternativa correta.',['Levantou-se cedo e foi ao cartório.','Se levantou cedo e foi ao cartório.','Não levantou-se cedo.','Levantará-se cedo.'],'No início da frase, ênclise. Com negativa, próclise; no futuro, mesóclise.'],
[K,'Assinale a alternativa em que o sinal de crase está correto.',['O fiscal se referiu à lei municipal.','O fiscal começou à analisar.','Entregou o documento à um servidor.','Pagou o imposto à prazo.'],'Referir-se a + a lei = à. Não há crase antes de verbo, de "um" ou de palavra masculina.'],
[K,'Complete: "Fui ___ prefeitura e depois voltei ___ casa."',['à / a','a / à','à / à','a / a'],'Ir a + a prefeitura = à. "Voltar a casa" (a própria) não leva crase.'],
[K,'Em qual frase a crase é facultativa?',['Entreguei o convite à minha mãe.','Cheguei às duas horas.','Fiz o pedido à diretora da escola.','Saímos à noite.'],'Antes de pronome possessivo feminino no singular o artigo é opcional.'],
[K,'Assinale a alternativa correta.',['A repartição funciona das 8h às 14h.','A repartição funciona de 8h às 14h.','A repartição funciona das 8h as 14h.','A repartição funciona desde às 8h.'],'"Das... às" é o par correto; depois de "desde" não se usa crase.'],
[V,'Assinale a alternativa correta.',['Houve muitas reclamações.','Houveram muitas reclamações.','Haviam muitas reclamações.','Fazem dois anos que não há auditoria.'],'Haver no sentido de existir e fazer indicando tempo são impessoais: ficam no singular.'],
[V,'Assinale a alternativa correta.',['Alugam-se salas comerciais.','Aluga-se salas comerciais.','Precisam-se de auxiliares.','Vende-se casas.'],'Com "se" apassivador o verbo concorda com o sujeito. "Precisa-se de" fica no singular (índice de indeterminação).'],
[V,'Assinale a alternativa correta.',['Seguem anexas as certidões.','Segue anexo as certidões.','Seguem em anexas as certidões.','Seguem anexo as certidões.'],'Anexo concorda com o substantivo: certidões anexas.'],
[V,'Assinale a alternativa correta.',['É proibida a entrada de estranhos.','É proibido a entrada de estranhos.','É proibida entrada de estranhos.','São proibido entradas.'],'Com artigo, o adjetivo concorda; sem artigo, fica "é proibido entrada".'],
[R,'Assinale a alternativa correta quanto à regência.',['O servidor assistiu à palestra.','O servidor visou ao documento com um carimbo.','Ele aspira o cargo de fiscal.','Prefiro estudar do que dormir.'],'Assistir (ver) pede a. Aspirar (desejar) pede a. Preferir uma coisa a outra.'],
[R,'Complete: "O cargo ___ aspiro exige dedicação."',['a que','que','de que','em que'],'Aspirar a (desejar): a preposição vem antes do pronome relativo.'],
[R,'Assinale a alternativa correta.',['Obedeça às normas do edital.','Obedeça as normas do edital.','Obedeça com as normas do edital.','Obedeça-as sempre.'],'Obedecer é transitivo indireto: obedecer a.'],
[R,'Assinale a alternativa correta.',['Informei o contribuinte do prazo.','Informei ao contribuinte do prazo.','Informei-lhe de que o prazo acabou.','Informei-o ao prazo.'],'Informar alguém de algo, ou algo a alguém. Não se usam dois objetos indiretos.']];
S.tpt=S.tpt||{};let F='';const L='ABCD';
const ordem=i=>{const o=[0,1,2,3];let h=(i+1)*2654435761>>>0;for(let k=3;k>0;k--){h=(h*1103515245+12345)>>>0;const j=(h>>>16)%(k+1);[o[k],o[j]]=[o[j],o[k]]}return o};
const st=document.createElement('style');st.textContent=`.tp-a{display:block;width:100%;text-align:left;margin:6px 0;white-space:normal;min-height:44px}.tp-a.ok{border-color:#1f9d57;background:rgba(31,157,87,.16)}.tp-a.no{border-color:#d33;background:rgba(211,51,51,.14)}.tp-f{margin:0 0 10px}`;document.head.appendChild(st);
function pagina(){const A=[O,C,K,V,R],l=Q.map((q,i)=>i).filter(i=>!F||Q[i][0]===F),r=l.filter(i=>S.tpt[i]!=null),ok=r.filter(i=>S.tpt[i]===0).length;
 app.innerHTML=`<h1>Treino de Português</h1><div class="bar tp-f">${[['','Tudo'],...A.map(a=>[a,a])].map(([v,t])=>`<button type="button" class="b${F===v?' p':''}" onclick="__tpF('${v}')">${t}</button>`).join('')}</div>
 <p class="sub">${r.length} de ${l.length} · ${ok} certas ${r.length?`<button type="button" class="b" onclick="__tpZera()">Refazer</button>`:''}</p>
 ${l.map((i,n)=>{const q=Q[i],g=S.tpt[i];return`<div class="card" id="tp${i}" style="margin-bottom:12px"><div class="sub">${n+1}. ${q[0]}</div><p>${q[1]}</p>${ordem(i).map((o,p)=>`<button type="button" class="b tp-a${g!=null?(o===0?' ok':o===g?' no':''):''}" ${g!=null?'disabled style="opacity:1"':''} onclick="__tpR(${i},${o})">${L[p]}) ${q[2][o]}</button>`).join('')}${g!=null?`<p><b>${g===0?'Certo.':'Errado.'}</b> ${q[3]}</p>`:''}</div>`}).join('')}`}
const de_novo=()=>{const y=scrollY;render();scrollTo(0,y)};
window.__tpF=v=>{F=v;render();scrollTo(0,0)};
window.__tpR=(i,o)=>{if(S.tpt[i]!=null)return;S.tpt[i]=o;S.hist.push([Date.now(),o===0?1:0,'LP']);if(!S.dias.includes(hoje()))S.dias.push(hoje());save();de_novo()};
window.__tpZera=()=>{Q.forEach((q,i)=>{if(!F||q[0]===F)delete S.tpt[i]});save();render();scrollTo(0,0)};
window.EXTRA=Object.assign(window.EXTRA||{},{treino:pagina});
window.__tpQ=Q;
})();
