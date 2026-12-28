package br.guilber.itinerario;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.*;
import android.widget.FrameLayout;

/* O site dentro de um app: a caneta chega direto do Android, e o botão nunca vira seleção de texto. */
public class Principal extends Activity {
    static final String SITE = "https://rebliug.github.io/itinerario-cacd/";
    static final String CASA = "rebliug.github.io";
    Tela web; FrameLayout raiz; View cheia; WebChromeClient.CustomViewCallback fecha;
    ValueCallback<Uri[]> arquivo; PermissionRequest pedido;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        raiz = new FrameLayout(this);
        raiz.setFitsSystemWindows(true);
        web = new Tela(this);
        raiz.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(raiz);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString().replace("; wv", "") + " ItinApp/1");
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);
        web.addJavascriptInterface(web, "ItinApp");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (!r.isForMainFrame() || CASA.equals(r.getUrl().getHost())) return false;
                fora(r.getUrl()); return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (arquivo != null) arquivo.onReceiveValue(null);
                arquivo = cb;
                try { startActivityForResult(p.createIntent(), 1); }
                catch (Exception e) { arquivo = null; return false; }
                return true;
            }
            @Override public void onShowCustomView(View v, CustomViewCallback cb) {
                cheia = v; fecha = cb;
                raiz.addView(v, new FrameLayout.LayoutParams(-1, -1));
                web.setVisibility(View.INVISIBLE); barras(false);
            }
            @Override public void onHideCustomView() { saiDaTelaCheia(); }
            @Override public void onPermissionRequest(PermissionRequest r) {
                boolean soSom = r.getResources().length == 1 && PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r.getResources()[0]);
                if (!soSom || !CASA.equals(r.getOrigin().getHost())) { r.deny(); return; }
                if (checkSelfPermission("android.permission.RECORD_AUDIO") == PackageManager.PERMISSION_GRANTED) r.grant(r.getResources());
                else { pedido = r; requestPermissions(new String[]{"android.permission.RECORD_AUDIO"}, 2); }
            }
        });
        web.setDownloadListener((url, ua, cd, tipo, n) -> { if (url.startsWith("http")) fora(Uri.parse(url)); });
        if (b == null || web.restoreState(b) == null) web.loadUrl(SITE);
        if (b == null) configura(getIntent());
    }

    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); configura(i); }

    /* itinerario://entrar?d=... : as configurações que o site passa para o app, sempre com confirmação */
    void configura(Intent i) {
        Uri u = i == null ? null : i.getData();
        if (u == null || !"itinerario".equals(u.getScheme())) return;
        final String d = u.getQueryParameter("d");
        i.setData(null);
        if (d == null || !d.matches("[A-Za-z0-9_-]{20,4000}")) return;
        String quem = "";
        try { quem = new org.json.JSONObject(new String(android.util.Base64.decode(d, android.util.Base64.URL_SAFE), "UTF-8")).optString("i"); }
        catch (Exception e) { return; }
        new android.app.AlertDialog.Builder(this)
            .setTitle("Usar estas configurações?")
            .setMessage(quem.matches("[A-Za-z0-9-]{1,39}") ? "Conta do GitHub: " + quem : "Conta não identificada. Só aceite se veio do seu site.")
            .setPositiveButton("Usar", (x, y) -> web.loadUrl(SITE + "?e=" + System.currentTimeMillis() + "#entrar=" + d))
            .setNegativeButton("Cancelar", null).show();
    }

    void fora(Uri u) { try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { } }

    void barras(boolean mostra) {
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            if (mostra) c.show(WindowInsets.Type.systemBars());
            else { c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); c.hide(WindowInsets.Type.systemBars()); }
        } else getWindow().getDecorView().setSystemUiVisibility(mostra ? 0 : 0x1006);
    }

    void saiDaTelaCheia() {
        if (cheia == null) return;
        raiz.removeView(cheia); cheia = null; web.setVisibility(View.VISIBLE); barras(true);
        fecha.onCustomViewHidden();
    }

    @Override protected void onActivityResult(int q, int r, Intent d) {
        if (q == 1 && arquivo != null) { arquivo.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(r, d)); arquivo = null; }
    }
    @Override public void onRequestPermissionsResult(int q, String[] p, int[] r) {
        if (q != 2 || pedido == null) return;
        if (r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED) pedido.grant(pedido.getResources()); else pedido.deny();
        pedido = null;
    }
    @Override public void onBackPressed() {
        if (cheia != null) saiDaTelaCheia();
        else if (web.canGoBack()) web.goBack();
        else moveTaskToBack(true);
    }
    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override protected void onPause() { super.onPause(); web.onPause(); CookieManager.getInstance().flush(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
}
