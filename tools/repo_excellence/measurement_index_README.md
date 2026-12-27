# R200 #184 · revision-bound measurement metadata index

An additive offline audit index, not a release/FPS score or a replacement for test_history, retry_quarantine, perf_evidence, release_verify, artifact integrity or individual tests. It binds the **supplied** reports to exact SHA256 receipts and locally available full Git commits. It verifies selected underlying Git object hashes (emitted index, rig assets and source, motion asset/source). That is content/provenance consistency, not cryptographic authentication of who conducted a measurement. No browser, live network, publication, source writes, or automatic improvement claim.

Commands (from a checkout containing the referenced history and evidence):

    python3 tools/repo_excellence/test_measurement_index.py
    python3 tools/repo_excellence/measurement_index.py --manifest tools/repo_excellence/measurement_index_P12.json --expected-revision 55aad962a84cbbf46520cde62f296d2ec3dd37f8

For isolated artifact storage use --evidence-root /path/to/local/evidence-copy --repo /path/to/git/history. Manifest allows explicit bounded repository-relative tools/repo_excellence JSON/JSONL paths, exact file SHA256, adapter, full revision and ID; no symlinks/path traversal, duplicate keys/paths, or unbounded evidence. Git commands only local fixed objects with validated commit/path and size caps. Output is scoped facts and metadata, not raw logs or arbitrary user/device identifiers.

Each adapter derives its scope rather than trusting a generic "PASS" supplied by the manifest. Runner validation reuses the P11 strict normalized receipt (clean unchanged revision + exact seed/mode/replay). Browser/asset adapters compare Git-emitted index hashes; the stock rig adapter checks CPU and browser revisions, four exact low/mid class profiles, 21 asset bytes and four source hashes; contact verifies 11 exact asset/source bytes. Android package scope is signed APK/AAB payload, not installed/physical execution. Physical-device attestation remains false throughout.

Comparisons require explicit expected A and B revisions/build hashes, scope, browser, renderer fingerprint, host fingerprint, quality profile, viewport/DPR, seed, scenario and physical/synthetic scope to match appropriately. Different A/B revision is permitted only with explicitly expected identities; an unexpected SHA, host, quality, viewport, seed, browser or scope mismatch rejects comparability. Missing metadata is UNKNOWN, never implied from a similar renderer label. A known matching metadata set is only comparability, not improved metrics, valid visual parity, or global PASS. Existing historical browser runner schemas lack some metadata; the index reports that gap rather than inventing it. Failed/rejected candidates and historical scopes remain separate, and missing file becomes UNKNOWN_MISSING_ARTIFACT. The CLI exits2 for red, rejected, unknown, incomplete comparison, invalid evidence, or lack of any expected-revision scoped pass. Exit0 would mean only supplied index consistency/scoped evidence, never global release or FPS.

## Actual indexed P8–P11 evidence

Source snapshot / inspection baseline 55aad962a84cbbf46520cde62f296d2ec3dd37f8; the requested revision is that exact P11 receipt, not inferred current main. Index manifest binds eight concrete artifacts.

|Entry|Exact scoped result|Verified quantity/limitation|
|---|---|---|
|P8 axe|FAIL_SCOPED|4 audits; 13 violated-node occurrences; 86 incomplete node occurrences|
|P8 fence|REJECTED_CANDIDATE|8 pairs; 48 detail cases; AA24 equal, AB14 equal|
|P9 shader diagnostics|REJECTED_CANDIDATE|AA same revision/build/browser/renderer/quality; host fingerprint, seed and viewport absent|
|P10 fixed pass|REJECTED_CANDIDATE|A/A and A/B comparison metadata incomplete; B local candidate hash has no Git revision binding|
|P10 rig|PASS_SCOPED|21/21 numeric files, 4/4 synthetic runtime profiles, Git bytes and revisions match|
|P11 motion contact|MEASURED_SCOPED|11 Git source/asset hashes, two classes, offline stationary-root CPU scope|
|P11 local test runner|PASS_SCOPED|32/32 local suites with exact clean revision/seed provenance; only entry applying to requested P11 revision|
|Historical Android package|PASS_SCOPED|2 signed/payload-attested receipts; physical_device=not_checked, installed=false|

Exact raw P11 runner receipt copied unchanged as measurement_p11_runner_receipt.json (all passes, no diagnostic payload fields). The other evidence files already existed in the repository and are referenced rather than duplicated. The generated measurement_index_P12_result.json is the actual local output. Exit2 expected: 4 red/rejected, 3 incomplete comparisons, 3 scoped passes total (one requested revision), 1 measured-only entry, zero physical attestation, global_release_or_fps_pass=false. Do not interpret historical rejected candidates as a current newly introduced bug or historical PASS_SCOPED as current correctness.

13 synthetic negative tests passed: known host/quality/seed/viewport/browser/scope mismatch; unexpected revision/build versus explicitly bound A/B; missing metadata and unbound candidate; unsupported physical claim; known mismatching shader A/A profile; runner wrong/dirty revision; Git contact source mismatch; package install/physical scope; absent/stale/tampered evidence; duplicate path/unsafe/symlink/JSON keys; incomplete axe profiles. These negative fixtures are validator checks, not newly observed gameplay failures. Existing measurement pipelines remain unchanged; applying mandatory evidence contracts across all historical systems remains an open #184 gap.

CI integration: only the 13 independent fixture tests are suitable for mandatory CI. The full historical index is a **manual local diagnostic** over immutable local Git objects, which can be unavailable in shallow/new clones or on unpublished historical objects. The index reports UNKNOWN_GIT_OBJECT (or expected_revision_available=false) and exits2 when that exact object is unavailable; it does not fetch, reconstruct, or mark missing source PASS. Existing-object content/hash mismatches are invalid evidence and remain rejected. The additional fixture simulates a shallow Git history without reading real Git objects.
