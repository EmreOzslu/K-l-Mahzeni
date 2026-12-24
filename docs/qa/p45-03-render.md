# P45-03 · Sahne taraması ve temas gölgesi

Taban: `5dcf095cf3125657491ef61df9f1f64c0f853bd6`. Görsel kalite seçimi, animasyon, hasar, düşman davranışı ve kayıt değiştirilmedi. Yalnız `99_canli.js` içindeki temas gölgesi havuzu ve `702_tarama.js` içindeki dilimli statik dekor taraması.

## 6 ölçülmüş optimizasyon

| İş | Gerçek Chromium 151 / Three r147 A→B |
|---|---|
| Temas gölgesinde geometri/havuz anahtarını tekrar üretmeme | 48 gölge, 60 kare: geometri UUID okuması 61→2 |
| Aynı havuzu karede bir kez dirty işaretleme | instanceMatrix version yazımı 2.880→60 |
| Statik dekor için iki ayrı ağaç ziyareti yerine bir ziyaret | 12×8 statik ağ: children erişimi 324→216 (matris erişimleri dahil) |
| İskelet/sprite/gölgeli ışık tespitinde kalan dalı okumama | 3 rig dalı, rig işareti sorgusu 96→6 |
| Yeniden doğrulanan dekorun aynı malzeme anahtarını tekrar üretmeme | decKey17 çağrısı 291→194 |
| Filtrelenen adaylar için ikinci diziyi ayırmama | 96 adaylı grupta filter çıktı dizisi 1→0 |

Temas gölgesi 60 kare × 48 matris: 46.080 float birebir, son kare 65.536 RGBA kanal ve draw/triangle [1,96] birebir. Statik dekor 96 kaynak nesnenin tüm grubu/flags/matrisleri, 65.536 RGBA kanal, draw/triangle [82,354] birebir. Sprite/rig dalları birleştirilmedi. 7×7200 CPU çağrısı sıraları dönüşümlü, 1800 ön ısınma: ilk ölçüm p50 29,5→29,5 ms, son ölçüm 31,0→29,7 ms; dağılım değişken, genel FPS artışı iddia edilmez.

## 8 gerçek güvenilirlik grubu

1. Temas gölgesi havuzu büyürken daha önce aynı karede yazılan 64 matris kayboluyordu; 2 görünür yerine 66, tüm eski matrisler ve yeni iki matris korunuyor.
2. Farklı geometrili temas gölgeleri ilk geometrinin tek havuzuna yazılıyordu; yanlış 6 yerine 3+3, bağımsız doğrudan çizimle aynı RGBA.
3. Gölgesi değişen ağın eski layer maskesi (çok bitli 9 da dahil) doğru geri alınır; başka sistemin verdiği layer 4 zorla çizilmez, havuzda çift/yanlış örnek yok. Her iki sahiplik işareti temizlenir.
4. Dilimli taramada ilk adayın malzemesi kaybolursa eskiden TypeError bütün grubu kesiyordu; geçerli kalan 2 parça aynen birleşir.
5. Adayın hücresi, gölge bayrağı veya renderOrder tarama sırasında değişirse eski gruba zorla sokulmaz; üç geçersiz parça native layer'da, kalan üç parça doğru grupta.
6. Dekor taraması kapalı ayar, başlık modu veya yükleme sırasında devam etmez; bekleyen yineleme de iptal edilir.
7. Aynı bölgenin kökü değişirken eski işin bekleyen sinyali yeni kökü kaybettirmesin; yeni üç kaynak gerçekten birleştirilir.
8. Toplam kök sayısı aynı olsa da yeni dekor görülür; 9–40 sn engeli aynı adetli değişimi saklamaz, leke/birleşik dekor hariç.

## Kapılar

- `KM_CHROMIUM=/path/chrome node tools/tests/p45_03_render.cjs`: gerçek Three r147 WebGL; A/B piksel, matris, çizim ve sekiz hata fixture'ı.
- `KM_CHROMIUM=/path/chrome python3 tools/tests/p45_03_render_web.py BASE CANDIDATE`: gerçek üretilen oyunda Şövalye, kat 1, 67 düşman, harita [70,88,2610922282]. 12 native tick, oyun durumu/draw birebir, 48 gölge her karede, 9.216 float birebir; ısınma/runtime GL hatası yok.
- `build.py --check` ve `--verify --check`: 869 modül, 409 ses bağlantısı.
- Korumalı derleme için koordinatörün `patch-game.mjs` içindeki eski tek havuz drawRules çapası güncellenmelidir: `for(const g of G.values())if(g.used){g.pool.visible=true;g.pool.instanceMatrix.needsUpdate=true;}}` → `for(const g of G.values())if(g.used){g.pool.visible=true;ashDrawPrefix(g.pool);}}`. Bu dosya ayrı koordinasyon kapsamındadır. Geçici yerel korumalı çıktı gerçek oluşturuldu ve `P45_RENDER_PROTECTED_HTML=/path/emitted.html node tools/tests/p45_03_render.cjs` ile iki havuzda 8 native kare, her kare [48,48] etkin float aralığı, kaynak tam GPU bufferSubData 114.688→2.688 bayt, tüm RGBA/draw birebir; önceki korumalı etkin-prefix davranışı korunmuştur, yeni performans maddesi olarak sayılmadı.

Yazılım çizici ve kontrollü tarayıcı fixture'ları; fiziksel telefon/iPad veya canlı ağ FPS/zero-drop iddiası yok. Main veya yayın değiştirilmedi.
