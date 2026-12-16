# P003 — Fireball placement reward

Protected web beta, solo dungeon only. Fireball remains 28 mana / 2.3 s. A direct first contact has a 1.12 multiplier; nearby splash starts at 1.03, smoothly tapering to 0.82 near the edge. Material and elemental resistance still apply. Each projectile damages a given target through its blast at most once; separate native projectiles and ember effects preserve their existing identity.

Splash needs line of sight from the explosion’s traversable origin; when the projectile touches a wall the source is recovered up to 0.8 world units backward along its direction. If no clear origin exists, skip the splash. The direct hit remains valid. No new frame loop; hit-radius rejection precedes visibility. No change to enemy attacks, loot code, network combat, save or APK.

Local Chromium with real Fireball explosion and damage path verified: direct 1.12, inner 1.03, outer ~0.83, behind-wall target blocked, same target reached without wall, repeated same blast caused no new damage, miss caused no damage; 28/2.3 unchanged. This is not a physical-device FPS claim. Policy tests: `node ops/cloudflare/account/fireball-center-checks.mjs`.
