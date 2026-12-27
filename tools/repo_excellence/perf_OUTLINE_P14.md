# P14 — rel17 outline build CPU pilot

Source base `98876bd`; `src/js/cekirdek/99zzzzzzz_fps17.js` SHA256 `5f7a4ac32eec61e4fdddc62f5869c5462ca18f06c73e01136a16e957b4219ef2`, candidate `5f4f6f8dee48b5433f3a6112fc039da90f4cfb290bfb45522f6e0f168d6c8634`.

`rel17` prepares the sk17 outline geometry on cache misses. Original `flat17` created a separate indexed-to-flat position, normal and UV buffer for each part, applied the Three transform, copied both transformed buffers into final geometry, then disposed them. Candidate writes only the final arrays and omits unused UV copies. It uses r147's exact Float32 rounding, homogeneous transform and normalize operation order, unchanged final bound and skin weights. Native accessor/r147 guards retain the original path for nonstandard attribute methods/layouts. A temporary empty geometry per part intentionally retains the original geometry ID/UUID sequence and disposal; no external geometry was removed. No animation/LOD/instancing policy, cache behavior, material, outline shader, game RNG or draw topology changed.

- CPU fixture uses repository r147 directly, 45 valid cases × position/normal/skin/index-expanded bytes, normalized/interleaved and nonindexed data; 12,287,520 bytes exact including bounds, native final geometry ID delta & UUID sequence exact. Nine unsupported-layout cases preserve the original RangeError. These are synthetic geometry shapes, not an end-to-end existing-rig capture.
- Balanced A/A/B, 7 groups × 3 workloads, 36 parts × 70 uncached builds/group. Final median plain 157.81 → 78.60 ms (−50.2%), normalized 115.17 → 86.93 ms (−24.5%), mixed 111.37 → 63.35 ms (−43.1%). Candidate faster than both A runs in 20/21 groups. Host Node CPU only; not a frame rate or an expected loading time.
- Native Chromium/SwiftShader 2 contexts, actual `rel17`, actual `olSk17` shader/material and animated r147 SkinnedMesh bones, 12/12 visible frames, 589,824 RGBA bytes exact, one draw, 928 triangles, memory/program counters and GL/page/console state equal, no errors. This is a minimal local fixture; actual user device and global FPS not measured.
- Candidate stage only; integration needs lock, independent build, worker overlay assembly and existing game critical gates. No root/live data modified. Items #113/#114 remain partial (no all-NPC LOD profile or 60-enemy draw call measurement).

Reproduce with baseline and candidate source paths (both should be known commits/files):

```sh
node --expose-gc tools/repo_excellence/perf_outline_p14.cjs "$PWD" /path/to/base.js /path/to/candidate.js /tmp/outline-cpu.json
python3 tools/repo_excellence/perf_outline_p14_web.py "$PWD" /path/to/base.js /path/to/candidate.js --chrome /path/to/chrome-headless-shell --out /tmp/outline-web.json
```
