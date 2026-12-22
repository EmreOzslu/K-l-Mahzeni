import bpy,bmesh,math,os,sys,random,re
import numpy as np
from mathutils import Vector,Matrix,noise as MN
from mathutils.bvhtree import BVHTree
R0=os.path.join(BU,'..','..','');os.environ.setdefault('KM_MPFB',os.path.expanduser('~/mpfb2/src/mpfb/data'))
sys.path.insert(0,R0);sys.dont_write_bytecode=True
import mh
from mh import mh_build
MD=os.environ['KM_MPFB'];OUT=os.path.join(os.environ.get('KM_OUT','qa_out/taban'),'');os.makedirs(OUT,exist_ok=True)
random.seed(7);np.random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True);C=bpy.context;S=C.scene
import addon_utils;addon_utils.enable('cycles');S.render.engine='CYCLES';S.cycles.device='CPU'
V=lambda *a:Vector(a)
def lin(h,k=1):return tuple(min(1,k*((h>>s&255)/255)**2.2) for s in(16,8,0))+(1,)
def link(o):C.collection.objects.link(o);return o
def sel(*o,act=None):
    bpy.ops.object.select_all(action='DESELECT')
    for q in o:q.select_set(True)
    C.view_layer.objects.active=act or o[0]
def apply_mods(o):
    sel(o)
    for m in list(o.modifiers):
        if m.type!='ARMATURE':bpy.ops.object.modifier_apply(modifier=m.name)
def smooth(o):
    for p in o.data.polygons:p.use_smooth=True
    return o
