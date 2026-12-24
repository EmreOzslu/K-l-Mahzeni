# P45-07 · Kale rehberi: live structural prop collision

Base `a5c50aeddca8cf3f1e1c171bc726585519ccce93` (no main/publish edits). With the exact existing 962/963 native test, seed 962, synthetic level-1 Knight, 1000×640 low-quality desktop and starting position `(30,32.8)`, the stash guide reported a path through static structural circles not represented in the surveyed grid. Native 149's `pushOut10` repeatedly displaced the player near `(34.325,26.56)` while `blocked` was false, `walkLine` true, and native movement remained active after 2801 updates, distance 21.06m. This is a reproducible actual collision mismatch, not a FPS claim.

x854 graph now snapshots native-live town props via `liveCol149`, exact native player/prop clearance plus 0.36m waypoint arrival allowance, and masks only circle-local tile centres/edges. Segment simplification uses continuous closest-point tests; a player already inside the extra clearance may take a monotonically outward first step. Surveyed grid and fog tests remain mandatory; no interaction, collision, motion, RNG, save, or dungeon route change. Dynamic actors retain native collision; ordinary quick map untouched. A failed route remains a failed route; no teleport, no collider removal.

## Reproduce

- `KM_KALE_BASE=/path/to/base node tools/tests/p45_07_kale.cjs`: host fixture independently compares source. 24 seeded dungeon graph/path parity, 4805 reachable cells, 75 centre/edge checks; synthetic town detour, live/off/hidden refresh, outward escape and fog.
- Existing unchanged `tools/tests/sefer_kale962_963_web.py` against generated index, with Chrome Headless Shell 159 / SwiftShader, QA-only render warmup/interval isolation: baseline stash stalls; candidate real Knight desktop 485 updatePlayer ticks and 0.258m arrival; Witch Android-emulated 851×393 491 ticks / 0.260m; deliberate subsequent native stash action 1, no auto-action on route arrival. Both continue original tier/locked service/preview/floor-entry checks, zero page errors.
- `KM_KALE_WEB_ROOT=/path/to/generated-tree KM_CHROME=/path/to/chrome python tools/tests/p45_07_kale_web.py`: additional full native `loop(last+1000/60)` fixed-step exercise, render-only bypass for headless software GPU, seeded fresh synthetic character. Optional `KM_KALE_EXPECT_OLD=1` reproduces old stall; `KM_962_PROFILE=1000` or `851`, `KM_KALE_QUALITY=low` or `mid`. No physical phone FPS or live account claims.

## Full-loop results

Old Knight low: 2801 loop calls, 46.667 in-game seconds, 21.022m remaining, `CLK.kind=move`, no action. Candidate Knight low and Witch actual preboot mid each reached six sequential services from the previous arrival position, all within native 0.32m (floating rounding at the threshold), zero automatic target actions and exact inventory/gold/level. Native full-loop NPC creation and visibility changes are asserted explicitly: only existing `npc3.hidden` or newly materialized known town records may differ, never consumed actions. The same housekeeping occurred on the old stalled route. This is a movement/path correctness improvement, not a frame-rate gain.

| Native service | Knight LOW ticks / residual m | Witch MID ticks / residual m |
|---|---:|---:|
| stash | 485 / 0.295 | 493 / 0.279 |
| npc:smith | 497 / 0.288 | 470 / 0.262 |
| npc:alch | 714 / 0.320 | 691 / 0.319 |
| npc:occ | 732 / 0.270 | 697 / 0.271 |
| xs_board | 492 / 0.286 | 480 / 0.251 |
| wp | 209 / 0.310 | 210 / 0.284 |
