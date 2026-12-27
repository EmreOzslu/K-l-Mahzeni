# P13 — Actions çıktısı saklama politikası ve gerçek metadata envanteri

Kaynak `f1f36f3958750022e9d8a03621b20091c466efe0`. 18 GitHub workflow'unda direct `actions/upload-artifact` adımları incelendi: 7/7 açık literal retention, 4×3 gün, 2×7 gün, 1×30 gün. Varsayılan üst sınır 7 gün, sıradan kısa ömürlü QA için 3 gün önerilir. 30 günlük **tek dar istisna** `ash-integration.yml` / `studio-bundle` / `AshHub-${{ github.sha }}` / tam iki public dağıtım dosyası (standalone HTML ve registry JSON). İsim, workflow, job veya path değişirse istisna kendiliğinden genişlemez. Android APK/AAB GitHub Release asset'leridir; bu Actions artifact politikası onları temizlemez. Hiçbir mevcut workflow/deployment/GitHub setting değiştirilmedi.

GitHub connector ile 4 yakın push SHA'sının 14 run'ı ayrıca okundu: 3 gerçek kalite artefaktı, toplam 1.370.918 B; üçünde metadata ömrü ~7 gün. Public repository-wide metadata API 13/13 sayfa döndürdü; gözlem sırasında total_count 1291→1292 değişti, 1 duplicate tekrar ve 1291 benzersiz ID gözlendi. Bu atomik veya eksiksiz tarihsel kayıt değildir; bağımsız pagination sırasındaki hareket belgeye geçirilmiştir. Artifact içeriği indirilmedi.

| Ömür (metadata expiry−creation) | Adet | Metadata boyutu |
|---|---:|---:|
| 5 gün | 64 | 78.897.754 B |
| 7 gün | 45 | 17.715.580 B |
| 30 gün | 4 | 30.908 B |
| 90 gün | 1.178 | 75.999.705.927 B |
| Toplam | 1.291 | 76.096.350.169 B (~76,10 GB) |

90 günlük legacy grubun metadata boyutu toplamın %99,87'si. Ad/kelime tabanlı kaba Android/APK/AAB gruplanması 1.187 kayıt / 76.008.389.974 B; gerçek paket içeriği incelenmedi, isim heuristiği kesin sınıflandırma değildir. Gözlem 2026-12-27 00:59 UTC: 109 artifact / 96.613.334 B yedi gün içinde, 4 / 30.908 B sonraki 30 gün içinde, 1.178 / 75.999.705.927 B daha sonra expire görünüyor. Hiçbir `expired` flag true değildi. Boyut toplamı GitHub metadata'sıdır; faturalanan kota, para kaybı veya güncel ayarların bu legacy artifact'lara uygulandığı iddiası değildir. Ham metadata sayfaları yerelden kaldırıldı; yalnız agregalar saklandı. **Canlı hiçbir artifact silinmedi, hiçbir retention setting değiştirilmedi.**

Öneri: mevcut kısa retention sözleşmesini koru; 90 günlük eski artifact'lar kendiliğinden expire olacak veya repo sahibi ayrı açık talimatla duruma özel cleanup değerlendirebilir. İmzalı APK/AAB release asset'lerini, signed key draft'ı veya oyuncu kayıtlarını cleanup kapsamına koyma. Gerçek billing quota/usage bilgisi bu public read-only scope dışında.

```sh
python3 tools/repo_excellence/test_artifact_retention_audit.py
python3 tools/repo_excellence/test_artifact_metadata_inventory.py
python3 tools/repo_excellence/artifact_retention_audit.py --root . --ref f1f36f3 --gate --out /tmp/artifact-retention.json
# Yalnız daha önce yetkili/public metadata okumasıyla edinilen JSON sayfaları:
python3 tools/repo_excellence/artifact_metadata_inventory.py --pages /tmp/public-metadata --expected-pages 13 --observed-at '2026-12-27T00:59:09Z' --out /tmp/metadata-aggregate.json
```

8/8 policy fixture (eksik/dynamic/0/noninteger retention, uzatma, dar istisna sapması ve release scope) + 3/3 inventory fixture (duplicate, missing page, malformed metadata, kişisel/arbitrary ad/URL redaction) geçti. Ruff seçili correctness temiz. Exact main policy gate 0 issue. Composite action içi dolaylı upload veya non-Actions storage bu statik kontrolün dışındadır.
