# Gece · 10 büyük geliştirme (2026-12-23, dal claude/kind-hopper-u681qq)

Emre uyurken istendi: soru yok, bitince main'e. Sonekler 900–929 bu oturuma ayrıldı. Her iş `?cNNN=0` ile kapanır.
Önce plan maddelerine bakıldı: V1-15, V1-16, V2-04 başka oturumda bitmişti; V2-18 (atlas `P.atl7`), V8-10 (ganimet süzgeci `lfHide`), V8-14 (hedef halkası di15b/611) oyunda zaten vardı, sahiplikleri bırakıldı. Kalan on iş, oyunda olmayan ya da çok zayıf kalan şeylerden seçildi.

| # | Kod | İş | Dosya |
|---|---|---|---|
| 1 | yeni | Sinematik ton: diyar ışığına göre renk, yumuşak kenar, ince film tanesi (138'in tek geçişinde, ek geçiş yok) | 900 |
| 2 | yeni | Gök ve hava 2.0: tek çizimde yağmur/fırtına/kar/kor, şimşek + gök gürültüsü, kasabada değişen hava | 902 |
| 3 | yeni | Işık havuzları ve kor: her alevin zemine titreyen ışığı ve yükselen kıvılcımlar (2 çizim) | 904 |
| 4 | V7-09 | Kaos Kapısı: taş kemer, girdap, rün halkası, çekilen toz; yeni seçim kartları | 906 |
| 5 | yeni | Islak/karlı zemin: damla halkaları, gökyüzünü yansıtan birikintiler, ayak izleri | 908 |
| 6 | V4-12 | Kül Ritüeli sunağı: 3 dalga, 4 mangal, haraç seçimi (Kader/Hazine/Lütuf) | 910 |
| 7 | V4-07 | Yol Kampı: zindanda dinlenme ateşi + tüccar sandığı (satış/demirci) | 912 |
| 8 | yeni | Atmosfer: bulut gölgeleri + havanın sesi (yağmur, fırtına, rüzgâr, kor) | 914 |
| 9 | V4-05 | Kül Yağmuru olayı (uyarı halkalı göktaşları, çekirdek ödülü) + gizli hazine odası | 916 |
| 10 | yeni | Kasabada gece ve gündüz: halkın saatine (clk29) bağlı ışık, gece fenerler parlar | 918 |

Ölçüm: yazılım çizicide perf A/B (900–904): yeni 26/88 kare, taban 25/86 kare (kale/zindan, 12 sn); iki ortamda da kapı eşiği altında, gerileme yok. Cihazda ölçülmedi.

Yayın: 1c585710 (paket) → main 2b0a7144; plan kaydı b9de3b96. Kapılar: build ✔, kanca ✔, qa yatay-mobil 0 hata 0 çakışma ✔, HUD 7 ekran ✔, görsel arayüz referansta ✔.
Denenen (Playwright, yazılım çizici): yağmur/fırtına/kar/kor, şimşek, birikinti ve halkalar, gece/akşam tonu, Kaos Kapısı + seçim kartı, sunak dalgaları (1→2) ve haraç kartları, kamp dinlenme + satış paneli, göktaşı halkaları, gizli oda ödülü.
Denenmeyen: gerçek cihazda FPS, ses (kapsayıcıda ses yok), kumandayla haraç kartı seçimi.
Not: b9de3b96 sırasında main'den gelen başka bir oturumun `enemyHitPlayer` sarmalayıcısı kanca kapısını (taban 29 → 30) kırmızıya çeviriyor; bu paketle ilgisi yok, sahibinin ON.add'e taşıması gerekir.
