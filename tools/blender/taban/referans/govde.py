import sys
WHO=sys.argv[1]
exec(open(BU+'lib2.py').read())
KN=WHO=='sovalye';T='.target.gz';SK=os.path.join(os.environ['KM_CILT'],'')
def two(p,l,r):return [(p%'l'+T,l),(p%'r'+T,r)]
exec(open(BU+'oran.py').read())
body,ARM,J,EYES,B,remap=mh_build(**MHP);rig_curl(ARM,[body])
def ps(a):
    for s,x in(('l',1),('r',-1)):aim(a,'upperarm_'+s,(x,.0,-.02),90);aim(a,'lowerarm_'+s,(x,-.03,-.02),90);aim(a,'hand_'+s,(x,0,.17),60)
pose(ARM,body,J,ps)
# referans oranı: yükseklik ve kol boyu parça parça eşlenir (piksel → metre ölçüsüyle)
if KN:
    CX,CXB,GY,KP=341,1190,828,427.
    ZM=([0,.077,.523,.93,1.114,1.30,1.495,1.596,1.731,3],[0,.09,.595,.985,1.18,1.365,1.545,1.655,1.794,3.063]);XM=([0,.12,.213,.496,.767,.969,2],[0,.123,.208,.425,.605,.785,1.8]);HX,TX,TY=.95,1.07,1.05
else:
    CX,CXB,GY,KP=324,1167,862,469.
    ZM=([0,.07,.491,.841,1.0,1.18,1.367,1.455,1.598,3],[.022,.11,.565,.92,1.095,1.265,1.443,1.53,1.667,3.069]);XM=([0,.09,.16,.421,.652,.813,2],[0,.09,.152,.358,.515,.678,1.8]);HX,TX,TY=.94,1.,1.
def bur(c):
    z=float(np.interp(c.z,*ZM));x=math.copysign(float(np.interp(abs(c.x),*XM)),c.x);h=sst(ZM[0][7],ZM[0][7]+.07,c.z);t=sst(1.0,1.2,c.z)*(1-sst(ZM[0][7]-.05,ZM[0][7]+.02,c.z))*(1-sst(.16,.26,abs(c.x)));x-=math.copysign(min(abs(x),(.021 if KN else .015)*(1-sst(.45,.95,z))*sst(.03,.09,abs(x))),x);bl=math.exp(-((z-(1.20 if KN else 1.20))/(.13 if KN else .10))**2)*(1-sst(.2,.3,abs(x)));return V(x*(1+(HX-1)*h+(TX-1)*t-bl*(.19 if KN else .08)),c.y*(1+(TY-1)*t-bl*(.12 if KN else .06)),z)
def V(*a):return Vector(a)
for v in body.data.vertices:v.co=bur(v.co)
for b_ in J:J[b_]=(bur(J[b_][0]),bur(J[b_][1]))
EYES={q:bur(Vector(EYES[q])) for q in EYES}
# yüz ölçüsü: göz, kaş, ağız ve çene referanstan ölçülen yere çekilir
ES,EK=(1.10,.0) if KN else (1.24,.0026)
_e=(EYES['l'],EYES['r']);_ez=_e[0].z;_ey=_e[0].y
def yuzw(c):
    o=c.copy()
    if c.z<_ez-.16 or c.z>_ez+.09 or c.y>_ey+.06:return o
    for q,s_ in zip(_e,(1,-1)):
        w=1-sst(.017,.036,(c-q).length);o+=(c-q)*(ES-1)*w
        if w>0:
            r_=o-q;dx=r_.x*s_;r_.z=r_.z*(1-(.10 if KN else (.05 if r_.z>0 else .06))*w)+(.05 if KN else .11)*dx*w;L0=(c-q).length*(1+(ES-1)*w);rm=.0126*ES
            if (c-q).length<.0142 and r_.y<0:
                h2=r_.x**2+r_.z**2;r_.y=min(r_.y,-math.sqrt(max(1e-9,max(rm,min(L0,rm*1.06))**2-h2)))
            o=q+r_
        o+=V(s_*EK*w,0,0)
    dz=c.z-_ez;ax=abs(c.x)
    k=math.exp(-((dz-.021)/.0085)**2)*(1-sst(.040,.062,ax))*(.35+.65*sst(.004,.016,ax));o.z-=(.0045 if KN else .0040)*k;o.y-=(.0022 if KN else .0006)*k
    mz=-.0655 if KN else -.0615
    k=math.exp(-((dz-mz)/.013)**2)*(1-sst(.018,.042,ax));o.x+=c.x*(.04 if KN else .15)*k
    if not KN:o.z+=(dz-mz)*.14*k+.0016*k*sst(.012,.025,ax)
    k=sst(-.050,-.095,dz)*sst(-.15,-.125,dz);o.x*=1-(.03 if KN else .075)*k
    return o
