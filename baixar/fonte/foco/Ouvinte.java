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
    }
    @Override public void onListenerDisconnected() { h.removeCallbacks(olha); para(); if (vivo == this) vivo = null; }

    void confere() {
        if (msm == null) return;
        if (System.currentTimeMillis() < Regra.pausaAte(this) || !Regra.p(this).getBoolean("on", true)) { fora = 0; agora = "(alarme pausado)"; if (apitando) para(); return; }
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
        if (pior < 0 && !apitando && fora >= Regra.minutos(this) * 60000L) avisa(qual);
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
