# 446 · Yarma bitişinde iki basışın devri

Yeni bir kayıt veya tam beden klibi değil. Şövalye'nin başlangıç Kül Kılıcı
ile üçüncü isabeti sonlandırıp durduğu anda, 396'nın son iki basışı ile
beklemenin ilk karesi arasındaki tek karelik kayma için özgün görsel düzeltme.

- Son 85 ms'de yalnız doğrulanmış bitişin iki taban noktasını okur.
  Vuruş devam ederken hiçbir kemiğe yazmaz.
- Son örnekten itibaren en çok 166 ms boyunca, yalnız aynı yerde ve aynı
  yöndeyken, her iki bacağın yönünü kalça yuvasında eski basışa yaklaştırır.
  Diz ve ayak bileği açılarını tekrar çözmez. Ekipman, hareket, darbe, yeni
  eylem, sınıf, sahne veya ayar değişirse aynı yol devam etmez.
- Hareket yakalama verisi, yeni varlık, çizim çağrısı ve ağ isteği yok.
  LOW ve azaltılmış harekette devre dışı.

## Kapsam incelemesi

372f735c tabanında 434 yalnız takla ve hücum eylemi seçiyor. 435'in temel
saldırı erken dönüşü, Yarma için kaynak tüketen beceri pozunu başlatmıyor. Bu yüzden
440'ın önceki hibrit seçicisi de normal üçlü Yarma'da kullanılmıyordu.
06a3a366 tabanında o modül yerini 441'e bıraktı. 446 bunların hiçbirini
değiştirmez veya çalışma koşulu yapmaz. Üçüncü vuruştaki 396 katkısını
sürdürür; düzeltme ancak eski eylem bittikten sonra başlar.

## Deney

```sh
python3 tools/build.py --check
node tools/tests/sovalye_donus446.cjs
KM_446_PROFILES=mid,high,low,reduce,miss,roll,late,move python3 tools/tests/game_sovalye_donus446.py
```

Playwright Chromium testi gerçek karakter seçiminden girer. İlk mahzende
sabit tohum ve yüksek canlı tek hedef kullanır. Üç vuruşu normal temel
saldırı tuşuyla tetikler. Kontrol, aynı derlemeden yalnız 446 çıkarılmış
sayfadır. İsteğe bağlı `KM_CHROMIUM` yürütülebilir tarayıcıyı,
`KM_446_PROOF` sıkıştırılmış A/B kayıt klasörünü seçer. Dış HTTP, WebSocket
ve servis çalışanları kapalıdır.

851×393 MID, 60 Hz sabit simülasyon adımı: geçiş çevresindeki en
büyük tek kare taban hareketi 0,09467 → 0,03967, yatay hareket 0,09237 →
0,02987 oyun birimi. Aynı anda çizilen botların deforme yüzeyindeki en
alçak noktaların adımı 0,11880 → 0,06621. En büyük yerel bacak eklemi
açı değişimi 3,23° → 2,70°; ekrandaki en büyük bacak eklemi hareketi
1,90 → 1,08 piksel. Bu ölçüler ilk mahzen örneğidir, tüm zeminlerde sıfır
kayma veya fiziksel cihaz FPS sonucu değildir.
