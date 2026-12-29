# Faz sozinho, no PC do Guilber, tudo o que a nuvem não alcança. Uso: dois cliques em SEXTA.bat.
# Passos: atualiza o repositório, sobe as fotos do Treino, testa o programa novo, confere o servidor do HD,
# abre a chave das aulas (uma senha, digitada só aqui), manda as questões protegidas e a conferência do YouTube
# para o repositório PRIVADO itinerario-privado, e grava o resumo lá (a nuvem lê e continua dali).
# Opções: --sem-windows (não deixa o servidor do HD ligar sozinho com o Windows; por padrão liga, o Guilber disse sim em 29/12) | --so=fotos,exe,hd,chave,questoes,youtube
import os, sys, subprocess
def _garante():
    precisa = []
    for mod, pac in (('cryptography', 'cryptography'), ('PIL', 'pillow'), ('googleapiclient', 'google-api-python-client'), ('google.oauth2', 'google-auth')):
        try:
            __import__(mod)
        except ImportError:
            precisa.append(pac)
    if precisa:
        subprocess.check_call([sys.executable, '-m', 'pip', 'install', '--user', '--quiet', *precisa])
_garante()
import json, re, gzip, shutil, getpass, hashlib, tempfile, time, string, urllib.request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

AQUI = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(AQUI))                     # itinerario-cacd
PRIV = os.path.join(os.path.dirname(REPO), 'itinerario-privado')   # ao lado
SIS = os.path.join(REPO, 'sistema')
RES = []
def diz(passo, ok, txt):
    linha = ('OK   ' if ok else 'FALTA') + ' ' + passo + ': ' + txt
    print(linha); RES.append(linha)
def git(d, *a, saida=False):
    r = subprocess.run(['git', '-C', d, *a], capture_output=True, text=True, encoding='utf-8', errors='replace')
    return r.stdout if saida else r.returncode
def quer(nome):
    so = [a.split('=', 1)[1] for a in sys.argv if a.startswith('--so=')]
    return not so or nome in so[0].split(',')

# ---------- 0. repositórios ----------
if git(REPO, 'pull', '--rebase', '--autostash'):
    diz('atualizar', False, 'git pull do itinerario-cacd falhou: o teste usa o código que já está no PC')
if not os.path.isdir(os.path.join(PRIV, '.git')):
    subprocess.call(['git', 'clone', 'https://github.com/rebliug/itinerario-privado', PRIV])
git(PRIV, 'pull', '--rebase', '--autostash')

# ---------- 1. fotos do Treino ----------
if quer('fotos'):
    s = os.path.join(PRIV, 'treino', 'sobe_fotos.py')
    r = subprocess.run([sys.executable, s], capture_output=True, text=True, encoding='utf-8', errors='replace',
                       env={**os.environ, 'PYTHONIOENCODING': 'utf-8'}) if os.path.isfile(s) else None
    diz('fotos', bool(r and r.returncode == 0 and 'Pronto' in r.stdout), ((r.stdout + r.stderr).strip().splitlines() or ['sem saída'])[-1] if r else 'faltou o repositório privado')

# ---------- 2. programa novo (cópia de TESTE, não mexe no instalado) ----------
if quer('exe'):
    d = tempfile.mkdtemp(prefix='itin-sexta-')
    exe = os.path.join(d, 'Itinerario-TESTE.exe')
    if os.path.isfile(os.path.join(REPO, 'baixar', 'Itinerario.exe')):
        shutil.copy(os.path.join(REPO, 'baixar', 'Itinerario.exe'), exe)
    with open(os.path.join(d, 'roteiro.txt'), 'w', encoding='utf-8') as f:
        f.write('abrir https://rebliug.github.io/itinerario-cacd/\nesperar 9000\njs typeof go\n'
                "js (function(){var s=document.getElementById('side');return 'menu sk='+(s.style.getPropertyValue('--sk')||'1')+' cabe='+(s.scrollHeight<=s.clientHeight+1)})()\n"
                'abas x\n'
                'pesquisa direito internacional\nesperar 5000\nabas x\naba 0\n'
                "js (function(){var b=[...document.querySelectorAll('#side button')].find(x=>/go\\('horas'\\)/.test(x.getAttribute('onclick')||''));if(!b)return 'sem botao';b.dispatchEvent(new MouseEvent('auxclick',{button:1,bubbles:true}));return 'ok'})()\n"
                'esperar 6000\nabas x\nescuro 1\nescuro 0\nfoto tela.png\n')
    try:
        subprocess.run([exe, '--roteiro', d], timeout=180)
    except Exception as e:
        print('programa:', e)
    t = open(os.path.join(d, 'resultado.txt'), encoding='utf-8', errors='replace').read() if os.path.exists(os.path.join(d, 'resultado.txt')) else ''
    abas = [int(x) for x in re.findall(r'abas=(\d+)', t)]
    ok = '"function"' in t and len(abas) >= 2 and abas[1] > abas[0] and 'google.com/search' in t and 'fim' in t
    meio = len(abas) >= 3 and abas[2] > abas[1]
    msg = ' | '.join(l.strip() for l in t.splitlines() if l.strip())[:400]
    diz('programa', ok, (('botão do meio abriu aba nova | ' if meio else 'botão do meio não abriu no teste automático (conferir à mão) | ') + msg) if msg else 'não abriu (veja se o Windows bloqueou ou se o %TEMP% difere do TMP)')
    if not ok:
        print('Se o programa novo não abre: voltar baixar/Itinerario.exe e baixar/versao.txt ao commit e0c7173.')

