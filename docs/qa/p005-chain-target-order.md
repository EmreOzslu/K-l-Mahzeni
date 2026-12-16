# P005 — Deterministic Chain Lightning contacts

The direct Storm Witch cast still starts on the intended target. A blocked first target does not silently redirect to a different target. In supported solo dungeons and maps, the next visible target is selected by distance, then deterministic position/type/entity tie breaks. The bolt and hit sequence share the same selected targets. No duplicate contacts, no crossing solid cells or blocked corners, no change to the selected spell’s mana, cooldown, maximum jumps or its online/triggered variants.

The candidate uses bounded grid traversal only when considering a better in-range target; no added per-frame work. Policy tests: `node ops/cloudflare/account/chain-target-checks.mjs`. Native fixture uses 16 targets, reversed enemy order, 30/60 simulation steps, one obstructed first target and explicit pairing of the actual impact sequence with the rendered bolt coordinates. This is not a physical FPS result or an Android release.
