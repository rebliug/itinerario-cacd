// Itinerário para Windows: navegador de estudo (motor Chromium do próprio Windows, WebView2).
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Reflection;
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
        "cambridge.org", "oxfordlearnersdictionaries.com", "merriam-webster.com", "khanacademy.org", "claude.ai" };
    static readonly Dictionary<string, bool> videos = new Dictionary<string, bool>();

    public static bool Casa(string host, string d) { return host == d || host.EndsWith("." + d); }
    public static bool SiteLivre(Uri u)
    {
        if (u.Scheme != "https" && u.Scheme != "http") return false;
        foreach (var d in Livres) if (Casa(u.Host.ToLowerInvariant(), d)) return true;
        return false;
    }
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

class Aba
{
    public WebView2 Web = new WebView2 { Dock = DockStyle.Fill, Visible = false };
    public Panel Guia = new Panel { Height = 32, Margin = new Padding(0, 4, 2, 0), Cursor = Cursors.Hand };
    public Label Nome = new Label { Dock = DockStyle.Fill, TextAlign = ContentAlignment.MiddleLeft, AutoEllipsis = true, Padding = new Padding(8, 0, 0, 0), Text = "Nova aba", UseMnemonic = false };
    public Button X = new Button { Text = "\u00d7", Dock = DockStyle.Right, Width = 30, FlatStyle = FlatStyle.Flat, AccessibleName = "Fechar aba", TabStop = false };
}

class Janela : Form
{
    static readonly Color Fundo = Color.FromArgb(13, 54, 64), Ativa = Color.FromArgb(232, 240, 241), Parada = Color.FromArgb(30, 82, 94);
    const string Nova = "about:blank";
    readonly TextBox barra = new TextBox { Dock = DockStyle.Fill, Font = new Font("Segoe UI", 11f), BorderStyle = BorderStyle.FixedSingle };
    readonly Panel palco = new Panel { Dock = DockStyle.Fill };
    readonly FlowLayoutPanel tira = new FlowLayoutPanel { Dock = DockStyle.Top, Height = 36, WrapContents = false, BackColor = Fundo, Padding = new Padding(4, 0, 0, 0) };
    readonly Button mais;
    readonly List<Aba> abas = new List<Aba>();
    readonly string pasta, inicio;
    CoreWebView2Environment amb;
    Aba at;

