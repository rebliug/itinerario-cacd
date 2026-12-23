# itinerario-cacd

Site de estudos (GitHub Pages).

**Como mexer:** edite os módulos em `sistema/` (ou o `index.html`) e rode `node ferramentas/monta.mjs` antes de publicar.
Ele junta os módulos em `sistema/app.js` e atualiza a impressão digital (`?h=`) de cada arquivo no `index.html`.
Sem esse passo, a mudança não vai para o ar: a página só carrega o `app.js`, e o `sw.js` só baixa o que mudou de impressão digital.

- `sw.js`: abre o site direto da cópia guardada no aparelho e troca pela versão nova quando ela chega inteira.
- `sistema/links.dat` e `sistema/podcasts.js`: publicados sozinhos pelo computador, fora da montagem.
