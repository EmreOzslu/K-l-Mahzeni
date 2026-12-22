# 363 · Kasabada serbest kol duruşu ve koşu

**Kapsam:** Ayna Dansçısı, Gölge Avcısı, Demir Arbaletçi. Yalnız oyuncunun
elleri boşken, görünür oyun GLB’sinde, iki üst kol ve iki önkol. Bunlar iki
kaydın ortak uyarlamasıdır; altı yeni tam vücut klibi değildir. Normal
yürüyüşte eski klip, gövde ve başta 348, ayaklarda mevcut destek çözümü
korunur. LOW, azaltılmış hareket, yüklenmemiş klip, elde ekipman, eylem,
kaçış, yaralanma ve mahzen için eski animasyon geçerlidir.

**Kaynak ve lisans:** [The 100STYLE Dataset — Ian Mason](https://www.ianxmason.com/100style/),
[arşiv](https://doi.org/10.5281/zenodo.8127870), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
Ian Mason, Sebastian Starke ve Taku Komura, *Real-Time Style Modelling of
Human Locomotion via Feature-Wise Transformations and Local Motion Phases*.

- `Neutral_ID.bvh`: 975–1194. kareler (başlangıç 16,250 sn).
- `Neutral_FR.bvh`: 2072–2291. kareler (başlangıç 34,534 sn).
- [351 kataloğundaki](../editor/mocap-style/index.json) 67 konum örneğinin
  SHA-256 özeti doğrulanır. İstenirse özgün arşivdeki 60 Hz BVH’den aynı
  kesitler tekrar hesaplanıp bayt eşitliği sınanır.
- Omuz çizgisine göre eğim ve açıklık, dirsek bükülmesi ve önkol düzlemi.
  Duruştaki neredeyse düz dirseğin belirsiz burulması azaltılır, kostüm
  için bir miktar açıklık bırakılır. Koşuda diz ayrım tepesinden tepeye
  üç çevrim (12→26→41→56) ortalanır. Uç değerler eşlenir ve 32 noktaya
  örneklenir. Oyunun ekranda görünen diz tepesine göre 1/8 çevrim
  hizalaması yapılır; adım saati ve oyuncu hızı değiştirilmez. Eski pozun
  üzerine açıları toplamak yerine hedefe doğru sınırlı slerp uygulanır.
  Eşikler arasında geçiş süresi 0,36 sn. Ek dosya indirilmez.

## Kontrol

```sh
python3 tools/mocap_oyuncu363.py
# Özgün arşiv varsa: python3 tools/mocap_oyuncu363.py --archive /path/to/100STYLE.zip
node tools/tests/oyuncu_ritmi363.cjs
python3 tools/build.py --check
python3 tools/tests/game_oyuncu363.py
```

Son test Playwright ve NumPy kullanır; Chromium yolu için `KM_CHROMIUM`
tanımlanabilir. Yerel yeni karakter menüsünden girer; sabit 60 Hz
simülasyonunda engellerden arındırılmış bir kasaba şeridinde ileri tuşunu
basıp bırakır. Ölçüm başına 242 duruş, 82 koşu, 52 duruşa dönüş karesi
vardır. Her bölümün ilk 22 geçiş karesi hariç, **ortalama alınmamış**
kaynak konumları ile gerçek GLB’nin altı açısı aynı fazda karşılaştırılır.
İki omuzun ileri/geri açısı ve dirsek bükülmesinin faz korelasyonu ayrıca
uyarlanmış döngüye karşı ölçülür. Bu bir fiziksel cihaz FPS sonucu değildir.

| Karakter | Duruş RMS (rad) | Koşu RMS (rad) | Duruşa dönüş RMS (rad) |
| --- | ---: | ---: | ---: |
| Ayna Dansçısı | 0,262 → 0,048 | 0,468 → 0,048 | 0,244 → 0,050 |
| Gölge Avcısı | 0,432 → 0,061 | 0,469 → 0,049 | 0,390 → 0,061 |
| Demir Arbaletçi | 0,293 → 0,049 | 0,479 → 0,049 | 0,270 → 0,051 |

Değerler bir Chromium çalıştırmasının önce/sonra sonuçlarıdır; ölçülen
eklemler dışındaki poz ve kıyafet kalitesine ilişkin puan değildir.
