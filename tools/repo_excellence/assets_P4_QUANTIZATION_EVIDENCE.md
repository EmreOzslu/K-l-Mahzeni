# Repo Excellence P4 · tüm 41 modelde metadata aday kabul kanıtı

**Kaynak:** `a470a4e4b5d9cf047f15723a292b54e8d34bf4b9` — ayrı izole Git kopyası. P3'teki 41 dosyalık açık liste kapsamı değişmedi; önceki SHA `814eb6b`. Bütün 41 özgün GLB'nin SHA-256 ve tanı kategori/hata sayısı yeni SHA'da birebir aynı. Yeni asset yolu otomatik eklenmedi.

Başlangıç ve bitişte `ops/ajan-kilitleri` dalının kayıtları salt-okunur incelendi. Başlangıç 14, bitiş 15 etkin kayıt; asset yazma alanıyla kesişen kayıt yok. Bitişte DOT-REPO-EXCELLENCE-P4 yalnız `tools/repo_excellence` için sahiplik gösteriyor. Aktif kilit dalına veya oyun varlıklarına yazılmadı; hiçbir dal gönderilmedi.

## Ölçülen sonuçlar

- Resmî Khronos 2.0.0-dev.3.10, 312/312 özgün GLB; 269 dosya hatasız, 43 dosyada 424 hata, kesilen rapor 0.
- 41 dosyada 408 `MESH_PRIMITIVE_ATTRIBUTES_ACCESSOR_INVALID_FORMAT`, kaynak standardında eksik `KHR_mesh_quantization` bildirimi.
- İki yeni gövdede 16 sıfır uzunluklu normal hatası; **hariç, değiştirilmedi, uydurma normal yok**.
- 41 bağımsız adayın her biri aynı özgün SHA'ya bağlı, tüm binary chunk ve bildirim dışı JSON birebir, deterministik tekrar üretim candidate SHA ile aynı. Resmî validator 41/41, **0 hata**, 0 kesilme.
- Gerçek orijinal Three.js r147 GLTFLoader (vendor), Chrome151 SwiftShader ile **41/41 model çifti, 164/164 görünüm, 67.174.400 karşılaştırılan RGBA kanal değeri, 0 farklı kanal**. Her model 320×320, aynı iki kamera açısı (0,35 / 2,2), iki deterministik aynı poz (0 / 1). 38 rigli model, 3 statik model; statik modelde ikinci poz yine aynı sahnedir.
- 164/164 eşit kemik matrisi, çizim çağrısı, üçgen; testte her görünüm boş olmayan model görüntüsü. JavaScript pageerror 0, WebGL hata 0. Görüntü yöntemi, P3'te Şövalye meshopt adayındaki gerçek farklı kanalları ve A/A eşliğini ayırt etmişti; reddedilen meshopt adayları burada değiştirilmedi.
- 10/10 yeni fixture/regresyon: açık liste/sürüm/SHA, aday tamper, fazla dosya, resmi validator, eksik görünüm, kemik matrisi ve evidence yol güvenliği.
- Kaynak dosyaları okunurken Git-tracked ve SHA kontrolü; özgün binary varlık üzerine yazılmadı. Çıktılar yalnız bağımsız aday dizininde. Oyun/live/APK yayını yok. Eğer daha sonra adaylar kaynağa alınırsa, bu eşit byte'lar ve doğrulanmış SHA'lar için 408 eski format hatasının kaldırılması beklenir; bugün main'de henüz kaldırılmış sayılmaz.

Sabit sahne ve yazılım GL, gerçek oyun ekipman bağlama/fiziksel cihaz, gerçek tutuş/ayak IK, oyun içi ışık/şader ve FPS kabulünün yerine geçmez. Özgün modeldeki iki sıfır-normal dosyası ayrıca güvenli kaynak üretimi bulunmadan değişmemelidir. Yeni sürümde farklı asset SHA görülürse P4 onayı otomatik devredilemez; tekrar resmi tanı ve görsel kapı gerekir.

