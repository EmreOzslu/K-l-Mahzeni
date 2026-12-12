"""python tools/tests/ruhban_etek.py [eski-glb-klasörü] · yalnızca yerel dosya veya Git nesneleri."""
from hashlib import sha1
import math
from pathlib import Path
import struct
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools" / "blender"))
from ruhban_etek import layout, replay, SKIRTS, REFERENCE_TOP, WAIST

# Tarihî Git nesnesi, ortak konum, değişen tepe, korunan bel bandı
CASES = {
    "rahip": ("e86e8e37b8063c836683ec025cb214574ce1ffe2", 382, 448, 166),
    "rahibe": ("95ae027bb2155a895d62a2423ed4cf4469c130da", 407, 436, 185),
}


def check(hero, original):
    packed = (ROOT / f"assets/hero/{hero}.glb").read_bytes()
    assert replay(hero, original) == replay(hero, original) == packed
    key = sha1(f"blob {len(packed)}\0".encode() + packed).hexdigest()[:8]
    loader = (ROOT / "src/js/x/170_sovalye.js").read_text(encoding="utf-8")
    assert f"{hero}:'assets/hero/{hero}.glb?v={key}'" in loader
    names, offsets = layout(original)
    points = {i: struct.unpack_from("<3f", original, offsets["POSITION"] + i * 12)
              for i in SKIRTS[hero][0]}
    top = max(y for _, y, _ in points.values())
    restored = bytearray(packed)
    seen, changed, belt = {}, 0, 0
    for i, pos in points.items():
        j = offsets["JOINTS_0"] + 4 * i
        w = offsets["WEIGHTS_0"] + 16 * i
        ids = packed[j:j + 4]
        values = struct.unpack_from("<4f", packed, w)
        assert min(values) >= 0 and math.isclose(sum(values), 1, abs_tol=1e-6)
        bones = {names[k] for k, v in zip(ids, values) if v}
        assert bones <= {"pelvis", "thigh_l", "thigh_r", "calf_l", "calf_r"}
        assert seen.setdefault(pos, (ids, values)) == (ids, values), "UV dikişi ayrıldı"
        height = pos[1] * REFERENCE_TOP / top
        if height >= WAIST:
            belt += 1
            continue
        if height < .3:
            assert bones & {"calf_l", "calf_r"}, "Alt etek baldırı izlemiyor"
        changed += (ids != original[j:j + 4] or packed[w:w + 16] != original[w:w + 16])
        restored[j:j + 4] = original[j:j + 4]
        restored[w:w + 16] = original[w:w + 16]
    assert (len(seen), changed, belt) == CASES[hero][1:]
    assert restored == original, "Bel, geometri, iskelet, UV veya başka bir GLB akışı değişti"
    try:
        replay(hero, packed)
    except ValueError:
        pass
    else:
        raise AssertionError("Aynı dönüşüm iki kez uygulandı")
    print(f"OK {hero} {key}: {changed}/{len(points)} tepe, {belt} bel, {len(seen)} ortak konum")


if __name__ == "__main__":
    for cls, (blob, *_) in CASES.items():
        source = ((Path(sys.argv[1]) / f"{cls}.glb").read_bytes() if len(sys.argv) > 1 else
                  subprocess.check_output(["git", "cat-file", "blob", blob], cwd=ROOT))
        check(cls, source)
