# P45-03 · Statik eşya ve katalog sorguları

Taban: `5dcf095cf3125657491ef61df9f1f64c0f853bd6` (paket 02). Eşya sayıları, sırası, oranları, RNG, fiyatı, özellikleri, görsel model ve sahiplik değişmedi. İki kaynak dosyada 5 ölçülmüş çalışma optimizasyonu ve 1 bağımsız kalite düzeltmesi.

| # | İş | Native A → B (aynı girdi/çıkış) |
|---|---|---|
| 1 | Başlangıçta eşya tabanı varyantı isim varlığını tekrar tarama | 284.337 karşılaştırma/isim okuması → 477 indeksleme okuması + 1.431 Set sorgusu |
| 2 | Başlangıçta benzersiz yankı kimliği varlık taraması | 20.172 karşılaştırma/ID okuması → 82 indeksleme okuması + 246 Set sorgusu |
| 3 | Dondurulmuş modern model kataloglarının kimlik araması | ilk 260 geçerli sorgu 17.030 satır okuması → 260 bir defalık okuma + 260 Map sorgusu; 10 tur/2.680 sorgu 180.700 → 0 satır okuması, 2.680 Map sorgusu |
| 4 | Dondurulmuş Cadı eski işçilik kataloğunda yuva/seviye/biçim araması | ilk 150 sorgu 11.325 → 150 bir defalık satır okuması + 150 Map sorgusu, 10 tur 113.250 → 0 satır okuması, 1.500 Map sorgusu |
| 5 | `canShow` için eski model yapıcı descriptor'ı üretme | 3.000 geçerli sorguda 3.000 descriptor/fonksiyon tahsisi → 0; gerçek `get`/önizleme nesneleri aynı |

Tek pürüz: desteklenmeyen sınıf anahtarları `constructor`, `toString`, `__proto__` normal dizi değil Object prototype değerini veriyordu. Bilinmeyen sınıf artık her zaman boş dizi; yanlış/locked sınıf sorgusu iki kataloğu da gereksiz başlatmaz (1 → 0 soğuk başlatma, aynı düzeltme olarak sayıldı).

## Kapılar ve kanıt

`node tools/tests/p45_03_items.cjs`: gerçek kaynak modülü, var olan isimler, var olan benzersiz yankı, yinelenen girdiler, sayısal/negatif/metin/dizi özellikler ve sıra çıktı JSON birebir. Benzersiz kaynak tekrarlarının eski davranışı korunur; yeni kural getirilmedi.

`KM_CHROMIUM=<151> python3 tools/tests/p45_03_items_web.py <paket02 checkout> <aday>`: gerçek üretilen oyun HTML'i her iki tarafta yüklenir, yalnız gözlem sayaçları yerleştirilir. Gerçek başlangıç BASES/UNI öncesi, varyant sonrası ve tam modül açılışı ardındaki nihai BASES/UNI ham JSON byte eşit; 260 yeni + 300 eski katalog kaydının ID/sınıf/yuva/ad/kademe listesi birebir. Şövalye, Cadı, Avcı ve Rahip için 320 gerçek `makeGear` üretimi (1/10/30/60 seviye, 0–4 nadirlik, 4 yuva), 4.238 RNG çağrısı; tüm çıktı JSON birebir. 80 geçersiz model sorgusunda aynı sonuç, 0 sayfa hatası. SHA256 gerçek üretim sonuçları `4deec43ee99a918af21bcf1b02e01bc9313c9ad0fbaff9d38593516bed877d4e` (iki tarafta aynı), son katalog tabloları `31e52ef720083c580efbffb932c06a5fb86aa0e763b433a5e4a5fc28c8ff8bc5`.

Mevcut `smith_catalog530_web.py` gerçek demirci giriş/arayüzü Türkçe mobil ve İngilizce masaüstü, sayfa, sıralama, canlı ve eski 3B önizleme, kapanış, altın/çanta/donanım/malzemeler byte eşit; 0 sayfa hatası. `ekipman_koleksiyon529_web.py` 560 gerçek modelin geometri/texture kontrolü, 6 gerçek offscreen örnek, bağlam geri yükleme ve GL0 geçti. Şövalye 402.912, Cadı 289.629 toplam üçgen; her biri 9 harita. Derleme `--check` ve `--verify --check`: 869 modül, 409 bağlantılı ses.

Bu sayılar doğrudan katalog/başlangıç işlem yüküdür; fiziksel cihaz FPS veya savaş karesi azalması ölçülmedi. Yeni model üretim/çizim koduna müdahale edilmedi. Canlı yayına veya main'e gönderilmedi.
