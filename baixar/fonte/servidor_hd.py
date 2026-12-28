# Servidor do HD: o computador em que o HD estiver ligado entrega os arquivos ao site pelo Tailscale.
# Com o arquivo internet.txt nesta pasta o endereco abre na internet (Funnel); sem ele, so na rede do Tailscale.
# Tres travas juntas: senha do HD + prova do GitHub (rebliug) + senha dos videos.
# Apagar pelo site so manda para a lixeira. Esvaziar so neste computador (servidor_hd.py --esvaziar).
# Com o HD cheio, nao envia, nao edita e nao apaga.
import os, sys, subprocess
def _garante():
    try:
        import cryptography  # noqa
    except ImportError:
        subprocess.check_call([sys.executable, '-m', 'pip', 'install', '--user', '--quiet', 'cryptography'])
    try:
        import imageio_ffmpeg  # noqa: traz o ffmpeg, para ler as legendas de dentro do filme
    except ImportError:
        subprocess.call([sys.executable, '-m', 'pip', 'install', '--user', '--quiet', 'imageio-ffmpeg'])
_garante()
import json, time, hmac, hashlib, secrets, getpass, shutil, re, mimetypes, threading, gzip, zlib, urllib.request, urllib.parse
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

AQUI = os.path.dirname(os.path.abspath(__file__))
PORTA = 8790
DONO = 'rebliug'
SITE_PRIV = 'https://rebliug.github.io/itinerario-cacd/sistema/privado.dat'
GIST_API = 'https://api.github.com/gists/'
ORIGENS = {'https://rebliug.github.io', 'null'}
CONF = os.path.join(AQUI, 'config.json')
HIST = os.path.join(AQUI, 'historico.jsonl')
NOMES_FECHADOS = {'system volume information', '$recycle.bin', 'config.json'}
TEXTO_MAX = 2 * 1024 * 1024
RAIZ = os.path.splitdrive(AQUI)[0] + os.sep
APAR = os.path.join(AQUI, 'aparelhos.json')  # aparelhos que ja entraram com a senha do HD
VALE = 90 * 86400  # sem uso por esse tempo, o aparelho pede a senha outra vez
VERSOES = ''
LIXEIRA = ''
RESERVA = 1024 ** 3  # espaco que tem de sobrar no HD
trava = threading.Lock()
desafios, sessoes, bilhetes, erros = {}, {}, {}, []
PEDIDO_MAX = 4096  # tamanho maximo de um pedido de quem ainda nao entrou


class Recusa(Exception):
    def __init__(self, cod, msg):
        self.cod, self.msg = cod, msg


def prepara(raiz):
    global RAIZ, VERSOES, LIXEIRA
    RAIZ = os.path.realpath(raiz)
    VERSOES = os.path.join(RAIZ, '_versoes')
    LIXEIRA = os.path.join(RAIZ, '_lixeira')
    os.makedirs(VERSOES, exist_ok=True)
    os.makedirs(LIXEIRA, exist_ok=True)


def cabe(extra=0):
    if shutil.disk_usage(RAIZ).free - extra < RESERVA:
        raise Recusa(507, 'HD cheio: nada de enviar, editar ou apagar ate quem esta com o HD liberar espaco')


def hash_senha(s, sal):
    return hashlib.pbkdf2_hmac('sha256', s.encode(), sal, 300000).hex()


def grava_senha(s):
    sal = secrets.token_bytes(16)
    with open(CONF, 'w', encoding='utf-8') as f:
        json.dump({'sal': sal.hex(), 'hash': hash_senha(s, sal)}, f)


def senha_hd(s):
    with open(CONF, encoding='utf-8') as f:
        c = json.load(f)
    return hmac.compare_digest(hash_senha(s, bytes.fromhex(c['sal'])), c['hash'])


def aparelhos():
    try:
        with open(APAR, encoding='utf-8') as f:
            a = json.load(f)
    except (OSError, ValueError):
        a = {}
    return {k: t for k, t in a.items() if t > time.time() - VALE}


def marca_aparelho(chave, tira=False):
    with trava:
        a = aparelhos()
        h = hashlib.sha256(chave.encode()).hexdigest()
        if tira:
            a.pop(h, None)
        else:
            a[h] = int(time.time())
        with open(APAR, 'w', encoding='utf-8') as f:
            json.dump(a, f)


