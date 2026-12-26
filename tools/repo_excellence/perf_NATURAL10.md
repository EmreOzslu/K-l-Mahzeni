# P4 · First ten minutes, UI-only local QA

Target: Repository Excellence 200 item 87, actual fresh first ten minutes. Local repo baseline a470a4e4b5d9cf047f15723a292b54e8d34bf4b9; Chrome headless 151 / SwiftShader; 1000×600 DPR1. No user account, live requests, injected saves/RNG, direct game calls or teleport; fresh local ephemeral browser. Read-only synthetic character/zone/grid snapshot guides the QA route (not a human usability study). Every game-changing event is through actual Playwright click/fill/keyboard. The opening cinematic is viewed for ≥20 real seconds before its intended visible Skip button.

    KM_CHROMIUM=/path/to/chrome python3 tools/repo_excellence/perf_natural_first10.py /path/to/local/repo --output /tmp/first10.jsonl --seconds 600

Optional `--screenshots /tmp/first10-scenes` deliberately adds diagnostic overhead. JSON lines contain time, action, anonymized position/HP/game phase/floor, game HUD FPS and draw counters; blocked outbound attempts and error counts. rAF callback intervals are not GPU presentation FPS; aggregate includes navigation/cinematic/loading, never substitute for a per-scene FPS gate. Event Timing counters are not full CrUX INP. Report must distinguish full elapsed time from successful progression; elapsed 600s alone does not prove playability.

Initial real run began successfully: navigation completed 5.69s; title 9.90s; New Character 16.62s; actual character form shown 17.14s; name filled 22.20s; start adventure 22.72s; intro visible 28.85s, user-visible skip at 51.76s; town play mode/player start (30,32.8), HP 122 at 53.76s, loading still visible at 84.23s. No game errors at those checkpoints. Initial run stopped after 151.39s because language-sensitive runner panel recognition was corrected; it had reached actual playable keep at 124.25s and opened an NPC via real F at 144.18s. The following fresh corrected 600s run is the final evidence.

## Final corrected run · 601.51 seconds

Same baseline a470a4e4, fresh ephemeral profile, 1000×600 DPR1, Chrome 151 SwiftShader, no screenshot overhead, outbound blocked. Full wall-clock elapsed; **INCONCLUSIVE for first-ten-minute progression**, not PASS.

- Navigation complete 8.30s; New Character 14.25s; name 15.21s; Start 20.15s; intro visible 20.74s; intended Skip 42.37s.
- Start loading 44.20s; keep loading cleared at 86.96s. Actual UI keyboard walking from (30,32.8), reached (29.8113,31.9984). NPC panel internal state observed at 169.27s but visible well action selector remained absent. Position stayed at (29.8113,31.9984) thereafter despite real keyboard holds and F attempts. This does not prove the specific well panel was open; NPCK/title/visibility attribution was not captured in the exact run. No claim of game defect or floor traversal from this alone.
- 592 action records, three actual trusted click events, 0 floor visits, 0 page errors, 0 game errors at all checkpoints, 0 blocked outbound attempts.
- UI/rAF host diagnostics across the mixed start/loading/town/blocked phases: 1,493 callback intervals, p50 16.70ms, p95 3,016.50ms, p99 6,183.10ms, 368 >33ms. These are callback intervals under software renderer/host contention, not presentation FPS. The HUD values during loading were stale and not counted as gameplay performance; no device or 60-FPS claim.
- Event Timing observer: 1,902 records (threshold 40ms); max observed duration 19,864ms, max processing 305.10ms, max input delay 662.80ms. The maxima may be different interactions and must not be subtracted. Very long host interaction/presentation waits corroborate P3's poor lab INP signal; exact root cause and real-device impact remain unresolved.

Gate: `python3 tools/repo_excellence/perf_natural10_gate.py evidence.jsonl` returns code 2 INCONCLUSIVE because required descent action, ≥4 trusted clicks and playable floor-1 checkpoint are absent. Eight gate assertions pass (`python3 tools/repo_excellence/perf_natural10_gate_test.py`). The raw anonymized exact JSONL checkpoint/action/result records are available as `perf_first10_evidence.jsonl`.

Separate follow-up helper `perf_natural_panel_probe.py` captures read-only NPC identity, title, visibility/display/class, visible actions, screenshot and uses actual projected click-to-walk or keyboard. Syntax checked only; not executed in this round. Do not infer the blocked panel identity from the first run. Both pilot scripts are offline developer tools, no game/production modification.
