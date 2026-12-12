"""Kıyamet: Kırık Çan. Original paired cuirass and close helm, no imported artwork.
blender -b -t 2 -P tools/blender/kiyamet.py [-- /tmp/preview.glb]
The Blender meshes are in metres. Pack against the shipped MakeHuman CC0 rig:
the same joint order and inverse binds let Three swap geometry without extra draws.
"""
import json
import struct
import sys
from math import cos, sin, pi
from pathlib import Path

import bpy
from mathutils import Vector as V

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'assets/hero/sovalye.glb'
DEST = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else SOURCE.with_name('kiyamet.glb')
bpy.ops.wm.read_factory_settings(use_empty=True)
raw = SOURCE.read_bytes()
n = struct.unpack_from('<I', raw, 12)[0]
hero = json.loads(raw[20:20+n])
rig = hero['skins'][0]
joints = rig['joints']
bone = {hero['nodes'][v]['name']: i for i, v in enumerate(joints)}
acc = hero['accessors'][rig['inverseBindMatrices']]
start = 28+n+hero['bufferViews'][acc['bufferView']].get('byteOffset', 0)+acc.get('byteOffset', 0)
bind = raw[start:start+64*len(joints)]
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
    for k in bone: ob.vertex_groups.new(name=k)
    for i, ws in enumerate(weights):
        for b, w in ws.items(): ob.vertex_groups[b].add([i], w, 'REPLACE')
    colors = mesh.color_attributes.new(name='Forge', type='BYTE_COLOR', domain='POINT')
    for i, rgba in enumerate(paint):
        colors.data[i].color = tuple(k/255 for k in rgba)
    mesh.calc_loop_triangles()
    meshes.append((ob, paint.copy(), weights.copy()))
    pos.clear(); faces.clear(); paint.clear(); weights.clear()

pos, faces, paint, weights = [], [], [], []
# Breastplate: deep central keel with overlapping downturned waist lames.
def breast(x,y,z,a,i):
    ridge = max(0, cos(a))**16
    return (x, y-.028*ridge, z+.026*ridge), torso(y)
shell([(1.088,.201,.158,.021,coal),(1.17,.200,.164,.024,iron),
       (1.235,.221,.176,.025,blue),(1.37,.263,.181,.029,blue),
       (1.445,.264,.170,.027,iron),(1.512,.231,.16,.015,iron),
       (1.566,.159,.131,.018,coal)], breast, 32)
for k in range(4):
    h = .935+.066*k
    w = .252-.014*k
    shell([(h,w,.198-.008*k,.018,gold),(h+.009,w+.002,.200-.008*k,.018,lip),
           (h+.019,w,.196-.008*k,.018,blue),(h+.079,w-.018,.189-.008*k,.018,iron),
           (h+.092,w-.022,.18-.008*k,.018,coal)], breast, 24)
for y,w,d,c in [(1.49,.198,.18,iron),(1.53,.187,.175,blue),(1.564,.169,.16,gold)]:
    shell([(y,w,d,.019,coal),(y+.015,w+.006,d+.005,.019,c),
           (y+.031,w-.008,d-.009,.019,c),(y+.037,w-.006,d-.006,.019,lip)],lambda x,y,z,a,i:((x,y,z),sp))
for side in (-1,1):
    # Nested pointed arch with a small pendant at each springing.
    for offset,c,r in [(0,gold,.011),(.028,silver,.005)]:
        rib([(side*x,y+offset,z) for x,y,z in
             [(.19,1.49,.151),(.157,1.417,.183),(.112,1.373,.203),(.052,1.318,.234),(0,1.223,.233)]],r,c,torso)
    for k in range(3):
        boss((side*(.13+.019*k),1.196+.066*k,.159),(.011,.011,.014),gold,sp,6)
jewel((0,1.382,.226),.067,.113,1,sp)
# A wine-red split tabard; two broad scallops echo the broken bell.
for side in (-1,1):
    rows=[]
    for j in range(8):
        v=j/7
        row=[]
        for i in range(7):
            u=i/6
            row.append(vert((side*(.004+.133*u+.019*v),.983-v*(.39-.105*u),
                             .233+.063*v+.009*cos(9*u)-.03*u*u),
                            gold if i in (0,6) or j==7 else dark if i==4 else red,hip,.7+.23*cos(9*u)))
        rows.append(row)
    join_rows(rows,False,side>0)
# Fallen-cloister mantle. The undercloth stays linked to chest and pelvis.
cape=[]
for j in range(12):
    v=j/11
    row=[]
    for i in range(25):
        u=(i-12)/12
        y=1.51-v*(.927-.16*u*u+.033*cos(15*u))
        z=-.205-.14*v-.027*cos(15*u+.8*v)+.063*u*u
        row.append(vert(((.216+.117*v)*u,y,z),gold if i in (0,24) or j==11 else red if i in (2,22) else dark,
                        blend(sp,hip,v*1.35),.89+.46*cos(15*u+.8*v)))
    cape.append(row)
join_rows(cape,False)
for side in (-1,1):
    rib([(side*x,y,z) for x,y,z in [(.216,1.5,-.158),(.156,1.39,-.236),(.08,1.308,-.26),(0,1.18,-.29)]],.008,gold,sp)
