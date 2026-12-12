"""python tools/tests/kiyamet.py [--replay] · GLB, skeleton and optional Blender replay."""
from hashlib import sha1
import json
import math
from pathlib import Path
import struct
import subprocess
import sys
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[2]


class Asset:
    def __init__(self, name):
        self.raw = (ROOT / 'assets' / 'hero' / (name + '.glb')).read_bytes()
        magic, ver, size, n, kind = struct.unpack_from('<4sIIII', self.raw)
        assert magic == b'glTF' and ver == 2 and size == len(self.raw) and kind == 0x4e4f534a
        self.doc = json.loads(self.raw[20:20+n])
        self.bin = self.raw[28+n:]
        assert len(self.bin) == self.doc['buffers'][0]['byteLength']

    def rows(self, slot):
        a = self.doc['accessors'][slot]
        b = self.doc['bufferViews'][a['bufferView']]
        pos = b.get('byteOffset', 0) + a.get('byteOffset', 0)
        size = {'VEC3': 3, 'VEC4': 4, 'SCALAR': 1, 'MAT4': 16}[a['type']]
        fmt = struct.Struct('<' + str(size) + {5121: 'B', 5123: 'H', 5126: 'f'}[a['componentType']])
        return [fmt.unpack_from(self.bin, pos + i*b.get('byteStride', fmt.size)) for i in range(a['count'])]


def check():
    model, gear = Asset('sovalye'), Asset('kiyamet')
    skin = gear.doc['skins'][0]
    for a, b in zip(model.doc['skins'][0]['joints'], skin['joints'], strict=True):
        assert model.doc['nodes'][a]['name'] == gear.doc['nodes'][b]['name']
    assert model.rows(model.doc['skins'][0]['inverseBindMatrices']) == gear.rows(skin['inverseBindMatrices'])
    assert not gear.doc.get('images') and len(gear.doc['materials']) == 1 and len(gear.raw) < 300_000
    loader = (ROOT / 'src/js/x/183_kiyamet.js').read_text(encoding='utf8')
    digest = sha1(f'blob {len(gear.raw)}\0'.encode()+gear.raw).hexdigest()[:8]
    assert 'kiyamet.glb?v='+digest in loader
    pieces = {m['name']: m['primitives'] for m in gear.doc['meshes']}
    assert sorted(pieces) == ['Kiyamet_armor', 'Kiyamet_helm']
    for piece, limit in [('Kiyamet_armor', 11078), ('Kiyamet_helm', 4150)]:
        p, = pieces[piece]
        attr = p['attributes']
        vs, ns, cs, js, ws = [gear.rows(attr[k]) for k in ('POSITION', 'NORMAL', 'COLOR_0', 'JOINTS_0', 'WEIGHTS_0')]
        assert gear.doc['accessors'][attr['WEIGHTS_0']]['normalized']
        assert len(set(cs)) > 10 and len(cs) == len(vs) == len(ns) == len(ws) == len(js)
        assert all(math.isfinite(x) for v in vs for x in v)
        assert all(abs(math.hypot(*n)-1)<1e-5 for n in ns)
        assert all(max(j)<len(skin['joints']) and sum(w)==255 for j,w in zip(js, ws))
        indices = [i for (i,) in gear.rows(p['indices'])]
        assert max(indices) < len(vs) and 0<len(indices)<limit*3 and len(indices)%3 == 0
        for k in range(0,len(indices),3):
            a,b,c = [vs[i] for i in indices[k:k+3]]
            u,v = ([x-y for x,y in zip(z,a)] for z in (b,c))
            assert math.hypot(*(u[i]*v[i-1]-v[i]*u[i-1] for i in range(3))) > 1e-9
        print(piece,len(vs),'vertices',len(indices)//3,'triangles')
    if '--replay' in sys.argv:
        with TemporaryDirectory() as temp:
            path = Path(temp) / 'pair.glb'
            subprocess.run(['blender','-b','-t','2','--python-exit-code','1','-P',
                            str(ROOT/'tools/blender/kiyamet.py'),'--',str(path)],check=True)
            assert path.read_bytes()==gear.raw
    print('OK',digest,len(gear.raw),'bytes')


if __name__=='__main__':
    check()
