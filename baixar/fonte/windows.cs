using System.Linq;
// Itinerário para Windows: navegador de estudo (motor Chromium do próprio Windows, WebView2).
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Web.Script.Serialization;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Win32;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

static class Regras
{
    public const string Site = "https://rebliug.github.io/itinerario-cacd/";
    // Só abre o que está aqui (o domínio e os subdomínios). Todo o resto, inclusive rede social, fica de fora.
    static readonly string[] Livres = {
        "rebliug.github.io", "github.com", "githubusercontent.com", 
        "gov.br", "edu.br", "jus.br", "leg.br", "mp.br", "def.br", "mil.br",
        "gov", "edu", "ac.uk", "un.org", "europa.eu", "oas.org", "wto.org", "imf.org", "worldbank.org",
        "ufg.br", "ueg.br", "unb.br", "usp.br", "unicamp.br", "ufrj.br", "ufmg.br", "unesp.br", "fgv.br", "scielo.br", "scielo.org",
        "cebraspe.org.br", "institutoverbena.ufg.br", "itame.com.br", "pciconcursos.com.br", "qconcursos.com",
        "gran.com.br", "grancursosonline.com.br", "grancursos.com.br", "institutodiplomacia.com.br", "cursosapientia.com.br", "preply.com",
        "wikipedia.org", "wiktionary.org", "wikisource.org", "wikimedia.org", "britannica.com",
        "google.com", "google.com.br", "gstatic.com", "googleusercontent.com", "youtube.com", "youtube-nocookie.com", "youtu.be",
        "deepl.com", "linguee.com.br", "linguee.com", "reverso.net", "rae.es", "priberam.org", "dicio.com.br", "michaelis.uol.com.br",
        "microsoftedge.microsoft.com", "cambridge.org", "oxfordlearnersdictionaries.com", "merriam-webster.com", "khanacademy.org", "claude.ai", "claude.com", "anthropic.com" };
    static readonly Dictionary<string, bool> videos = new Dictionary<string, bool>();

    public static bool Casa(string host, string d) { return host == d || host.EndsWith("." + d); }
    public static bool SiteLivre(Uri u)
    {
        if (u.Scheme != "https" && u.Scheme != "http") return false;
        // arquivos do Meu HD: só o download, pela rede particular do Tailscale
        if (u.Scheme == "https" && u.Host.EndsWith(".ts.net", StringComparison.OrdinalIgnoreCase) && u.AbsolutePath == "/baixar") return true;
        var h = u.Host.ToLowerInvariant();
        foreach (var d in Livres) if (Casa(h, d)) return true;
        if (Conf.SoEstudo) return false;
        // navegador aberto (pedido de 31/12): entra qualquer site, menos os que são só distração; o alarme de foco conta o resto
        foreach (var d in Barrados) if (Casa(h, d)) return false;
        return true;
    }
    static readonly string[] Barrados = { "instagram.com", "tiktok.com", "facebook.com", "kwai.com", "netflix.com", "primevideo.com", "disneyplus.com", "max.com", "hbomax.com", "globoplay.globo.com",
        "twitch.tv", "kick.com", "crunchyroll.com", "shopee.com.br", "mercadolivre.com.br", "aliexpress.com", "shein.com", "temu.com", "roblox.com", "store.steampowered.com", "steamcommunity.com",
        "epicgames.com", "bet365.com", "betano.com", "betano.bet.br", "sportingbet.com", "blaze.com", "pixbet.com", "estrelabet.com", "onlyfans.com", "pornhub.com", "xvideos.com" };
    public static bool EhYoutube(Uri u) { var h = u.Host.ToLowerInvariant(); return Casa(h, "youtube.com") || h == "youtu.be"; }
    public static string Video(Uri u)
    {
        if (!EhYoutube(u)) return null;
        Match m = u.Host.ToLowerInvariant() == "youtu.be" ? Regex.Match(u.AbsolutePath, "^/([\\w-]{11})")
            : u.AbsolutePath == "/watch" ? Regex.Match(u.Query, "[?&]v=([\\w-]{11})")
            : Regex.Match(u.AbsolutePath, "^/(?:shorts|live|embed|v)/([\\w-]{11})");
        return m.Success ? m.Groups[1].Value : null;
    }
    public static bool Short(Uri u) { return EhYoutube(u) && u.AbsolutePath.StartsWith("/shorts"); }
    // educativo: categoria Educação ou Ciência e tecnologia, ou vídeo não listado (as aulas dele)
    public static async Task<bool> Educativo(string id)
    {
        bool r; if (videos.TryGetValue(id, out r)) return r;
        try
        {
            using (var w = new WebClient())
            {
                w.Encoding = Encoding.UTF8;
                w.Headers[HttpRequestHeader.UserAgent] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36";
                w.Headers[HttpRequestHeader.AcceptLanguage] = "en-US";
                var t = await w.DownloadStringTaskAsync("https://www.youtube.com/watch?v=" + id);
                var c = Regex.Match(t, "\"category\":\"([^\"]+)\"").Groups[1].Value.Replace("\\u0026", "&");
                if (c == "") return false;
                r = c == "Education" || c == "Science & Technology" || t.Contains("\"isUnlisted\":true");
                videos[id] = r; return r;
            }
        }
        catch { return false; }
    }
}

class Estrela : Control
{
    readonly System.Windows.Forms.Timer t = new System.Windows.Forms.Timer { Interval = 33 };
    float ang;
    public Estrela() { DoubleBuffered = true; SetStyle(ControlStyles.AllPaintingInWmPaint | ControlStyles.UserPaint | ControlStyles.OptimizedDoubleBuffer, true); t.Tick += (s, e) => { ang = (ang + 10) % 360; Invalidate(new Rectangle(0, Height - Tema.P(60), Tema.P(60), Tema.P(60))); }; VisibleChanged += (s, e) => t.Enabled = Visible; }
    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics; g.SmoothingMode = SmoothingMode.AntiAlias;
        g.TranslateTransform(Tema.P(31), Height - Tema.P(31)); g.RotateTransform(ang); float u = Tema.P(30) / 24f; g.ScaleTransform(u, u);
        using (var b = new SolidBrush(Color.FromArgb(0xD9, 0x7A, 0x2B)))
            g.FillPolygon(b, new[] { new PointF(0, -11), new PointF(2.4f, -2.4f), new PointF(11, 0), new PointF(2.4f, 2.4f), new PointF(0, 11), new PointF(-2.4f, 2.4f), new PointF(-11, 0), new PointF(-2.4f, -2.4f) });
    }
    protected override void Dispose(bool d) { if (d) t.Dispose(); base.Dispose(d); }
}

class Aba
{ public bool Digitando; 
    public Janela Dono;   // em que janela a aba está agora
    public DateTime Escondida = DateTime.MaxValue;   // desde quando está fora da tela
    public bool Descartada; public int Rolagem;   // parada há muito tempo: a página saiu da memória e volta quando for mostrada
    public Dictionary<string, object> Guardado;   // o que vai para a próxima sessão
    public string Espera;   // aba reaberta que ainda não carregou: carrega quando for mostrada
    public WebView2 Web = new WebView2 { Dock = DockStyle.Fill, Visible = false, DefaultBackgroundColor = Tema.Fundo };   // antes de carregar fica a cor do site, nunca branco
    public string Nome = "Nova aba";
    public bool Girando;
    public readonly List<DateTime> Quedas = new List<DateTime>();   // a página caiu e está voltando: a estrela fica por cima
    public Image Icone;
}

// ajustes do navegador, guardados em config.json na pasta do programa
static class Conf
{
    public static string Arq;
    public static string Tema = "auto";        // auto, claro, escuro
    public static bool BarraFav = true, SoEstudo = false;
    public static string Busca = "google";     // google, duck, bing
    public static List<string[]> Favs = new List<string[]> {
        new[] { "Itinerário", "https://rebliug.github.io/itinerario-cacd/" }, new[] { "Wikipédia", "https://pt.wikipedia.org/" }, new[] { "Google", "https://www.google.com/" },
        new[] { "YouTube", "https://www.youtube.com/" }, new[] { "Reddit", "https://www.reddit.com/" }, new[] { "Gran", "https://www.grancursosonline.com.br/" },
        new[] { "Instituto Diplomacia", "https://www.institutodiplomacia.com.br/" }, new[] { "Legislação", "https://www4.planalto.gov.br/legislacao/" },
        new[] { "Qconcursos", "https://www.qconcursos.com/" }, new[] { "DeepL", "https://www.deepl.com/translator" } };
    public static void Le(string pasta)
    {
        Arq = Path.Combine(pasta, "config.json");
        try
        {
            var d = new JavaScriptSerializer().Deserialize<Dictionary<string, object>>(File.ReadAllText(Arq));
            if (d.ContainsKey("tema")) Tema = Convert.ToString(d["tema"]);
            if (d.ContainsKey("barraFav")) BarraFav = Equals(d["barraFav"], true);
            if (d.ContainsKey("soEstudo")) SoEstudo = Equals(d["soEstudo"], true);
            if (d.ContainsKey("busca")) Busca = Convert.ToString(d["busca"]);
            if (d.ContainsKey("favs") && d["favs"] is System.Collections.ArrayList)
            {
                var L = new List<string[]>();
                foreach (var x in (System.Collections.ArrayList)d["favs"]) { var a = x as System.Collections.ArrayList; if (a != null && a.Count == 2) L.Add(new[] { Convert.ToString(a[0]), Convert.ToString(a[1]) }); }
                Favs = L;
            }
        }
        catch { }
    }
    public static void Grava()
    {
        try
        {
            var t = new JavaScriptSerializer().Serialize(new Dictionary<string, object> { { "tema", Tema }, { "barraFav", BarraFav }, { "soEstudo", SoEstudo }, { "busca", Busca }, { "favs", Favs } });
            File.WriteAllText(Arq + ".tmp", t); File.Copy(Arq + ".tmp", Arq, true); File.Delete(Arq + ".tmp");
        }
        catch { }
    }
    public static string Pesquisa(string q)
    {
        var e = Uri.EscapeDataString(q);
        return Busca == "duck" ? "https://duckduckgo.com/?kp=1&q=" + e : Busca == "bing" ? "https://www.bing.com/search?adlt=strict&q=" + e : "https://www.google.com/search?safe=active&q=" + e;
    }
}

static class Tema
{
    public static float E = 1f;
    public static bool Escuro;
    public static int P(float v) { return (int)Math.Round(v * E); }
    // escuro quando o Windows está no modo escuro (dos apps ou do sistema, como a barra de tarefas)
    public static bool LeEscuro()
    {
        if (Conf.Tema == "claro") return false;
        if (Conf.Tema == "escuro") return true;
        try
        {
            using (var k = Registry.CurrentUser.OpenSubKey("Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize"))
                return k != null && (Equals(k.GetValue("AppsUseLightTheme"), 0) || Equals(k.GetValue("SystemUsesLightTheme"), 0));
        }
        catch { return false; }
    }
    static Color C(int claro, int escuro) { return Color.FromArgb(unchecked((int)0xFF000000) | (Escuro ? escuro : claro)); }
    public static Color Fundo { get { return C(0xECEEED, 0x0A161A); } }   // o --bg do site
    public static Color Tira { get { return C(0xDEE1E6, 0x1F2020); } }
    public static Color Barra { get { return C(0xF7F8FA, 0x35363A); } }
    public static Color Campo { get { return C(0xFFFFFF, 0x202124); } }
    public static Color Borda { get { return C(0xD5D8DD, 0x4A4B4F); } }
    public static Color Texto { get { return C(0x1B1B1F, 0xEDEDF0); } }
    public static Color Fraco { get { return C(0x5F6368, 0xA9ABB0); } }
    public static Color Sobre { get { return C(0xC9CDD4, 0x45464A); } }
    public static Color SobreBarra { get { return C(0xE4E6EA, 0x47484C); } }
    public static GraphicsPath Redondo(RectangleF r, float raio)
    {
        var p = new GraphicsPath(); float d = raio * 2;
        p.AddArc(r.X, r.Y, d, d, 180, 90); p.AddArc(r.Right - d, r.Y, d, d, 270, 90);
        p.AddArc(r.Right - d, r.Bottom - d, d, d, 0, 90); p.AddArc(r.X, r.Bottom - d, d, d, 90, 90);
        p.CloseFigure(); return p;
    }
    // desenhos próprios, feitos com linhas
    public static void Desenho(Graphics g, string qual, float cx, float cy, Color cor)
    {
        float u = E;
        using (var p = new Pen(cor, 1.5f * u) { StartCap = LineCap.Round, EndCap = LineCap.Round, LineJoin = LineJoin.Round })
        {
            Func<float, float, PointF> q = (x, y) => new PointF(cx + x * u, cy + y * u);
            if (qual == "volta") { g.DrawLine(p, q(-7, 0), q(7, 0)); g.DrawLines(p, new[] { q(-1, -6), q(-7, 0), q(-1, 6) }); }
            else if (qual == "avanca") { g.DrawLine(p, q(-7, 0), q(7, 0)); g.DrawLines(p, new[] { q(1, -6), q(7, 0), q(1, 6) }); }
            else if (qual == "recarrega") { g.DrawArc(p, cx - 6.5f * u, cy - 6.5f * u, 13 * u, 13 * u, 0, 318); g.DrawLines(p, new[] { q(5, -8.2f), q(5, -4), q(0.8f, -4) }); }
            else if (qual == "casa") { g.DrawLines(p, new[] { q(-7.5f, -0.5f), q(0, -7), q(7.5f, -0.5f) }); g.DrawLines(p, new[] { q(-5, -2), q(-5, 7), q(5, 7), q(5, -2) }); }
            else if (qual == "peca") g.DrawLines(p, new[] { q(-7, -4), q(-2.5f, -4), q(-2.5f, -7), q(1.5f, -7), q(1.5f, -4), q(5, -4), q(5, -0.5f), q(8, -0.5f), q(8, 3.5f), q(5, 3.5f), q(5, 7), q(-7, 7), q(-7, -4) });
            else if (qual == "mais") { g.DrawLine(p, q(-5.5f, 0), q(5.5f, 0)); g.DrawLine(p, q(0, -5.5f), q(0, 5.5f)); }
            else if (qual == "x") { g.DrawLine(p, q(-4, -4), q(4, 4)); g.DrawLine(p, q(4, -4), q(-4, 4)); }
            else if (qual == "min") g.DrawLine(p, q(-5, 0), q(5, 0));
            else if (qual == "max") g.DrawRectangle(p, cx - 4.5f * u, cy - 4.5f * u, 9 * u, 9 * u);
            else if (qual == "rest") { g.DrawRectangle(p, cx - 4.5f * u, cy - 2.5f * u, 7 * u, 7 * u); g.DrawLines(p, new[] { q(-2, -2.5f), q(-2, -5), q(5, -5), q(5, 2), q(2.5f, 2) }); }
            else if (qual == "cadeado") { g.DrawRectangle(p, cx - 4.5f * u, cy - 1 * u, 9 * u, 7 * u); g.DrawArc(p, cx - 3 * u, cy - 6 * u, 6 * u, 8 * u, 180, 180); }
            else if (qual == "menu") { using (var b = new SolidBrush(cor)) foreach (var y in new[] { -5.5f, 0, 5.5f }) g.FillEllipse(b, cx - 1.6f * u, cy + (y - 1.6f) * u, 3.2f * u, 3.2f * u); }
            else if (qual == "estrela" || qual == "estrela1") { var pt = new PointF[10]; for (int i = 0; i < 10; i++) { double a = -Math.PI / 2 + i * Math.PI / 5; float r = (i % 2 == 0 ? 7.5f : 3.2f) * u; pt[i] = new PointF(cx + (float)Math.Cos(a) * r, cy + (float)Math.Sin(a) * r); } if (qual == "estrela1") using (var b = new SolidBrush(Color.FromArgb(0xE8, 0xB0, 0x1E))) g.FillPolygon(b, pt); else g.DrawPolygon(p, pt); }
            else if (qual == "lupa") { g.DrawEllipse(p, cx - 5 * u, cy - 5 * u, 8 * u, 8 * u); g.DrawLine(p, q(2, 2), q(5.5f, 5.5f)); }
        }
    }
}

