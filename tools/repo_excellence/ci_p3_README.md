# Repo Excellence P3: CI / release pilots

This bounded package leaves active workflows, game source, Workers, credentials and databases unchanged. A validated example or a local proof does not mean a remote workflow was installed or published.

## 70 — Common CI contract

`quality-reusable.example.yml` is an **inactive** read-only `workflow_call` example. The caller supplies a full Git SHA through an environment value (not shell interpolation); the job verifies source, generated artifacts, workflow policies and fixtures. All external action refs are full SHAs. An owner may later move the template into .github/workflows and replace selected existing duplicate steps only after successful comparable GitHub CI runs.

`workflow_contract.py --base FULL_BASE_SHA --gate --template tools/repo_excellence/quality-reusable.example.yml --out FILE` parses reusable input types as actual YAML scalars, distinguishes quoted strings from booleans/numbers, audits required/unknown local caller inputs, and reports dynamic expression candidates as review. New block fingerprints are compared against the prior commit. Repeated setup configurations are inventory, not proof that workflows can be combined safely.

Actual 814eb6b: 16/16 workflows, 0 current reusable calls, 3 repeated setup groups. Matching configuration counts: checkout 20 steps across 15 workflows; Python setup 12/11; Node setup 3/3. New template policy check and checksum-verified Actionlint 1.7.7 pass; 6 local fixtures pass. No GitHub Action executed for this inactive template.

## 75 — Exact cache keys

```sh
python3 tools/repo_excellence/cache_key.py \
  --lock tools/repo_excellence/uv.lock \
  --lock tools/repo_excellence/source_tools/package-lock.json \
  --lock tools/repo_excellence/schema-dev/package-lock.json \
  --purpose qa-dependencies --os Linux --arch X64 \
  --event local --ref refs/heads/main --sha FULL_COMMIT_SHA --verify-runtime
```

Key fingerprints include each explicit known lockfile path/size/SHA-256 and the pinned toolchain/runner/purpose. Same-sized content edits invalidate; order does not. Trusted default-branch push/manual runs of the expected repository can save under their stable trust scope; all other scopes include candidate SHA and may not save. No cross-trust restore-prefix is given. Trust classification must receive authentic GitHub event/ref/repository contexts from a future reviewed workflow, never an untrusted job-supplied declaration. The CLI does not contact or write a cache.

Actual repo three lockfiles with Node 24.24.0, Python 3.12.16, uv 0.13.15 passed exact runtime verification and generated a local non-saving key; six fixtures pass. Cache action integration/hit-rate measurement pending.

## 175–176 — Safe local transition and rollback rehearsal

```sh
python3 tools/repo_excellence/release_transition.py audit --old FULL_OLD_SHA --new FULL_NEW_SHA
```

Compares exact committed Cloudflare config/allowlists and worker/data/SQL/deployment-workflow changes without API calls or outputting IDs or variables. Changes to data bindings/migrations or broken demo/beta/ASKS/SAVES/protected Worker boundaries block a local transition recommendation until investigated. A different server/release workflow/runtime config requests review. A quiet comparison is only a **local transition candidate**, never a live rollback authorization.

`release_transition.py rehearse` accepts two immutable local package directories, their explicit artifact_integrity manifests, and exact old/new SHA. It verifies the file sets, hashes and version.json identity, then switches only a temporary local pointer old → new → old. It does not deploy or roll back a Worker or restore D1/Durable Object data.

Actual 148760e → 814eb6b: 49 tracked files differ; no Cloudflare server/SQL/Worker config changes, demo/beta state/access boundary checks true at both endpoints, no manifest membership change, one allowlisted input changed for each. The web release workflow also changed, so final decision is review_worker_code_and_access_before_rollback (not a safe-code rollback determination). Actual local rehearsal uses a **subset** of web outputs (index.html, sw.js, manifest.webmanifest, packaging-style version.json); full packages, Worker IDs/canary routing, persisted schema compatibility and live rollback not verified. Seven fixtures cover config/SQL/release workflow changes, broken access, identity/hash mismatch and pointer behavior.

## Not run

69: act and Docker binary/socket unavailable; Actionlint actual validation is not an act run. 164: CodeQL CLI/database unavailable; Semgrep/OSV/Gitleaks results from previous lanes are not CodeQL coverage. Separate signed-off CI or isolated installation is needed. No administration changes, no deployment or rollback, and no active cache/template integration were performed.
