# P8 follow-up · E97 legacy creator overlay ARIA

Exact current source baseline a3e96036322a71dd1ac59351f638f2f9c812b01e. Candidate modifies **one attribute only** in src/js/x/28_kayd.js: remove the obsolete wrapper aria-label, retain legacy children, all events, CSS, and modern navigation labels. No viewport/landmark changes, no new group role. The candidate is staged locally, not pushed.

## Why no new role=group?
The final cr5 CSS makes #st28 a full-screen overlay with pointer-events:none, and hides both of its legacy arrow buttons and the swipe hint. Native desktop and touch Chromium CDP Accessibility tree confirmed #st28 was exposed as named generic, zero children: “Sınıf seç: sağa ya da sola kaydır”. The actual active .kmNav210 is already a correctly named group “Sınıflara göz at” with three children (previous/next buttons and position output). Adding another named group to the obsolete wrapper would advertise an empty noninteractive region. Removing its redundant label avoids that. The legacy arrow buttons retain their own labels and handlers if separately used by a fallback; fallback layouts were not validated.

## Build
Actual repository tools/build.py build function reproduced original emitted index byte-identical:
- Baseline SHA256 5c457c8ace47ecb6379ea81fa5c19f8ba88e6dd2135803100543271b682e7203.
- Candidate SHA256 2c1b93ed52485989e2989b6c4716d73fb3bbcb8b4c71bf00702abc53aad3caba.
- build.check(js) passed actual generated JavaScript syntax. Asset bytes unchanged; source-only integration should use ordinary repository build, not edit emitted index.

## Actual browser A/B
Chromium headless 151.0.7922.34 SwiftShader, real emitted game + local assets in independent contexts. External HTTP/WS blocked. No source eval, hidden name fill, gameplay start, real account or save. Axe-core 4.14.1 (P8 pinned dependency).

|Profile|aria-prohibited-attr #st28|AX name #st28|Existing visible nav group|Contrast/manual incomplete|
|---|---|---|---|---|
|1280×800 desktop|1→0|old text→empty|unchanged name + 3 children|39 contrast, 2 label (unchanged)|
|851×393 touch landscape|1→0|old text→empty|unchanged name + 3 children|24 contrast, 2 label (unchanged)|

Native AX still exposes an unnamed generic wrapper with zero children; not claimed ignored. All 31 passing axe rules unchanged, no new scoped violations. 8 actual UI states for each baseline/candidate profile (32 observations; 16 A/B comparisons): initial class, Witch and Knight card click/tap, visible next/previous arrow click/tap, keyboard Enter/Space next/previous, locked class keyboard selection. Exact selected class IDs, class order, lock states and 01/08→02/08→01/08→03/08 output preserved. All measured wrapper/nav/button bounding boxes and computed visibility/pointer styles exact; zero page errors. The test returned exit0. This evidence covers desktop and emulated touch landscape in rendered native Chromium, not physical touch/screen-reader or portrait fallback.

Command: KM_CHROMIUM=/path/to/chromium python3 tools/repo_excellence/p8_aria_overlay_browser.py --baseline /path/to/original-build --candidate /path/to/candidate-build --axe /path/to/axe.min.js. Both roots need original/candidate emitted game and assets. Full machine-readable report p8_aria_overlay_report.jsonl.
E97 remains partial: this one measured serious violation resolved in candidate; title viewport/landmarks, manual contrast and carousel accessible-name review, settings/inventory and other devices remain open.

Main integration: separate narrow PR #107, source 28_kayd.js plus
generated index (-71 bytes). Verified exact tree
31d1d02e6ec3a20f99b7b65191b4037e4dc3f20b, merged main
22f3e4e8f3ed89e162621986a60b071e78cff820, source claim released after.
Actual candidate build --verify, 192 native class timing profiles and
65/65 critical host suites passed; CI 52029714770/52029714700 green.
No user record or native accessibility-device test claimed.