// a faixa do alto: abas, botão de nova aba e os três botões da janela
class Tira : Control
{
    public Janela J;
    string sobre = "";
    public Tira() { SetStyle(ControlStyles.OptimizedDoubleBuffer | ControlStyles.AllPaintingInWmPaint | ControlStyles.UserPaint | ControlStyles.ResizeRedraw, true); Dock = DockStyle.Top; AllowDrop = true; }
    // texto selecionado arrastado para a barra de abas: pesquisa no Google numa aba nova
    public static string TextoDe(IDataObject d) { try { return d == null ? null : (d.GetData(DataFormats.UnicodeText) ?? d.GetData(DataFormats.Text)) as string; } catch { return null; } }
    protected override void OnDragEnter(DragEventArgs e) { e.Effect = string.IsNullOrWhiteSpace(TextoDe(e.Data)) ? DragDropEffects.None : DragDropEffects.Copy; }
    protected override void OnDragOver(DragEventArgs e) { OnDragEnter(e); }
    protected override void OnDragDrop(DragEventArgs e) { J.PesquisaNova(TextoDe(e.Data)); }
    [DllImport("user32.dll")] static extern bool ReleaseCapture();
    [DllImport("user32.dll")] static extern IntPtr SendMessage(IntPtr h, int m, IntPtr w, IntPtr l);
    int Largura() { int n = Math.Max(1, J.Abas.Count); return Math.Max(Tema.P(48), Math.Min(Tema.P(240), (Width - Tema.P(46 * 3 + 48 + 30)) / n)); }
    Rectangle Caixa(int i) { return new Rectangle(Tema.P(8) + i * Largura(), Tema.P(7), Largura(), Height - Tema.P(7)); }
    Rectangle Fechar(int i) { var r = Caixa(i); int t = Tema.P(20); return new Rectangle(r.Right - t - Tema.P(8), r.Y + (r.Height - t) / 2, t, t); }
    Rectangle Mais() { int t = Tema.P(28); return new Rectangle(Tema.P(14) + J.Abas.Count * Largura(), Tema.P(7) + (Height - Tema.P(7) - t) / 2, t, t); }
    Rectangle Janelinha(int i) { int w = Tema.P(46); return new Rectangle(Width - w * (3 - i), 0, w, Tema.P(32)); }
    bool TemX(int i) { return J.Abas[i] == J.Atual || Largura() > Tema.P(90); }
    string Onde(Point p)
    {
        for (int i = 0; i < 3; i++) if (Janelinha(i).Contains(p)) return "j" + i;
        // o desenho continua o mesmo, mas o clique vale até o topo da tela; fora do maximizado sobra um fio para redimensionar
        if (J.WindowState != FormWindowState.Maximized && p.Y < Tema.P(4)) return "";
        for (int i = 0; i < J.Abas.Count; i++) { var r = Caixa(i); if (new Rectangle(r.X, 0, r.Width, Height).Contains(p)) return (TemX(i) && Fechar(i).Contains(p) ? "x" : "a") + i; }
        var m = Mais();
        return new Rectangle(m.X, 0, m.Width, Height).Contains(p) ? "mais" : "";
    }
    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics; g.SmoothingMode = SmoothingMode.AntiAlias;
        g.Clear(Janela.DeTeste ? Color.FromArgb(122, 200, 245) : Tema.Tira);
        float raio = Tema.P(8);
        for (int i = 0; i < J.Abas.Count; i++)
        {
            var a = J.Abas[i]; var r = Caixa(i); bool ativa = a == J.Atual, em = sobre == "a" + i || sobre == "x" + i;
            if (ativa)
            {
                // cantos redondos em cima e a curva que liga a aba à barra de baixo
                using (var p = new GraphicsPath())
                {
                    float d = raio * 2;
                    p.AddArc(r.X - d, r.Bottom - d, d, d, 90, -90);
                    p.AddArc(r.X, r.Y, d, d, 180, 90);
                    p.AddArc(r.Right - d, r.Y, d, d, 270, 90);
                    p.AddArc(r.Right, r.Bottom - d, d, d, 180, -90);
                    p.CloseFigure();
                    using (var b = new SolidBrush(Tema.Barra)) g.FillPath(b, p);
                }
            }
            else if (em) using (var p = Tema.Redondo(new RectangleF(r.X + Tema.P(2), r.Y + Tema.P(2), r.Width - Tema.P(4), r.Height - Tema.P(6)), raio)) using (var b = new SolidBrush(Tema.Sobre)) g.FillPath(b, p);
            if (!ativa && !em && i + 1 < J.Abas.Count && J.Abas[i + 1] != J.Atual)
                using (var p = new Pen(Tema.Borda, 1.5f * Tema.E)) g.DrawLine(p, r.Right, r.Y + Tema.P(9), r.Right, r.Bottom - Tema.P(9));
            int lado = Tema.P(16), meio = r.Y + (r.Height - lado) / 2, x = r.X + Tema.P(10);
            if (a.Icone != null) g.DrawImage(a.Icone, x, meio, lado, lado);
            else using (var p = new Pen(Tema.Fraco, 1.4f * Tema.E)) g.DrawEllipse(p, x + 2, meio + 2, lado - 4, lado - 4);
            int fim = (TemX(i) ? Fechar(i).X : r.Right) - Tema.P(4), ini = x + lado + Tema.P(8);
            if (fim - ini > Tema.P(12)) TextRenderer.DrawText(g, a.Nome, Font, new Rectangle(ini, r.Y, fim - ini, r.Height), ativa ? Tema.Texto : Tema.Fraco, TextFormatFlags.VerticalCenter | TextFormatFlags.EndEllipsis | TextFormatFlags.NoPrefix);
            if (TemX(i))
            {
                var f = Fechar(i);
                if (sobre == "x" + i) using (var b = new SolidBrush(Tema.SobreBarra)) g.FillEllipse(b, f);
                Tema.Desenho(g, "x", f.X + f.Width / 2f, f.Y + f.Height / 2f, Tema.Fraco);
            }
        }
        var m = Mais();
        if (sobre == "mais") using (var b = new SolidBrush(Tema.Sobre)) g.FillEllipse(b, m);
        Tema.Desenho(g, "mais", m.X + m.Width / 2f, m.Y + m.Height / 2f, Tema.Texto);
        string[] nomes = { "min", J.WindowState == FormWindowState.Maximized ? "rest" : "max", "x" };
        for (int i = 0; i < 3; i++)
        {
            var r = Janelinha(i); bool em = sobre == "j" + i;
            if (em) using (var b = new SolidBrush(i == 2 ? Color.FromArgb(232, 17, 35) : Tema.Sobre)) g.FillRectangle(b, r);
            Tema.Desenho(g, nomes[i], r.X + r.Width / 2f, r.Y + r.Height / 2f, em && i == 2 ? Color.White : Tema.Texto);
        }
    }
    Aba pega; Point partida; bool puxando;
    public int Posicao(Point naTela) { return Math.Max(0, Math.Min(J.Abas.Count, (PointToClient(naTela).X - Tema.P(8)) / Largura())); }
    public Rectangle NaTela() { return RectangleToScreen(ClientRectangle); }
    protected override void OnMouseMove(MouseEventArgs e)
    {
        if (pega != null && e.Button == MouseButtons.Left)
        {
            if (!puxando && (Math.Abs(e.X - partida.X) > Tema.P(8) || Math.Abs(e.Y - partida.Y) > Tema.P(8))) puxando = true;
            if (puxando)
            {
                bool dentro = e.Y > -Tema.P(20) && e.Y < Height + Tema.P(20) && e.X >= 0 && e.X < Width;
                if (dentro) J.Ordena(pega, Math.Max(0, Math.Min(J.Abas.Count - 1, (e.X - Tema.P(8)) / Largura())));
                Cursor = dentro ? Cursors.Default : Cursors.SizeAll;
                return;
            }
        }
        var o = Onde(e.Location); if (o != sobre) { sobre = o; Invalidate(); }
    }
    protected override void OnMouseLeave(EventArgs e) { sobre = ""; Invalidate(); }
    protected override void OnMouseDown(MouseEventArgs e)
    {
        var o = Onde(e.Location);
        if (e.Button != MouseButtons.Left) return;
        if (o.StartsWith("a")) { pega = J.Abas[int.Parse(o.Substring(1))]; partida = e.Location; puxando = false; J.Mostra(pega); }
        else if (o == "")
        {
            if (e.Clicks == 2) { J.Alterna(); return; }
            bool alto = e.Y < Tema.P(5) && J.WindowState != FormWindowState.Maximized;
            ReleaseCapture(); SendMessage(J.Handle, 0xA1, (IntPtr)(alto ? 12 : 2), IntPtr.Zero); // arrasta a janela
        }
    }
    protected override async void OnMouseUp(MouseEventArgs e)
    {
        var solta = pega; bool foi = puxando;
        if (e.Button == MouseButtons.Left) { pega = null; puxando = false; Cursor = Cursors.Default; }
        if (foi && e.Button == MouseButtons.Left) { if (J.Abas.Contains(solta)) J.LargaAba(solta, Cursor.Position); return; }
        var o = Onde(e.Location);
        if (e.Button == MouseButtons.Middle && (o.StartsWith("a") || o.StartsWith("x"))) { J.Fecha(J.Abas[int.Parse(o.Substring(1))]); return; }
        if (e.Button != MouseButtons.Left) return;
        if (o.StartsWith("x")) J.Fecha(J.Abas[int.Parse(o.Substring(1))]);
        else if (o == "mais") await J.Abrir(Regras.Site, true);
        else if (o == "j0") J.WindowState = FormWindowState.Minimized;
        else if (o == "j1") J.Alterna();
        else if (o == "j2") J.Close();
    }
}

class Redondo : Control
{
    string qual; bool sobre;
    public void Troca(string q) { if (q != qual) { qual = q; Invalidate(); } }
    public Redondo(string qual, string nome, Action a)
    {
        this.qual = qual; AccessibleName = nome; Cursor = Cursors.Default;
        SetStyle(ControlStyles.OptimizedDoubleBuffer | ControlStyles.AllPaintingInWmPaint | ControlStyles.UserPaint, true);
        Size = new Size(Tema.P(34), Tema.P(34)); Click += (s, e) => a();
    }
    protected override void OnMouseEnter(EventArgs e) { sobre = true; Invalidate(); }
    protected override void OnMouseLeave(EventArgs e) { sobre = false; Invalidate(); }
    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics; g.SmoothingMode = SmoothingMode.AntiAlias; g.Clear(Tema.Barra);
        if (sobre) using (var p = Tema.Redondo(new RectangleF(1, 1, Width - 2, Height - 2), Tema.P(6))) using (var b = new SolidBrush(Tema.SobreBarra)) g.FillPath(b, p);
        Tema.Desenho(g, qual, Width / 2f, Height / 2f, Tema.Texto);
    }
}

class Pilula : Panel
{
    public readonly TextBox Texto = new TextBox { BorderStyle = BorderStyle.None };
    public Pilula()
    {
        SetStyle(ControlStyles.OptimizedDoubleBuffer | ControlStyles.AllPaintingInWmPaint | ControlStyles.UserPaint | ControlStyles.ResizeRedraw, true);
        Texto.Font = new Font("Segoe UI", 10.5f); Texto.BackColor = Tema.Campo; Texto.ForeColor = Tema.Texto;
        Controls.Add(Texto); Cursor = Cursors.IBeam;
        Click += (s, e) => { Texto.Focus(); Texto.SelectAll(); };
        Texto.Enter += (s, e) => { Invalidate(); BeginInvoke((Action)Texto.SelectAll); };
        Texto.Leave += (s, e) => Invalidate();
        Texto.TextChanged += (s, e) => Invalidate();
    }
    protected override void OnLayout(LayoutEventArgs e) { Texto.SetBounds(Tema.P(36), (Height - Texto.PreferredHeight) / 2, Width - Tema.P(52), Texto.PreferredHeight); }
    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics; g.SmoothingMode = SmoothingMode.AntiAlias; g.Clear(Tema.Barra);
        var r = new RectangleF(1, 1, Width - 3, Height - 3);
        using (var p = Tema.Redondo(r, r.Height / 2))
        {
            using (var b = new SolidBrush(Tema.Campo)) g.FillPath(b, p);
            using (var c = new Pen(Texto.Focused ? Color.FromArgb(0, 103, 192) : Tema.Borda, Texto.Focused ? 2f : 1f)) g.DrawPath(c, p);
        }
        Tema.Desenho(g, Texto.Text.StartsWith("https://") ? "cadeado" : "lupa", Tema.P(20), Height / 2f, Tema.Fraco);
    }
}

class Janela : Form
{
    public static readonly bool DeTeste = Path.GetFileName(Application.ExecutablePath).IndexOf("TESTE", StringComparison.OrdinalIgnoreCase) >= 0;
    const string Nova = "about:blank";
    public readonly List<Aba> Abas = new List<Aba>();
    public Aba Atual;
    public static readonly List<Janela> Todas = new List<Janela>();   // a primeira guarda a sessão e cuida da atualização
    readonly Janela origem; readonly Aba trazida;
    readonly Tira tira = new Tira();
    readonly Panel palco = new Panel { Dock = DockStyle.Fill }, topo = new Panel { Dock = DockStyle.Top };
    readonly Pilula campo = new Pilula();
    readonly string pasta, inicio;
    CoreWebView2Environment amb;
    bool cheia; FormWindowState antes;

    [StructLayout(LayoutKind.Sequential)] struct R { public int L, T, D, B; }
    [DllImport("user32.dll")] static extern bool IsZoomed(IntPtr h);
    [DllImport("user32.dll")] static extern int GetSystemMetrics(int i);
    [DllImport("dwmapi.dll")] static extern int DwmSetWindowAttribute(IntPtr h, int a, ref int v, int t);

