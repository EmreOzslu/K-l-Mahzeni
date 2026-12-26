# Repo Excellence P3 · model adayları, piksel ve rig kanıtı

Kaynak: `814eb6b4bf1faee3b8cd291dc0cec08da2237c33`. Araçlar ayrı geçici klasörde çalıştırıldı; kaynak GLB, runtime, kayıt, canlı yayın ve mevcut Blender sanat üretimi değiştirilmedi. Aday GLB'leri commit etmeyin. Bunlar kabul incelemesi için bağımsız çıktılar.

## Khronos düzeltme araştırması

Resmî Khronos glTF Validator `2.0.0-dev.3.10`, 312/312 güncel GLB; önceki taramanın dosya başına düşük sınırı genişletildi. **269 dosya hatasız; 43 dosyada 424 hata; kesilen rapor yok**. Kategori:

- 41 dosyada **408** `MESH_PRIMITIVE_ATTRIBUTES_ACCESSOR_INVALID_FORMAT` (normalize edilmiş imzalı BYTE normal accessor, eksik `KHR_mesh_quantization` bildirimi). Şövalye zırhı 48, Cadı zırhı 38; 36 kutsal model ve gemi/kasaba/saray. Bu bir asset standardı hatasıdır; doğrudan oyun çökmesi kanıtı değildir.
- 2 dosyada **16** `ACCESSOR_VECTOR3_NON_UNIT`: yeni Cadı 10, yeni Şövalye 6. Hatalı vektörler sıfır uzunlukta. Bunlar basit normalize edilebilir küçük sapmalar değildir; özgün üretim yüzeyi/normal bilgisi olmadan uydurulmadı ve aday yapılmadı.

41 bağımsız GLB yalnız `extensionsUsed` ve `extensionsRequired` içinde standart `KHR_mesh_quantization` bildirimi eklenerek aday üretildi. Binary chunk'ların tamamı ve bildirim dışındaki JSON birebir eşit. **41/41 aday Khronos 0 hata**. 41 SHA ve release'i açıkça kilitleyen liste `assets_quantization_allowlist.json`. CLI listedeki her kaynağın Git-tracked olması, güncel HEAD, kaynak SHA, tanı SHA, hata sayısı ve kategorisi birebir eşleşmeden aday üretmez. Üretilen dosyalar kaynak ağacının dışındaki boş bir staging dizinine çıkar; tüm adaylar bellekte doğrulanmadan yazılmaz. Tekrar üretim aynı 41 candidate SHA/kanıt kaydı verdi. `KHR_mesh_quantization` mevcut Three.js r147 GLTFLoader tarafından desteklenir; 41 dosya için gerçek runtime kabulü yine ayrı gerekir.

Gerçek r147 Loader + Chrome151 SwiftShader'da 320×320, iki kamera açısı, iki aynı deterministik kemik pozu:

| Metadata aday örneği | SkinnedMesh | Kemik | 4/4 piksel eşliği |
|---|---:|---:|---|
| Şövalye zırhı | 48 | 53 | 0 kanal farkı |
| Cadı zırhı | 38 | 53 | 0 kanal farkı |
| Kutsal D-KA01 | 8 | 53 | 0 kanal farkı |
| Gemi | 0 (statik, 23 mesh) | 0 | 0 kanal farkı |

Tüm dört örnekte 16/16 karşılaştırma, aynı matris/çağrı/üçgen, JS/WebGL hata 0. Gemi statik olduğundan iki poz aynı sahnedir. Kalan 37 aday için görsel doğrulama burada yapılmadı; yeni model varlığı yayımlanmadı.

## GLTF Transform ve meshopt

Resmî glTF Transform `4.5.1` + `meshoptimizer 0.25.0`. Üç gerçek orijinalde extension-only roundtrip (weld/reorder/quantize transform çağırmadan):

| Orijinal | Kaynak byte | Aday byte | Sonuç |
|---|---:|---:|---|
| Şövalye | 5.794.064 | 4.411.832 | Mesh/node imzası eşit değil, reddedildi |
| Cadı | 3.147.832 | 2.483.748 | Mesh/node imzası eşit değil, reddedildi |
| Kıyamet | 197.896 | 120.536 | Mesh/node imzası eşit değil, reddedildi |

Normal `meshopt({level:'medium'})` negatif kontrolünde Kıyamet 81.564 B oldu ama mesh/node/skin imzası değişti; reddedildi. Salt küçüklük kabul değildir.

Buna karşılık yeni `assets_meshopt_exact.cjs` orijinal sahne grafiğini yeniden yazmadan yalnız uygun bufferView'ların byte dizisini kayıpsız sıkıştırır; işaret, topoloji, texture, skin, klip ve accessor sırası korunur. Orijinal vendored r147 çözücüsü her bufferView'u yeniden okudu; 102 + 47 + 13 = **162/162** decoded view, toplam 9.066.640 B veri, birebir eşit ve JSON graph codec metadata dışı birebir. 3/3 resmi validator 0 hata.

