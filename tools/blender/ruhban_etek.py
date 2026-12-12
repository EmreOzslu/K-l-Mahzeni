"""Rahip ve Rahibe: Cadı'nın etek kuralını kendi bel yüksekliğine uyarla.

Yeni Blender üretiminde fit() doğrudan çağrılır. Tarihî MPFB/UV çıktısı için:
  git show 350df28:assets/hero/rahip.glb > /tmp/eski.glb
  python tools/blender/ruhban_etek.py rahip /tmp/eski.glb assets/hero/rahip.glb
Rahibe için iki komutta da rahip yerine rahibe kullan.
"""
from hashlib import sha256
from pathlib import Path
import struct
import sys

from cadi_etek import layout, weights, WAIST

# Yalnızca sabit SHA'lı ağların kg_base etek adası, UV dikişleri dahil.
SKIRTS = {
    "rahip": (range(3313, 3930), "d95c38a247488a61f7ca41fbed89d18a92024b756309aafc1377ee6f68bfb9b8"),
    "rahibe": (range(4627, 5249), "cffbf7f699595013da9182d146ea5f26524bf43dd364b8fd99731b20382c0728"),
}
REFERENCE_TOP = .993  # Fırtına Cadısı, metre


def fit(x, height, front, top, old):
    scale = top / REFERENCE_TOP
    return weights(x / scale, height / scale, front / scale, old)


def replay(cls, source):
    skirt, digest = SKIRTS[cls]
    if sha256(source).hexdigest() != digest:
        raise ValueError(f"{cls}: beklenmeyen GLB sürümü")
    names, offsets = layout(source)
    data = bytearray(source)
    points = {i: struct.unpack_from("<3f", source, offsets["POSITION"] + 12 * i) for i in skirt}
    top = max(y for _, y, _ in points.values())
    for i, (x, y, z) in points.items():
        if y >= WAIST * top / REFERENCE_TOP:
            continue
        j = offsets["JOINTS_0"] + 4 * i
        w = offsets["WEIGHTS_0"] + 16 * i
        old = {names[k]: v for k, v in zip(source[j:j + 4], struct.unpack_from("<4f", source, w)) if v}
        skin = fit(x, y, z, top, old)
        pairs = sorted(((v, names.index(k)) for k, v in skin.items()), reverse=True)
        pairs += [(0., 0)] * (4 - len(pairs))
        values, joints = zip(*pairs)
        struct.pack_into("<4B", data, j, *joints)
        struct.pack_into("<4f", data, w, *values)
    return bytes(data)


if __name__ == "__main__":
    hero, src, dst = sys.argv[1:]
    if Path(src).resolve() == Path(dst).resolve():
        raise SystemExit("Kaynak ile hedef aynı olamaz.")
    Path(dst).write_bytes(replay(hero, Path(src).read_bytes()))
