# Astra 6.3 · D1–D10 ilk entegrasyon

Yalnız Astra kapsamı. Birleştirme ve yayın ortak yayıncıda. Kayıt biçimi, ödüller, sınıf erişimi, hasar hesabı ve çevrimiçi servisler değişmedi.

| İş | Dalda denenebilen değişiklik | Kabul için kalan |
|---|---|---|
| D1 | Kuyu ve ilk kat komutları kısaldı. İkinci katta hedef, beceri, kaçış, sandık ve çıkış aynı rehber alanını kullanıyor. Gerçek kullanım olayı dersi kapatıyor. Bir ipucu 12 saniye sonra çekiliyor. | Yeni oyuncuyla yardım almadan üçüncü kata iniş |
| D2 | Cihaz sesi açıkken 12, 28 ve 37. kat konuşmaları ve iki final için tekrar dinleme ve okuma süresi koruması | Yerel TR/EN sesleri dinleme ve profesyonel kayıt. Kredi harcanmadı. |
| D3 | 965 yönlü uyarısı sırasında yeni düşük ve normal öncelikli örnekler en çok 460 ms boyunca %22 ve %46 düzeyinde çalıyor. Önemli sesler korunuyor. | Gerçek kalabalıkta dinleme |
| D4 | Katmanlı 736 müziğinde bölüm başına en fazla ±3 dB düzeltme ve yumuşak geçiş. Klasik ve düşük kalite yolları korunuyor. | Dinleyici onayı |
| D5 | Çantada yerleşik karşılaştırmadan net artış, kayıp, karma sonuç ve özel etki uyarısı. Yüzük yuvaları ayrı. | 3 saniyelik kullanıcı testi |
| D6 | Panel, pencere ve Konfor başlıklarında ortak renk, seçim çizgisi ve odak halkası | Tüm pencerelerin görsel denetimi |
| D7 | Ayarlar → Konfor → Sol el. Yatay dokunmatikte sol beceri yayı, sağ hareket alanı, solda çift dokunuşla hedef seçimi. Düzenleme sırasında eski yerleşim korunur. | Gerçek cihazda çentik ve çoklu dokunuş |
| D8 | X / □ boş karakter adına öneri verir. Start gemi girişini geçer. Konfor penceresinde yönler, A ve B çalışır. | Fiziksel kumandayla menüden 5. kata tam tur |
| D9 | Ortak terim listesi ve beş sahnenin İngilizce metni | Diğer diyaloglar ve tüm dinamik metinlerin taranması |
| D10 | Konfor içinde yazı ölçeği, renk körlüğü ve sarsıntı kapatma. Tehlike şekil ve çift kenarla ayrılır. | Büyük metin ve gerçek cihaz okunurluk denemesi |

## Tekrarlanabilir kontroller

- `python3 tools/build.py --verify --check`
- `node tools/tests/astra1070/gear.cjs`, `node tools/tests/astra1070/guide.cjs`, `node tools/tests/astra1070/pad.cjs`, `node tools/tests/astra1070/audio.cjs`
- `python3 tools/tests/astra1070/levels.py` FFmpeg EBU R128 ile 19 karışımı ölçer. Kaynaklar 48 kHz stereo. En sessiz keşif ve en yüksek patron arasındaki aralık −35,4…−26,9 LUFS iken düzeltmeden sonra −32,4…−29,5 LUFS. Ölçüm çevrimdışı müzik toplamıdır. Efektler dahil değildir.
- `python3 tools/tests/astra1070/smoke.py` ve `ASTRA_PROFILE=tablet python3 tools/tests/astra1070/smoke.py` yerel Chromium kullanır. Döngü durur, render atlanır, ikinci kat doğrudan açılır. Kumanda ve cihaz sesi taklittir. Bu bir FPS veya gerçek cihaz testi değildir.

Modülleri ayrı ayrı kapatmak için ilgili sorgu parametresi kullanılabilir. Rehber `?c1070=0`, ses `?c1071=0`, dil ve görünüm `?c1072=0`, kontrol `?c1073=0`.

## Devir · ASTRA1070

- Kaynaklar `src/js/x/1070_sefer.js`, `1071_dinle.js`, `1072_dil.js`, `1073_kontrol.js` ve `src/css/1070_astra.css`. Üretilenler `index.html` ve modül dizini.
- Dört Astra birim testi, önceki 591 rehber, 592 miks ve 965 yönlü ses testleri ile derleme doğrulaması geçti.
- Chromium'da 851×393, 740×360 ve 1180×820 yatay görünümlerde yedi savaş düğmesi solda, sınırlar içinde ve birbiriyle kesişmiyor. Saldırı ve kaçış merkezlerinin tıklanabilirliği kontrol edildi. Kilitli beceriler için tıklanabilirlik iddiası yok. Sabit yarım saniye bekleme yazılım tabanlı çizimde erken sonuç verdiği için test artık yerleşimi ve takip eden iki kareyi bekliyor.
