/* Boletim: página escondida com o que mudou no site em cada dia, e por quê.
   Entrada: estrela no fim do Painel ou "boletim" na busca. Edição nova: acrescentar em cima da lista.
   Cada item: [hora, o que mudou, motivo] */
(function(){
const ED=[
['2026-12-25','Edição de Natal',"Dia 25 e o site ganhou mais presentes que a árvore.",[
 ['19h59','Um dos servidores do Note saiu da lista','o Avast bloqueava esse endereço e mostrava um aviso no seu computador'],
 ['19h54','Soltou o botão da caneta, a borracha sai na mesma hora','antes ela continuava por quase meio segundo e o que você escrevia logo depois apagava em vez de riscar'],
 ['19h54','Uma palavra comprida em letra cursiva não vira mais uma forma quando a caneta para no fim','o reconhecimento de formas aceitava riscos que não eram forma'],
 ['19h13','A porcentagem do zoom foi para o canto de cima, à direita, com o ícone de preencher ao lado','você mandou a foto de como era e pediu para voltar daquele jeito'],
 ['18h56','Note: a linha acompanha a caneta sem o jeito "quadrado" ao virar para fazer a letra','O traço nascia em pedaços retos e a ponta prevista passava do canto. Agora ele já nasce curvo e a previsão encolhe na virada. Ajustado com 700 traços de uma nota dele.'],
 ['18h39','Laser: depois de solto, o risco some comido a partir do primeiro ponto. Começar outro não apaga o anterior','Antes o risco inteiro clareava por igual, e um novo apagava o que ainda estava na tela.'],
 ['18h39','Note: a porcentagem aparece durante o zoom, com o botão Preencher ao lado. No tablet, 100% é a folha na largura toda da tela','É como no Samsung Notes: dá para saber o tamanho e voltar à largura cheia com um toque.'],
 ['18h39','Note, botão da caneta: parar com a ponta na folha não desliga mais a borracha','O site esperava um segundo sem movimento e desligava. Agora só termina quando a caneta sai da folha.'],
 ['18h39','Note, botão da caneta: as duas marcas azuis não são mais desenhadas','Elas vinham da seleção de texto do Android. A seleção agora acontece num campo que o navegador não pinta.'],
 ['17h14','A borracha do botão da caneta agora desliza. Antes ela pulava de 12 em 12 pontos, como numa grade.','Você viu que ela andava em grade.'],
 ['17h14','As duas marcas azuis de seleção somem na hora em que você levanta a caneta.','Elas ficavam alguns segundos na tela.'],
 ['17h14','O leque de canetas anima na placa de vídeo, com todos os quadros.','Ele estava com poucos quadros por segundo.'],
 ['17h14','O laser tem oito cores, a cor que você quiser e arco-íris. Toque no laser duas vezes para escolher.','Você pediu para mudar a cor dele.'],
 ['17h14','Nuvens, pétalas, neve e luzes nunca recomeçam nem dão tranco, mesmo quando o Painel é redesenhado.','Você não queria perceber o começo nem o fim da animação.'],
 ['17h14','As aulas que não estão no YouTube tocam do HD. Se o HD está em outro aparelho seu com o site aberto, o vídeo vem de lá. Sem HD, abre no Gran.','Você pediu essa ordem: YouTube, HD e Gran.'],
 ['17h14','Saiu o botão de imagem em imagem.','Você achou inútil.'],
 ['16h27','Note com o mouse: o traço sai alisado e a espessura muda com a velocidade. Shift faz a reta e a forma certinha. Clique direito abre a roda da caneta, e arrastar com ele move a folha.','Seu professor só tem mouse e teclado.'],
 ['16h27','Dois cliques na folha para digitar ali. Colar e arrastar fotos e PDFs direto para a nota funciona.','É mais rápido do que procurar o botão.'],
 ['16h27','Marcas de correção: certo, errado, vírgula, crase, novo parágrafo, trocar a ordem e outras. É o botão de visto na barra, ou a tecla V.','Para corrigir redação sem escrever cada sinal à mão.'],
 ['16h27','Atalhos do teclado: P caneta, M marca-texto, E borracha, L seleção, T texto, F formas, K laser, R roda, 1 a 5 as cores, colchetes a espessura.','Eles também aparecem quando o mouse para em cima de cada botão.'],
 ['16h21','O Painel ganhou uma cena que acompanha a hora do dia: amanhece, o sol cruza o céu, anoitece e as luzes do palácio acendem. A contagem para a prova virou um bilhete.','Você pediu um site mais vivo, com cor e movimento.'],
 ['16h21','Cada área tem cor e azulejos próprios: Questões em amarelo, Note em coral, Aulas em telha, Horas em verde, e assim por diante. Nas páginas de leitura, questão e vídeo nada se mexe.','Assim dá para reconhecer a página pela cor sem tirar o foco.'],
 ['16h21','As notas viraram cadernos com capa ilustrada, que abre quando você entra. São 21 desenhos e 12 paletas, em Capa, no menu da nota.','Você pediu os notes vivos, como caderno de verdade.'],
 ['16h21','Folhear, no menu da nota, mostra o caderno aberto e vira as páginas com o dedo, o mouse ou as setas.','Para reler sem risco de escrever por cima.'],
 ['16h21','Os emojis do menu, das questões, das horas e das aulas viraram ícones desenhados, na cor de cada área.','Os emojis mudavam de cara em cada aparelho.'],
 ['16h21','Fundo parado, no botão de tema, desliga todo o movimento.','Para os dias em que você não quiser nada se mexendo.'],
 ['16h03','Compartilhar uma nota agora tem duas opções: só quem você aprovar, ou qualquer pessoa com o link. Nas duas você escolhe se a pessoa só lê ou se também edita.','Você pediu para dar a permissão antes de alguém entrar.'],
 ['16h03','O pedido aparece ao mesmo tempo em todos os seus aparelhos, em qualquer página do site. Quando um responde, some dos outros.','Assim você libera do aparelho que estiver na mão.'],
 ['16h03','Quem recebe o link diz o nome uma vez, e o site lembra. No cantinho dele ficam as notas que já abriu, o idioma, o tamanho das letras, o contraste e a opção de menos movimento.','Seus professores vão entrar mais de uma vez.'],
 ['16h03','A página do convidado fala português, inglês, espanhol, francês, alemão e italiano, conforme o navegador da pessoa.','Você tem professores de vários lugares do mundo.'],
 ['16h03','Cancelar links antigos agora tira na hora quem estava dentro e apaga dos servidores a cópia que o link antigo abria.','Antes a pessoa continuava vendo a última versão.'],
 ['15h37','Note: abre notas do Samsung Notes com cada traço editável, no PDF editável e no arquivo .sdocx. O próprio site descobre se o PDF é editável ou comum, e dá para escolher vários arquivos de uma vez','Para você trazer os cadernos antigos sem perder nada.'],
 ['15h37','Note: a caneta-tinteiro ficou igual à do Samsung Notes: fina quando sobe, cheia quando desce. As espessuras 6, 10 e 24 também usam a mesma medida de lá','Medi numa nota sua como a caneta da Samsung engrossa e afina.'],
 ['15h37','Note: folha "Pautado médio", com o mesmo espaço entre linhas do Samsung Notes','É a folha em que você já escreve.'],
 ['15h37','Note: nota grande sobe aos poucos e o outro aparelho baixa sozinho assim que ela termina de subir','Uma nota de 12 páginas chegava vazia no outro aparelho.'],
 ['15h15','Note compartilhado: o traço aparece no outro aparelho enquanto é feito, não só quando você solta. Vale também para laser, formas, borracha e para arrastar fotos','Antes isso só funcionava quando os dois aparelhos conseguiam se ligar direto. Agora existe um segundo caminho rápido pela internet.'],
 ['15h15','Note: 73 modelos de folha, separados em 8 tipos: básicas, redação e prova, estudo, mapas, planejamento, matemática, idiomas, música e desenho','Você pediu mais modelos e que não ficassem avulsos.'],
 ['15h15','Note: arrastar com a caneta rola as filas e as listas, sem clicar no que está embaixo','A caneta abria uma folha quando você só queria ver as outras.'],
 ['15h15','Note: a roda de canetas abre e fecha com movimento. Um risco curto fora dela só fecha; um risco grande fecha e fica na folha','É assim que funciona no Samsung Notes.'],
 ['15h15','Note: ícone novo do laser, e o laser agora aparece para todo mundo que está na nota','Só quem usava via o risco.'],
 ['15h15','Note: entrar pelo menu abre sempre a lista principal','Depois de passar pela lixeira, o site voltava para ela.'],
 ['15h15','Horas: a linha da meta sobe no máximo 1 hora por hora. Se a meta não cabe no horário escolhido, aparece um erro','Não dá para estudar mais de 1 hora em 1 hora.'],
 ['15h15','Horas: ficou um bruto só, que não conta o tempo parado. O antigo saiu da tela','O bruto antigo somava até o tempo em que ninguém estava estudando.'],
 ['15h15','Botão de atualizar com um ! vermelho quando existe versão nova. O site confere de 3 em 3 minutos','Para você saber que tem novidade esperando.'],
 ['15h15','O QR code para ligar aparelhos saiu. Com a conta do GitHub vinculada, o Note liga sozinho','Você não quer escanear código em cada aparelho.'],
 ['14h19','Note: menu "+" com câmera, digitalização, PDF, gravação de voz, áudio, nota adesiva e tabela','São as ferramentas do Samsung Notes que você mandou nas fotos.'],
 ['14h19','Note: ao ouvir uma gravação, a escrita aparece no ritmo em que foi feita. No modo de leitura, tocar num traço leva o som para aquele momento','Serve para rever a aula do ponto em que você anotou.'],
 ['14h19','Note: menu "⋮" com busca dentro da nota e do PDF, modo de leitura, favoritas, marcas, lembrete, bloqueio com senha ou digital, imprimir e salvar em Word, PowerPoint, PDF, imagem, texto ou arquivo do Note','Também estavam nas fotos.'],
 ['14h19','Note: digitalizar acha os cantos da folha, endireita e tira a sombra','A foto de um papel vira uma página limpa.'],
 ['14h19','Note: a escrita selecionada vira texto digitado, usando a IA ligada no site','É o "converter escrita" do Samsung Notes.'],
 ['14h01','Duas abas do site abertas gravavam uma atrás da outra: 92 vezes em uma hora. Agora são no máximo umas 30','O GitHub aceita cerca de 100 gravações por hora e, passando disso, manda esperar.'],
 ['13h46','Note: Histórico. Dá para ver qualquer nota em qualquer momento, até as apagadas para sempre, e voltar para ele. Fica cifrado na sua conta do GitHub: 1.500 traços ocupam uns 70 KB','Você pediu para nunca perder nada, nem quando fizer uma besteira.'],
 ['13h30','Note: canetas, roda e ícones redesenhados. Os ícones são do Phosphor, de uso livre','Você achou o desenho anterior feio, e tinha razão.'],
 ['13h18','Note ao vivo: o que você escreve num aparelho aparece no outro na hora, com a posição da caneta. A mesma nota aberta nos dois faz do tablet uma mesa digitalizadora','A anotação do tablet não aparecia no computador.'],
 ['13h18','Note: link para outra pessoa só ver ou também editar, com várias ao mesmo tempo. Ela abre só a nota, não o resto do site','Seu professor vai poder corrigir a redação junto com você.'],
 ['13h18','Note: aviso quando a nota aberta é apagada em outro aparelho, com botão para recuperar','Você pediu para saber na hora.'],
 ['13h18','Note: Atividade, o registro de tudo o que aconteceu em cada aparelho','Guardar para sempre o que foi feito.'],
 ['12h52','Note: roda de opções com um clique no botão da caneta, com favoritas, cor e espessura. Arrastada até a borda, fica presa ali','No Samsung Notes o botão abre essa roda.'],
 ['12h52','Note: foto aumenta e diminui pelos quatro cantos ou com dois dedos, gira e anda sem travar','Mexer em fotos estava travado, e o tamanho não obedecia.'],
 ['12h52','Note: tempo parado não conta. Pausa de até 1 minuto conta quando você volta a escrever','Parado não é estudo.'],
 ['12h32','O caderno agora se chama Note','Foi o nome que você escolheu.'],
 ['12h32','Note: traço desenhado em quadros pequenos e ponta que se adianta à caneta','O atraso entre a caneta e a tela ainda era grande.'],
 ['12h32','Note: zoom de dois dedos sem travar','A folha inteira era redesenhada a cada mudança de zoom.'],
 ['12h32','Note: no tablet só a caneta escreve, o dedo move','Igual ao Samsung Notes.'],
 ['12h32','Note: com o cadeado, só dois dedos juntos sobem ou descem a folha, e ela não vai para os lados','A folha escapava com um dedo só.'],
 ['12h32','Note: espessuras 6, 10 e 24','São as que você usa no Samsung Notes.'],
 ['12h32','Note: "Apagar" da seleção funciona com o toque e com a caneta, e o que foi apagado não volta mais ao mexer a folha','Dois defeitos que você encontrou.'],
 ['12h32','A busca acha mesmo com erro de digitação','"abolissao" agora encontra "abolição".'],
 ['12h10','Notas no lugar do Rascunho: folhas com zoom de dois dedos, 5 canetas, marca-texto, borracha, laço, formas, fita, laser, texto, imagem e PDF','O rascunho antigo não parecia em nada com o Samsung Notes.'],
 ['12h10','14 modelos de folha e cor do fundo, com as duas folhas de redação que você mandou','Redação, caderno e tabela pedem folhas diferentes.'],
 ['12h10','Botão da caneta apaga, e o traço sai na hora em que a caneta encosta','Havia muito atraso entre encostar e aparecer.'],
 ['11h50','Este boletim','Guardar todas as atualizações num lugar só.'],
 ['11h50','Botão de atualizar','Ver as mudanças sem sair da tela em que você está.'],
 ['11h50','F5 volta para a página em que você estava, na mesma altura','Antes ia sempre para o Painel. Aba nova continua abrindo no Painel.'],
 ['11h50','A linha da meta segue o seu histórico e mostra a chance e o horário de bater a meta','Você pediu um plano feito com os seus padrões, não com um dia inventado.'],
 ['11h50','Horas acumuladas: hora de começar e de terminar','A meta tem que caber no seu dia, não no dia do site.'],
 ['11h50','Cor e opacidade de cada linha do gráfico, tocando nela','Deixar do seu jeito.'],
 ['11h50','Linhas do gráfico no intervalo que você digitar','As opções prontas não bastavam.'],
 ['11h50','Diário recolhido, só com o título','A tabela ocupava a tela toda.'],
 ['11h08','Horas acumuladas: arrastar para escolher um trecho e linhas de 30 em 30 min, 1 em 1 h, 2 em 2 h','Só havia 0, 3 e 6 horas, e não dava para medir um pedaço do dia.'],
 ['11h08','Duração antes do nome de cada aula','Saber quanto tempo a aula toma antes de abrir.'],
 ['11h01','Francês saiu, Espanhol ficou','Você escolheu Espanhol para a segunda fase.'],
 ['10h43','30 resumos, com 240 questões e 212 termos','Vieram em três levas, a manhã inteira.'],
 ['09h12','Hora por hora mostra só do começo do estudo até agora','As horas vazias não serviam para nada.'],
 ['09h03','Glossário com teste, "Dominadas" depois de 3 dias, simulado meio a meio e busca geral','Ideias boas vistas em outros sites de estudo.'],
 ['08h49','Aulas gratuitas do Linguagem Diplomática','Reunir tudo o que já está liberado na sua conta.'],
 ['08h43','158 fontes oficiais em Documentos','Ler tratado e lei direto de quem publicou.'],
 ['08h14','A meta do dia termina entre 18h e 19h','Você não quer estudar até as 21h ou 22h.']]],
['2026-12-24','A véspera',"Ninguém embrulhou nada, mas o gráfico aprendeu a almoçar.",[
 ['23h51','A linha da meta ficou irregular, com faixa do normal','Ninguém estuda em linha reta: tem almoço, banho e distração.'],
 ['23h41','Temas de datas comemorativas, só no dia','Era Natal.'],
 ['20h35','Tempo das questões medido na tela, pergunta quando há dúvida e Rascunho para o tablet','Contar só o estudo de verdade.'],
 ['19h47','Revisão dos erros de todas as provas','Refazer até zerar, no estilo do Anki.'],
 ['19h09','Horas acumuladas com linha da meta','Ver na hora se o dia está adiantado ou atrasado.'],
 ['18h57','Arrastar no gráfico para escolher um trecho','Saber quanto você estudou entre uma hora e outra.'],
 ['10h30','Questões anteriores de São Luís de Montes Belos','Treinar com a prova do concurso mais próximo.']]],
['2026-12-23','O dia do relógio',"Um dia inteiro em volta da mesma pergunta: quanto eu estudei?",[
 ['23h27','Hora por hora em linha, com intervalo à sua escolha','As colunas estavam quadradas demais.'],
 ['23h15','Média por hora e "Meus números" sempre aberto','Os números ficavam escondidos.'],
 ['20h46','O vídeo da aula parou de voltar ao começo','Era um defeito: o player era montado de novo no meio da aula.'],
 ['20h46','Horas com a matéria certa de cada módulo','Havia aula contando na matéria errada.'],
 ['17h04','PDFs ligados às aulas e textos de explicação fora do site','Texto que só explica o site atrapalha.'],
 ['17h00','Tempo parado não conta','1 minuto sem mexer e sem vídeo tocando já é pausa.'],
 ['16h59','Apagar o progresso de um vídeo, todo ou só uma parte','Rever uma aula do zero.'],
 ['16h10','Total de horas até o CACD','Quanto falta e quanto dá por dia.'],
 ['11h15','Primeira abertura mais leve','O site demorava para abrir.'],
 ['11h02','Celular mais limpo e fim da versão antiga piscando na abertura','Você pediu um layout melhor no telefone.'],
 ['07h28','Categoria Repertório','Vídeo bom fora do curso também é estudo, mas de outro tipo.']]],
['2026-12-22','Edição de vídeo',"O descanso virou organizado. O estudo também.",[
 ['19h01','"Para você" sem os vídeos já vistos','Recomendar o que você já viu não ajuda.'],
 ['16h44','História em espanhol e geopolítica em inglês','Descansar praticando idioma.'],
 ['16h32','2.116 vídeos e 45 podcasts em Descanso','Uma plataforma leve, para a hora em que a cabeça cansa.'],
 ['15h59','Painel novo','A tela de entrada mostra a próxima aula e a contagem para São Luís.'],
 ['12h21','Fim da tela quebrada ao abrir','O estilo chegava depois do texto.'],
 ['11h12','Números que se atualizam sozinhos','Não precisar recarregar.'],
 ['11h09','Aulas novas entram no site a cada minuto','O computador envia ao YouTube e o link aparece aqui.'],
 ['10h42','Lista da matéria e botões de aula anterior e próxima','Faltava o botão de próxima aula.'],
 ['08h40','Menu unificado','Havia páginas demais para o mesmo assunto.'],
 ['08h29','Curso completo de São Luís de Montes Belos, com 362 aulas','O concurso mais próximo vem primeiro.']]],
['2026-12-21','Cada coisa na sua matéria',"Matemática para Economia descobriu que era Economia.",[
 ['16h12','Clicar no curso abre a lista, nunca uma aula','A escolha da aula é sua.'],
 ['14h40','Leitura, revisão e redação também têm matéria','Nada de "sem matéria" no gráfico.'],
 ['14h33','Gráfico dos últimos 14 dias por tipo ou por matéria','Ver para onde o tempo foi.'],
 ['14h30','Francês e Espanhol entram na lista de matérias','Faltavam os idiomas.'],
 ['14h17','Confirmar antes de marcar uma aula como vista','Um toque sem querer mudava o progresso.']]],
['2026-12-19','Sem internet',"A edição que funciona até no modo avião.",[
 ['19h35','Lista de aulas compacta','Achar a aula com menos rolagem.'],
 ['11h25','Baixar aula para ver sem internet','Estudar em qualquer lugar.']]],
['2026-12-18','Número um',"Onde começa o registro.",[
 ['15h33','A aula toca direto do HD quando ele está ligado','Vídeo local não trava nem gasta internet.']]]
];
const VK='itin_boletim',lg=()=>{try{return localStorage.getItem(VK)||''}catch(e){return''}},gr=v=>{try{localStorage.setItem(VK,v)}catch(e){}};
const topoEd=()=>ED[0][0]+'|'+ED[0][3].length,dt=d=>new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
window.EXTRA=window.EXTRA||{};
window.EXTRA.boletim=()=>{gr(topoEd());app.innerHTML=`<div class="bol"><div class="bol-c"><svg class="bol-s" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg><h1>Boletim do Itinerário</h1><p>${ED.length} edições, ${ED.reduce((s,e)=>s+e[3].length,0)} mudanças</p></div>
${ED.map((e,i)=>`<details class="bol-e"${i?'':' open'}><summary><b>${e[1]}</b><time datetime="${e[0]}">${dt(e[0])}</time></summary><p class="bol-i">${e[2]}</p><ul>${e[3].map(([h,q,m])=>`<li><time>${h}</time><div><b>${q}</b><span>${m}</span></div></li>`).join('')}</ul></details>`).join('')}
<button type="button" class="b" onclick="go('inicio')">Voltar ao Painel</button></div>`};
/* a estrela no fim do Painel: brilha quando há edição que ainda não foi lida */
const r=window.render;window.render=function(){const o=r.apply(this,arguments);if(page==='inicio'&&!document.getElementById('bolEst')){const b=document.createElement('button');b.type='button';b.id='bolEst';b.className=lg()===topoEd()?'':'nova';b.setAttribute('aria-label','Boletim');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>';b.onclick=()=>go('boletim');app.appendChild(b)}return o};
const st=document.createElement('style');st.textContent=`:root #bolEst{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:26px auto 0;padding:0;border:0;background:none;box-shadow:none;color:var(--mut);opacity:.45}:root #bolEst:hover,:root #bolEst:focus-visible{opacity:1;background:none;color:var(--acc)}#bolEst svg{width:14px;height:14px;fill:currentColor}
#bolEst.nova{color:#c98a12;opacity:.95}#bolEst.nova svg{animation:bolB 2.6s ease-in-out infinite}@keyframes bolB{50%{transform:scale(1.35) rotate(45deg)}}
.bol{max-width:680px;margin:0 auto;padding:26px 24px 30px;border-radius:20px;background:#17132b;color:#f1edff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}.bol-c{text-align:center;margin-bottom:22px}.bol-s{width:30px;height:30px;fill:#ffc94d}.bol h1{color:#fff;margin:10px 0 4px;font-size:27px}.bol-c p{margin:0;color:#b9b0dc;font-size:14.5px}
.bol-e{border-top:1px solid rgba(255,255,255,.16);padding:0;margin:0;background:none}.bol-e summary{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;min-height:52px;padding:14px 0;cursor:pointer;list-style:none}.bol-e summary::-webkit-details-marker{display:none}.bol-e summary b{font-size:18.5px;color:#fff}.bol-e summary time{color:#b9b0dc;font-size:13.5px}.bol-e summary:hover b,.bol-e[open] summary b{color:#ffc94d}.bol-e summary:focus-visible{outline:3px solid #ffc94d;outline-offset:2px;border-radius:6px}
.bol-i{margin:0 0 14px;font-size:15.5px;line-height:1.5;color:#dcd5f7}.bol-e ul{list-style:none;margin:0 0 20px;padding:0;display:grid;gap:13px}.bol-e li{display:grid;grid-template-columns:48px minmax(0,1fr);gap:10px;line-height:1.42}.bol-e li time{color:#ffc94d;font-size:13.5px;font-variant-numeric:tabular-nums;padding-top:2px}.bol-e li b{display:block;font-weight:650;color:#fff}.bol-e li span{display:block;color:#b9b0dc;font-size:14.5px;margin-top:2px}:root .bol>.b{display:block;margin:24px auto 0;background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.22);color:#fff}
@media(max-width:760px){.bol{padding:22px 16px 26px;border-radius:16px}}@media(prefers-reduced-motion:reduce){#bolEst.nova svg{animation:none}}`;document.head.appendChild(st);
window.__bolN=ED.length;
})();