    public Janela(string pasta, string inicio, Janela origem = null, Aba trazida = null)
    {
        this.pasta = pasta; this.inicio = inicio; this.origem = origem; this.trazida = trazida;
        Todas.Add(this);
        FormClosed += (s, e) => { Todas.Remove(this); pausa.Stop(); if (Todas.Count == 0) { try { if (bandeja != null) bandeja.Dispose(); } catch { } Application.ExitThread(); } };
        using (var g = CreateGraphics()) Tema.E = g.DpiX / 96f;
        Tema.Escuro = Tema.LeEscuro();
        if (!seguindoTema)
        {
            seguindoTema = true;
            // trocou o modo claro/escuro do Windows: a barra de cima muda na hora, sem reabrir
            try
            {
                SystemEvents.UserPreferenceChanged += (s, e) =>
                {
                    bool n = Tema.LeEscuro(); if (n == Tema.Escuro) return; Tema.Escuro = n;
                    foreach (var j in Todas.ToArray()) if (j.IsHandleCreated && !j.IsDisposed) j.BeginInvoke((Action)j.AplicaTema);
                };
            }
            catch { }
        }
        Text = "Itinerário"; Width = Tema.P(1200); Height = Tema.P(800); WindowState = FormWindowState.Maximized; KeyPreview = true;
        BackColor = Tema.Tira; Font = new Font("Segoe UI", 9f);
        try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }
        tira.J = this; tira.Height = Tema.P(42); tira.Font = Font;
        topo.Height = Tema.P(44); topo.BackColor = Tema.Barra;
        var botoes = new[] {
            new Redondo("volta", "Voltar", () => { if (Atual != null && Atual.Web.CanGoBack) Atual.Web.GoBack(); }),
            new Redondo("avanca", "Avançar", () => { if (Atual != null && Atual.Web.CanGoForward) Atual.Web.GoForward(); }),
            new Redondo("recarrega", "Recarregar", () => { if (Atual != null && Atual.Web.CoreWebView2 != null) { var w = Atual.Web; if (w.CoreWebView2.Source.StartsWith(Regras.Site)) { var t = w.CoreWebView2.ExecuteScriptAsync("window.__recarrega?__recarrega():location.reload()"); Task.WhenAny(t, Task.Delay(1500)).ContinueWith(x => { if (x.Result != t) try { BeginInvoke((Action)(() => { try { if (!w.IsDisposed) w.Reload(); } catch { } })); } catch { } }); } else w.Reload(); } }),
            new Redondo("casa", "Itinerário", () => Vai(Regras.Site)) };
        for (int i = 0; i < botoes.Length; i++) { botoes[i].Location = new Point(Tema.P(8 + i * 38), Tema.P(5)); topo.Controls.Add(botoes[i]); }
        topo.Controls.Add(campo);
        // a barra de endereço fica sempre na tela, como num navegador: digita um site ou o que quer pesquisar
        campo.Texto.KeyDown += (s, e) =>
        {
            if (e.KeyCode == Keys.Enter) { e.SuppressKeyPress = true; if (e.Alt) PesquisaNova(campo.Texto.Text); else Digitado(campo.Texto.Text.Trim()); }
            else if (e.KeyCode == Keys.Escape) { e.SuppressKeyPress = true; Atual.Digitando = false; Endereco(Atual); Atual.Web.Focus(); }
            else if (e.Control && e.KeyCode == Keys.Back) { e.SuppressKeyPress = true; ApagaPalavra(campo.Texto); }
        };
        var peca = new Redondo("peca", "Extensões", () => { });
        peca.Click += async (s, e) => await MenuExtensoes(peca);
        topo.Controls.Add(peca);
        favBt = new Redondo("estrela", "Favoritar esta página (Ctrl+D)", () => Favorita());
        topo.Controls.Add(favBt);
        var menu = new Redondo("menu", "Configurações", () => { });
        menu.Click += (s, e) => Menu(menu);
        topo.Controls.Add(menu);
        zoom.Font = new Font("Segoe UI", 9.5f); zoom.ForeColor = Tema.Texto; zoom.BackColor = Tema.Campo; zoom.Cursor = Cursors.Hand;
        zoom.TextAlign = ContentAlignment.MiddleCenter; zoom.Visible = false;
        zoom.Click += (s, e) => { if (Atual != null) Atual.Web.ZoomFactor = 1; };
        some.Tick += (s, e) => { some.Stop(); zoom.Visible = mostraZoom = false; topo.PerformLayout(); };
        topo.Controls.Add(zoom);
        topo.Layout += (s, e) =>
        {
            menu.Location = new Point(topo.Width - Tema.P(42), Tema.P(5));
            peca.Location = new Point(topo.Width - Tema.P(80), Tema.P(5));
            zoom.SetBounds(topo.Width - Tema.P(152), Tema.P(8), Tema.P(66), Tema.P(28));
            int fimCampo = topo.Width - Tema.P(124) - (mostraZoom ? Tema.P(72) : 0);
            favBt.Location = new Point(fimCampo + Tema.P(4), Tema.P(5));
            campo.SetBounds(Tema.P(166), Tema.P(5), fimCampo - Tema.P(166), Tema.P(34));
        };
        favs.Height = Tema.P(30); favs.BackColor = Tema.Barra; favs.Visible = Conf.BarraFav; MontaFavs();
        Controls.Add(palco); Controls.Add(favs); Controls.Add(topo); Controls.Add(tira);
        palco.Resize += (s, e) => { if (WindowState != FormWindowState.Minimized) foreach (Control x in palco.Controls) if (!x.Visible) x.Bounds = palco.ClientRectangle; };
        KeyDown += Atalho;
        Resize += (s, e) => tira.Invalidate();
        Load += async (s, e) => { if (trazida == null) await Liga(); else { amb = origem.amb; Recebe(trazida, 0); Ligado(); } };
    }
    public async Task<string> LarguraReserva() { return reserva == null || reserva.Web.CoreWebView2 == null ? "sem reserva" : await reserva.Web.CoreWebView2.ExecuteScriptAsync("innerWidth+'x'+innerHeight"); }
    public Rectangle FaixaNaTela() { return tira.NaTela(); }
    void Ligado()
    {
        Programa.Abriu();
        if (Todas.Count > 0 && Todas[0] == this && !DeTeste) { var t = new System.Threading.Thread(() => { System.Threading.Thread.Sleep(15000); AtualizaHD(); }) { IsBackground = true }; t.Start(); }
        pausa.Tick += async (s, e) => { if (Todas[0] == this) await Salva(); await Economiza(); if (Todas.Count > 0 && Todas[0] == this) await Reabre(); };
        pausa.Start();
        if (!contando) { contando = true; conta.Tick += (s, e) => Conta(); conta.Start(); if (!DeTeste) { vigia.Tick += (s, e) => Vigia(); vigia.Start(); OuveExtensao(); } }
    }
    public void Ordena(Aba a, int i)
    {
        if (Abas.IndexOf(a) == i || !Abas.Remove(a)) return;
        Abas.Insert(i, a); tira.Invalidate();
    }
    // a aba muda de janela sem recarregar: a página continua como estava
    void Recebe(Aba a, int onde)
    {
        var de = a.Dono;
        if (de == this) return;
        palco.Controls.Add(a.Web);
        int i = de.Abas.IndexOf(a); de.Abas.Remove(a); a.Dono = this;
        Abas.Insert(Math.Max(0, Math.Min(Abas.Count, onde)), a);
        Mostra(a);
        if (de.Atual == a)
        {
            de.Atual = null;
            if (de.Abas.Count > 0) de.Mostra(de.Abas[Math.Min(i, de.Abas.Count - 1)]);
        }
        de.tira.Invalidate();
        if (de.Abas.Count == 0) de.Close();
    }
    // soltou a aba: em outra janela ela entra; fora das abas vira uma janela só dela
    public void LargaAba(Aba a, Point p)
    {
        if (tira.NaTela().Contains(p)) return;
        foreach (var j in Todas)
            if (j != this && j.WindowState != FormWindowState.Minimized && j.tira.NaTela().Contains(p)) { j.Recebe(a, j.tira.Posicao(p)); j.Activate(); return; }
        var area = Screen.FromPoint(p).WorkingArea;
        var onde = new Point(Math.Max(area.Left, Math.Min(p.X - Tema.P(130), area.Right - Tema.P(400))), Math.Max(area.Top, Math.Min(p.Y - Tema.P(20), area.Bottom - Tema.P(300))));
        if (Abas.Count == 1) { if (WindowState == FormWindowState.Maximized) WindowState = FormWindowState.Normal; Location = onde; return; }
        var nova = new Janela(pasta, inicio, this, a);
        nova.StartPosition = FormStartPosition.Manual; nova.WindowState = FormWindowState.Normal;
        nova.Size = new Size(Math.Min(Tema.P(1000), area.Width), Math.Min(Tema.P(700), area.Height));
        nova.Location = onde; nova.Show(); nova.Activate();
    }
    // tira a barra de título do Windows: as abas ficam no lugar dela, mantendo bordas, encaixe e sombra
    protected override void WndProc(ref Message m)
    {
        if (m.Msg == 0x83 && m.WParam != IntPtr.Zero && !cheia)
        {
            var antigo = (R)Marshal.PtrToStructure(m.LParam, typeof(R));
            base.WndProc(ref m);
            var r = (R)Marshal.PtrToStructure(m.LParam, typeof(R));
            r.T = antigo.T + (IsZoomed(Handle) ? GetSystemMetrics(33) + GetSystemMetrics(92) : 0);
            Marshal.StructureToPtr(r, m.LParam, false);
            return;
        }
        base.WndProc(ref m);
    }
    protected override void OnHandleCreated(EventArgs e)
    {
        base.OnHandleCreated(e);
        int v = Tema.Escuro ? 1 : 0;
        try { DwmSetWindowAttribute(Handle, 20, ref v, 4); } catch { }
    }
    public void Alterna() { WindowState = WindowState == FormWindowState.Maximized ? FormWindowState.Normal : FormWindowState.Maximized; }
    void TelaCheia(bool sim)
    {
        if (sim == cheia || (!sim && cheiaF11)) return;
        cheia = sim; topo.Visible = tira.Visible = !sim;
        if (sim) { antes = WindowState; WindowState = FormWindowState.Normal; FormBorderStyle = FormBorderStyle.None; WindowState = FormWindowState.Maximized; }
        else { WindowState = FormWindowState.Normal; FormBorderStyle = FormBorderStyle.Sizable; WindowState = antes; }
    }
    bool cheiaF11;
    async void Atalho(object s, KeyEventArgs e)
    {
        // F11: tela cheia do programa inteiro, e de novo para voltar
        if (e.KeyCode == Keys.F11) { e.Handled = true; e.SuppressKeyPress = true; cheiaF11 = !cheiaF11; TelaCheia(cheiaF11); return; }
        if (e.Alt && !e.Control && e.KeyCode == Keys.D) { e.Handled = true; e.SuppressKeyPress = true; campo.Texto.Focus(); campo.Texto.SelectAll(); return; }
        if (!e.Control) return;
        var k = e.KeyCode;
        if (k >= Keys.D1 && k <= Keys.D9 && !e.Shift) { e.Handled = true; e.SuppressKeyPress = true; if (Abas.Count > 0) Mostra(k == Keys.D9 ? Abas[Abas.Count - 1] : Abas[Math.Min(Abas.Count - 1, k - Keys.D1)]); return; }
        if (k == Keys.D && !e.Shift) { e.Handled = true; e.SuppressKeyPress = true; Favorita(); return; }
        if (k == Keys.B && e.Shift) { e.Handled = true; e.SuppressKeyPress = true; Conf.BarraFav = !Conf.BarraFav; Conf.Grava(); foreach (var j in Todas) j.favs.Visible = Conf.BarraFav; return; }
        if (k == Keys.T && e.Shift) { e.Handled = true; e.SuppressKeyPress = true; await Reabre1(); return; }
        if (k == Keys.P && !e.Shift) { e.Handled = true; e.SuppressKeyPress = true; try { Atual.Web.CoreWebView2.ShowPrintUI(); } catch { } return; }
        if (k != Keys.T && k != Keys.W && k != Keys.Tab && k != Keys.L && k != Keys.K && k != Keys.E) return;
        e.Handled = true; e.SuppressKeyPress = true;
        if (k == Keys.T) await Abrir(Regras.Site, true);
        else if (k == Keys.W) Fecha(Atual);
        else if (k == Keys.L || k == Keys.K || k == Keys.E) { campo.Texto.Focus(); campo.Texto.SelectAll(); }
        else if (Abas.Count > 1) Mostra(Abas[(Abas.IndexOf(Atual) + (e.Shift ? Abas.Count - 1 : 1)) % Abas.Count]);
    }
    static bool seguindoTema;
    public void AplicaTema()
    {
        BackColor = Tema.Tira; topo.BackColor = Tema.Barra; favs.BackColor = Tema.Barra;
        campo.Texto.BackColor = Tema.Campo; campo.Texto.ForeColor = Tema.Texto;
        zoom.ForeColor = Tema.Texto; zoom.BackColor = Tema.Campo;
        int v = Tema.Escuro ? 1 : 0;
        try { DwmSetWindowAttribute(Handle, 20, ref v, 4); } catch { }
        Invalidate(true);
    }
    static string ParaUrl(string t)
    {
        t = t.Trim();
        Uri u; if (!t.Contains(" ") && Uri.TryCreate(t, UriKind.Absolute, out u) && (u.Scheme == "http" || u.Scheme == "https")) return t;
        return !t.Contains(" ") && t.Contains(".") ? "https://" + t : Conf.Pesquisa(t);
    }
    void Digitado(string t)
    {
        if (t.Trim() == "") return;
        Vai(ParaUrl(t));
    }
    public async void PesquisaNova(string t)
    {
        t = Regex.Replace(t ?? "", "\\s+", " ").Trim();
        if (t == "") return;
        if (t.Length > 300) t = t.Substring(0, char.IsHighSurrogate(t[299]) ? 299 : 300);
        try { await Abrir(ParaUrl(t)); } catch { }
    }
    void Vai(string u) { try { Atual.Digitando = false; Atual.Web.CoreWebView2.Navigate(u); Atual.Web.Focus(); } catch { } }
    // ---------- favoritos, configurações e atalhos de navegador (31/12) ----------
    readonly FlowLayoutPanel favs = new FlowLayoutPanel { Dock = DockStyle.Top, WrapContents = false, AutoScroll = false, Padding = new Padding(6, 2, 6, 2) };
    Redondo favBt;
    readonly Stack<string> fechadas = new Stack<string>();
    void MontaFavs()
    {
        favs.SuspendLayout(); favs.Controls.Clear();
        foreach (var f in Conf.Favs.ToArray())
        {
            var b = new Label { Text = f[0], AutoSize = true, Padding = new Padding(8, 4, 8, 4), Margin = new Padding(0, 0, 2, 0), ForeColor = Tema.Texto, Cursor = Cursors.Hand, Font = new Font("Segoe UI", 9f) };
            var url = f[1];
            b.MouseEnter += (s, e) => b.BackColor = Tema.SobreBarra; b.MouseLeave += (s, e) => b.BackColor = Color.Transparent;
            b.MouseUp += async (s, e) => { if (e.Button == MouseButtons.Middle || (e.Button == MouseButtons.Left && ModifierKeys.HasFlag(Keys.Control))) await Abrir(url); else if (e.Button == MouseButtons.Left) Vai(url); };
            var m = new ContextMenuStrip(); m.Items.Add("Abrir em nova aba", null, async (s, e) => await Abrir(url)); m.Items.Add("Remover dos favoritos", null, (s, e) => { Conf.Favs.RemoveAll(x => x[1] == url); Conf.Grava(); foreach (var j in Todas) j.MontaFavs(); MarcaFav(); });
            b.ContextMenuStrip = m;
            favs.Controls.Add(b);
        }
        favs.ResumeLayout();
    }
    void MarcaFav() { try { var u = Atual == null || Atual.Web.CoreWebView2 == null ? "" : Atual.Web.CoreWebView2.Source; favBt.Troca(Conf.Favs.Any(x => x[1] == u) ? "estrela1" : "estrela"); } catch { } }
    void Favorita()
    {
        if (Atual == null || Atual.Web.CoreWebView2 == null) return;
        var u = Atual.Web.CoreWebView2.Source; if (!u.StartsWith("http")) return;
        if (Conf.Favs.Any(x => x[1] == u)) Conf.Favs.RemoveAll(x => x[1] == u);
        else { var n = Atual.Nome ?? u; if (n.Length > 28) n = n.Substring(0, 27) + "…"; Conf.Favs.Add(new[] { n, u }); }
        Conf.Grava(); foreach (var j in Todas) j.MontaFavs(); MarcaFav();
    }
    void Menu(Control onde)
    {
        var m = new ContextMenuStrip { Font = new Font("Segoe UI", 10f), ShowCheckMargin = true };
        Func<string, Keys, EventHandler, ToolStripMenuItem> it = (t, k, f) => { var x = new ToolStripMenuItem(t, null, f); if (k != Keys.None) x.ShortcutKeys = k; return x; };
        m.Items.Add(it("Nova aba", Keys.Control | Keys.T, async (s, e) => await Abrir(Regras.Site, true)));
        m.Items.Add(it("Reabrir aba fechada", Keys.Control | Keys.Shift | Keys.T, async (s, e) => await Reabre1()));
        m.Items.Add(new ToolStripSeparator());
        var tema = new ToolStripMenuItem("Aparência");
        foreach (var o in new[] { new[] { "auto", "Igual ao Windows" }, new[] { "claro", "Modo claro" }, new[] { "escuro", "Modo escuro" } })
        { var v = o[0]; var x = new ToolStripMenuItem(o[1], null, (s, e) => MudaTema(v)) { Checked = Conf.Tema == v }; tema.DropDownItems.Add(x); }
        m.Items.Add(tema);
        m.Items.Add(new ToolStripMenuItem("Mostrar barra de favoritos", null, (s, e) => { Conf.BarraFav = !Conf.BarraFav; Conf.Grava(); foreach (var j in Todas) j.favs.Visible = Conf.BarraFav; }) { Checked = Conf.BarraFav, ShortcutKeys = Keys.Control | Keys.Shift | Keys.B });
        m.Items.Add(it(Conf.Favs.Any(x => Atual != null && Atual.Web.CoreWebView2 != null && x[1] == Atual.Web.CoreWebView2.Source) ? "Tirar esta página dos favoritos" : "Favoritar esta página", Keys.Control | Keys.D, (s, e) => Favorita()));
        var busca = new ToolStripMenuItem("Pesquisar com");
        foreach (var o in new[] { new[] { "google", "Google" }, new[] { "duck", "DuckDuckGo" }, new[] { "bing", "Bing" } })
        { var v = o[0]; busca.DropDownItems.Add(new ToolStripMenuItem(o[1], null, (s, e) => { Conf.Busca = v; Conf.Grava(); }) { Checked = Conf.Busca == v }); }
        m.Items.Add(busca);
        m.Items.Add(new ToolStripMenuItem("Só sites de estudo (lista fechada)", null, (s, e) => { Conf.SoEstudo = !Conf.SoEstudo; Conf.Grava(); }) { Checked = Conf.SoEstudo });
        m.Items.Add(new ToolStripSeparator());
        var z = new ToolStripMenuItem("Zoom");
        z.DropDownItems.Add(it("Aumentar", Keys.None, (s, e) => { if (Atual != null) Atual.Web.ZoomFactor = Math.Min(3, Atual.Web.ZoomFactor + .1); }));
        z.DropDownItems.Add(it("Diminuir", Keys.None, (s, e) => { if (Atual != null) Atual.Web.ZoomFactor = Math.Max(.3, Atual.Web.ZoomFactor - .1); }));
        z.DropDownItems.Add(it("100%", Keys.None, (s, e) => { if (Atual != null) Atual.Web.ZoomFactor = 1; }));
        m.Items.Add(z);
        m.Items.Add(it("Imprimir", Keys.Control | Keys.P, (s, e) => { try { Atual.Web.CoreWebView2.ShowPrintUI(); } catch { } }));
        m.Items.Add(it("Tela cheia", Keys.F11, (s, e) => { cheiaF11 = !cheiaF11; TelaCheia(cheiaF11); }));
        m.Items.Add(it("Abrir pasta de downloads", Keys.None, (s, e) => { try { Process.Start(new ProcessStartInfo { FileName = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile), "Downloads"), UseShellExecute = true }); } catch { } }));
        m.Items.Add(new ToolStripSeparator());
        m.Items.Add(new ToolStripMenuItem("Itinerário (navegador de estudo)") { Enabled = false });
        m.Show(onde, new Point(onde.Width, onde.Height), ToolStripDropDownDirection.BelowLeft);
    }
    void MudaTema(string v)
    {
        Conf.Tema = v; Conf.Grava(); Tema.Escuro = Tema.LeEscuro();
        foreach (var j in Todas.ToArray()) { j.AplicaTema(); j.MontaFavs(); foreach (var a in j.Abas) Esquema(a); }
    }
    // o site e as páginas seguem a aparência escolhida
    static void Esquema(Aba a)
    {
        try
        {
            var c = a.Web.CoreWebView2; if (c == null) return;
            c.Profile.PreferredColorScheme = Conf.Tema == "claro" ? CoreWebView2PreferredColorScheme.Light : Conf.Tema == "escuro" ? CoreWebView2PreferredColorScheme.Dark : CoreWebView2PreferredColorScheme.Auto;
            if (c.Source.StartsWith(Regras.Site)) c.ExecuteScriptAsync(Conf.Tema == "auto" ? "try{localStorage.removeItem('itinerario_tema');document.documentElement.removeAttribute('data-tema')}catch(e){}" : "try{localStorage.setItem('itinerario_tema','" + Conf.Tema + "');document.documentElement.setAttribute('data-tema','" + Conf.Tema + "')}catch(e){}");
        }
        catch { }
    }
    async Task Reabre1() { if (fechadas.Count > 0) { var u = fechadas.Pop(); try { await Abrir(u); } catch { } } }
    static void Bloqueia(CoreWebView2 c, string motivo)
    {
        c.NavigateToString("<meta charset=utf-8><title>Bloqueado</title><body style='font:600 22px Segoe UI;background:#0d3640;color:#fff;text-align:center;padding-top:20vh'>" + WebUtility.HtmlEncode(motivo) + "</body>");
    }
    readonly Label zoom = new Label();
    // ---------- atualização com o programa aberto: espera uma pausa, guarda as abas e reabre no mesmo lugar ----------
    public static volatile bool Pendente;
    public Dictionary<string, object> Volta;
    readonly System.Windows.Forms.Timer pausa = new System.Windows.Forms.Timer { Interval = 5000 };
    readonly Stopwatch aberto = Stopwatch.StartNew();
    bool reabrindo;
    [StructLayout(LayoutKind.Sequential)] struct Toque { public uint Tam, Quando; }
    [DllImport("user32.dll")] static extern bool GetLastInputInfo(ref Toque t);
    static int Parado()   // segundos sem teclado nem mouse
    {
        var t = new Toque { Tam = 8 };
        return GetLastInputInfo(ref t) ? (int)(unchecked((uint)Environment.TickCount - t.Quando) / 1000) : 0;
    }
    // ---------- tecla de pausa vinda do tablet (controle.js do site) ----------
    // o site pede "midia" quando não tem vídeo dele tocando: pausa a aba do programa que toca som; se nenhuma, volta a tocar a que pausou; senão manda a tecla de mídia ao Windows
    [DllImport("user32.dll")] static extern void keybd_event(byte vk, byte scan, uint flags, UIntPtr extra);
    static readonly List<Aba> pausadas = new List<Aba>();
    static readonly System.Windows.Forms.Timer conta = new System.Windows.Forms.Timer { Interval = 3000 };
    static bool contando; static DateTime pausouEm;
    const string JS_PAUSA = "(function(){try{if(window.__ctlAqui){var r=__ctlAqui(true);if(r)return r}}catch(e){}document.querySelectorAll('video,audio').forEach(function(v){if(!v.paused)v.pause()});return 'v'})()";
    const string JS_TOCA = "(function(){try{if(window.__ctlAqui&&__ctlAqui(true))return}catch(e){}document.querySelectorAll('video,audio').forEach(function(v){if(v.paused&&v.currentTime>0)v.play()})})()";
    static Aba[] TodasAbas() { return Todas.SelectMany(j => j.reserva == null ? j.Abas : j.Abas.Concat(new[] { j.reserva })).ToArray(); }
    static bool DoSite(Aba a) { try { return !a.Web.IsDisposed && a.Web.CoreWebView2 != null && a.Web.CoreWebView2.Source.StartsWith(Regras.Site); } catch { return false; } }
    static bool Toca(Aba a) { try { return !a.Web.IsDisposed && a.Web.CoreWebView2 != null && a.Web.CoreWebView2.IsDocumentPlayingAudio; } catch { return false; } }
    // a cada 3 s diz às abas do site quanto o computador está parado e se algo toca som (é assim que o tablet sabe para onde mandar a pausa)
    // ---------- alarme de foco: vê a janela ativa e o tempo parado, tudo aqui no computador (nada vai para a internet) ----------
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
    static readonly System.Windows.Forms.Timer vigia = new System.Windows.Forms.Timer { Interval = 15000 };
    static int foraSeg; static bool avisouLonge; static string foraDe = "";
    static NotifyIcon bandeja;
    // estudo, distração ou nada (janela que não diz nada, como a pasta de arquivos)
    public static int Classe(string texto, IEnumerable<string> estudo, IEnumerable<string> dist, out string qual)
    {
        qual = ""; var t = (texto ?? "").ToLowerInvariant();
        foreach (var w in estudo) if (w.Length > 1 && t.Contains(w)) return 1;
        foreach (var w in dist) if (w.Length > 1 && t.Contains(w)) { qual = w; return -1; }
        return 0;
    }
    // o que a extensão do Chrome diz do YouTube (título, canal, categoria, se está tocando)
    class VideoYt { public string Id = "", T = "", C = "", G = ""; public bool S, P; public DateTime Quando; }
    static volatile VideoYt Yt;
    static bool ouvindo;
    static void OuveExtensao()
    {
        if (ouvindo) return; ouvindo = true;
        var t = new System.Threading.Thread(() =>
        {
            System.Net.Sockets.TcpListener l;
            try { l = new System.Net.Sockets.TcpListener(IPAddress.Loopback, 47321); l.Start(); } catch { return; }   // outra cópia do programa já ouve: tudo bem
            var js = new JavaScriptSerializer();
            while (true)
            {
                try
                {
                    using (var c = l.AcceptTcpClient())
                    {
                        c.ReceiveTimeout = 2000; c.SendTimeout = 2000;
                        var s = c.GetStream(); var buf = new byte[8192]; int n = 0, k;
                        while (n < buf.Length && (k = s.Read(buf, n, buf.Length - n)) > 0) { n += k; var tx = Encoding.UTF8.GetString(buf, 0, n); int i = tx.IndexOf("\r\n\r\n"); if (i < 0) continue; var m = Regex.Match(tx, "Content-Length:\\s*(\\d+)", RegexOptions.IgnoreCase); int len = m.Success ? int.Parse(m.Groups[1].Value) : 0; if (Encoding.UTF8.GetByteCount(tx.Substring(0, i + 4)) + len <= n) break; }
                        var txt = Encoding.UTF8.GetString(buf, 0, n); int j = txt.IndexOf("\r\n\r\n");
                        if (txt.StartsWith("POST /yt ") && j > 0)
                            try
                            {
                                var d = js.Deserialize<Dictionary<string, object>>(txt.Substring(j + 4));
                                Func<string, string> g = x => d.ContainsKey(x) && d[x] != null ? Convert.ToString(d[x]) : "";
                                Yt = new VideoYt { Id = g("id"), T = g("t"), C = g("c"), G = g("g"), S = g("s") == "1", P = g("p") == "1", Quando = DateTime.Now };
                            }
                            catch { }
                        var r = Encoding.ASCII.GetBytes("HTTP/1.1 204 No Content\r\nAccess-Control-Allow-Origin: *\r\nConnection: close\r\n\r\n");
                        s.Write(r, 0, r.Length);
                    }
                }
                catch { }
            }
        }) { IsBackground = true };
        t.Start();
    }
    // vídeo do YouTube: Shorts é distração; categoria de educação, ou palavra de estudo no título ou no canal, é estudo
    static int ClasseYt(VideoYt y, IEnumerable<string> estudo, out string qual)
    {
        qual = "YouTube";
        if (y.S) { qual = "YouTube Shorts"; return -1; }
        if (y.G == "Education" || y.G == "Science & Technology") return 1;
        string q; if (Classe(y.T + " " + y.C, estudo, new string[0], out q) > 0) return 1;
        qual = "YouTube: " + (y.T.Length > 60 ? y.T.Substring(0, 60) + "…" : y.T);
        return -1;
    }
    static async void Vigia()
    {
        try
        {
            var p = Todas.Count > 0 ? Todas[0].Abas.FirstOrDefault(DoSite) : null;
            if (p == null) return;
            var r = await p.Web.CoreWebView2.ExecuteScriptAsync("window.__alarme?JSON.stringify(__alarme.cfg()):null");
            var js = new JavaScriptSerializer();
            var txt = js.Deserialize<string>(r); if (txt == null) return;
            var c = js.Deserialize<Dictionary<string, object>>(txt);
            Func<string, double> n = k => c.ContainsKey(k) && c[k] != null ? Convert.ToDouble(c[k]) : 0;
            Func<string, string[]> l = k => c.ContainsKey(k) && c[k] is System.Collections.ArrayList ? ((System.Collections.ArrayList)c[k]).Cast<object>().Select(x => Convert.ToString(x)).ToArray() : new string[0];
            int h = DateTime.Now.Hour; double ini = n("ini"), fim = n("fim");
            bool horario = ini <= fim ? h >= ini && h < fim : h >= ini || h < fim;
            bool papel = n("papel") > (DateTime.UtcNow - new DateTime(1970, 1, 1)).TotalMilliseconds;
            if (!Equals(c["on"], true) || !horario || papel) { foraSeg = 0; FechaAlarme(); return; }
            // o que está na frente agora
            var fg = GetForegroundWindow(); var sb = new StringBuilder(512); GetWindowText(fg, sb, 512);
            uint pid; GetWindowThreadProcessId(fg, out pid); string proc = "";
            try { proc = Process.GetProcessById((int)pid).ProcessName; } catch { }
            bool meu = pid == (uint)Process.GetCurrentProcess().Id;
            string qual = ""; int cl;
            if (meu)
            {
                // no próprio navegador: o site do Itinerário e vídeo educativo do YouTube são estudo; o resto, pelas listas (título e endereço da aba da frente)
                var jf = Form.ActiveForm as Janela; var af = jf != null ? jf.Atual : null; string src = "", tit = "";
                try { if (af != null && af.Web.CoreWebView2 != null) { src = af.Web.CoreWebView2.Source; tit = af.Nome; } } catch { }
                Uri ua; Uri.TryCreate(src, UriKind.Absolute, out ua);
                if (src == "" || src.StartsWith(Regras.Site) || ua == null || ua.Scheme == "data" || ua.Scheme == "about") cl = 1;
                else if (Regras.EhYoutube(ua) && Regras.Video(ua) != null) cl = 1;   // o navegador só deixa tocar vídeo educativo
                else { cl = Classe(tit + " " + ua.Host, l("estudo"), l("dist"), out qual); if (cl == 0) cl = 1; }   // site que não é nem uma coisa nem outra: dá o benefício da dúvida
            }
            else cl = Classe(sb + " " + proc, l("estudo"), l("dist"), out qual);
            // a extensão diz o que o YouTube está tocando: vale mais que o título da janela
            var yt = Yt; int cy = 0; string qy = "";
            if (yt != null && yt.P && (DateTime.Now - yt.Quando).TotalSeconds < 20)
            {
                cy = ClasseYt(yt, l("estudo"), out qy);
                bool frente = sb.ToString().IndexOf("youtube", StringComparison.OrdinalIgnoreCase) >= 0;
                if (frente || cl <= 0) { cl = cy; qual = cy < 0 ? qy : ""; }
            }
            if (cl < 0) { foraSeg += 15; foraDe = qual; } else if (cl > 0) foraSeg = Math.Max(0, foraSeg - 30);
            // perto de uma refeição (janelas largas, contadas da hora em que acordou): mais folga antes de apitar
            bool come = c.ContainsKey("refeicao") && Convert.ToString(c["refeicao"]) != "";
            double limFora = come ? Math.Max(n("fora"), 30) : n("fora"), limLonge = come ? Math.Max(n("longe"), 60) : n("longe");
            if (foraSeg >= limFora * 60) { foraSeg = 0; Avisa("Faz " + limFora + " min que você está fora do estudo" + (foraDe != "" ? " (" + foraDe + ")" : "") + ". Bora voltar?", p); }
            // longe do computador: ninguém mexendo aqui, nada de estudo tocando e nenhum outro aparelho em uso
            int parado = Parado();
            bool vendo = (meu ? TodasAbas().Any(Toca) : cl > 0) || cy > 0;
            if (parado < 60) avisouLonge = false;
            else if (!avisouLonge && parado >= limLonge * 60 && !vendo && !Equals(c["outro"], true))
            { avisouLonge = true; Avisa("Faz " + limLonge + " min que você saiu do computador no horário de estudo.", p); }
        }
        catch { }
    }
    static void Avisa(string texto, Aba p)
    {
        try
        {
            if (bandeja == null) { bandeja = new NotifyIcon { Icon = Todas[0].Icon, Text = "Itinerário" }; bandeja.BalloonTipClicked += (s, e) => { try { var j = Todas[0]; if (j.WindowState == FormWindowState.Minimized) j.WindowState = FormWindowState.Maximized; j.Activate(); } catch { } }; }
            bandeja.Visible = true; bandeja.ShowBalloonTip(15000, "Alarme de foco", texto, ToolTipIcon.Warning);
            var y = Yt; AbreAlarme(texto, p, y != null && (DateTime.Now - y.Quando).TotalSeconds < 30 ? y.C : "");
            var t = new System.Windows.Forms.Timer { Interval = 20000 }; t.Tick += (s, e) => { t.Dispose(); try { bandeja.Visible = false; } catch { } }; t.Start();
            // o tablet e o celular também avisam
            p.Web.CoreWebView2.ExecuteScriptAsync("window.__alarme&&__alarme.avisa(" + new JavaScriptSerializer().Serialize(texto) + ")");
        }
        catch { }
    }
    // a janelinha do alarme: apita até a pessoa responder, e cada resposta pausa pelo tempo certo (em todos os aparelhos)
    static Form alarme;
    static void FechaAlarme() { try { if (alarme != null && !alarme.IsDisposed) alarme.Close(); } catch { } alarme = null; }
    static void AbreAlarme(string texto, Aba p, string canal)
    {
        FechaAlarme();
        var f = new Form { Text = "Alarme de foco", TopMost = true, FormBorderStyle = FormBorderStyle.FixedDialog, MaximizeBox = false, MinimizeBox = false, StartPosition = FormStartPosition.CenterScreen, BackColor = Tema.Barra, ForeColor = Tema.Texto, Font = new Font("Segoe UI", 11f), AutoSize = true, AutoSizeMode = AutoSizeMode.GrowAndShrink, Padding = new Padding(Tema.P(16)) };
        try { f.Icon = Todas[0].Icon; } catch { }
        var lay = new FlowLayoutPanel { FlowDirection = FlowDirection.TopDown, AutoSize = true, WrapContents = false };
        lay.Controls.Add(new Label { Text = "⏰ " + texto, AutoSize = true, MaximumSize = new Size(Tema.P(420), 0), Font = new Font("Segoe UI", 12f, FontStyle.Bold), Margin = new Padding(0, 0, 0, Tema.P(10)) });
        Action<string> js = x => { try { p.Web.CoreWebView2.ExecuteScriptAsync(x); } catch { } };
        Action<string, Action> bt = (t, a) => { var b = new Button { Text = t, AutoSize = true, MinimumSize = new Size(Tema.P(420), Tema.P(38)), FlatStyle = FlatStyle.System, Margin = new Padding(0, 0, 0, Tema.P(6)) }; b.Click += (s, e) => { a(); foraSeg = 0; FechaAlarme(); }; lay.Controls.Add(b); };
        bt("Estava procrastinando, vou voltar a estudar", () => js("window.__alarme&&__alarme.fecha()"));
        bt("☕ Café da manhã: espera 30 min", () => js("window.__alarme&&__alarme.papel(30,'cafe')"));
        bt("🍽 Almoço: espera 1 h", () => js("window.__alarme&&__alarme.papel(60,'almoco')"));
        bt("🍲 Jantar: espera 45 min", () => js("window.__alarme&&__alarme.papel(45,'jantar')"));
        bt("🚿 Tomando banho: espera 20 min", () => js("window.__alarme&&__alarme.papel(20)"));
        bt("📝 Estudando no papel: 1 h", () => js("window.__alarme&&__alarme.papel(60)"));
        if (canal != "") bt("📚 Era estudo: " + canal + " passa a contar como estudo", () => js("window.__alarme&&(__alarme.estudo(" + new JavaScriptSerializer().Serialize(canal) + "),__alarme.papel(0))"));
        lay.Padding = new Padding(0, 0, 0, Tema.P(10)); f.Controls.Add(lay);
        f.Load += (s0, e0) => { var ps = lay.GetPreferredSize(Size.Empty); f.AutoSize = false; f.ClientSize = new Size(ps.Width + f.Padding.Horizontal, ps.Height + f.Padding.Vertical); };
        // apito a cada 3 s até responder (no máximo 15 min)
        var t0 = DateTime.Now; var tm = new System.Windows.Forms.Timer { Interval = 3000 };
        Action apita = () => Task.Run(() => { try { Console.Beep(880, 300); System.Threading.Thread.Sleep(120); Console.Beep(880, 300); } catch { try { System.Media.SystemSounds.Exclamation.Play(); } catch { } } });
        tm.Tick += (s, e) => { if ((DateTime.Now - t0).TotalMinutes > 15) { FechaAlarme(); return; } apita(); };
        f.FormClosed += (s, e) => { tm.Stop(); tm.Dispose(); if (alarme == f) alarme = null; };
        alarme = f; f.Show(); try { f.Activate(); } catch { } apita(); tm.Start();
    }
    static void Conta()
    {
        var t = new Toque { Tam = 8 };
        long ms = GetLastInputInfo(ref t) ? unchecked((uint)Environment.TickCount - t.Quando) : 0;
        var L = TodasAbas();
        var j = "{\"itin\":\"pc\",\"o\":" + ms + ",\"v\":" + (L.Any(Toca) ? "true" : "false") + ",\"eu\":1}";
        if (pausadas.Count > 0 && (DateTime.Now - pausouEm).TotalMinutes > 10) pausadas.Clear();
        // só a primeira aba do site da primeira janela fica acordada e recebe a pausa do tablet
        var p = Todas.Count > 0 ? Todas[0].Abas.FirstOrDefault(DoSite) : null;
        if (p == null) return;
        try { if (p.Web.CoreWebView2.IsSuspended) p.Web.CoreWebView2.Resume(); p.Web.CoreWebView2.PostWebMessageAsJson(j); } catch { }
    }
    static async void Midia()
    {
        var tocando = TodasAbas().Where(Toca).ToList();
        if (tocando.Count > 0)
        {
            pausadas.Clear();
            pausouEm = DateTime.Now;
            foreach (var a in tocando) try { await a.Web.CoreWebView2.ExecuteScriptAsync(JS_PAUSA); pausadas.Add(a); } catch { }
            return;
        }
        if (pausadas.Count > 0)
        {
            var L = pausadas.ToList(); pausadas.Clear();
            foreach (var a in L) try { if (!a.Web.IsDisposed && a.Web.CoreWebView2 != null) await a.Web.CoreWebView2.ExecuteScriptAsync(JS_TOCA); } catch { }
            return;
        }
        keybd_event(0xB3, 0, 0, UIntPtr.Zero); keybd_event(0xB3, 0, 2, UIntPtr.Zero);   // VK_MEDIA_PLAY_PAUSE
    }
    [DllImport("user32.dll")] static extern bool AllowSetForegroundWindow(int pid);
    const string JS_GIRA = "(function(){try{if(document.getElementById('pvEst'))return;var d=document.createElement('div');d.innerHTML='<svg id=\\'pvEst\\' viewBox=\\'-12 -12 24 24\\' width=\\'30\\' height=\\'30\\' style=\\'position:fixed;left:16px;bottom:16px;z-index:2147483000;color:#d97a2b;animation:itinGira 1.1s linear infinite;pointer-events:none\\' aria-hidden=\\'true\\'><path fill=\\'currentColor\\' d=\\'M0-11 2.4-2.4 11 0 2.4 2.4 0 11-2.4 2.4-11 0-2.4-2.4Z\\'/></svg><style>@keyframes itinGira{to{transform:rotate(360deg)}}</style>';(document.fullscreenElement||document.body||document.documentElement).appendChild(d)}catch(e){}})()";
    bool Livre()
    {
        if (!(aberto.ElapsedMilliseconds < 20000 || WindowState == FormWindowState.Minimized || Parado() >= 60)) return false;
        if (cheia || !Enabled) return false;
        foreach (var j in Todas) { if (j.cheia) return false; foreach (var a in j.Abas) if (a.Web.CoreWebView2 == null || a.Web.CoreWebView2.IsDocumentPlayingAudio) return false; }
        return true;
    }
    async Task Reabre()
    {
        if (reabrindo || !Pendente || !Livre()) return;
        reabrindo = true;
        try
        {
            // parado há 5 min ou mais (sem mouse nem teclado no Windows): cursor num campo ou nota aberta não seguram mais a atualização; simulado correndo segura sempre
            bool longe = Parado() >= 300;
            foreach (var a in Todas.SelectMany(x => x.Abas).ToArray())
            {
                // escrevendo, fazendo simulado ou com nota aberta: fica para depois
                var ocupado = await a.Web.CoreWebView2.ExecuteScriptAsync("(function(){try{if(typeof page!=='undefined'&&page==='simulado'&&!!SIM&&!SIM.fim)return true;" + (longe ? "" : "var f=document.activeElement;if(f&&(/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)||f.isContentEditable))return true;if(document.querySelector('#rsc'))return true;") + "return false}catch(e){return false}})()");
                if (ocupado == "true") return;
            }
            await Salva();
            if (!Livre()) return;
            var eu = Process.GetCurrentProcess().Id;
            var j0 = Todas[0];
            string troca = "";
            if (j0.WindowState != FormWindowState.Minimized)
            {
                var b = j0.WindowState == FormWindowState.Normal ? j0.Bounds : j0.RestoreBounds;
                troca = " --troca " + b.X + "," + b.Y + "," + b.Width + "," + b.Height + "," + (j0.WindowState == FormWindowState.Maximized ? 1 : 0);
            }
            System.Threading.EventWaitHandle pronta = null;
            if (troca != "") try { pronta = new System.Threading.EventWaitHandle(false, System.Threading.EventResetMode.ManualReset, "Itinerario.CACD.pronta." + eu); } catch { pronta = null; troca = ""; }
            // a tela de agora fica parada na frente, com a estrela girando no canto, enquanto a nova carrega por trás
            if (troca != "") foreach (var x in Todas.ToArray()) try { x.pausa.Stop(); x.Enabled = false; x.TopMost = true; if (x.Atual != null && x.Atual.Web.CoreWebView2 != null) await Task.WhenAny(x.Atual.Web.CoreWebView2.ExecuteScriptAsync(JS_GIRA), Task.Delay(800)); } catch { }
            var nova = Process.Start(Path.Combine(pasta, "Itinerario.exe"), "--volta " + eu + troca);
            Pendente = false;
            if (pronta != null)
            {
                try { AllowSetForegroundWindow(nova.Id); } catch { }
                // espera a nova avisar que já desenhou (até 25 s); se ela fechar antes, segue como era
                await Task.Run(() => { var t = Stopwatch.StartNew(); while (t.ElapsedMilliseconds < 25000) { if (pronta.WaitOne(200)) return; try { if (nova.HasExited) return; } catch { return; } } });
                try { pronta.Dispose(); } catch { }
                foreach (var x in Todas.ToArray()) try { x.TopMost = false; } catch { }
            }
            foreach (var x in Todas) x.salvo = true;
            foreach (var x in Todas.ToArray()) x.Close();
        }
        catch { foreach (var x in Todas.ToArray()) try { x.Enabled = true; x.TopMost = false; x.pausa.Start(); } catch { } }
        finally { reabrindo = false; }
    }
    bool salvando, salvo;
    // guarda as abas, a tela e a altura de cada uma, para a próxima abertura
    async Task Salva()
    {
        if (salvando || restaurando || Abas.Count == 0) return;
        salvando = true;
        try
        {
            var json = new JavaScriptSerializer { MaxJsonLength = int.MaxValue };
            var abas = new List<object>();
            int atual = 0;
            foreach (var a in Todas.SelectMany(x => x.Abas).ToArray())
            {
                try
                {
                    var c = a.Web.CoreWebView2;
                    var u = c == null ? "" : c.Source;
                    if (u.StartsWith("http"))
                    {
                        string estado = null; object y = 0;
                        if (u.StartsWith(Regras.Site))
                        {
                            var r = await c.ExecuteScriptAsync("window.__aqui?__aqui():null");
                            estado = json.Deserialize<string>(r);
                            // ainda carregando: fica o que já estava guardado
                            if (estado == null && a.Guardado != null && (string)a.Guardado["u"] == u) estado = a.Guardado["e"] as string;
                        }
                        else y = json.DeserializeObject(await c.ExecuteScriptAsync("Math.round(scrollY)"));
                        a.Guardado = new Dictionary<string, object> { { "u", u }, { "e", estado }, { "y", y }, { "n", a.Nome } };
                    }
                }
                catch { }
                if (a.Guardado == null) continue;
                if (a == Atual) atual = abas.Count;
                abas.Add(a.Guardado);
            }
            if (abas.Count == 0) return;
            var arq = Path.Combine(pasta, "sessao.json");
            File.WriteAllText(arq + ".tmp", json.Serialize(new Dictionary<string, object> { { "abas", abas }, { "atual", atual }, { "min", WindowState == FormWindowState.Minimized } }));
            File.Copy(arq + ".tmp", arq, true); File.Delete(arq + ".tmp");
        }
        catch { }
        finally { salvando = false; }
    }
    protected override async void OnFormClosing(FormClosingEventArgs e)
    {
        base.OnFormClosing(e);
        if (Todas.Count > 1) return;   // ainda há outra janela aberta
        // fechou a última aba: da próxima vez começa do zero
        if (Abas.Count == 0) { try { File.Delete(Path.Combine(pasta, "sessao.json")); } catch { } return; }
        if (salvo || amb == null || e.CloseReason == CloseReason.WindowsShutDown) return;
        e.Cancel = true; salvo = true;
        // a janela some na hora; as abas são guardadas por trás (antes a pessoa via a janela parada até 1,5 s)
        try { Hide(); } catch { }
        await Task.WhenAny(Salva(), Task.Delay(1500));
        if (!IsDisposed) BeginInvoke((Action)Close);
    }
    bool restaurando;   // com as abas voltando pela metade, não grava por cima da sessão
    async Task Restaura()
    {
        var json = new JavaScriptSerializer { MaxJsonLength = int.MaxValue };
        // a aba que a pessoa estava vendo vem primeiro e já carrega; as outras entram por trás, na ordem de antes
        var lista = ((System.Collections.IEnumerable)Volta["abas"]).Cast<Dictionary<string, object>>().ToList();
        int atual = lista.Count == 0 ? 0 : Math.Max(0, Math.Min((int)Volta["atual"], lista.Count - 1));
        var postas = new Aba[lista.Count];
        restaurando = true;
        try
        {
        foreach (var i in Enumerable.Range(0, lista.Count).OrderBy(k => k == atual ? 0 : 1))
        {
            var x = lista[i];
            var a = await Abrir(null, false, false, i != atual);
            if (a == null || IsDisposed) return;
            postas[i] = a;
            var estado = x["e"] as string;
            if (estado != null)
                await a.Web.CoreWebView2.AddScriptToExecuteOnDocumentCreatedAsync("(function(){try{if(location.href.indexOf(" + json.Serialize(Regras.Site) + ")!==0||sessionStorage.getItem('itin_posto'))return;var v=JSON.parse(" + json.Serialize(estado) + ");v.t=Date.now();sessionStorage.setItem('itin_posto','1');sessionStorage.setItem('itin_volta',JSON.stringify(v))}catch(e){}})()");
            var y = x.ContainsKey("y") ? Convert.ToInt32(x["y"]) : 0;
            if (y > 0) await a.Web.CoreWebView2.AddScriptToExecuteOnDocumentCreatedAsync("(function(){try{if(window!==top||sessionStorage.getItem('itin_alt'))return;sessionStorage.setItem('itin_alt','1');addEventListener('load',function(){setTimeout(function(){scrollTo(0," + y + ")},300)})}catch(e){}})()");
            a.Guardado = x;
            if (x.ContainsKey("n") && x["n"] is string) a.Nome = (string)x["n"];
            a.Espera = (string)x["u"];   // só carrega quando aparecer na tela
            if (a.Espera.StartsWith(Regras.Site)) try { a.Icone = Icon.ToBitmap(); } catch { }
            if (i == atual || a == Atual) Mostra(a); else tira.Invalidate();
        }
        // volta à ordem de antes (o que a pessoa abriu enquanto isso fica no fim)
        int lugar = 0;
        foreach (var a in postas) if (a != null && Abas.Contains(a)) Ordena(a, lugar++);
        }
        finally { restaurando = false; }
        if (Abas.Count == 0) { await Abrir(inicio, true); return; }
        tira.Invalidate();
        if (Equals(Volta["min"], true)) WindowState = FormWindowState.Minimized;
    }
    readonly System.Windows.Forms.Timer some = new System.Windows.Forms.Timer { Interval = 2000 };
    bool mostraZoom;
    // quanto a página está ampliada: aparece na barra; em 100% some sozinho. Clicar volta a 100%.
    void Zoom(bool mudou)
    {
        if (Atual == null) return;
        int pc = (int)Math.Round(Atual.Web.ZoomFactor * 100);
        some.Stop();
        mostraZoom = pc != 100 || mudou;
        zoom.Text = pc + "%"; zoom.Visible = mostraZoom;
        if (pc == 100 && mudou) some.Start();
        topo.PerformLayout();
    }
    public void Mostra(Aba a)
    {
        if (Atual != null && Atual != a) Atual.Digitando = false;
        Atual = a;
        foreach (var x in Abas) x.Web.Visible = x == a;
        if (a.Web.CoreWebView2 != null) Endereco(a); else { campo.Texto.Text = a.Espera ?? ""; MarcaFav(); }
        if (estrela != null) Gira(a, a.Girando);
        // aba reaberta que ainda não tinha carregado: carrega agora (acorda antes, se tiver dormido)
        if (a.Espera != null && a.Web.CoreWebView2 != null) { var u = a.Espera; a.Espera = null; try { if (a.Web.CoreWebView2.IsSuspended) a.Web.CoreWebView2.Resume(); } catch { } if (a.Descartada) Volta_(a, u); else a.Web.CoreWebView2.Navigate(u); }
        foreach (var x in Abas) Peso(x, x == a);
        Titulo(a); tira.Invalidate(); Zoom(false);
        if (a.Web.CoreWebView2 != null) { Endereco(a); a.Web.Focus(); }
    }
    // ---------- memória: aba fora da tela ocupa o mínimo ----------
    static void Peso(Aba a, bool naTela)
    {
        if (naTela) a.Escondida = DateTime.MaxValue;
        else if (a.Escondida == DateTime.MaxValue) a.Escondida = DateTime.Now;
        if (a.Web.CoreWebView2 == null) return;
        try { a.Web.CoreWebView2.MemoryUsageTargetLevel = naTela ? CoreWebView2MemoryUsageTargetLevel.Normal : CoreWebView2MemoryUsageTargetLevel.Low; } catch { }
    }
    // ---------- aba de outro site parada há muito tempo: a página sai da memória ----------
    public static double MinutosParaDescartar = 30;
    // devolve a rolagem, ou -1 se a pessoa pode perder alguma coisa (algo digitado, editor, vídeo começado)
    const string PodeDescartar = "(function(){try{if(window.onbeforeunload)return -1;for(const e of document.querySelectorAll('input,textarea,select')){if(e.type==='hidden'||e.type==='submit'||e.type==='button')continue;if(e.type==='checkbox'||e.type==='radio'){if(e.checked!==e.defaultChecked)return -1}else if(e.tagName==='SELECT'){if(e.selectedIndex>0&&!e.options[e.selectedIndex].defaultSelected)return -1}else if(e.value!==e.defaultValue)return -1}if(document.querySelector('[contenteditable=\"\"],[contenteditable=true],[contenteditable=plaintext-only]'))return -1;for(const m of document.querySelectorAll('video,audio'))if(!m.paused||m.currentTime>5)return -1;return Math.round(scrollY)}catch(e){return -1}})()";
    async Task<bool> Descarta(Aba a, CoreWebView2 c)
    {
        var u = c.Source;
        if (!u.StartsWith("http") || u.StartsWith(Regras.Site)) return false;
        if (c.IsSuspended) c.Resume();
        int y; if (!int.TryParse(await c.ExecuteScriptAsync(PodeDescartar), out y) || y < 0) return false;
        if (a.Web.IsDisposed || a == a.Dono.Atual || a.Espera != null || c.Source != u) return false;
        a.Guardado = new Dictionary<string, object> { { "u", u }, { "e", null }, { "y", y }, { "n", a.Nome } };
        a.Espera = u; a.Descartada = true; a.Rolagem = y;
        await c.ExecuteScriptAsync("location.replace('about:blank')");
        return true;
    }
    // troca a página em branco pela de antes, sem mexer no histórico de voltar
    async void Volta_(Aba a, string u)
    {
        a.Descartada = false;
        try
        {
            var c = a.Web.CoreWebView2; var y = a.Rolagem;
            EventHandler<CoreWebView2NavigationCompletedEventArgs> h = null;
            h = async (s, e) => { if (c.Source.StartsWith("about:")) return; c.NavigationCompleted -= h; try { if (y > 0) await c.ExecuteScriptAsync("scrollTo(0," + y + ")"); } catch { } };
            c.NavigationCompleted += h;
            await c.ExecuteScriptAsync("location.replace(" + new JavaScriptSerializer().Serialize(u) + ")");
        }
        catch { }
    }
    bool dormindo;
    public async Task Economiza()
    {
        if (dormindo) return;
        dormindo = true;
        try
        {
                        bool baixinho = WindowState == FormWindowState.Minimized;
            foreach (var a in Abas.ToArray())
            {
                var c = a.Web.IsDisposed ? null : a.Web.CoreWebView2;
                if (c == null) continue;
                if (a == Atual) { Peso(a, true); if (baixinho) try { c.MemoryUsageTargetLevel = CoreWebView2MemoryUsageTargetLevel.Low; } catch { } continue; }
                Peso(a, false);
                if (a.Espera == null && !c.IsDocumentPlayingAudio && (DateTime.Now - a.Escondida).TotalMinutes >= MinutosParaDescartar && await Descarta(a, c)) continue;
                if (c.IsSuspended || c.IsDocumentPlayingAudio || (DateTime.Now - a.Escondida).TotalMinutes < 3) continue;
                if (a == Abas.FirstOrDefault(DoSite) && this == Todas[0]) continue;   // fica acordada para receber a pausa do tablet
                // enviando arquivo, fazendo simulado ou com o pomodoro correndo: não dorme
                var ocupado = await c.ExecuteScriptAsync("(function(){try{if(typeof page!=='undefined'&&(page==='meuhd'||page==='simulado'))return true;return !!(typeof S==='object'&&S&&S.pomo&&S.pomo.st&&S.pomo.st.run)}catch(e){return false}})()");
                if (ocupado != "true" && a != Atual && !a.Web.IsDisposed) try { await c.TrySuspendAsync(); } catch { }
            }
        }
        catch { }
        finally { dormindo = false; }
    }
    void Titulo(Aba a) { if (a == Atual) Text = a.Nome + (DeTeste ? " - TESTE do Claude" : " - Itinerário"); tira.Invalidate(); }
    void Endereco(Aba a) { if (a == null || a.Web.CoreWebView2 == null) return; var s = a.Espera ?? a.Web.CoreWebView2.Source; if (a == Atual && !(a.Digitando && campo.Texto.Focused)) campo.Texto.Text = s.StartsWith("data:") || s == Nova ? "" : s; if (a == Atual) MarcaFav(); }
    public void Fecha(Aba a)
    {
        if (a == null) return;
        int i = Abas.IndexOf(a); if (i < 0) return;
        try { var u = a.Espera ?? (a.Web.CoreWebView2 != null ? a.Web.CoreWebView2.Source : null); if (u != null && u.StartsWith("http")) fechadas.Push(u); } catch { }
        Abas.RemoveAt(i); palco.Controls.Remove(a.Web); a.Web.Dispose();
        if (Abas.Count == 0) { Close(); return; }
        if (Atual == a) Mostra(Abas[Math.Min(i, Abas.Count - 1)]); else tira.Invalidate();
    }
    // cria a aba; url nulo = a própria página que pediu a janela vai preencher
    public async Task<Aba> Abrir(string url, bool digitar = false, bool guardar = false, bool atras = false)
    {
        if (amb == null) return null;
        // aba nova sai na hora: já tem um Itinerário carregado esperando
        if (digitar && url == Regras.Site && reserva != null && reserva.Web.CoreWebView2 != null)
        {
            var r = reserva; reserva = null; pronto = false;
            Abas.Add(r); Mostra(r);
            r.Digitando = true; campo.Visible = true; campo.Texto.Text = ""; Digitar(r);
            Prepara();
            return r;
        }
        var a = new Aba { Dono = this };
        if (url == Regras.Site) { a.Nome = "Itinerário CACD"; try { a.Icone = Icon.ToBitmap(); } catch { } }
        palco.Controls.Add(a.Web);
        a.Web.Bounds = palco.ClientRectangle;
        if (guardar) { reserva = a; var h = a.Web.Handle; }
        else if (atras) { Abas.Add(a); a.Web.Visible = false; var h = a.Web.Handle; tira.Invalidate(); }
        else { Abas.Add(a); Mostra(a); }
        // aba nova: o cursor já fica na barra, é só digitar
        if (digitar) { a.Digitando = true; campo.Visible = true; campo.Texto.Text = ""; Digitar(a); }
        await a.Web.EnsureCoreWebView2Async(amb);
        if (Conf.Tema != "auto") Esquema(a);
        a.Web.KeyDown += (s, e) => a.Dono.Atalho(s, e);
        a.Web.ZoomFactorChanged += (s, e) => { if (a == a.Dono.Atual) a.Dono.Zoom(true); };
        var c = a.Web.CoreWebView2;
        c.Settings.AreDevToolsEnabled = false;
        c.Settings.UserAgent = c.Settings.UserAgent + " ItinApp/1";
        c.NavigationStarting += async (s, e) =>
        {
            Uri u; if (!Uri.TryCreate(e.Uri, UriKind.Absolute, out u)) return;
            if (u.Scheme == "data" || u.Scheme == "about" || u.Scheme == "chrome-extension" || u.Scheme == "extension") return;
            if (!Regras.SiteLivre(u)) { e.Cancel = true; Bloqueia(c, u.Host + " está bloqueado: aqui só entra estudo."); return; }
            if (Regras.Short(u)) { e.Cancel = true; Bloqueia(c, "Shorts está bloqueado."); return; }
            var v = Regras.Video(u);
            if (v != null && !await Regras.Educativo(v)) Bloqueia(c, "Este vídeo não está marcado como educativo.");
        };
        // o YouTube troca de vídeo sem abrir página nova
        c.SourceChanged += async (s, e) =>
        {
            a.Dono.Endereco(a);
            Uri u; if (e.IsNewDocument || !Uri.TryCreate(c.Source, UriKind.Absolute, out u)) return;
            if (Regras.Short(u)) { Bloqueia(c, "Shorts está bloqueado."); return; }
            var v = Regras.Video(u); if (v == null) return;
            var fonte = c.Source;
            await c.ExecuteScriptAsync("document.querySelectorAll('video').forEach(v=>v.pause())");
            bool ok = await Regras.Educativo(v);
            if (c.Source != fonte) return;
            if (ok) await c.ExecuteScriptAsync("document.querySelectorAll('video').forEach(v=>v.play())");
            else Bloqueia(c, "Este vídeo não está marcado como educativo.");
        };
        c.NewWindowRequested += async (s, e) =>
        {
            var espera = e.GetDeferral();
            var n = await a.Dono.Abrir(null);
            e.NewWindow = n.Web.CoreWebView2; e.Handled = true; espera.Complete();
        };
        c.WindowCloseRequested += (s, e) => a.Dono.BeginInvoke((Action)(() => a.Dono.Fecha(a)));
        c.WebMessageReceived += (s, e) => { try { if (e.Source.StartsWith(Regras.Site) && Regex.IsMatch(e.WebMessageAsJson, "\"itin\"\\s*:\\s*\"midia\"")) Midia(); } catch { } };
        c.DocumentTitleChanged += (s, e) => { if (a.Espera != null) return; a.Nome = c.DocumentTitle == "" ? "Nova aba" : c.DocumentTitle; a.Dono.Titulo(a); };
        c.FaviconChanged += async (s, e) =>
        {
            if (a.Espera != null) return;
            try
            {
                var f = await c.GetFaviconAsync(CoreWebView2FaviconImageFormat.Png);
                var m = new MemoryStream(); await f.CopyToAsync(m);
                a.Icone = m.Length > 0 ? Image.FromStream(m) : null;
            }
            catch { a.Icone = null; }
            a.Dono.tira.Invalidate();
        };
        c.ProcessFailed += (s, e) =>
        {
            if (e.ProcessFailedKind != CoreWebView2ProcessFailedKind.RenderProcessExited) return;
            var agora = DateTime.Now; a.Quedas.RemoveAll(q => (agora - q).TotalSeconds > 60); a.Quedas.Add(agora);
            if (a.Quedas.Count > 3) return;   // caiu de novo e de novo: fica a página de erro, sem recarregar em círculo
            try { a.Dono.BeginInvoke((Action)(() => { try { if (!a.Web.IsDisposed) { a.Dono.Gira(a, true); c.Reload(); } } catch { } })); } catch { }
        };
        c.NavigationCompleted += (s, e) => { if (a.Girando) { a.Girando = false; var t = new System.Windows.Forms.Timer { Interval = 400 }; t.Tick += (x, y) => { t.Dispose(); try { if (!a.Dono.IsDisposed) a.Dono.Gira(a, false); } catch { } }; t.Start(); } };
        c.ContainsFullScreenElementChanged += (s, e) => { if (a == a.Dono.Atual) a.Dono.TelaCheia(c.ContainsFullScreenElement); };
        if (guardar) c.NavigationCompleted += (s, e) => { if (reserva != a) return; pronto = true; try { c.MemoryUsageTargetLevel = CoreWebView2MemoryUsageTargetLevel.Low; } catch { } };   // a aba reserva, escondida, ocupa o mínimo
        if (url != null) c.Navigate(url);
        if (digitar || guardar)
        {
            Digitar(a);
            bool uma = false, pronta = false;
            c.NavigationCompleted += (s, e) => { if (!uma) { uma = true; a.Dono.Digitar(a); a.Dono.BeginInvoke((Action)(() => a.Dono.BeginInvoke((Action)(() => pronta = true)))); } };
            // clicou na página: o endereço sai da frente
            a.Web.GotFocus += (s, e) => { if (pronta && a == a.Dono.Atual) { a.Digitando = false; a.Dono.Endereco(a); } };
        }
        return a;
    }
    // estrela girando no canto de baixo, sobre a cor do site, enquanto a página que caiu volta
    Estrela estrela;
    public void Gira(Aba a, bool sim)
    {
        a.Girando = sim;
        if (estrela == null) { estrela = new Estrela { Dock = DockStyle.Fill, Visible = false }; palco.Controls.Add(estrela); }
        bool ver = Atual != null && Atual.Girando;
        estrela.BackColor = Tema.Fundo; estrela.Visible = ver; if (ver) estrela.BringToFront();
    }
    Aba reserva; bool pronto, preparando;
    async void Prepara()
    {
        if (preparando) return;
        preparando = true;
        await Task.Delay(3000);   // primeiro a aba que a pessoa pediu, sem dividir o computador com ela
        try { if (reserva == null && !IsDisposed) await Abrir(Regras.Site, false, true); } catch { reserva = null; }
        preparando = false;
    }
    // a página carregando não pode tirar o cursor de quem vai digitar
    void Digitar(Aba a) { if (a == Atual && a.Digitando && !IsDisposed) BeginInvoke((Action)(() => { if (a == Atual && a.Digitando) { Activate(); campo.Texto.Focus(); } })); }
    static void ApagaPalavra(TextBox c)
    {
        if (c.SelectionLength > 0) { c.SelectedText = ""; return; }
        int fim = c.SelectionStart, i = fim;
        const string corta = " ./:?=&_-#";
        while (i > 0 && corta.IndexOf(c.Text[i - 1]) >= 0) i--;
        while (i > 0 && corta.IndexOf(c.Text[i - 1]) < 0) i--;
        c.Text = c.Text.Remove(i, fim - i); c.SelectionStart = i;
    }
    /* o programa do HD vai dentro deste: grava na pasta "Servidor HD" do disco escolhido e abre */
    void LigaHD()
    {
        try
        {
            var discos = new System.Collections.Generic.List<System.IO.DriveInfo>();
            var sistema = System.IO.Path.GetPathRoot(Environment.SystemDirectory);
            foreach (var d in System.IO.DriveInfo.GetDrives())
                if (d.IsReady && d.Name != sistema && (d.DriveType == System.IO.DriveType.Fixed || d.DriveType == System.IO.DriveType.Removable)) discos.Add(d);
            /* quem ja tem a pasta vem primeiro; depois o maior */
            discos.Sort((a, b) => { int x = Ja(b).CompareTo(Ja(a)); return x != 0 ? x : b.TotalSize.CompareTo(a.TotalSize); });
            foreach (var d in discos)
            {
                if (!Ja(d) && MessageBox.Show("Ligar o HD " + d.Name + " " + d.VolumeLabel + " neste computador?", "Meu HD", MessageBoxButtons.YesNo) != DialogResult.Yes) continue;
                var pasta = System.IO.Path.Combine(d.Name, "Servidor HD");
                System.IO.Directory.CreateDirectory(pasta);
                foreach (var nome in new[] { "servidor_hd.py", "LIGAR O HD.cmd", "ESVAZIAR LIXEIRA.cmd" })
                    using (var de = System.Reflection.Assembly.GetExecutingAssembly().GetManifestResourceStream(nome))
                    using (var para = System.IO.File.Create(System.IO.Path.Combine(pasta, nome))) de.CopyTo(para);
                System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo(System.IO.Path.Combine(pasta, "LIGAR O HD.cmd")) { UseShellExecute = true, WorkingDirectory = pasta });
                return;
            }
            if (discos.Count == 0) MessageBox.Show("Não há HD ligado neste computador.", "Meu HD");
        }
        catch (Exception ex) { MessageBox.Show("Não consegui ligar o HD: " + ex.Message, "Meu HD"); }
    }
    static bool Ja(System.IO.DriveInfo d) { return System.IO.File.Exists(System.IO.Path.Combine(d.Name, "Servidor HD", "servidor_hd.py")); }
    // o servidor do HD também se atualiza: onde a pasta "Servidor HD" já existe, os arquivos dela ficam iguais aos deste programa (valem quando o servidor ligar de novo)
    static long VersaoHD(string t) { var m = System.Text.RegularExpressions.Regex.Match(t ?? "", "VERSAO_SERVIDOR = (\\d+)"); return m.Success ? long.Parse(m.Groups[1].Value) : 0; }
    public static void AtualizaHD()
    {
        try
        {
            foreach (var d in System.IO.DriveInfo.GetDrives())
            {
                if (!d.IsReady || !Ja(d)) continue;
                var pasta = System.IO.Path.Combine(d.Name, "Servidor HD");
                // só o servidor_hd.py (o .cmd pode estar rodando, e o Windows lê o .cmd aos pedaços); só por um de número maior; troca de uma vez
                var alvo = System.IO.Path.Combine(pasta, "servidor_hd.py");
                try
                {
                    byte[] novo;
                    using (var de = System.Reflection.Assembly.GetExecutingAssembly().GetManifestResourceStream("servidor_hd.py")) { if (de == null) continue; var m = new System.IO.MemoryStream(); de.CopyTo(m); novo = m.ToArray(); }
                    if (VersaoHD(System.Text.Encoding.UTF8.GetString(novo)) <= VersaoHD(System.IO.File.ReadAllText(alvo))) continue;
                    System.IO.File.WriteAllBytes(alvo + ".novo", novo);
                    System.IO.File.Replace(alvo + ".novo", alvo, alvo + ".anterior");
                }
                catch { try { System.IO.File.Delete(alvo + ".novo"); } catch { } }
            }
        }
        catch { }
    }

    async Task MenuExtensoes(Control onde)
    {
        if (Atual == null || Atual.Web.CoreWebView2 == null) return;
        var c = Atual.Web.CoreWebView2;
        var menu = new ContextMenuStrip();
        string loja, id = Extensoes.DaLoja(c.Source, out loja);
        var daqui = menu.Items.Add(id == null ? "Instalar: abra a página de uma extensão na loja" : "Instalar a extensão desta página", null, async (s, e) => await Instalar(() => Extensoes.Baixar(loja, id)));
        daqui.Enabled = id != null;
        menu.Items.Add("Ligar o HD neste computador", null, (s, e) => LigaHD());
        menu.Items.Add(new ToolStripSeparator());
        menu.Items.Add("Abrir a loja do Chrome", null, (s, e) => Vai("https://chromewebstore.google.com/?hl=pt-BR"));
        menu.Items.Add("Abrir a loja do Edge", null, (s, e) => Vai("https://microsoftedge.microsoft.com/addons?hl=pt-BR"));
        menu.Items.Add("Instalar de um arquivo (.crx ou .zip)", null, async (s, e) =>
        {
            using (var d = new OpenFileDialog { Filter = "Extensão (*.crx;*.zip)|*.crx;*.zip" })
                if (d.ShowDialog(this) == DialogResult.OK) await Instalar(() => Task.FromResult(File.ReadAllBytes(d.FileName)));
        });
        try
        {
            var lista = await c.Profile.GetBrowserExtensionsAsync();
            menu.Items.Add(new ToolStripSeparator());
            foreach (var x in lista)
            {
                var ext = x; var dir = Extensoes.Pasta(pasta, ext.Id);
                // as que já vêm no Edge não têm pasta aqui e ficam de fora
                if (dir == null) continue;
                var item = new ToolStripMenuItem((ext.IsEnabled ? "" : "(desligada) ") + ext.Name);
                string janela = Extensoes.Pagina(dir, false), opcoes = Extensoes.Pagina(dir, true);
                if (janela != null) item.DropDownItems.Add("Abrir", null, async (s, e) => await Abrir("chrome-extension://" + ext.Id + "/" + janela));
                if (opcoes != null) item.DropDownItems.Add("Opções", null, async (s, e) => await Abrir("chrome-extension://" + ext.Id + "/" + opcoes));
                item.DropDownItems.Add(ext.IsEnabled ? "Desligar" : "Ligar", null, async (s, e) => { try { await ext.EnableAsync(!ext.IsEnabled); } catch { } });
                item.DropDownItems.Add("Remover", null, async (s, e) => { try { await ext.RemoveAsync(); Extensoes.Esquece(pasta, ext.Id); } catch { } });
                menu.Items.Add(item);
            }
        }
        catch { }
        menu.Show(onde, new Point(onde.Width, onde.Height), ToolStripDropDownDirection.BelowLeft);
    }
    async Task Instalar(Func<Task<byte[]>> pega)
    {
        if (MessageBox.Show("Uma extensão pode ler as páginas que você abre aqui, inclusive o seu site de estudos, onde fica a chave do GitHub. Instale só as que você confia.\n\nInstalar?",
                "Itinerário", MessageBoxButtons.YesNo, MessageBoxIcon.Warning) != DialogResult.Yes) return;
        string dir = null;
        try
        {
            UseWaitCursor = true;
            dir = Extensoes.Desempacota(await pega(), pasta);
            var ext = await Atual.Web.CoreWebView2.Profile.AddBrowserExtensionAsync(dir);
            Extensoes.Anota(pasta, ext.Id, dir);
            UseWaitCursor = false;
            MessageBox.Show(ext.Name + " instalada. Recarregue a página.", "Itinerário");
        }
        catch (Exception erro)
        {
            UseWaitCursor = false;
            try { if (dir != null) Directory.Delete(dir, true); } catch { }
            MessageBox.Show("Não consegui instalar: " + erro.Message, "Itinerário");
        }
    }
    public static int TrocaDe;   // processo da versão anterior, que espera esta ficar pronta para sair da frente
    // a aba da frente já mostrou o site (ou outra página terminou de abrir): avisa a janela anterior e vem para a frente
    async Task Desenhou()
    {
        var t = Stopwatch.StartNew();
        try
        {
            while (t.ElapsedMilliseconds < 15000)
            {
                await Task.Delay(150);
                if (WindowState == FormWindowState.Minimized) break;
                var a = Atual; if (a == null || a.Web.CoreWebView2 == null) continue;
                var r = await a.Web.CoreWebView2.ExecuteScriptAsync("(function(){try{return location.href.indexOf(" + new JavaScriptSerializer().Serialize(Regras.Site) + ")===0?window.__arranque===false&&!document.getElementById('esq'):document.readyState==='complete'}catch(e){return false}})()");
                if (r == "true") { await Task.Delay(250); break; }
            }
        }
        catch { }
        try { using (var e = System.Threading.EventWaitHandle.OpenExisting("Itinerario.CACD.pronta." + TrocaDe)) e.Set(); } catch { }
        TrocaDe = 0;
        // a anterior sai da frente; esta pega o foco
        await Task.Delay(120);
        try { if (!IsDisposed && WindowState != FormWindowState.Minimized) Activate(); } catch { }
    }
    async Task Liga()
    {
        try
        {
            Func<Task<CoreWebView2Environment>> cria = () => CoreWebView2Environment.CreateAsync(null, Path.Combine(pasta, "perfil"), new CoreWebView2EnvironmentOptions { AreBrowserExtensionsEnabled = true, AdditionalBrowserArguments = "--process-per-site" });
            try { amb = await cria(); }
            catch
            {
                if (TrocaDe == 0) throw;
                // a versão anterior ainda está aberta e não deixa dividir o perfil: ela sai e esta tenta de novo
                var de = TrocaDe; TrocaDe = 0;
                try { using (var e = System.Threading.EventWaitHandle.OpenExisting("Itinerario.CACD.pronta." + de)) e.Set(); } catch { }
                await Task.Run(() => { try { Process.GetProcessById(de).WaitForExit(30000); } catch { } });
                amb = await cria();
            }
            if (Volta == null) await Abrir(inicio, true); else await Restaura();
            if (TrocaDe != 0 && Todas[0] == this) await Desenhou();
            Ligado();
            Prepara();
        }
        catch (Exception)
        {
            string tem = null; try { tem = CoreWebView2Environment.GetAvailableBrowserVersionString(); } catch { }
            if (tem != null) MessageBox.Show("Feche o Itinerário que já está aberto e abra de novo.", "Itinerário");
            else
            {
                MessageBox.Show("Falta o componente WebView2 da Microsoft. Vou abrir a página oficial para instalar.", "Itinerário");
                Process.Start("https://developer.microsoft.com/microsoft-edge/webview2/");
            }
            Close();
        }
    }
}

