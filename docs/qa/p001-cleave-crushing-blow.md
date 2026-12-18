# P001 — Cleave and Crushing Blow

In the current protected web beta the prior solo duel bonus unintentionally rewarded another basic attack. This pilot moves that bonus to a deliberate two-button counter: hit the target with Cleave; when the target's attack has already connected and the target is recovering, use Crushing Blow.

- A genuine accepted first-contact Cleave marks one target for 2.1 s. Extra hits from the same move, repeated Cleaves, echoes and misses do not refresh it.
- During recovery the existing single line becomes a small chevron. Crushing Blow spends it once for +22% hit damage to regular targets, +16% to elites/guards, +10% to bosses. The hit multiplier is added after normal damage math, not to stagger/freezing/lifesteal components. The post-spend 3.8 s hold is per target. No new panel or per-frame update was added.
- Existing native Cleave attacks, normal combo finish, Crushing Blow's 32-rage cost and 2.7 s base cooldown, Witch effects and the solo-only duel scope remain. This pilot does not change network combat, save data, the public demo or APK.
- Run `node ops/cloudflare/account/yarma-opening-checks.mjs` for rank, duration and gating policy. Native testing is described in the PR/commit acceptance notes; emulation is not a measured physical FPS guarantee.