    public Janela(string pasta, string inicio)
    {
        this.pasta = pasta; this.inicio = inicio;
        Text = "Itinerário"; Width = 1200; Height = 800; WindowState = FormWindowState.Maximized; KeyPreview = true;
        try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }
        var topo = new TableLayoutPanel { Dock = DockStyle.Top, Height = 40, ColumnCount = 5, Padding = new Padding(4, 3, 4, 3), BackColor = Ativa };
        for (int i = 0; i < 4; i++) topo.ColumnStyles.Add(new ColumnStyle(SizeType.Absolute, 40));
        topo.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 100));
        topo.Controls.Add(Botao("\u2190", "Voltar", () => { if (at != null && at.Web.CanGoBack) at.Web.GoBack(); }), 0, 0);
        topo.Controls.Add(Botao("\u2192", "Avançar", () => { if (at != null && at.Web.CanGoForward) at.Web.GoForward(); }), 1, 0);
        topo.Controls.Add(Botao("\u21bb", "Recarregar", () => { if (at != null && at.Web.CoreWebView2 != null) at.Web.Reload(); }), 2, 0);
        topo.Controls.Add(Botao("\u2302", "Itinerário", () => Vai(Regras.Site)), 3, 0);
        topo.Controls.Add(barra, 4, 0);
        barra.KeyDown += (s, e) => { if (e.KeyCode == Keys.Enter) { e.SuppressKeyPress = true; Digitado(barra.Text.Trim()); } };
        mais = Botao("+", "Nova aba", async () => await Abrir(Regras.Site));
        mais.Dock = DockStyle.None; mais.Size = new Size(36, 32); mais.Margin = new Padding(2, 4, 0, 0); mais.ForeColor = Color.White;
        tira.Controls.Add(mais);
        tira.Resize += (s, e) => Ajusta();
        Controls.Add(palco); Controls.Add(topo); Controls.Add(tira);
        KeyDown += Atalho;
        Load += async (s, e) => await Liga();
    }
    Button Botao(string t, string nome, Action a)
    {
        var b = new Button { Text = t, AccessibleName = nome, Dock = DockStyle.Fill, FlatStyle = FlatStyle.Flat, ForeColor = Fundo, Font = new Font("Segoe UI Symbol", 12f), Margin = new Padding(0) };
        b.FlatAppearance.BorderSize = 0; b.Click += (s, e) => a(); return b;
    }
    async void Atalho(object s, KeyEventArgs e)
    {
        if (!e.Control) return;
        var k = e.KeyCode;
        if (k != Keys.T && k != Keys.W && k != Keys.Tab && k != Keys.L) return;
        e.Handled = true; e.SuppressKeyPress = true;
        if (k == Keys.T) await Abrir(Regras.Site);
        else if (k == Keys.W) Fecha(at);
        else if (k == Keys.L) { barra.Focus(); barra.SelectAll(); }
        else if (abas.Count > 1) Mostra(abas[(abas.IndexOf(at) + (e.Shift ? abas.Count - 1 : 1)) % abas.Count]);
    }
    void Digitado(string t)
    {
        if (t == "") return;
        if (!t.Contains("://")) t = !t.Contains(" ") && t.Contains(".") ? "https://" + t : "https://www.google.com/search?safe=active&q=" + Uri.EscapeDataString(t);
        Vai(t);
    }
    void Vai(string u) { try { at.Web.CoreWebView2.Navigate(u); } catch { } }
    static void Bloqueia(CoreWebView2 c, string motivo)
    {
        c.NavigateToString("<meta charset=utf-8><title>Bloqueado</title><body style='font:600 22px Segoe UI;background:#0d3640;color:#fff;text-align:center;padding-top:20vh'>" + WebUtility.HtmlEncode(motivo) + "</body>");
    }
    void Ajusta()
    {
        if (abas.Count == 0) return;
        int w = Math.Max(70, Math.Min(230, (tira.ClientSize.Width - 50) / abas.Count - 2));
        foreach (var a in abas) a.Guia.Width = w;
    }
    void Mostra(Aba a)
    {
        at = a;
        foreach (var x in abas)
        {
            bool sim = x == a;
            x.Web.Visible = sim;
            x.Guia.BackColor = sim ? Ativa : Parada;
            x.Nome.ForeColor = x.X.ForeColor = sim ? Fundo : Color.White;
        }
        Titulo(a);
        if (a.Web.CoreWebView2 != null) { Endereco(a); a.Web.Focus(); }
    }
    void Titulo(Aba a) { if (a == at) Text = a.Nome.Text + " - Itinerário"; }
    void Endereco(Aba a) { var s = a.Web.CoreWebView2.Source; if (a == at) barra.Text = s.StartsWith("data:") || s == Nova ? "" : s; }
    void Fecha(Aba a)
    {
        if (a == null) return;
        int i = abas.IndexOf(a); if (i < 0) return;
        abas.RemoveAt(i); tira.Controls.Remove(a.Guia); palco.Controls.Remove(a.Web);
        a.Web.Dispose(); a.Guia.Dispose();
        if (abas.Count == 0) { Close(); return; }
        Ajusta();
        if (at == a) Mostra(abas[Math.Min(i, abas.Count - 1)]);
    }
    // cria a aba; url nulo = a própria página que pediu a janela vai preencher
    async Task<Aba> Abrir(string url)
    {
        if (amb == null) return null;
        var a = new Aba();
        a.X.FlatAppearance.BorderSize = 0;
        a.Guia.Controls.Add(a.Nome); a.Guia.Controls.Add(a.X);
        a.Nome.Click += (s, e) => Mostra(a);
        a.Nome.MouseUp += (s, e) => { if (e.Button == MouseButtons.Middle) Fecha(a); };
        a.X.Click += (s, e) => Fecha(a);
        abas.Add(a); tira.Controls.Add(a.Guia); tira.Controls.SetChildIndex(mais, tira.Controls.Count - 1);
        palco.Controls.Add(a.Web);
        Ajusta(); Mostra(a);
        await a.Web.EnsureCoreWebView2Async(amb);
        a.Web.KeyDown += Atalho;
        var c = a.Web.CoreWebView2;
        c.Settings.AreDevToolsEnabled = false;
        c.Settings.UserAgent = c.Settings.UserAgent + " ItinApp/1";
        c.NavigationStarting += async (s, e) =>
        {
            Uri u; if (!Uri.TryCreate(e.Uri, UriKind.Absolute, out u)) return;
            if (u.Scheme == "data" || u.Scheme == "about") return;
            if (!Regras.SiteLivre(u)) { e.Cancel = true; Bloqueia(c, u.Host + " está bloqueado: aqui só entra estudo."); return; }
            if (Regras.Short(u)) { e.Cancel = true; Bloqueia(c, "Shorts está bloqueado."); return; }
            var v = Regras.Video(u);
            if (v != null && !await Regras.Educativo(v)) Bloqueia(c, "Este vídeo não está marcado como educativo.");
        };
        // o YouTube troca de vídeo sem abrir página nova
        c.SourceChanged += async (s, e) =>
        {
            Endereco(a);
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
            var n = await Abrir(null);
            e.NewWindow = n.Web.CoreWebView2; e.Handled = true; espera.Complete();
        };
        c.WindowCloseRequested += (s, e) => BeginInvoke((Action)(() => Fecha(a)));
        c.DocumentTitleChanged += (s, e) => { a.Nome.Text = c.DocumentTitle == "" ? "Nova aba" : c.DocumentTitle; Titulo(a); };
        if (url != null) c.Navigate(url);
        return a;
    }
    async Task Liga()
    {
        try
        {
            amb = await CoreWebView2Environment.CreateAsync(null, Path.Combine(pasta, "perfil"));
            await Abrir(inicio);
        }
        catch (Exception)
        {
            MessageBox.Show("Falta o componente WebView2 da Microsoft. Vou abrir a página oficial para instalar.", "Itinerário");
            Process.Start("https://developer.microsoft.com/microsoft-edge/webview2/"); Close();
        }
    }
}

static class Programa
{
    static string pasta;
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
        Abre(args, lib);
    }
    static void Solta(string lib, string nome, string recurso)
    {
        var p = Path.Combine(lib, nome);
        if (File.Exists(p)) return;
        using (var i = Assembly.GetExecutingAssembly().GetManifestResourceStream(recurso))
        using (var o = File.Create(p)) i.CopyTo(o);
    }
    static void Abre(string[] args, string lib)
    {
        CoreWebView2Environment.SetLoaderDllFolderPath(lib);
        Application.EnableVisualStyles();
        if (args.Length > 1 && args[0] == "--teste") { Teste(args).GetAwaiter().GetResult(); return; }
        var inicio = Regras.Site;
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
        Application.Run(new Janela(pasta, inicio));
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
