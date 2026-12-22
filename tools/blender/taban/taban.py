import sys,os
WHO=sys.argv[1]
exec(open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'lib2.py')).read())
KN=WHO=='sovalye';T='.target.gz';SK=os.path.join(os.environ['KM_CILT'],'')
def two(p,l,r):return [(p%'l'+T,l),(p%'r'+T,r)]
if KN:
    EX=[('head/head-age-incr'+T,.45),('head/head-square'+T,.35),('head/head-fat-decr'+T,.2),('chin/chin-width-incr'+T,.25),('chin/chin-prominent-incr'+T,.2),('nose/nose-hump-incr'+T,.45),('nose/nose-scale-horiz-incr'+T,.2),('nose/nose-trans-out'+T,.0),('mouth/mouth-lowerlip-volume-decr'+T,.3),('mouth/mouth-upperlip-volume-decr'+T,.35),('mouth/mouth-laugh-lines-in'+T,.5),('mouth/mouth-angles-down'+T,.2),('eyebrows/eyebrows-trans-down'+T,.35),('neck/neck-scale-horiz-incr'+T,.35),('torso/measure-shoulder-dist-incr'+T,.25)]
    EX+=two('eyes/%s-eye-bag-incr',.35,.45)+two('cheek/%s-cheek-bones-incr',.35,.25)+two('cheek/%s-cheek-inner-decr',.3,.35)+two('eyes/%s-eye-height2-decr',.05,.0)
    EX+=two('arms/%s-upperarm-muscle-incr',.35,.4)+two('arms/%s-upperarm-shoulder-muscle-incr',.18,.2)+two('arms/%s-lowerarm-muscle-incr',.55,.6)+two('legs/%s-upperleg-muscle-incr',.5,.5)+two('legs/%s-lowerleg-muscle-incr',.35,.35)+[('torso/torso-muscle-pectoral-incr'+T,.35),('torso/torso-muscle-dorsi-incr'+T,.05),('torso/torso-vshape-incr'+T,.0),('stomach/stomach-tone-incr'+T,.6)]
    MHP=dict(muscle=.88,weight=.62,height=.75,g='male',boy=1.84,extra=EX);tx,ty=SK+'middleage_caucasian_male/middleage_lightskinned_male_diffuse.png',SK+'young_caucasian_male/young_lightskinned_male_diffuse.png';AGE=.22
else:
    EX=[('head/head-age-incr'+T,.42),('head/head-oval'+T,.3),('chin/chin-width-decr'+T,.12),('nose/nose-hump-incr'+T,.18),('nose/nose-scale-horiz-decr'+T,.15),('mouth/mouth-lowerlip-volume-incr'+T,.15),('mouth/mouth-laugh-lines-in'+T,.2),('neck/neck-scale-horiz-decr'+T,.2)]
    EX+=two('cheek/%s-cheek-bones-incr',.45,.38)+two('cheek/%s-cheek-inner-decr',.25,.3)+two('eyes/%s-eye-bag-incr',.12,.18)+two('eyes/%s-eye-corner2-up',.2,.12)+two('eyes/%s-eye-scale-incr',.12,.08)+two('eyes/%s-eye-height2-incr',.22,.18)
    EX+=two('arms/%s-upperarm-muscle-incr',.2,.22)+two('arms/%s-upperarm-shoulder-muscle-incr',.25,.25)+[('stomach/stomach-tone-incr'+T,.3)]
    MHP=dict(muscle=.5,weight=.42,height=.72,g='female',boy=1.71,extra=EX);tx,ty=SK+'middleage_caucasian_female/middleage_lightskinned_female_diffuse.png',SK+'young_caucasian_female/young_lightskinned_female_diffuse.png';AGE=.2
CURL=[10,14]
body,ARM,J,EYES,B,remap=mh_build(**MHP);rig_curl(ARM,[body])
def ps(a):
    for s,x in(('l',1),('r',-1)):aim(a,'upperarm_'+s,(x,.0,-.02),90);aim(a,'lowerarm_'+s,(x,-.03,-.02),90);aim(a,'hand_'+s,(x,0,-.03),60)