# ---------- 3. servidor do HD ----------
if quer('hd'):
    try:
        urllib.request.urlopen('http://127.0.0.1:8790/', timeout=5); lig = True
    except urllib.error.HTTPError:
        lig = True
    except Exception:
        lig = False
    pasta = next((l + r':\Servidor HD' for l in string.ascii_uppercase if os.path.isfile(l + r':\Servidor HD\servidor_hd.py')), None)
    if pasta:
        h = lambda p: hashlib.sha256(open(p, 'rb').read().replace(b'\r\n', b'\n')).hexdigest()
        igual = h(os.path.join(pasta, 'servidor_hd.py')) == h(os.path.join(REPO, 'baixar', 'fonte', 'servidor_hd.py'))
        diz('servidor do HD', lig, ('ligado' if lig else 'desligado') + ', ' + ('versão igual à do site' if igual else 'versão diferente da do repositório (o programa atualiza ao abrir)') + ' em ' + pasta)
        if '--sem-windows' not in sys.argv:  # o Guilber disse sim em 29/12/2026 ("pode fazer tudo aí, não precisa me perguntar")
            v = os.path.join(os.environ['APPDATA'], r'Microsoft\Windows\Start Menu\Programs\Startup\Itinerario HD.vbs')
            with open(v, 'w', encoding='utf-8') as f:
                f.write('Set f = CreateObject("Scripting.FileSystemObject") : Set w = CreateObject("WScript.Shell")\r\nFor t = 1 To 60\r\n  For Each d In f.Drives\r\n'
                        '    q = d.DriveLetter & ":\\Servidor HD\\LIGAR O HD.cmd"\r\n'
                        '    If f.FileExists(q) Then w.CurrentDirectory = d.DriveLetter & ":\\Servidor HD" : w.Run Chr(34) & q & Chr(34), 7, False : WScript.Quit\r\n'
                        '  Next\r\n  WScript.Sleep 10000\r\nNext\r\n')
            diz('ligar com o Windows', True, 'feito (desfazer: apagar ' + v + ')')
    else:
        diz('servidor do HD', lig, 'pasta "Servidor HD" não achada em nenhum disco (HD desligado?)')

# ---------- 4. chave das aulas (a mesma senha do site) ----------
O, LK = None, os.environ.get('ITIN_LK', '')
if quer('chave') or quer('questoes') or quer('youtube'):
    b = open(os.path.join(SIS, 'privado.dat'), 'rb').read()
    for tentativa in range(3):
        s = re.sub(r'[^A-Z0-9]', '', getpass.getpass('Senha das aulas do site (não aparece; Enter vazio pula): ').upper())
        if not s:
            break
        k = hashlib.pbkdf2_hmac('sha256', s.encode(), b[4:20], 200000, 32)
        try:
            O = json.loads(gzip.decompress(AESGCM(k).decrypt(b[20:32], b[32:], None)))
            LK = O.get('lk') or LK
            break
        except Exception:
            print('Senha errada.')
    diz('chave', bool(LK), 'aberta' if LK else 'sem a senha: questões e YouTube ficam para depois')

def abre(nome):
    b = open(os.path.join(SIS, nome), 'rb').read()
    p = AESGCM(__import__('base64').b64decode(LK)).decrypt(b[4:16], b[16:], None)
    try:
        p = gzip.decompress(p)
    except OSError:
        pass
    return json.loads(p)

