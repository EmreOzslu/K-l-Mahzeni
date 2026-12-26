# P5 · KTX2 aday araştırması (129–130)
Temel commit: `4b5c78fe9ffe306b6a71cd92373797b991c50f56`. Çalışma salt okunur oyun varlıkları, ayrı aday klasörü ve yerel tarayıcı ile yapıldı. Üretim değişikliği, varlık değiştirme, push veya yayın yoktur.

## Tekrarlanabilir yöntem
- Khronos KTX-Software 4.4.2 Linux x86_64 resmi sürümü: [release](https://github.com/KhronosGroup/KTX-Software/releases/tag/v4.4.2), [tarball](https://github.com/KhronosGroup/KTX-Software/releases/download/v4.4.2/KTX-Software-4.4.2-Linux-x86_64.tar.bz2); doğrulanan SHA256 `a8781bad05f9624edbf910b7f258cd0a4ba7d3e63b49ecc0a0ab440bf6a0a245`.
- Resmi npm `three@0.147.0`, tam sürüm ve lock. Repo'nun gerçek `vendor/three-r147/build/three.min.js` core'u npm core ile değiştirilmedi: vendor SHA256 `8b41499f3932967697b34e89fdb7a077920380946ea2f5d410345ddb62f76550`; npm core SHA256 `f34446bf875b5fb0dcd93819ffe1d9e182d46634ee855f5d904c6c4ac7cdbc95`. Köprü yalnız gerçek vendor THREE sınıflarını loader'ın import'larına bağlar. Repo gerçek `GLTFLoader.min.js` ile test edildi. Repo KTX2Loader/Basis içermiyor; resmi r147 dış modülleri ve WASM geçici sunucudan sunuldu, üretime eklenmedi. Altı dış dosya toplam 641.585 B (gzip9 286.571 B), oyun aktarımına ek maliyet olarak hesaba alınmalı.
- Altı Git-tracked WebP: monastery stone floor color/normal/roughness, brown leather color, blood RGBA, 384² NPOT fx bolt. Kaynak ve çıktı SHA256, boyut, gzip, format, mip ve yön hazırlama manifestinde. ETC1S Q255/C2 + UASTC Q2/Zstd18, tam mip vs base-only; üç üst-sol yön kontrolü. 27/27 resmi `ktx validate`. `--wmode wrap` 4.4.2 CLI yardımında bulunsa da gerçek denemede exit1; adaylar varsayılan clamp/box mip profiliyle üretildi. Tekrar örneklemesi gerçek görüntüde ayrıca ölçüldü; atlas kenarı özgül kanıt değildir.

```sh
kit=/tmp/ash-ktx-tools
npm install --prefix "$kit" --save-exact --ignore-scripts --no-audit --no-fund three@0.147.0
# Yukarıdaki resmi tarball'ı indir, SHA256 doğrula, ayrı klasöre aç.
# KTXBIN: toktx ve ktx içeren dizin; CHROME: Chromium headless binary.
python3 tools/repo_excellence/assets_ktx2_prepare.py --root "$PWD" --out /tmp/ash-ktx-candidates --toktx "$KTXBIN/toktx" --ktx "$KTXBIN/ktx" --workers 3
python3 tools/repo_excellence/assets_ktx2_browser.py --root "$PWD" --stage /tmp/ash-ktx-candidates --official-three "$kit/node_modules/three" --chrome "$CHROME" --json /tmp/ash-ktx-browser.json
python3 tools/repo_excellence/assets_ktx2_report.py --manifest /tmp/ash-ktx-candidates/manifest.json --browser /tmp/ash-ktx-browser.json --json /tmp/ash-ktx-summary.json
python3 tools/repo_excellence/assets_ktx2_test.py
```

## Gerçek render bulgusu
- Chromium 151 SwiftShader: native WebGL2 27/27, tüm formatlar kapatılmış RGBA32 WebGL2 27/27, native WebGL1 tam mip 12/12 ölçüldü; 240 düzlem piksel görünümü (tam boy, 4x, 16x küçültme ve tekrarlı dokular), 8 PBR görünümü. Gerçek vendor sınıfı/encoding/mip sayısı ve boyutları bütün ölçümlerde beklenenle aynı. Native WebGL2 ETC1S BPTC, UASTC ASTC; zorlanmış RGBA32 işçi transcode yolu gerçek render ile ölçüldü. Her iki WebGL2 profilinde JS/console ve GL hatası sıfır.
- Native WebGL1: 384² NPOT kaynak WebP r147 tarafından 256²'ye küçültüldü; her iki KTX codec'i gerçek yükleme sırasında ayrı ayrı GL_INVALID_VALUE üretti (2 toplam). Bu yol için mevcut WebP fallback zorunlu. Fiziksel WebGL1/2 cihaz profili değildir.
- Repo vendor GLTFLoader ile üç profilde opsiyonel KHR_texture_basisu uzantısı: KTX loader bulunmazsa orijinal WebP yükleniyor; ayrı resmi loader varsa compressed texture render ediliyor; uzantı required ve loader yoksa açıklayıcı hata. GL0. Bu, eksik loader fallback testidir; bozuk KTX sonrası hata kurtarması ve tam oyun entegrasyonu değildir.
- Standalone WebP varsayılan flipY=true; KTX alt-sol (ru) yönü aynı görsel yöne uyuyor. Üst-sol (rd) glTF flipY=false içindir. NPOT üst-sol doğrudan RMS51,82 / çevrilmiş5,08; alt-sol doğrudan5,08 / çevrilmiş51,82. Metadata'yı görmezden gelmek görüntüyü ters çevirir.
- Native WebGL2 gerçek normal p95 açı hatası ETC1S 10,6° tam boy/15,8° 4x; UASTC 4,7°/5,8°. Gerçek alpha RMS ETC1S 1,90 tam boy/5,27 16x; UASTC1,10/2,24. Alpha kaynağı 0–175 arasıdır; şeffaf material ile gerçekten render edildi. Taş PBR RMS ETC1S3,44/2,95; UASTC1,30/1,15. Kayıpsız değiller.

| 6 doku | Ham B | gzip9 B |
|---|---:|---:|
| Orijinal WebP | 471482 | 471750 |
| ETC1S base | 550186 | 549487 |
| ETC1S tam mip | 728282 | 725508 |
| UASTC base | 2247358 | 2247599 |
| UASTC tam mip | 3068924 | 3068018 |

Altı tam mip native WebGL2 transcode buffer toplamı her codec için 3.779.424 B; zorlanmış gerçek RGBA32 15.116.956 B (WebP RGBA mip tahminiyle aynı), yaklaşık %75 daha az transfer buffer'ı. GPU tahsisi, gerçek cihaz RAM, termal veya FPS ölçümü değildir. KTX2 toplam aktarım boyutu bu örneklerde büyüyor, görünüm kayıplı ve WebGL1 NPOT uyumsuz. **Hiçbir aday üretim için kabul edilmedi (0).** Mevcut WebP ve vendor değişmeden kalmalı.

## Ledger
129: Altı gerçek varlıkta 27 resmi doğrulanmış dönüşüm, gerçek piksel/PBR/mip/alpha/yön ve aktarım ölçümü; araştırma tamamlandı, üretim kabulü yok.
130: Gerçek repo r147 core/GLTFLoader + ayrı resmi r147 loader/Basis ile native/forced fallback testi ve WebGL1 NPOT hatası kanıtlandı; fiziksel cihaz, oyun içi KTX2 loader bağlantısı ve bozuk dosya sonrası kurtarma açık.
135: Doku tekrar/mip/alpha/yön ölçümüne ek kanıt; atlas kenar testi veya otomatik atlas düzenlemesi değildir.