jewel((0,1.31,-.274),.053,.104,-1,sp,stone)
for s in (-1,1):
    suffix='l' if s>0 else 'r'
    arm,low='upperarm_'+suffix,'lowerarm_'+suffix
    # Stepped spaulders: scalloped skirt and vaulted crown, brass piping.
    for level in range(3):
        y=1.318+.075*level;rad=.131+.008*level
        def pad(x,h,z,a,i):
            out=s*sin(a)
            return (x+s*(.324-.022*level),h-.057*out-.012*cos(4*a),z),blend(sp,arm,.84-.22*level)
        shell([(y,rad,.158,.02,gold),(y+.014,rad+.004,.164,.02,lip),
               (y+.022,rad,.157,.02,iron),(y+.09,rad-.022,.132,.019,blue),
               (y+.111,rad-.045,.104,.02,coal)],pad,16)
    # A ridged shell spanning the upper edge; no disembodied shoulder spikes.
    shell([(1.498,.168,.178,.018,coal),(1.511,.171,.181,.018,gold),(1.523,.169,.18,.018,lip),
           (1.561,.154,.156,.02,blue),(1.613,.105,.116,.018,iron),
           (1.642,.026,.082,.018,gold),(1.65,.005,.009,.018,lip)],
          lambda x,y,z,a,i: ((x+.294*s,y-.024*s*sin(a),z),blend(sp,arm,.30)),20)
    for k in (-1,0,1):
        rib([(s*(.242+.145*t),1.60+.038*sin(t*pi)-.092*t*t,.017+k*(.085-.003*t))
             for t in (0,.2,.4,.6,.8,1)],.008,lip if k==0 else gold,blend(sp,arm,.3))
    # Forearm flutes around the actual A-pose bone axes.
    for a,b,joint,scale in [((.2214*s,1.486,.021),(.4117*s,1.274,.026),arm,1.08),
                             ((.4117*s,1.274,.026),(.546*s,1.144,.218),low,1.)]:
        axis=V(b)-V(a)
        u=axis.cross(V((0,0,1))).normalized();v=u.cross(axis).normalized()
        rows=[]
        for t,r,c in [(0,.088,iron),(.1,.098,gold),(.16,.098,lip),(.21,.094,blue),(.67,.077,iron),(.72,.081,gold),(.77,.08,iron),(.88,.065,coal)]:
            rows.append([vert(V(a)+t*axis+r*scale*(u*sin(g)+v*cos(g)),c,joint,.78+.25*cos(g*5)) for g in [i*pi/7 for i in range(14)]])
        join_rows(rows)
finish('Kiyamet_armor')
# Closed helm. A deep shadow gap between the lower visor and the brow,
# stepped cheek lames, then paired swept, hollow spires (negative space).
def mask(x,y,z,a,i):
    f=max(0,cos(a))
    return (x,y-(.013 if i<6 else .001)*f**5,z+.018*f**12),head
shell([(1.589,.109,.114,.037,coal),(1.603,.134,.139,.035,gold),
       (1.617,.14,.152,.035,blue),(1.676,.146,.161,.034,iron),
       (1.728,.148,.167,.035,blue),(1.74,.147,.169,.034,silver),
       (1.742,.136,.148,.035,coal),(1.765,.138,.151,.035,coal),
       (1.77,.157,.173,.036,gold),(1.782,.154,.172,.036,lip),
       (1.812,.149,.161,.033,blue),(1.872,.129,.134,.032,iron),
       (1.914,.077,.086,.032,blue),(1.928,.014,.028,.031,gold),
       (1.929,.002,.002,.031,lip)],mask,24)
rib([(0,1.601,.169),(0,1.673,.214),(0,1.727,.226),(0,1.785,.226),
     (0,1.867,.193),(0,1.918,.123),(0,1.945,.022),(0,1.913,-.064),(0,1.843,-.126)],.011,lip,head,6)
for s in (-1,1):
    for i in range(3):
        t=i*.024
        rib([(s*(.035+t),1.645+.012*i,.209-t*.35),
             (s*(.046+t),1.70+.005*i,.206-t*.35)],.005,coal,head)
    boss((s*.145,1.75,.026),(.031,.052,.054),gold,head)
    boss((s*.167,1.75,.026),(.017,.036,.037),red,head)
    # Each side is a folded, bevelled lancet with recessed wine enamel.
    for k in range(2):
        x=.136+.029*k
        arc=[(1.751,.063),(1.831,.107),(1.919,.076),(2.067,-.114),
             (1.935,-.067),(1.847,-.108),(1.765,-.064)]
        rings=[]
        for shrink,bevel,c in [(1,0,coal),(.98,.012,gold),(.90,.017,lip),(.82,.019,blue),(.56,.015,iron)]:
            row=[]
            for y,z in arc:
                v=(y-1.75)/.317
                row.append(vert((s*(x+.043*v+bevel),1.856+(y-1.856)*shrink-.075*k*v,
                                 z*shrink-.083*k),c,head))
            rings.append(row)
        join_rows(rings, reverse=s<0)
        if k:
            faces.append(tuple(rings[-1]))
        else:
            rib([(s*.15,1.804,.07),(s*.171,1.897,.057),(s*.188,1.991,-.045)],.008,gold,head)
    rib([(s*.016,1.79,.214),(s*.094,1.805,.173),(s*.155,1.784,.079)],.009,lip,head)
jewel((0,1.823,.211),.035,.057,1,head)
finish('Kiyamet_helm')

# Preserve the shipped bind matrices byte-for-byte and deterministic accessor
# order. No importer re-bake, animation, runtime rig or image duplication.
raw_out=bytearray()
doc={'asset':{'version':'2.0','generator':'Kül Mahzeni / Blender Kırık Çan'},
     'scenes':[{'nodes':[0,len(joints),len(joints)+1]}],'scene':0,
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
DEST.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(header)+len(raw_out),len(header),0x4E4F534A)+header+
                 struct.pack('<II',len(raw_out),0x004E4942)+raw_out)
print('Wrote',DEST,DEST.stat().st_size)
