"""Shared Kül Mahzeni Blender mesh, rig and deterministic GLB writer."""
import json
import struct
from math import cos, sin, pi
from pathlib import Path

import bpy
from mathutils import Vector as V

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'assets/hero/sovalye.glb'
bpy.ops.wm.read_factory_settings(use_empty=True)
# Blender evaluates a welded, smooth surface on each hammered shell; distinct
# sheets keep hard seams. RGB is painted per vertex, not a second texture atlas.
coal, iron, blue, silver, gold, lip, red, dark, stone = (
    0x24242a, 0x484950, 0x596476, 0x9da7ac, 0xb6743b, 0xe6b66a, 0x932d26, 0x461d23, 0xe3d4b5)
sp, neck, head, hip = 'spine_03', 'neck_01', 'head', 'pelvis'
meshes = []

def blend(a, b, t):
    return a if t <= 0 else b if t >= 1 else {a: 1-t, b: t}

def torso(y):
    if y < 1.135: return blend(hip, 'spine_01', (y-1.04)/.095)
    if y < 1.22: return blend('spine_01', 'spine_02', (y-1.135)/.085)
    return blend('spine_02', sp, (y-1.22)/.1)

def vert(p, c, w, k=1.):
    # Y up, +Z forward in glTF; Z up, -Y forward in Blender.
    x, y, z = p
    pos.append((x, -z, y))
    paint.append(tuple(min(255, round(255*((c >> s & 255)/255)**2.2*k)) for s in (16, 8, 0))+(255,))
    weights.append({w: 1.} if isinstance(w, str) else w)
    return len(pos)-1

def join_rows(rows, closed=True, reverse=False):
    for a, b in zip(rows, rows[1:]):
        for i in range(0 if closed else 1, len(a)):
            face = (a[i-1], a[i], b[i], b[i-1])
            faces.append(face[::-1] if reverse else face)

def shell(rows, fn, segments=20):
    rings = []
    for i, (y, w, d, z, c) in enumerate(rows):
        ring = []
        for j in range(segments):
            a = 2*pi*j/segments
            p, wt = fn(w*sin(a), y, z+d*cos(a), a, i)
            ring.append(vert(p, c, wt, .85+.12*cos(2*a)+.06*cos(8*a)))
        rings.append(ring)
    join_rows(rings)

def rib(path, width, col, wt, sides=5):
    """Raised piping; clip ends inside the adjacent plates."""
    row = []
    for i, p in enumerate(path):
        d = (V(path[min(len(path)-1, i+1)])-V(path[max(i-1, 0)])).normalized()
        u = d.cross(V((0, 0, 1)) if abs(d.z)<.9 else V((0, 1, 0))).normalized()
        v = u.cross(d)
        row.append([vert(V(p)+width*(u*cos(a)+v*sin(a)), col, wt(p[1]) if callable(wt) else wt,
                         1.1 if j<2 else .72) for j in range(sides) for a in [2*pi*j/sides]])
    join_rows(row)

def boss(p, r, color, wt, sides=8):
    x, y, z = p
    shell([(y+r[1]*h,r[0]*k,r[2]*k,z,c) for h,k,c in
           [(-1,.30,coal),(-.3,1,color),(.52,.86,color),(.98,.22,lip)]],
          lambda u,v,w,a,i: ((x+u,v,w),wt), sides)

def jewel(p, sx, sy, front, wt, hue=red):
    x,y,z = p
    rows = []
    for k, d, c in [(1,0,coal),(.9,.004,gold),(.73,.009,lip),(.63,.011,hue),(.08,.022,hue)]:
        rows.append([vert((x+u*sx*k,y+v*sy*k,z+front*d),c,wt,1.25 if u<=0 else .74)
                     for u,v in ((0,-1),(1,0),(0,1),(-1,0))])
    join_rows(rows, reverse=front<0)
    faces.append(tuple(rows[-1]) if front>0 else tuple(reversed(rows[-1])))

def finish(name):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(pos, [], faces)
    mesh.update()
    assert not mesh.validate() and len(mesh.vertices)==len(weights)
    ob = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(ob)
    for k in sorted({key for ws in weights for key in ws}): ob.vertex_groups.new(name=k)
    for i, ws in enumerate(weights):
        for b, w in ws.items(): ob.vertex_groups[b].add([i], w, 'REPLACE')
    colors = mesh.color_attributes.new(name='Forge', type='BYTE_COLOR', domain='POINT')
    for i, rgba in enumerate(paint):
        colors.data[i].color = tuple(k/255 for k in rgba)
    mesh.calc_loop_triangles()
    meshes.append((ob, paint.copy(), weights.copy()))
    pos.clear(); faces.clear(); paint.clear(); weights.clear()

