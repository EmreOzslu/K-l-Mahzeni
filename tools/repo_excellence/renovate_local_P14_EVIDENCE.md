# P14 — gerçek Renovate yerel config doğrulaması ve extract

Kaynak `98876bdc8036746af604d3c802d47aef66e0de7f`. Repository config adayı gerçek `tools/repo_excellence/renovate.json`; root'a konmadı. Resmî npm Renovate 45.55.0 (Node 24.24.0 uyumlu), paket SHA-512 integrity `sha512-CZ7aPTqRAJSMNsM7nV2eTAK7yKe/q+VcR3UoODNnj25o5GlTPh7MlGsZ72eBzRSpthhoAGXk8bmgED69TPqolg==` doğrulandı. İzole npm kurulum 593 paket, lifecycle scriptleri kapalı. [Resmî validator rehberi](https://docs.renovatebot.com/config-validation/) ve [local platform extract sınırı](https://docs.renovatebot.com/modules/platform/local/).

Repository-level `renovate-config-validator --no-global --strict` sonucu:
- Eski config exit 1: `dependencyDashboard: true` migration gerekiyor.
- Tek alanlık aday `dependencyDashboard: {"enabled": true}` exit 0. Davranış korunur: `automerge: false`, 2 concurrent PR limiti, aynı 3 manager, aynı pin helper ve package rules. Sadece nested config adayı; GitHub App/reconfigure/root config etkinleştirilmedi.
- Geçersiz manager negative control exit 1.

Exact Git snapshot'ın 341 MB tamamı (0 symlink/submodule) ayrı düz dizine arşivlendi. Sadece bu local kopyada mevcut nested config root config olarak kopyalandı; iki ayrı `--platform=local --dry-run=extract --onboarding=false --require-config=required` çalıştırıldı. Her ikisi exit 0, her çalıştırmanın tüm dosya öncesi/sonrası digest'i aynı. 22 dependency manifest / 119 dependency: GitHub Actions 17/98; Gradle 4/5; pep621 1/16. Eski/yeni full extracted dependency object canonical SHA256 **ab4b06a2316a3454bda9dcab984891a49d29cfb726d9329951af90e966bd4edb** birebir. 0 error, iki açıklanmış warning: lifecycle scripts kapalı olduğu için RE2 native addon yüklenmedi ve RegExp fallback; GitHub token bazı dependency lookup'ları için gerekir. Bilerek token yok, lookup/upgrade planı/PR/branch oluşturma veya gerçek bot çalışması kanıtlanmadı. Local platform deneysel extract-only kapsamında kullanıldı. Ham bağımlılık objeleri yayımlanmadı.

```sh
# Exact installed official CLI in an isolated tool directory:
renovate-config-validator --no-global --strict /path/to/nested-candidate.json
# Exact source snapshot copy, nested config copied to root of that copy only:
renovate --platform=local --dry-run=extract --onboarding=false --require-config=required
# LOG_FORMAT=json LOG_LEVEL=debug ile ayrı eski/yeni local log üretildikten sonra:
python3 tools/repo_excellence/renovate_extract_evidence.py --original /tmp/original-extract.log --candidate /tmp/candidate-extract.log --out /tmp/renovate-redacted.json
python3 tools/repo_excellence/test_renovate_extract_evidence.py
```

5/5 evidence fixture: actual extraction object parity hash, difference, missing/duplicate extraction events, counts mismatch, message/dependency/path redaction. Ruff seçili doğruluk kuralları temiz. Diğer ajanların GitHub Action pin kapsamı veya repo workflow'ları değiştirilmedi.
