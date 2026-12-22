import sys,os
exec(open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'cadi1.py')).read())
import time;T0=time.time()
def lap(s):print('::',s,round(time.time()-T0,1),flush=True)
CURL=[14,20]
body,ARM,J,EYES,B,remap=mh_build(**MHP);rig_curl(ARM,[body])
def ps(a):
    aim(a,'upperarm_r',(-.36,.1,-1),30);aim(a,'lowerarm_r',(-.28,-.35,-1),26)
    aim(a,'upperarm_l',(.42,-.12,-1),26);aim(a,'lowerarm_l',(.30,-1,.30),100);twist(a,'hand_l',-65);aim(a,'thigh_l',(.12,-.16,-1),7)
pose(ARM,body,J,ps)
exec(open(R0+'taban/yuz.py').read());lap('yüz')
BASE=body;FACEB=body
bh=hi(BASE,1);body=bh;exec(PLATE)
GECE=0x16203a;c_=J['neck_01'][0]
def simsek(g,U,T):
    """etek ucu: gümüş iki şerit arasında yıldırım kırığı"""
    def bn(v,c,w):return g.math('LESS_THAN',g.math('ABSOLUTE',g.math('SUBTRACT',v,c)),w)
    tr=g.math('PINGPONG',g.math('MULTIPLY',U,44.),1.);t2=g.math('PINGPONG',g.math('MULTIPLY',U,132.),1.);y=g.math('ADD',.905,g.math('ADD',g.math('MULTIPLY',g.math('SUBTRACT',tr,.5),.050),g.math('MULTIPLY',g.math('SUBTRACT',t2,.5),.014)))
    a=bn(T,.955,.0038)
    for q in(bn(T,.967,.0018),bn(T,.855,.0025),bn(T,y,.0032)):a=g.math('MAXIMUM',a,q)
    e=g.math('MINIMUM',U,g.math('SUBTRACT',1.,U));return g.math('MAXIMUM',a,bn(e,.012,.0028))
simsek.c=0x9fb2bd;simsek.e=(.12,.75,.85,1);simsek.es=.35
KOR=leather('Korse',0x1c1a24,.42);SIL=gold('Gumus2',0x8d979e,.26);SIL.name='GumusM'
ELB=cloth('Elbise',0x1b2a4c,simsek,.5);IC=cloth('IcEtek',0x2f5560,None,.6);PEL=cloth('PelerinC',0x131a30,simsek,.45);UST=cloth('Ust',0x1b2a4c,None,.5,None)
FIR=gem('FirtinaTas',(.05,.62,.75),2.6)
pz=J['pelvis'][0].z;nz=c_.z;TORSO=['spine_01','spine_02','spine_03','clavicle','neck_01','upperarm','pelvis']
def slv(bn,t,xm):
    q,n=ax(bn,-3,t)[1];return(q,n,xm)
def yaka(c):
    """derin ama kapalı kalp yaka, boyun açıklığı"""
    d=math.hypot(c.x,c.y-c_.y);return not((d<.062 and c.z>nz-.028) or(abs(c.x)<.05 and c.y<c_.y-.01 and c.z>nz-.105+.05*(abs(c.x)/.05)**2.2))
P(plate(TORSO,.0065,UST,th=.003,sm=3,name='Ust',keep=yaka,cuts=[slv('upperarm_l',.98,.12),slv('upperarm_r',.98,.12)]))
P(plate(['upperarm','lowerarm'],.0065,UST,th=.003,sm=3,name='Kol',cuts=[ax('lowerarm_'+s,-3,.93)[1] for s in 'lr']) if 0 else None)
for s in 'lr':
    P(plate(['upperarm_'+s,'lowerarm_'+s],.007,UST,th=.003,sm=3,name='Kol'+s,cuts=ax('lowerarm_'+s,-3,.95)[1:]))
bel=1.115;q=[v.co for v in body.data.vertices if abs(v.co.x)<.2];zs=[pz+.02+i*.01 for i in range(18)];bel=min(zs,key=lambda z:max([abs(p.x) for p in q if abs(p.z-z)<.012] or [9]));print('bel',bel,pz,nz)
bz_=max(q,key=lambda p:-p.y if nz-.28<p.z<nz-.06 else -9);print('göğüs',bz_)
def korse(c):
    a=abs(c.x);u_=bz_.z+.018+.030*math.exp(-((a-.062)/.04)**2)-.012*(a<.01) if c.y<c_.y else bz_.z+.055;return c.z<u_ and c.z>bel-.055-.055*math.exp(-(c.x/.05)**2)*(c.y<0)
