# R200 · Dördüncü paket: saf hesap adayı ve ölçü birimleri

Taban `a470a4e4b5d9cf047f15723a292b54e8d34bf4b9`. Yalnız geliştirme araçları; oyun kodu, kayıt, görsel, sunucu veya yayında değişiklik yok. Adayın üretim modülüne import edilmesi bu paketin parçası değildir.

```sh
npm --prefix tools/repo_excellence/source_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/source_units_audit_test.cjs tools/repo_excellence/source_purity_candidate_test.cjs
node tools/repo_excellence/source_units_audit.cjs --out /tmp/ash-units.json
node tools/repo_excellence/source_purity_candidate.cjs --out /tmp/ash-purity.json
```

İki test gerçek checkout altındaki oyun kaynaklarını okur, yazmaz. `ASH_REPO_ROOT` ile ayrı temiz checkout göstermek mümkündür. Saflık provası **kasıtlı hash-sabit**: orijinal işlevin ilgili parçası değişirse önce yeni tasarım, hash ve kabul ölçütünü inceleyin. Otomatik kalıcı `main` kapısı olarak zorlanması uygun değildir; bu bir staging adayıdır.

## 55/60 · Saf hesap adayı (staging, kısmi)

`source_purity_candidate.cjs` gerçek `07_combat.js` içindeki `dealHit` hasar ön-yuvarlama aritmetiğini, `payCost` mana/can maliyet kararını ve gerçek `01_util.js` clamp davranışını SHA-256 ile sabitler. Kontrol orijinal aritmetik kesitinin kontrollü VM'deki karşılaştırmasıdır. Aday saf `damageCoreCandidate(input)` ve `payCostCandidate(c,bloodMagic,hp,mp)` fonksiyonlarında açık parametre kullanır; global `P`/`ST`, efekt, RNG, kayıt veya ağ mutasyonu çağrısı yoktur. Oyun RNG sırası, gerçek vuruş/skill zinciri ve kaynak sahibi korunması için hiçbir runtime satırı değiştirilmedi.

Gerçek kaynak kanıtı:
- 20.170 hasar girdisi: 64 ailment kombinasyonu, direnç clamp eşikleri, kritik/hasar tipi, tie sırası, NaN/Infinity ve coercion sınırları. 20.170 aynı verilen jitter değerinde yuvarlanmış sonuç karşılaştırması.
- 32.138 mana/HP maliyet vakası: sınırda tüketim, Blood Magic, 0 maliyet, geçersiz değerler ve deterministik normal girdiler.
- **0 fark, 0 test girdisi mutasyonu.** Bu sayı bağımsız gerçek oynanış, wrapper yan etkisi, erişimci/getter, tüm combat, FPS veya kayıt güvencesi değildir. Geçersiz/NaN davranışını değiştirmedik (ayrı oyun tasarımı/bug kararı olmalı). Jitter orijinal RNG yerine aynı dış değerle verildi; bu gerçek RNG zinciri testi değildir. Oyun sahibi onayı, kaynak claim, gerçek kritik testler ve performans kapısı olmadan aday runtime'a alınmamalıdır.

## 59 · Kaynak kanıtlı ölçü birimi envanteri (kısmi)

`source_units_audit.cjs`, 20 dar API/alan sözleşmesini AST ile çıkarır. Kaynak tanımı ve gerçek tüketim ifadeleri doğrulanır; anchor eksikse rapor `INCOMPLETE` ve exit 1. `dt=(now-last)/1000` ile oyun saniyesi (pause/slow geçerli), `HS-=raw` ile hit-stop ham saniyesi, timer/rumble/vibrate milisaniye; telegraph radius/width/length **oyun dünya birimi**, açı radyan, projectile speed dünya birimi/oyun saniyesi, hazard DPS hasar puanı/oyun saniyesidir. Dünya koordinatına metre varsayımı yapmaz. Tam literal/aritmetik, koşullu literal dalları ve dinamik/spread adayları ayrıdır; genel runtime tip kontrolü değildir. Kaynak sayıları değiştirilmez veya otomatik yeniden adlandırılmaz.

Gerçek ölçüm: 461 API içeren modül ayrıştırıldı, 559 değinmeyen, 8 gömülü veri modülü okunmadı, 0 ayrıştırma hatası. 20/20 source anchor sözleşmesi doğrulandı. **2.022 sözleşme çağrı/alan anımı** (bir telegraph çağrısı farklı alan sözleşmelerinde ayrı sayılır; benzersiz çağrı değildir), 1.385 sayısal değer/dal adayı. Üç büyüklük inceleme adayı elle kaynağından kontrol edildi: `72_varlik.js:75` 900.000 ms (15 dk atölye deneme kapanma süresi), `99zzzzzz_fix16.js:68` 600.000 ms (10 dk yerel yedek aralığı), `954_buyuk_av.js:70` 99 oyun saniyesi (kaçış state'i; özel hareket adımı en geç 14 s'de geçiş yapıyor). Kaynak niyeti ile uyumlu göründü; bunlar hatalı sayılmaz veya değiştirilemez. Hemen ardından bütün sayıları normalize etme/işlev imzasına birim adı koyma yapılmadı; bu ayrı runtime sahipliği ve oyun testi gerektirir.

10/10 Node test başarılı: gerçek hash-pinned kaynak, değiştirilmiş hash'in ret sonucu, tie/threshold/NaN, tam/koşullu literal ve dinamik alan, ms/s ayrımı, yanlış anchor ve bozuk parse, veri modülünü açmama. Biome format ve lint hata/uyarı yok (stil bilgi notları hariç). Araçlar için `--out` mevcut dosyanın üstüne yazmaz.

| Kalem | Durum |
|---|---|
| 55 | P: İki dar saf hesap adayı ve gerçek orijinal kesit parity kanıtı. Üretim entegrasyonu ve bütün combat/ekonomi/kayıt refactor yok. |
| 59 | P: 20 kaynak doğrulanmış birim sınırı, 1.385 statik değer ve 3 elle incelenmiş büyüklük adayı. Oyun sabitleri normalleştirilmedi, diğer birim alanları kapsam dışı. |
| 60 | P: Küçük staging adayının farkı ölçüldü; oyun dosyası ya da module loading değiştirilmedi. |
