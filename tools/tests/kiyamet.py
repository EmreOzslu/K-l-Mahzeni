"""python tools/tests/kiyamet.py [--replay] · GLB, skeleton and optional Blender replay."""
from collections import Counter
from hashlib import sha1
import json
import math
import re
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


def check(model, prefix, caps=(11078, 4150)):
    name = prefix.lower()
    gear = Asset(name)
    skin = gear.doc['skins'][0]
    for a, b in zip(model.doc['skins'][0]['joints'], skin['joints'], strict=True):
        assert model.doc['nodes'][a]['name'] == gear.doc['nodes'][b]['name']
    assert model.rows(model.doc['skins'][0]['inverseBindMatrices']) == gear.rows(skin['inverseBindMatrices'])
    assert not gear.doc.get('images') and len(gear.doc['materials']) == 1 and len(gear.raw) < 300_000
    loader = (ROOT / 'src/js/x/183_kiyamet.js').read_text(encoding='utf8')
    digest = sha1(f'blob {len(gear.raw)}\0'.encode()+gear.raw).hexdigest()[:8]
    assert f"pair183('{prefix}','assets/hero/{name}.glb?v={digest}'" in loader
    pieces = {m['name']: m['primitives'] for m in gear.doc['meshes']}
    limits = {prefix+'_'+slot: cap for slot, cap in zip(('armor','helm'), caps) if cap is not None}
    assert pieces.keys() == limits.keys()
    assert gear.doc['scenes'][0]['nodes'] == [0,*range(len(skin['joints']), len(gear.doc['nodes']))]
    for piece, limit in limits.items():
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
        if prefix == 'RuhDugumu':
            if piece.endswith('_helm'):
                head = next(i for i,j in enumerate(skin['joints']) if gear.doc['nodes'][j]['name']=='head')
                assert all(j[0]==head and w[0]==255 for j,w in zip(js,ws))
                assert all(y>1.73 for x,y,z in vs)  # open face, above ears
            else:
                assert all(y>1.12 for x,y,z in vs)  # original belt remains clear
        if prefix == 'KirikAyna' and piece.endswith('_helm'):
            # Half-mask stays on the front of the head. Crown, mouth and braid remain free.
            head = next(i for i,j in enumerate(skin['joints']) if gear.doc['nodes'][j]['name']=='head')
            assert all(j[0]==head and w[0]==255 for j,w in zip(js,ws))
            assert all(z>0 and (abs(x)>.026 or y>1.55) for x,y,z in vs)
        if prefix in ('KulTaci','YildizYarigi','BulutCozgusu') and piece.endswith('_helm'):
            # Rigid head binding, unbroken shell edges, room for the Witch's braid.
            head = next(i for i,j in enumerate(skin['joints']) if gear.doc['nodes'][j]['name']=='head')
            assert all(j[0]==head and w[0]==255 for j,w in zip(js,ws))
            assert all(y>1.62 and (abs(x)>.036 or z>-.03 or y>1.72) for x,y,z in vs)
            if prefix == 'KulTaci':
                assert len(gear.raw)<85_000 and len(gear.doc['meshes'])==1
            edges = Counter()
            for i in range(0,len(indices),3):
                a,b,c = indices[i:i+3]
                edges.update(((a,b),(b,c),(c,a)))
            assert all(n==1 and edges[b,a]==1 for (a,b),n in edges.items())
        print(piece,len(vs),'vertices',len(indices)//3,'triangles')
    print('OK',digest,len(gear.raw),'bytes')
    return gear.raw


def main():
    model = Asset('sovalye')
    originals = {k: check(model, k) for k in ('Kiyamet', 'Pul', 'Ejder')}
    # Same 53 names as the Knight, but not the same inverse binds.
    originals['Sarnic'] = check(Asset('bekci'), 'Sarnic', (7000, 1081))
    originals['KulTaci'] = check(Asset('cadi'), 'KulTaci', (None, 2000))
    originals['IsPerdesi'] = check(Asset('arbalet'), 'IsPerdesi', (6944, 742))
    originals['KorIzi'] = check(Asset('avci'), 'KorIzi', (5094, 4266))
    originals['AyKirigi'] = check(Asset('dansci'), 'AyKirigi', (4610, 2398))
    originals['OcakSancagi'] = check(Asset('rahibe'), 'OcakSancagi', (3946, 3366))
    originals['GeceMuhru'] = check(Asset('rahip'), 'GeceMuhru', (7114, 2746))
    originals['YildizYarigi'] = check(Asset('cadi'), 'YildizYarigi', (6508, 482))
    originals['KapiMuhru'] = check(Asset('bekci'), 'KapiMuhru', (5458, 894))
    originals['PatikaDerisi'] = check(Asset('avci'), 'PatikaDerisi', (3234, 2219))
    originals['SiperKusagi'] = check(Asset('arbalet'), 'SiperKusagi', (4644, 628))
    originals['ProvaIzi'] = check(Asset('dansci'), 'ProvaIzi', (2244, 1092))
    originals['IlkNobet'] = check(Asset('rahibe'), 'IlkNobet', (3296, 816))
    originals['BulutCozgusu'] = check(Asset('cadi'), 'BulutCozgusu', (2420, 344))
    originals['IsciDemiri'] = check(Asset('bekci'), 'IsciDemiri', (4016, 768))
    originals['KeceMuhur'] = check(Asset('rahip'), 'KeceMuhur', (2964, 1846))
    originals['CirakDemiri'] = check(Asset('sovalye'), 'CirakDemiri', (3672, 917))
    originals['KizilDis'] = check(Asset('rahibe'), 'KizilDis', (3946, 1147))
    originals['SessizPusu'] = check(Asset('avci'), 'SessizPusu', (4096, 2219))
    originals['KirikAyna'] = check(Asset('dansci'), 'KirikAyna', (3600, 1500))
    originals['RuhDugumu'] = check(Asset('rahip'), 'RuhDugumu', (3900, 1800))
    originals['TahkimMuhru'] = check(Asset('arbalet'), 'TahkimMuhru', (4400, 742))
    # Bulk packs use the same class-specific inverse binds and checked URL digests.
    packs = (ROOT / 'src/js/x/183_kiyamet.js').read_text(encoding='utf8')
    bulk = re.findall(r"pair183\('([^']+)','[^']+','[^']+','[^']+',\d+,\d+,'([^']+)',true\);", packs)
    seen = set()
    for name, cls in bulk:
        assert name not in seen and name.lower().startswith('km20_'+cls+'_')
        seen.add(name)
        originals[name] = check(Asset(cls), name, (5001, 4151))
    if '--replay' in sys.argv:
        with TemporaryDirectory() as temp:
            def build(script, out):
                subprocess.run(['blender','-b','-t','2','--python-exit-code','1','-P',
                                str(ROOT/'tools/blender'/script),'--',str(out)],check=True)

            build('kiyamet.py', Path(temp)/'kiyamet.glb')
            build('pul_ejder.py', temp)
            build('sarnic.py', Path(temp)/'sarnic.glb')
            build('kultaci.py', Path(temp)/'kultaci.glb')
            build('is_perdesi.py', Path(temp)/'isperdesi.glb')
            build('kor_izi.py', Path(temp)/'korizi.glb')
            build('ay_kirigi.py', Path(temp)/'aykirigi.glb')
            build('ocak_sancagi.py', Path(temp)/'ocaksancagi.glb')
            build('gece_muhru.py', Path(temp)/'gecemuhru.glb')
            build('yildiz_yarigi.py', Path(temp)/'yildizyarigi.glb')
            build('kapi_muhru.py', Path(temp)/'kapimuhru.glb')
            build('patika_derisi.py', Path(temp)/'patikaderisi.glb')
            build('siper_kusagi.py', Path(temp)/'siperkusagi.glb')
            build('prova_izi.py', Path(temp)/'provaizi.glb')
            build('ilk_nobet.py', Path(temp)/'ilknobet.glb')
            build('bulut_cozgusu.py', Path(temp)/'bulutcozgusu.glb')
            build('isci_demiri.py', Path(temp)/'iscidemiri.glb')
            build('kece_muhur.py', Path(temp)/'kecemuhur.glb')
            build('cirak_demiri.py', Path(temp)/'cirakdemiri.glb')
            build('kizil_dis.py', Path(temp)/'kizildis.glb')
            build('sessiz_pusu.py', Path(temp)/'sessizpusu.glb')
            build('kirik_ayna.py', Path(temp)/'kirikayna.glb')
            build('ruh_dugumu.py', Path(temp)/'ruhdugumu.glb')
            build('tahkim_muhru.py', Path(temp)/'tahkimmuhru.glb')
            for cls in sorted({cls for _, cls in bulk}):
                build(f'km20_{cls}.py', temp)
            for name, raw in originals.items():
                assert (Path(temp)/(name.lower()+'.glb')).read_bytes()==raw, name
            print('OK: all GLBs reproduced byte-for-byte')


if __name__=='__main__':
    main()
