# DOT P45 — varlık ve yükleme ömrü
Taban: 4a0cb2316647fe508af33ea4dac31e7fb7ed2c87. Kaynak modülleri 01d_gorsel744 ve 22_assets. Görsel dosyası, çözünürlük, mücadele, kayıt, ses, UI veya oyun denge değişikliği yok.

## Ölçülen performans düzeltmeleri (2)
1. **Atlas GPU kaynağını paylaş:** Three r147 Source + sampler anahtarından gerçek GPU paylaşımı; her atlas hücresinin UV/filtre/renk/bağımsız Texture ömrü korunur. Aynı gerçek craft.webp 25 + ban.webp 10 hücre: 35→2 GPU doku ve 35→2 kaynak görüntü yükleme; temel RGBA yükleme baytı 54.067.200→2.949.120 (−94,55%, mipmap ve gerçek VRAM toplamı değil). 600×420 aynı sahne piksel karması 2372097454, GL0, 35 çizim çağrısı, sampler/repeat/offset/encoding/mipmap/resim boyutları eşit. Sonradan gelen aynı atlas hücresi: sadece paylaşım uygulandığında ek 1 upload (2→3); sürüm düzeltmesiyle 2→2, sahne karması 4174774431. Ayrı sampler doğru 3. GPU doku (karma 2666139181); bir tüketici silinince diğerleri değişmez (karma 2391099736), tüm tüketiciler silinince texture=0. Bu tek optimizasyon sayılır; sürüm optimizasyonu alt önlem.
2. **GLB kaynak materyali gereksiz güçlü referansla tutulmaz:** PHMAT WeakMap; dönüşmüş materyal canlıyken gerçek r147 200 MeshStandardMaterial kaynağının GC sonrasında tutulması 200→0, aynı kaynak için tek dönüşüm ve dönüştürülmüş renkler eşit. İzole bellek ömrü ölçümü, toplam cihaz RAM/FPS iddiası yok.

## Gerçek pürüzler (3)
1. PBR ImageLoader ağda sonsuz kalırsa altı yuva doluyor. 20 sn watchdog gerçek requesti iptal eder ve yeniden deneme FIFO üzerinden ilerler. DefaultLoadingManager olayları bir kez tamamlanır; geç gelen callback dokuyu veya sayaçları değiştirmez. Host: yedi numaralı istek serbest kalan yuvaya başlıyor, sekiz dokunun tamamı retry ile geliyor. Native Chromium gerçek Three ImageLoader, test saati 120ms/100ms ölçekli, ağ route ilk isteği geciktiriyor: dokuz başlangıç/bitiş, bir hata, sekiz gerçek görüntü, sıfır bekleyen veya aktif. Normal eşzamanlılık üst sınırı altı.
2. İlk UI görseli, dört saniye emniyet ve pointer kapılarının ilk açılıştan sonra bekleyen timer/listener/callback'leri temizlenir; oyun başlangıcı ve altı yuva FIFO korunur. İlk görsel src hatasında kuyruk açılır. Host kapı ve timer temizliği kontrolü.
3. GLB adları Object prototipine çarpmıyor; örneğin constructor gerçek model yükleme yoluna giriyor, aynı ad tek cache Promise, gerçek Box3 korunur. Kaynak override GLBW biçimi değişmez.

## Doğrulama / sınırlar
- `node --expose-gc tools/tests/pol50_assets.cjs` gerçek Chromium/SwiftShader + gerçek atlas dokuları + WebGL piksel/GL hatası; geçer. CHROME_PATH isteğe bağlı.
- `node --test tools/tests/asset_pressure.cjs` 40+1 online retry, 5.000 eşzamanlı cache callback stresi; geçer.
- `node tools/tests/pol47_assets.cjs` host önceki yükleme ve siluet regresyonları; geçer.
- `node ops/cloudflare/account/glb-bounds-checks.mjs` 180 hiyerarşi, özel transform fallback, gerçek GLTFLoader decode ve korumalı anchor; geçer.
- Bu dar kaynak/IO ölçümleri toplam FPS veya fiziksel telefon/iPad 60 FPS ölçümü değildir. Ana oyun indexi/paketlemesi ve yayın üst entegrasyon tarafından yapılır.
