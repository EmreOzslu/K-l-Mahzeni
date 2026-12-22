# 405 · Yarma: ikinci vuruşun toparlanması

## Sınır ve kaynak

Sadece zindandaki yerel Kül Şövalyesi, **Kül Kılıcı**, normal Yarma zincirinin **ikinci ve doğrulanmış** isabetinden sonra. 355'te ayrı bir ikinci Yarma provası yok. [Yarma · ağır son vuruş](../../editor/poz.html?sinif=sovalye&prova=dovus&klip=dovus_s_yarma_agir) provasının yalnız ortak gövde/baş dönüşü ikinci harekete uyarlandı. Bu bir mocap, yeni bir beceri ya da bütün zincirin ikamesi değildir.

- Editörün gerçek Şövalye iskeletinde hazırlanan .44–1.00 aralığı, 14 zamanda 7 yerel eklem (3 omurga, 2 köprücük, boyun, baş). 405'teki işaretli tam sayılar XYZW × 32767'dir. Chromium testi **editörü açar**, aynı hareketin 101 örneğini okur ve 14 kaydın 392 bileşenini yeniden karşılaştırır.
- Başlangıç ve temas değişmez. Darbe sonrasında omuzlar kısa sürede öte yana geçerken dirsek bir karede ters dönüyordu. Mevcut görsel saatten örneklenen eklemler hedefe karışır; ellere ilave ikinci bir çözüm uygulanmaz. İki avucun sahibi hâlâ 214, izin sahibi 271'dir.
- Alçak taban kısa süre taşır. Açık duruştan çıkışta ayaklar önce üst üste binip tek karede ayrılmasın diye çözülmüş uyluk ve diz yönleri aynı karakterin ikinci hareketten sonraki ilk bekleme karesine akar. Yalnız GLB üzerinde en alçak tabanın yüksekliği korunur. Oyun kökü, hasar, hedef, menzil, yön, kamera ve saldırı zamanı yazılmaz.
- 396'nın üçüncü isabeti kendi kodunda kalır. LOW, azaltılmış hareket, ıskalama, takla, başka hareket veya farklı sınıfta 405'in yetkisi yoktur.

## Yeniden sınama

```
python3 -B tools/build.py --check
node tools/tests/yarma405.cjs
python3 -B tools/tests/game_yarma405.py
```

Gerekirse Chromium için `KM_CHROMIUM`; hızlı kontrol için `KM_405_PROFILES=mid`. `KM_405_PROOF=/tmp/yarma405 KM_405_SHOTS=1` gerçek kamera kırpımlarını ve `yarma-ikinci.jpg` karşılaştırmasını bu dizine yazar. Test önce ayrı yerel editör sayfasını, sonra yeni oyun, Şövalye seçimi, zindan ve Space ile normal üçlü saldırıyı çalıştırır. Ağ yalnızca yerel HTTP; dış WebSocket yok. Kontrol aynı derlemedeki 405 bloğu çıkarılarak üretilir.

## Ölçüm (c7c2725a + 405, MID kamera, 851 × 393)

60 Hz deterministik tarayıcı deneyi. Temaslar 14, 59 ve 109; aşağıdaki kare numaraları ikinci hareketin başladığı 45. kareyi sıfır alır.

| İkinci hareket | Kontrol | Aday |
| --- | ---: | ---: |
| 19–21. karelerde en büyük yerel kol açısı farkı / kare | 179.16° | 17.04° |
| Temastan ilk beklemeye kadar en büyük kol açısı farkı / kare | 179.16° | 45.44° |
| Aynı aralıkta bacak açısı farkı / kare | 24.92° | 12.11° |
| Üç omurga ekleminin aynı fazdaki ortak provaya ortalama farkı | 18.85° | 5.14° |
| İlk dokuz toparlanma karesinde taşıyan tabanın yatay adımı, p95 | .04187 | .02330 |
| İlk bekleme karesindeki en büyük taban adımı | .40786 | .08036 |
| Aktif izde dış noktanın görüntülenen uçtan en büyük farkı | .02102 | .00889 |

Uzaklıklar oyun birimidir. İki avuç ve montaj hatası < .000002. İz örnekleme eşiği √.001, solan eski noktalar hariç. İlk hareket ve ikinci temas karesi değişmez. Eski bilek yumuşatması kısa bir geçmiş taşır: üçüncü vuruşta gözlenen en büyük eklem izdüşümü farkı .00161 ekran pikselidir; bütün iskelet byte düzeyinde aynı denmez. Bu ölçüm fiziksel cihaz, gerçek FPS veya her ekipman için bir iddia değildir.
