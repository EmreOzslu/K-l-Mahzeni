# P5 · Native well / first ten minutes QA

Baseline `4b5c78fe9ffe306b6a71cd92373797b991c50f56`, built index SHA-256 `c5b8a7711c365869471f08e57de2734c926d1f6a883a491c4c0d4ee2bc9673d1`. Local Headless Chrome 151/SwiftShader, 1000×600 DPR1 Turkish locale; fresh profile, all outbound blocked. No live user/session, no localStorage pre-fill, game-global mutation, debug teleport, direct skill/interaction/floor calls. Read-only `nearestInter()` identity (not its act callback), NPC panel key, visible buttons/DOM styles, coordinates, native camera projection and grid guide actual pointer/keyboard input. This is an automated UI route, not a human usability or physical-device performance test.

    KM_CHROMIUM=/path/to/local/chrome python3 tools/repo_excellence/perf_natural_first10.py /path/to/local/repo --output /tmp/p5-natural.jsonl --skip-wait 5 --seconds 600
    python3 tools/repo_excellence/perf_natural_well_test.py
    python3 tools/repo_excellence/perf_natural10_v2_gate.py /tmp/p5-natural.jsonl
    python3 tools/repo_excellence/perf_natural10_v2_gate_test.py

Native-priority radius 4.75, choose a walkable ring point away from other interactions (e.g. rope NPC); avoid previously failed points. Use actual native context selection only to press F when target identity equals well object. A wrong/hidden NPC panel is closed via visible control or Escape. Panel identity and enabled/disabled controls are recorded. Click to projected visible walk surface or keyboard path-step; all actions actual UI. P4 gate untouched; separate P5 gate requires fresh ordered title→create→name→start, native wp checkpoint, visible NPCK=wp enabled descent button, floor1 selection/descent and playable floor checkpoint, complete 600s, ≥4 trusted clicks and no errors. It records title→create transition independently if Playwright click timed out after dispatch; does not forge successful action log.

## Fresh actual milestones

- 10.55s navigation, 11.36s visible title, 18.99s visible character create (initial click API timed out after UI transitioned, therefore no successful New Character action recorded), 19.08s name, 21.99s actual Start click.
- 28.85s ship; actual visible skip attempted after five seconds; 40.25s game play mode at keep spawn (30,32.8), HP122, loading visible.
- 102.11s playable keep loading cleared. Real mouse walk clicks reached (30.9024,31.8705) at 131.55s with native nearest kind wp, label “Kül Kuyusu · Mahzene in”, well=true.
- 131.67s actual F, 132.45s exact NPC key wp with visible panel `panel inis997 gwait`, title Kül Kuyusu, enabled “Mahzene in / 1. kat”, 5–50 seals disabled, not another NPC.
- 135.74s floor1 selection, 139.45s actual visible descent click. Dungeon/floor1 state at 140.69s (loading), playable floor1 loading false at 230.79s.
- Actual movement z78.2→72.278 by 329.14s. Space+1 control, visible enemy aim and Z pickup commands from ~338s. At 349.49s no kill yet, all sampled error counts zero. Dynamic enemy population is not a kill or loot proof.

Route fixture assertions 6/6 (native ring, avoiding rope/NPC, failed point, wall grid, center fallback, path-step); P5 evidence gate 9/9 (observed transition not fabricated, wrong native/NPC, hidden/disabled, loading-only, early/errored, physical claim, out-of-order). No runtime source changes. Final result below distinguishes full elapsed test, successful native descent/floor visit, combat controls vs actual kill and loot evidence, host-only timing.

## Final measured result · PASS (local scoped UI flow)

- **600.73 seconds** actual elapsed, 331 logged actions, 12 trusted clicks, visited floors [1], zero JavaScript page errors and game-error counts zero in all sampled checkpoints. Three outbound attempts were blocked, none sent to a live endpoint.
- First playable floor1 at **230.79s**. Actual controlled character position moved from (35.5,78.2) on entry to final (35.4088,57.4764); not a debug movement. Native title/well UI flow verified. Gate recognizes title→create transition independently because initial Playwright success log was absent; no fabricated click.
- Combat tested with **49 actual Space+1 holds**, aiming at visible targets and **49 actual Z pickup commands**. In-game P.kills rose from 0 to **2** at 433.90s; HP minimum among playable dungeon checkpoints 111.74 vs start122. This proves actual combat progression/damage, not loot transfer: inventory/ground deltas not logged, **loot pickup not verified**, no claim of defeating entire floor or opening floor2.
- Host-only diagnostics, mixed navigation/intro/loading/gameplay phases: 584 rAF callback intervals, p50 116.5ms, p95 4,366.4ms, p99 14,066.2ms, 462 >33ms. Actual game HUD sample dropped as low as 5 FPS later in the dungeon, but software renderer and concurrent host jobs make these unsuitable for a physical-device FPS claim. No performance improvement claimed.
- Event Timing observer (40ms threshold): 1,164 observations; maximum measured duration 22,240ms, maximum processing 249.90ms, maximum input delay 21,919.90ms. Maxima can belong to different events; no subtraction. Very long input delay in this host session corroborates poor lab interaction responsiveness; exact bottleneck and device impact need separate profiling.
- `python3 tools/repo_excellence/perf_natural10_v2_gate.py tools/repo_excellence/perf_first10_p5_evidence.jsonl` returned **PASS**, exit 0. P4 gate is retained unchanged. Nine P5 gate assertions and six route fixtures passed. The full sanitized timestamped exact log is `perf_first10_p5_evidence.jsonl`.

The earlier P4 test was inconclusive (wrong NPC). P5 resolves QA routing and verifies the actual well, playable floor1, two kills in real UI-only session. It does not alter or optimize game code; actual physical-device FPS, inventory pickup delta, later floors and human onboarding remain unverified.

Baseline provenance: repository advanced to `fc1bb77f566e88c16da0c715580b62f378767230` during parallel work. The long-running browser had already loaded the original index and did not reload; comparison between commits shows only index.html, docs/oto/MODULES.md, new src/js/x/1155_kuyu_icinde.js and tools/tests/kuyu1155.py, no changed assets/vendor/s1/service worker. The resulting measurement describes the original `4b5c78f` runtime, not a verification of the new independent well-content package.
