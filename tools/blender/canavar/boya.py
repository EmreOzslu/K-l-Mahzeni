"""Malzemeler (yordamsal), sahne, ışık ve çekim. Cycles · CPU."""
import bpy,math,numpy as np
from mathutils import Vector
from yont import *
def lin(h,g=1.):
    if not isinstance(h,int):return (*h[:3],1)
    c=[((h>>k)&255)/255 for k in(16,8,0)];return tuple((((x+.055)/1.055)**2.4 if x>.04045 else x/12.92)*g for x in c)+(1,)
# tür → pürüz, metal, kabartı, olcek, sss, çatlak, esneme(z), kenar aşınması
TUR=dict(
 et=dict(ruf=.56,bump=1.,ol=11,sss=.06,cat=.12,kenar=.30),
 kemik=dict(ruf=.6,bump=.5,ol=9,sss=.05,cat=.5,kenar=.35,esn=.45),
 mum=dict(ruf=.38,bump=.25,ol=5,sss=.45,kenar=.12),
 tas=dict(ruf=.9,bump=.8,ol=5,cat=.8,kenar=.45),
 demir=dict(ruf=.42,met=.9,bump=.4,ol=9,kenar=.7),
 pas=dict(ruf=.7,met=.55,bump=.7,ol=8,kenar=.55),
 pirinc=dict(ruf=.34,met=1.,bump=.3,ol=8,kenar=.6),
 kabuk=dict(ruf=.95,bump=.9,ol=6,cat=.9,esn=.18,kenar=.4),
 bez=dict(ruf=.95,bump=.8,ol=7,doku=1,kenar=.25),
 deri=dict(ruf=.6,bump=.55,ol=10,cat=.4,kenar=.4),
 kabukdeniz=dict(ruf=.45,bump=.7,ol=8,cat=.5,sss=.05,kenar=.45),
 cam=dict(ruf=.12,bump=.12,ol=3,gec=.72,kenar=0),
 jel=dict(ruf=.16,bump=.18,ol=3,gec=.55,sss=.2,kenar=0),
 sac=dict(ruf=.7,bump=.3,ol=14,esn=.1,kenar=.3),
 tuy=dict(ruf=.8,bump=.5,ol=9,esn=.15,kenar=.35))
