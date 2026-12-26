# P5 source contracts and correctness lint

Read-only tooling; no gameplay change, no automatic formatting or deletion. Baseline checkout `4b5c78f`, using actual `srcmap` ordering and Acorn 8.15.0 from existing `source_tools`.

```sh
npm --prefix tools/repo_excellence/source_tools ci --ignore-scripts --no-audit --no-fund
npm --prefix tools/repo_excellence/source_lint_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/source_event_contracts_test.cjs tools/repo_excellence/source_lifecycle_contracts_test.cjs tools/repo_excellence/source_lint_guard_test.cjs
node tools/repo_excellence/source_event_contracts.cjs --out /tmp/source-events.json
node tools/repo_excellence/source_lifecycle_contracts.cjs --out /tmp/source-lifecycle.json
node tools/repo_excellence/source_lint_guard.cjs --out /tmp/source-lint.json
node tools/repo_excellence/source_lint_guard.cjs --baseline /tmp/source-lint.json --gate --out /tmp/source-lint-next.json
```

* Events: 256 mentioning modules parsed, 24 literal event names, 564 listeners, 25 dispatch sites, 561 literal owner IDs, 3 absent IDs, 2 dynamic names, 34 unresolved callbacks, 0 parse errors. No repeated same-event owner ID or used required missing argument detected. One 3-parameter listener on a 2-argument dispatch uses only the first parameter, so not an error. Actual ON core VM tests verify ordering, dedupe, removal, exception isolation, reduction and first-result semantics. Static inventory does not enforce distributed ownership or validate types at runtime.
* Lifecycle: 566 mentioning modules parsed, 721 listener adds, 12 removes, 684 timer/frame acquisitions, 175 cancellations, zero static capture mismatches. Dynamic closures and component lifetimes are advisory only. Actual `1050_cihaz_raporu.js` harness verifies cleanup on visibility, pagehide, restarting, zone change, completion, and foreign run ownership. No physical-device leak claim.
* Lint: exact pinned ESLint 10.17.0 and Biome 2.6.12, selected correctness rules only. Original standalone Biome parsing reports a top-level `return` that is legal in the concatenated game wrapper; disposable per-file IIFE wrappers preserve this syntax, with source line offsets corrected. Existing findings are not silently erased: new regression counts can be compared with `--gate`. No `no-undef` or cross-module redeclaration rules because the concatenated legacy architecture shares scope. Duplicate differing values are candidates for human review, not automatic edits. Source duplicate examples: `10_main.js` `openNpc` (same shorthand), `632_kare_olcum.js` `last` (different values), icon/translation duplicate definitions. No gameplay file changes.
* Ledger: B48 selected correctness ESLint pilot; B49 partial Biome selected lint, no broad style rollout; B52/B53 partial event contract/owner inventory and core behavior; B56/P94 partial static lifecycle inventory and real isolated source behavior. Remaining production contract enforcement, complete leak profile, and migration are not declared verified.

P5 entegrasyonunda source_lint_tools sabit lock paketi için gerçek npm audit
çalıştı: 0 info/low/moderate/high/critical bulgu, exit 0.
Araç yolunu ayrı geçici kurulum için KM_LINT_TOOLS ile gösterebilirsin;
CI sabit lock ile RUNNER_TEMP içinde kurar. Ağ veya üretim bundle bağımlılığı değildir.
