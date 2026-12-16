# P002 — Witch staff repeat and charge

Spark holds on keyboard and touch now share a 925 ms charge window; repeat cadence, basic resource generation and zero base cooldown stay native. One accepted Spark can consume the full charge; no additional shot occurs on release. On the first cellar the existing charge chain rules remain; outside that pilot a fully charged Spark in the applicable solo dungeon gains +18% damage on the bolt, with no added projectile, area or chain. This does not change network combat or Android.

Pending staff contact is discarded when its gesture is cancelled, the window loses focus or the player is disabled. The older charged Fireball checks that it is still the same player, zone and equipped skill before release and emits full-charge feedback only on an accepted cast. Fireball's current 28 mana / 2.3 s base remains.

Run `node ops/cloudflare/account/staff-charge-checks.mjs`. Native Chromium fixtures compare 120, 350, 800 and 1350 ms on keyboard and a touch viewport; the charge stages and repeat counts match, and pre-release blur, freeze and gesture cancellation produce no bolt. These are not measured physical-device FPS results.