// extensões do Chrome/Edge: baixa o pacote da loja, abre numa pasta dele e entrega ao motor
static class Extensoes
{
    public static string DaLoja(string url, out string loja)
    {
        loja = null;
        var m = Regex.Match(url ?? "", "^https://(chromewebstore\\.google\\.com|microsoftedge\\.microsoft\\.com/addons)/detail/(?:[^/?#]+/)?([a-p]{32})");
        if (!m.Success) return null;
        loja = m.Groups[1].Value.StartsWith("chrome") ? "chrome" : "edge";
        return m.Groups[2].Value;
    }
    public static async Task<byte[]> Baixar(string loja, string id)
    {
        var u = loja == "chrome"
            ? "https://clients2.google.com/service/update2/crx?response=redirect&prodversion=131.0&acceptformat=crx2,crx3&x=id%3D" + id + "%26uc"
            : "https://edge.microsoft.com/extensionwebstorebase/v1/crx?response=redirect&x=id%3D" + id + "%26installsource%3Dondemand%26uc";
        using (var w = new WebClient()) return await w.DownloadDataTaskAsync(u);
    }
    // um .crx é um .zip com um cabeçalho na frente
    static int InicioDoZip(byte[] b)
    {
        if (b.Length > 16 && b[0] == 'C' && b[1] == 'r' && b[2] == '2' && b[3] == '4')
        {
            if (BitConverter.ToInt32(b, 4) == 2) return 16 + BitConverter.ToInt32(b, 8) + BitConverter.ToInt32(b, 12);
            return 12 + BitConverter.ToInt32(b, 8);
        }
        return 0;
    }
    public static string Desempacota(byte[] b, string pasta)
    {
        int i = InicioDoZip(b);
        if (i < 0 || i >= b.Length) throw new Exception("o arquivo não é uma extensão.");
        var raiz = Path.GetFullPath(Path.Combine(pasta, "extensoes", DateTime.Now.Ticks.ToString())) + Path.DirectorySeparatorChar;
        Directory.CreateDirectory(raiz);
        using (var z = new ZipArchive(new MemoryStream(b, i, b.Length - i), ZipArchiveMode.Read))
            foreach (var e in z.Entries)
            {
                if (e.FullName.StartsWith("_metadata/")) continue;
                var alvo = Path.GetFullPath(Path.Combine(raiz, e.FullName));
                if (!alvo.StartsWith(raiz, StringComparison.Ordinal)) throw new Exception("pacote com caminho fora da pasta.");
                if (e.Name == "") { Directory.CreateDirectory(alvo); continue; }
                Directory.CreateDirectory(Path.GetDirectoryName(alvo));
                using (var de = e.Open()) using (var para = File.Create(alvo)) de.CopyTo(para);
            }
        if (!File.Exists(raiz + "manifest.json")) { Directory.Delete(raiz, true); throw new Exception("não achei o manifest.json no pacote."); }
        return raiz.TrimEnd(Path.DirectorySeparatorChar);
    }
    static string Lista(string pasta) { return Path.Combine(pasta, "extensoes", "lista.txt"); }
    public static void Anota(string pasta, string id, string dir) { File.AppendAllText(Lista(pasta), id + "|" + dir + "\n"); }
    public static string Pasta(string pasta, string id)
    {
        if (!File.Exists(Lista(pasta))) return null;
        string achou = null;
        foreach (var l in File.ReadAllLines(Lista(pasta))) if (l.StartsWith(id + "|")) achou = l.Substring(id.Length + 1);
        return achou != null && Directory.Exists(achou) ? achou : null;
    }
    public static void Esquece(string pasta, string id)
    {
        var dir = Pasta(pasta, id);
        var resto = new StringBuilder();
        foreach (var l in File.ReadAllLines(Lista(pasta))) if (!l.StartsWith(id + "|")) resto.Append(l + "\n");
        File.WriteAllText(Lista(pasta), resto.ToString());
        try { if (dir != null) Directory.Delete(dir, true); } catch { }
    }
    // a janelinha (popup) ou a página de opções declarada no manifest
    public static string Pagina(string dir, bool opcoes)
    {
        try
        {
            var texto = Regex.Replace(File.ReadAllText(Path.Combine(dir, "manifest.json")), "(?m)^\\s*//.*$", "");
            var m = new JavaScriptSerializer().Deserialize<Dictionary<string, object>>(texto);
            object o;
            if (opcoes)
            {
                if (m.TryGetValue("options_page", out o)) return ((string)o).TrimStart('/');
                if (m.TryGetValue("options_ui", out o) && ((Dictionary<string, object>)o).TryGetValue("page", out o)) return ((string)o).TrimStart('/');
                return null;
            }
            foreach (var k in new[] { "action", "browser_action", "page_action" })
                if (m.TryGetValue(k, out o) && ((Dictionary<string, object>)o).TryGetValue("default_popup", out o)) return ((string)o).TrimStart('/');
        }
        catch { }
        return null;
    }
}

