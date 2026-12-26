# Repository Excellence 200 · P6 replay follow-up

Scope E89/E90/E100: refine replay diagnosis and localize the known intermittent P5 mismatch without modifying gameplay. No live requests, real saves, or game source changes.

Historical source baseline: `4b5c78fe9ffe306b6a71cd92373797b991c50f56`.
Exact emitted index SHA256 `c5b8a7711c365869471f08e57de2734c926d1f6a883a491c4c0d4ee2bc9673d1` (byte-identical P5 fixture); current main snapshot `03736237a4aaec5cacc6630039e37503347e9dd6` includes x1155 since then. x1155 changes visual props **and** GEN46 min/tgt, so historical vs current build hashes are not interchangeable. This is intentional exact historical reproduction work, not a current-build determinism pass.

## Observed result
P5's failed replay (seed 85401, Witch, floor 1, clocked) first differed at checkpoint69/action4/frame68, equal RNG count4138. A second pair matched. P6 tested the same historical build and seed, trimming the suffix after frame68 (move east 8 rather than 12 frames; all earlier actions identical), in fresh Chromium SwiftShader contexts with blocked external HTTP/WS and native decor drain.

|Run|Post-load delay|Checkpoints|First divergence|Decor drain end ek|
|---:|---:|---:|---|---:|
|1|0 ms|70|reference|2|
|2|3000 ms|70|none|2|
|3|1000 ms|70|none|2|
|4|6000 ms|70|none|3|

280 native checkpoints evaluated; 210 compared against run1; zero divergence. All 70 checkpoints expected in the prefix were returned each time. The 6s run had extra decor work integrated by the existing C2 drain, but projection stayed equal. No claim that the former intermittent defect is solved: it did not recur in this series, and the 68-frame prefix is not an independently reproduced failing or globally minimal trace.

## Tool
`p6_replay_repeat.py` accepts 2–6 bounded delays (0–10000ms each), deterministic prefix length1–120, validated native C2 actions, exact build digest, and field diagnostics on first mismatch. No captured player data; state in local process memory only. Uses unchanged production C2 replay evaluator, no game source modification. The browser run exercised its repetition/prefix path. Subsequent safety guards added to reject identical-but-incomplete/terminal-engine-error replay; host-only validation proves all 120 prefixes and exact 70/123 checkpoint counts, rejects empty and ENGINE_EXCEPTION state.

Commands:
- `python3 tools/repo_excellence/p6_replay_repeat.py --host-only`
- To reproduce this historical test, use an isolated complete checkout of the exact historical build with current tools copied, then `KM_CHROMIUM=/path/to/chromium python3 tools/repo_excellence/p6_replay_repeat.py --root /path/to/historical-checkout --prefix-frame 68 --delays 0 3000 1000 6000`.

Static inspection identifies an incomplete determinism boundary in the harness: it pins Date.now at startup but performance.now only on c2Freeze after real startup/floor model work; non-loop RAF and browser timeouts remain native during preparation. The replay body runs all tick/actions in a synchronous evaluator, so those browser callbacks cannot interleave between its checkpoints. Earlier hidden state could differ while projected starting checkpoint matches; the existing decor check also covers only selected player/enemy/ground fields. Examples of active time dependencies include perf-based event/skill/feel guards and delayed callbacks in enterFloor wrappers. These are hypotheses and diagnostic boundaries, not proof of the observed differing field or causes. No runtime or fixture timing change was adopted; need another actual mismatch and captured field details before repairing. E89/E90/E100 remain partial.
