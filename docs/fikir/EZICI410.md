# KM-410-EZICI · Kül Şövalyesi / Ezici Darbe

**Tek hareket.** Başlangıç Kül Kılıcı, zindanda `s_ezici`, 353 etkin. Bu bir mocap iddiası, yeni silah davranışı veya başka ekipmanlara/sınıflara aktarım değil. 355 Atölye’deki `dovus_s_ezici_buyuk` / `heavy` kendi animasyonumuz. 16 faz örneği × 12 yerel GLB eklemi (omurga, köprücükler, boyun, baş, kalça, uyluklar, dizler), iki kol için eski 353 ve bekleme örnekleri kullanılıyor. Angajman sırasında bacaklar duruşa girip çıkar; avuçlar için son söz her zamanki 214 çözücüsünde.

Kaynak fazı %47, mevcut temas saatine görsel olarak eşleniyor. Kök, menzil, hasar, hedef, olay zamanı, zemin izi ve ekipman dönüşü yeniden hesaplanmıyor. Hareket hızlanınca görüntü katkısı kademeli çekiliyor. LOW, azaltılmış hareket, uygun olmayan ekipman veya kesinti önceki akışta. Iskada Ezici yine zemine iner; yeni isabet oluşturulmaz.

## Doğrulama

```sh
python3 -B tools/build.py --check
node tools/tests/ezici_darbe353.cjs
node tools/tests/yarma405.cjs
node tools/tests/ezici410.cjs
KM_410_PROFILES=mid KM_410_PROOF=/tmp/ezici410 KM_410_SHOTS=1 python3 -B tools/tests/game_ezici410.py
```

İstenirse `KM_CHROMIUM` ile Chromium seçilir. `KM_410_PROFILES` olmadan MID, LOW/azaltılmış hareket, ıskalama, taklaya kesme ve HIGH denenir. Gerçek Poz Atölyesi'nden 101 faz okunarak gömülü 355 örnekleri doğrulanır. Ardından yeni oyun, Şövalye seçimi, ilk zindanda sabit deneme alanı ve `1` girdisiyle iki ayrı oturum çalışır. Kontrolde yalnız 410 sunum modülü derlemeden çıkarılır. Sabit 60 Hz deney saati, dış HTTP ve WebSocket kapalı. Kamera açık karşılaştırmada `ezici.jpg`: aynı 851 × 393 görüntüden kare 14 / 21 / 23 / 26, üstte önce, altta sonra.

**Ölçüm:** f2734fd4 + 410, Chromium MID, 54 eşlenmiş kare. `TEMAS272.land` ile düşmanın canının düştüğü kare her iki durumda da 23. Uç, görünür modelin mevcut örnekleyicisinden; zemin noktası gerçek olayın koordinatı ile o andaki kök düzleminden alınır. Mesafeler oyun birimi.

| Gösterge | Önce | Sonra |
| --- | ---: | ---: |
| Görsel ucun en alçak karesi | 26 | 23 |
| Temastaki yükseklik | 1,212 | 0,054 |
| Temasta görünen uç ve zemin olayı, 3B | 1,592 | 0,151 |
| İlk / son karede kol eklemi sıçraması | 54,83° / 53,59° | 14,00° / 16,35° |
| Kol / bacak en büyük karelik farkı | 54,83° / 22,09° | 27,39° / 8,36° |
| Üç omurun aynı fazdaki provaya ortalama farkı | 14,81° | 0,41° |
| Daha alçak tabanın en büyük yüksekliği | 0,391 | 0,062 |
| İki tabandan daha az yer değiştirenin karelik 3B mesafesi, p95 | 0,1310 | 0,0725 |
| Bilek eklemi en büyük karelik farkı | 17,87° | 18,82° |

Bilek açısında küçük bir artış var; iki avuç bağlantı hatası 0,000002'nin altında. Yerel montaj, karakterin kökü, gerçek kamera, eylem ve hedef değerleri eşlenik olarak kontrol edilir. Tabandaki iyileşme her iki ayağın her karede sabitlendiği anlamına gelmez. Bu fiziksel cihaz, FPS veya tüm seviyeler için bir ölçüm değildir.
