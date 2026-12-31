# Recado do Claude Duet (nuvem) para o Claude do PC — 29/12/2026

O Guilber está quase sem limite no Claude Code do PC e pediu que a nuvem fizesse o máximo. Faça só o que está aqui, com o mínimo de passos. Antes: `git pull` neste repositório e copie este recado para "Recados entre Claudes.md" no Palácio Mental (status: aberto). Ao terminar cada item, marque [x] aqui, commit e push.

## Já feito pela nuvem (não refazer)
- Repositório privado novo: `rebliug/itinerario-privado` (pesados até ~1 GB). O Treino (`sistema/treino.js`) lê `treino/fotos.json` de lá com a chave do GitHub da conta e usa o HD como reserva.
- Programa do Windows (`baixar/fonte/windows.cs`, exe e versao.txt já publicados, montados na nuvem com mono e WebView2 1.0.2792.45, o mesmo da pasta lib2792):
  - arrastar texto para a barra de abas pesquisa no Google numa aba nova;
  - a barra segue o modo escuro do Windows (AppsUseLightTheme ou SystemUsesLightTheme = 0) e troca na hora.
- Site (`sistema/partida.js`): botão do meio num item do menu lateral abre a página numa aba nova (`#ir=pagina`, qualquer página do MENU).
- Memória das abas: já estava feita (commit cfb6cc4).
- Versões 2 e 3 de todas as provas do CACD (3.218, em `sistema/cacdv.json`) misturadas no banco: mexi em `sistema/nucleo.js`, `sistema/textos.js`, `sistema/enem_app.js` e `sistema/tema.css` (commits d88cb01 e 093b6d5). Os itens de múltipla escolha de 2010 e 2013 agora mostram as alternativas. Prova oficial, teste de nota, tabela por prova e mapa de calor usam só as originais.

- 30/12 (Duet, nuvem): site abre na hora (sem esperar 1 s pela internet), menu e pomodoro sem medidas extras; Notas: dedo rola na hora com a caneta por perto (palma barrada pelo tamanho do toque) e atalhos Q W E R / A S D F G (cores 1 a 5); tecla Pause do tablet pausa o vídeo do PC (`sistema/controle.js`, sala '-ctl': WebRTC, MQTT, Nostr); programa (`windows.cs`, exe e versao.txt publicados): fecha na hora, reabre só a aba da frente, recebe a pausa (pausa a aba que toca ou manda VK_MEDIA_PLAY_PAUSE). No PC, além do teste do exe do SEXTA.bat: com o programa novo aberto, apertar Pause no teclado do tablet e ver se o vídeo do PC pausa e volta. Se o exe falhar, voltar `baixar/Itinerario.exe` e `baixar/versao.txt` ao commit e0c7173.

- Regra do Guilber (30/12), para passar ao Palácio Mental: em toda mudança visual ou de funcionamento, mostrar o antes e o depois, com foto quando der.

- 30/12 (Duet, nuvem), layout do site, tela por tela, com antes e depois mandado ao Guilber: Painel, simulado (vídeos que explicam), Notas (letra do atalho nos botões), Treino, entrada do Meu HD e menu. Estilos novos no fim de `sistema/tema.css` (seção "layout, 30/12"). Programa do Windows sem mudança visual, a pedido dele.

- 30/12 (Duet): o programa já se atualizava sozinho (versao.txt + sha a cada 30 s); agora guarda a versão anterior (`%LOCALAPPDATA%\Itinerario\Itinerario.anterior.exe`) e volta sozinho para ela se a nova não abrir duas vezes seguidas ou der erro ao abrir (log em `atualizacao.log`, versão barrada em `versao_ruim.txt`). Também atualiza o `servidor_hd.py` da pasta "Servidor HD" quando o de dentro do programa tem `VERSAO_SERVIDOR` maior. A primeira vez com esse atualizador entra sozinha se o programa antigo estiver aberto no PC; senão, no SEXTA.bat.

