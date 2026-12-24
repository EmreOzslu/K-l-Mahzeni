# P45-05b · KOLTUK733 parti yayın imzaları

Taban 0ede517a443accd5f76739258ee82e80fb9ff080. Native Chromium 159'da gerçek 733 yayın fonksiyonları ve gerçek 764 payload üretimi; 764 kaynak dosyasına dokunulmadı. Üç ayrı ölçülmüş optimizasyon; oyun mantığı, gönderim aralığı, sıra, konuk yetkisi, ödüller ve bağımsız tepkime sistemi değişmez.

| Müdahale | Önce → sonra | Kontrol |
|---|---:|---|
| Değişmeyen lord/mühür durumu için var olan paketi yeniden kullan, şekil/tuhaf değerlerde eski JSON yolunu koru | 120 poll: 120→1 JSON imzası, 120→2 farklı durum dönüş nesnesi | Tüm kapı durumları, host ölümü, geç katılan peer, reset, tam wire/seq eşit |
| Sandık zaten varsa önceliği belli, guard taramasını atla | 120 poll × 67 düşman: 8040→0 guard alanı okuma | Sandık kullanıldıktan sonra gerçek guard/waiting aşaması ve wire eşit |
| 764 tepkime değişmediyse var olan bounded sıralı tuple paketiyle karşılaştır; farklı/olağandışı şekillerde eski JSON karşılaştırması | 100 poll, 24 havuz: JSON imzası 100→3 | 3 gerçek yayın, 2 late-peer gönderimi birebir; aynı tohumlu yeni Z nesnesi, bozuk sayı/ekstra alan fallback, no-peer/guest, reset eşit |

```sh
KM_CHROMIUM=/.../chrome-headless-shell node tools/tests/p45_05b_party_sync.cjs
```

Sayaçlar JS işlemleri ve durum dönüş nesnesi kimlikleri; 764 payload grafiği oluşturulma sayısı değişmez. Fiziksel cihaz FPS/gerçek RTC ölçümü yok.

Birleşik kaynak (Network1+2) tam derleme/verify geçti: 882 modül, 409 bağlantılı ses, 11.064.945 karakter. Gerçek yerel iki Chromium C7: kat 2/5/12 eşit, geri dönüş koltuğu aynı, su/kapı/küp/reaksiyon ve kayıt/ödül guard'ları geçti, `MATCHING_FAILURES []`. Gerçek host/solo su tepkisi trajektorisi birebir: [9,8.75,8.5,8.25,8], sayaç farkları 1 ve 1. 126 kadans kontrolünde aktif 9 paket, değişmeden 0 paket, en küçük ara 250 ms, RNG 0.

İsteğe bağlı göreli CPU fixture (`P45_BENCH=1` ile aynı test): getter/sayaç/nesne identity toplama yok, 20.000 sabit poll ısınma, 12 A/B ters sıralı tekrar. Gate medyanı 6,20 → 0,50 ms/20.000 poll; reaction medyanı 112,10 → 36,55 ms/20.000 poll. Bu yoğun kaynak mikro ölçümüdür, oyundaki 4 Hz sıklık veya fiziksel FPS değildir.
