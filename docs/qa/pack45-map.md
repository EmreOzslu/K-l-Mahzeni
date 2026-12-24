# DOT pack45 / map & route (4a0cb231)

## Accepted scope
1. **A* scratch reset / strict tie scan** — existing 4 typed arrays reused; short queries reset touched cells, dense queries keep bulk reset. No change to Float32 costs, open-array swap, tie ordering or smoothing. Node 1,800 seeded obstacle cases: 1,482 paths and 318 misses exact; same typed array count (12) and bytes (22,880). Separate 240² short-route fixture 1,200 exact paths, median of alternating 5 runs × 10,800 queries: 95.06→21.18 ms. 40 long 170+ tile paths exact, median of 3 alternating runs × 360 routes: 2535.52→1751.35 ms. This is scoped CPU, not measured hardware FPS.
2. **Minimap draw-call work** — skip safely off-canvas symbols and redundant tile paint style assignments. Native Chromium 18 frames/2,880,000 RGBA channels equal; fillRect 16,224→9,730; save 4,104→880; fillStyle setter 16,242→1,654. Timing fluctuates (20.4→12.5 ms then 25.2→24.3 ms aggregate); do not claim a stable FPS uplift.
3. **Zone navigation lifetime** — only disposed-zone beam references removed; native mesh/material disposal unchanged. 100 successive simulated zone disposals + live town/dungeon: retained entries and per-tick scan 102→2; town/active navigation intact, no geometry double-dispose.
4. **Shared A* invalid coordinates** — malformed and out-of-bounds start/end fail closed rather than aliasing other rows; valid routes unchanged.
5. **Line-of-sight nonfinite guard** — invalid coordinates no longer erroneously return success.
6. **Lord route cache target/position freshness** — newly available guard after cached null, moving target, moving player invalidate cache; stable player/target remains bounded by 520 ms. No enemy/reward/exit rules altered.
7. **Minimap out-of-bounds interactions** — invalid coordinates no longer alias visible seen cells; native invalid marker inserts zero changed pixels; valid A/B pixels exact.
8. **Canvas state recovery** — minimap navigation wrapper balances saved state even when draw throws (host A/B old saves/restores 1/0, new 1/1).

## Validation
- `node tools/tests/astar_scratch512.cjs src/js/arayuz/10b_click.js BASE/src/js/arayuz/10b_click.js`: passed, 1,800 exact seeded paths.
- `node tools/tests/pack45_map.cjs BASE`: passed.
- `KM_CHROMIUM=... python tools/tests/pack45_map_web.py BASE`: passed.
- `python tools/build.py`: 869 modules / 407 external audio; generated outputs not part of patch.
- `KM_CHROMIUM=... python tools/tests/minimap_browser_qa.py index.html`: passed against actual built native Chromium index; nearby dot visible, diagonal out-of-range dot absent, dead dot cleared.
- Existing old `minimap_qa.cjs` host fixture is broken on baseline and candidate (document not defined); actual pixel A/B above covers map.
- Physical Android/iPad/PC 60 FPS not claimed. No published files or main updates in this lane.
