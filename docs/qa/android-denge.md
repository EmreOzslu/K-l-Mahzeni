# Android dengesi = web beta (KM-ANDROID-DENGE)

APK derlenirken `preBuild`'e bağlı `webBetaDengesi` görevi `node android/denge.mjs` çalıştırır. Bu betik APK'ya giren sayfaya web betanın iki sayısal denge dosyasını aynı sırayla uygular: `early-balance.mjs`, sonra `combat-balance.mjs`. Sayıların kopyası yok, kaynak tek. Yama tutmazsa derleme durur; ikinci kez çalışırsa bir şey değiştirmez.

**Ölçüm** (`python3 tools/tests/android_denge.py`, Android taklidi, kat 4, iki sınıf, ham sürüme karşı)

| | Ham | Yeni |
|---|---|---|
| Şövalye Ezici bedel / bekleme / güç | 16 / 0 / 2 | 32 / 2,7 / 2,84 |
| Cadı Ateş Topu bedel / bekleme / güç | 9 / 0 / 1,5 | 28 / 2,3 / 2,13 |
| Temel vuruşun düşmandan geçen payı (sıradan / büyülü / elit) | 1 / 1 / 1 | 0,76 / 0,68 / 0,50 |

Sayfa hatası yok. Gradle görevi ayrı küçük bir projede koştu ve sayfayı yamaladı.

**Kapsam dışı / risk**
- Betanın denge dışı yamaları (P001–P030: davranış, arayüz) APK'ya girmez.
- GitHub Pages sürümü değişmedi.
- Tam APK burada derlenmedi (Android eklentisi indirilemiyor); gerçek cihazda denenmedi.
- Yalnız `ops/cloudflare/account` altındaki denge dosyası değişirse Android işi kendiliğinden başlamaz; `android.yml` elle çalıştırılmalı.
