# P10 — ortak CI doğrulaması (çağrılabilir)

Kaynak `cb0e885127d73d435ca2752a3dc357d6a41ced48`. Yeni `.github/workflows/repo-integrity-reusable.yml` yalnız `workflow_call`; `.github/workflows/repo-integrity-manual.yml` yalnız `workflow_dispatch`, yerel `uses` ile çağırır. Yeni push/PR tetikleyicisi yok; diğer ajan workflow'ları ve mevcut `check.yml` byte-identical. Her iki workflow contents:read; secrets aktarımı, satın alma, artifact upload, yayına alma işlemi yok. Resmî commit pin'leri + Node20. Exact checkout SHA guard, caller'ın `GITHUB_SHA` ile eşleşmesini zorunlu kılar. Çağrılabilir iş mevcut `check.yml` üç run-step / dört komutunu birebir korur. Zorunlu branch protection/ruleset işlemi yapılmadı.

Gerçek test: resmi NodeJS Node 20.20.2 arşivi SHA256 doğrulandı; Python 3.12.16. Ayrı, detached cb0e885 checkout'ta mevcut dört komut gerçek çalıştırıldı:

- `python3 tools/build.py --verify --check`: geçti, 3s; index güncel, 409 ses bağlı.
- `python3 tools/tests/build_verify_test.py`: 12/12.
- `python3 tools/tests/repo_links_test.py`: 8/8.
- `python3 tools/repo_links.py`: 8 belge, 473 hedef, 0 hata.
- Git status tamamen temiz; oyun değişmedi. GitHub runner üzerinde workflow_dispatch çalıştırılmadı.

9/9 yeni fixture: exact workflow parity, trigger/secret/permission/ref/mutable pin/command/SHA guard değişikliği reddi; gerçek Bash doğru SHA'yı kabul eder, üç yanlış değeri reddeder. Resmi actionlint 1.7.7 iki YAML için geçti (shellcheck/pyflakes yok); mevcut `workflow_security.py` ve `workflow_contract.py` tam overlay 16→18 workflow, 23→25 job, reusable local call 0→1, mevcut 5 block ve 1 review değişmedi, yeni security/contract block 0.

```sh
python3 tools/repo_excellence/workflow_integrity_contract.py --root .
python3 tools/repo_excellence/test_workflow_integrity_contract.py
python3 tools/repo_excellence/workflow_security.py --root . --base cb0e885 --gate
# actionlint 1.7.7 checksum doğrulanmış binary:
actionlint -no-color -shellcheck= -pyflakes= .github/workflows/repo-integrity-{reusable,manual}.yml
```

Bu değişiklik ortak çağrılabilir CI işini ve yerel manuel caller sözleşmesini ekler; harici ajanların mevcut check hattına migration veya GitHub ruleset zorunlu check'i eklemez. Uygun claim sahibi daha sonra mevcut hattı bu ortak iş üzerinden yönlendirebilir.
