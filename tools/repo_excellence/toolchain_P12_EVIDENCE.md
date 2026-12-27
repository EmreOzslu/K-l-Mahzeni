# P12 — araç sürümü sözleşmesi

Exact local `ac6a7edb0fbae885e27166043a54d092809686ce` QA tooling pins: Node 24.24.0, Python 3.12.16, uv 0.13.15; installed versions matched all three. Repo Excellence workflow exact Node/Python match; deliberate original build/check + reusable workflow both use Node20 major and remain unchanged. Three pinned Python direct requirements match `uv.lock` (Playwright 1.62.0, PyYAML 6.0.3, pre-commit 4.2.0). [Runtime proof](toolchain_verified_ac6a7ed.json). No full global environment activation, package installation or engine version migration. Six test fixtures check exact, Node drift, unpinned direct requirements, lock mismatch, legacy/reusable Node major drift, and static no subprocess.

```sh
python tools/repo_excellence/toolchain_contract.py
python tools/repo_excellence/toolchain_contract.py --check-runtime
python tools/repo_excellence/test_toolchain_contract.py
```

Static CI checks config only. Local optional runtime verification checks installed binaries, no network or activation.

## P12 pre-commit pilot execution (67)

Actual `pre-commit==4.2.0` installed into an isolated temporary uv environment from the existing locked dependencies (`--locked --no-install-project --no-install-package playwright`; unrelated browser dependency excluded from this hook-only environment). Exact config validation PASS; both actual committed local hooks executed using `--all-files`: `Repo Excellence CI fixtures` PASS; `Build source and generated output parity` PASS. No global hooks installed, no network hook repository, no tracked files modified as part of the hook execution. This confirms the existing local hook path, not automatic enforcement on other computers.
