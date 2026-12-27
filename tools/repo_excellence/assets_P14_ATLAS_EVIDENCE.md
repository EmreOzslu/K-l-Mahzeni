# P14 — authored icon atlas contracts (#135)

Pinned source `98876bdc8036746af604d3c802d47aef66e0de7f`. No source, asset, release, shared checkout or upstream edits.

## Verified

- CPython/Pillow 13.0.0, Git blobs only: 71 decoded images (36 original sheets and 35 optional woodcut counterparts) across actual 548/550/552/554/556 manifests and all 21 IC12 grids. Image dimensions, SHA-256, format mode and ICC presence recorded; all declared cells in bounds.
- 1,646 declared cell claims, 1,623 unique cells, 23 exact aliases (550 and 552 intentionally share exact source crops; all aliases listed), no partial overlaps. 35 woodcut counterparts have matching source dimensions; absent counterparts are normal fallback. 411 IC12 cells and authored grid metadata match.
- Node VM loads actual repository vendor Three r147, GORSEL744, actual qTex12/banTex12/ic12Css functions, synthetic decoded-image callback: all 45 possible craft/banner tile textures, 270 actual transformUv calls exact vs cell transforms; 411 actual CSS crop expressions checked, including sk1 cropped edge. Same decoded Source/Image per atlas; unique Texture IDs and independent UV transforms; sRGB, clamp, linear mag/trilinear min, default flipY+mipmap flags. No GPU upload assertion; no actual rendering or physical device. The image field dimensions in the VM are synthetic; the separate real image audit proves actual dimensions.
- 7 negative/positive unit fixtures pass: full image, boundary, outside, degenerate and float rectangles, partial overlap vs exact alias/adjacency, literal extraction.

## Findings / limits

Four 556 page-size metadata fields are stale: painterly-400-00..03 PNGs now 547444, 471433, 305558, 444157 bytes versus original metadata 564198, 485803, 317326, 457271. Values occur in `docs/plan/ressam-esya-556-manifest.json` and embedded album in `src/js/x/556_yeni_esya_resimleri.js` (and emitted HTML); no runtime .bytes access or named manifest consumer found in tracked tools. Preserve historical manifest and runtime code, record the drift; actual coordinates/images valid. No correction or asset conversion proposed.

IC12 sheets' authored ownership is stated in source header as Emre's graphic packages, 548 generator documents transparent atlas creation from shipped models, 556 keeps source art metadata, 1090 woodcut generator records derivation from painted sheets. This is provenance support but not a complete license chain (#140); these paths do not have explicit per-sheet CREDITS entries in the checked root CREDITS. Do not grant license clearance from an inferred match.

No gutter/mipmap bleeding, visually correct subject identity, GPU dedupe, exact pixel/browser CSS parity, dynamic atlas generators, full runtime/physical device coverage, or alternative packing performance proven. Keep #135 partial.

## Reproduce

From repo root (requires Pillow 13.0.0 and node):
```sh
python tools/repo_excellence/assets_atlas_audit.py . 98876bd --out /tmp/atlas-audit.json --strict-overlap
node tools/repo_excellence/assets_atlas_runtime.cjs . 98876bd
(cd tools/repo_excellence && python -m unittest assets_atlas_test -v)
```

PR #117 CI initially rejected the pure geometry fixtures because the audit loaded Pillow at module import. Decoder import now occurs only inside actual image audit; same seven fixture tests pass with `python -S` (no site packages). Full image decoding scope still explicitly requires Pillow; no test was skipped.
