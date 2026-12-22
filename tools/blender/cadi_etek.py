"""Cadı: Blender + mevcut, UV açılmış GLB için aynı etek ağırlıkları.

Tarihî MPFB gövdesini yeniden pişirmeden, dağıtımdaki ağı bire bir korur:
  git cat-file blob 1c65b18a899113d77d67f2af8b8124b21cfebee1 > /tmp/cadi-eski.glb
  python tools/blender/cadi_etek.py /tmp/cadi-eski.glb assets/hero/cadi.glb
Yeni Blender çıktısına bu dönüştürücüyü uygulama: cadi.py zaten weights çağırır.
"""
from hashlib import sha256
import json
from pathlib import Path
import struct
import sys

SOURCE = "eaa3e55fa9f219722139a1530597becd1a94cd49b1a36c2a2e8ede29b96a5c79"
SKIRT = range(6866, 7536)  # kg_base, 440 ortak konum / UV dikişleriyle 670 tepe
WAIST = .865


def smooth(a, b, v):
    t = max(0., min(1., (v - a) / (b - a)))
    return t * t * (3 - 2 * t)


def weights(x, height, front, old):
    """Metre, +x karakterin solu, +front öne. Bel bandı aynen kalır."""
    if height >= WAIST:
        return old

    # Yan geçiş uylukta dar, etek ucunda geniş; ön panel dizi takip
    # ederken arkadaki kumaşı geriye bükülen baldır taşır.
    face = smooth(-.07, .10, front)
    side = .080 - .022 * smooth(.47, .645, height)
    width = side + (.180 + .027 * face - side) * smooth(.425, .141, height)
    linear = max(0., min(1., .5 + .5 * x / (.96 * width)))
    left = .17 * smooth(-width, width, x) + .83 * linear
    calf = smooth(.526, .330, height) * (1 - .64 * face)
    hip = old.get("pelvis", 0.) * (1 - smooth(.860, .810, height))
    mix = smooth(WAIST, .826, height)
    new = {"pelvis": hip}
    for suffix, share in (("_l", left), ("_r", 1 - left)):
        new["thigh" + suffix] = (1 - hip) * share * (1 - calf)
        new["calf" + suffix] = (1 - hip) * share * calf
    for key in new:
        new[key] = (1 - mix) * old.get(key, 0.) + mix * new[key]
    kept = {key: w for key, w in new.items() if w > 1e-4}
    total = sum(kept.values())
    return {key: w / total for key, w in kept.items()}


def layout(data):
    size, = struct.unpack_from("<I", data, 12)
    doc = json.loads(data[20:20 + size])
    nodes = doc["nodes"]
    base = next(n for n in nodes if n.get("name") == "kg_base")
    primitive = doc["meshes"][base["mesh"]]["primitives"][0]
    names = [nodes[i]["name"] for i in doc["skins"][base["skin"]]["joints"]]

    def offset(index):
        acc = doc["accessors"][index]
        view = doc["bufferViews"][acc["bufferView"]]
        return 28 + size + view.get("byteOffset", 0) + acc.get("byteOffset", 0)

    return names, {k: offset(v) for k, v in primitive["attributes"].items()}


def replay(source):
    # Sayısal tepe aralığı ve bileşen türleri yalnız bu dışa aktarım için geçerli.
    if sha256(source).hexdigest() != SOURCE:
        raise ValueError("Beklenmeyen cadı ağı: kaynak GLB sürümünü kontrol et")
    data = bytearray(source)
    names, offsets = layout(data)
    for i in SKIRT:
        x, y, z = struct.unpack_from("<3f", source, offsets["POSITION"] + 12 * i)
        if y >= WAIST:
            continue
        j = offsets["JOINTS_0"] + 4 * i
        w = offsets["WEIGHTS_0"] + 16 * i
        old = {names[k]: v for k, v in zip(source[j:j + 4], struct.unpack_from("<4f", source, w)) if v}
        skin = weights(x, y, z, old)
        pairs = sorted(((v, names.index(k)) for k, v in skin.items()), reverse=True)
        pairs += [(0., 0)] * (4 - len(pairs))
        values, joints = zip(*pairs)
        struct.pack_into("<4B", data, j, *joints)
        struct.pack_into("<4f", data, w, *values)
    return bytes(data)


if __name__ == "__main__":
    src, dst = map(Path, sys.argv[1:])
    if src.resolve() == dst.resolve():
        raise SystemExit("Kaynak ile hedef aynı olamaz.")
    dst.write_bytes(replay(src.read_bytes()))
