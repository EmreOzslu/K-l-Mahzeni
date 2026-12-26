# P5 — doğrulanmış bağımlılık ve CI güvenliği kanıtı

Kaynak: `4b5c78fe9ffe306b6a71cd92373797b991c50f56`. Bu yerel, salt-okuma denetimleridir; canlı dağıtım, sır iptali veya yönetim yetkisi kullanılmadı. Bulgu bir risk adayıdır, sömürüldüğü kanıtı değildir. Kesinlikle ham gizli anahtar değerlerini kaydetmeyin veya rapora eklemeyin.

## Çalıştırma

```sh
python3 -m unittest discover -s tools/repo_excellence -p 'test_dependency*.py'
python3 -m unittest discover -s tools/repo_excellence -p 'test_history_secret_evidence.py'
python3 -m unittest discover -s tools/repo_excellence -p 'test_workflow_pin_plan.py'
python3 tools/repo_excellence/workflow_pin_plan.py --out /tmp/pins.json
# Tam checkout ve resmi checksum ile doğrulanmış Gitleaks 8.24.3:
python3 tools/repo_excellence/history_secret_evidence.py --sha "$(git rev-parse HEAD)" --scope broad_text --gitleaks /path/to/gitleaks --timeout 300 --out /tmp/history-redacted.json
# Resmi registry arşivi ve integrity değeri önce doğrulanmalıdır.
python3 tools/repo_excellence/dependency_inventory.py --sha "$(git rev-parse HEAD)" --upstream-archive /path/to/three-0.147.0.tgz --upstream-integrity "$THREE_INTEGRITY" --report /tmp/deps.json --sbom /tmp/deps.cdx.json
# OSV Scanner 2.0.2 (resmi checksum doğrulandı):
python3 tools/repo_excellence/dependency_scan_evidence.py --osv /path/to/osv-scanner --inventory /tmp/deps.json --sbom /tmp/deps.cdx.json --out /tmp/osv-redacted.json
```

20 yeni fixture doğrulandı. Scanner'lar ağ erişimi ve yeterli geçmiş verisi gerektirebilir. İnceleme bulgusu olan bir tarama temiz/fail-free kabul edilmemelidir. CI üzerinde varsayılan otomatik kapsam, bu pahalı geçmiş taramalarının her çalıştırmada yapılmasını gerektirmez.

## Geçmiş ve pin kanıtı

- Gitleaks: 3.590 ulaşılabilir main commitinden broad_text kapsamına 3.330 girdi, scanner 3.317 patch taradığını bildirdi; 123,284 saniye, 6 redacted olay, 3 rule/path grubu. Ayrı high-risk kapsam 740 scanner patch, 7 redacted olay / 3 grup. Bu sayılar toplanmamalıdır; kapsamlar örtüşür. Binary, üretilmiş bazı veri ve diğer branch geçmişi hariçtir. GCP ve generic API-key eşleşmeleri sahip tarafından ayrıştırılmalı; yayınlanabilir Firebase config ile ayrıcalıklı secret aynı şey değildir. İptal/rotasyon gerçekleştirilmedi.
- 16 workflow, 8 mutable kullanım, 3 dosya, 5 benzersiz upstream release ref'i. Tag commitleri resmi upstream `ls-remote` ve fetch edilmiş commit nesnesi ile doğrulandı. Scalar-only öneri regresyonu yeni policy block üretmedi. `check.yml` ve `ferah994.yml` claim alanı korunur; bu araç yalnızca plan üretir.
- 8 lock (7 npm, 1 uv), 992 kayıt; 992 bütünlük girdisi, 0 çözülmemiş lock kaydı; 875 purl (872 development lock + 3 doğrudan Android Maven bildirimi, tüm transitif Android lock değil); 20 bilinmeyen lisans, 0 çelişki. 876 CycloneDX component (bilinmeyen decoder dâhil). Bağımsız Syft 1.27.0 sparse-checkout kontrolü 705 component/615 purl verir; resolver kapsamları farklıdır.
- 13 vendor dosyası: 11 resmi three@0.147.0 arşivine byte-identical; `three.min.js` yalnızca mevcut deterministik UUID RNG hook değişikliğiyle byte-identical; GLTFLoader minified varyantı sadece upstream header ile eşlendi. Bunları değiştirmedik. Meshopt decoder gömülüdür, versiyon uydurulmadı.

