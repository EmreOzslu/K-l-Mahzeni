# P11 — README canlı bağlantı sözleşmesi

86a7e854 exact source README hash `e44bd094dae95f2413b2196a8b252626208f78a710cbbed09c51bc81c09c3d04`. All 9 public/external links in README, including the actual ACCAD domain and CC BY license link, and 1 loopback editor link accounted for. The loopback URL is intentionally not probed.

Actual 10 unauthenticated HTTPS HEAD requests, no response body download or redirects followed: demo 200, beta signin 200, APK tag page 200, catalogue 200, issue page 200, two attribution pages 200, owner preview 401 expected, owner approval dashboard 302 to same beta `/signin.html` (query not retained), protected beta version endpoint 401. All 10 expected status/route checks passed. This establishes link reachability and expected public/protected route boundary, not owner login success, third-party licence eligibility, or full deployment integrity. Known project URLs only, no arbitrary network probes. Separate APK attestation at 86a7e854 confirms the actual download, not merely tag-page reachability.

[Redacted exact live report](readme_live_verified_86a7e85.json), [Android package attestation](android_attestation_verified_86a7e85.json).

```sh
# CI/static source only; no network requests.
python tools/repo_excellence/readme_live_contract.py --sha "$(git rev-parse HEAD)"
# Explicit local/manual HEAD sweep of fixed allowlist only.
python tools/repo_excellence/readme_live_contract.py --sha "$(git rev-parse HEAD)" --live --out /tmp/readme-live.json
python tools/repo_excellence/test_readme_live_contract.py
```

Six negative/positive fixtures verify source drift, missing/unexpected URLs, sanitized same-host owner redirect, 401 protection, and refusal to probe unknown URLs. A future legitimate release URL change requires an intentional contract update; static CI never contacts the network.