# ---------- 5. questões protegidas (ITAME e Gran) para o repositório privado ----------
if quer('questoes') and LK:
    os.makedirs(os.path.join(PRIV, 'questoes'), exist_ok=True); n = []
    for nome in ('slmb.dat', 'gran_q.dat', 'gran_idx.dat', 'just.dat'):
        try:
            with open(os.path.join(PRIV, 'questoes', nome[:-4] + '.json'), 'w', encoding='utf-8') as f:
                json.dump(abre(nome), f, ensure_ascii=False)
            n.append(nome)
        except Exception as e:
            print('não abriu', nome, e)
    diz('questões', len(n) >= 2, 'decifradas no repositório privado: ' + ', '.join(n))

# ---------- 6. YouTube x site ----------
if quer('youtube') and O:
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build
    acha = lambda x: set(re.findall(r'(?:youtu\.be/|[?&]v=|embed/)([\w-]{11})', json.dumps(x)))
    site = acha(O)
    try:
        site |= acha(abre('links.dat'))  # links novos das aulas que o PC publica
    except Exception:
        pass
    toks, FORA = [], {'AppData', 'node_modules', '.git', 'venv', '.venv', '$Recycle.Bin', 'Windows', 'Program Files', 'Program Files (x86)', 'System Volume Information'}
    for raiz in (os.path.expanduser('~'), *[l + ':\\' for l in 'DEF' if os.path.isdir(l + ':\\')]):
        for pasta_, dirs, arqs in os.walk(raiz):
            dirs[:] = [x for x in dirs if x not in FORA and not x.startswith('.')]
            toks += [os.path.join(pasta_, a) for a in arqs if a.startswith('token_youtube') and a.endswith('.json')]
    canais, vistos = [], set()
    for p in toks:
        try:
            yt = build('youtube', 'v3', credentials=Credentials.from_authorized_user_file(p), cache_discovery=False)
            ch = yt.channels().list(part='snippet,contentDetails', mine=True).execute()['items'][0]
            if ch['id'] in vistos:
                continue
            vistos.add(ch['id'])
            up, vids, pg = ch['contentDetails']['relatedPlaylists']['uploads'], [], None
            while True:
                r = yt.playlistItems().list(part='snippet', playlistId=up, maxResults=50, pageToken=pg).execute()
                vids += [(i['snippet']['resourceId']['videoId'], i['snippet']['title']) for i in r['items']]
                pg = r.get('nextPageToken')
                if not pg:
                    break
            canais.append({'token': os.path.basename(p), 'canal': ch['snippet']['title'], 'videos': len(vids),
                           'no_site': sum(1 for v, _ in vids if v in site), 'fora_do_site': [t for v, t in vids if v not in site]})
        except Exception as e:
            canais.append({'token': os.path.basename(p), 'erro': str(e)[:200]})
    os.makedirs(os.path.join(PRIV, 'relatorios'), exist_ok=True)
    with open(os.path.join(PRIV, 'relatorios', 'youtube_x_site.json'), 'w', encoding='utf-8') as f:
        json.dump({'videos_do_youtube_no_site': len(site), 'canais': canais}, f, ensure_ascii=False, indent=1)
    diz('YouTube x site', any('videos' in c for c in canais), '; '.join(f"{c.get('canal', c['token'])}: {c.get('videos', 'erro')} vídeos, {c.get('no_site', 0)} no site" for c in canais) or 'nenhum token_youtube*.json achado')

# ---------- resumo no repositório privado (a nuvem lê daqui) ----------
os.makedirs(os.path.join(PRIV, 'relatorios'), exist_ok=True)
with open(os.path.join(PRIV, 'relatorios', 'sexta.txt'), 'w', encoding='utf-8') as f:
    f.write(time.strftime('%d/%m/%Y %H:%M') + '\n' + '\n'.join(RES) + '\n')
git(PRIV, 'add', '-A')
if git(PRIV, 'commit', '-m', 'Resultado do SEXTA (PC)') and git(PRIV, 'diff', '--cached', '--quiet'):
    git(PRIV, '-c', 'user.name=rebliug', '-c', 'user.email=rebliug@users.noreply.github.com', 'commit', '-m', 'Resultado do SEXTA (PC)')
if git(PRIV, 'push'):
    RES.append('FALTA envio: o push para o itinerario-privado falhou (login do GitHub neste PC?). A nuvem não vai ver o resultado.')
print('\n'.join(['', 'RESUMO'] + RES))
