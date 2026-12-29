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

## Falta (só o PC faz)
1. [ ] **Fotos do Treino:** `git clone https://github.com/rebliug/itinerario-privado` e rodar `treino\sobe_fotos.bat` com o HD ligado (acha `X:\Itinerario\treino_fotos.json`, comprime em WEBP e dá push). Depois abrir o Treino no site e conferir as fotos.
2. [ ] **Conferir o programa novo:** abrir, arrastar uma palavra para a barra de abas, trocar o modo escuro do Windows, botão do meio em "Horas e análise". Se o programa não abrir, voltar `baixar/Itinerario.exe` e `baixar/versao.txt` ao commit e0c7173 e avisar.
3. [ ] **Servidor do HD ligar sozinho:** só com o sim do Guilber (é configuração do PC). Com o sim: copiar `baixar/fonte/windows/LIGAR JUNTO COM O WINDOWS.cmd` para `D:\Servidor HD\` e rodar uma vez. Desfazer: `DESLIGAR DO WINDOWS.cmd`.
4. [ ] **Teste de senha do HD:** entrar no Meu HD por outro aparelho (a senha é ele que digita; nunca guardar senha em arquivo).
5. [ ] **Conferência YouTube x site:** comparar os vídeos do canal dele (tokens do YouTube no PC) com os links das aulas no site e mandar o número ao canal.
6. [ ] **Questões protegidas da ITAME (`sistema/slmb.dat`) e do Gran (`sistema/gran_q.dat`):** precisam da chave, que só o PC tem. Gerar versões 2 e 3 como a nuvem fez para as públicas (`sistema/sl_versoes.js`; modelos na pasta do Drive "Itinerario questoes v2v3"), criptografar de volta no mesmo formato ICL1 e montar com `node ferramentas/monta.mjs`. Alternativa mais barata: decifrar e mandar o texto à nuvem num arquivo privado (`itinerario-privado/questoes/`), que a nuvem escreve as versões.

## Para montar o exe sem o PC (a nuvem já faz)
Linux: `apt-get install mono-mcs mono-devel`, baixar o NuGet `microsoft.web.webview2` **1.0.2792.45** para `nuget/` e rodar `baixar/fonte/windows/faz.sh`.