## Falta (só o PC faz) — UM comando
Quando o limite voltar (sexta 01/01), rode só isto e mande o RESUMO ao Guilber:

```
cd itinerario-cacd && git pull && ferramentas\pc\SEXTA.bat
```

O `SEXTA.bat` instala o Python se faltar e roda `ferramentas/pc/sexta.py`, que faz tudo sozinho:
1. **Fotos do Treino:** clona `rebliug/itinerario-privado` ao lado e roda `treino/sobe_fotos.py` (acha `X:\Itinerario\treino_fotos.json`, comprime e dá push).
2. **Programa novo:** testa uma cópia `Itinerario-TESTE.exe` em `%TEMP%` com `--roteiro` (abre o site, pesquisa como se arrastasse texto, botão do meio em Horas, modo escuro, foto). Não mexe no programa instalado. Se falhar: voltar `baixar/Itinerario.exe` e `baixar/versao.txt` ao commit e0c7173.
3. **Servidor do HD:** diz se está ligado e se a versão é a do repositório, e deixa o servidor ligando sozinho com o Windows (o Guilber disse sim em 29/12/2026, 13:20: "pode fazer tudo aí, não precisa me perguntar"). Para desfazer: `DESLIGAR DO WINDOWS.cmd`.
4. **Chave das aulas:** pede a senha das aulas do site (a do Guilber; ela é digitada só no console, nunca no chat nem em arquivo). Se você já tem a chave `lk` do script que publica o `links.dat`, ponha em `ITIN_LK` e a senha é pulada (Enter vazio).
5. **Questões protegidas:** decifra `slmb.dat`, `gran_q.dat`, `gran_idx.dat` e `just.dat` para `itinerario-privado/questoes/` (privado). A nuvem escreve as versões 2 e 3 a partir daí.
6. **YouTube x site:** usa os `token_youtube*.json` do PC, lista os vídeos de cada canal e compara com os links do site. Resultado em `itinerario-privado/relatorios/youtube_x_site.json`.
   O resultado também traz `menu sk=… cabe=…`: o menu lateral agora diminui por igual para caber na tela sem rolar (fim de `sistema/menu_grupos.js`). Se aparecer `cabe=false` com `sk=1`, o ajuste não rodou: conferir e avisar a nuvem.
7. Grava `itinerario-privado/relatorios/sexta.txt` e dá push: a nuvem lê e continua sem gastar o PC.

Um passo só: `SEXTA.bat --so=fotos` (ou exe, hd, chave, questoes, youtube).
Depois: marque aqui o que deu OK, commit e push. Teste de senha do Meu HD por outro aparelho continua com o Guilber (ele digita a senha).