for v in body.data.vertices:v.co=yuzw(v.co)
EYES={'l':_e[0]+V(EK,0,0),'r':_e[1]-V(EK,0,0)}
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
# yüzü kemikli yap: başta aynı büyütme, göz çevresi hariç
bm=bmesh.new();bm.from_mesh(body.data);bm.verts.ensure_lookup_table()
for _ in range(26):bmesh.ops.smooth_vert(bm,verts=bm.verts,factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
o2=[v.co.copy() for v in bm.verts];bm.free()
for v,b_ in zip(body.data.vertices,o2):
    if v.co.z>nz+.03:
        dq=min((v.co-e).length,(v.co-er).length);ear=1-sst(.060,.070,abs(v.co.x));mo=sst(.018,.034,(v.co-V(0,e.y-.02,e.z-.074)).length);dl=v.co-b_;v.co+=dl*(.16 if KN else .04)*sst(.024,.045,dq)*ear*mo
# küçük, gürültülü asimetri: hiçbir insan aynalanmış değildir
for v in body.data.vertices:
    k=sst(nz,nz+.08,v.co.z);n=MN.noise_vector(v.co*9+V(3.1,0,0));d=min((v.co-e).length,(v.co-er).length)
    v.co+=n*(.0011*k*sst(.018,.04,d)+.0012*(1-k))
BASE=body;body=hi(BASE,2);BASE.hide_render=True;body.name='Beden'
BV1=BVHTree.FromObject(BASE,C.evaluated_depsgraph_get())
def yz(x,dz):return BV1.ray_cast(V(x,-.6,e.z+dz),V(0,1,0))[0]
CZ=[]  # (noktalar, genişlik, derinlik)
CZ+=[([yz(.0062,.010),yz(.0066,.018),yz(.0056,.027)],.0021,.0009 if KN else .00012)]
if KN:CZ+=[([yz(-.0068,.011),yz(-.0072,.018),yz(-.0060,.025)],.0021,.0008),([yz(-.030,.040),yz(-.010,.0385),yz(.012,.039),yz(.030,.041)],.0022,.00035),([yz(.0185,-.036),yz(.0255,-.048),yz(.029,-.058)],.0026,.0006),([yz(-.0185,-.036),yz(-.0255,-.048),yz(-.029,-.058)],.0026,.0006)]
if KN:YARA=[[yz(.024,.043),yz(.0275,.030),yz(.0305,.0175)],[yz(.0375,-.017),yz(.0415,-.027),yz(.0465,-.036)]]
else:YARA=[[yz(.050,-.026),yz(.044,-.031)]]
for i_,y_ in enumerate(YARA):CZ.append((y_,.0021 if i_<2 and KN else .0016,.0007 if i_<2 and KN else .0003))
N_=len(body.data.vertices);co=np.empty(N_*3,'f');no=np.empty(N_*3,'f');body.data.vertices.foreach_get('co',co);body.data.vertices.foreach_get('normal',no);co=co.reshape(-1,3);no=no.reshape(-1,3);D_=np.zeros(N_,'f')
def segd(p,pts):
    d=np.full(len(p),9.,'f')
    for a,b in zip(pts,pts[1:]):
        a=np.array(a);b=np.array(b);ab=b-a;t=np.clip(((p-a)@ab)/(ab@ab),0,1);d=np.minimum(d,np.linalg.norm(p-a-t[:,None]*ab,axis=1))
    return d
hd=np.where(co[:,2]>nz)[0]
for pts,w,dp in CZ:
    d=segd(co[hd],pts)/w;D_[hd]+=-dp*np.exp(-d*d)+dp*.38*np.exp(-((d-1.7)/.7)**2)
co=co+no*D_[:,None];body.data.vertices.foreach_set('co',co.ravel());body.data.update()
BV0=BVHTree.FromObject(body,C.evaluated_depsgraph_get())
_c=np.empty(N_*3,'f');body.data.vertices.foreach_get('co',_c);_c=_c.reshape(-1,3);rim=np.zeros(N_,'f')
for q,s_ in((e,1),(er,-1)):
    r_=_c-np.array(tuple(q),'f');dd=np.linalg.norm(r_,axis=1)/(.0123*ES);ust=np.clip((r_[:,2]+.13*0+.002)/.004,0,1);dis_=np.clip(r_[:,0]*s_/.012+.75,0,1)
    k=np.clip((1.16-dd)/.07,0,1)*(r_[:,1]<-.002)*(.35+.65*ust)*(.45+.55*dis_);rim=np.maximum(rim,k.astype('f'))
_a=body.data.attributes.new('rim','FLOAT','POINT');_a.data.foreach_set('value',rim)
g=G('Ten')
def attr(n):
    a=g.N.new('ShaderNodeAttribute');a.attribute_name=n;return a.outputs['Fac']
def rgb(p):
    t=g.N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(p,check_existing=True);u=g.N.new('ShaderNodeUVMap');u.uv_map='UVMap';g.L.new(u.outputs[0],t.inputs[0]);return t.outputs[0]
A,Y=rgb(tx),rgb(ty);col=g.mix(A,Y,AGE);bc=g.N.new('ShaderNodeBrightContrast');bc.inputs['Contrast'].default_value=.12 if KN else .16;bc.inputs['Bright'].default_value=-.02;g.L.new(col,bc.inputs[0]);col=bc.outputs[0]
bw=g.N.new('ShaderNodeRGBToBW');g.L.new(col,bw.inputs[0])
hs=g.N.new('ShaderNodeHueSaturation');hs.inputs['Saturation'].default_value=.80 if KN else .82;hs.inputs['Value'].default_value=.44 if KN else .54;g.L.new(col,hs.inputs['Color']);col=g.mix(hs.outputs[0],(1.,.83,.71,1),.75,'MULTIPLY')
col=g.mix(col,(.62,.22,.17,1),g.math('MULTIPLY',g.ramp(g.noise(13,5,rough=.65),.48,.75),.13));col=g.mix(col,(.34,.34,.42,1),g.math('MULTIPLY',g.ramp(g.noise(6,4),.5,.75),.07))
fk=g.ramp(g.noise(330,2,rough=.6),.70,.76);reg=g.math('MAXIMUM',g.sph((0,e.y,e.z-.03),.10,.3),g.math('MULTIPLY',g.ramp(g.noise(3,2),.45,.6),.6));col=g.mix(col,(.22,.09,.045,1),g.math('MULTIPLY',g.math('MULTIPLY',fk,reg),.30))
sc=None
for y_ in YARA:
    for a_,b_ in zip(y_,y_[1:]):
        for i in range(7):
            m_=g.sph(tuple(a_.lerp(b_,i/6)),.0040,.1);sc=m_ if sc is None else g.math('MAXIMUM',sc,m_)
col=g.mix(col,(.40,.16,.13,1),g.math('MULTIPLY',sc,.34 if KN else .15));col=g.mix(col,(.62,.40,.32,1),g.math('MULTIPLY',g.ramp(sc,.62,.95),.55))
# güneş-rüzgâr yanığı, is, göz çukuru
for sg in(1,-1):col=g.mix(col,(.16,.075,.055,1),g.math('MULTIPLY',g.sph((sg*.052,e.y+.015,e.z-.056),.030,.1,(1.,.5,1.25)),.42 if KN else .36))
for sg in(1,-1):
    col=g.mix(col,(.42,.13,.09,1),g.math('MULTIPLY',g.sph((sg*.047,e.y+.008,e.z-.028),.032,.1),.22 if KN else .26))
    for q_ in(e,er):pass
    q_=e if sg>0 else er;col=g.mix(col,(.10,.05,.045,1) if KN else (.035,.022,.030,1),g.math('MULTIPLY',g.sph((q_.x+(0 if KN else sg*.004),q_.y-.010,q_.z+(.003 if KN else .0045)),.024,.15,(.85,.4,1.45)),.26 if KN else .62))
if not KN:
    for sg,q_ in((1,e),(-1,er)):
        for kx,kz,rr,kk in((.012,.0058,.0062,.8),(.017,.0062,.0052,.8),(.0215,.0085,.0040,.75),(.0045,.0068,.0060,.6),(-.004,.0062,.0052,.5),(.010,-.0068,.0056,.45),(.003,-.0074,.0052,.35)):col=g.mix(col,(.018,.012,.013,1),g.math('MULTIPLY',g.sph((q_.x+sg*kx*ES,q_.y-.012,q_.z+kz*ES),rr*1.12,.1,(.7,.3,1.25)),kk))
col=g.mix(col,(.030,.016,.014,1) if KN else (.010,.007,.008,1),g.math('MULTIPLY',attr('rim'),.55 if KN else .96))
lp=g.ramp(g.img(MD+'/textures/mpfb_lips.jpg'),.1,.7);col=g.mix(col,(.30,.115,.09,1) if KN else (.24,.075,.060,1),g.math('MULTIPLY',lp,.22 if KN else .60))
col=g.mix(col,(.016,.011,.010,1),g.math('MULTIPLY',attr('sacd'),.86));col=g.mix(col,(.075,.055,.052,1),g.math('MULTIPLY',attr('sakd'),.42))
isn=g.math('MULTIPLY',g.ramp(g.noise(38,7,rough=.72),.50,.66),g.math('MAXIMUM',g.sph((.052,e.y+.02,e.z-.045),.042,.2),g.math('MAXIMUM',g.sph((-.056,e.y+.02,e.z-.028),.036,.2),g.sph((.012,e.y,e.z+.050),.030,.2))));col=g.mix(col,(.035,.028,.026,1),g.math('MULTIPLY',isn,.26 if KN else .07))
po=g.N.new('ShaderNodeTexVoronoi');po.inputs['Scale'].default_value=950;g.L.new(g.o,po.inputs['Vector']);p2=g.ramp(po.outputs[0],0,.5)
h=g.math('ADD',g.math('MULTIPLY',p2,.35),g.math('ADD',g.math('MULTIPLY',g.noise(240,4),.45),g.math('MULTIPLY',bw.outputs[0],2.6)))


tz=g.math('MAXIMUM',g.sph((0,e.y-.03,e.z-.02),.035,.2,(1,1,.7)),g.sph((0,e.y,e.z+.05),.05,.2));r=g.math('SUBTRACT',g.math('ADD',.50 if KN else .46,g.math('MULTIPLY',g.noise(45,5),.22)),g.math('MULTIPLY',tz,.10))
body.data.materials.clear();body.data.materials.append(g.end(col,r,0.,g.bump(h,.50 if KN else .34,.0012),Subsurface_Weight=.10,Subsurface_Radius=(1.,.32,.16),Subsurface_Scale=.0085,Specular_IOR_Level=.34,Coat_Weight=g.math('MULTIPLY',lp,0. if KN else .35),Coat_Roughness=.18))
# göz
GZ=(-.0008,-.0012)
def eye(q,irc):
    g=G('Goz');c=g.N.new('ShaderNodeVectorMath');c.operation='SUBTRACT';g.L.new(g.o,c.inputs[0]);c.inputs[1].default_value=(q.x+GZ[0],q.y,q.z+GZ[1]);s=g.N.new('ShaderNodeSeparateXYZ');g.L.new(c.outputs[0],s.inputs[0]);X,Z_=s.outputs[0],s.outputs[2]
    d=g.math('MULTIPLY',g.math('SQRT',g.math('ADD',g.math('MULTIPLY',X,X),g.math('MULTIPLY',Z_,Z_))),(.90 if KN else .80)/ES);an=g.math('ARCTAN2',X,Z_);cb=g.N.new('ShaderNodeCombineXYZ');g.L.new(g.math('MULTIPLY',an,3.5),cb.inputs[0]);g.L.new(g.math('MULTIPLY',d,45.),cb.inputs[1]);f=g.noise(5,4,cb.outputs[0])
    ir=g.mix(lin(irc,.35),lin(irc,1.5),g.ramp(f,.3,.7));ir=g.mix(lin(0x5a4020),ir,g.ramp(d,.0022,.0036));ir=g.mix(ir,lin(irc,.05),g.ramp(d,.0046,.0057));ir=g.mix((.001,.001,.001,1),ir,g.ramp(d,.0020,.0024))
    vn=g.ramp(g.math('ABSOLUTE',g.math('SUBTRACT',g.noise(170,3,dist=1.5),.5)),0,.035,(1,1,1,1),(0,0,0,1));w=g.mix(lin(0xc3b8ac),lin(0xa8685c),g.ramp(d,.0065,.013));w=g.mix(w,lin(0x9a4038),g.math('MULTIPLY',g.math('MULTIPLY',vn,g.ramp(d,.006,.011)),.45))
    k=g.math('MULTIPLY',g.ramp(d,.0053,.0060,(1,1,1,1),(0,0,0,1)),g.math('LESS_THAN',s.outputs[1],0.));return prim('uv_sphere',tuple(q),(.0123*ES,)*3,m=g.end(g.mix(w,ir,k),.12,0.,Coat_Weight=1.,Coat_Roughness=.03,Subsurface_Weight=.05),segments=48,ring_count=32)
for q in(e,er):eye(q,0x5a4632 if KN else 0x86887e)
C.view_layer.update();bv=BVHTree.FromObject(body,C.evaluated_depsgraph_get())
def onface(x,z):
    h=bv.ray_cast(V(x,-.6,z),V(0,1,0));return h[0],h[1]
R=random
br=[]
for s in(1,-1):
    for i in range(1000 if KN else 900):
        t=R.random();th=.0038 if KN else .0036;w=th*(1-.35*max(0,.18-t)/.18)*(1 if t<.55 else max(.12,1-(t-.55)/.5));x=s*((.0100 if KN else .0095)+t*(.043 if KN else .044))+R.gauss(0,.0005)
        z=e.z+(.0092+.0058*sst(0,.60,t)-.0062*sst(.62,1,t) if KN else .0136+.0076*sst(0,.74,t)-.0062*sst(.74,1,t))+R.uniform(-1,1)*w
        p,n=onface(x,z)
        if p is None:continue
        if KN and s>0 and abs(p.x-.0290)<.0013:continue
        d=V(s*(.45+t*.9),0,.75-1.15*t+R.gauss(0,.2)).normalized();L=R.uniform(.005,.0092)*(1 if KN else .85);br.append([tuple(p+n*.0001+(d*u+n*.16*u*(1.1-u))*L) for u in(0,.33,.66,1)])
KAS=hairmat('Kas',lin(0x120c08 if KN else 0x0c0908),.4);strands('Kaslar',br,.00012,KAS,.2)
ls=[]
for q,s in((e,1),(er,-1)):
    for up in(1,-1):
        N_=(70 if KN else 120) if up>0 else (40 if KN else 60)
        for i in range(N_):
            t=(i+R.uniform(-.4,.4))/(N_-1);inn=t if s>0 else 1-t
            if inn<.20:continue
            x=q.x+(t-.5)*.0275*ES;best=None
            for k in range(80):
                z=q.z+up*(.0145*ES-k*.00025);p,n=onface(x,z)
                if p is None:continue
                if (p-q).length<.0145*ES:break
                best=(p,n)
            if not best:continue
            p,n=best;o=V((t-.5)*.9+R.gauss(0,.1),-1,0).normalized();L=((.0062 if KN else .0066+.0052*inn) if up>0 else (.0034 if KN else .0042))*R.uniform(.7,1.15);ls.append([tuple(p+o*L*u+V(0,0,up)*L*(.75*u*u)*(1 if up>0 else .5)) for u in(0,.3,.6,.85,1)])
strands('Kirpik',ls,.00009 if KN else .00013,hairmat('Kir',(.012,.007,.005,1),.4),.1)