def baixa(url, n=40 * 1024 * 1024):
    q = urllib.request.Request(url, headers={'User-Agent': 'servidor-hd', 'Cache-Control': 'no-cache'})
    with urllib.request.urlopen(q, timeout=30) as r:
        return r.read(n)


def senha_videos(s):
    s = re.sub(r'[^A-Z0-9]', '', str(s or '').upper())
    if not s:
        return False
    b = baixa(SITE_PRIV)
    if b[:4] != b'ICP1':
        raise Recusa(502, 'nao consegui conferir a senha dos videos')
    k = hashlib.pbkdf2_hmac('sha256', s.encode(), b[4:20], 200000, 32)
    try:
        AESGCM(k).decrypt(b[20:32], b[32:], None)
        return True
    except Exception:
        return False


def github(gid, nonce):
    """Prova que quem pede consegue escrever num gist da conta do dono, sem mandar a chave para ca."""
    if not re.fullmatch(r'[0-9a-f]{6,64}', str(gid or '')):
        return False
    try:
        g = json.loads(baixa(GIST_API + gid + '?t=' + nonce))
    except Exception:
        raise Recusa(502, 'o GitHub nao respondeu agora')
    arq = (g.get('files') or {}).get('hd_desafio.txt') or {}
    return (g.get('owner') or {}).get('login', '').lower() == DONO and arq.get('content', '').strip() == nonce


def anota(quem, ip, acao, caminho='', bytes_=None):
    r = {'t': int(time.time()), 'quem': str(quem)[:60], 'acao': acao, 'caminho': caminho}
    if bytes_ is not None:
        r['bytes'] = bytes_
    with trava, open(HIST, 'a', encoding='utf-8') as f:
        f.write(json.dumps(r, ensure_ascii=False) + '\n')


def dentro(a, b):
    """a esta dentro de b (ou e o proprio b)? compara os arquivos de verdade, nao o texto do nome."""
    while True:
        if os.path.exists(a) and os.path.exists(b) and os.path.samefile(a, b):
            return True
        pai = os.path.dirname(a)
        if pai == a:
            return False
        a = pai


RESERVADOS = re.compile(r'^(con|prn|aux|nul|com\d|lpt\d)(\..*)?$', re.I)


def nome_ok(n):
    return bool(n) and n not in ('.', '..') and not re.search(r'[<>:"/\\|?*\x00-\x1f]', n) and n[-1] not in '. ' and not RESERVADOS.match(n)


def caminho(rel, escrever=False):
    partes = [p for p in str(rel or '').replace('\\', '/').split('/') if p]
    if any(not nome_ok(p) or p.lower() in NOMES_FECHADOS for p in partes):
        raise Recusa(400, 'caminho nao permitido')
    c = os.path.join(RAIZ, *partes)
    real = os.path.realpath(c)
    if os.path.commonpath([os.path.normcase(real), os.path.normcase(RAIZ)]) != os.path.normcase(RAIZ):
        raise Recusa(403, 'fora do HD')
    # a pasta do programa (senha e historico) nao se ve nem se muda pelo site
    if dentro(real, AQUI) and os.path.normcase(AQUI) != os.path.normcase(RAIZ):
        raise Recusa(403, 'pasta protegida')
    if escrever and (dentro(real, VERSOES) or dentro(real, LIXEIRA)):
        raise Recusa(403, 'a lixeira e as versoes antigas nao podem ser mudadas')
    return c


def rel_de(c):
    return os.path.relpath(c, RAIZ).replace(os.sep, '/')


def guarda_versao(c):
    d = os.path.join(VERSOES, time.strftime('%Y-%m-%d'), os.path.dirname(rel_de(c)))
    os.makedirs(d, exist_ok=True)
    destino = os.path.join(d, time.strftime('%H%M%S-') + secrets.token_hex(3) + ' ' + os.path.basename(c))
    shutil.copy2(c, destino)
    return rel_de(destino)


def troca_no_lugar(tmp, alvo):
    """Nunca substitui sem antes guardar a copia do que havia."""
    with trava:
        if os.path.isdir(alvo):
            raise Recusa(409, 'ja existe uma pasta com esse nome')
        antiga = guarda_versao(alvo) if os.path.exists(alvo) else None
        os.replace(tmp, alvo)
    return antiga