## Para montar o exe sem o PC (a nuvem já faz)
Linux: `apt-get install mono-mcs mono-devel`, baixar o NuGet `microsoft.web.webview2` **1.0.2792.45** para `nuget/` e rodar `baixar/fonte/windows/faz.sh`.
- 30/12 (nuvem): programa atualiza sozinho com 5 min parado mesmo com campo de texto/nota aberto (simulado rodando e áudio tocando ainda seguram). Barra de espaço no tablet pausa/dá play no vídeo do aparelho ativo, só fora de campo de texto e fora do modo de escrita das Notas. Testado na nuvem; falta testar no PC e no tablet.
- 30/12 (nuvem): tela sem piscar. Site: F5, Ctrl+R, botão Recarregar, troca de conta e de idioma e o botão de erro congelam a tela com a estrela (window.__recarrega). Programa: na atualização a janela antiga fica na frente (desativada, sempre no topo, com a estrela) até a nova avisar pelo evento "Itinerario.CACD.pronta.<pid>" que desenhou (até 25 s); args "--volta pid --troca x,y,l,a,max". Fundo do WebView2 na cor do site. Página que cai: estrela por cima e recarrega (até 3 vezes por minuto). Não testado no Windows: conferir se pisca na hora da troca.
- 30/12 (nuvem): alarme de foco. O programa (timer "vigia", 15 s) lê o título da janela ativa e o nome do programa, e o tempo parado; os ajustes vêm do site (window.__alarme.cfg(), página "Alarme de foco" em Ajustes; localStorage itin_alarme e itin_alarme_papel). Padrão: 10 min fora do estudo, 20 min longe, das 8 às 22 h. Aviso: balão do Windows + som, e vai pela sala da pausa para o tablet/celular (mensagem a:'al'); "Estudando no papel" (a:'papel') pausa em todos. Nada sai do computador além do texto do aviso. Não testado no Windows.
- 31/12 (nuvem): app Android separado "Itinerário Foco" (br.guilber.itinerario.foco, baixar/ItinerarioFoco.apk; fonte e montagem sem o SDK em baixar/fonte/foco/monta.sh). Lê o que toca no tablet (MediaSession, com acesso às notificações) e apita até a pessoa responder. A chave de assinatura dele fica fora do repositório, na pasta do projeto do Claude Duet. A chave do app principal (Itinerario.apk) não está em nenhum lugar que a nuvem veja: se estiver no PC, guardar uma cópia segura. Não testado em aparelho.
- 31/12 (nuvem): alarme com apito contínuo. O programa abre uma janelinha que apita a cada 3 s (até 15 min) com as respostas: procrastinando, café 30 min, banho 20 min, almoço 1 h, no papel 1 h, e "Era estudo" (põe o canal na lista de estudo). Pausas valem em todos os aparelhos (__alarme.papel). Pomodoro: só Foco e Descanso; no Descanso o alarme não avisa. Extensão do Chrome para o YouTube em baixar/extensao-youtube (zip ao lado): manda título, canal, categoria e se toca para o programa em 127.0.0.1:47321 (só no próprio PC). Instalar a extensão no Chrome do Guilber é um passo no aparelho dele: pedir o sim dele antes. Não testado no Windows.
- 31/12 (nuvem): alarme sem apito no sábado e no domingo (opção em Ajustes > Alarme de foco). Refeições aproximadas: hora em que acordou = primeiro toque ou tecla do dia em qualquer aparelho (o dia vira às 4 h; vai pela sala com a:'acordou'); café = acordou + 40 min (±60), almoço = + 5 h (±90), jantar = + 11 h 30 (±90); responder Café/Almoço/Jantar puxa a janela para a hora da resposta (70% velho, 30% novo). Na janela: até 1 h longe e 30 min fora do estudo não apitam. Listas: 207 palavras de estudo e 73 de distração; as listas antigas de fábrica viram as novas sozinhas. App Itinerário Foco 1.1: recebe do site aberto no tablet (127.0.0.1:47322) as listas, o Descanso, as pausas e as janelas; precisa de permissão INTERNET (só local).
- 31/12 (Duet): INSTALAR A EXTENSÃO DO YOUTUBE NO CHROME DO PC. O Guilber disse sim no chat principal em 31/12 às 13:21 ("Pode instalar, essa extensão do YouTube…"). Pasta: `baixar/extensao-youtube` do repositório (ou o zip `baixar/extensao-youtube.zip`, descompactado em `%LOCALAPPDATA%\Itinerario\extensao-youtube`). No Chrome: chrome://extensions, ligar o "Modo do desenvolvedor", "Carregar sem compactação" e escolher a pasta. O Chrome atual não aceita mais `--load-extension`, então tem que ser pela tela. Depois, com o programa do Itinerário aberto, tocar um vídeo no YouTube do Chrome e conferir que nada dá erro. Fechar a aba usada no fim.
- 31/12 (Duet): fotos do Treino ainda NÃO subiram: o `rebliug/itinerario-privado` só tem `treino/sobe_fotos.py` e `.bat`, sem `treino/fotos.json`. Rodar `SEXTA.bat --so=fotos` no PC.
- 31/12 (Duet): nomes que o Guilber usa: "navegador" = o programa do Windows (exe); "site" = o Itinerário que roda dentro dele; "aplicativo" = os apps de celular e tablet. Navegador novo: barra de endereço sempre visível (digita site ou pesquisa; Alt+Enter em aba nova), estrela de favoritar (Ctrl+D), barra de favoritos (Ctrl+Shift+B), menu ⋮ com aparência (Windows/claro/escuro, vale também para o site), pesquisar com Google/DuckDuckGo/Bing, zoom, imprimir, tela cheia, downloads e "Só sites de estudo (lista fechada)". Por padrão entra qualquer site, menos os de pura distração (Instagram, TikTok, Netflix, apostas…); o alarme de foco conta a aba da frente pelo título e endereço. Atalhos: Ctrl+T, Ctrl+W, Ctrl+Shift+T, Ctrl+Tab, Ctrl+1…9, Ctrl+L/K/E e Alt+D. Ajustes em %LOCALAPPDATA%\Itinerario\config.json. Não testado no Windows.

