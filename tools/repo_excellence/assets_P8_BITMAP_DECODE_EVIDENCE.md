# P8 · ImageBitmap / worker decode (salt okunur)
İlk deney commit'i afd9846eff5f4564b2a0d6a2ca09cd4c09c8eeaa; ters sıra a3e96036322a71dd1ac59351f638f2f9c812b01e, dokuz kaynak SHA ve vendor SHA iki çalışmada aynı. Gerçek vendor Three r147, Chromium 151 software GL. 9 özgün, repo köken kaydı olan WebP, toplam 842.270 B: Emre'nin kaya renk/normal/pürüzlülük, NPOT efekt ve deri, proje içi kutsal oyma/ikon, yaratık/patron alfa. Kaynak baytları değişmedi; Git blob ve SHA kontrol edildi.

Yerel HTTP, aynı önceden alınmış byte buffer'lar, her deneme yeni Blob; HTML Image.decode() vs ana thread createImageBitmap vs worker createImageBitmap ve bitmap transferi. imageOrientation flipY/from-image, premultiplyAlpha premultiply/none, colorSpaceConversion none/default kontrol edildi. Vendor Texture flipY/premultiplyAlpha bitmap yolunda kapalı, ImageBitmap seçenekleri kullanılır. Her render için yeni texture; native HTML baseline iki kez render, dört bağımsız mip/tekrar/alpha/renk örnekleme senaryosu + tam çözünürlük standalone ve glTF yönü. Tam görüntüde gerçek 1024² kaynaklar dahil. Zorlanmış capability=false / injected decode rejection fallback HTMLImage ile geçti; gerçek unsupported iOS cihazı test edilmiş değildir.

| Render | A/A | Ana Bitmap explicit | Worker explicit | Naif default |
|---|---:|---:|---:|---:|
| WebGL2 |54/54|51/54|51/54|0/9|
| WebGL1 |54/54|40/54|40/54|0/9|

- Gerçek baseline 108/108, tüm GL ve console hatası sıfır. Her explicit yöntem her context'te 31.882.752 kanal ölçtü. WebGL2 3 alpha premultiplied vaka 3.201 kanal farkı, maksimum 1. WebGL1 14 vaka 87.311 kanal farkı, maksimum 139. Main/worker ve colorspace default/none aynı sonuç. NPOT 384² ve 768² dokular WebGL1'de mip/tekrar yolunda farklı; POT alpha premultiplication da bit eşit değil. Tam çözünürlük standalone/glTF flip explicit doğru; naif varsayılanlarda her 9 kaynağın ters yönü büyük fark üretiyor (max255).
- 4 opaque POT doku her altı senaryoda iki context'te eşit. WebGL2 tüm non-premultiplied testler eşit; WebGL1 NPOT mip/alpha sınırlaması sebebiyle genel geçiş kabul edilemez. Örnekler profillidir; bütün oyuna genelleme yok. Profil içeren kaynak test edilmedi; colorspace none/default eşitliği ICC'li fotoğraf kuralını kanıtlamaz.
- Ters sıra ikinci WebGL2 deneyinde aynı 51/54 ve 3.201 kanal farkı tekrarlandı, GL/console sıfır.

## Zamanlama
Üç backend ayrı ısındı; her bağımsız tarayıcıda 6 dengeli tekrar, her tur 9 görsel, eşzamanlı üçlü batch, ağ hariç. Toplam 36 ölçülen batch.

| Medyan ms, ilk / ters sıra | HTML decode | Main bitmap | Worker bitmap |
|---|---:|---:|---:|
| wall |162,30 / 78,65|155,80 / 63,10|128,25 / 61,45|
| sync submit |27,65 / 10,05|21,40 / 10,50|23,60 / 10,25|
| 5ms timer max gap |19,95 / 8,65|25,15 / 10,65|15,80 / 9,25|
| RAF max gap |16,80 / 16,70|16,70 / 16,70|16,70 / 16,75|

İlk tur worker 4/6, ikinci 5/6 wall süresinde HTML'den hızlı; ancak ters sıra worker 277,3 ms en kötü süre (HTML 96,3), sync submit 138 ms (HTML 12,2), timer gap 89,9 ms (HTML 9,5), RAF gap 66,7 ms (HTML 16,8) ve bir Long Task (HTML sıfır). İlk çalışmada üç backend Long Task sıfır. Hızlı medyan güvenilir drop önleme değildir. Ana thread çağrı maliyeti Blob, URL, setup ve worker mesajını da içerir; ayrı CPU decode-thread süresi değildir. HTMLImageElement.decode zaten asenkron. Timer/RAF gözlemi software desktop, gerçek cihaz, oyun frame-time, RAM veya 60 FPS kanıtı değildir. Genel bit/piksel eşitliği sağlanmadığı ve kötü kuyruk gecikmesi görüldüğü için üretim kabulü **0**, kaynak/loader değiştirilmedi.

Tekrarlama (aynı checkout, bağımsız Chromium işlemleri):
    python3 tools/repo_excellence/assets_bitmap_decode_probe.py --root "$PWD" --chrome "$CHROME" --json /tmp/ash-bitmap-probe.json
    python3 tools/repo_excellence/assets_bitmap_decode_probe.py --root "$PWD" --chrome "$CHROME" --json /tmp/ash-bitmap-reverse.json --profile webgl2 --reverse
    python3 tools/repo_excellence/assets_bitmap_decode_report.py --raw /tmp/ash-bitmap-probe.json --json /tmp/ash-bitmap-summary.json
    python3 tools/repo_excellence/assets_bitmap_decode_test.py

5/5 fail-closed report fixture: exact, pixel diff, missing context, missing timing, missing render case. Bu bağımsız developer aracı Game runtime'ın değiştirilmiş bir biçimi değildir.
