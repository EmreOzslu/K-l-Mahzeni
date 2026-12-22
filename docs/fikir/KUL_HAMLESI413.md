# Kül Hamlesi: inişte kılıç ve taban

Yalnız Kül Şövalyesi, başlangıç Kül Kılıcı, oynanan mahzen sahnesi. Görsel
düzeltme, 355'teki elle hazırlanmış iniş provasından gelen 371 gövde yayını
korur. Mevcut iniş saatinin çevresinde kılıcın ucunu aşağı indirir; ayaklar
yere değdikten sonra tabanın tekrar havada asılı kalışını kısaltır. Başka
silah, düşük kalite, azaltılmış hareket ve başka beceriler eski yoldadır.

Bu değişiklik hasar, hedefleme, iniş saati, maliyet, menzil, kamera, kök
konumu veya zemin efektini değiştirmez. Nesne ağaçları ve tutuş bağlantıları
aynı kalır. İniş saatiyle eşleşen görsel bir düzeltmedir, yeni mocap değildir.

`python3 -B tools/build.py --check` sonrası
`python3 tools/tests/game_kul_hamlesi413.py`: iki kopyada aynı sahne ve gerçek
Kül Hamlesi komutuyla mekanik/kamera eşliği, düşük/azaltılmış hareket
yedekleri, kılıç ucu ve avuçlar karşılaştırılır. `KM_413_PROFILES` alt küme
seçer; `KM_CHROMIUM` Chromium yolu belirtir. İsteğe bağlı
`KM_413_PROOF=/bir/klasor KM_413_SHOTS=1` gerçek oyun kamerasıyla çıktı alır.
Tarayıcı emülasyonu fiziksel telefon testi değildir.