| Aday | Ham kaynak → aday B | gzip -9 kaynak → aday B | Gerçek r147 piksel / karar |
|---|---:|---:|---|
| Şövalye | 5.794.064 → 5.201.148 | 4.135.570 → 4.291.146 | 4/4 karşılaştırmada fark; A/A orijinal kontrol 4/4 bit eşit, **reddedildi** |
| Cadı | 3.147.832 → 2.843.564 | 2.329.291 → 2.448.984 | 4/4 RGBA eşit; gzip büyüdü, ağ optimizasyonu adayı **reddedildi** |
| Kıyamet | 197.896 → 140.568 | 107.958 → 89.542 | 4/4 RGBA eşit ve %17,06 gzip küçülme; sadece **aday olarak** korundu |

Şövalye'de byte ve rig eşliği görsel eşliği garanti etmedi; 14.780–17.698 kanal farkı. Kesin kök neden iddia edilmedi. Üç modelde aynı bone matrisi/çağrı/üçgen, JS ve GL hata sıfır. Bu kanıt yazılım çizicideki sabit sahneye aittir; APK, fiziksel FPS ve gerçek oyun sahnesi kabulü henüz yok.

## Blender tekrarlanabilirliği

Blender **4.3.2** ile gerçek mevcut Kıyamet GLB'si iki tamamen ayrı factory-startup, headless süreçte import ve GLB export edildi. İki çıktı 276.096 B ve aynı SHA-256 `c6be17a5879cb0d4ec2d89566e650b1f30c6e8448734207837c7a682deb022a6`. 3 Blender mesh, 1 armature, 53 kemik, 3.932 vertex. Bu aynı export ayarları için tekrarlanabilirlik kanıtı; özgün Kıyamet ile aynı dosya veya görsel ispatı değildir (orijinal 197.896 B, model export graph yeniden düzenlendi). Üretime aktarılmadı.

## Kullanım

```sh
kit=/tmp/ash-p3-tools
npm install --prefix "$kit" --ignore-scripts --no-audit --no-fund \
  @gltf-transform/core@4.5.1 @gltf-transform/extensions@4.5.1 @gltf-transform/functions@4.5.1 meshoptimizer@0.25.0 gltf-validator@2.0.0-dev.3.10
node tools/repo_excellence/assets_khronos_diagnostic.cjs --root "$PWD" --kit "$kit" --all > /tmp/ash-khronos.json
mkdir /tmp/ash-quant-candidates
python3 tools/repo_excellence/assets_quantization_probe.py --root "$PWD" --diagnostic /tmp/ash-khronos.json \
  --allowlist tools/repo_excellence/assets_quantization_allowlist.json --out /tmp/ash-quant-candidates
node tools/repo_excellence/assets_khronos_diagnostic.cjs --root /tmp/ash-quant-candidates --kit "$kit" --all
python3 tools/repo_excellence/assets_p3_test.py
node tools/repo_excellence/assets_meshopt_exact_test.cjs "$kit" "$PWD"
mkdir /tmp/ash-model-candidates
node tools/repo_excellence/assets_meshopt_exact.cjs --root "$PWD" --kit "$kit" --out /tmp/ash-model-candidates assets/hero/kiyamet.glb
node tools/repo_excellence/assets_transform_probe.cjs --root "$PWD" --kit "$kit" --out /tmp/ash-model-candidates assets/hero/kiyamet.glb
python3 tools/repo_excellence/assets_visual_parity.py --root "$PWD" --chrome /tam/yol/chrome \
  --pair armor "$PWD/assets/hero/kiyamet.glb" /tmp/ash-model-candidates/kiyamet-exact.glb --json /tmp/ash-pixels.json
blender --background --factory-startup --python tools/repo_excellence/assets_blender_export_probe.py -- \
  --root "$PWD" --input "$PWD/assets/hero/kiyamet.glb" --output /tmp/ash-export-a.glb
```

Allowlist yalnız kayıtlı SHA için geçerlidir; yeni commit'te otomatik genişletme veya kaynak üzerine yazma yok. Yeni main için size/sha ve resmi tanı yeniden bağımsız kontrol edilir. Dokümante edilen araç bağımlılıkları yalnız geçici klasöre kurulur.

## Ledger

- 127: gerçek üç glTF Transform aday ve negatif kontrol, imza kapısı; tümü reddedildi.
- 128: 3 gerçek modelde byte/graph ve validator eşliği, 2/3 r147 görsel eşliği; yalnız Kıyamet ağ küçülme adayı. Runtime'a uygulanmadı.
- 129/130: yeni KTX2 dönüşümü/yükleyici/cihaz fallback testi yok; P1 rol ve header denetimi korunuyor.
- 131: iki ayrı headless gerçek GLB export hash eşit; özgün varlık eşliği ve tüm Blender üretim hattı değil.
- 132: 6 skinned model örneğinde aynı 53 kemik, iki aynı poz ve matris eşliği; elde/ayakta gerçek silah temas/IK kabulü ayrı.
- 133: deterministik küçük bone poz dönüşümü; gerçek mocap ayak kayması ve oyun frame ölçümü yok.
- 134: zırh ve kutsal GLB piksel/rig kıyasları; tam oyun ekipman bağlama her sınıf/poz için ayrıca gerekir.
- 126: 312 detaylı resmi tarama yenilendi; 41 metadata aday resmi validator sıfır, 2 sıfır-normal dosyası dokunulmadı. Kaynakta düzeltme yapılmış sayılmaz.

8 Python fixture ve 4 gerçek r147 decoder fixture denetimi başarılı.
