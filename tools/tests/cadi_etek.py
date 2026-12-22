"""python tools/tests/cadi_etek.py [eski.glb] · eski kopya yoksa yerel Git nesnesini oku."""
from hashlib import sha1
import math
from pathlib import Path
import struct
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools" / "blender"))
from cadi_etek import layout, replay, SKIRT, WAIST


def check(original):
    packed = (ROOT / "assets/hero/cadi.glb").read_bytes()
    assert replay(original) == replay(original) == packed
    key = sha1(f"blob {len(packed)}\0".encode() + packed).hexdigest()[:8]
    assert f"cadi.glb?v={key}" in (ROOT / "src/js/x/170_sovalye.js").read_text(encoding="utf-8")
    names, offsets = layout(original)
    restored = bytearray(packed)
    seen, changed = {}, 0
    for i in SKIRT:
        pos = struct.unpack_from("<3f", packed, offsets["POSITION"] + 12 * i)
        j = offsets["JOINTS_0"] + 4 * i
        w = offsets["WEIGHTS_0"] + 16 * i
        ids = packed[j:j + 4]
        values = struct.unpack_from("<4f", packed, w)
        assert min(values) >= 0 and math.isclose(sum(values), 1, abs_tol=1e-6)
        assert all(names[k] in {"pelvis", "thigh_l", "thigh_r", "calf_l", "calf_r"}
                   for k, v in zip(ids, values) if v)
        assert seen.setdefault(pos, (ids, values)) == (ids, values), "UV dikişi ayrıldı"
        if pos[1] >= WAIST:
            continue
        changed += (ids != original[j:j + 4] or packed[w:w + 16] != original[w:w + 16])
        restored[j:j + 4] = original[j:j + 4]
        restored[w:w + 16] = original[w:w + 16]
    assert changed == 476 and len(seen) == 440
    assert restored == original, "Bel, gövde, iskelet, UV veya başka bir GLB akışı değişti"
    try:
        replay(packed)
    except ValueError:
        pass
    else:
        raise AssertionError("Aynı düzeltme iki kez uygulandı")
    print(f"OK {key}: {changed}/{len(SKIRT)} tepe, {len(seen)} ortak konum")


if __name__ == "__main__":
    source = Path(sys.argv[1]).read_bytes() if len(sys.argv) > 1 else subprocess.check_output(
        ["git", "cat-file", "blob", "1c65b18a899113d77d67f2af8b8124b21cfebee1"], cwd=ROOT)
    check(source)
