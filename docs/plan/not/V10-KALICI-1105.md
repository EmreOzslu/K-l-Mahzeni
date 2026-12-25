# 1105 · Kalıcı mahzen (öneri 2)

Dosyalar `src/js/x/kalici1105/1105{a_iz,b_kiraci,c_katlar}.js`, `src/css/1105_kalici.css`, test `tools/tests/kalici1105_web.py`. Dokunulan eskiler: `261_kanca.js` (tohum verilmemişse `ON.first('katTohum')`), `733_saglam_parti.js` (kalıcı kat da belirli kurulur), `1078j_panel.js` ("Katların" sekmesi).

- **Tohum:** her katın tohumu ilk inişte seçilir ve `P.k1105.s` içinde kalır. Aynı tohum aynı planı verir. Oda planı uyuşmazsa (yeni sürüm) kayıt atılır, iz yanlış yere düşmez.
- **İz (b):** kırılan eşya, devrilen sütun, açılmış sandık, leş (üç günden az), kemik (on iki günden az), kül ve oyuncunun kendi kemikleri. Hepsi tek birleşik ağ, yeni ışık yok.
- **Kiracı:** boşaltılan salona ilk dört gün leşçiller gelir, sonra başka bir tür yerleşip beş biçimden bir yuva kurar. Yuvayı dağıtınca salon dokuz gün boş kalır.
- **Eşya:** yerde bırakılan efsane ve üstü eşya dört günden az durur; sonra bir düşman kuşanır, ölünce düşürür.
- **Katların (c):** Kuyu Defteri'nde gezilen yerlerin planı, kiracılar, eşyalar ve ölüm yeri. Kalede "Galeriyi göçert" katı yeniden kazdırır.
- **Sınır:** patron katı, elle kurulan kat, yarış, deneme ve ortak oyun dışarıda. Ayrıntı son 40 kat için tutulur (kat başına yaklaşık 1 kB). Kapatma: Ayarlar ya da `?c1105=0`. Gün, 1078'in gün sayacıdır.

Gün eşikleri ve kuşanan düşmanın gücü (can 1,25 kat) ilk tahmindir, insanla denenmedi. On altı katta üçer kurulumda plan on üçünde aynı çıktı, üçünde ilk kurulumda birkaç kare farklıydı; oda planı aynı kaldı. Duvara denk gelen iz atlanır.

**2026-12-25 (Emre): açık başlar;** gün içinde kısa süre kapalıydı, geri açıldı. Ayarlar'dan kapatılabilir. Ayar düğmesi aynı (`SET.k1105`).
