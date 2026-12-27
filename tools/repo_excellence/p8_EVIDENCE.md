# Repository Excellence 200 · P8 real axe-core accessibility pilot

E97 partial: native DOM audit of **visible title and character-selection UI only** (not settings, inventory, all panels, or physical devices).
Baseline `afd9846eff5f4564b2a0d6a2ca09cd4c09c8eeaa`; exact emitted index SHA256 `5c457c8ace47ecb6379ea81fa5c19f8ba88e6dd2135803100543271b682e7203`. Local full game assets, Chromium headless 151.0.7922.34/SwiftShader. Official npm axe-core **4.14.1**, exact version and SHA512 locked in separate `axe-dev`; fresh npm ci succeeded. No package added to shipped runtime.

The audit used fresh browser contexts, normal visible New Character/class selection controls, low/muted local preference, dismissed already-seen splash markers, full local assets. No real login, network requests outside loopback, gameplay evaluator, teleport, or hidden name input. External requests blocked: 0 observed (WebSocket route disabled). Zero uncaught page errors. No actual game save was created on the verified runs. A standalone first trial was abandoned after discovering x1110's old character name field is visually hidden and filling it takes a test shortcut; its downstream results are not included. Real normal entry now requires ship/harbour/signing/walk flow, so settings/inventory were not proven reachable on this pilot. The final delivered script is intentionally menu-scoped.

Audit tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice. Title scope full document, character scope actual visible `#createO`. A nonzero exit with violations is intentional. No WCAG conformance claim.

|Profile|Screen|Passing rules|Inapplicable rules|Violation rules/nodes|Incomplete rules/nodes|
|---|---|---:|---:|---:|---:|
|Desktop 1280×800|Title|20|70|2 / 6|1 / 11|
|Desktop|Character|31|58|1 / 1|2 / 41|
|Phone-landscape 851×393 touch|Title|20|70|2 / 5|1 / 8|
|Phone-landscape|Character|31|58|1 / 1|2 / 26|

Four audits complete, six per-audit rule violations, thirteen affected-node occurrences, no blocked screens/page errors. Three unique violated rule IDs:
1. `meta-viewport` moderate (both title profiles): actual `src/template.html` viewport maximum-scale=1 and user-scalable=no disables user zoom. Real mobile accessibility issue; changing should be verified with touch/joystick and layout behavior before adoption.
2. `region` moderate/best-practice (title 5 desktop / 4 landscape nodes): content outside landmark regions, examples `#wrap`, `#mythfx`, `.fr5logo`, `.fr5hint`. Identify semantic title/navigation/primary region and avoid indiscriminately announcing purely visual canvas/FX.
3. `aria-prohibited-attr` serious (both character profiles): `#st28` is a div with aria-label but no valid role (source `src/js/x/28_kayd.js`). Decide whether this represents an actual accessible group on desktop/mobile, or remove redundant label if decorative. Do not auto-fix without class carousel keyboard/swipe evidence.

Manual review: 82 contrast-incomplete node occurrences (11+39+8+24), mostly gradients, images, icon-only text or overlap where axe cannot determine actual background; no contrast pass claim. Four additional incomplete occurrences in `label-content-name-mismatch` (two per character profile: previous/next carousel buttons with aria-controls=clsCards). Verify visible label and accessible name behavior manually. Axe cannot assess WebGL/combat readability, real iPad/Safari assistive-tech or touch motor accessibility, screen-reader usability, physical device typography, every theme, or in-game UI not audited.

Commands:
- `npm ci --prefix tools/repo_excellence/axe-dev --ignore-scripts --no-audit --no-fund`
- `KM_CHROMIUM=/path/to/chromium python3 tools/repo_excellence/p8_axe_browser.py --menus-only --profile desktop --profile phone-landscape`
- Machine-readable exact bounded audit results: `p8_axe_report.jsonl`. Verified command exit1 because actual violations, appropriate for a future audit gate; no remediation or source/push attempted.

Next: real normal ship-to-town progression through visible skip/sign/walk controls, then settings/inventory/HUD and broader device/screen-reader checks. E97 remains partial; the detected issues are work items, not resolved.

Yeni pinned axe-core 4.14.1 dev lock için gerçek npm audit exit 0,
tüm severity 0. Daha sonra ciddi legacy overlay ARIA etiketi ayrı
PR #107 ile düzeltildi; diğer iki rule ve contrast review açık.
