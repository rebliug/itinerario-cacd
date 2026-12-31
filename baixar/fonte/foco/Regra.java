package br.guilber.itinerario.foco;

import android.content.Context;
import android.content.SharedPreferences;

/* O que conta como estudo e o que é distração: as mesmas listas do site (página "Alarme de foco"). */
final class Regra {
    static final String ESTUDO = "itinerário, itinerario, wikipedia, wikipédia, britannica, khan academy, brasil escola, mundo educação, toda matéria, toda materia, só história, infoescola, instituto diplomacia, clio, sapientia, gran cursos, gran concursos, estratégia concursos, estrategia concursos, direção concursos, alfacon, qconcursos, tec concursos, pci concursos, focus concursos, nova concursos, casa do concurseiro, damásio, descomplica, stoodi, me salva, curso enem gratuito, professor noslen, noslen, pablo jamilk, professora pamba, débora aladim, se liga nessa história, parabólica, professor ferretto, crash course, crashcourse, ted-ed, kurzgesagt, planalto, senado, câmara dos deputados, stf, itamaraty, funag, ipea, ibge, banco central, tesouro nacional, nações unidas, mercosul, brics, organização mundial do comércio, obsidian, palácio mental, notion, anki, .pdf, acrobat, foxit, word, docs, planilha, aula, aulas, videoaula, aulão, curso, concurso, concurseiro, edital, banca, prova, provas, gabarito, questão, questões, simulado, revisão, resumo, mapa mental, exercício, exercícios, resolução, comentada, comentadas, cacd, enem, encceja, cpa, vestibular, português, gramática, interpretação de texto, redação, concordância, regência, crase, sintaxe, ortografia, acentuação, pontuação, literatura, matemática, raciocínio lógico, porcentagem, regra de três, estatística, probabilidade, informática, excel, direito, constitucional, administrativo, tributário, direito tributário, ctn, código tributário, icms, iptu, itbi, imposto sobre serviços, tributo, tributos, fiscal de tributos, lei de responsabilidade fiscal, lrf, contabilidade, orçamento público, administração pública, licitação, legislação, ética no serviço público, servidor público, conhecimentos gerais, atualidades, história de goiás, geografia de goiás, são luís de montes belos, são francisco de goiás, goiás, história, historia, história do brasil, história mundial, geografia, geopolítica, economia, macroeconomia, microeconomia, política internacional, relações internacionais, diplomacia, direito internacional, política externa, guerra fria, primeira guerra, segunda guerra, revolução, império, república, colônia, iluminismo, filosofia, sociologia, inglês, english, espanhol, francês, idiomas, lesson, lecture, course, class, tutorial, explained, history of, geography, economics, international relations, grammar, vocabulary, pronunciation, listening practice, reading practice, english class, learn english, study with me, documentary, clase, lección, gramática, geografía, economía, explicación, aprender español, vocabulario, documental, documentário, entrevista com, palestra, seminário";
    static final String DIST = "youtube, instagram, facebook, tiktok, kwai, twitter, x.com, threads, reddit, pinterest, snapchat, discord, telegram, netflix, prime video, disney+, hbo max, globoplay, star+, crunchyroll, twitch, kick, shopee, mercado livre, aliexpress, shein, temu, amazon.com.br, steam, epic games, roblox, minecraft, fortnite, free fire, valorant, league of legends, counter-strike, gta, gameplay, speedrun, react, reagindo, reação, meme, memes, fofoca, prank, pegadinha, vlog, unboxing, desafio, challenge, tente não rir, futebol, gols, melhores momentos, highlights, brasileirão, champions league, novela, série, episódio, temporada, trailer, filme completo, clipe, funk, sertanejo, aposta, apostas, bet, cassino, tigrinho";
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
    static long pausaAte(Context c) { return Math.max(p(c).getLong("pausa", 0), p(c).getLong("descanso", 0)); }
    static boolean fimDeSemana(Context c) {
        int d = java.util.Calendar.getInstance().get(java.util.Calendar.DAY_OF_WEEK);
        return p(c).getBoolean("fds", true) && (d == java.util.Calendar.SATURDAY || d == java.util.Calendar.SUNDAY);
    }
    /* refeição agora? As janelas vêm do site (contadas da hora em que acordou); sem site hoje, contadas das 7 h, com folga larga */
    static boolean refeicao(Context c) {
        java.util.Calendar k = java.util.Calendar.getInstance(); int m = k.get(java.util.Calendar.HOUR_OF_DAY) * 60 + k.get(java.util.Calendar.MINUTE);
        String hoje = k.get(java.util.Calendar.YEAR) + "-" + k.get(java.util.Calendar.DAY_OF_YEAR);
        String r = hoje.equals(p(c).getString("refDia", "")) ? p(c).getString("ref", "") : "400-520,630-810,1020-1200";
        for (String j : r.split(",")) { String[] a = j.split("-"); try { if (m >= Integer.parseInt(a[0].trim()) && m <= Integer.parseInt(a[1].trim())) return true; } catch (Exception e) { } }
        return false;
    }
    static void pausa(Context c, int min) { p(c).edit().putLong("pausa", min <= 0 ? 0 : System.currentTimeMillis() + min * 60000L).apply(); }
    static int minutos(Context c) { return p(c).getInt("min", 10); }
}
