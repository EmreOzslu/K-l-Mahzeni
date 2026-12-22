# P007 — Native skill economy in the HUD and tooltip

Skill tiles and the support panel show effective cost and cooldown. The HUD affordance and short-tap warning use the same payment predicate as the real native cast, instead of comparing the displayed base cost with the character resource. The same native modifier pass supplies the preview without running attack/visual hooks or initializing saved character fields. Its cache reuses objects on unchanged inputs; slot supports, runes, socketed legendary effects, cost and cooldown stats, channel and the equipped economy uniques invalidate it as applicable.

Ultimate payment authority remains the accepted skill, including Blood Magic's minimum-life threshold, a life-percent unique, free casts during channel and failed casts without resource/cooldown consumption. No balance multiplier, network behavior, server schema or APK changed.

Local Chromium exercised native successful and rejected Fireballs, chained spell runes, two support stones, a unique life cost, and the Turkish/English tile strings. Policy check: `node ops/cloudflare/account/skill-economy-checks.mjs`. No measured physical-device FPS claim.
