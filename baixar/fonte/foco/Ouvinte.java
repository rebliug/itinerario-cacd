package br.guilber.itinerario.foco;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ComponentName;
import android.content.Intent;
import android.media.AudioManager;
import android.media.MediaMetadata;
import android.media.ToneGenerator;
import android.media.session.MediaController;
import android.media.session.MediaSessionManager;
import android.media.session.PlaybackState;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.service.notification.NotificationListenerService;
import java.util.List;
import java.io.*;
import java.net.*;
import org.json.JSONArray;
import org.json.JSONObject;

/* Fica de olho no que está tocando no tablet (YouTube, Netflix, Instagram…), pelo controle de mídia do Android.
   Só lê o título, o canal e o app; nada sai do tablet. Distração tocando há X minutos: apita até a pessoa responder. */
public class Ouvinte extends NotificationListenerService {
    static Ouvinte vivo;
    static String agora = "";   // o que está tocando, para a tela do app mostrar
    final Handler h = new Handler(Looper.getMainLooper());
    MediaSessionManager msm; ComponentName eu;
    long fora; boolean apitando; ToneGenerator tom; int n;
    static final long PASSO = 15000;

    final Runnable olha = new Runnable() { public void run() { try { confere(); } catch (Throwable e) { } h.postDelayed(this, PASSO); } };
    final Runnable apito = new Runnable() { public void run() {
        if (!apitando) return;
        try { if (tom == null) tom = new ToneGenerator(AudioManager.STREAM_ALARM, 90); tom.startTone(ToneGenerator.TONE_CDMA_ALERT_CALL_GUARD, 600); } catch (Throwable e) { }
        try { Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE); if (v != null) v.vibrate(VibrationEffect.createOneShot(400, 255)); } catch (Throwable e) { }
        h.postDelayed(this, 4000);
    } };

    @Override public void onListenerConnected() {
        vivo = this;
        msm = (MediaSessionManager) getSystemService(MEDIA_SESSION_SERVICE);
        eu = new ComponentName(this, Ouvinte.class);
        h.removeCallbacks(olha); h.postDelayed(olha, 2000);
        ouve();
    }
    /* o site aberto no tablet manda para cá (só dentro do próprio tablet, 127.0.0.1) as listas, o Descanso do Pomodoro, as pausas e as janelas das refeições */
    static boolean ouvindo;
    void ouve() {
        if (ouvindo) return; ouvindo = true;
        new Thread(new Runnable() { public void run() {
            ServerSocket ss;
            try { ss = new ServerSocket(47322, 8, InetAddress.getByName("127.0.0.1")); } catch (Exception e) { ouvindo = false; return; }
            while (true) {
                Socket k = null;
                try {
                    k = ss.accept(); k.setSoTimeout(3000);
                    InputStream in = k.getInputStream(); byte[] b = new byte[65536]; int n = 0, r;
                    while (n < b.length && (r = in.read(b, n, b.length - n)) > 0) {
                        n += r; String t = new String(b, 0, n, "UTF-8"); int i = t.indexOf("\r\n\r\n"); if (i < 0) continue;
                        java.util.regex.Matcher m = java.util.regex.Pattern.compile("(?i)content-length:\\s*(\\d+)").matcher(t);
                        int len = m.find() ? Integer.parseInt(m.group(1)) : 0; if (t.substring(0, i + 4).getBytes("UTF-8").length + len <= n) break;
                    }
                    String t = new String(b, 0, n, "UTF-8"); int i = t.indexOf("\r\n\r\n");
                    if (t.startsWith("POST /cfg ") && i > 0) recebe(new JSONObject(t.substring(i + 4)));
                    String corpo = "{\"pausa\":" + Regra.p(Ouvinte.this).getLong("pausa", 0) + ",\"v\":1}";
                    String resp = (t.startsWith("OPTIONS") ? "HTTP/1.1 204 No Content\r\n" : "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: " + corpo.length() + "\r\n")
                        + "Access-Control-Allow-Origin: *\r\nAccess-Control-Allow-Methods: POST, OPTIONS\r\nAccess-Control-Allow-Headers: Content-Type\r\nAccess-Control-Allow-Private-Network: true\r\nConnection: close\r\n\r\n" + (t.startsWith("OPTIONS") ? "" : corpo);
                    OutputStream o = k.getOutputStream(); o.write(resp.getBytes("UTF-8")); o.flush();
                } catch (Throwable e) { }
                try { if (k != null) k.close(); } catch (Exception e) { }
            }
        } }).start();
    }
    void recebe(JSONObject j) {
        android.content.SharedPreferences.Editor e = Regra.p(this).edit();
        if (j.has("estudo")) e.putString("estudo", j.optString("estudo"));
        if (j.has("dist")) e.putString("dist", j.optString("dist"));
        if (j.has("on")) e.putBoolean("on", j.optBoolean("on", true));
        if (j.has("fds")) e.putBoolean("fds", j.optBoolean("fds", true));
        if (j.has("fora")) e.putInt("min", Math.max(1, Math.min(120, j.optInt("fora", 10))));
        e.putLong("descanso", j.optLong("descanso", 0));
        long papel = j.optLong("papel", 0); if (papel > Regra.p(this).getLong("pausa", 0)) e.putLong("pausa", papel);
        JSONArray r = j.optJSONArray("ref");
        if (r != null) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < r.length(); i++) { JSONArray a = r.optJSONArray(i); if (a == null) continue; if (sb.length() > 0) sb.append(','); sb.append(a.optInt(0)).append('-').append(a.optInt(1)); }
            java.util.Calendar k = java.util.Calendar.getInstance();
            e.putString("ref", sb.toString()).putString("refDia", k.get(java.util.Calendar.YEAR) + "-" + k.get(java.util.Calendar.DAY_OF_YEAR));
        }
        e.apply();
        if (papel > System.currentTimeMillis() || j.optLong("descanso", 0) > System.currentTimeMillis()) h.post(new Runnable() { public void run() { if (apitando) para(); } });
    }
    @Override public void onListenerDisconnected() { h.removeCallbacks(olha); para(); if (vivo == this) vivo = null; }

    void confere() {
        if (msm == null) return;
        if (System.currentTimeMillis() < Regra.pausaAte(this) || !Regra.p(this).getBoolean("on", true) || Regra.fimDeSemana(this)) { fora = 0; agora = "(alarme pausado)"; if (apitando) para(); return; }
        List<MediaController> L = msm.getActiveSessions(eu);
        int pior = 0; String qual = "";
        agora = "";
        for (MediaController m : L) {
            PlaybackState s = m.getPlaybackState();
            if (s == null || s.getState() != PlaybackState.STATE_PLAYING) continue;
            MediaMetadata d = m.getMetadata();
            String t = d == null ? "" : String.valueOf(d.getString(MediaMetadata.METADATA_KEY_TITLE));
            String c = d == null ? "" : String.valueOf(d.getString(MediaMetadata.METADATA_KEY_ARTIST));
            int k = Regra.classe(this, t, c, m.getPackageName());
            agora = (k > 0 ? "📚 " : k < 0 ? "⚠️ " : "❔ ") + t + (c.equals("null") || c.isEmpty() ? "" : " · " + c);
            if (k > 0) { pior = 1; break; }   // estudo tocando: tudo certo
            if (k < 0) { pior = -1; qual = t; }
        }
        if (pior < 0) fora += PASSO; else { fora = 0; if (apitando && pior > 0) para(); }
        int lim = Regra.refeicao(this) ? Math.max(Regra.minutos(this), 30) : Regra.minutos(this);   // perto de refeição: mais folga
        if (pior < 0 && !apitando && fora >= lim * 60000L) avisa(qual);
    }

    PendingIntent acao(String a, int min, int req) {
        Intent i = new Intent(this, Acao.class).setAction(a).putExtra("min", min);
        return PendingIntent.getBroadcast(this, req, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }
    void avisa(String titulo) {
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        nm.createNotificationChannel(new NotificationChannel("alarme", "Alarme de foco", NotificationManager.IMPORTANCE_HIGH));
        String t = "Faz " + Regra.minutos(this) + " min de vídeo fora do estudo" + (titulo.isEmpty() ? "" : ": " + titulo);
        Notification.Builder b = new Notification.Builder(this, "alarme")
            .setSmallIcon(android.R.drawable.ic_dialog_alert).setContentTitle("Alarme de foco").setContentText(t)
            .setStyle(new Notification.BigTextStyle().bigText(t)).setOngoing(true).setCategory(Notification.CATEGORY_ALARM)
            .setContentIntent(acao("parar", 0, 1))
            .addAction(new Notification.Action.Builder(null, "Era estudo", acao("estudo", 0, 2)).build())
            .addAction(new Notification.Action.Builder(null, "Café ou banho: 30 min", acao("pausa", 30, 3)).build())
            .addAction(new Notification.Action.Builder(null, "No papel: 1 h", acao("pausa", 60, 4)).build());
        nm.notify(7, b.build());
        apitando = true; h.removeCallbacks(apito); h.post(apito);
    }
    void para() {
        apitando = false; fora = 0; h.removeCallbacks(apito);
        try { if (tom != null) { tom.release(); tom = null; } } catch (Throwable e) { }
        try { ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).cancel(7); } catch (Throwable e) { }
    }
}