class G:
    """kısa düğüm yazımı"""
    def __init__(s,name):
        s.m=bpy.data.materials.new(name);s.m.use_nodes=True;s.N=s.m.node_tree.nodes;s.L=s.m.node_tree.links;s.b=s.N['Principled BSDF'];s.tc=s.N.new('ShaderNodeTexCoord')
        s.o=s.tc.outputs['Object']
    def put(s,sock,v):
        if hasattr(v,'is_output'):s.L.new(v,sock)
        else:sock.default_value=v
    def noise(s,sc,det=4,vec=None,rough=.55,dist=0.):
        n=s.N.new('ShaderNodeTexNoise');s.put(n.inputs['Vector'],vec or s.o);n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=det;n.inputs['Roughness'].default_value=rough;n.inputs['Distortion'].default_value=dist;return n.outputs[0]
    def scale(s,v,vec=None):
        n=s.N.new('ShaderNodeMapping');s.put(n.inputs['Vector'],vec or s.o);n.inputs['Scale'].default_value=v;return n.outputs[0]
    def ramp(s,f,a,b,c0=(0,0,0,1),c1=(1,1,1,1)):
        if max(abs(a),abs(b))<.25:  # ColorRamp 256 adıma yuvarlar; küçük aralıkta gerçek sayı kullan
            m=s.N.new('ShaderNodeMapRange');m.interpolation_type='SMOOTHSTEP';s.put(m.inputs['Value'],f);m.inputs['From Min'].default_value=a;m.inputs['From Max'].default_value=b
            if c0==(0,0,0,1) and c1==(1,1,1,1):return m.outputs[0]
            if c0==(1,1,1,1) and c1==(0,0,0,1):return s.math('SUBTRACT',1.,m.outputs[0])
            return s.mix(c0,c1,m.outputs[0])
        r=s.N.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=a;e[1].position=b;e[0].color=c0;e[1].color=c1;s.L.new(f,r.inputs[0]);return r.outputs[0]
    def mix(s,a,b,f,mode='MIX'):
        x=s.N.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type=mode;s.put(x.inputs[0],f);s.put(x.inputs[6],a);s.put(x.inputs[7],b);return x.outputs[2]
    def math(s,op,a,b=0.,cl=False):
        x=s.N.new('ShaderNodeMath');x.operation=op;x.use_clamp=cl;s.put(x.inputs[0],a);s.put(x.inputs[1],b);return x.outputs[0]
    def ao(s,d=.03,inside=False):
        a=s.N.new('ShaderNodeAmbientOcclusion');a.samples=6;a.inside=inside;a.inputs['Distance'].default_value=d;return a.outputs['AO']
    def edge(s,r=.004,a=.02,b=.12):
        """gerçek kenar aşınması: pah düğümü ile yüzey yönü farkı"""
        bv=s.N.new('ShaderNodeBevel');bv.samples=4;bv.inputs['Radius'].default_value=r;g=s.N.new('ShaderNodeNewGeometry');d=s.N.new('ShaderNodeVectorMath');d.operation='DOT_PRODUCT';s.L.new(bv.outputs[0],d.inputs[0]);s.L.new(g.outputs['Normal'],d.inputs[1])
        return s.ramp(s.math('SUBTRACT',1.,d.outputs['Value']),a,b)
    def img(s,p,uv='UVMap'):
        t=s.N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(p,check_existing=True);t.image.colorspace_settings.name='Non-Color';u=s.N.new('ShaderNodeUVMap');u.uv_map=uv;s.L.new(u.outputs[0],t.inputs[0]);return t.outputs[0]
    def bump(s,h,st=.3,d=.002,nrm=None):
        b=s.N.new('ShaderNodeBump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=d;s.L.new(h,b.inputs['Height'])
        if nrm:s.L.new(nrm,b.inputs['Normal'])
        return b.outputs[0]
    def sph(s,c,r,soft=.5,sc=(1,1,1)):
        """nesne uzayında yumuşak küre maskesi"""
        n=s.N.new('ShaderNodeVectorMath');n.operation='SUBTRACT';s.L.new(s.o,n.inputs[0]);n.inputs[1].default_value=c
        q=s.N.new('ShaderNodeVectorMath');q.operation='MULTIPLY';s.L.new(n.outputs[0],q.inputs[0]);q.inputs[1].default_value=sc
        l=s.N.new('ShaderNodeVectorMath');l.operation='LENGTH';s.L.new(q.outputs[0],l.inputs[0]);return s.ramp(l.outputs['Value'],r*soft,r,(1,1,1,1),(0,0,0,1))
    def end(s,col=None,rough=None,metal=None,nrm=None,**k):
        for n,v in(('Base Color',col),('Roughness',rough),('Metallic',metal),('Normal',nrm)):
            if v is not None:s.put(s.b.inputs[n],v)
        for n,v in k.items():s.put(s.b.inputs[n.replace('_',' ')],v)
        return s.m
def steel(name,base,rough=.34,wear=lin(0xb9b2a6),ember=False,dirt=.75,flute=None):
    g=G(name);n1=g.noise(9,6);n2=g.noise(38,5);col=g.mix(lin(base,.6),lin(base,1.35),n1)
    col=g.mix(col,g.mix(lin(0x2a1a10),lin(0x4a2e1a),n2),g.math('MULTIPLY',g.ramp(g.noise(6,7,rough=.72),.5,.72),.6))
    ed=g.math('MULTIPLY',g.edge(.006,.003,.045),g.ramp(g.noise(55,6,rough=.7),.38,.56));sq=g.noise(26,3,g.scale((1.,1.,.12)),dist=1.2);ed=g.math('MAXIMUM',ed,g.math('MULTIPLY',g.ramp(g.math('ABSOLUTE',g.math('SUBTRACT',sq,.5)),0.,.006,(1,1,1,1),(0,0,0,1)),g.ramp(g.noise(8,3),.5,.62)));col=g.mix(col,wear,ed)
    ca=g.ramp(g.ao(.022),.35,.95);col=g.mix(lin(0x0b0908),col,g.math('ADD',g.math('MULTIPLY',ca,dirt),1-dirt))
    sc=g.noise(120,3,g.scale((1,1,.05)));sc2=g.noise(70,2,g.scale((.06,1,1)))
    h=g.math('ADD',g.math('MULTIPLY',sc,.22),g.math('ADD',g.math('MULTIPLY',sc2,.18),g.math('MULTIPLY',g.noise(16,3),1.7)))
    r=g.math('ADD',rough-.12,g.math('ADD',g.math('MULTIPLY',g.ramp(g.noise(11,7,rough=.7),.3,.75),.34),g.math('MULTIPLY',g.math('SUBTRACT',1.,ca),.35)))
    k={}
    if ember:
        w=g.mix(g.o,g.noise(9,5),.12);vo=g.N.new('ShaderNodeTexVoronoi');vo.feature='DISTANCE_TO_EDGE';vo.inputs['Scale'].default_value=13;g.L.new(w,vo.inputs['Vector'])
        ms=g.sph(ember,.17,.15,(1,.7,.9));th=g.math('MULTIPLY',g.math('MULTIPLY',ms,ms),.011);cr=g.math('LESS_THAN',vo.outputs['Distance'],th)
        gl=g.math('MULTIPLY',g.ramp(vo.outputs['Distance'],0,.05,(1,1,1,1),(0,0,0,1)),g.math('MULTIPLY',ms,g.ramp(g.noise(11,2),.35,.65)))
        col=g.mix(col,(0.004,.003,.003,1),g.math('MULTIPLY',gl,.9));h=g.math('SUBTRACT',h,g.math('MULTIPLY',cr,1.2))
        k=dict(Emission_Color=g.mix((1,.10,.005,1),(1,.27,.03,1),cr),Emission_Strength=g.math('MULTIPLY',g.math('ADD',g.math('MULTIPLY',cr,5.),g.math('MULTIPLY',gl,.28)),ms))
    return g.end(col,r,.93,g.bump(h,.22,.0022),**k)
def gold(name,base=0xa8803c,rough=.3):
    g=G(name);n=g.noise(30,5);ca=g.ramp(g.ao(.012),.3,.95);col=g.mix(lin(0x1a1208),g.mix(lin(base,.7),lin(base,1.25),n),ca);col=g.mix(col,lin(base,2.0),g.math('MULTIPLY',g.edge(.003),.7))
    return g.end(col,g.math('ADD',rough-.08,g.math('MULTIPLY',n,.25)),.95,g.bump(g.noise(55,4),.15,.0015))
def cloth(name,base,trim=None,sheen=.35,dirt=None,weave=900):
    """dokuma + kıvrım dibinde koyuluk; trim=(renk, uv işlevi) etek ucu işlemesi UV'den"""
    g=G(name);u=g.N.new('ShaderNodeUVMap');u.uv_map='k';sx=g.N.new('ShaderNodeSeparateXYZ');g.L.new(u.outputs[0],sx.inputs[0]);U,T=sx.outputs[0],sx.outputs[1]
    n=g.noise(7,6);col=g.mix(lin(base,.62),lin(base,1.3),n);col=g.mix(lin(base,.18),col,g.ramp(g.ao(.07),.25,.9))
    if dirt is not None:col=g.mix(col,lin(dirt),g.math('MULTIPLY',g.ramp(g.math('ADD',T,g.math('MULTIPLY',g.noise(14,5),.35)),.98,1.3),.8))
    met=0.;h=g.math('MULTIPLY',g.noise(weave,1),.4);ru=.82
    if trim:
        k=trim(g,U,T);nz=g.ramp(g.noise(130,2),.25,.5);k=g.math('MULTIPLY',k,nz);col=g.mix(col,lin(trim.c),k);met=g.math('MULTIPLY',k,.85);ru=g.math('SUBTRACT',.85,g.math('MULTIPLY',k,.45));h=g.math('ADD',h,g.math('MULTIPLY',k,.8))
    m=g.end(col,ru,met,g.bump(h,.35,.0012),Sheen_Weight=sheen,Sheen_Roughness=.4)
    if trim and getattr(trim,'e',None):g.put(g.b.inputs['Emission Color'],trim.e);g.put(g.b.inputs['Emission Strength'],g.math('MULTIPLY',k,trim.es))
    return m
def leather(name,base,rough=.5):
    g=G(name);v=g.N.new('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=260;g.L.new(g.o,v.inputs['Vector']);n=g.noise(14,6)
    col=g.mix(lin(base,.6),lin(base,1.5),n);col=g.mix(col,lin(base,3.2),g.math('MULTIPLY',g.edge(.004),.55));col=g.mix(lin(0x060403),col,g.ramp(g.ao(.02),.3,.9))
    return g.end(col,g.math('ADD',rough-.1,g.math('MULTIPLY',n,.25)),0.,g.bump(g.math('ADD',v.outputs[0],g.math('MULTIPLY',n,2.)),.22,.0012))
def glow(name,c,st):
    g=G(name);return g.end((0,0,0,1),.2,0.,Emission_Color=c+(1,),Emission_Strength=float(st))
def gem(name,c,st=1.5):
    g=G(name);g.b.inputs['Transmission Weight'].default_value=.5;f=g.N.new('ShaderNodeLayerWeight');return g.end(c+(1,),.06,0.,Emission_Color=c+(1,),Emission_Strength=g.math('MULTIPLY',g.math('SUBTRACT',1.2,f.outputs[1]),st),Coat_Weight=1.)
def prim(kind,loc,sc,rot=(0,0,0),m=None,**k):
    getattr(bpy.ops.mesh,'primitive_'+kind+'_add')(location=loc,rotation=rot,**k);o=C.object;o.scale=sc;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    if m:o.data.materials.append(m)
    return smooth(o)
def meshob(name,vs,fs,m=None,uv=None):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(v) for v in vs],[],fs);o=link(bpy.data.objects.new(name,me))
    if m:me.materials.append(m)
    if uv is not None:
        l=me.uv_layers.new(name='k')
        for i,lo in enumerate(me.loops):l.data[i].uv=uv[lo.vertex_index]
    return smooth(o)
