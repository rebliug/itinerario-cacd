package br.guilber.itinerario.foco;

import android.content.Context;
import android.content.SharedPreferences;

/* O que conta como estudo e o que é distração: as mesmas listas do site (página "Alarme de foco"). */
final class Regra {
    static final String ESTUDO = "itinerário, itinerario, wikipedia, wikipédia, instituto diplomacia, gran cursos, qconcursos, tec concursos, pci concursos, estratégia concursos, planalto, senado, câmara, itamaraty, funag, ipea, ibge, britannica, khan academy, aula, curso, concurso, cacd, enem, encceja, história, historia, geografia, economia, direito, português, gramática, redação, inglês, espanhol, francês, diplomacia, política, questões, simulado, resumo, revisão, documentário, lecture, course, explained";
    static final String DIST = "youtube, instagram, facebook, tiktok, twitter, reddit, netflix, prime video, disney, twitch, kwai, pinterest, shopee, mercado livre, roblox, spotify";
    // apps que, tocando algo sem palavra de estudo, contam como distração
    static final String APPS = "com.google.android.youtube, com.google.android.apps.youtube, com.instagram.android, com.zhiliaoapp.musically, com.ss.android.ugc, com.netflix.mediaclient, com.amazon.avod, com.disney.disneyplus, tv.twitch.android.app, com.kwai, com.facebook.katana, com.reddit.frontpage, com.spotify.music, com.sec.android.app.sbrowser, com.android.chrome";
    static SharedPreferences p(Context c) { return c.getSharedPreferences("foco", 0); }
    static String[] lista(String s) { String[] a = s.toLowerCase().split(","); for (int i = 0; i < a.length; i++) a[i] = a[i].trim(); return a; }
    /* 1 = estudo, -1 = distração, 0 = não sei (não conta nem a favor nem contra) */
    static int classe(Context c, String titulo, String canal, String app) {
        String t = (titulo + " " + canal).toLowerCase();
        for (String w : lista(p(c).getString("estudo", ESTUDO))) if (w.length() > 1 && t.contains(w)) return 1;
        for (String w : lista(p(c).getString("dist", DIST))) if (w.length() > 1 && t.contains(w)) return -1;
        for (String w : lista(APPS)) if (w.length() > 3 && app.startsWith(w)) return -1;
        return 0;
    }
    static long pausaAte(Context c) { return p(c).getLong("pausa", 0); }
    static void pausa(Context c, int min) { p(c).edit().putLong("pausa", min <= 0 ? 0 : System.currentTimeMillis() + min * 60000L).apply(); }
    static int minutos(Context c) { return p(c).getInt("min", 10); }
}
