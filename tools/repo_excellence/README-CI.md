# R200-D + I · CI kalite hattı

Oyun ve yayın kaynaklarını değiştirmez. Bu ayrı hat, var olan build.py ve dene.py girişlerinin üzerine kanıt kaydı ekler.

- `python3 tools/repo_excellence/test_ci_lane.py` — yerel birim ve gerçek Git fixture testleri.
- `python3 tools/repo_excellence/ci_lane.py --base origin/main --output qa_out/repo-excellence` — hızlı doğrulama, SHA, çıktı hash/byte, kaynak/üretilmiş dosya denetimi, mevcut workflow izin ve action pin envanteri. Yeni R200 workflow haricindeki eski action uyarıları gözlem niteliğindedir.
- `.../ci_lane.py --repro --output qa_out/repo-excellence` — HEAD'i iki ayrı boş klasöre açar, farklı Python hash seed'lerinde gerçek derleyiciyi çalıştırır, üretilmiş oyun/editör ve harici ses/doku dosyalarının SHA-256'sını karşılaştırır. Canlıya dokunmaz; commit edilmemiş dosyaları test etmez. İki paket aynı olsa dahi commit'teki oyun/editör başka ise kırmızı.
- `.../ci_lane.py --run-selected` — mevcut dene.py test seçimini uygular; eski kırmızı ya da kararsız sonuç varsa REVIEW (2) sayar. `--full` mevcut tam taramayı, `--web` tarayıcı testlerini seçer. Listeleme çalıştırma değildir. FPS/oynanış kapıları ayrıca aşağıdaki mevcut proje rehberiyle koşulmalıdır.
- `.../ci_lane.py --scan --output qa_out/repo-excellence` — kuruluysa actionlint, Gitleaks (redact), OSV-Scanner, yerel iki Semgrep kuralı ve Syft SBOM çağırır. Eksik araç/CodeQL veritabanı NOT_RUN; boş SBOM REVIEW. Güvenlik bulgularının ham çıktısı yayınlanmaz; yalnız sonuç kodu ve süre. Güvenlik scan'ı çalışma zamanı FPS'ini ölçmez.

- `python3 tools/repo_excellence/source_trace.py --line 1200` — gerçek build.py çıktısına göre HTML satırını kaynak JS dosyası/satırına eşleştirir. Çok satırlı derleyici dönüşümleri yaklaşık aralık olarak bildirilir; eski HTML reddedilir. `--out qa_out/repo-excellence/source-trace.json` tüm modül dizinini kaydeder.
- `python3 tools/repo_excellence/impact.py --source qa_out/repo-excellence/source-audit.json --base origin/main --out qa_out/repo-excellence/impact.json` — mevcut AST bağımlılıklarını ters yönde iki seviye yürüyüp dene.py aday testlerini genişletir. Dinamik referans, silinmiş modül, grafik sınırı ve hızlı test kotası varsa tam tarama gerekebilir. Yalnızca planı üretir; test çalıştırmaz.

## Araçlar ve kurulum pilotu

- `mise.toml`: Node 24.24.0, Python 3.12.16, uv 0.13.15. Bu dosya yerel ortam içindir. CI veya oyun motoru sürümünü kendi başına değiştirmez. Mise kurulu değilse aynı sürümler mevcut sistem yöneticisinden sağlanabilir.
- `pyproject.toml` / `uv.lock`: Playwright, PyYAML ve pre-commit'in araç ortamı; uygulama bağımlılığı değildir. `uv sync --project tools/repo_excellence --locked` ile yükle. Tarayıcı indirimi ayrı.
- `uv run --project tools/repo_excellence pre-commit install --config tools/repo_excellence/pre-commit.yaml` yalnız kendi yerel checkout'ında. Kancayı zorunlu sunucu kapısı yerine kullanma.
- `act -W .github/workflows/repo-excellence-200.yml -n`: Docker/act kurulu temiz sandbox'ta kuru prova; prod token/secret geçme. Başarı GitHub'daki gerçek CI sonucunun kanıtı değildir.
- Renovate yapılandırma adayı: `tools/repo_excellence/renovate.json`; uygulama veya self-hosted çalıştırıcı bunun yoluna ayarlanmadıkça etkin değildir. İlk koşu dry-run ve yalnız inceleme amaçlı; otomatik merge kapalı.
- Gitleaks, Semgrep, OSV, Syft, actionlint ayrı sabit sürümlerde onaylı paketten kurulup `--scan` ile çağrılır. CodeQL için ayrı, salt-okur JavaScript/TypeScript veritabanı/CI iş akışı gereklidir. Eski workflow'ların mutable sürümleri/sır izinleri ayrı sahiplik kapsamında tek tek doğrulanıp düzeltilmelidir; bu paket onların davranışını değiştirmez.

Mevcut referanslar: [ajan rehberi](../../docs/AGENT_QUICK.md), [GitHub bakım](../../docs/studyo/GITHUB_BAKIM.md), [yayın](../../docs/WEB_RELEASE.md).