def tube(pts,r,m,res=6,taper=None,cyc=False,name='T'):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=2;cu.use_fill_caps=True;cu.resolution_u=res
    sp=cu.splines.new('NURBS');sp.points.add(len(pts)-1);sp.order_u=4;sp.use_endpoint_u=not cyc;sp.use_cyclic_u=cyc
    for i,p in enumerate(pts):sp.points[i].co=tuple(p)+(1,);sp.points[i].radius=r*(taper(i/(len(pts)-1)) if taper else 1)
    o=link(bpy.data.objects.new(name,cu));sel(o);bpy.ops.object.convert(target='MESH');o=C.object;o.data.materials.append(m);return smooth(o)
def solid(o,th,off=0,bev=0,sub=0,seg=2):
    a=o.modifiers.new('s','SOLIDIFY');a.thickness=th;a.offset=off
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;b.limit_method='ANGLE'
    if sub:u=o.modifiers.new('u','SUBSURF');u.levels=u.render_levels=sub
    apply_mods(o);return smooth(o)
def rig_curl(arm,obs):
    sel(arm);bpy.ops.object.mode_set(mode='POSE')
    for pb in arm.pose.bones:
        n=pb.name;pb.rotation_mode='XYZ'
        if re.match(r'(index|middle|ring|pinky)_0[123]_',n):pb.rotation_euler=(math.radians(CURL[0] if '_01_' in n else CURL[1]),0,0)
        elif re.match(r'thumb_0[23]_',n):pb.rotation_euler=(math.radians(18),0,0)
    bpy.ops.object.mode_set(mode='OBJECT')
    for ob in obs:sel(ob);bpy.ops.object.modifier_apply(modifier='arm');q=ob.modifiers.new('arm','ARMATURE');q.object=arm
    sel(arm);bpy.ops.object.mode_set(mode='POSE');bpy.ops.pose.armature_apply(selected=False);bpy.ops.object.mode_set(mode='OBJECT')