static class Programa
{
    static string pasta;
    // atualizacao sozinha: se o programa publicado no site for outro, troca o arquivo; vale na proxima abertura
    const string Publicado = "https://rebliug.github.io/itinerario-cacd/baixar/";
    static string Sha(byte[] b)
    {
        using (var h = System.Security.Cryptography.SHA256.Create()) return BitConverter.ToString(h.ComputeHash(b)).Replace("-", "").ToLowerInvariant();
    }
    // versão nova recém-instalada: só fica se abrir de verdade; senão volta para a anterior e não instala essa de novo
    static bool VoltaAnterior(string motivo)
    {
        try
        {
            var marca = Path.Combine(pasta, "a_provar.txt"); var ant = Path.Combine(pasta, "Itinerario.anterior.exe"); var instalado = Path.Combine(pasta, "Itinerario.exe");
            if (!provando || !File.Exists(marca) || !File.Exists(ant)) return false;
            var quero = File.ReadAllText(marca).Split('\n')[0].Trim();
            if (!string.Equals(Application.ExecutablePath, instalado, StringComparison.OrdinalIgnoreCase) || Sha(File.ReadAllBytes(instalado)) != quero) return false;
            File.WriteAllText(Path.Combine(pasta, "versao_ruim.txt"), quero);
            File.AppendAllText(Path.Combine(pasta, "atualizacao.log"), DateTime.Now.ToString("s") + " voltou para a anterior: " + motivo + "\r\n");
            try { File.Delete(instalado + ".ruim"); } catch { }
            File.Move(instalado, instalado + ".ruim");   // o Windows deixa renomear o programa aberto
            File.Copy(ant, instalado, true);
            File.Delete(marca);
            Process.Start(instalado, "--volta " + Process.GetCurrentProcess().Id);   // a anterior espera esta sair e reabre as abas
            return true;
        }
        catch { return false; }
    }
    static bool provando;   // esta abertura é a do programa de verdade com uma versão nova a provar
    public static void Abriu()
    {
        if (!provando) return;
        try
        {
            var marca = Path.Combine(pasta, "a_provar.txt");
            if (File.Exists(marca) && File.ReadAllText(marca).Split('\n')[0].Trim() == Sha(File.ReadAllBytes(Application.ExecutablePath))) File.Delete(marca);
            provando = false;
            File.Delete(Path.Combine(pasta, "Itinerario.exe.ruim"));
        }
        catch { }
    }
    static bool Atualiza(string instalado)
    {
        bool trocou = false;
        try
        {
            var eu = Application.ExecutablePath;
            foreach (var p in new[] { eu, instalado }) { try { File.Delete(p + ".antigo"); } catch { } }
            using (var w = new WebClient())
            {
                var agora = "?t=" + DateTime.UtcNow.Ticks;
                var quero = w.DownloadString(Publicado + "versao.txt" + agora).Trim().ToLowerInvariant();
                if (quero.Length != 64) return false;
                // a versão atual ainda não provou que abre: não troca de novo antes disso
                if (File.Exists(Path.Combine(pasta, "a_provar.txt"))) return false;
                // esta versão já falhou ao abrir aqui e o programa voltou para a anterior: espera sair outra
                try { if (File.ReadAllText(Path.Combine(pasta, "versao_ruim.txt")).Trim() == quero) return false; } catch { }
                byte[] novo = null;
                foreach (var p in new[] { instalado, eu })
                {
                    if (!File.Exists(p) || Sha(File.ReadAllBytes(p)) == quero) continue;
                    if (novo == null)
                    {
                        novo = w.DownloadData(Publicado + "Itinerario.exe" + agora);
                        if (Sha(novo) != quero) return false;
                    }
                    File.WriteAllBytes(p + ".novo", novo);
                    // a versão que está funcionando fica guardada, para voltar se a nova não abrir
                    if (p == instalado) try { File.Copy(p, Path.Combine(pasta, "Itinerario.anterior.exe"), true); } catch { }
                    File.Delete(p + ".antigo");
                    File.Move(p, p + ".antigo");   // o Windows deixa renomear um programa aberto
                    try { File.Move(p + ".novo", p); if (p == instalado) { trocou = true; File.WriteAllText(Path.Combine(pasta, "a_provar.txt"), quero + "\n0"); } } catch { File.Move(p + ".antigo", p); }
                }
            }
        }
        catch { }   // sem internet: tenta na proxima vez
        return trocou;
    }
    [STAThread]
    static void Main(string[] args)
    {
        ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
        pasta = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Itinerario");
        var lib = Path.Combine(pasta, "lib2792");
        Directory.CreateDirectory(lib);
        Solta(lib, "Microsoft.Web.WebView2.Core.dll", "core");
        Solta(lib, "Microsoft.Web.WebView2.WinForms.dll", "forms");
        Solta(lib, "WebView2Loader.dll", IntPtr.Size == 8 ? "l64" : "l86");
        AppDomain.CurrentDomain.AssemblyResolve += (s, e) =>
        {
            var p = Path.Combine(lib, new AssemblyName(e.Name).Name + ".dll");
            return File.Exists(p) ? Assembly.LoadFrom(p) : null;
        };
        // versão nova: se duas aberturas seguidas dela não chegaram ao fim (e nenhuma está aberta agora), volta para a anterior
        try
        {
            var marca = Path.Combine(pasta, "a_provar.txt");
            var normal = args.Length == 0 || args[0] == "--volta" || args[0].StartsWith("itinerario:");
            if (File.Exists(marca) && normal && !Janela.DeTeste && string.Equals(Application.ExecutablePath, Path.Combine(pasta, "Itinerario.exe"), StringComparison.OrdinalIgnoreCase))
            {
                var L = File.ReadAllText(marca).Split('\n'); int n, pid; int.TryParse(L.Length > 1 ? L[1].Trim() : "0", out n); int.TryParse(L.Length > 2 ? L[2].Trim() : "0", out pid);
                bool viva = false;
                try { var eu = Process.GetCurrentProcess(); if (pid > 0 && pid != eu.Id) { var o = Process.GetProcessById(pid); viva = !o.HasExited && o.ProcessName == eu.ProcessName; } } catch { }
                provando = true;
                if (!viva)
                {
                    if (n >= 2 && VoltaAnterior("duas aberturas seguidas não chegaram ao fim")) return;
                    File.WriteAllText(marca, L[0].Trim() + "\n" + (n + 1) + "\n" + Process.GetCurrentProcess().Id);
                }
            }
        }
        catch { }
        AppDomain.CurrentDomain.UnhandledException += (s, e) => VoltaAnterior("erro: " + e.ExceptionObject);
        Application.ThreadException += (s, e) => { if (!VoltaAnterior("erro: " + e.Exception.Message)) MessageBox.Show("Erro: " + e.Exception.Message, "Itinerário"); else Application.Exit(); };
        try { Abre(args, lib); }
        catch (Exception x) { if (!VoltaAnterior("erro ao abrir: " + x.Message)) throw; }
    }
    [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
    static void Solta(string lib, string nome, string recurso)
    {
        var p = Path.Combine(lib, nome);
        if (File.Exists(p)) return;
        using (var i = Assembly.GetExecutingAssembly().GetManifestResourceStream(recurso))
        using (var o = File.Create(p)) i.CopyTo(o);
    }
    static string Grupo { get { return Janela.DeTeste ? "Itinerario.CACD.Teste" : "Itinerario.CACD"; } }
    [DllImport("shell32.dll", CharSet = CharSet.Unicode)] static extern int SetCurrentProcessExplicitAppUserModelID(string id);
    [DllImport("shell32.dll")] static extern int GetCurrentProcessExplicitAppUserModelID(out IntPtr id);
    [StructLayout(LayoutKind.Sequential, Pack = 4)] struct Chave { public Guid Formato; public int Id; }
    [StructLayout(LayoutKind.Sequential)] struct Valor { public ushort Tipo, r1, r2, r3; public IntPtr Texto, resto; }
    [ComImport, Guid("886D8EEB-8CF2-4446-8D02-CDBA1DBDCF99"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface IPropriedades { void GetCount(out uint n); void GetAt(uint i, out Chave c); void GetValue(ref Chave c, out Valor v); void SetValue(ref Chave c, ref Valor v); void Commit(); }
    [ComImport, Guid("00021401-0000-0000-C000-000000000046")] class Atalhos { }
    static Chave ChaveGrupo() { return new Chave { Formato = new Guid("9F4C2855-9F79-4B39-A8D0-E1D42DE1D5F3"), Id = 5 }; }
    // o atalho leva o mesmo nome do programa, para o ícone fixado e a janela aberta serem um só
    static string Marca(string atalho, bool gravar)
    {
        try
        {
            var o = (System.Runtime.InteropServices.ComTypes.IPersistFile)new Atalhos();
            o.Load(atalho, gravar ? 2 : 0);
            var p = (IPropriedades)o; var c = ChaveGrupo(); Valor v;
            p.GetValue(ref c, out v);
            var atual = v.Tipo == 31 ? Marshal.PtrToStringUni(v.Texto) : "";
            if (!gravar || atual == Grupo) return atual;
            var novo = new Valor { Tipo = 31, Texto = Marshal.StringToCoTaskMemUni(Grupo) };
            p.SetValue(ref c, ref novo); p.Commit(); o.Save(atalho, true);
            Marshal.FreeCoTaskMem(novo.Texto);
            return Grupo;
        }
        catch (Exception e) { return "erro: " + e.Message; }
    }
    static void Abre(string[] args, string lib)
    {
        CoreWebView2Environment.SetLoaderDllFolderPath(lib);
        SetProcessDPIAware();
        try { SetCurrentProcessExplicitAppUserModelID(Grupo); } catch { }
        Application.EnableVisualStyles();
        if (args.Length > 1 && args[0] == "--teste") { Teste(args).GetAwaiter().GetResult(); return; }
        if (args.Length > 1 && args[0] == "--teste-abas") { TesteAbas(args[1]); return; }
        if (args.Length > 1 && args[0] == "--roteiro") { Roteiro(args[1]); return; }
        if (Janela.DeTeste) return;   // a versão de teste só roda nos testes: não instala nem mexe no programa de verdade
        var inicio = Regras.Site;
        Dictionary<string, object> volta = null;
        bool atualizado = args.Length > 1 && args[0] == "--volta";
        // troca de versão sem piscar: a janela anterior continua na tela até esta desenhar por trás dela
        Rectangle onde = Rectangle.Empty; bool max = false;
        if (atualizado && args.Length > 3 && args[2] == "--troca")
            try { var n = args[3].Split(','); onde = new Rectangle(int.Parse(n[0]), int.Parse(n[1]), int.Parse(n[2]), int.Parse(n[3])); max = n[4] == "1"; Janela.TrocaDe = int.Parse(args[1]); } catch { Janela.TrocaDe = 0; }
        if (atualizado && Janela.TrocaDe == 0) try { Process.GetProcessById(int.Parse(args[1])).WaitForExit(20000); } catch { }
        // a janela anterior some na hora ao fechar, mas ainda guarda as abas por até 1,5 s: espera ela terminar antes de ler a sessão
        try
        {
            var eu = Process.GetCurrentProcess();
            foreach (var p in Process.GetProcessesByName(eu.ProcessName))
                if (p.Id != eu.Id && p.MainWindowHandle == IntPtr.Zero) p.WaitForExit(2500);
        }
        catch { }
        // abre onde parou da última vez (menos quando veio de um link de entrada)
        if (args.Length == 0 || atualizado)
        {
            for (int k = 0; k < 4 && volta == null; k++)
                try { volta = new JavaScriptSerializer { MaxJsonLength = int.MaxValue }.Deserialize<Dictionary<string, object>>(File.ReadAllText(Path.Combine(pasta, "sessao.json"))); } catch { if (k < 3) System.Threading.Thread.Sleep(150); }
            if (volta != null && !atualizado) volta["min"] = false;
        }
        Conf.Le(pasta);
        Instala();
        var m = args.Length > 0 ? Regex.Match(args[0], "^itinerario://entrar/?\\?d=([A-Za-z0-9_-]{20,4000})/?$") : null;
        if (m != null && m.Success)
        {
            var d = m.Groups[1].Value;
            var quem = "";
            try
            {
                var b = d.Replace('-', '+').Replace('_', '/'); while (b.Length % 4 != 0) b += "=";
                quem = Regex.Match(Encoding.UTF8.GetString(Convert.FromBase64String(b)), "\"i\":\"([A-Za-z0-9-]{1,39})\"").Groups[1].Value;
            }
            catch { }
            if (MessageBox.Show(quem != "" ? "Usar as configurações da conta do GitHub " + quem + "?" : "Usar estas configurações? Só aceite se veio do seu site.",
                    "Itinerário", MessageBoxButtons.YesNo) == DialogResult.Yes)
                inicio = Regras.Site + "?e=" + DateTime.Now.Ticks + "#entrar=" + d;
        }
        var janela = new Janela(pasta, inicio);
        janela.Volta = volta;
        if (Janela.TrocaDe != 0 && onde.Width > 100 && onde.Height > 100 && SystemInformation.VirtualScreen.IntersectsWith(onde))
        { janela.StartPosition = FormStartPosition.Manual; janela.WindowState = FormWindowState.Normal; janela.Bounds = onde; if (max) janela.WindowState = FormWindowState.Maximized; }
        var t = new System.Threading.Thread(() =>
        {
            var instalado = Path.Combine(pasta, "Itinerario.exe");
            // confere na abertura e de 5 em 5 minutos (o arquivo de versão tem 65 bytes)
            while (true)
            {
                if (Atualiza(instalado)) { Janela.Pendente = true; return; }
                System.Threading.Thread.Sleep(30 * 1000);
            }
        }) { IsBackground = true };
        janela.Shown += (s, e) => t.Start();
        janela.Show();
        Application.Run(new ApplicationContext());
    }
    // teste guiado: segue o roteiro.txt da pasta dada, num perfil separado (sem as contas da pessoa).
    // Só aceita pasta temporária, e não abre porta nenhuma para fora.
    static void Roteiro(string dir)
    {
        dir = Path.GetFullPath(dir);
        if (!dir.StartsWith(Path.GetFullPath(Path.GetTempPath()), StringComparison.OrdinalIgnoreCase)) return;
        var saida = Path.Combine(dir, "resultado.txt"); File.WriteAllText(saida, "");
        Action<string> diz = t => File.AppendAllText(saida, t + "\r\n");
        var j = new Janela(dir, "about:blank");
        var sessao = Path.Combine(dir, "sessao.json");
        if (File.Exists(sessao)) j.Volta = new JavaScriptSerializer { MaxJsonLength = int.MaxValue }.Deserialize<Dictionary<string, object>>(File.ReadAllText(sessao));
        var relogio = Stopwatch.StartNew(); bool temVolta = j.Volta != null;
        j.Shown += async (s, e) =>
        {
            try
            {
                if (temVolta)
                {
                    while (relogio.ElapsedMilliseconds < 30000 && (j.Atual == null || j.Atual.Web.CoreWebView2 == null || !j.Atual.Web.CoreWebView2.Source.StartsWith("http"))) await Task.Delay(20);
                    diz("ativa comecou em " + relogio.ElapsedMilliseconds + " ms");
                }
                await Task.Delay(4000);
                if (temVolta) diz("ordem=" + string.Join(" ", j.Abas.Select(x => x.Nome).ToArray()) + " atual=" + j.Abas.IndexOf(j.Atual));
                foreach (var linha in File.ReadAllLines(Path.Combine(dir, "roteiro.txt"), Encoding.UTF8))
                {
                    int i = linha.IndexOf(' '); if (i < 0) continue;
                    string que = linha.Substring(0, i), v = linha.Substring(i + 1);
                    var c = j.Atual.Web.CoreWebView2;
                    if (que == "abrir") c.Navigate(v);
                    else if (que == "esperar") await Task.Delay(int.Parse(v));
                    else if (que == "js") diz(await c.ExecuteScriptAsync(v));
                    else if (que == "foto") using (var f = File.Create(Path.Combine(dir, Path.GetFileName(v)))) await c.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png, f);
                    else if (que == "pesquisa") j.PesquisaNova(v);   // como arrastar o texto para a barra de abas
                    else if (que == "nova") await j.Abrir(v);
                    else if (que == "descarta") { Janela.MinutosParaDescartar = 0; await j.Economiza(); Janela.MinutosParaDescartar = 30; }
                    else if (que == "mem") { long m = 0; foreach (var pi in j.Atual.Web.CoreWebView2.Environment.GetProcessInfos()) try { m += Process.GetProcessById(pi.ProcessId).PrivateMemorySize64; } catch { } diz("memoria=" + m / 1048576 + " MB"); }
                    else if (que == "abas") diz("abas=" + j.Abas.Count + " atual=" + (j.Atual.Web.CoreWebView2 == null ? "" : j.Atual.Web.CoreWebView2.Source));
                    else if (que == "escuro") { Tema.Escuro = v == "1"; j.AplicaTema(); diz("escuro=" + Tema.Escuro + " cor=" + j.BackColor.ToArgb().ToString("X")); }
                    else if (que == "aba") { int n; if (int.TryParse(v, out n) && n >= 0 && n < j.Abas.Count) j.Mostra(j.Abas[n]); }
                }
                diz("fim");
            }
            catch (Exception x) { diz("ERRO " + x.Message); }
            foreach (var x in Janela.Todas.ToArray()) x.Close();
            Application.ExitThread();
        };
        j.Show();
        Application.Run(new ApplicationContext());
    }
    static void TesteAbas(string dir)
    {
        Directory.CreateDirectory(dir);
        var saida = Path.Combine(dir, "resultado.txt"); File.WriteAllText(saida, "");
        Action<string> diz = t => File.AppendAllText(saida, t + "\r\n");
        var j = new Janela(dir, "about:blank");
        j.Shown += async (s, e) =>
        {
            try
            {
                await Task.Delay(9000);
                for (int k = 0; k < 2; k++)
                {
                    var antes = await j.LarguraReserva();
                    var rel = Stopwatch.StartNew();
                    var n = await j.Abrir(Regras.Site, true);
                    var v = await n.Web.CoreWebView2.ExecuteScriptAsync("window.__arranque===false&&document.getElementById('app').children.length>0");
                    diz("nova aba: " + rel.ElapsedMilliseconds + " ms pronta=" + v + " largura antes=" + antes + " depois=" + await n.Web.CoreWebView2.ExecuteScriptAsync("innerWidth+'x'+innerHeight"));
                    j.Fecha(n); await Task.Delay(3000);
                }
                var a = await j.Abrir("about:blank"); await Task.Delay(2000);
                await a.Web.CoreWebView2.ExecuteScriptAsync("window.marca=7");
                var area = Screen.PrimaryScreen.WorkingArea;
                j.LargaAba(a, new Point(area.Left + area.Width / 2, area.Top + area.Height / 2)); await Task.Delay(2500);
                IntPtr meu; GetCurrentProcessExplicitAppUserModelID(out meu);
                var lnk = Path.Combine(dir, "teste.lnk");
                var sh = Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
                var at = sh.GetType().InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, sh, new object[] { lnk });
                at.GetType().InvokeMember("TargetPath", BindingFlags.SetProperty, null, at, new object[] { Application.ExecutablePath });
                at.GetType().InvokeMember("Save", BindingFlags.InvokeMethod, null, at, null);
                Marca(lnk, true);
                diz("grupo=" + Marshal.PtrToStringUni(meu) + " atalho=" + Marca(lnk, false));
                diz("sessao=" + File.Exists(Path.Combine(dir, "sessao.json")) + " separou: janelas=" + Janela.Todas.Count + " abas=" + j.Abas.Count + "+" + a.Dono.Abas.Count + " pagina=" + await a.Web.CoreWebView2.ExecuteScriptAsync("window.marca") + " visivel=" + a.Web.Visible);
                var nova = a.Dono; var r = j.FaixaNaTela();
                nova.LargaAba(a, new Point(r.Left + r.Width / 2, r.Top + r.Height / 2)); await Task.Delay(2500);
                diz("voltou: janelas=" + Janela.Todas.Count + " abas=" + j.Abas.Count + " mesma=" + (a.Dono == j) + " pagina=" + await a.Web.CoreWebView2.ExecuteScriptAsync("window.marca") + " visivel=" + a.Web.Visible);
            }
            catch (Exception x) { diz("ERRO " + x); }
            foreach (var x in Janela.Todas.ToArray()) x.Close();
            Application.ExitThread();
        };
        j.Show();
        Application.Run(new ApplicationContext());
    }
    // copia o programa para a pasta dele, cria o atalho na área de trabalho e registra o itinerario://
    static string Instala()
    {
        var alvo = Path.Combine(pasta, "Itinerario.exe");
        try
        {
            var eu = Application.ExecutablePath;
            if (!string.Equals(eu, alvo, StringComparison.OrdinalIgnoreCase)) File.Copy(eu, alvo, true);
        }
        catch { if (!File.Exists(alvo)) alvo = Application.ExecutablePath; }
        try
        {
            using (var k = Registry.CurrentUser.CreateSubKey("Software\\Classes\\itinerario"))
            {
                k.SetValue("", "URL:Itinerario"); k.SetValue("URL Protocol", "");
                using (var c = k.CreateSubKey("shell\\open\\command")) c.SetValue("", "\"" + alvo + "\" \"%1\"");
            }
            var t = Type.GetTypeFromProgID("WScript.Shell");
            var sh = Activator.CreateInstance(t);
            var at = t.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, sh, new object[] { Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "Itinerário.lnk") });
            at.GetType().InvokeMember("TargetPath", BindingFlags.SetProperty, null, at, new object[] { alvo });
            at.GetType().InvokeMember("Save", BindingFlags.InvokeMethod, null, at, null);
            var area = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
            var fixados = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Microsoft\\Internet Explorer\\Quick Launch\\User Pinned\\TaskBar");
            foreach (var pasta2 in new[] { area, fixados })
                if (Directory.Exists(pasta2))
                    foreach (var a in Directory.GetFiles(pasta2, "Itiner*.lnk")) Marca(a, true);
        }
        catch { }
        return alvo;
    }
    static async Task Teste(string[] args)
    {
        var o = new StringBuilder();
        for (int i = 2; i < args.Length; i++)
        {
            var u = new Uri(args[i]); var v = Regras.Video(u);
            var ok = Regras.SiteLivre(u) && !Regras.Short(u) && (v == null || await Regras.Educativo(v));
            o.AppendLine((ok ? "abre     " : "bloqueia ") + args[i]);
        }
        try { o.AppendLine("WebView2 " + CoreWebView2Environment.GetAvailableBrowserVersionString()); }
        catch (Exception e) { o.AppendLine("sem WebView2: " + e.Message); }
        File.WriteAllText(args[1], o.ToString());
    }
}