pos, faces, paint, weights = [], [], [], []


def pack(dest, source=SOURCE, title='Kırık Çan'):
    """Write an isolated slot or pair, leaving an empty work list for the next asset."""
    assert 1 <= len(meshes) <= 2
    raw = source.read_bytes()
    n = struct.unpack_from('<I', raw, 12)[0]
    hero = json.loads(raw[20:20+n])
    rig = hero['skins'][0]
    joints = rig['joints']
    bone = {hero['nodes'][v]['name']: i for i, v in enumerate(joints)}
    acc = hero['accessors'][rig['inverseBindMatrices']]
    start = 28+n+hero['bufferViews'][acc['bufferView']].get('byteOffset', 0)+acc.get('byteOffset', 0)
    bind = raw[start:start+64*len(joints)]
    # Preserve the shipped bind matrices byte-for-byte and deterministic accessor
    # order. No importer re-bake, animation, runtime rig or image duplication.
    raw_out=bytearray()
    doc={'asset':{'version':'2.0','generator':'Kül Mahzeni / Blender '+title},
         'scenes':[{'nodes':[0,*range(len(joints),len(joints)+len(meshes))]}],'scene':0,
         'meshes':[],'nodes':[],'bufferViews':[],'accessors':[],
         'materials':[{'name':'Forged','doubleSided':True,'pbrMetallicRoughness':{'metallicFactor':.45,'roughnessFactor':.61}}]}

    def data(buf,rows,dtype,count,**kwargs):
        raw_out.extend(b'\0'*(-len(raw_out)%4))
        doc['bufferViews'].append({'buffer':0,'byteOffset':len(raw_out),'byteLength':len(buf)})
        raw_out.extend(buf)
        doc['accessors'].append(dict(componentType=dtype,count=count,type=rows,
                                     bufferView=len(doc['bufferViews'])-1,**kwargs))
        return len(doc['accessors'])-1

    for n in joints:
        o=hero['nodes'][n].copy()
        if 'children' in o: o['children']=[joints.index(j) for j in o['children'] if j in joints]
        doc['nodes'].append(o)
    assert doc['nodes'][0]['name']=='Root'
    doc['skins']=[{'joints':list(range(len(joints))),'inverseBindMatrices':data(bind,'MAT4',5126,len(joints))}]
    for obj, colors, weights in meshes:
        me=obj.data
        def native(v): return (v.x,v.z,-v.y)
        vs=[native(v.co) for v in me.vertices]
        ns=[native(v.normal) for v in me.vertices]
        js=[];ws=[]
        for w in weights:
            row=[round(x*255) for x in w.values()]
            row[0]+=255-sum(row)
            js.append(tuple(bone[k] for k in w)+(0,)*(4-len(row)))
            ws.append(tuple(row)+(0,)*(4-len(row)))
        def pack(arr,fmt): return b''.join(struct.pack('<'+fmt,*v) for v in arr)
        def field(arr,fmt,code,dtype,**opts):return data(pack(arr,fmt),code,dtype,len(arr),**opts)
        attr={'POSITION':field(vs,'3f','VEC3',5126,min=list(map(min,zip(*vs))),max=list(map(max,zip(*vs)))),
              'NORMAL':field(ns,'3f','VEC3',5126),
              'COLOR_0':field(colors,'4B','VEC4',5121,normalized=True),
              'JOINTS_0':field(js,'4B','VEC4',5121),
              'WEIGHTS_0':field(ws,'4B','VEC4',5121,normalized=True)}
        tri=[tuple(t.vertices) for t in me.loop_triangles]
        ids=data(pack(tri,'3H'),'SCALAR',5123,len(tri)*3)
        doc['nodes'].append({'mesh':len(doc['meshes']),'name':obj.name,'skin':0})
        doc['meshes'].append({'name':obj.name,'primitives':[{'indices':ids,'attributes':attr,'material':0}]})
        print(obj.name,len(vs),'vertices',len(tri),'triangles')
    raw_out.extend(b'\0'*(-len(raw_out)%4))
    doc['buffers']=[{'byteLength':len(raw_out)}]
    header=json.dumps(doc,separators=(',',':')).encode()
    header+=b' '*(-len(header)%4)
    dest.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(header)+len(raw_out),len(header),0x4E4F534A)+header+
                     struct.pack('<II',len(raw_out),0x004E4942)+raw_out)
    print('Wrote',dest,dest.stat().st_size)
    meshes.clear()
