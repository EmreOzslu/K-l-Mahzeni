# Repo Excellence P2 · Asset kanıtı / paket kapısı

Yalnız ayrılmış çalışma kopyasında, SHA `148760e9b74b7eb30fef1d07cab9cd3c08655cc1`. Canlı sunucu, kayıt, APK imzası ve oyun varlıkları değişmedi. Raporlar yerel QA çıktısıdır; bu araç otomatik yayın yapmaz.

## Kullanım

```sh
python3 tools/repo_excellence/assets_evidence_test.py
python3 tools/repo_excellence/assets_guard.py --json /tmp/assets-candidate.json
python3 tools/repo_excellence/assets_audio_evidence.py --workers 4 --json /tmp/audio-evidence.json
python3 tools/repo_excellence/assets_runtime_capture.py --chrome /tam/yol/chrome --json /tmp/runtime-assets.json
python3 tools/repo_excellence/assets_delta.py --base /tmp/assets-base.json --candidate /tmp/assets-candidate.json \
  --runtime /tmp/runtime-assets.json --release "$(git rev-parse HEAD)" --repo-root "$PWD" --strict --json /tmp/asset-delta.json
```

Runtime kanıtında mevcut ortak `tools/lib/oyun.py` QA girişi kullanılır. Tarayıcı yeni, sentetik iki profildir; dış ağ kapalı, render kapalı, menü/kurulum, kale ve 1–2. mahzenler. Gemi/öğretici atlanır. Yükleme yolları gerçek; GPU, görsel, doğal oyuncu akışı veya fiziksel cihaz testi değildir. 2xx yalnız dosya istendi/yanıtlandı kanıtıdır, kullanıcının gördüğü/duyduğu anlamına gelmez. Başka katlar ve mekanikler görüldü sanılmaz. Gözlenmeyen dosyalar silinmez. Delta kapısı eklenen/değişen GLB, bütçe ve kaynak kaydı sorunlarını; silinen hâlâ referanslı dosyaları ve yeni yinelenme/rig/klip adaylarını ayırır. Kasıtlı dışarıda tutulan indeks/metadata varlığı ancak aynı release'in izlenen, erişilebilir yerel dosyası olarak ayrıca SHA ile doğrulanabilir.

Paket üretimi kendi temiz yerel worktree'sinde, onaylı gerçek mevcut üreticilerle yapılır. `assemble.mjs` sabit esbuild'i kullanır ve her çalıştırmada taze out-beta ister.

```sh
sha=$(git rev-parse HEAD)
python3 tools/build.py --verify --check
python3 ops/cloudflare/package-release.py "$PWD" /tmp/km-demo ops/cloudflare/demo.assets demo "$sha"
GITHUB_SHA="$sha" node ops/cloudflare/assemble.mjs "$PWD" "$PWD/ops/cloudflare/account" "$sha"
python3 tools/repo_excellence/assets_package_evidence.py audit --kind demo --stage /tmp/km-demo --release "$sha" --json /tmp/demo-package-manifest.json
python3 tools/repo_excellence/assets_package_evidence.py audit --kind beta --stage ops/cloudflare/out-beta --release "$sha" --json /tmp/beta-package-manifest.json
python3 tools/repo_excellence/assets_package_evidence.py verify --stage /tmp/km-demo --manifest /tmp/demo-package-manifest.json
```

Birebir kaynak kopyası olmayan, bilinçli üretilen HTML sürüm işaretleri ve split kodların SHA16 içerik adı doğrulanır. Her gerçek paket girdisine tam SHA-256 + byte boyutu ve kaynak adı yazılır; imzalı APK için ayrı kapı gerekir. Evre klasörüne manifest yazılmaz; sonradan dosya değişmesi, eksik/fazla dosya veya sembolik bağlantı hata verir. Beta stüdyo ve login dosyaları yalnız beta izinli eşlemeleridir; demo için private-prefix yasaktır. Bu denetim CDN/Worker yetkilendirme testinin yerine geçmez ve canlıya dosya koymaz.

