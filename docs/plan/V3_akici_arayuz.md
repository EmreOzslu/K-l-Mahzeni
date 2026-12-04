# V3 · Akıcı Arayüz (ilk dakika, kontrol, okunabilirlik)

**Neden üçüncü:** Oyuncu ilk 5 dakikada kalır ya da gider; mobil dahil her cihazda arayüz hissi güvenilir olmalı. R3'te panel kabuğu ve yazı sistemi geldi; burada kalan ve üstüne eklenenler var. Birçok madde küçük (S/M): hızlı kazanç paketi.

**Kapı:** Her madde `python3 tools/hud.py` (7 ekran) ile çakışma 0 ve `python3 tools/qa.py --quick` ile geçer. DOM'a her karede yazılmaz.

**Paralellik:** Çoğu madde ayrı panel/modül: {01, 02} · {03, 04, 05} (panel içerikleri) · {06} · {07, 08, 09} · {10, 11, 12} (harita/görev, aynı HUD alanı: tek oturum) · {13} · {14} · {15, 16, 17} · {18, 19} · {20}.

**Boy:** S ≈ bir modül, birkaç saat · M ≈ yarım gün · L ≈ 1–2 gün.

| Kod | Madde | Kabul ölçütü | Alan | Boy | Bağ | Kaynak |
|---|---|---|---|---|---|---|
| V3-01 | **İlk 5 dakika akışı:** hareket, saldırı, takla, iksir, ilk eşya; her adım bir kez, atlanabilir | Yeni oyuncu kılavuzsuz ilk eşyayı kuşanır | `99k_prolog10.js`, `40_wave4.js` | M | — | C9 |
| V3-02 | **Oturum sonu özet kartı:** kazanılan altın, eşya, ilerleme, yarın için bir hedef | Çıkışta kart, atlanabilir | `10_main.js`, `99zzz_di15f.js` | M | — | C10 |
| V3-03 | **Eşya ipucu kartı:** karşılaştırma tek satır renkli fark, uzun liste katlanır | +%12 ▲ / −40 ▼ biçimi, mobilde taşmaz | `05_items.js`, `99zzzzzz_r3.js` | M | — | P6 |
| V3-04 | **Beceri paneli süzme:** yalnız seçili yuvanın uygun becerileri, kilitliler soluk | Panel kısalır, kumandayla gezilir | `09_ui.js` | M | — | P8 |
| V3-05 | **Kodeks 4 ana başlık:** Rehber, Formüller, Bestiyer, Koleksiyon | 12+ sekme 4'e iner | `99zzz_di15f.js`, `09_ui.js` | M | — | P9 |
| V3-06 | **İstasyon panelleri ortak şablon:** demirci, simyacı, kumar; sol liste, sağ önizleme, tek eylem | Üç panel aynı yerleşim | `18_km2.js`, `99zzzzzz_r3.js` | L | V3-04 | P14 |
| V3-07 | **Efekt yoğunluğu ve sarsıntı ayarı:** üç kademeli kaydırıcı | Ayarlar'da, FPS'e yardım eder | `99zzzz_set14.js` | S | — | C8 |
| V3-08 | **Silah takımı değiştirme:** iki set, her birinin kendi pasif dağılımı, tek tuşla | Kumandada tek tuş | `10_main.js`, `11_pad.js` | M | — | G22 |
| V3-09 | **Kaçış şarjları:** takla 2 şarjlı, HUD'da ince halka | Halka dolum gösterir, R2 kusursuz kaçışla uyumlu | `99zzzzzz_r2.js`, `09b_hud.js` | S | — | G15 |
| V3-10 | **Ekran kenarı yön okları:** elit, patron, görev yönü | Dışarıdaki hedef oku gösterir, HUD çakışması 0 | `99zzzzzzz_hud16.js` | M | — | I7 |
| V3-11 | **Mini harita etkileşimi:** dokununca büyür, haritaya dokununca otomatik yürüme | Mobil ve fare | `09b_hud.js`, `10b_click.js` | M | — | I8, I9 |
| V3-12 | **Görev takibi:** sağ üstte 3 satır, dokununca hedefe otomatik yol | `99y_nav11` ile uyumlu | `99y_nav11.js` | M | V3-11 | I10 |
| V3-13 | **Hızlı mesaj tekerleği:** "Buraya", "Yardım", "İksir yok", "Patron" | 4 sn bekleme, arkadaşta görünür | `99h_ntf10.js` | M | — | C45 |
| V3-14 | **Erişilebilirlik 2. tur:** renk körü paletleri, hasar sayısı sadeleştirme, kontrast denetimi | 3 palet, her palette HUD okunur | `99zzz_a11y12.js` | M | — | a11y12 devamı |
| V3-15 | **Satıcıda arama:** ne aranıyorsa uygun eşya vurgulanır | Arama kutusu tüm panellerde tek bileşen | `09_ui.js`, `55_qol.js` | S | — | G38, P15 |
| V3-16 | **Ölüm hasar dökümü:** son 5 sn'de alınan hasar türleri ve kaynakları | Ölüm ekranında liste | `55_qol.js`, `99zzzzzz_r4b.js` | S | — | G40, C46 |
| V3-17 | **Ganimet etiketi havuzu ve tavan:** ekranda en çok N etiket | Etiket DOM düğümü sayısı sınırlı, fazlası filtreyle gizlenir | `08_events.js` | M | V2-02 | C4 |
| V3-18 | **Kumanda ile her panel:** radyal menü, tam menü gezinme testi | Kumandayla bütün paneller açılıp kapanır | `11_pad.js`, `31_padnav.js` | M | — | PLAN hata 9 devamı |
| V3-19 | **Dikey ve tek el modu cilası:** yatay/dikey geçiş testi, `hud.py` kapsamı genişler | 7 ekran + 2 yeni boyut, geçişte HUD bozulmaz | `87_portrait.js`, `tools/hud.py` | M | — | H15 devamı |
| V3-20 | **Ayarlar arama ve profil:** arama kutusu, "varsayılana dön", donanım profilleri | Ayar bulmak 2 dokunuş | `99zzzzz_set15.js`, `55_qol.js` | S | — | K2/K4b devamı |
