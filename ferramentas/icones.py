# Gera sistema/icones.js a partir do Phosphor Icons (MIT, https://phosphoricons.com). Uso: python3 icones.py <pasta assets do pacote @phosphor-icons/core>
import sys,re,os
L=dict(casa='house-line',questoes='list-checks',note='notebook',simulado='timer',pena='pen-nib',resumo='article',aula='video',docs='files',horas='hourglass-medium',agenda='calendar-dots',grafico='chart-line-up',tv='television-simple',fone='headphones',enem='student',alvo='target',disco='floppy-disk',banco='bank',cidade='buildings',desliza='hand-swipe-right',cerebro='brain',estrela='star',livro='book-open-text',glossario='book-bookmark',cartas='cards',vivo='broadcast',livros='books',prova='scroll',lista='clipboard-text',bussola='compass',fogo='fire',mundo='globe-hemisphere-west',sol='sun',lua='moon-stars',tela='monitor',chapeu='graduation-cap',nuvem='cloud-check',certo='check-circle',errado='x-circle',mao='hand-palm',tesoura='scissors',tocar='play',relogio='clock-countdown',lixo='trash',alfinete='push-pin',aviso='warning',quadro='paint-brush-broad',pausa='pause',arquivo='file-text',quebra='puzzle-piece',maos='handshake',pip='picture-in-picture',nota='note-pencil',copia='copy',mapa='map-trifold',foto='image',foguete='rocket-launch',ideia='lightbulb',recebe='tray-arrow-down',ordem='list-numbers')
A=sys.argv[1];o={}
for k,n in L.items():
    s=open(os.path.join(A,'duotone',n+'-duotone.svg')).read();P=re.findall(r'<(path|circle|rect|polygon|line|polyline)([^>]*?)/>',s);h=''
    for t,a in P: h+=f'<{t}{a}/>'
    o[k]=h
R=os.path.dirname(os.path.abspath(__file__))+'/../sistema/icones.js'
open(R,'w').write('/* icones.js: ícones do site, do Phosphor Icons (MIT, https://github.com/phosphor-icons/core), gerados por ferramentas/icones.py */\nwindow.__ico=(function(){const I={'+',\n'.join(f"{k}:'{v}'" for k,v in o.items())+"};return(n,c)=>`<svg class=\"ico${c?' '+c:''}\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\">${I[n]||''}</svg>`})();\n")
print(len(o),os.path.getsize(R))