## Gerçek sonuçlar · 148760e

- `build.py --verify --check`: güncel index ve 409 bağlantılı ses. Mevcut `package_release_preflight.py` de geçti.
- Açık demo: **1.017 dosya, 113.795.423 B**. 1.014 kaynak kopyası hash/byte birebir; 3 belirlenmiş üretim dosyası. Özel yol/kaçak/eksik/bozuk sürüm: sıfır.
- Kapalı beta: **1.740 dosya, 196.770.769 B**. 1.734 kaynak kopyası hash/byte birebir; 6 belirlenmiş üretim dosyası. Özel beta varlık listesi 1.699; content-addressed 4 dosya (3 JS + CSS) doğrulandı. CI eşleştirilmiş esbuild 0.25.0 **11.959.265 → 10.732.736 karakter**; gerçek FPS ölçümü değildir. Paket izin/kaçak/sürüm hatası sıfır.
- İki saved SHA manifesti ayrı tekrar okuma ile eşleşti: 1.017/1.740; değiştirilmiş/eksik/beklenmeyen dosya sıfır.
- Önceki 0473059 envanterinden güncel 148760e: 1.749 → 1.749 girdi, 0 byte-hash ekleme/silme/değişiklik.
- Yerel Knight/Witch her biri 250 HTTP asset yanıtı (toplam 500); **239 farklı 2xx asset yolu**, başarısız istek 0, HTTP hata yanıtı 0, pageerror 0. Her sınıf kale + 1–2. kat, seed 104/204. 238 yol ana envanterde, 1 gerçek izlenen `assets/varlik/index.json` metadata yolunun SHA'sı ayrıca doğrulandı. Kalan 297 bilinmeyen, 546 kaynak-literal, 614 dinamik aday ve 54 runtime-dışı belge/konsept girdisi; kullanılmıyor kanıtı değildir. Delta strict: 0 hata, 0 review adayı.
- **655/655** gerçek ses kaydı FFprobe metadata + FFmpeg tam decode, sample peak ve reconstructed true peak: 598 MP3, 57 Vorbis; 636 mono/19 stereo; toplam 3.361,278 sn. Hata 0. 595 kayıtta ölçülebilir EBU R128 integrated LUFS, 60 kısa/gate altı; 134 kayıtta reconstructed true peak >0 dBTP ve 128 PCM16 sample peak tavan adayı. Bunlar otomatik gain değiştirme gerekçesi veya duyulur kırpılma ispatı değildir. Hiçbir sesi değiştirmedik.
- 17 bağımsız regresyon geçti: allowlist kaçak/tamper/yanlış release/symlink/split hash, runtime trace release/2xx dayanağı ve eksik metadata ayrımı, asset delta silme/kaynak belgesi ve sentetik PCM ölçüm testleri.

## 200 maddelik ledger değişikliği

- 124: **gerçek sınırlı runtime kanıtı** kaynak statik/dinamik aday envanteriyle birleştirildi; 239 yol ispatı, tüm oyun için unused analizi değildir.
- 136: **655/655 tam dosya ölçümü** format/süre/örnek tepe/true peak/ölçülebilir LUFS; mix veya gain düzeltmesi değil.
- 139: önceki sentetik kapıdan **gerçek demo + beta paket kanıtına** geçildi; ham kaynak ve izin dışı dosya tespitinde iki paket sıfır hata.
- 170: **web** paketleri tam SHA-256, boyut ve kaynak commit bağına sahip; yeniden doğrulandı. APK/AAB imza/exact artifact burada doğrulanmadı.
- 173: gerçek iki web paketinin **tam izin listesi, byte karşılaştırması, generated içerik hash'i ve marker** eşleşmesi.
- 174: yerel aday paket doğrulandı, ayrı yayın adresi ve canlı smoke/kimlik erişimi bu çalışmanın kapsamı değil.

Daha sonraki main commit'lerde tekrar koşturulması gerekir; yukarıdaki ölçümler yalnız 148760e için geçerlidir.