ko=plate(TORSO,.0135,KOR,th=.004,sm=7,name='Korse',keep=korse,cuts=[(V(.15,0,1.3),V(-1,0,0)),(V(-.15,0,1.3),V(1,0,0))]);P(ko);P(rim(ko,.0028,SIL))
bvk=BVHTree.FromObject(ko,C.evaluated_depsgraph_get())
def on(x,z,front=True,ex=0.):
    r=bvk.ray_cast(V(x,-.6 if front else .6,z),V(0,1 if front else -1,0));return (r[0]+r[1]*ex) if r[0] is not None else None
for x0,x1 in((.030,.024),(.062,.046),(.096,.074)):
    for sg in(1,-1):
        pt=[on(sg*mix3(x1,x0+.012*0,t/14),mix3(bel-.045,bz_.z+.005,t/14),1,.0012) for t in range(15)];pt=[p for p in pt if p]
        if len(pt)>5:P(tube(pt,.0021,SIL,3))
for i in range(9):  # çapraz bağcık
    z=bel-.055+i*.0225
    for sg in(1,-1):
        a=on(-sg*.013,z,1,.003);b=on(sg*.013,z+.0225,1,.0035)
        if a and b:P(tube([a,(a+b)/2+V(0,-.002,0),b],.0014,SIL,2))
        if b:P(prim('uv_sphere',b,(.0028,)*3,m=SIL,segments=10,ring_count=6))
p=on(0,bz_.z+.012,1,.006) or V(0,bz_.y-.02,bz_.z)
P(prim('uv_sphere',p,(.012,.007,.017),m=FIR,segments=24,ring_count=14));P(prim('torus',p,(.0145,.02,.0195),rot=(math.pi/2,0,0),m=SIL,major_radius=1,minor_radius=.16,major_segments=32))
# gerdanlık
nk=[]
for i in range(31):
    a=(i/30-.5)*2.5;x=math.sin(a)*.066;z=nz-.012-.052*math.cos(a)**2;h=bv.ray_cast(V(x,-.6,z),V(0,1,0));nk.append(h[0]+h[1]*.0025)
P(tube(nk,.0016,SIL,3));p=nk[15];P(prim('uv_sphere',p+V(0,-.004,-.014),(.0065,.0045,.0105),m=FIR,segments=20,ring_count=12));P(prim('torus',p+V(0,-.003,-.014),(.0085,.012,.0125),rot=(math.pi/2,0,0),m=SIL,major_radius=1,minor_radius=.17,major_segments=28))
# kollar: gümüş bilezik + yıldırım kolluk
for s in 'lr':
    br=P(plate(['lowerarm_'+s],.0125,KOR,th=.003,sm=6,name='Kolluk'+s,cuts=ax('lowerarm_'+s,.42,.93)));P(rim(br,.0026,SIL))
    for t in(.55,.68,.81):P(plate(['lowerarm_'+s],.0155,SIL,th=.0025,sm=6,name='B%s%d'%(s,t*100),cuts=ax('lowerarm_'+s,t,t+.03)))
    d=J['lowerarm_'+s];ld=(d[1]-d[0]).normalized()
# çizme
for s in 'lr':
    P(plate(['calf_'+s,'foot_'+s,'ball_'+s],.009,KOR,th=.003,sm=3,name='Cizme'+s,sole=True,cuts=ax('calf_'+s,.12,9)[:1]))
lap('üst')
# kemer
def bh_(z,ex):
    q=[v.co for v in body.data.vertices if abs(v.co.z-z)<.015 and abs(v.co.x)<.21 and v.co.y>-.2];x=max(abs(p.x) for p in q);a=min(p.y for p in q);b=max(p.y for p in q);return x+ex,(b-a)/2+ex,(a+b)/2
