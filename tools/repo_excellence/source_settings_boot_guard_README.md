# P10 native settings boot / persistence guard (B57 scoped)

Tests actual `SET`, `saveSet`, `gameLanguage489`, `KARE03` in `src/js/cekirdek/03_engine.js`, extracted via reviewed AST boundaries; deterministic isolated in-memory localStorage and fake WebGL identity only. No real account, browser storage, network or GPU measurement. Seven scenario groups cover missing/corrupt/null records, valid/invalid quality fields, legitimate unknown keys/nested false and zero, explicit save then reload, 21 exact obsolete settings and 4 storage key deletions during one-time 30/60 migration, non-repeated writes on reload, read/write/remove storage failures, language precedence, device quality record/cache and high-tier crash marker. Source and extracted-region SHA-256 recorded. Distinct from existing audio/a11y and mobile584/590 tests.

```sh
npm --prefix tools/repo_excellence/source_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/source_settings_boot_guard_test.cjs
node tools/repo_excellence/source_settings_boot_guard.cjs --out /tmp/settings-boot.json
```

Before source hardening, synthetic native storage tests demonstrate three advisories: root `__proto__` changes **SET's local prototype** (not global Object.prototype), non-record JSON string creates numeric settings keys, and arbitrary non-quality field types are not centrally validated. No live data exposure or external exploit is asserted.

The proposed narrow hardening changes only the one root settings parsing/assign line: accept JSON records, skip only root `__proto__`, preserve all other own keys and insertion order, leave default quality handling and storage keys unchanged. Exact A/B across 32 combinations compares own-property descriptors/order, serialized settings, complete storage traces and final byte values, locale, quality decisions and context-loss count; all equivalent on legitimate records. No broad schema migration or deletion of unknown legitimate/nested data. Candidate reduces 3 advisories to 1. The remaining non-quality field type validation is explicitly partial and needs individual module contracts before behavior changes.

**Only after hardening has been applied**, run the two negative regression tests in `source_settings_boot_security_test.cjs` (intentionally fail against legacy source):

```sh
node --test tools/repo_excellence/source_settings_boot_guard_test.cjs tools/repo_excellence/source_settings_boot_security_test.cjs
```

Candidate 4/4 tests pass, legacy ordinary 2/2 pass, legacy negative 2/2 fail. This is a narrow actual settings persistence guard, not project-wide type schema proof, cloud-sync validation, or physical device FPS claim.

P10 #110 merged at 86a7e854e098966b65ea0cb61fb4ee910044c5b6 after exact source and generated index build, 65/65 critical host suites. The [Chromium evidence](source_settings_boot_browser_evidence.json) records 8 ordinary settings × boot/save/reload (24 exact) plus 3 negative cases (scalar, array, root prototype key). Browser snippet includes real emitted instrumentation and uses real localStorage on an isolated fulfilled HTTP origin; renderer identity mocked, no gameplay/no external requests. [VM A/B evidence](source_settings_boot_vm_parity.json) records 32 exact cases. Repeat with `python3 tools/repo_excellence/source_settings_boot_browser.py BASE_REPO CANDIDATE_REPO CHROME_EXECUTABLE`. Current main passes all four guard/negative tests; general field-type validation stays partial.