CURL=[22,30];RK=.2
def studio(key=(1,.76,.5),rim=(1,.55,.25),cool=(.45,.7,.85),k=1):
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(.045,.04,.036,1);b.inputs[1].default_value=.9
    def L(c,e,s,p,t=(0,0,1.25)):
        d=bpy.data.lights.new('l','AREA');d.color=c;d.energy=e*k;d.size=s;o=link(bpy.data.objects.new('l',d));o.location=p;o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler()
    L(key,170,1.1,(-1.9,-2.5,2.8));L(cool,38,2.2,(2.8,-1.7,1.5));L(rim,120*(1+RK),.7,(1.7,2.2,2.5));L(cool,60*(1+RK),.7,(-2.0,2.0,2.3));L(key,30,2,(0,-2.5,.3),(0,0,.6))
    g=G('zemin');n=g.noise(3,8);vs=[];
    prof=[(-7,0)]+[(3.2,0)]+[(3.2+1.6*math.sin(t*math.pi/16),1.6-1.6*math.cos(t*math.pi/16)) for t in range(1,9)]+[(4.8,9)]
    o=meshob('ZEMIN',[(x,y,z) for y,z in prof for x in(-9,9)],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(prof)-1)],g.end(g.mix(lin(0x1c1712),lin(0x3a3027),n),g.math('ADD',.45,g.math('MULTIPLY',n,.35)),0.,g.bump(g.noise(40,6),.25,.004)))
    L((1,.62,.32),160,2.5,(.4,2.6,.5),(0,5,2.2))
    c=bpy.data.cameras.new('c');co=link(bpy.data.objects.new('c',c));S.camera=co
    S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.cycles.use_denoising=True;S.cycles.denoiser='OPENIMAGEDENOISE';S.cycles.max_bounces=6
def shot(n,pos,tgt,wh,lens=70,smp=48):
    co=S.camera;co.data.lens=lens;co.location=pos;co.rotation_euler=(Vector(tgt)-Vector(pos)).to_track_quat('-Z','Y').to_euler();S.cycles.samples=smp;S.render.resolution_x,S.render.resolution_y=wh;S.render.filepath=OUT+n+'.png';bpy.ops.render.render(write_still=True)
