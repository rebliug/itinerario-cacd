package br.guilber.itinerario.foco;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/* Os botões do aviso: para de apitar e, se for o caso, pausa o alarme por um tempo. */
public class Acao extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if ("pausa".equals(a)) Regra.pausa(c, i.getIntExtra("min", 30));
        // "Era estudo": o que está tocando agora fica de fora até o próximo vídeo (10 min sem apitar)
        if ("estudo".equals(a)) Regra.pausa(c, 10);
        Ouvinte o = Ouvinte.vivo; if (o != null) o.para();
    }
}