hz=pz+.045;W=bh_(hz,.02)
def kem(a):return V(math.cos(a)*W[0],W[2]+math.sin(a)*W[1],hz-.030*max(0,-math.sin(a))**2+.010)
P(grid(80,3,lambda u,t:kem(u*6.283)+V(0,0,.014-.028*t),KOR,'KemerC',cyc=True));solid(PARTS[-1],.004,1)
for dz in(.015,-.015):P(tube([kem(i/50*6.283)*1.0+V(math.cos(i/50*6.283)*.004,math.sin(i/50*6.283)*.004,dz) for i in range(50)],.0022,SIL,3,cyc=True))
p=kem(-math.pi/2)+V(0,-.009,0);P(prim('uv_sphere',p,(.019,.009,.019),m=FIR,segments=28,ring_count=16));P(prim('torus',p,(.0225,.026,.0225),rot=(math.pi/2,0,0),m=SIL,major_radius=1,minor_radius=.17,major_segments=40))
for k in range(8):
    a=k*math.pi/4;P(prim('cone',p+V(math.sin(a)*.034,0,math.cos(a)*.034),(.0045,.003,.011 if k%2==0 else .007),rot=(0,a,0),m=SIL,vertices=8))
# taç: ince gümüş, yıldırım dişleri
tc=V(0,hc_y:=(hh.y+ht.y)/2+.004,e.z+.047)
def tac(a,ex=0.):
    d_=V(math.sin(a),-math.cos(a),0);o=V(0,hc_y,e.z+.040+.028*(1-math.cos(a))/2);r=bv.ray_cast(o+d_*.3,-d_);return r[0]+d_*(.0125+ex*0+.004*(1-math.cos(a)))
P(tube([tac(i/60*6.283) for i in range(60)],.0027,SIL,4,cyc=True));P(tube([tac(i/60*6.283)+V(0,0,.0085+.003*math.cos(i/60*6.283)) for i in range(60)],.0016,SIL,4,cyc=True))
for i in range(-5,6):
    a=i*.205;p=tac(a)+V(0,0,.008);d_=V(math.sin(a),-math.cos(a),0);h=(.060-.0075*abs(i))*(1 if i%2==0 else .58);s=V(math.cos(a),math.sin(a),0)
    pt=[p,p+V(0,0,h*.34)+s*.0045*(1 if i>=0 else -1)+d_*.001,p+V(0,0,h*.46)-s*.0035*(1 if i>=0 else -1)+d_*.002,p+V(0,0,h)+s*.002*i*.5+d_*.006]
    P(tube(pt,.0024,SIL,5,taper=lambda t:1-.86*t))
p=tac(0)+V(0,-.003,.004);P(prim('uv_sphere',p,(.0072,.005,.0115),m=FIR,segments=24,ring_count=14));P(prim('torus',p,(.0092,.012,.0135),rot=(math.pi/2,0,0),m=SIL,major_radius=1,minor_radius=.16,major_segments=32))
# küpe
for q,sg in((e,1),(er,-1)):
    p=V(sg*.0745,hc_y+.004,e.z-.062);P(tube([p+V(0,0,.014),p],.0008,SIL,2));P(prim('uv_sphere',p+V(0,0,-.007),(.0038,.0038,.0085),m=FIR,segments=14,ring_count=10))
lap('takı')
OB=[o for o in PARTS if o and o.type=='MESH'];sel(*OB,act=OB[0]);bpy.ops.object.join();GIY=C.object;GIY.name='GIYSI'
# etek: önden yırtmaçlı, kat kat dökülür
collide(bh,.012)
zt=hz-.004
def etk(u,t,r0=1.,fl=.62,ov=0.):
    a=-math.pi/2+.42+u*(6.283+ov);rx=W[0]*r0-.004;ry=W[1]*r0-.004;t_=t**.9;f_=1+.020*(math.sin(u*6.283*17)+.6*math.sin(u*6.283*29+2))*(.35+t)
    c=max(0,-math.sin(a))**2;return(math.cos(a)*(rx+fl*t_*.86)*f_,W[2]+math.sin(a)*(ry+fl*t_*.74)*f_-.0,zt-.030*c-t*(zt-.012)*.985)
nx,ny=170,64
ic=grid(110,44,lambda u,t:(lambda p:(p[0]*.97,p[1]*.97,p[2]-.0))(etk(u,t*.93,.97,.36,.10)),IC,'IcEtek');sim(ic,list(range(111*2)),30,.3,.4);collide(ic,.006);lap('iç etek')
et=grid(nx,ny,lambda u,t:etk(u,t,1.02,.60,-.52),ELB,'Etek');sim(et,list(range((nx+1)*2)),36,.3,.35,wind=((-.7,.7,0),110));collide(et,.006);lap('etek')
# pelerin
sz=J['clavicle_l'][1].z
def pel(u,t):
    a=(u-.5)*2*1.35;rx=.150+.42*t;ry=.085+.52*t;g_=.012*(math.sin(u*6.283*7)+.5*math.sin(u*6.283*15+1))*(.4+t)
    return(math.sin(a)*(rx+g_),.030+math.cos(a)*(ry+g_)+.03,nz-.035-.030*abs(math.sin(a))-t*1.33)