def mlz(ad,tur,c,c2=None,c3=None,kor=None,korg=6.,korol=3.2,parla=None,guc=8.,**kw):
    """c orta, c2 koyu, c3 açık/leke. kor: çatlaktan ışıma rengi. parla: tümü ışır."""
    o=dict(ruf=.6,met=0,bump=.5,ol=7,sss=0,cat=0,esn=1.,kenar=.3,gec=0,doku=0,ao=.09,aog=.85);o.update(TUR.get(tur,{}));o.update(kw)
    m=bpy.data.materials.new(ad);m.use_nodes=True;nt=m.node_tree;N=nt.nodes;L=nt.links;b=N['Principled BSDF']
    if parla is not None:
        b.inputs['Base Color'].default_value=lin(parla);b.inputs['Emission Color'].default_value=lin(parla);b.inputs['Emission Strength'].default_value=guc;m['renk']=lin(parla)
        if kw.get('lav'):   # eriyik: koyu kabuktan sarıya
            nt.nodes;tc=N.new('ShaderNodeTexCoord');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=9;n.inputs['Detail'].default_value=7;n.inputs['Distortion'].default_value=1.4;r=N.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e.new(.5);e.new(.6)
            for q,(p,k) in zip(e,((.34,(.05,.006,.002,1)),(.46,(.55,.05,.005,1)),(.56,(1.,.22,.02,1)),(.70,(1.,.62,.16,1)))):q.position=p;q.color=k
            L.new(tc.outputs['Object'],n.inputs['Vector']);L.new(n.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Emission Color']);L.new(r.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.4
        return m
    def D(t,**g):
        n=N.new(t)
        for k,v in g.items():
            if k.startswith('_'):setattr(n,k[1:],v)
            else:n.inputs[k.replace('__',' ')].default_value=v
        return n
    c2=c2 if c2 is not None else c;c3=c3 if c3 is not None else c
    tc=D('ShaderNodeTexCoord');mp=D('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,o['esn']);L.new(tc.outputs['Object'],mp.inputs[0])
    def nz(s,d=8,r=.62,dis=0.):n=D('ShaderNodeTexNoise',Scale=s,Detail=d,Roughness=r,Distortion=dis);L.new(mp.outputs[0],n.inputs['Vector']);return n.outputs[0]
    def rmp(x,*P):
        r=D('ShaderNodeValToRGB');e=r.color_ramp.elements
        while len(e)<len(P):e.new(.5)
        for q,(p,k) in zip(e,P):q.position=p;q.color=k if len(k)==4 else(*k,1)
        L.new(x,r.inputs[0]);return r.outputs[0]
    def mix(t,f,a,z):
        n=D('ShaderNodeMix',_data_type='RGBA',_blend_type=t);n.inputs[0].default_value=f if not hasattr(f,'node') else 0
        if hasattr(f,'node'):L.new(f,n.inputs[0])
        for s,x in((6,a),(7,z)):
            if hasattr(x,'node'):L.new(x,n.inputs[s])
            else:n.inputs[s].default_value=x
        return n.outputs[2]
    G=lambda g:(g,g,g,1)
    a1=nz(o['ol'],9,.65,.4);a2=nz(o['ol']*6.3,7,.7)
    k=rmp(a1,(.30,lin(c2)),(.5,lin(c)),(.70,lin(c3)));k=mix('MULTIPLY',.75,k,rmp(a2,(.28,G(.42)),(.62,G(1.12))))
    if tur in('et','kemik','deri','bez','mum','kabukdeniz','tuy'):
        k=mix('MULTIPLY',{'mum':.3,'et':.5,'kemik':.6}.get(tur,.8),k,rmp(nz(o['ol']*.32,6,.6,1.2),(.36,(.34,.26,.25,1)),(.56,(1.05,1,.97,1))));sz=D('ShaderNodeSeparateXYZ');L.new(tc.outputs['Object'],sz.inputs[0]);k=mix('MULTIPLY',.8,k,rmp(sz.outputs[2],(0.,(.30,.27,.26,1)),(.45,G(1))))
    yuk=[(a1,.55),(a2,.35),(nz(o['ol']*26,4,.7),.12)]
    if o['cat']:
        vo=D('ShaderNodeTexVoronoi',_feature='DISTANCE_TO_EDGE',Scale=o['ol']*2.1);dx=D('ShaderNodeVectorMath',_operation='ADD');n3=D('ShaderNodeTexNoise',Scale=o['ol']*1.7,Detail=5.);L.new(mp.outputs[0],n3.inputs['Vector']);sc=D('ShaderNodeVectorMath',_operation='SCALE');sc.inputs[3].default_value=.10;L.new(n3.outputs[1],sc.inputs[0]);L.new(mp.outputs[0],dx.inputs[0]);L.new(sc.outputs[0],dx.inputs[1]);L.new(dx.outputs[0],vo.inputs['Vector'])
        ca=rmp(vo.outputs[0],(0.,G(0)),(.05,G(1)));k=mix('MULTIPLY',o['cat']*.7,k,rmp(vo.outputs[0],(0.,G(.25)),(.045,G(1))));yuk.append((ca,o['cat']*.5))
    if o['doku']:
        for ax in(0,2):
            w=D('ShaderNodeTexWave',Scale=62.,Distortion=1.6,Detail=2.);w.bands_direction='X' if ax==0 else 'Z';L.new(tc.outputs['Object'],w.inputs[0]);yuk.append((w.outputs[1],.10))
    # oyuk karartma, kenar aşınması
    ao=D('ShaderNodeAmbientOcclusion',Distance=o['ao']);ao.samples=5;k=mix('MULTIPLY',o['aog'],k,rmp(ao.outputs[1],(.12,(.16,.13,.12,1)),(.82,G(1))))
    if o['kenar']:
        ge=D('ShaderNodeNewGeometry');pt=rmp(ge.outputs['Pointiness'],(.505,G(0)),(.56,G(o['kenar'])));k=mix('SCREEN',pt,k,mix('MIX',.45,lin(c3),(.75,.70,.62,1)) if not o['met'] else (.62,.57,.5,1))
    L.new(k,b.inputs['Base Color'])
    rr=D('ShaderNodeMapRange');L.new(a2,rr.inputs[0]);rr.inputs[3].default_value=max(o['ruf']-.16,.05);rr.inputs[4].default_value=min(o['ruf']+.2,1);L.new(rr.outputs[0],b.inputs['Roughness'])
    if o['met']:
        mm=D('ShaderNodeMapRange');L.new(a1,mm.inputs[0]);mm.inputs[1].default_value=.35;mm.inputs[2].default_value=.6;mm.inputs[3].default_value=o['met'];mm.inputs[4].default_value=max(0,o['met']-.35 if tur!='pirinc' else o['met']-.1);L.new(mm.outputs[0],b.inputs['Metallic'])
    h=None
    for x,g in yuk:
        mu=D('ShaderNodeMath',_operation='MULTIPLY');L.new(x,mu.inputs[0]);mu.inputs[1].default_value=g
        if h is None:h=mu.outputs[0]
        else:ad_=D('ShaderNodeMath',_operation='ADD');L.new(h,ad_.inputs[0]);L.new(mu.outputs[0],ad_.inputs[1]);h=ad_.outputs[0]
    bu=D('ShaderNodeBump',Strength=o['bump'],Distance=.02);L.new(h,bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal'])
    if o['sss']:b.inputs['Subsurface Weight'].default_value=o['sss'];b.inputs['Subsurface Radius'].default_value=(.05,.022,.012);b.inputs['Subsurface Scale'].default_value=.6
    if o['gec']:b.inputs['Transmission Weight'].default_value=o['gec'];b.inputs['IOR'].default_value=1.2
    if kor is not None:
        vk=D('ShaderNodeTexVoronoi',_feature='DISTANCE_TO_EDGE',Scale=korol);n4=D('ShaderNodeTexNoise',Scale=korol*1.4,Detail=6.);L.new(tc.outputs['Object'],n4.inputs['Vector']);d2=D('ShaderNodeVectorMath',_operation='SCALE');d2.inputs[3].default_value=.35;L.new(n4.outputs[1],d2.inputs[0]);d3=D('ShaderNodeVectorMath',_operation='ADD');L.new(tc.outputs['Object'],d3.inputs[0]);L.new(d2.outputs[0],d3.inputs[1]);L.new(d3.outputs[0],vk.inputs['Vector'])
        e1=rmp(vk.outputs[0],(0.,G(1)),(kw.get('kork',.05),G(0)));e2=rmp(a1,(.42,G(0)),(.6,G(1)));e=mix('MULTIPLY',1.,e1,e2);L.new(mix('MULTIPLY',1.,e,lin(kor)),b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=korg
    if 'isi' in kw:b.inputs['Emission Color'].default_value=lin(kw['isi'][0]);b.inputs['Emission Strength'].default_value=kw['isi'][1]
    m['renk']=lin(c);return m
# parça grupları: Blender'da ayrı nesne/malzeme önerisi
GRUP=[0xB8794A,0x5E8C8C,0xC9B27C,0x8A4B45,0x7C8F5A,0x6E6A8E,0xD0CBC0,0x4F6F92]
class Yaratik:
    def __init__(s):s.L=[];s.gr=[];s.isik=[];s.bpy=[]
    def ekle(s,m,mal,grup,yumus=True,kal=0.,alt=0):
        v,f=m;v=np.asarray(v,np.float32);me=bpy.data.meshes.new('m')
        if isinstance(f,np.ndarray):
            a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]]
            if np.einsum('ij,ij->i',a,np.cross(b,c)).sum()<0:f=f[:,::-1]
            n=len(f);me.vertices.add(len(v));me.vertices.foreach_set('co',v.ravel());me.loops.add(n*3);me.loops.foreach_set('vertex_index',f.astype(np.int32).ravel());me.polygons.add(n);me.polygons.foreach_set('loop_start',np.arange(0,n*3,3,dtype=np.int32));me.update(calc_edges=True)
        else:me.from_pydata(v.tolist(),[],[tuple(map(int,q)) for q in f])
        me.validate();me.polygons.foreach_set('use_smooth',np.full(len(me.polygons),bool(yumus)));o=bpy.data.objects.new(grup,me);bpy.context.scene.collection.objects.link(o);me.materials.append(mal)
        if not isinstance(f,np.ndarray):
            import bmesh
            b=bmesh.new();b.from_mesh(me);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free()
        if grup not in s.gr:s.gr.append(grup)
        o.color=lin(GRUP[s.gr.index(grup)%8])
        if kal:x=o.modifiers.new('k','SOLIDIFY');x.thickness=kal;x.offset=0
        if alt:x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=alt
        s.L.append(o);return o
    def isikla(s,yer,renk,guc,r=.05):
        d=bpy.data.lights.new('l','POINT');d.color=lin(renk)[:3];d.energy=guc;d.shadow_soft_size=r;o=bpy.data.objects.new('l',d);o.location=yer;bpy.context.scene.collection.objects.link(o);s.isik.append(o)
    def sinir(s):
        P=np.concatenate([np.array([(o.matrix_world@Vector(c))[:] for c in o.bound_box]) for o in s.L]);return P.min(0),P.max(0)
def bos():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.render.threads_mode='FIXED';s.render.threads=2;w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;return s
def alan(yer,hedef,boy,g,c):
    d=bpy.data.lights.new('a','AREA');d.size=boy;d.energy=g;d.color=c[:3];o=bpy.data.objects.new('a',d);bpy.context.scene.collection.objects.link(o);o.location=yer;o.rotation_euler=(Vector(hedef)-Vector(yer)).to_track_quat('-Z','Y').to_euler();return o
def dunya(s,ust,alt,g):
    nt=s.world.node_tree;nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputWorld');b=nt.nodes.new('ShaderNodeBackground');tc=nt.nodes.new('ShaderNodeTexCoord');sp=nt.nodes.new('ShaderNodeSeparateXYZ');mr=nt.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=-1;r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.35;e[0].color=lin(alt);e[1].position=.8;e[1].color=lin(ust)
    nt.links.new(tc.outputs['Generated'],sp.inputs[0]);nt.links.new(sp.outputs[2],mr.inputs[0]);nt.links.new(mr.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],b.inputs[0]);b.inputs[1].default_value=g;nt.links.new(b.outputs[0],o.inputs[0])
def cek(s,yol,hedef,uz,aci,en,boy,orn=32,yuk=0.,lens=70,orto=None,saydam=True):
    c=s.camera
    if not c:cd=bpy.data.cameras.new('c');c=bpy.data.objects.new('c',cd);s.collection.objects.link(c);s.camera=c
    c.data.type='ORTHO' if orto else 'PERSP';c.data.lens=lens
    if orto:c.data.ortho_scale=orto
    h=Vector(hedef);a=math.radians(aci);y=math.radians(yuk);v=Vector((math.sin(a)*math.cos(y),-math.cos(a)*math.cos(y),math.sin(y)));c.location=h+v*uz;c.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler()
    r=s.render;r.resolution_x,r.resolution_y=en,boy;r.resolution_percentage=100;r.film_transparent=saydam;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.filepath=str(yol);s.cycles.samples=orn;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.03;s.cycles.use_denoising=True;s.cycles.max_bounces=5;s.cycles.transparent_max_bounces=28;s.cycles.caustics_reflective=s.cycles.caustics_refractive=False;s.cycles.sample_clamp_indirect=3.;r.use_persistent_data=True
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';bpy.ops.render.render(write_still=True)
