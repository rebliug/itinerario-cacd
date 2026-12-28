package br.guilber.itinerario;

import android.content.Context;
import android.view.MotionEvent;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

/* Tira o botão da S Pen dos avisos antes de entregar à página, e conta à página que ele estava apertado. */
public class Tela extends WebView {
    /* apertado no momento em que a ponta encostou: vale até a ponta levantar */
    private volatile boolean borracha;
    private boolean encostada, apertadoNoAr, canetaPorUltimo;
    private long desde;
    private float ux, uy;

    public Tela(Context c) {
        super(c);
        setOnLongClickListener(v -> canetaPorUltimo);
    }

    @JavascriptInterface public boolean botao() { return borracha; }

    private static boolean caneta(MotionEvent e) {
        int t = e.getToolType(0);
        return t == MotionEvent.TOOL_TYPE_STYLUS || t == MotionEvent.TOOL_TYPE_ERASER;
    }
    private static boolean apertado(MotionEvent e) {
        int b = MotionEvent.BUTTON_STYLUS_PRIMARY | MotionEvent.BUTTON_STYLUS_SECONDARY | MotionEvent.BUTTON_SECONDARY;
        return (e.getButtonState() & b) != 0 || e.getToolType(0) == MotionEvent.TOOL_TYPE_ERASER;
    }

    /* cópia do aviso como caneta comum: sem botão. 211 a 214 são os avisos da Samsung para caneta encostada com botão */
    private static MotionEvent limpa(MotionEvent e) {
        int a = e.getAction();
        int m = a & MotionEvent.ACTION_MASK;
        if (m >= 211 && m <= 214) a = m - 211;
        int n = e.getPointerCount();
        MotionEvent.PointerProperties[] p = new MotionEvent.PointerProperties[n];
        MotionEvent.PointerCoords[] c = new MotionEvent.PointerCoords[n];
        for (int i = 0; i < n; i++) {
            p[i] = new MotionEvent.PointerProperties(); e.getPointerProperties(i, p[i]);
            if (p[i].toolType == MotionEvent.TOOL_TYPE_ERASER) p[i].toolType = MotionEvent.TOOL_TYPE_STYLUS;
            c[i] = new MotionEvent.PointerCoords();
        }
        int h = e.getHistorySize();
        for (int i = 0; i < n; i++) if (h > 0) e.getHistoricalPointerCoords(i, 0, c[i]); else e.getPointerCoords(i, c[i]);
        MotionEvent o = MotionEvent.obtain(e.getDownTime(), h > 0 ? e.getHistoricalEventTime(0) : e.getEventTime(), a, n, p, c,
                e.getMetaState(), 0, e.getXPrecision(), e.getYPrecision(), e.getDeviceId(), e.getEdgeFlags(), e.getSource(), e.getFlags());
        for (int k = 1; k <= h; k++) {
            for (int i = 0; i < n; i++) if (k < h) e.getHistoricalPointerCoords(i, k, c[i]); else e.getPointerCoords(i, c[i]);
            o.addBatch(k < h ? e.getHistoricalEventTime(k) : e.getEventTime(), c, e.getMetaState());
        }
        return o;
    }

    @Override public boolean dispatchTouchEvent(MotionEvent e) {
        canetaPorUltimo = caneta(e);
        if (!canetaPorUltimo) return super.dispatchTouchEvent(e);
        int a = e.getActionMasked();
        boolean samsung = a >= 211 && a <= 214;
        if (a == MotionEvent.ACTION_DOWN || a == 211) {
            encostada = true;
            borracha = samsung || apertado(e) || apertadoNoAr;
            apertadoNoAr = false; desde = 0;
        }
        boolean r;
        if (borracha || samsung || apertado(e)) {
            MotionEvent o = limpa(e);
            r = super.dispatchTouchEvent(o);
            o.recycle();
        } else r = super.dispatchTouchEvent(e);
        /* não zera a borracha aqui: a página ainda vai ler; o próximo encostar decide de novo */
        if (a == MotionEvent.ACTION_UP || a == MotionEvent.ACTION_CANCEL || a == 212 || a == 214) {
            encostada = false;
            apertadoNoAr = apertado(e) || a == 212; desde = 0; /* levantou com o botão: soltar depois não é clique */
        }
        return r;
    }

    /* no ar: a página não vê o botão; um aperto curto sem encostar vira clique (abre a roda) */
    private void noAr(MotionEvent e) {
        boolean b = apertado(e);
        if (b) { ux = e.getX(); uy = e.getY(); }
        if (b == apertadoNoAr) return;
        apertadoNoAr = b;
        if (b) desde = e.getEventTime();
        else if (desde > 0 && e.getEventTime() - desde < 350) {
            float d = getResources().getDisplayMetrics().density;
            evaluateJavascript("window.__penClique&&__penClique(" + Math.round(ux / d) + "," + Math.round(uy / d) + ")", null);
            desde = 0;
        }
    }

    @Override public boolean dispatchHoverEvent(MotionEvent e) {
        if (!caneta(e)) return super.dispatchHoverEvent(e);
        if (!encostada) noAr(e);
        MotionEvent o = limpa(e);
        boolean r = super.dispatchHoverEvent(o);
        o.recycle();
        return r;
    }

    @Override public boolean dispatchGenericMotionEvent(MotionEvent e) {
        if (caneta(e)) {
            int a = e.getActionMasked();
            if (a == MotionEvent.ACTION_BUTTON_PRESS || a == MotionEvent.ACTION_BUTTON_RELEASE) {
                if (!encostada) noAr(e);
                return true;
            }
            if (a == MotionEvent.ACTION_HOVER_MOVE || a == MotionEvent.ACTION_HOVER_ENTER || a == MotionEvent.ACTION_HOVER_EXIT)
                return dispatchHoverEvent(e);
        }
        return super.dispatchGenericMotionEvent(e);
    }
}
