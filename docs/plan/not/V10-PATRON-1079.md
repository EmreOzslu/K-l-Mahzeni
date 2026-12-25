# 1079 · Patron bedenleri baştan (öneri 84)

Kapsam: king, nun, kok, smith, bishop. Hask ve Gisli'ye dokunulmadı (kartları yok).
Kaynak: `src/js/x/patron1079/` (a ortak kalemler, b Vorh, c Ilse, d Verdra, e Kethra, f Aurel). Kapatma: `?c1079=0` → 763 gövdeleri.

- **Kural:** beden, dövüşten önce açılan karttaki kişidir (`assets/ui12/boss_*`); tepeden silüetiyle tanınır.
- **Evre:** can < %50 ikinci, < %22 üçüncü beden (1023'ün eşikleri). Değişen parça aynı derinin kemiğidir (ölçek .0001↔1); ek çizim çağrısı yok.
  | patron | 2. evre | 3. evre |
  |---|---|---|
  | Vorh | göğüs zırhı açılır, kaburgada turkuaz ruh | taç havalanır, kafatasından alev, taşlar kalkar |
  | Ilse | duvak kayar, saç su altında gibi açılır | eteğinden boğulmuş kollar çıkar |
  | Verdra | kaburga kökleri kapı gibi açılır, yürek büyür | sırtından kor çiçekli sürgünler |
  | Kethra | miğfer düşer, ağarmış saçlı yüz | bacalar alev püskürür, zırh çatlar |
  | Aurel | borular açılır, emanet eller döner | başlık ikiye ayrılır, içinden göz |
- **Üçgen:** `tarif({sey})` toptan seyreltir; patron başına ~12–13K (eskisi 10–17K, ortalama aynı).
- **Renk (önemli):** 678 her gövdeyi alev toprağına çeker, 1020 malzemeyi yeniden boyar, 1022 kumaşı karartır; atölyede canlı duran mor/yeşil/camgöbeği oyunda siyaha döner. 1079a, `onBuild` zincirinin sonunda patronun kendi rengini geri verir: `uO79` = `oz(kendi rengi, ışık çarpanı, köz çarpanı)`, `uK79` = `kenar(hex, güç)`. Program ortaktır, sıradan düşmanda uniform sıfırdır. Rengi atölyede değil **oyunda** yargıla.
- **Işıyan renk:** koyu hex yaz; parlak hex beyaza yanar.
- **Bağlı yerler:** 704 seçicileri `secici()` ile güncellenir; 860'ta Ilse'nin `buh` kemiği kolla kopar. Evre kemiğini kola bağlama: gizli parça silaha girer.
- **Bilinen eski sorunlar (bu işten değil):** `golge1017_web.py` arada `null.gain` ile kırmızı düşer (önceki sürümde de); `beden.py --kapi` tabanı 760'tan önce kaldığı için kırmızıdır (dış hat dahil patron ortalaması 25,1K → 25,2K).
- **Zindan takılması (bu işten değil):** `perf.py` rastgele katta arada 10+ takılma yazar; 674 ısıtması nadir `671dusman` malzemesini oyun sırasında derler (önceki sürümde de ölçüldü). Eş tohumla eski/yeni eşit.
- **Öfke:** 32_more'un `ofke` özelliği malzemeyi klonlayıp bedeni 0x601000 ile boyar, 671 de klona kir sarar; patron çamura dönüyordu. `ofke(r)` klonu atıp kendi malzemesine döner, kırmızıyı `uK79` kenar ışığına koyar.
