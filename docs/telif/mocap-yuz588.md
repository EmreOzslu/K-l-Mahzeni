# Yüz hareket kaydı (588)

Kül Şövalyesi ve Fırtına Cadısı için 100'er gerçek hareket klibi. Her sınıfta 70 dövüş, 30 diğer. Kod `src/js/x/588_mocap_yuz.js`, veri `assets/hareket/mocap588.bin` (int16 dördey, yaklaşık 470 KB, gzip ile yaklaşık 280 KB). Ayar: `SET.mocap588=false` kapatır; düşük kalite ve azaltılmış hareket tercihi de kapatır.

## Kaynaklar ve lisans

| Kaynak | Şövalye | Cadı | Lisans |
|---|---|---|---|
| CMU Graphics Lab Motion Capture Database, BVH (B. Hahne dönüşümü, github.com/meshula/cmu-mocap aynası) | 60 | 74 | Ticari oyunda serbest ("free for use in research and commercial projects worldwide"). Satır: The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. |
| Mesh2Motion human kütüphanesi | 40 | 26 | CC0 |

CMU klipleri optik hareket yakalama kaydıdır. Mesh2Motion klipleri kendi deposuna göre Blender'da hazırlanmıştır; elle yapılmış olabilirler, bu yüzden "gerçek mocap" sayısı 134'tür. 455 ve 457'nin kullandığı Mesh2Motion klipleri tekrar kullanılmadı. Atölyedeki ACCAD ve 100STYLE kayıtları dövüş içermediği (yürüyüş ve stil yürüyüşü) için bu işte kullanılmadı.

## Yuvalar

| Yuva | Şövalye | Cadı |
|---|---|---|
| Silah vuruş adımı (`a:`) | 28 | 27 |
| Beceri (`s:`) | 16 | 16 |
| Darbe alma (`h:`) | 8 | 8 |
| Takla sonrası toparlanma (`r:`) | 2 | 2 |
| Öldürme ve kritik (`k:`) | 6 | 6 |
| Savaş duruşu ve meydan okuma (`c:`) | 10 | 11 |
| Boşta bekleme (`i:`) | 12 | 12 |
| Diğer (iksir, sandık, NPC, seviye, zafer, giriş) (`o:`) | 18 | 18 |

Dövüş = a, s, h, r, k, c (70). Diğer = i, o (30).

## Oyunda ne zaman oynar

- Temel saldırının her silah adımı (W498) kendi klibini alır; diğer tüm sınıf becerileri `s:<id>` klibini alır. Üst gövde 455'in kemik çizimiyle uygulanır, bacaklar oyunun kendi hareketinde kalır.
- Darbe alınca (ağır, arkadan, art arda, sıradan), öldürünce, kritik vuruşta, takla bitince, düşmana yaklaşınca, can azken, iksir içince, sandık açınca, NPC ile konuşunca, seviye atlayınca, patron ölünce ve bölgeye girince kısa tepki klipleri oynar. Koşarken tepki zayıf oynar, boşta bekleme hareket edince durur.
- 382 ve 566'nın kendi boşta bakınma anlarına denk gelmez; dinlenme taşında oturulurken oynamaz.

## Yeniden üretmek

```
python3 tools/mocap_yuz588.py yaz --cmu <cmu-mocap/bvh klasörü> --m2m <mesh2motion static/assets/human>
node tools/tests/mocap588.cjs
python3 tools/build.py
```

Kayıt listesi `tools/mocap_yuz588.json` (her klip: yuva, kaynak dosya, zaman aralığı). Ham kayıtlar depoda yok.

## Sınama

`tools/tests/mocap588.cjs`: 200 klip, 70/30 bölüşüm, birim dördey, tüm silah adımları ve beceriler, tepki katmanı, ayar ve düşük kalite kapatma. Oyun içinde tarayıcıda gözle bakılmadı (bu ortamda tarayıcı yok); klipler yalnız çubuk figür çizimleriyle kontrol edildi.