## OSV bulguları (kaynak snapshot)

Lock taraması 8 manifest/961 package entry; SBOM taraması 875 package entry. İkisi aynı 22 package-advisory çifti / 15 ayrı advisory kimliği / 14 package-version bildirir; etkilenenlerin tümü developer tool lock'larında. Aşağıdaki fixed event değerleri OSV kayıtlarıdır, her sürümde uyumluluk garantisi değildir.

| Lock dizini (tools/repo_excellence altında) | Paket/sürüm | Advisory ve fixed event |
|---|---|---|
| schema-dev | ajv 8.17.1 | GHSA-2g4f-4pwh-qvx6: 8.18.0 (ayrı v6 hattı 6.14.0) |
| p3-dev | qs 6.15.1 | GHSA-4mjr-xmp4-gh2g: 6.16.0; GHSA-6pq8-jhm2-2vcw: 6.16.1; GHSA-q8mj-m7cp-5q26: 6.15.2; GHSA-x5fp-wj9c-mxmx: 6.16.0 |
| p3-dev | minimatch 10.2.6 | GHSA-c859-jr93-m5j4: 11.0.8; GHSA-g3hv-75wg-m249: 11.0.1 |
| perf_pilot | minimatch 9.0.9 | GHSA-c859-jr93-m5j4: 11.0.8; GHSA-g3hv-75wg-m249: 11.0.1 |
| perf_pilot | @opentelemetry/core 1.30.1 | GHSA-8988-4f7v-96qf: 2.8.0 |
| perf_pilot | @opentelemetry/instrumentation-knex 0.44.1 | GHSA-qqmp-wf37-98f9: 0.65.0 |
| perf_pilot | @opentelemetry/instrumentation-mongoose 0.46.1 | GHSA-qqmp-wf37-98f9: 0.67.0 |
| perf_pilot | @opentelemetry/instrumentation-mysql 0.45.1 | GHSA-qqmp-wf37-98f9: 0.67.0 |
| perf_pilot | @opentelemetry/instrumentation-mysql2 0.45.2 | GHSA-qqmp-wf37-98f9: 0.67.0 |
| perf_pilot | @opentelemetry/instrumentation-pg 0.51.1 | GHSA-qqmp-wf37-98f9: 0.73.0 |
| perf_pilot | @opentelemetry/instrumentation-tedious 0.18.1 | GHSA-qqmp-wf37-98f9: 0.40.0 |
| perf_pilot | basic-ftp 5.3.1 | GHSA-5pm8-86m8-9m6r: 6.2.4; GHSA-c475-qrg2-pj4r: 6.2.1; GHSA-r4jh-29pc-gfqr: 6.2.3 |
| perf_pilot | extract-zip 2.0.1 | GHSA-7pqw-9j4j-h8q3 / GHSA-jmr9-qjv8-65gv: fixed event yok |
| perf_pilot | zod 3.25.76 | GHSA-mrhx-c7xc-m3w5: 4.6.6 |

AJV 8.18.0 ayrı kopyada minimal package+lock değişikliği ve testin beklenen pin güncellemesiyle doğrulandı: npm ci (scripts disabled), 3 test, 810 wire input (190+317+81+222) ve SQLite cevap şekilleri geçti. OSV tekrar taraması 5 paket / 0 advisory, exit 0. Ana lock değişikliği yalnız AJV. qs için typed-rest-client 2.3.1 doğrudan 6.15.1 ister, Stryker ~2.3.0 ister; önerilen en güncel parent major 3.1.3 mevcut aralık dışında. Kör override/major update yapılmadı. Kalan riskler ayrı tool-chain uyumluluk testleri, SDK/CI çalıştırma ve tekrar tarama gerektirir.

P5 ana entegrasyonunda Android workflow 3 upstream doğrulanmış action SHA
ile pinlendi, scope kilidi korundu. Diğer 5 pin aktif başka ajan kapsamı
nedeniyle uygulanmadı. 18 Android signing lookup + 24 APK/AAB payload
fixture, 17 workflow güvenliği + 6 sözleşme testleri geçti; gate 0 yeni blok.
Ayrıca AJV 8.18.0 üç dosyalı dar dev-tool güncellemesi entegre edildi;
güncel fc1bb77 kaynakta 810 istek + SQLite parity testleri 3/3 tekrar geçti.
Yeni source_lint_tools lock için npm audit exit0, tüm severity 0.
