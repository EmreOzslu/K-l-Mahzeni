# Mitik ve ilahi takımlar · Blender kaynağı

36 konsept (M-/D- · KA şövalye zırhı, KH miğfer, WA cadı zırhı, WH başlık). Tarif, palet ve aura: `palet.json`.

1. `python uret.py KOD… --glb --blend --simge` (bpy 5.3, numpy, scipy, pillow) · `--cek` pafta çekimi
2. `MESHOPT=…/node_modules/meshoptimizer node sik.mjs assets/hero/kutsal/KOD.glb` · sıkıştırma ve `_d` hafif dizin
3. `python atlas.py` · 36 simge → `simge.webp`
4. `python3 tools/build.py`, sonra `python3 oyunda.py sovalye --ilahi --no 1,2 --poz idle,walk` · oyun içi denetim

Oyun tarafı `src/js/x/1074_kutsal.js`. Aura modele gömülü değil: GLB `extras` içindeki renk ve türden oyunda kurulur.
