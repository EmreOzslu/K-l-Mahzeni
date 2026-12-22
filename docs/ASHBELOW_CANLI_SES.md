# Ashbelow · Şehir, arayüz ve mahzen sesleri

- **504 varyant / 72 aile.** 68 aile (476 varyant) oyun olaylarına bağlı. Yağmur, araba, şehir kapısı ve tuzak sökme için uygun çalışan oyun olayı bulunmadığından bunların 28 varyantı yedekte; rastgele çalınmaz.
- **Arayüz:** ret, kilitli işlem, yetersiz kaynak, bekleme, dolu çanta ve boş iksir ayrı duyulur. Ganimet, kuşanma, seviye ve görev işlemleri mevcut oyun sonucu değişmeden seslenir.
- **Şehir ve mahzen:** ayak altındaki malzeme, liman, kuyu, demirci, çarşı, konuşma, sandık, anahtar kapısı ve geçişler ayrı ses kaynaklarıdır. NPC mırıltısı anlaşılır söz içermez, mevcut anlatımı ve konuşmayı bastırmaz.
- **Mobil:** olay başına süre sınırı, 2 paralel banka isteği, düşük profilde en fazla 4 yeni ses. 24 kHz çözme desteklenmezse aynı ses oynatma bağlamında çözülür. Oyuncu odadan ayrılırsa çevre sesi kalmaz. Henüz hazır olmayan ses geç çalmaz; uygun olaylarda mevcut ses yolu devam eder.
- **Kapsam dışı:** savaş sesleri 580, kayıt ve demo2 kilidi, oyun dengesi, mevcut müzik kaynakları. Önceki paket korunur.
- **Test:** `tools/tests/live583_bank_web.py` bütün kodlama ve klip kesitlerini çalıştırır. Paketlenmiş demo için `ASH_PACKAGE=/.../out-demo KM_CHROMIUM=/.../chromium python tools/tests/live583_demo_web.py`. Fiziksel telefon/iPad dinleme ölçümü ayrı.