pose(ARM,body,J,ps)
e,er=EYES['l'],EYES['r'];hh,ht=J['head'];hy=(hh.y+ht.y)/2+.005;nz=J['neck_01'][0].z;pz=J['pelvis'][0].z
# omuz: T-pozda deri bükülmesi sivriltir; eklem çevresini yumuşak geçişle toparla
bm=bmesh.new();bm.from_mesh(body.data);bm.verts.ensure_lookup_table();W_=[1-sst(.05,.17,min((v.co-J['upperarm_l'][0]).length,(v.co-J['upperarm_r'][0]).length)) for v in bm.verts]
for _ in range(16):
    nw=[(v.index,sum((x.other_vert(v).co for x in v.link_edges),Vector())/len(v.link_edges)) for v in bm.verts if W_[v.index]>0]
    for i,c in nw:bm.verts[i].co=bm.verts[i].co.lerp(c,.5*W_[i])
bm.to_mesh(body.data);bm.free()
# kas tanımı: yüzey ayrıntısını (eksi yumuşatılmış hâl) büyüt; yüz, el ve ayak dışında
bm=bmesh.new();bm.from_mesh(body.data);o0=[v.co.copy() for v in bm.verts]
for _ in range(14):bmesh.ops.smooth_vert(bm,verts=bm.verts,factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
o1=[v.co.copy() for v in bm.verts];bm.free();gi={q.index:q.name for q in body.vertex_groups}
for v,a_,b_ in zip(body.data.vertices,o0,o1):
    k=sum(q.weight for q in v.groups if gi[q.group][:7] in('spine_0','clavicl','upperar','lowerar','thigh_l','thigh_r','calf_l','calf_r'));dl=a_-b_
    if dl.length<.02:v.co=a_+dl*k*(.72 if KN else .25)*sst(.07,.19,min((v.co-J['upperarm_l'][0]).length,(v.co-J['upperarm_r'][0]).length))
# küçük, gürültülü asimetri: hiçbir insan aynalanmış değildir
for v in body.data.vertices:
    k=sst(nz,nz+.08,v.co.z);n=MN.noise_vector(v.co*9+V(3.1,0,0));d=min((v.co-e).length,(v.co-er).length)
    v.co+=n*(.0011*k*sst(.018,.04,d)+.0012*(1-k))
BASE=body;body=hi(BASE,2);BASE.hide_render=True;body.name='Beden'
BV0=BVHTree.FromObject(body,C.evaluated_depsgraph_get())
g=G('Ten')
def rgb(p):
    t=g.N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(p,check_existing=True);u=g.N.new('ShaderNodeUVMap');u.uv_map='UVMap';g.L.new(u.outputs[0],t.inputs[0]);return t.outputs[0]
A,Y=rgb(tx),rgb(ty);col=g.mix(A,Y,AGE);bc=g.N.new('ShaderNodeBrightContrast');bc.inputs['Contrast'].default_value=.12 if KN else .16;bc.inputs['Bright'].default_value=-.02;g.L.new(col,bc.inputs[0]);col=bc.outputs[0]
bw=g.N.new('ShaderNodeRGBToBW');g.L.new(col,bw.inputs[0])
hs=g.N.new('ShaderNodeHueSaturation');hs.inputs['Saturation'].default_value=.86 if KN else .92;hs.inputs['Value'].default_value=.70 if KN else .80;g.L.new(col,hs.inputs['Color']);col=hs.outputs[0]
col=g.mix(col,(.62,.22,.17,1),g.math('MULTIPLY',g.ramp(g.noise(13,5,rough=.65),.48,.75),.13));col=g.mix(col,(.34,.34,.42,1),g.math('MULTIPLY',g.ramp(g.noise(6,4),.5,.75),.07))
fk=g.ramp(g.noise(330,2,rough=.6),.70,.76);reg=g.math('MAXIMUM',g.sph((0,e.y,e.z-.03),.10,.3),g.math('MULTIPLY',g.ramp(g.noise(3,2),.45,.6),.6));col=g.mix(col,(.22,.09,.045,1),g.math('MULTIPLY',g.math('MULTIPLY',fk,reg),.30))
if KN:
    sc=None
    for a_,b_,n_,w_ in((V(.026,e.y-.02,e.z+.040),V(.037,e.y-.005,e.z-.050),26,.0030),(V(-.047,e.y+.0,e.z-.030),V(-.028,e.y-.02,e.z-.041),12,.0022)):
        for i in range(n_):
            t=i/(n_-1)
            if n_>20 and .30<t<.58:continue
            q_=a_.lerp(b_,t)+V(.0022*math.sin(t*5),0,0);h_=BV0.ray_cast(V(q_.x,-.6,q_.z),V(0,1,0))[0];m_=g.sph(tuple(h_),w_*(1.1-.6*abs(t-.5)),.25);sc=m_ if sc is None else g.math('MAXIMUM',sc,m_)
    col=g.mix(col,(.40,.17,.13,1),g.math('MULTIPLY',sc,.60))
po=g.N.new('ShaderNodeTexVoronoi');po.inputs['Scale'].default_value=950;g.L.new(g.o,po.inputs['Vector']);p2=g.ramp(po.outputs[0],0,.5)
h=g.math('ADD',g.math('MULTIPLY',p2,.35),g.math('ADD',g.math('MULTIPLY',g.noise(240,4),.45),g.math('MULTIPLY',bw.outputs[0],2.6)))

if KN:h=g.math('SUBTRACT',h,g.math('MULTIPLY',sc,1.1))
tz=g.math('MAXIMUM',g.sph((0,e.y-.03,e.z-.02),.035,.2,(1,1,.7)),g.sph((0,e.y,e.z+.05),.05,.2));r=g.math('SUBTRACT',g.math('ADD',.40,g.math('MULTIPLY',g.noise(45,5),.22)),g.math('MULTIPLY',tz,.10))
body.data.materials.clear();body.data.materials.append(g.end(col,r,0.,g.bump(h,.62,.0014),Subsurface_Weight=.10,Subsurface_Radius=(1.,.32,.16),Subsurface_Scale=.0085,Specular_IOR_Level=.42))
# göz
def eye(q,irc):
    g=G('Goz');c=g.N.new('ShaderNodeVectorMath');c.operation='SUBTRACT';g.L.new(g.o,c.inputs[0]);c.inputs[1].default_value=tuple(q);s=g.N.new('ShaderNodeSeparateXYZ');g.L.new(c.outputs[0],s.inputs[0]);X,Z_=s.outputs[0],s.outputs[2]
    d=g.math('SQRT',g.math('ADD',g.math('MULTIPLY',X,X),g.math('MULTIPLY',Z_,Z_)));an=g.math('ARCTAN2',X,Z_);cb=g.N.new('ShaderNodeCombineXYZ');g.L.new(g.math('MULTIPLY',an,3.5),cb.inputs[0]);g.L.new(g.math('MULTIPLY',d,45.),cb.inputs[1]);f=g.noise(5,4,cb.outputs[0])
    ir=g.mix(lin(irc,.35),lin(irc,1.5),g.ramp(f,.3,.7));ir=g.mix(lin(0x5a4020),ir,g.ramp(d,.0022,.0036));ir=g.mix(ir,lin(irc,.12),g.ramp(d,.0046,.0057));ir=g.mix((.001,.001,.001,1),ir,g.ramp(d,.0018,.0021))
    vn=g.ramp(g.math('ABSOLUTE',g.math('SUBTRACT',g.noise(170,3,dist=1.5),.5)),0,.035,(1,1,1,1),(0,0,0,1));w=g.mix(lin(0xc3b8ac),lin(0xa8685c),g.ramp(d,.0065,.013));w=g.mix(w,lin(0x9a4038),g.math('MULTIPLY',g.math('MULTIPLY',vn,g.ramp(d,.006,.011)),.45))
    k=g.math('MULTIPLY',g.ramp(d,.0053,.0060,(1,1,1,1),(0,0,0,1)),g.math('LESS_THAN',s.outputs[1],0.));return prim('uv_sphere',tuple(q),(.0119,)*3,m=g.end(g.mix(w,ir,k),.12,0.,Coat_Weight=1.,Coat_Roughness=.03,Subsurface_Weight=.05),segments=48,ring_count=32)
for q in(e,er):eye(q,0x6b7a72 if KN else 0x5f7f8c)
C.view_layer.update();bv=BVHTree.FromObject(body,C.evaluated_depsgraph_get())
def onface(x,z):
    h=bv.ray_cast(V(x,-.6,z),V(0,1,0));return h[0],h[1]
R=random
br=[]
for s in(1,-1):
    for i in range(420 if KN else 300):
        t=R.random();th=.0055 if KN else .0036;w=th*(1-.3*abs(2*t-.7))*(1 if t<.65 else 1-(t-.65)/.42);x=s*(.0115+t*.045)+R.gauss(0,.0006);z=e.z+(.0165 if KN else .0205)+.0065*math.sin(min(1,t*1.15)*math.pi*.62)-.013*max(0,t-.7)+R.uniform(-1,1)*w+(.0008 if s>0 else 0)
        p,n=onface(x,z)
        if p is None:continue
        d=V(s*(.4+t*.9),0,.8-1.2*t+R.gauss(0,.22)).normalized();L=R.uniform(.005,.0105);br.append([tuple(p+n*.0001+(d*u+n*.16*u*(1.1-u))*L) for u in(0,.33,.66,1)])
KAS=hairmat('Kas',lin(0x20170f if KN else 0x20130d),.4);strands('Kaslar',br,.00011,KAS,.2)
ls=[]
for q,s in((e,1),(er,-1)):
    for up in(1,-1):
        N_=70 if up>0 else 42
        for i in range(N_):
            t=(i+R.uniform(-.4,.4))/(N_-1);x=q.x+(t-.5)*.0275;best=None
            for k in range(60):
                z=q.z+up*(.0145-k*.00025);p,n=onface(x,z)
                if p is None:continue
                if (p-q).length<.0141:break
                best=(p,n)
            if not best:continue
            p,n=best;o=V((t-.5)*.9+R.gauss(0,.1),-1,0).normalized();L=((.0058 if KN else .0072) if up>0 else .0036)*R.uniform(.7,1.15);ls.append([tuple(p+o*L*u+V(0,0,up)*L*(.75*u*u)*(1 if up>0 else .5)) for u in(0,.3,.6,.85,1)])
strands('Kirpik',ls,.00009,hairmat('Kir',(.012,.007,.005,1),.4),.1)
# saç
me=body.data;me.calc_loop_triangles();vc=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',vc);vc=vc.reshape(-1,3);ti=np.empty(len(me.loop_triangles)*3,'i');me.loop_triangles.foreach_get('vertices',ti);ti=ti.reshape(-1,3);TC=vc[ti];cen=TC.mean(1);nr=np.cross(TC[:,1]-TC[:,0],TC[:,2]-TC[:,0]);ar_=np.linalg.norm(nr,axis=1);nr/=ar_[:,None]+1e-12
def samp(n,mask):
    k=np.where(mask(cen))[0];w=ar_[k]/ar_[k].sum();c=np.random.choice(k,n,p=w);a=np.sqrt(np.random.rand(n,1));b=np.random.rand(n,1);p=TC[c,0]*(1-a)+TC[c,1]*a*(1-b)+TC[c,2]*a*b;return [(Vector(p[i]),Vector(nr[c[i]])) for i in range(n)]
def hl(P):
    f=(hy-P[:,1])/.1;a=np.abs(P[:,0])/.075;b0=.056 if KN else .051;j=np.array([MN.noise(Vector(q)*70) for q in P])*.004;rec=(.010*np.exp(-((a-.62)/.22)**2) if KN else 0)
    ln=np.where(f>.35,e.z+b0-.014*a*a+rec,e.z+b0-.014*a*a-(.35-f)*.078)+j
    ear=(np.abs(P[:,0])>.066)&(P[:,2]<e.z+.014)&(P[:,1]<hy+.016)&(P[:,1]>hy-.03);return (P[:,2]>np.maximum(ln,e.z-.088))&~ear
def hm(c):
    m=(c[:,2]>e.z-.09)&(np.abs(c[:,0])<.1);r=np.zeros(len(c),bool);r[m]=hl(c[m]);return r
HC=lin(0x1c140f) if KN else lin(0x1f120d)
if KN:
    cs=[];gr=[]
    for p,n in samp(15000,hm):
        back=V(p.x*1.2+.06,.9,-.55 if p.z<e.z+.06 else .10);L=R.uniform(.012,.021)*(1.35 if p.z>e.z+.075 else .8);d=(n*.75+back*.55+V(*(R.gauss(0,.13) for _ in range(3)))).normalized();q=[]
        for k in range(6):
            t=k/5;q.append(tuple(p+d*L*t+(back.normalized()*.5-n*.35)*L*t*t))
        (gr if R.random()<(.30 if abs(p.x)>.06 and p.z<e.z+.05 else .07) else cs).append(q)
    strands('Sac',cs,.00013,hairmat('SacM',HC,.35),.4);strands('Kir_sac',gr,.00013,hairmat('SacG',lin(0x6f6a64),.35),.4)
    lo=V(0,e.y-.02,e.z-.075)
    def bm_(c):
        z=c[:,2];x=np.abs(c[:,0]);m=(z<e.z-.045)&(z>e.z-.150)&(c[:,1]<hy+.022)&(x<.085);jaw=(z<e.z-.070-.0*x)|(x>.045);lip=(x<.027)&(np.abs(z-(e.z-.0745))<.0085);chk=(x<.052)&(z>e.z-.052)&(c[:,1]<e.y+.02);return m&jaw&~lip&~chk&(z<e.z-.050+.5*np.maximum(0,x-.05))
    cs=[];gr=[]
    for p,n in samp(7500,bm_):
        d=(n*.55+V(p.x*2.2,-.05,-1)+V(*(R.gauss(0,.22) for _ in range(3)))).normalized();L=R.uniform(.0035,.0085);q=[tuple(p+d*L*t-n*L*.25*t*t) for t in(0,.4,.75,1)];(gr if R.random()<.28 else cs).append(q)
    strands('Sakal',cs,.0001,hairmat('SakM',lin(0x20160f),.4),.4);strands('SakalKir',gr,.0001,hairmat('SakG',lin(0x77716a),.4),.4)
else:
    # sade: geriye toplanmış, ensede bağlı saç
    tie=V(0,hy+.108,e.z-.020);cs=[]
    for p,n in samp(15000,hm):
        c=V(0,hy+.012,e.z+.022);q=[p.copy()];d=(tie-p);d=(d-n*d.dot(n)).normalized();K=12;pp=p.copy();lf=.003+.013*R.random()**1.3;sg_=1 if p.x>.006 else -1;tie_=tie
        for k in range(1,K):
            t=k/(K-1);to=(tie+V(sg_*.050*math.sin(t*math.pi)*(1-t)*2.0+R.gauss(0,.004),0,-.030*math.sin(t*math.pi)*(1-t)*1.5+R.gauss(0,.004))-pp);st=to.length/(K-k);pp=pp+to.normalized()*st;h_,nn,_,ds=bv.find_nearest(pp)
            sd=(pp-h_).dot(nn);w_=(lf+.0045*MN.noise(V(p.x*55,p.y*22,p.z*55+t*1.2)))*min(1,t*4)*(1-.55*max(0,t-.6)/.4)
            if sd<w_ and t<.93:pp=h_+nn*w_
            q.append(pp.copy())
        cs.append([tuple(x) for x in q])
    strands('Sac',cs,.00014,hairmat('SacK',HC,.3),.8)
    tl=[]
    for i in range(5200):
        o=V(R.gauss(0,.0075),R.gauss(0,.0065),R.gauss(0,.0065));L=R.uniform(.26,.40);p=tie+o*.7;d=V(o.x*14,.95,-.10).normalized();q=[];ph=R.random()*.6
        for k in range(20):
            t=k/19;q.append(p.copy());d=(d+V(0,-.06,-.30)).normalized();p=p+d*L/19+V(math.sin(t*9+ph)*.0009,0,0);h_,nn,_,ds=bv.find_nearest(p);sd=(p-h_).dot(nn)
            if ds<.08 and sd<.010+abs(o.y):p=h_+nn*(.010+abs(o.y))
        tl.append([tuple(x) for x in q])
    strands('Kuyruk',tl,.00014,hairmat('SacK2',HC,.3),.25);LE=leather('Bag',0x3a2618);prim('torus',tie+V(0,.006,-.001),(.0125,.0125,.017),rot=(math.pi/2-.25,0,0),m=LE,major_radius=1,minor_radius=.28,major_segments=28)
    fl=[]
    for p,n in samp(420,lambda c:hm(c)&((c[:,1]<hy-.02)|(c[:,2]<e.z-.02))):
        d=(n*.7+V(p.x*4,.2,.3)+V(*(R.gauss(0,.4) for _ in range(3)))).normalized();L=R.uniform(.012,.075);fl.append([tuple(p+d*L*t+V(R.gauss(0,.001),.3*L*t*t,-.6*L*t*t)) for t in np.linspace(0,1,7)])
    strands('Ucusan',fl,.00009,hairmat('SacK3',HC,.35),.2)
# vücut kılı
cs=[]
def arms(c):
    x=np.abs(c[:,0]);return (x>.38)&(x<.68)&(c[:,2]>J['lowerarm_l'][0].z-.02)
for p,n in samp(3800 if KN else 700,arms):
    s=1 if p.x>0 else -1;d=(n*.45+V(s*.6,.4,-.3)+V(*(R.gauss(0,.2) for _ in range(3)))).normalized();L=R.uniform(.005,.013 if KN else .007);cs.append([tuple(p+d*L*t-n*L*.2*t*t) for t in(0,.5,1)])
if KN:
    for p,n in samp(2600,lambda c:(np.abs(c[:,0])<.13)&(c[:,1]<-.03)&(c[:,2]>nz-.27)&(c[:,2]<nz-.05)):
        if R.random()>math.exp(-(p.x/.075)**2):continue
        d=(n*.5+V(-p.x*2,0,-.5)+V(*(R.gauss(0,.4) for _ in range(3)))).normalized();L=R.uniform(.008,.020);cs.append([tuple(p+d*L*t+V(R.gauss(0,.0012),0,-L*.3*t*t)) for t in(0,.33,.66,1)])
    for p,n in samp(3200,lambda c:(c[:,2]<pz-.45)&(c[:,2]>.10)):
        d=(n*.45+V(0,0,-1)+V(*(R.gauss(0,.25) for _ in range(3)))).normalized();L=R.uniform(.006,.014);cs.append([tuple(p+d*L*t-n*L*.2*t*t) for t in(0,.5,1)])
strands('Kil',cs,.00006 if KN else .00004,hairmat('KilM',lin(0x4a3626 if KN else 0x8a6a50),.4),.2)
# düz keten iç giysi
FULL=body;body=hi(BASE,1);body.hide_render=True;exec(PLATE)
KET=cloth('Keten',0x9b8d76 if KN else 0xa39680,None,.25,None,1400);BG=leather('Ip',0x4a3a28)
bel=pz+.055
def paca(c):return True
sh=plate(['pelvis','spine_01','spine_02','thigh'],.011,KET,th=.0025,sm=9,name='Don',cuts=[(V(0,0,bel),V(0,-.05,-1))]+[ax('thigh_'+s,-3,.34 if KN else .26)[1] for s in 'lr']);P(sh)
def kir(o,am):
    u=o.modifiers.new('u','SUBSURF');u.levels=1;apply_mods(o)
    for v in o.data.vertices:
        c=v.co;n=v.normal;w=MN.noise(V(c.x*16,c.y*16,c.z*42))*.6+MN.noise(V(c.x*34+c.z*20,c.y*30,c.z*30+c.x*26))*.5;v.co=c+n*max(-.002,am*w)
    return o
kir(sh,.0052)
P(tube([ (lambda h:h[0]+V(math.cos(a),math.sin(a)*.8,0)*.0125)(bv.ray_cast(V(math.cos(a)*.6,.6*math.sin(a),bel-.008+.004*math.sin(a)),V(-math.cos(a),-math.sin(a),0))) for a in(i/48*6.283 for i in range(48))],.0036,BG,3,cyc=True))
if not KN:
    ty_=J['neck_01'][0]
    def ust(c):
        a=abs(c.x);d=math.hypot(c.x,c.y-ty_.y);f=c.y<ty_.y
        return c.z>bel+.075 and not(d<.078 and c.z>nz-.05) and not(f and a<.072 and c.z>nz-.088+.045*(a/.072)**2) and a<.140-.022*sst(nz-.14,nz-.05,c.z)
    q=P(plate(['spine_01','spine_02','spine_03','clavicle','neck_01','upperarm','pelvis'],.0085,KET,th=.0025,sm=9,name='Ust',keep=ust));kir(q,.0040);P(rim(q,.0030,KET))
body=FULL
studio(key=(1,.84,.66),rim=(1,.74,.5),cool=(.66,.8,.92),k=.44)
for l in S.objects:
    if l.type=='LIGHT':l.data.size*=1.5
S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.03;S.cycles.denoising_prefilter='ACCURATE'
print('üçgen',len(me.loop_triangles));bpy.ops.wm.save_as_mainfile(filepath=OUT+'t_'+WHO+'.blend')
