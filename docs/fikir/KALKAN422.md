# Kalkan Hücumu · örtülü çıkış (422)

**Bir etkin beceri, bir üst gövde uyarlaması.** Kaynak, elle tasarlanmış 358 çalışması
`dovus358_s_kalkan` (temel `dash`). Bu bir mocap kaydı veya yeni bir tam beden
klibi değil. `assets/hareket/talim416/p08.json` içindeki 117 örnekten, üç
duruş işareti (20, 45, 88) dahil 24'ünün 11 yerel quaternion izi aynen alındı.
Veri sırası kare → kemik → XYZW (16 bit işaretli, düşük bayt önce).
Ham 416 dosyası değişmedi. Denetim, 117 karede komşu anahtarların normalize
doğrusal ara değerlerini kaynağa göre karşılaştırır (en büyük hata 0,474°);
oyunda küresel ara değer ve kemiğe özel görsel harman vardır. İlk kullanıma
ayrı 235 kB talim paketi indirilmez.

Yerel Şövalye, başlangıç Kül Kılıcı ve görünür kalkan, gerçek `s_kalkan`
olayı, mahzen, MID/HIGH. Baş, iki omuz, kollar ve omurga, var olan 0,24 sn
hareketin saatini okur. 170/214'ün çözdüğü avuç merkezleri, dirseklerin yeni
çizim matrisine taşınır. Böylece kalkan kendi dirsek yuvasında kalır ve 214'ün
bilek belleği değişmez. Sonrasında 170'in normal geri alma yolu çalışır.
Alt gövde, kök, menzil, çarpışma, hasar, sersemletme, bağışıklık, süre ve
girdi değiştirilmez. LOW, azaltılmış hareket, diğer ekipman veya sınıflar,
yaralanma, kesme ve talim dahil kasaba yolları eski davranışta kalır.

## Kontrol

```sh
python3 tools/build.py --check
node tools/tests/sovalye_kalkan422.cjs
KM_422_PROFILES=mid,high,low,reduce,miss,roll,wall python3 tools/tests/game_sovalye_kalkan422.py
KM_422_PROFILES=mid KM_422_SHOTS=1 KM_422_PROOF=/tmp/kalkan422 python3 tools/tests/game_sovalye_kalkan422.py
```

Python deneyi Playwright Chromium kullanır. Menüde Şövalye'yi açar, birinci
mahzeni sabit tohumla kurar; seviye 8, birinci beceri yuvası ve açık koridor
test düzeneğidir. Beceri Digit1 ile gerçekten tetiklenir. Önceki davranış,
aynı derlemeden yalnızca 422 çıkarılarak alınır. Tek oyuncu; ağ bağlantılarına
ve servis çalışanlarına izin verilmez. Ek `KM_CHROMIUM` tarayıcı dosyasını
seçebilir. Gerçek telefon ya da donanım FPS ölçümü değildir.

## Yerel ölçüm

a52d0078 tabanı, 851×393 Chromium, 60 Hz sabit adım. MID ve HIGH'da
kaynağa aynı fazda ortalama açısal fark (gövde / omuz-kol / boyun-baş)
16,67° / 23,25° / 15,76° iken 3,73° / 14,08° / 2,92° oldu.
Karakterin hareket doğrultusunda kalkanın öne çıkışı ortalama 0,151 oyun birimi
arttı. Baş ve kalkan yuvası ekranda sırasıyla en çok 4,71 ve 7,05 piksel
yer değiştirdi. 14 etkin kare sonrasında eski pozlar ve avuç merkezleri
yeniden bire bir aynı. Dört profilin 54'er karşılaştırma karesinde kök,
ayaklar, kamera ve mekanik değerleri değişmedi. LOW ve azaltılmış harekette
pozlar da aynen kaldı. LOW'un kalkan nesnesi oluşturmayan yolu da kontrol edildi.
