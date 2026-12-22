# 542 · Kül Şövalyesi ve Fırtına Cadısı: kalıp dengesi

Koleksiyon bir görünüm, kuşanılan parça güç kaynağı. Aynı ekipmana zırh,
başlık ya da silah görünümü giydirmek yeni bir istatistik zarı atmaz.
222'deki yeni adın ardındaki asıl kalıbı okuyoruz. 451/452 işçiliği,
498'deki sekizer silahın hız, kritik, menzil ve kombo farkları, 424 seviye
bonusu, 523'ün tavlama, ustalık, kodeks ve güç göstergesi değişmedi.

## Yeni üretim kuralı

- Sadece iki açık sınıfın yeni, aynı sınıfa uygun, 2–100 eşya seviyesindeki
  sıradan 0–3 renkli parçaları. İlk seviye ve mevcut kayıtlar yeniden hesaplanmaz.
  İsimsiz bir üretimin sonradan ödüle dönüştüğü durumda da aynı taban geçerlidir.
- Şövalyede silahın fiziksel tabanı, Cadıda büyü yüzdesi; iki sınıfın
  göğüslük, miğfer, çizme ve eldiveninde mevcut zırh/kaçınma/enerji
  kalkanı. Melez savunmada iki kanalın ayrı ayrı %60 payı korunur.
  Bir parçaya sahip olmadığı bir özellik eklenmez.
- Her kalıbın eskiden beri var olan aralığının ortasına **M** diyelim.
  Aynı orijinal **Z** zarı için yeni değer
  `yuvarla(M × katsayı + (Z − M)/2)`. Katsayı sıradan 0,98; büyülü 1;
  nadir 1,02; efsanevi 1,04. Sonuç hem kalıp sınırları hem **eski değerin ±%10'u**
  içinde kalır. 10'dan küçük tamsayılar ve sabit değerler değişmez.
  Aynı kalıp, seviye ve zarla renk artışı değeri düşürmez. Farklı kalıpların
  veya bağımsız zarların toplam gücü için sıralama garantisi yoktur.
- Yeminli 493, Eşsiz, Mitik, İlah, Takip, set, Kader, üretim anında görevli,
  kilitli, bağlı veya mağaza damgalı parçalar ve 72 editör tabanları hariç.
  Üretim aynı nesneyle döner; yeni kayıt alanı, görünüm çarpanı, ganimet
  denemesi veya ek rastgele sayı yok. 415 öldürme oranları ve 418 saatleri aynı.

## Eş tohumlu ölçüm

Aşağıdaki değerler **eşya seviyesi** 10 ve 100'de gerçek `makeGear`
üretimlerinin ortanca ana değerleridir (sıralı dizinin `floor(n/2)` elemanı).
Önce → sonra, parantez içinde örnek sayısı. Bir setin toplam hasarı veya
düşme olasılığı değildir. Aynı silah türüne kilitlenmeden ölçüldü. İlk
50 katın `floorAlvl` tabanı 1–12'dir; 100 bir ölçek sınamasıdır, bu katların
doğal ganimetinin 100 seviyeye çıktığı iddiası değildir.

| Kanal | il 10 | il 100 |
|---|---:|---:|
| Şövalye silahı, fiziksel | 19 → 19 (352) | 384 → 400 (341) |
| Cadı silahı, büyü % | 25 → 25 (348) | 60 → 61 (359) |
| Şövalye göğüslüğü, zırh | 55 → 57 (43) | 558 → 571 (43) |
| Cadı göğüslüğü, enerji kalkanı | 25 → 26 (22) | 299 → 295 (28) |
| Şövalye miğferi, zırh | 29 → 30 (33) | 338 → 344 (32) |
| Cadı miğferi, zırh | 30 → 30 (35) | 351 → 353 (34) |

Zarların kendi kalıp merkezinden ortalama mutlak sapması
(`ortalama(|Z/M − 1|)`, yüzde; melezde zırh kanalı):

| Yuva | Şövalye | Cadı |
|---|---:|---:|
| Silah | 12,57 → 8,06 | 8,75 → 5,14 |
| Göğüslük | 7,74 → 4,34 | 7,56 → 4,24 |
| Miğfer | 7,50 → 4,52 | 7,52 → 4,58 |
| Eldiven | 8,12 → 5,45 | 7,78 → 5,10 |
| Çizme | 8,26 → 5,50 | 7,37 → 5,02 |

## Tekrarlama

- `node tools/tests/dizim542.cjs`: 10.916 sınır/sıralama örneği, 396 melez;
  tekil ve iç içe özel üretim, hata sonrası geri dönüş.
- Güncel HTML derlemesi, yerel varlıklar ve Playwright Chromium ile
  `python tools/tests/dizim542_web.py`. İstenirse `KM_CHROMIUM` ile çalıştırılabilir
  dosya ve `KM_BOSS_ASSET_ROOT` ile yerel varlık kökü belirtilebilir.
  Yalnız bellek içindeki test sayfası modül öncesi ve sonrası üreticilere erişir.
- Android kullanıcı aracılı Chromium mobil emülasyonu, ana menü ve iki gerçek
  karakter. 25.736 eş tohumlu üretim çifti, 8.176 değişen ve 15.622 kapsam
  dışı/korunan örnek; her iki akışta aynı 356.539 RNG çağrısı ve aynı kimlikler.
  16 silah türü, altı çantadan giyme, önceki/yeni eşyayla kayıt yükleme,
  farklı koleksiyon görünümü seçimi, 418 işareti, 523 tavlama + 12 ustalık.
  Bu bir fiziksel telefon ya da uzun oynanış ekonomisi testi değildir.
