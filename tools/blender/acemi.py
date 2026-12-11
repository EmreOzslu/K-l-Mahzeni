"""blender -b -t 4 -P tools/blender/acemi.py -- qa_out/sovalye/knight.glb assets/hero/sovalye.glb
Run on the original layered sovalye.py export. Requires Pillow in Blender.
"""
import math
import os
import sys
import tempfile
from math import sin, cos, pi
import bpy
import numpy as np
from mathutils import Vector
from PIL import Image, ImageDraw

src, dst = map(os.path.abspath, sys.argv[sys.argv.index('--')+1:])
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
base = bpy.data.objects['kg_base']
rig = base.find_armature()
bones = rig.data.bones
for obj in list(bpy.context.scene.objects):
    if obj.name.startswith('kg_start_'):
        bpy.data.objects.remove(obj, do_unlink=True)

# One shared atlas. Painted relief, weave and stitching keep the cloth inexpensive.
N = 512
atlas = Image.new('RGB',(4*N,2*N))
rng = np.random.default_rng(28)
y,x = np.mgrid[:N,:N]
for i,rgb in enumerate([(85,83,82),(142,48,36),(100,62,40),(192,158,115),
                        (155,119,82),(31,21,18),(183,132,75),(155,52,37)]):
    light = 1 + rng.normal(0,.08,x.shape) + .05*np.sin(x*2)*np.sin(y*2)
    for size in (8,32,95):
        noise = Image.fromarray(rng.normal(0,.06,(size,size)).astype('f'))
        light += np.array(noise.resize((N,N),Image.Resampling.BICUBIC))
    if i == 0:
        for a,b in [(x+y,x-y),(x-y,x+y)]:
            d = abs((a+32)%64-32)
            light += .13*np.sin(pi*d/32) - .46*np.exp(-d/5)
            light[(d<1.6)&(b%14<8)] += .92
    if i == 4:
        # Lifler altta koyulaşır, köklerde açık renkli kalır.
        for size in (12,36,80):
            strands=Image.fromarray(rng.normal(0,.17,(size,N)).astype('f'))
            light += np.array(strands.resize((N,N),Image.Resampling.BICUBIC))
        light *= 1.28-.8*y/N
    tile = Image.fromarray(np.clip(light[:,:,None]*rgb,0,255).astype('uint8'))
    pen = ImageDraw.Draw(tile)
    if i in (1,2,3,7):
        for a in [12,499]:
            for b in range(0,510,12):
                pen.line((a,b,a,b+6),fill=(200,155,100),width=2)
    if i == 7:
        gold=(227,184,117)
        pen.ellipse((113,143,399,291),outline=gold,width=10)
        pen.polygon([(244,69),(268,69),(268,302),(256,355),(244,302)],fill=gold)
        pen.line((182,114,330,114),fill=gold,width=9)
        pen.polygon([(256,363),(277,393),(256,406),(235,393)],fill=(245,115,33))
    atlas.paste(tile,(i%4*N,i//4*N))

with tempfile.TemporaryDirectory() as tmp:
    path = os.path.join(tmp,'acemi.png')
    atlas.save(path)
    image = bpy.data.images.load(path)
    image.pack()
def material(name,metal):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Metallic'].default_value = metal
    p.inputs['Roughness'].default_value = .78
    tex = m.node_tree.nodes.new('ShaderNodeTexImage')
    tex.image = image
    m.node_tree.links.new(tex.outputs['Color'],p.inputs['Base Color'])
    return m
cloth = material('Acemi',0)


verts, faces, uv, weights = [],[],[],[]
def point(p,b,t,u,v):
    verts.append(tuple(p))
    weights.append({b:1} if isinstance(b,str) else b)
    uv.append(((t%4+.008+.984*u)/4,1-(t//4+.008+.984*v)/2))
def grid(rows,cols,t,func,reverse=False):
    for j in range(rows+1):
        for i in range(cols+1):
            u,v=i/cols,j/rows
            p,b=func(u,v,j)
            point(p,b,t,u,v)
            if i and j:
                n=len(verts)-1
                f=(n-cols-2,n-cols-1,n,n-1)
                faces.append(f[::-1] if reverse else f)
def finish(part,mat=cloth):
    name='kg_start_'+part
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.materials.append(mat)
    layer=mesh.uv_layers.new()
    for l in mesh.loops: layer.data[l.index].uv=uv[l.vertex_index]
    for f in mesh.polygons: f.use_smooth=True
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.parent=rig
    obj.modifiers.new('Rig','ARMATURE').object=rig
    for i,w in enumerate(weights):
        for b,k in w.items():
            g=obj.vertex_groups.get(b) or obj.vertex_groups.new(name=b)
            g.add([i],k,'REPLACE')
    for a in (verts,faces,uv,weights): a.clear()

def blend(a,b,k):
    return a if k<=0 else b if k>=1 else {a:1-k,b:k}
def trunk(z):
    keys=[(1.04,'pelvis'),(1.13,'spine_01'),(1.21,'spine_02'),(1.32,'spine_03')]
    for (lo,a),(hi,b) in zip(keys,keys[1:]):
        if z<=hi:return blend(a,b,(z-lo)/(hi-lo))
    return 'spine_03'
def loft(t,rows,b=None,n=32):
    # bottom to top, seam on back
    def fn(u,v,j):
        z,w,d,cy,*cx=rows[j]
        a=2*pi*u
        return ((cx[0] if cx else 0)-w*sin(a),cy+d*cos(a),z),b or trunk(z)
    grid(len(rows)-1,n,t,fn)
def oval(t,c,r,b,n=12):
    loft(t,[(c[2]+r[2]*sin(a),r[0]*cos(a),r[1]*cos(a),c[1],c[0])
            for a in [(i-3)*.52 for i in range(7)]],b,n)
def tube(t,rows,n=16):
    def fn(u,v,j):
        p,r,b=rows[j]
        axis=(rows[min(j+1,len(rows)-1)][0]-rows[max(0,j-1)][0]).normalized()
        e=axis.cross(Vector((0,1,0))).normalized()
        a=2*pi*u
        return p+r*(cos(a)*e+sin(a)*axis.cross(e)),b
    grid(len(rows)-1,n,t,fn)

# Quilted coat, rolled collar and leather baldric.
loft(0,[(.836,.255,.177,-.027),(.86,.252,.174,-.027),(.98,.227,.161,-.022),
        (1.07,.199,.158,-.026),(1.14,.184,.145,-.031),(1.24,.19,.148,-.024),
        (1.36,.239,.174,-.026),(1.45,.267,.165,-.018),(1.52,.256,.136,-.01),
        (1.572,.177,.106,-.016),(1.599,.085,.081,-.02)])
loft(3,[(.826,.25,.171,-.027),(.846,.253,.175,-.027)])
loft(2,[(1.054,.208,.166,-.027),(1.065,.21,.167,-.027),(1.11,.2,.163,-.028),(1.117,.194,.16,-.028)])
for z in (1.062,1.108): oval(6,(0,-.197,z),(.041,.006,.005),'pelvis')
for x0 in (-.037,.037): oval(6,(x0,-.197,1.085),(.005,.006,.027),'pelvis')
for back in (False,True):
    def strap(u,v,j):
        z=1.115+v*.445
        x=.143-.302*v+(u-.5)*.049
        w,d,cy=[np.interp(z,[1.115,1.14,1.24,1.36,1.45,1.52,1.56],arr)
                for arr in ([.19,.184,.19,.239,.267,.256,.195],[.157,.145,.148,.174,.165,.136,.116],[-.03,-.031,-.024,-.026,-.018,-.01,-.016])]
        return (x,cy+(1 if back else -1)*(d*math.sqrt(max(0,1-(x/w)**2))+.008),z),trunk(z)
    grid(24,4,2,strap,back)
for z,r in [(1.555,.148),(1.578,.141),(1.603,.126)]:
    loft(1,[(z-.019,r-.016,r-.019,-.04),(z,r,r,-.04),(z+.023,r-.018,r-.017,-.04)],'neck_01')
# Scarf tail, coat toggles and cuff at the base of the crest.
grid(8,4,1,lambda u,v,j:((.072+.051*u+.026*v,-.15-.039*v+.007*cos(6*u),1.578-.186*v+.01*sin(8*u)*v),'spine_03'),True)
for z,y0 in [(1.18,-.183),(1.28,-.194),(1.38,-.208),(1.48,-.19)]:
    oval(2,(0,y0,z),(.035,.006,.008),trunk(z))
    oval(6,(0,y0-.007,z),(.009,.006,.01),trunk(z))
grid(12,6,7,lambda u,v,j:(((u-.5)*(.143+.03*v),-.209-.039*v+.006*cos(10*u),1.055-v*(.313-.054*abs(2*u-1)+.012*sin(24*u))),'pelvis'),True)
loft(2,[(.925,.055,.033,-.113,.183),(.942,.077,.057,-.113,.183),
        (1.045,.073,.057,-.113,.183),(1.076,.061,.037,-.113,.183),(1.079,0,0,-.113,.183)],'pelvis',12)
oval(6,(.183,-.17,1.012),(.012,.007,.012),'pelvis')
for side in 'lr':
    up,low,hand=[a+'_'+side for a in ('upperarm','lowerarm','hand')]
    a,b,c=[bones[k].head_local.copy() for k in (up,low,hand)]
    tube(0,[(a.lerp(b,t),r,blend(up,low,max(0,t-.72)*1.7)) for t,r in
            [(-.24,.022),(-.13,.083),(0,.104),(.28,.099),(.6,.084),(.87,.074),(1,.071)]]+
         [(b.lerp(c,t),r,blend(up,low,.5+2*t)) for t,r in [(.16,.079),(.38,.075),(.67,.062),(.97,.042)]])
# Kış Çırağı: omuz örtüsü, iki kat kürk ve sırt kemiklerine bağlı pelerin.
def cape(u,v,j):
    x=2*u-1
    z=1.53-v*(.99-.095*x*x+.018*sin(31*u)+.011*sin(57*u))
    y=.107+.204*v**.6+(.018+.022*v)*sin(31*u+.5*v)-.077*x*x
    return (x*(.233+.136*v),y,z),blend('spine_03','spine_01',v*2)
grid(12,48,2,cape)
def mantle(u,v,j):
    a=2*pi*u
    r=.135+.257*v**.53
    return (-r*sin(a),-.024+(.146+.109*v**.59)*cos(a),
            1.604-.196*v+.028*v*sin(a)+.009*v*sin(11*a)),'spine_03'
grid(9,64,2,mantle,True)
for layer in range(2):
    def collar(u,v,j):
        a=2*pi*u
        tuft=abs(sin(32*a+layer))**.55
        r=.118+.131*v+.018*layer+.012*sin(19*a)*v
        z=1.638-.092*v-.041*layer-v**4*(.045*tuft+.013*sin(13*a))
        return (-r*sin(a),-.037+(.145+.107*v+.006*layer)*cos(a),z),'spine_03'
    grid(5,192,4,collar,True)
oval(6,(.135,-.255,1.464),(.039,.012,.039),'spine_03')
oval(1,(.135,-.266,1.464),(.026,.006,.026),'spine_03')
# Pantolonun açık kalan bölgelerini kapatan yün tozluklar.
for side in 'lr':
    thigh,calf='thigh_'+side,'calf_'+side
    a,b=[bones[k].head_local.copy() for k in (thigh,calf)]
    tube(2,[(a.lerp(b,t)+Vector((0,-.024*(1-t),0)),r,blend(thigh,calf,(t-.83)*3)) for t,r in
            [(.24,.104),(.37,.126),(.5,.123),(.72,.103),(.91,.081),(1,.078)]]+
         [(b.lerp(bones['foot_'+side].head_local,t),r,blend(thigh,calf,.5+3*t))
          for t,r in [(.08,.08),(.13,.088),(.17,.079),(.22,.076)]])
finish('armor')
# Form the leather gloves from the existing fingers, preserving finger weights.
for side in 'lr':
    low,hand='lowerarm_'+side,'hand_'+side
    b,c=[bones[k].head_local.copy() for k in (low,hand)]
    tube(2,[(b.lerp(c,t),r,blend(low,hand,(t-.9)*5)) for t,r in
            [(.66,.067),(.72,.069),(.78,.062),(.99,.052),(1.09,.046),(1.11,.029)]])
    direction=(c-b).normalized()
    idx={}
    for v in base.data.vertices:
        if (v.co-c).dot(direction)<-.027 or (v.co-c).length>.19:continue
        idx[v.index]=len(verts)
        point(v.co+.004*v.normal,{base.vertex_groups[g.group].name:g.weight for g in v.groups},2,
              .5+.43*sin(v.co.x*56),.5+.43*sin(v.co.z*46))
    for f in base.data.polygons:
        if all(i in idx for i in f.vertices): faces.append(tuple(idx[i] for i in f.vertices))
finish('gloves')
for side in 'lr':
    k='calf_'+side
    for i,r in enumerate([.075,.079,.083,.087,.09,.088]):
        z=.204+.036*i
        x0=(.19-.115*(z-.08))*(1 if side=='l' else -1)
        loft(3,[(z,r-.007,r-.012,0,x0),(z+.008,r,r-.005,0,x0),
                (z+.044,r+.002,r-.003,0,x0)],k,16)
    # Leather boot tops bridge the low shoes and the bandages.
    x0=.184 if side=='l' else -.184
    loft(2,[(.103,.061,.075,-.014,x0),(.158,.061,.065,0,x0),
            (.193,.076,.076,0,x0),(.21,.077,.077,0,x0),(.214,.05,.052,0,x0)],k,16)
finish('boots')
bpy.ops.object.select_all(action='DESELECT')
for o in bpy.context.scene.objects:
    if o==rig or o.name.startswith('kg_'):
        o.select_set(True)
bpy.context.view_layer.objects.active=rig
bpy.ops.export_scene.gltf(filepath=dst,export_format='GLB',use_selection=True,
    export_animations=False,export_image_format='WEBP',export_image_quality=90)
