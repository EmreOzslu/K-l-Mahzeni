# Repo Excellence P3 · Offline performance pilots

Only optional developer tools, no game/runtime dependency, no package installation scripts, no production URL, no account or persistent browser profile. Pinning and lockfile are deliberately isolated here. Use Node 20+ and:

    cd tools/repo_excellence/perf_pilot
    npm ci --ignore-scripts --no-audit --no-fund
    KM_CHROMIUM=/path/to/local/chrome node browser_pilot.mjs /path/to/repo
    KM_CHROMIUM=/path/to/local/chrome node browser_pilot.mjs /path/to/repo --lighthouse-only
    KM_CHROMIUM=/path/to/local/chrome node browser_pilot.mjs /path/to/repo --vitals-only
    node bvh_test.mjs /path/to/repo/assets/gothic_statue.glb /path/to/repo/vendor/three-r147/examples/js/libs/meshopt_decoder.js
    KM_CHROMIUM=/path/to/local/chrome node worker_pilot.mjs /path/to/repo

The browser server is loopback-only, serves only the local game entry/allowed static asset subtrees, rejects other locations/writes, blocks outbound traffic with local proxy and resolver rules. Web Vitals uses extra Playwright request/websocket blocking; local storage exists only in ephemeral context. Sanitized summaries omit URLs, IDs, raw event targets, screenshots, and user data. Lighthouse score/TBT/metrics absent = INCONCLUSIVE, not a pass. No 60 FPS or physical device inference.

## Verified at main 814eb6b4bf1faee3b8cd291dc0cec08da2237c33

Chrome for Testing Headless 151.0.7922.34 / SwiftShader, local 851×393, concurrent host jobs; timing variance expected. No controlled A/A+A/B gate or real devices. No runtime changes.

- **108 — partial verified pilot:** Lighthouse 12.8.2 on actual local index.html. FCP 738.10 ms, LCP 15,240.37 ms, CLS 0.01, Speed Index 11,508 ms. TBT and aggregate score unavailable; this is **inconclusive**, no timing gate. Keep audit available to repeat in a quiet lab/physical workflow.
- **109 — verified local pilot:** web-vitals 4.2.4, title → New Character → Back twice, 4 actual trusted Playwright clicks, 0 game errors, 0 outbound requests, all 5 metrics present. FCP/LCP 580 ms, CLS .01, TTFB 25.9 ms, INP 1528 ms (poor in this host session). These are lab interaction diagnostics, not RUM or player FPS. Repeat with isolated load and profile before intervening; not a claimed gain.

### 115 · r147-compatible BVH pilot, not adopted

Pinned Three 0.147.0 and three-mesh-bvh 0.5.18 (peer Three >= 0.123.0); actual repo meshopt decoder, original static GLB primitive positions/indices reconstructed including quantized signed normalized positions. No skins/morphs, no material-based filters, local primitive coordinates only. Input 1,200 deterministic rays, six alternated warmed comparisons per asset. All intersection counts and points/distances exact, maximum error 0; timings include raycast hit collection but exclude one-time BVH construction. Construction cost included below, calculated approximate break-even assumes repeated same ray workload.

| Static asset | Triangles | Hits / 1200 | Original median ms | BVH median ms | Build ms | Break-even rays |
|--|--:|--:|--:|--:|--:|--:|
| gothic_statue.glb | 4070 | 1118 | 348.40 | 4.63 | 29.18 | 102 |
| ClassicNightstand_01.glb | 1198 | 4588 | 103.95 | 16.20 | 27.85 | 381 |
| pine_roots.glb | 1498 | 1942 | 121.94 | 5.33 | 29.04 | 299 |

Actual game raycasts may have material groups, face/UV consumers, moving geometry, or sparse calls; adopting globally could regress or alter combat. No global prototype patch. Only the local compatibility/performance pilot is verified. Next before runtime adoption: actual game scene ray selection count, per-object eligibility, face/UV/order and collision parity, measured benefit including construction, real browser A/B.

### 116 · Browser Web Worker pilot, not adopted

Real deterministic source terrain kernel smGen65 + hash2 extracted from current game source anchors, with synthetic inputs (rooms/world-grid fixtures), 12 independent seeded fixtures across 83×83 / 124×119 / 165×151, alternating main and Worker. Structured clone of input grid and transferrable output buffers; caller grid remains byte-identical. Height/vertex/summary parity: **1,501,568 bytes exact**, 12/12. Cold initialization round trip ~60.4ms. Median overall main synchronous 28.15ms, warm Worker round trip 29.4ms, Worker compute 27.15ms; queued main timer wait 28.20ms → 0.25ms. Main-thread occupancy improved in this microtest; total latency did not (and varies). This is the actual browser Worker API, not a Node thread simulation. No runtime integration: preserve sync callers, RNG/state, abort lifecycle and generator ordering until full game scene proof. No FPS claim.

## Ledger

- 105, 101, 102, 103, 110–114, 117–118, 120 retain their P1 scoped proof/partial state.
- 108 new real Lighthouse partial diagnostics; score/TBT not available.
- 109 new verified interaction pilot.
- 115 new verified actual asset compatibility microbenchmark; runtime adoption not justified yet.
- 116 new verified source kernel parity/occupancy probe; no runtime adoption.
- 104 boss and end-to-end repeated scene route, 106 physical Perfetto data, 107 fresh Spector capture, 119 real sustained termals remain pending/partial. No physical FPS asserted.
