# Web beta combat: make skills count

- Space and the main touch attack keep their existing timings, resource generation, hold gesture and zero cooldown.
- The weakest tenth of each ordinary dungeon roster keep their original damage intake from basic attacks. Remaining ordinary enemies resist 24%, magic 32%, and elites/area guards 50%. Bosses start at 80% and scale with depth and tier up to 92%. This is an additional basic-attack modifier, not a change to elemental resistance. Training and PvP targets are excluded.
- Knight and Witch non-basic active skills have double base mana/rage cost and double existing cooldowns; two tactical attacks without an existing cooldown have a 1.6 s base. Blood Magic's unmodified life prices, gear/support modifiers, and the existing cooldown-reset mechanics are preserved. Impact gains are weighted toward burst (+42%), direct (+32%) and persistent effects (+24%). Ezici Darbe builds more stagger, Buz Halkası more freeze, and Zincir Şimşek can reach one additional target. Incoming damage and player defensive stats are unchanged.
- Nearby elite/boss headers show their exact resistance without a new window. The change is scoped to the protected web beta build; it neither changes Android nor touches account/character records.

Run `node ops/cloudflare/account/combat-balance-checks.mjs` for the policy checks.