class H(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    server_version = 'HD'
    sys_version = ''
    timeout = 120

    def log_message(self, *a):
        pass

    def cabecas(self, cod, tipo, tam, extra=()):
        self.send_response(cod)
        o = self.headers.get('Origin')
        if o in ORIGENS:
            self.send_header('Access-Control-Allow-Origin', o)
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Authorization, Content-Type')
            self.send_header('Access-Control-Allow-Private-Network', 'true')
            self.send_header('Vary', 'Origin')
        self.send_header('Content-Type', tipo)
        self.send_header('Content-Length', str(tam))
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Cache-Control', 'no-store')
        for k, v in extra:
            self.send_header(k, v)
        self.end_headers()

    def manda(self, obj, cod=200):
        b = json.dumps(obj, ensure_ascii=False).encode()
        self.cabecas(cod, 'application/json; charset=utf-8', len(b))
        self.wfile.write(b)

    def ip(self):
        # quem chega pelo Tailscale aparece como este computador; o endereco de verdade vem neste cabecalho
        return (self.headers.get('X-Forwarded-For') or '').split(',')[-1].strip() or self.client_address[0]

    def corpo_json(self, maximo=TEXTO_MAX * 2):
        n = int(self.headers.get('Content-Length') or 0)
        if n < 0 or n > maximo:
            raise Recusa(413, 'grande demais')
        try:
            return json.loads(self.rfile.read(n) or b'{}')
        except ValueError:
            raise Recusa(400, 'pedido invalido')

    def quem(self):
        t = (self.headers.get('Authorization') or '').replace('Bearer ', '')
        s = sessoes.get(t)
        if not s or s[0] < time.time():
            raise Recusa(401, 'entre de novo')
        return s[1]

    def do_OPTIONS(self):
        self.cabecas(204, 'text/plain', 0)

    def do_GET(self):
        self.atende('GET')

    def do_POST(self):
        self.atende('POST')

    def atende(self, m):
        u = urllib.parse.urlsplit(self.path)
        q = dict(urllib.parse.parse_qsl(u.query))
        try:
            host = (self.headers.get('Host') or '').rsplit(':', 1)[0].lower()
            if host not in ('127.0.0.1', 'localhost') and not host.endswith('.ts.net'):
                raise Recusa(403, 'endereco nao permitido')
            f = getattr(self, m + '_' + u.path.strip('/'), None)
            if not f:
                raise Recusa(404, 'nao existe')
            f(q)
        except Recusa as e:
            self.close_connection = True
            self.manda({'erro': e.msg}, e.cod)
        except (ConnectionError, TimeoutError):
            self.close_connection = True
        except PermissionError:
            self.close_connection = True
            self.manda({'erro': 'o Windows nao deixou mexer nesse arquivo'}, 403)
        except OSError:
            self.close_connection = True
            self.manda({'erro': 'nao consegui ler ou gravar no HD'}, 500)

    def GET_ola(self, q):
        self.manda({'hd': True, 'nome': 'computador'})

    def POST_desafio(self, q):
        self.corpo_json(PEDIDO_MAX)  # o corpo tem de ser lido, senao atrapalha o pedido seguinte na mesma conexao
        agora, ip = time.time(), self.ip()
        with trava:
            for k in [k for k, v in desafios.items() if v[0] < agora]:
                desafios.pop(k, None)
            if sum(1 for v in desafios.values() if v[1] == ip) >= 10:
                raise Recusa(429, 'muitas tentativas, espere um pouco')
            while len(desafios) >= 500:
                desafios.pop(next(iter(desafios)))
            n = secrets.token_hex(16)
            desafios[n] = (agora + 120, ip)
        self.manda({'nonce': n})

    def POST_entrar(self, q):
        d = self.corpo_json(PEDIDO_MAX)
        quem = str(d.get('aparelho') or 'aparelho')[:60]
        agora, ip = time.time(), self.ip()
        nonce = str(d.get('nonce') or '')
        tentativa = (agora, ip)
        # conta a tentativa antes de conferir: muitas ao mesmo tempo nao passam do limite
        with trava:
            erros[:] = [e for e in erros if e[0] > agora - 900]
            if sum(1 for e in erros if e[1] == ip) >= 5 or len(erros) >= 40:
                raise Recusa(429, 'muitos erros seguidos: espere 15 minutos')
            erros.append(tentativa)
        errou = False
        try:
            if desafios.pop(nonce, (0, ''))[0] < agora:
                raise Recusa(401, 'pedido vencido, tente de novo')
            if not (senha_hd(str(d.get('senha') or '')) and github(d.get('gid'), nonce) and senha_videos(d.get('videos'))):
                errou = True
                anota(quem, ip, 'tentativa recusada')
                raise Recusa(401, 'nao entrou: confira a senha do HD, o GitHub e a senha dos videos')
        finally:
            if not errou:
                with trava:
                    erros.remove(tentativa)
        t = secrets.token_urlsafe(32)
        sessoes[t] = (agora + 12 * 3600, quem)
        ap = secrets.token_urlsafe(32)
        marca_aparelho(ap)
        anota(quem, ip, 'entrou')
        self.manda({'chave': t, 'aparelho': ap})

    def POST_voltar(self, q):
        """Aparelho que ja entrou: volta sozinho, sem a senha, mas ainda provando o GitHub."""
        d = self.corpo_json(PEDIDO_MAX)
        quem = str(d.get('aparelho') or 'aparelho')[:60]
        agora = time.time()
        ap = str(d.get('guardada') or '')
        nonce = str(d.get('nonce') or '')
        if desafios.pop(nonce, (0, ''))[0] < agora:
            raise Recusa(401, 'pedido vencido, tente de novo')
        if hashlib.sha256(ap.encode()).hexdigest() not in aparelhos() or not github(d.get('gid'), nonce):
            raise Recusa(401, 'digite a senha do HD de novo')
        marca_aparelho(ap)
        t = secrets.token_urlsafe(32)
        sessoes[t] = (agora + 12 * 3600, quem)
        anota(quem, self.client_address[0], 'entrou sozinho')
        self.manda({'chave': t})

    def POST_esquecer(self, q):
        self.quem()
        marca_aparelho(str(self.corpo_json().get('guardada') or ''), tira=True)
        self.manda({'ok': True})

    def GET_lista(self, q):
        self.quem()
        c = caminho(q.get('p', ''))
        if not os.path.isdir(c):
            raise Recusa(404, 'pasta nao encontrada')
        itens = []
        with os.scandir(c) as it:
            for e in it:
                if e.name.lower() in NOMES_FECHADOS:
                    continue
                try:
                    if dentro(e.path, AQUI) and os.path.normcase(AQUI) != os.path.normcase(RAIZ):
                        continue
                    st = e.stat()
                    itens.append({'n': e.name, 'pasta': e.is_dir(), 'tam': st.st_size, 'm': st.st_mtime_ns // 1000000})
                except OSError:
                    continue
        itens.sort(key=lambda x: (not x['pasta'], x['n'].lower()))
        self.manda({'itens': itens})

    def POST_bilhete(self, q):
        quem = self.quem()
        d = self.corpo_json()
        c = caminho(d.get('p', ''))
        if not os.path.isfile(c):
            raise Recusa(404, 'arquivo nao encontrado')
        b = secrets.token_urlsafe(24)
        bilhetes[b] = (time.time() + 6 * 3600, c)
        anota(quem, self.client_address[0], 'baixou ou abriu', rel_de(c))
        self.manda({'b': b})

    def GET_baixar(self, q):
        v = bilhetes.get(q.get('b', ''))
        if not v or v[0] < time.time():
            raise Recusa(401, 'link vencido')
        c = v[1]
        tam = os.path.getsize(c)
        ini, fim, cod, extra = 0, tam - 1, 200, []
        r = re.fullmatch(r'bytes=(\d*)-(\d*)', self.headers.get('Range') or '')
        if r and (r[1] or r[2]):
            if r[1]:
                ini = int(r[1])
                fim = min(int(r[2]), tam - 1) if r[2] else tam - 1
            else:
                ini = max(0, tam - int(r[2]))
            if ini > fim or ini >= tam:
                raise Recusa(416, 'trecho fora do arquivo')
            cod = 206
            extra.append(('Content-Range', 'bytes %d-%d/%d' % (ini, fim, tam)))
        tipo = mimetypes.guess_type(c)[0] or 'application/octet-stream'
        if c.lower().endswith('.mkv'):
            tipo = 'video/x-matroska'
        ver = tipo.startswith(('video/', 'audio/', 'image/')) and 'svg' not in tipo or tipo == 'application/pdf'
        nome = urllib.parse.quote(os.path.basename(c))
        extra += [('Accept-Ranges', 'bytes'), ('Content-Disposition', ('inline' if ver and not q.get('salvar') else 'attachment') + "; filename*=UTF-8''" + nome)]
        self.cabecas(cod, tipo if ver else 'application/octet-stream', max(0, fim - ini + 1), extra)
        with open(c, 'rb') as f:
            f.seek(ini)
            falta = fim - ini + 1
            while falta > 0:
                x = f.read(min(falta, 262144))
                if not x:
                    break
                self.wfile.write(x)
                falta -= len(x)

    def POST_enviar(self, q):
        quem = self.quem()
        pasta = caminho(q.get('p', ''), escrever=True)
        nome = q.get('n', '')
        if not nome_ok(nome) or not os.path.isdir(pasta):
            raise Recusa(400, 'nome ou pasta invalidos')
        alvo = caminho(q.get('p', '') + '/' + nome, escrever=True)
        n = int(self.headers.get('Content-Length') or -1)
        if n < 0:
            raise Recusa(411, 'tamanho desconhecido')
        cabe(n + (os.path.getsize(alvo) if os.path.isfile(alvo) else 0))
        tmp = os.path.join(pasta, '.enviando-' + secrets.token_hex(6))
        try:
            with open(tmp, 'xb') as f:
                falta = n
                while falta:
                    x = self.rfile.read(min(falta, 262144))
                    if not x:
                        raise Recusa(400, 'o envio parou no meio')
                    f.write(x)
                    falta -= len(x)
            antiga = troca_no_lugar(tmp, alvo)
        finally:
            if os.path.exists(tmp):
                os.remove(tmp)  # so o pedaco incompleto deste envio
        anota(quem, self.client_address[0], 'trocou (versao guardada)' if antiga else 'enviou', rel_de(alvo), n)
        self.manda({'ok': True, 'versao': antiga})

    def GET_legendas(self, q):
        self.quem()
        c = caminho(q.get('p', ''))
        if not os.path.isfile(c):
            raise Recusa(404, 'arquivo nao encontrado')
        r, imagem = faixas(c)
        self.manda({'faixas': r, 'imagem': imagem})

    def GET_legenda(self, q):
        self.quem()
        c = caminho(q.get('p', ''))
        if not os.path.isfile(c):
            raise Recusa(404, 'arquivo nao encontrado')
        self.manda({'vtt': legenda(c, q.get('id', ''))})

    def GET_texto(self, q):
        self.quem()
        c = caminho(q.get('p', ''))
        if os.path.getsize(c) > TEXTO_MAX:
            raise Recusa(413, 'arquivo grande demais para editar aqui')
        with open(c, 'rb') as f:
            b = f.read()
        try:
            t = b.decode('utf-8')
        except UnicodeDecodeError:
            raise Recusa(415, 'nao e um arquivo de texto')
        self.manda({'texto': t, 'm': os.stat(c).st_mtime_ns // 1000000})

    def POST_salvar(self, q):
        quem = self.quem()
        d = self.corpo_json()
        c = caminho(d.get('p', ''), escrever=True)
        t = d.get('texto')
        if not isinstance(t, str) or not os.path.isfile(c):
            raise Recusa(400, 'pedido invalido')
        if os.stat(c).st_mtime_ns // 1000000 != d.get('m'):
            raise Recusa(409, 'o arquivo mudou em outro lugar: abra de novo')
        cabe(len(t.encode('utf-8')) + os.path.getsize(c))
        tmp = os.path.join(os.path.dirname(c), '.enviando-' + secrets.token_hex(6))
        with open(tmp, 'xb') as f:
            f.write(t.encode('utf-8'))
        troca_no_lugar(tmp, c)
        anota(quem, self.client_address[0], 'editou (versao guardada)', rel_de(c), len(t.encode()))
        self.manda({'ok': True, 'm': os.stat(c).st_mtime_ns // 1000000})

    def POST_apagar(self, q):
        quem = self.quem()
        c = caminho(self.corpo_json().get('p', ''), escrever=True)
        if not os.path.lexists(c):
            raise Recusa(404, 'nao encontrado')
        for fixa in (RAIZ, AQUI, VERSOES, LIXEIRA):
            if dentro(fixa, c):
                raise Recusa(403, 'essa pasta o HD precisa')
        cabe()
        rel = rel_de(c)
        d = os.path.join(LIXEIRA, time.strftime('%Y-%m-%d'), time.strftime('%H%M%S-') + secrets.token_hex(3), os.path.dirname(rel))
        with trava:
            os.makedirs(d, exist_ok=True)
            os.rename(c, os.path.join(d, os.path.basename(c)))
        anota(quem, self.client_address[0], 'mandou para a lixeira', rel)
        self.manda({'ok': True})

    def POST_pasta(self, q):
        quem = self.quem()
        d = self.corpo_json()
        c = caminho(d.get('p', ''), escrever=True)
        if os.path.exists(c):
            raise Recusa(409, 'ja existe')
        os.mkdir(c)
        anota(quem, self.client_address[0], 'criou a pasta', rel_de(c))
        self.manda({'ok': True})

    def GET_historico(self, q):
        self.quem()
        linhas = []
        if os.path.exists(HIST):
            with open(HIST, encoding='utf-8') as f:
                linhas = f.read().splitlines()[-500:]
        self.manda({'itens': [json.loads(x) for x in reversed(linhas)]})


def esvazia():
    """So quem esta no computador do HD chega aqui: nao ha endereco no servidor que faca isto."""
    for pasta, nome in ((LIXEIRA, 'a lixeira'), (VERSOES, 'as versoes antigas')):
        n = tam = 0
        for d, _, fs in os.walk(pasta):
            for f in fs:
                n += 1
                tam += os.path.getsize(os.path.join(d, f))
        print('%s: %d arquivos, %.1f MB' % (nome.capitalize(), n, tam / 1048576))
        if n and input('Apagar de vez %s? Digite SIM: ' % nome).strip() == 'SIM':
            for x in os.listdir(pasta):
                c = os.path.join(pasta, x)
                if os.path.isdir(c) and not os.path.islink(c):
                    shutil.rmtree(c)
                else:
                    os.remove(c)
            anota('computador do HD', '', 'esvaziou ' + nome)
            print('Feito.')


def tailscale():
    for c in (shutil.which('tailscale'), r'C:\Program Files\Tailscale\tailscale.exe'):
        if c and os.path.exists(c):
            return c


def ffmpeg():
    a = shutil.which('ffmpeg')
    if a:
        return a
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return None


def roda_ffmpeg(args):
    return subprocess.run([ffmpeg(), '-nostdin', '-hide_banner'] + args, capture_output=True, timeout=900,
                          creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0))


def vtt(texto):
    """SRT/VTT para VTT (o navegador so le VTT)."""
    t = texto.lstrip('\ufeff').replace('\r\n', '\n').replace('\r', '\n')
    if not t.startswith('WEBVTT'):
        t = 'WEBVTT\n\n' + re.sub(r'(\d\d:\d\d:\d\d),(\d{1,3})', r'\1.\2', t)
    return t


def texto_de(b):
    try:
        return b.decode('utf-8-sig')
    except UnicodeDecodeError:
        return b.decode('cp1252', 'replace')


LEG = ('.srt', '.vtt', '.ass', '.ssa')
legendas_prontas = {}


IDIOMAS = {'por': 'Português', 'pob': 'Português (Brasil)', 'eng': 'Inglês', 'spa': 'Espanhol', 'fre': 'Francês', 'fra': 'Francês',
           'ger': 'Alemão', 'deu': 'Alemão', 'ita': 'Italiano', 'jpn': 'Japonês', 'kor': 'Coreano', 'chi': 'Chinês', 'zho': 'Chinês', 'rus': 'Russo'}


def fluxos(saida):
    """As faixas que o ffmpeg lista, cada uma com o titulo que o arquivo deu a ela."""
    r, atual = [], None
    for linha in saida.splitlines():
        m = re.match(r'\s*Stream #0:\d+(?:\[\w+\])?(?:\((\w+)\))?: (\w+): (\w+)(.*)', linha)
        if m:
            atual = {'lingua': m[1] or '', 'tipo': m[2], 'codec': m[3], 'resto': m[4], 'titulo': ''}
            r.append(atual)
            continue
        m = re.match(r'\s+title\s*: (.*)', linha)
        if m and atual and not atual['titulo']:
            atual['titulo'] = m[1].strip()
    return r


def nome_faixa(f, i):
    lingua = IDIOMAS.get(f['lingua'], f['lingua'])
    titulo = f['titulo']
    if titulo and lingua and lingua.split(' ')[0].lower() not in titulo.lower():
        nome = '%s: %s' % (lingua, titulo)
    else:
        nome = titulo or lingua or 'Faixa %d' % (i + 1)
    if '(forced)' in f['resto']:
        nome += ' (forçada)'
    return nome


def faixas(c):
    """Legendas do filme: arquivos ao lado dele e as que vem dentro do arquivo."""
    pasta, nome = os.path.split(c)
    base = os.path.splitext(nome)[0].lower()
    lado = sorted(n for n in os.listdir(pasta) if n.lower().endswith(LEG))
    lado.sort(key=lambda n: not n.lower().startswith(base))
    videos = [n for n in os.listdir(pasta) if n.lower().endswith(('.mp4', '.mkv', '.avi', '.m4v', '.mov', '.webm'))]
    r = [{'id': 'a:' + n, 'nome': n} for n in lado if n.lower().startswith(base) or len(videos) == 1]
    imagem = 0
    if ffmpeg():
        saida = roda_ffmpeg(['-i', c]).stderr.decode('utf-8', 'replace')
        for i, f in enumerate(f for f in fluxos(saida) if f['tipo'] == 'Subtitle'):
            if f['codec'] in ('subrip', 'ass', 'ssa', 'mov_text', 'webvtt', 'text'):
                r.append({'id': 'i:%d' % i, 'nome': nome_faixa(f, i)})
            else:
                imagem += 1
    return r, imagem


def legenda(c, qual):
    tipo, _, v = qual.partition(':')
    chave = (c, qual, os.path.getmtime(c))
    if chave in legendas_prontas:
        return legendas_prontas[chave]
    if tipo == 'a':
        if not nome_ok(v) or not v.lower().endswith(LEG):
            raise Recusa(400, 'legenda nao permitida')
        f = os.path.join(os.path.dirname(c), v)
        if not os.path.isfile(f) or os.path.getsize(f) > 5_000_000:
            raise Recusa(404, 'legenda nao encontrada')
        if v.lower().endswith(('.srt', '.vtt')):
            with open(f, 'rb') as h:
                return vtt(texto_de(h.read()))
        args = ['-i', f, '-f', 'webvtt', '-']
    elif tipo == 'i' and v.isdigit():
        args = ['-i', c, '-map', '0:s:' + v, '-f', 'webvtt', '-']
    else:
        raise Recusa(400, 'legenda nao permitida')
    if not ffmpeg():
        raise Recusa(501, 'este computador nao tem o ffmpeg')
    p = roda_ffmpeg(args)
    if p.returncode or not p.stdout:
        raise Recusa(500, 'nao consegui ler essa legenda')
    legendas_prontas[chave] = p.stdout.decode('utf-8', 'replace')
    return legendas_prontas[chave]


class Servidor(ThreadingHTTPServer):
    def handle_error(self, request, client_address):
        # o navegador fechar a conexao no meio e normal: nao enche a janela de erro
        if not isinstance(sys.exc_info()[1], (ConnectionError, TimeoutError)):
            super().handle_error(request, client_address)


def main():
    args = [a for a in sys.argv[1:] if a != '--esvaziar']
    raiz = args[0] if args else os.path.splitdrive(AQUI)[0] + os.sep
    if os.path.normcase(os.path.splitdrive(os.path.abspath(raiz))[0]) == os.path.normcase(os.environ.get('SystemDrive', 'C:')):
        sys.exit('Este programa fica no HD externo. Ele nao abre o disco do Windows.')
    prepara(raiz)
    if '--esvaziar' in sys.argv:
        return esvazia()
    if not os.path.exists(CONF):
        while True:
            a = getpass.getpass('Crie a senha do HD (10 ou mais caracteres; ela nao aparece na tela): ')
            if len(a) >= 10 and a == getpass.getpass('Repita: '):
                break
            print('Muito curta ou diferente. De novo.')
        grava_senha(a)
    s = Servidor(('127.0.0.1', PORTA), H)
    # o servidor ja atende enquanto o Tailscale liga (o "serve" espera voce clicar em Enable na 1a vez)
    threading.Thread(target=publica_na_rede, daemon=True).start()
    print('HD ligado. Deixe esta janela aberta (ou minimizada).')
    s.serve_forever()


def publica_na_rede():
    t = tailscale()
    if not t:
        print('Tailscale nao instalado: por enquanto so funciona neste computador.')
        return
    modo = 'funnel' if os.path.exists(os.path.join(AQUI, 'internet.txt')) else 'serve'
    subprocess.run([t, modo, '--bg', str(PORTA)], check=False)
    subprocess.run([t, modo, 'status'], check=False)


if __name__ == '__main__':
    main()