cp=grid(120,96,pel,PEL,'PelerinC');sim(cp,list(range(121*2)),36,.28,.5,wind=((-.75,.7,.1),380));lap('pelerin')
ragged(cp,.05,9,2.,0.);
for o in(ic,et,cp):solid(o,.0022,0);u=o.modifiers.new('u','SUBSURF');u.levels=1;u.render_levels=1
# kuzgun tüyü omuzluk
g=G('Tuy');u=g.N.new('ShaderNodeUVMap');u.uv_map='k';sx=g.N.new('ShaderNodeSeparateXYZ');g.L.new(u.outputs[0],sx.inputs[0]);ab=g.math('ABSOLUTE',g.math('SUBTRACT',sx.outputs[0],.5))
ln=g.math('SINE',g.math('MULTIPLY',g.math('SUBTRACT',sx.outputs[1],g.math('MULTIPLY',ab,.55)),260.));lw=g.N.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.35
col=g.mix(lin(0x0d0f16),lin(0x1c4a5a),g.math('MULTIPLY',lw.outputs[1],.75));col=g.mix(col,lin(0x3b2f5e),g.math('MULTIPLY',g.ramp(g.noise(9,2),.5,.7),.35));col=g.mix(lin(0x59666e),col,g.ramp(ab,.018,.035))
TUY=g.end(col,.34,.15,g.bump(ln,.35,.0012),Coat_Weight=.35,Coat_Roughness=.25)
vs=[];fs=[];uv=[]
bv2=BVHTree.FromObject(bh,C.evaluated_depsgraph_get())
def tuy(p,n,d,L,w,crv,tw):
    s=d.cross(n).normalized();s=(s+n*tw).normalized();b=len(vs);K=10;M=4
    for j in range(K+1):
        t=j/K;ww=w*(math.sin(min(1,t*1.5+.12)*math.pi/2))*(1-t**3.2)**.6+.0004;c=p+d*L*t+n*(.004+crv*math.sin(t*2.4))+V(0,0,-1)*L*.12*t*t
        for i in range(M+1):
            x=i/M-.5;vs.append(c+s*ww*2*x-n*abs(x)*ww*.55);uv.append((i/M,t))
    for j in range(K):
        for i in range(M):a=b+j*(M+1)+i;fs.append((a,a+1,a+M+2,a+M+1))
cx0=V(0,c_.y+.012,0)
for r,(rad,L,w,N_) in enumerate(((.205,.150,.0165,46),(.178,.135,.0165,46),(.152,.120,.0155,44),(.128,.100,.0145,40),(.105,.084,.013,36),(.085,.068,.0115,30))):
    for i in range(N_):
        a=(i+.5*(r%2)+random.uniform(-.2,.2))/N_*2*2.42-2.42;dr=V(math.sin(a),math.cos(a),0);k=1+.12*abs(math.sin(a))**3
        o=cx0+V(dr.x*rad*k*1.05,dr.y*rad*.74,nz+.25);h=bv2.ray_cast(o,V(0,0,-1))
        if h[0] is None or h[0].z<nz-.24:h=bv2.find_nearest(cx0+V(dr.x*rad*k*.95,dr.y*rad*.5,nz-.09))
        p,n=h[0],h[1]
        if p.y<c_.y-.05 and abs(p.x)<.085:continue
        out=V(dr.x*1.1,dr.y*.9,-.25);d=(out-n*out.dot(n)+V(0,0,-.30)+n*.16).normalized();d=(d+V(random.uniform(-.09,.09),random.uniform(-.09,.09),random.uniform(-.05,.05))).normalized()
        tuy(p+n*(.010+.0042*r),n,d,L*random.uniform(.88,1.15),w*random.uniform(.9,1.1),.010,random.uniform(-.2,.2))