## Tekrar üretim

Önce exact a470a4e commit'ini ayrı/test checkout'ta aç. Kilit alanlarını kontrol et. Kaynak repo dışındaki yeni boş bir aday ve test araçları dizini kullan.

```sh
repo="$PWD"
qa=/tmp/ashbelow-quant-p4
mkdir -p "$qa/kit" "$qa/candidates"
cp tools/repo_excellence/assets_p3_dev/package*.json "$qa/kit/"
npm ci --prefix "$qa/kit" --ignore-scripts --no-audit --no-fund
node tools/repo_excellence/assets_khronos_diagnostic.cjs --root "$repo" --kit "$qa/kit" --all > "$qa/source-diagnostic.json"
python3 tools/repo_excellence/assets_quantization_fullgate.py prepare \
  --root "$repo" --base-allowlist tools/repo_excellence/assets_quantization_allowlist.json \
  --diagnostic "$qa/source-diagnostic.json" --allowlist "$qa/allowlist.json" \
  --candidate-root "$qa/candidates" --proof "$qa/candidate-proof.json"
node tools/repo_excellence/assets_khronos_diagnostic.cjs --root "$qa/candidates" --kit "$qa/kit" --all > "$qa/candidate-validator.json"
python3 tools/repo_excellence/assets_quantization_fullgate.py visual \
  --root "$repo" --candidate-root "$qa/candidates" --allowlist "$qa/allowlist.json" \
  --proof "$qa/candidate-proof.json" --validator "$qa/candidate-validator.json" \
  --chrome /tam/yol/chrome-headless-shell --json "$qa/all-visual-proof.json" --batch 5
python3 tools/repo_excellence/assets_quantization_fullgate_test.py
```

Araç geçmiş açık listeyi yalnız aynı kaynak SHA ve tam Khronos kategori/hata sayısıyla yeni Git HEAD'e bağlar; source, candidate, staging path seti, resmi validator rapor yolu/SHA, metadata-only deterministik üretim ve görsel örnek seti birlikte kontrol edilir. Bütün 41 path işlenmeden veya bir karşılaştırma eksik/hatalıysa `pass=false`. Görsel rapor her 5 modelde atomik kaydedilir; yarıda kesilirse tamamlanmış gibi görünmez.

`assets_quantization_allowlist_a470a4e.json`: yeni exact 41 kaynak SHA/path listesi. `assets_quantization_verified_a470a4e.json`: her 41 kaynak ve aday SHA, binary+JSON kanıtı, resmi 0 hata, 4 görsel sonuç özeti, karşılaştırma toplamı ve test raporu SHA-256. Ham aday GLB veya tam browser çıktısı depoya kopyalanmamalı; ayrı review/staging çıktısı olarak kalır.

## P4 bütünleştirme kaydı

Ayrı PR #101 ile doğrulanmış 41 aday uygulandı. Yeni main `0772dd9`'da
41 özgün SHA tekrar birebir doğrulandı; eşzamanlı diğer ajanın 6 commit'i
korundu. Yalnızca aday GLB'ler ve yeniden üretilmiş index (iki varlık hash
değerinde toplam 13 bayt farklı) değişti. Aday Git tree
`b62992e9b4da2c8265ec679a7265bdd49b3f9bc5`, PR head `9465d14`,
birleşmiş main `9cda3c3f65ec9a36bb41cbc8499cf17237c90e65` exact tree
eşit. Derleme ve Repo Excellence CI başarılı (52022170942, 52022170952);
aktif varlık kapsamı kilidi yalnız bu exact merge sonrasında bırakıldı.
Runtime sahne/gerçek donanım FPS ölçümü yapılmış değildir.

Birleşme sonrası main'de resmi Khronos taraması yeniden çalıştı:
312 dosya, 2 hata dosyası, 16 hata, 0 rapor kesilmesi. Başlangıçtaki
424 hatanın 408'i kaldırıldı; kalan iki dosyaya dokunulmadı.