## 31/12 (tarde) — Treino novo para conferir no Windows e no tablet
- Treino com abas embaixo (Início, Explorar, Treino, Biblioteca, Você); no celular a barra do site some dentro do Treino e o ☰ do topo abre o menu.
- Cada exercício tem vídeo do YouTube (player oficial, sem som, repetindo). Os 58 vídeos foram escolhidos só pelo título (a nuvem não abre o YouTube): se der, abrir alguns e ver se estão no ar e mostram o exercício certo; a lista fica em sistema/treino_info.js (window.__trYt).
- Botão "Ver os músculos em 3D" (exercício) e "Girar em 3D" (Você > Esta semana): modelo de 6 MB em fotos/modelo/, código em sistema/corpo3d.js. Conferir se abre no navegador (WebView2) e no iPad.

## 31/12 — monta.mjs agora encolhe o app.js
- O monta.mjs chama `npx --yes esbuild@0.24.2` para tirar espaços e comentários do app.js (sem trocar nomes). No PC precisa de internet na primeira vez (o npx baixa o esbuild); sem ele, grava o app.js sem encolher e funciona igual.
- treino_info.js saiu do app.js: o Treino baixa ele na primeira vez que abre (link itin-extra no index.html).

## 31/12 (noite) — LER A VERSÃO DE CADA APARELHO (pedido do Guilber; ele não quer fazer nenhum passo)
A nuvem não consegue abrir o gist do progresso (o GitHub da nuvem só vê repositórios). O PC consegue:
1. Pegue o gist secreto do progresso (descrição "Itinerário CACD — progresso", arquivo `progresso.json`; o id fica no `localStorage` como `itinerario_gh_gist`, ou liste os gists da conta com `gh api gists`).
2. Abra `progresso.json`: o campo `s` é o estado em texto JSON (se vier `z`, está comprimido). Leia `S.vers`: um item por aparelho, `{n: tablet/celular/computador/iPhone, b: navegador, v: versão (hash do index.html), t: visto em (ms), d: nesta versão desde (ms)}`.
3. Anote no Palácio Mental (nota do Itinerário e "Recados entre Claudes.md") a versão de cada aparelho, **com a do tablet em destaque**, e a data e hora. Compare `v` com o `<meta name="versao">` do `index.html` atual para dizer se está em dia.
4. Mande ao Guilber uma linha só: versão do tablet, se está em dia, e a dos outros aparelhos.
Agora o Boletim do site (estrelinha no fim do Painel) também mostra essa lista em "Seus aparelhos".
Mudanças de hoje que dependem da versão nova no tablet: Notas com 2 dedos sem espera e mão esbarrando ignorada (como o Samsung Notes); Treino com visual do Lyfta e os 23 treinos do Lyfta.
