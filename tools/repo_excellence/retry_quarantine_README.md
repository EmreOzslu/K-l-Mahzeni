# Strict retry and quarantine review (R200 #79)

The existing test_history.py is a read-only classifier (same SHA/seed/timestamp, never suppression), and ci_lane.py already flags unstable output for review. This is an additive stricter receipt/manifest layer; do not replace either or wire it as test-skipping logic.

- Accept only actual local test_runner.cjs schema 1 receipts with full SHA, unchanged clean before/after evidence, uint32 seed, explicit suite mode, exact safe replay text, UTC-normalized independent timestamps, and consistent status totals. Legacy receipts missing clean provenance and dirty/moved checkout receipts fail closed.
- Distinct SHA or seed are different scopes. Conflicting mode at identical SHA/seed/suite and conflicting duplicate timestamps are invalid. Exact repeated receipt never increments evidence.
- Mixed clean observations are **review candidates**, not proof of inherent flakiness: runtime environment identity is not attested by current runner schema. No known test is automatically retried, skipped, or allowed to fail. The tool performs no subprocess, network access or file mutations and does not automatically apply a manifest proposal.
- quarantine_review.json is empty, review-only. An explicit manual entry must cite two distinct normalized-metadata receipt digests with opposite outcomes for exactly the same commit/seed/suite/mode, both before review opening. The entry expires within 30 days; stale and active reviews both leave every failure red. Unknown/forged evidence or suppression fields are rejected. No broad suite-only quarantine or production action.
- Run locally with explicit as-of ISO timestamp:

      python3 tools/repo_excellence/retry_quarantine.py --as-of 2026-12-27T00:40:00Z /path/to/report-one.json /path/to/report-two.json

  A generated review_manifest_proposals list is a suggested manual review, not a saved quarantine. To classify against a separately approved manifest, add --manifest /path/to/manifest.json and include all cited receipts.
- Exit0 only when every supplied qualified observation passes; exit2 on any red, mixed result, or malformed receipt/manifest. Scope is supplied reports only, not overall release health, and all failed results require manual diagnosis/replay. Browser replay text includes --include-browser, but is never executed by this tool.
- Output contains bounded metadata and suggested safe replay only; diagnostics/logs, emails, tokens and other data are not echoed or included in digest.

Tests: python3 tools/repo_excellence/test_retry_quarantine.py

## Actual current evidence

Source baseline f4fbbfecbc4b98f48a76ae4f4e8078482a919cd9. Seven actual clean coordinator runner receipts P6/P7/P8/P9 local+final/P10 local+final, 152 suite observations, 7 unique runs, zero red or mixed; each is a different full commit, so these are separate scopes rather than a false repeated-run match. Explicit as-of 2026-12-27T00:40:00Z. P6 actual dirty-quality receipt (10/10 reported passing but worktree_clean=false) correctly rejected exit2. Existing strict classifier does not claim a current green release from these historical snapshots.

|Receipt revision|Passed|
|---|---:|
|feac9c5806ec714ff229b19e5a504c743a2808a8|12|
|afd9846eff5f4564b2a0d6a2ca09cd4c09c8eeaa|17|
|ef7e73f7a003470794dd224babdb40f209f2e3c6|20|
|ba934cec31f6d4a29ca5ed7899e322a9cd4e8bb2|23|
|4250221a370c1715575ff2ec950e1b378b871bcc|24|
|97d1e6910093b94005a65b2faa518243d965f201|28|
|f4fbbfecbc4b98f48a76ae4f4e8078482a919cd9|28|

Historical P5 C2 pair remains real diagnostic evidence, **not** a strict quarantine entry: historical SHA4b5c78fe9ffe306b6a71cd92373797b991c50f56, seed85401, exact emitted build c5b8a7711c365869471f08e57de2734c926d1f6a883a491c4c0d4ee2bc9673d1. Original first-difference checkpoint69/frame68 with both RNG4138 (raw local log SHA256 4396ab85921913dfb47b26a6512daf10f3ad2e5abba438fb43e959d1050f3dd3), later 123/123 matching comparison (log SHA256 f99582ff17ab5fb5714a5afd7de902a164435909be22069fcfc548b0c6d753a9). First ordinary and later diagnostic runner paths differ and lack exact runner receipt timestamp/provenance. Do not promote to manifest proof or infer the initial error is fixed. P6 later tested shortened 68-frame prefix: different scope, no recurrence. P9 title semantic baseline/candidate differences are different source/builds and not same-revision flakiness; rejected candidate remains red.

11 synthetic negative tests passed: mixed remains red even with active/expired review; no cross-revision/cross-seed mixing, exact time-zone-normalized duplicate dedup, conflicting duplicate/mode rejection, legacy/dirty/moved revision rejection, wrong mode/command/browser opt-in enforcement, two opposing evidence receipt requirement, unknown/forged keys and expiry checks, consistent failure not candidate, uint32/totals/exit and CLI red/duplicate JSON rejection. Synthetic fixture failures were intentionally fabricated for testing the classifier, not actual game defects.

No live data/network, browser, source modification, auto retry or main push. #79 strengthened but no actual qualified mixed report or reviewer approval, and environment fingerprint attestation remains outside this scope.