TY=meshob('Tuyler',vs,fs,TUY,uv);lap('tüy %d'%len(fs))
for s in(1,-1):  # omuz iğneleri
    p=V(s*.098,c_.y-.045,nz-.062);h=bv2.ray_cast(V(p.x,-.6,p.z),V(0,1,0))[0]+V(0,-.024,0);prim('uv_sphere',h,(.0115,.007,.0115),m=FIR,segments=20,ring_count=12);prim('torus',h,(.0145,.018,.0145),rot=(math.pi/2,0,0),m=SIL,major_radius=1,minor_radius=.18,major_segments=32)
# saç omuz tüylerinin üstünden dökülsün
bm=bmesh.new();bm.from_mesh(BASE.data);dep=bpy.data.meshes.new('t')
sel(BASE);BASE_BV=bv
class Ust:
    def __init__(s):s.a=BASE_BV
    def find_nearest(s,p):
        q=s.a.find_nearest(p)
        if p.z<nz-.005 and q[0] is not None:
            w=.040*sst(nz-.005,nz-.05,p.z) if nz-.05<p.z else .040;return q[0]+q[1]*w,q[1],q[2],q[3]
        return q
bm.free();bv=Ust();exec(open(R0+'taban/sac.py').read());lap('saç')
# avuçta fırtına küresi
ha,hb=J['hand_l'];pc=(J['middle_01_l'][0]+J['hand_l'][0])/2;oc=pc+V(-.01,-.03,.105);print('el',ha,pc)
g=G('Kure');lw=g.N.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.4;g.b.inputs['Alpha'].default_value=1;g.end((0,0,0,1),.1,0.,Emission_Color=(.10,.70,.85,1),Emission_Strength=g.math('MULTIPLY',g.math('POWER',lw.outputs[1],2.2),1.6),Alpha=g.math('ADD',.04,g.math('MULTIPLY',lw.outputs[1],.35)));prim('uv_sphere',oc,(.040,)*3,m=g.m,segments=40,ring_count=24)
BLT=glow('Simsek',(.35,.88,1.),22);rn=random.Random(4)
def bolt(a,b,j,n=9,r=.0011):
    pt=[a.lerp(b,i/n)+V(*(rn.gauss(0,j)*math.sin(i/n*math.pi) for _ in range(3))) for i in range(n+1)];cu=bpy.data.curves.new('b','CURVE');cu.dimensions='3D';cu.bevel_depth=r;sp=cu.splines.new('POLY');sp.points.add(n)
    for i,p in enumerate(pt):sp.points[i].co=tuple(p)+(1,);sp.points[i].radius=1-.6*i/n
    cu.materials.append(BLT);link(bpy.data.objects.new('b',cu));return pt
prim('uv_sphere',oc,(.0075,)*3,m=BLT)
for i in range(11):
    d=V(rn.gauss(0,1),rn.gauss(0,1),rn.gauss(0,1)).normalized();p=bolt(oc,oc+d*rn.uniform(.040,.085),.006)
    bolt(p[5],p[5]+(d+V(rn.gauss(0,.8),rn.gauss(0,.8),rn.gauss(0,.8))).normalized()*.03,.004,5,.0007)
for f in('index_03_l','middle_03_l','ring_03_l','thumb_03_l'):bolt(oc,J[f][1],.007,8,.0007)
d=bpy.data.lights.new('orb','POINT');d.color=(.25,.85,1);d.energy=5;d.shadow_soft_size=.04;o=link(bpy.data.objects.new('orb',d));o.location=oc
# örtülen gövdeyi gizle: yalnız baş, boyun, dekolte, eller
bh.hide_render=True
vg=BASE.vertex_groups;gn={x.index:x.name for x in vg};dead=[]
bm=bmesh.new();bm.from_mesh(BASE.data);bm.verts.ensure_lookup_table()
for v in bm.verts:
    dm=max(BASE.data.vertices[v.index].groups,key=lambda q:q.weight,default=None);dn=gn[dm.group] if dm else ''
    if dn[:5] in('spine','pelvi','thigh','calf_','foot_','ball_') and v.co.z<nz-.13 or dn[:8] in('upperarm',):dead.append(v)
bmesh.ops.delete(bm,geom=dead,context='VERTS');bm.to_mesh(BASE.data);bm.free()
studio(cool=(.35,.72,.85))
bpy.ops.wm.save_as_mainfile(filepath=OUT+'cadi.blend');lap('kayıt')
