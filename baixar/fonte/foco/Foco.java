package br.guilber.itinerario.foco;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.provider.Settings;
import android.text.InputType;
import android.view.View;
import android.widget.*;

/* A tela do app: dar acesso uma vez, ver o que está tocando e pausar o alarme. */
public class Foco extends Activity {
    TextView estado, tocando; final Handler h = new Handler();
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (android.os.Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != 0)
            requestPermissions(new String[] { "android.permission.POST_NOTIFICATIONS" }, 1);
        int p = (int) (16 * getResources().getDisplayMetrics().density);
        LinearLayout l = new LinearLayout(this); l.setOrientation(LinearLayout.VERTICAL); l.setPadding(p, p * 2, p, p);
        TextView t = new TextView(this); t.setText("Alarme de foco"); t.setTextSize(24); l.addView(t);
        TextView e = new TextView(this); e.setText("Vê o vídeo que está tocando no tablet (YouTube, Netflix, Instagram…) e apita se não for estudo. Só o título, o canal e o app são lidos, e nada sai do tablet."); e.setPadding(0, p / 2, 0, p); l.addView(e);
        estado = new TextView(this); estado.setTextSize(17); l.addView(estado);
        tocando = new TextView(this); tocando.setPadding(0, p / 2, 0, p); l.addView(tocando);
        l.addView(botao("Dar acesso às notificações (uma vez)", new View.OnClickListener() { public void onClick(View v) { startActivity(new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS)); } }));
        final CheckBox on = new CheckBox(this); on.setText("Alarme ligado"); on.setChecked(Regra.p(this).getBoolean("on", true));
        on.setOnCheckedChangeListener(new CompoundButton.OnCheckedChangeListener() { public void onCheckedChanged(CompoundButton c, boolean v) { Regra.p(Foco.this).edit().putBoolean("on", v).apply(); } });
        l.addView(on);
        LinearLayout m = new LinearLayout(this); TextView mt = new TextView(this); mt.setText("Apitar depois de (min): "); m.addView(mt);
        final EditText mi = new EditText(this); mi.setInputType(InputType.TYPE_CLASS_NUMBER); mi.setText(String.valueOf(Regra.minutos(this))); mi.setEms(3); m.addView(mi); l.addView(m);
        mi.setOnFocusChangeListener(new View.OnFocusChangeListener() { public void onFocusChange(View v, boolean f) { if (!f) salva(mi); } });
        l.addView(botao("📝 Estudando no papel: 1 h", pausa(60)));
        l.addView(botao("☕ Café ou banho: 30 min", pausa(30)));
        l.addView(botao("Ligar de novo agora", pausa(0)));
        ScrollView s = new ScrollView(this); s.addView(l); setContentView(s);
    }
    void salva(EditText mi) { try { int v = Math.max(1, Math.min(120, Integer.parseInt(mi.getText().toString().trim()))); Regra.p(this).edit().putInt("min", v).apply(); } catch (Exception x) { } }
    View.OnClickListener pausa(final int min) { return new View.OnClickListener() { public void onClick(View v) { Regra.pausa(Foco.this, min); Ouvinte o = Ouvinte.vivo; if (o != null) o.para(); mostra(); } }; }
    Button botao(String t, View.OnClickListener f) { Button b = new Button(this); b.setText(t); b.setAllCaps(false); b.setOnClickListener(f); return b; }
    final Runnable vai = new Runnable() { public void run() { mostra(); h.postDelayed(this, 2000); } };
    void mostra() {
        String pac = Settings.Secure.getString(getContentResolver(), "enabled_notification_listeners");
        boolean ok = pac != null && pac.contains(getPackageName());
        long ate = Regra.pausaAte(this);
        estado.setText(!ok ? "⛔ Falta dar acesso às notificações (botão abaixo)." : ate > System.currentTimeMillis() ? "⏸ Pausado até " + android.text.format.DateFormat.format("HH:mm", ate) : "✅ Ligado e vigiando");
        tocando.setText(Ouvinte.agora.isEmpty() ? "Nada tocando agora." : "Tocando: " + Ouvinte.agora);
    }
    @Override protected void onResume() { super.onResume(); h.post(vai); }
    @Override protected void onPause() { super.onPause(); h.removeCallbacks(vai); }
}
