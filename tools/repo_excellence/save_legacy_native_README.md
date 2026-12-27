# P13 native old-save migration + Worker roundtrip (B141 / B150 narrow)

Synthetic old-record matrix uses actual native `newPlayer`, initial `loadSave` and `save`, current class/tree data, `safe10`, `san25`, `263` backup handlers and `735` integrity/save/load logic. The original native code runs inside independent in-memory VM storage; migrated bytes are then actually submitted to the current Worker with synthetic authenticated identity and real in-memory SQLite. No historical user data, network, actual D1 or browser gameplay. Native fragment, Worker and SQL SHA-256 hashes attached in report.

```sh
npm --prefix tools/repo_excellence/source_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/save_legacy_native_test.cjs
node tools/repo_excellence/save_legacy_native.cjs --out /tmp/ash-legacy-save.json
```

24 synthetic combinations: missing/v1–v5 version, missing/v6=1 tree version, two launch classes, five acts, missing/null/positive creation timestamp variants. All 24 preserve known level, XP, gold, kills, inventory/stash/equipment and identity; 20 pre-v5 records follow the native intentional floor reset to current act start and checkpoint rebuild. Missing tree version follows native class-root reset with refunded points. Mats/defaults normalized. Exact native save→load→save bytes and 735 integrity seal verified 24/24. Current Worker roundtrip/CAS/byte-identical ACK replay 24/24; legacy unscoped GET works but unscoped PUT correctly returns 409. 120 malformed Worker record updates rejected and persisted state unchanged. Seven malformed raw local records rejected; safe10 and 263 recovery native paths restore exact backups while retaining corrupt originals. One corrupted item case retained valid gear, quarantined invalid rarity and preserved raw evidence. Four independent test cases exercise real old-version migration, backup success/failure, native Worker old-record acceptance and rejection.

Important limitations: synthetic historical **shapes**, not known bytes from old client binaries. The repository's separate five historical gameplay fixtures and live browser tests are not rerun here. Selected base/local wrappers and base persisted fields only; production PERSIST additions, class/perk-specific wrappers, full game startup and cloud canonical sync remain outside this host fixture. Native local layer is repair-oriented, not a universal strict schema rejection boundary. B141/B150 remain partial overall; no physical APK compatibility claim. No gameplay or production source modifications.
