# DOT P45-05B · 541 ikon veri çözümleme
Taban `0ede517a443accd5f76739258ee82e80fb9ff080`. Salt-okunur ikon şekli, renk ve aile seçimindeki dört ayrı iş yükü; SVG sanat çizgileri, renk tablosu, görsel seçim sırası, eşya nitelikleri ve oyuncu verisi aynı.

- Yalnız tek renk siluet isteyen çağrıda kullanılmayan ad/aile/renk işi kapatılır: 1000 model olmayan zırh için hash 1000→0 ve materyal regex test5000→0; şekil aynı.
- Tam model ID ile zaten belirlenen silah ailesi için boşuna isimsel silah bağlamı çözülmez: 1000 tam modelde 5000 silah özellik okuması→0, heuristik regex1000→0; override önceliği aynı.
- Zaten normalleştirilmiş ASCII sınıf/yuva isimleri yalnız bilinen sabit sözlükte doğrudan kullanılır (eşya metni cache'e girmez): 1000 renkli normal zırhta Türkçe localeLowerCase3000→1000; hash ve renk testleri aynı.
- Renkli, ailesi belirlenmemiş eşyanın hash'i aynı Unicode code-point sırasıyla döngüde hesaplanır: 1000 hash aynı, spread-array tahsis1000→0. Exact uint32 hash2321 örnekte aynı, astral/birleşik/tek surrogate karakter dahil.

`KM_DATA_BASE=<baseline checkout> node tools/tests/p45_05b_icon_data.cjs`: gerçek kaynak A/B 2300 renk/şekil/siluet girdisi, 6900 çıktı byte eşit. İsteğe bağlı `KM_DATA_NATIVE=1 KM_CHROMIUM=<chrome> KM_DATA_BASE=<baseline checkout> node tools/tests/p45_05b_icon_data.cjs` tam üretilmiş oyunda yerel Chromium. Canlı hesap, main veya yayın yok; fiziksel FPS ölçülmedi.

Chrome for Testing 159.0.8154.112/SwiftShader, tam üretilmiş oyunda 560 gerçek katalog + 1937 gerçek eşya tabanı: 2497 satır × renk/şekil/siluet/sarmalayıcı = 9988 çıktı byte eşit, pageerror0. 5 sıcak turda gerçek siluet lower41.500→8.210, regex84.870→24.455, hash9.985→0; renkli lower41.500→17.050, regex84.870→81.030, hash9.985→9.985, spread9.985→0. Sayılar birbiriyle örtüşen toplam iş yüküdür, ayrıca madde sayılmaz. Önceki `pol48_iconperf.cjs` iki kaynakta 256 resolver byte eşit, önceki base388→244/selected368→192 ve 9 varlık isteği korunur.
