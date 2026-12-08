#!/usr/bin/env python3
"""KayKit Dungeon Remastered (Kay Lousberg, CC0) duvar kiti: seçili parçaları küçültüp assets/kk/ altına yazar (V1-08).
  python3 tools/kaykit.py [kaynak_gltf_klasörü]
Kaynak: argüman ya da KAYKIT env (varsayılan /home/user/kaykit-game-assets/...).
Her parça: simplify (meshopt) + optimize (meshopt sıkıştırma, webp doku 256 px; tüm parçalar aynı atlas dokusunu kullanır). Gerekir: npx (@gltf-transform/cli)."""
import os, subprocess, sys, tempfile, shutil
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'kk')
PARTS = {  # çıktı adı: (kaynak dosya, simplify oranı)
    'wall': ('wall.gltf.glb', .35), 'wall_half': ('wall_half.gltf.glb', .4), 'wall_endcap': ('wall_endcap.gltf.glb', .5),
    'wall_cracked': ('wall_cracked.gltf.glb', .15), 'wall_broken': ('wall_broken.gltf.glb', .3),
    'wall_corner': ('wall_corner.gltf.glb', .4), 'pillar': ('pillar.gltf.glb', .6), 'column': ('column.gltf.glb', .6),
}
def sh(*a): subprocess.run(['npx', '-y', '@gltf-transform/cli', *a], check=True, stdout=subprocess.DEVNULL)
def main():
    D = '/home/user/kaykit-game-assets/kaykit-dungeon-remastered-1.0/addons/kaykit_dungeon_remastered/Assets/gltf'
    src = sys.argv[1] if len(sys.argv) > 1 else os.environ.get('KAYKIT') or D
    os.makedirs(OUT, exist_ok=True); tmp = tempfile.mkdtemp(); tot = 0
    for ad, (f, r) in PARTS.items():
        a = os.path.join(tmp, ad + '.s.glb'); o = os.path.join(OUT, ad + '.glb')
        sh('simplify', os.path.join(src, f), a, '--ratio', str(r), '--error', '0.02')
        sh('optimize', a, o, '--compress', 'meshopt', '--texture-compress', 'webp', '--texture-size', '256', '--simplify', 'false')
        k = os.path.getsize(o); tot += k; print('%-14s %5.1f KB' % (ad, k / 1024))
    shutil.rmtree(tmp); print('toplam %.1f KB' % (tot / 1024))
if __name__ == '__main__': main()
