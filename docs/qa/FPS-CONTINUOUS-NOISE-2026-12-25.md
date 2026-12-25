# 830 — ilk gürültü dokusu hazırlığı

**Kapsam:** 128×128 RGBA periyodik gürültü dokusu, 830 ortak fabrika. Bu doku ilk kalkan, mahzen çevresi, ateş, mimari, arena ve ölüm efektleri tarafından paylaşılır. 754 önceki pakette 841'in shader programını kart altına taşıdı; düşük profilde gerçek 830 dokusunun ilk oluşturulması hâlâ savaş sırasında CPU'yu bir kez tutuyordu.

Gerçek tam döngü profili 67 düşman: updatePlayer 125.5 ms toplam, içindeki mUpdate 123 ms; temel uTick/ekipman işi yalnız 0.6 ms. Önceki 841 özel tick 16.4 ms tek seferlik uç değerinde gürültü üretimi tespit edildi. Bu pakette 830'un aynı periyodik ızgarasında x/y ağırlığı, komşu indeks ve satır ofsetleri frekans başına bir kez hazırlanır. Orijinal interpolasyon işlemlerinin sırası, özel RNG, doku oluşturma zamanı, kimliği ve ayarları korunur. Çözünürlük veya efekt azaltılmadı.

## Kanıt
- Native Three.js r147 host testi: bütün 65.536 RGBA baytı aynı, SHA-256 `596c939d14dadb7d022b727f4a9ba15650ff7f36c4cc937169a054a90f3341e0`. İlk oluşturma 8 UUID RNG çağrısı, sonraki çağrı 0 ve aynı Texture nesnesi. Format, tür, tekrar, mipmap, filtre ve sürüm birebir aynı.
- Sekiz A/B ve B/A dönüşümlü grup, her grupta 32 boş fabrika; host medyanı 4.54→2.45 ms (~%46 düşük).
- Gerçek kartla girilen, 67 düşmanlı aynı mahzen tohumu. PC şövalye ilk gerçek 830 çağrısı 14.0→7.2 ms; Android dokunmatik/DPR2 Cadı 7.4→6.7 ms. Bunlar SwiftShader/Chromium yazılım ortamı örnekleri, fiziksel cihaz FPS'si değil. İki profilde 65.536 doku baytı + 131.072 native kalkan görsel baytı aynı; can, kalkan süresi, renk, ölçek, görünürlük, 36 RNG çağrısı, program bağlama ve draw/triangle eşit. GL ve JS hata yok.
- `node tools/tests/fps_noise830.cjs`; `KM_CHROME=/... python3 tools/tests/fps_noise830_web.py BASE CANDIDATE [--mobile]`. Gerçek hesap/kayıt verisi veya dış ağ yok.
- Ters sıralı gerçek mobil A/B tekrarında da doku ve bütün native çıktılar aynıdır; tek ilk çağrı süresi bu kez eski 13.1, yeni 17.5 ms (eşzamanlı tarayıcı yükü, değişken soğuk zaman). Bundan cihaz hız garantisi çıkarılmadı. Aynı Chromium sürecinde 10 dönüşümlü 32-fabrika grubunda masaüstü medyanı 3.83→3.42 ms, mobil benzetimi 3.75→3.27 ms (~%11–13 daha az izole CPU süresi); bu tekrarlı scoped ölçüm ve byte eşitliği kabul kanıtıdır.
