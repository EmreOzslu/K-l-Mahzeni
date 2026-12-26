# R200 P3 · değişmez okuma ve görev kanıtı

## Okuma ayrı, yazma ayrı
```bash
python3 tools/repo_excellence/task_evidence.py read origin/main --path src/js/x --path tools > /tmp/read-snapshot.json
python3 tools/repo_excellence/task_evidence.py verify-read /tmp/read-snapshot.json
```
Okuma çıktısı yalnız tam SHA, dosya yolu, Git blob OID, mod ve manifest
SHA-256 içerir. Branch değişse de eski SHA'nın okuması aynı kalır; birden fazla
okuyucu birbirini veya yazarı kilitlemez. Dosya içeriği, gizli değer, yayımlama
ya da remote lock yazmaz. Sembol, symlink ve belirsiz pathspec reddedilir.
İçerik gerektiğinde Git'te **pinned commit:path** okunmalıdır, hareketli ref
değil. Bu ayrı dağıtık read-lock servisi değildir: değişmez SHA'dan okuma
gerekli bir read-lock'ı ortadan kaldırır. Mevcut agent.py Git-CAS yazma claim'i
zorunlu koordinasyon kuralı olarak korunur.

## SHA-bağlı görev kartı / teslim kontrolü
```bash
python3 tools/repo_excellence/task_evidence.py card --task EXAMPLE --base origin/main \
  --scope tools/example.py --accept "Çıkış aynı" --suite R200-critical > /tmp/card.json
python3 tools/repo_excellence/task_evidence.py inspect-card /tmp/card.json \
  --tip origin/dot/example --test-report /tmp/runner.json --locks /tmp/claims.json
```
Kapsamı Git ağaç farkından doğrular; gerçek test raporu aynı head SHA'dan
olmalıdır. Boş fark, eksik/başarısız zorunlu suite, başka hata, kapsam taşması,
farklı branch/base/read-only olmayan kaydı olmayan claim ile yeşil vermez.
Registry snapshot'ı gerçek uzak claim'in tazeliğini ispatlamaz, ayrıca
koordinatör uzak SHA kontrolü yapmalıdır. İnsan kabul ölçütü/merge/deploy
kararı ayrı; hiçbir `approval` üretmez.

## Test seçimi ve flaky raporu
```bash
python3 tools/repo_excellence/test_history.py compare /tmp/quick.json /tmp/reference.json
python3 tools/repo_excellence/test_history.py classify /tmp/run1.json /tmp/run2.json
```
Yalnız aynı SHA ve seed, ayrı UTC zamanlı raporlar karşılaştırılır.
Aynı raporu tekrar vermek ek gözlem sayılmaz; çelişkili tekrar reddedilir.
Aynı SHA/seed'de yeşil/kırmızı karışımı karantina *adayıdır*; hiçbir hatayı
otomatik olarak kapatmaz/silmez veya exit 0 yapmaz. Seçilen kapsamın
referansta atladığı kırmızı testleri gösterir. Referans raporun bütün gerçek
oyun testlerini kapsadığını varsaymaz.

Kanıt: 9 fixture, eş zamanlı mantıksal reader/writer ayrımı, değiştirilmiş
snapshot, geçersiz yol/symlink, claim/scope/head uyuşmazlığı; aynı SHA/seed
flaky, exact duplicate ve başarısız seçilmeyen suite kontrolleri.
