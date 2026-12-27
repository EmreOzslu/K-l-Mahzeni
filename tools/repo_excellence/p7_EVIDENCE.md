# Repository Excellence 200 · P7 combat / loot idempotency

Baseline `feac9c5806ec714ff229b19e5a504c743a2808a8`. Separate local test-only source copy. No game source changes, no production data, no external requests, no physical device or emulated renderer used.

## E93 — scoped native projectile double-damage guard
`node tools/repo_excellence/p7_combat_idempotency.cjs`

Reuses accepted existing v10_projectile1053 fixture setup and exact current 07 projectile/dealHit/killEnemy source and same native kill wrappers. New cases inserted at an asserted fixture anchor, not replacing game source or native combat functions. The preexisting fixture's rendering/audio and enemyLoot08 delivery are simulated. Old projection comparator is the fixture's frozen older projectile code, paired with the same current damage functions and wrapper sources, not an entire old game.

32 deterministic seeds × 4 cases = 128 scenarios, each repeated current/current and current/frozen-old:
- Two legitimate projectiles in one frame against 1hp enemy: damage once, death once, XP63, fixture loot callback once; second already valid hit removes only its own projectile, previous remains in flight.
- Two separate legitimate hits against durable enemy: exactly two damage events, exact HP subtraction, no kill.
- One piercing projectile remains overlapping the target over four updates: one damage event, one target identity in hit set, remaining pierce count 1.
- Two fireballs, two weak and one durable enemy: two total deaths, one each; durable takes two legitimate splash hits, XP126, no duplicate loot hook.
Totals: 256 damage events, 96 kills, 96 fixture loot calls, 1,792 PRNG draws. Exact full event/state/RNG parity for A/A and frozen-old projector A/B. No claim that all skills or all actual render/network paths are covered.

## E93/E92 — native death + loot decision pipeline
`node tools/repo_excellence/p7_loot_roll_idempotency.cjs`

Same accepted native combat fixture, loading actual enemyLoot08 and dropLoot, native rollRarity, rollCurrency, weighted pick, ilahLoot and MY_ODDS from source; fixture-controlled RNG, fixed tier modifier, synthetic item leaf constructors, mesh and delivery log. No claim about final live drop odds or generated affixes, nor integration of every separate loot thinning/clock wrapper.

128 seeds × 3 normal/magic/rare rarity cases = 384 scenarios. Two projectiles hit the one weak target in the same frame; one kill and one damage event. Repeating actual killEnemy and dealHit on the already dead target leaves full damage/state/event and RNG sequence unchanged relative to un-repeated current, also exact frozen-old projectile parity. 301 cases resulted in loot, 831 delivered descriptors: 347 item, 138 currency, 109 gold, 71 material, 166 orb. 10,288 PRNG draws exact. Synthetic descriptor generation, not a live economic distribution study.

## E92 — scoped native ground-pickup, companion and lifecycle
`node tools/repo_excellence/p7_pickup_idempotency.cjs`

Exact production removeGround, pickup, updatePickups, wantAuto, pickAll, inventory/charm count functions, x121 pickup counters and x723 companion overflow. Synthetic ground object/geometry, audio and user state. 32 seeds ×4 paths (manual, automatic, bulk, full bag with companion plus stale old-zone reference) = 128 cases, single delivery compared against repeated events. 1,056 total delivered objects, 1,056 exactly-once scene removals; material/geometry/label cleanup once per accepted item. Exact XP-independent resource/inventory/counter and RNG parity (288 draws) between single and repeated events; item ID uniqueness, gold131, currency+1, materials+7, HP25→47, mana10→30 on mixed case. Companion takes eight and stops at capacity, ninth remains; stale prior zone object with same logical item ID cannot consume new ground object. Free slot permits exact once collection in new zone.

Existing baseline sentinels also rerun and passed: `node tools/tests/v10_projectile1053.cjs` (ordinary historical parity, boss/lord/transition/guard, protected P003 center impact), `node tools/tests/item_integrity977.cjs` (13/13). These are existing tests, not new improvements.

E92/E93 strengthened, still scoped: no full game source/physical device/browser/online party, all skill permutations, real renderer or actual live save/natural gameplay claim. P5 synthetic whole-game direct-hit fixture failure is not used as defect evidence; P7 reuses an accepted native combat fixture and tests a separate real loot decision pipeline.
