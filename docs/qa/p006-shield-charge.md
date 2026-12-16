# P006 — Shield Charge follows its actual path

During the Knight's solo protected web dungeon charge, body collision ends motion at the final valid point instead of sliding along a wall. Hits use the actual swept segment, with ordered contact and visibility, and each target is hit at most once. Regular Dash, dodge, teleport and party replays remain as before. Native resource, base cooldown and existing shield-break logic are not changed.

Current native Chromium replay (30 and 60 simulated steps) covered open ground (6 world units), straight wall, diagonal wall, valid front target, behind-target rejection, and one-hit tracking. Exact same contact order on both step rates; straight-wall endpoints differed by 0.030 world units. 28 rage / 8 seconds preserved. No physical FPS or two-client regression certification claimed. Policy test: `node ops/cloudflare/account/shield-lane-checks.mjs`.
