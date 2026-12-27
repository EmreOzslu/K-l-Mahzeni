# P12 native authored floor override topology (B91)

Complements P11 procedural generation and older shape/browser checks using actual 557/713 override wrapper code and selectors, native 767 floor rules and geometry generator, real 1033 plan registration into 713, and actual native grid-only 557 gate and 767 monument/shortcut transitions. Two separate VM contexts, all 250 floor IDs, current default feature enablement; no renderer or game assets loaded, no real saves. The procedural fallback itself is counted, not re-generated here (P11 separately covers procedural paths). Native source fragments are hashed in the report.

```sh
npm --prefix tools/repo_excellence/source_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/floor_topology_authored_test.cjs
node tools/repo_excellence/floor_topology_authored.cjs --out /tmp/floor-authored-topology.json
```

Baseline actual override selection: 2 floors 557, 10 floors 713, 198 floors 767 (authored shape rules), 10 floors 1033, 30 procedural fallback IDs. 220 override initial grids, 1,843,464 cells and 574,681 open cells per reference pass; all starts/exits and ordinary room reachability pass, all hashes match across independent contexts. 557 gate cycles prove actual closed state disconnects exit and native open action restores exact open grid. 767 initial disconnected walkable cells (8,690 across 198 floors) are intentional shortcut islands: after actual native monument grid closure all exits and levers remain reachable; after each native shortcut action, reachable cell count increases by 8–276 and disconnected open cells fall to zero collectively. 557/713/1033 initial disconnected walkable cells are zero. Zero gate issues/warnings. Five tests verify actual branch selection including excluded world/training/prolog contexts, gate restoration, shortcut idempotence, deliberate blocked exit and open-boundary negative control.

Limitations: 713/1033 pre-decoration grid only; dynamic scene doors, effects, terrain changes, guards, combat, physical clearance and real full-floor playthrough are not proven here. Native 557/767 grid action snippets are isolated from scene animation/sound; no claim that all live gameplay triggers or hero movement were executed. P11 and P12 together cover actual default layout selection for all nominal floor IDs but not all fully dressed gameplay variants or physical devices. B91 remains scoped, not complete physical traversal. No production source changes or FPS claim.
