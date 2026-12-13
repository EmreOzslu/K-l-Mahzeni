# 371 · Kül Hamlesi: tek iniş yayı

Kül Şövalyesi’nin 3. seviye Kül Hamlesi, zemine gelmeden dikleşip temasta
ikinci kez kapanıyordu. Mobil kamera A/B’sinde pelvis–baş doğrultusu 44,5°
→ 21,1° → 32,2° olarak ölçüldü. Mevcut [355 iniş provasındaki](../editor/dovus-prova355.js)
tek tepe örnek alındı; yeni prova veya haricî hareket dosyası eklenmedi.

- Kaynak: [dovus_s_hamle_toparlan](../editor/poz.html?prova=dovus&sinif=sovalye&klip=dovus_s_hamle_toparlan).
  Atölye’nin gerçek Şövalye GLB’si, düzenleme açık, her %1 fazda
  örneklendi. Dünya uzayında baş eksi pelvis yönünün öne eğimi
  `atan2(z, y)` ile ölçüldü. %44 tepe fazı gerçek inişle eşlendi.
- Oyun, %24–84 kesitindeki her dördüncü örneği kullanır. Süre ve kök
  hareketi oyundan gelir. Görsel düzeltme yalnız 160 ms önce başlar,
  teması izleyen 125 ms içinde sıfırlanır. Gereken toparlanma süresi
  olmayan kısa sürümlerde mevcut hareket korunur.
- Düzeltme, mevcut eğime yeni bir tam eğim eklemek yerine gövdeyi
  mutlak hedefe yaklaştırır. Yalnız `spine_01` döner. Eski kol ve el
  bağları yeni konumu takip eder, kavrama hesapları kendi katmanında
  kalır. Yarma, Ezici Darbe, diğer karakterler ve azaltılmış hareket
  bu değişikliği kullanmaz.

## Tekrarlanabilir kontroller

```sh
node tools/tests/kul_gecis371.cjs
python3 tools/build.py --check
python3 tools/tests/game_kul371.py
```

Playwright/Chromium gerekir. `KM_CHROMIUM` tarayıcı dosyasını, isteğe bağlı
`KM_371_PROOF` karşılaştırma görüntüleri klasörünü seçer. Test iki sürümü
yerel sunucudan açar; dış HTTP, WebSocket ve hizmet çalışanları kapalıdır.
Yeni karakter menüsü, 3. seviye otomatik beceri yerleşimi, yerel tuş girdisi,
bir deneme düşmanı ve oyunun kendi hareket, düşüş, hasar ve kamera kodu
kullanılır. 851×393 mobil Chromium görünümü, sabit 60 Hz simülasyon;
fiziksel cihaz ölçümü değildir.

| Ölçüm | MID | LOW |
| --- | ---: | ---: |
| 16 karede kaynak açı RMS hatası | 10,39° → 0,52° | 11,04° → 0,39° |
| En büyük komşu kare açı farkı | 7,71° → 5,16° | 7,38° → 5,50° |
| Son hava karesi, başın ekrandaki farkı | 7,71 px | 7,58 px |

A/B’de 28. karede aynı hasar; konum, hedef, kök, pelvis, iki bacak,
ayaklar ve kamera aynı. Azaltılmış harekette izlenen 18 kemiğin
73 karesi de birebir. Sonuçlar yalnız bu beceri ve açının ölçümüdür.
