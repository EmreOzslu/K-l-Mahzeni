DKo=deri('KoyuC',0x2e211a,.5);SD=deri('Siyah',0x2a2624,.45,.55,.50);SDo=deri('Pantol',0x2b2420,.42,.5,.54);KH=deri('Kemer',0x3f2a1f,.55,.7);CZ=deri('Bot',0x2a211d,.5,.8,.48);IP=kumas('Iplik',0x8a7658,weave=900);LAC=kumas('Lacivert',0x2c303c,0x3b332e,weave=480,z0=.44,ton=1.5);LAC2=kumas('LacKol',0x272b37,weave=480,ton=1.5);TEAL=kumas('Teal',0x475a5e,0x453f36,weave=430,z0=.33,ton=1.4);GUM=celik('GumusK',0xa8a49a,.30,.10,.6);SM=kumas('Simsek',0xc8b795,weave=1200,ton=1.4);ELD=deri('Eldiven',0x1f1b1a,.35);KEN=deri('Kenar',0x5a4a3a,.7,.3)
nk=J['neck_01'][0]
# --- lacivert gömlek
gm=P(plate(['pelvis','spine_01','spine_02','spine_03','clavicle','neck_01','upperarm','lowerarm'],.0075,LAC2,th=.0025,sm=8,name='Gomlek',cuts=[(V(0,0,1.05),V(0,0,1)),(V(0,0,1.535),V(0,0,-1))]+[ax('lowerarm_'+s,-3,.55)[1]+(.25,) for s in 'lr']))
H0=bvh(gm)
hdis(gm,lambda c,n:(.0055*nz3(V(c.x*22+c.z*16,c.y*14,c.z*14),1)+.0030*nz3(V(c.x*44-c.y*20,c.y*26,c.z*30),1))*sst(.14,.20,abs(c.x)),2)
Hs=H0
# --- deri korse
kr=P(plate(['pelvis','spine_01','spine_02','spine_03','clavicle','upperarm'],.0125,SD,th=.0035,sm=12,name='Korse',keep=lambda c:abs(c.x)<.155 and c.z<1.392-.35*max(0,.055-abs(c.x))+(-.35*max(0,abs(c.x)-.10)),cuts=[(V(0,0,1.115),V(0,0,1))]))
_h=plate(['pelvis','spine_01','spine_02','spine_03','clavicle','upperarm'],.0158,SD,th=.0004,sm=12,name='Kalip',cuts=[(V(0,0,1.03),V(0,0,1))]);Hk=bvh(_h);bpy.data.objects.remove(_h);P(rim(kr,.0022,KEN));hdis(kr,lambda c,n:.0016*nz3(V(c.x*18,c.y*18,c.z*40),1)*(1-sst(1.24,1.32,c.z))+.0008*nz3(c,60),1)
def fk(L,view='f'):return pis(L,Hk,view)
for L in([(310,215),(309,250),(312,300)],[(338,215),(339,250),(336,300)],[(291,228),(289,250),(292,300)],[(357,228),(359,250),(356,300)],[(293,226),(302,212),(312,206)],[(355,226),(346,212),(336,206)]):
    q=[p+Hk.find_nearest(p)[1]*.0042 for p in ornek(fk(L),.004)];P(tube(q,.0011,SD,2));dikis([p+V(.0032,-.0002,0) for p in q],IP)
def sar(L,w,off,arka=None):
    P0=fk(L)+(fk(arka,'b') if arka else []);return serit(P0,w,.0045,SD,Hk,off,dik=IP,n=12,sm=10,kiv=.002)
sar([(287,192),(306,214),(334,243),(356,258),(375,270)],.044,.003,[(1118,280),(1150,296),(1190,306)])
sar([(284,262),(303,280),(326,300)],.036,.002);sar([(374,300),(355,280),(362,272)],.030,.0015) if 0 else None
sar([(366,268),(345,283),(318,300),(292,318)],.042,.0075)
sar([(368,190),(350,206),(322,228),(296,250),(274,268)],.052,.0125,[(1214,282),(1180,300),(1150,306)][:2])
for L in([(1120,236),(1160,262),(1214,292)],[(1214,236),(1172,262),(1120,292)]):serit(fk(L,'b'),.040,.0045,SD,Hk,.0055 if L[0][0]<1200 else .0105,dik=IP,sm=8)
# --- şimşek işleme üreteci
def simsek(f,a,b,rn,r=.0017,dal=2,H=None,yay=.16,kv=7):
    """f(s,t)->3B; a→b kırık çizgi, dallanır"""
    a=np.array(a,'f');b=np.array(b,'f');d=b-a;L=np.linalg.norm(d);dk=np.array([-d[1],d[0]])/max(L,1e-6);T=[0]+sorted(rn.uniform(.06,.94) for _ in range(kv))+[1];Q=[a+d*t+dk*L*rn.uniform(-yay,yay)*(0<t<1)*(.6 if i%2 else -.6 if rn.random()<.7 else .4) for i,t in enumerate(T)];pts=[]
    for p,q in zip(Q,Q[1:]):
        for t in np.linspace(0,1,7)[:-1]:pts.append(f(*(p+(q-p)*t)))
    pts.append(f(*Q[-1]));pts=[p for p in pts if p is not None]
    if len(pts)<4:return
    P(tube(smo(ornek(pts,.004),1),r,SM,2,taper=lambda u:1-.72*u,name='Simsek'))
    if dal>0:
        for i in range(1,len(Q)-1):
            if rn.random()<.62:
                sg=1 if rn.random()<.5 else -1;an=sg*rn.uniform(.5,.95);dd=np.array([d[0]*math.cos(an)-d[1]*math.sin(an),d[0]*math.sin(an)+d[1]*math.cos(an)])*rn.uniform(.16,.36);simsek(f,Q[i],Q[i]+dd,rn,r*.72,dal-1,H,yay,3)
def yk(H,view,sx=1.,off=.0012):
    def f(px,py):
        x,z=pw(px,py,view);s=-1 if view=='f' else 1;h=H.ray_cast(V(x,s*.9,z),V(0,-s,0));return h[0]+h[1]*off if h[0] else None
    return f
Hg=bvh(gm)
for i,(a,b,v) in enumerate([((240,170),(160,177),'f'),((236,172),(196,180),'f'),((410,170),(489,177),'f'),((414,172),(452,181),'f'),((1080,170),(1000,178),'b'),((1254,170),(1334,178),'b'),((1140,190),(1108,236),'b'),((1192,190),(1222,238),'b'),((1130,205),(1112,240),'b'),((1204,205),(1218,240),'b')]):simsek(yk(Hg if i<6 else bvh(kr) if i==6 else HKR,v,off=.0012),a,b,random.Random(i+3),.0017,1) if i<7 or not globals().update(HKR=globals().get('HKR') or bvh(kr)) else None
# --- pantolon
pt=P(plate(['pelvis','thigh','calf'],.0062,SDo,th=.0022,sm=7,name='Pantol',cuts=[(V(0,0,1.13),V(0,0,-1)),(V(0,0,.38),V(0,0,1))]));Hp=bvh(pt)
hdis(pt,lambda c,n:.0062*nz3(V(c.x*9,c.y*9,c.z*30),1)*(math.exp(-((c.z-.53)/.10)**2)+.55*math.exp(-((c.z-.90)/.06)**2)+.12)+.0028*nz3(V(c.x*24+c.z*12,c.y*20,c.z*36),1),2)
for L in([(324,372),(324,398),(324,425)],[(284,455),(298,490),(311,530)],[(366,455),(352,490),(339,530)],[(268,470),(276,540),(281,600)],[(380,470),(373,540),(368,600)],[(262,585),(276,592),(292,586)],[(386,585),(372,592),(356,586)]):
    q=[p+Hp.find_nearest(p)[1]*.0034 for p in ornek(pis(L,Hp),.005)];P(tube(q,.0012,SDo,2));dikis([p+V(.0032,-.0002,0) for p in q],IP);dikis([p+V(-.0032,-.0002,0) for p in q],IP)
def eks(b,z):
    h,t=J[b];u=(h.z-z)/(h.z-t.z);return h+(t-h)*u
# --- çizmeler: bağcık, üst toka, topuk
for s in 'lr':
    sg=1 if s=='l' else -1;b=P(plate(['calf_'+s,'foot_'+s,'ball_'+s],.0105,CZ,th=.0035,sm=14,name='Bot',cuts=[(V(0,0,.475),V(0,0,-1))]));fy=J['foot_'+s][0].y
    b=botkur(b,s,CZ);ym=min(v.co.y for v in b.data.vertices if v.co.z<.06);bm=bmesh.new();bm.from_mesh(b.data)
    for v in bm.verts:
        c=v.co;k=1-sst(ym+.02,ym+.12,c.y);bx=J['ball_'+s][0].x
        if c.z<.11 and c.y<fy+.01:c.z=max(c.z,.022)*(1+.22*k*sst(.02,.05,c.z));c.y-=.016*k*max(0,1-abs(c.x-bx)/.055)
        c.z+=.026*sst(ym+.09,ym+.17,c.y)*(1-sst(.05,.13,c.z))
    bm.to_mesh(b.data);bm.free();HB=bvh(b)
    q=[v.co.copy() for v in b.data.vertices if v.co.z<.062 or(v.co.z<.075 and v.co.y>fy-.02)];cx_=sum(p.x for p in q)/len(q);cy_=(min(p.y for p in q)+max(p.y for p in q))/2;ang=[]
    for i in range(80):
        a=i/80*6.283;d=V(math.cos(a),math.sin(a),0);best=max(((p.x-cx_)*d.x+(p.y-cy_)*d.y for p in q if abs((p.x-cx_)*d.y-(p.y-cy_)*d.x)<.012),default=.04);ang.append(V(cx_,cy_,0)+d*(best+.0035))
    ang=smo(ang,3,True);zt=lambda y:.022+.026*sst(ym+.09,ym+.17,y);n_=80
    def kat(rg,zu,zl,sc=1.):
        top=[V(p.x,p.y,zu(p.y)) for p in rg];cc=sum(rg,Vector())/len(rg);bot=[V(cc.x+(p.x-cc.x)*sc,cc.y+(p.y-cc.y)*sc,zl(p.y)) for p in rg];n=len(rg);bm=bmesh.new();vt=[bm.verts.new(p) for p in top];vb=[bm.verts.new(p) for p in bot]
        for i in range(n):bm.faces.new((vb[i],vb[(i+1)%n],vt[(i+1)%n],vt[i]))
        ct=bm.verts.new(V(cc.x,cc.y,zu(cc.y)));cb=bm.verts.new(V(cc.x,cc.y,zl(cc.y)))
        for i in range(n):bm.faces.new((vt[i],vt[(i+1)%n],ct));bm.faces.new((vb[(i+1)%n],vb[i],cb))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new('Taban');bm.to_mesh(me);bm.free();o=link(bpy.data.objects.new('Taban',me));me.materials.append(ELD);w=o.modifiers.new('b','BEVEL');w.width=.002;w.segments=3;w.limit_method='ANGLE';apply_mods(o);P(smooth(o))
    kat(ang,lambda y:zt(y)+.004,lambda y:max(0,zt(y)-.022) if y<ym+.10 else zt(y)-.012)
    tk=[p for p in ang if p.y>fy-.022]
    tk=ornek(tk+[V(tk[-1].x*.5+tk[0].x*.5,min(p.y for p in tk)-.004,0)],.005,True);kat(tk,lambda y:zt(y)-.008,lambda y:0,.90)
    dikis([V(p.x,p.y,zt(p.y)+.0045) for p in ang],IP,True)
    hdis(b,lambda c,n:.0058*nz3(V(c.x*7,c.y*7,c.z*32),1)*(math.exp(-((c.z-.15)/.055)**2)+.35)*sst(.07,.12,c.z)+.0025*nz3(V(c.x*26,c.y*26+c.z*12,c.z*30),1)*sst(.05,.12,c.z),0);HB=bvh(b)
    # dil ve bağcık
    zs=np.linspace(.405,.105,13);orta=[]
    for z in zs:
        c=eks('calf_'+s,z) if z>.13 else V(J['foot_'+s][0].x,fy-.02,z);h=HB.ray_cast(V(c.x+sg*.002,-.5,z),V(0,1,0));orta.append((h[0],h[1]))
    def yan(i,q,u=.017,o_=.004):
        p,n=orta[i];h=HB.ray_cast(V(p.x+q*u,-.5,p.z),V(0,1,0));return h[0]+h[1]*o_
    serit([p for p,n in orta],.020,.002,ELD,HB,.0006,sm=3)
    for q in(1,-1):
        L=[yan(i,q,.0175,0) for i in range(len(zs))];serit(L,.013,.003,CZ,HB,.001,sm=3,dik=IP)
        for i in range(len(zs)):
            p=yan(i,q,.0165,.0052);nn=HB.find_nearest(p)[1];P(prim('torus',p,(.0030,.0030,.0030),rot=nn.to_track_quat('Z','Y').to_euler(),m=GUM,major_radius=1,minor_radius=.32,major_segments=18,minor_segments=8))
    LB=kumas('Bagcik',0x7a6a52,weave=1500) if s=='l' else bpy.data.materials['Bagcik']
    for i in range(len(zs)-1):
        for q in(1,-1):a=yan(i,q,.0165,.0062);b2=yan(i+1,-q,.0165,.0062);m_=(a+b2)/2+orta[i][1]*(.0035 if q>0 else .0015);P(tube([a,m_,b2],.00125,LB,3))
    for q in(1,-1):
        a=yan(0,q,.004,.007);P(tube([a,a+V(q*.012,-.007,.006),a+V(q*.021,-.006,-.004),a+V(q*.010,-.006,-.007),a],.0012,LB,4));P(tube([a,a+V(q*.008,-.006,-.012),a+V(q*.013,-.004,-.034)],.0012,LB,3))
    # üst manşet ve toka
    c=eks('calf_'+s,.462);A=halka(HB,eks('calf_'+s,.458),V(0,0,1),.13,80);serit(A,.034,.004,CZ,HB,.003,True,sm=5,n=10,dik=IP);A=halka(HB,eks('calf_'+s,.437),V(0,0,1),.13,80);o,F=serit(A,.026,.0045,KH,HB,.0075,True,sm=5,dik=IP);i=min(range(len(F)),key=lambda i:abs(F[i][0].x-(eks('calf_'+s,.437).x+.004))+(9 if F[i][0].y>eks('calf_'+s,.437).y else 0));toka(*F[i],.034,.036,GUM,.0030);percin([(F[(i+k)%len(F)][0],F[(i+k)%len(F)][1]) for k in(9,12,15,-9)],GUM,.0022)
    # diz arkası kayışı yok; bilek kırışığı yeter
# --- kolluk: spiral deri sargı, eldiven
for s in 'lr':
    sg=1 if s=='l' else -1;h,t=J['lowerarm_'+s];dr=(t-h).normalized();L=(t-h).length;w0=J['hand_'+s][0]
    ko=P(plate(['lowerarm_'+s,'hand_'+s,'upperarm_'+s],.0125,SD,th=.0035,sm=12,name='Kolluk',cuts=[ax('lowerarm_'+s,.06,9)[0],ax('lowerarm_'+s,-3,.93)[1]]));P(rim(ko,.0022,KEN));HK=bvh(ko);hdis(ko,lambda c,n:.0024*nz3(c,24)+.0014*nz3(c,55),1)
    for k,q in enumerate(np.linspace(.13,.90,8)):
        c=h+dr*L*q;A=halka(HK,c,(dr+V(0,.10*sg,(.42 if k%2 else -.30))).normalized(),.3,80);serit(A,.024-.0006*k,.0035,SD,HK,.0015+.0035*(k%2),True,sm=4,dik=IP,n=10)
    for q in(.10,.50):
        c=h+dr*L*q;A=halka(HK,c,dr,.3,80);o,F=serit(A,.017,.004,KH,HK,.007,True,sm=4);i=min(range(len(F)),key=lambda i:(F[i][0]-(c+V(0,-.09,.02))).length);toka(*F[i],.022,.026,GUM,.0021)
    el=P(plate(['hand_'+s,'lowerarm_'+s,'thumb_01_'+s,'index_01_'+s,'middle_01_'+s,'ring_01_'+s,'pinky_01_'+s],.0036,ELD,th=.0016,sm=3,name='Eldiven',cuts=[ax('lowerarm_'+s,.86,9)[0]]));P(rim(el,.0014,ELD));HE=bvh(el)
    for q in(.08,.22,.36):
        c=w0+(J['middle_01_'+s][0]-w0)*q;A=halka(HE,c,V(sg,.18 if q>.1 else -.1,.1),.2,60);serit(A,.012,.0022,SD,HE,.0016,True,sm=3)
# --- kemerler: önde aşağı kıvrılan iki ince kemer
def halka2(H,zf,cy,R=.5,st=160):
    Q=[]
    for i in range(st):
        a=i/st*6.283;d=V(math.sin(a),-math.cos(a),0);h=H.ray_cast(V(0,cy,zf(a))+d*R,-d)
        if h[0]:Q.append(h[0])
    return Q
wz=1.142;RB=halka(Hk,V(0,0,1.15),V(0,0,1),.5,180);cy0=sum(p.y for p in RB)/len(RB)
def bel_r(a):
    d=V(math.sin(a),-math.cos(a),0);h=Hs.ray_cast(V(0,cy0,wz)+d*.6,-d);return (h[0]-V(0,cy0,wz)).length if h[0] else .15
RT=[bel_r(i/180*6.283) for i in range(180)];RT=np.array([sum(RT[(i+k)%180] for k in range(-5,6))/11 for i in range(180)])
def _kr(a,z):
    d=V(math.sin(a),-math.cos(a),0);m=0
    for H in(Hs,Hp):
        h=H.ray_cast(V(0,cy0+.02,z)+d*.6,-d,.6)
        if h[0]:m=max(m,(h[0]-V(0,cy0,z)).length)
    return m
KT=np.array([[_kr(i/90*6.283,wz+.01-j*.02) for i in range(90)] for j in range(24)])
for _ in range(3):KT=np.maximum(KT,(np.roll(KT,1,1)+np.roll(KT,-1,1)+2*KT)/4)
KT[:,:]*=1
def kal(a,q):
    if q>.44:return 0
    i=(a/6.283*90)%90;j=min(22.99,q/.02);i0,j0=int(i),int(j);f,g_=i-i0,j-j0;A_=KT[j0][i0%90]*(1-f)+KT[j0][(i0+1)%90]*f;B__=KT[j0+1][i0%90]*(1-f)+KT[j0+1][(i0+1)%90]*f;v=A_*(1-g_)+B__*g_
    return v*(1 if q<.22 else 1-sst(.22,.44,q)) if abs(math.cos(a))<2 and math.cos(a)<.35 else 0
def etek(a,v,L,off,dal=0.):
    i=(a/6.283*180)%180;r0=RT[int(i)%180]*(1-i%1)+RT[(int(i)+1)%180]*(i%1);q=L*v;t=min(1.15,q/.60);d=V(math.sin(a),-math.cos(a),0);re=1/math.sqrt((d.x/.272)**2+(d.y/.185)**2);r=max(r0+off+(re-r0)*t**.78,kal(a,q)+off+.004)+dal*min(1,t*1.4)*(math.sin(a*11+1.5*math.sin(a*3+1))+.45*math.sin(a*23+2));return V(0,cy0+.030*t,wz+.01-q)+d*r
pi=math.pi
def panel(a0f,a1f,Lf,m,off,Lm,seed=0,dal=.010,am=.02,nx=260,ny=300,kn=True):
    f=lambda u,v:etek(a0f(v)+(a1f(v)-a0f(v))*u,v,Lm,off,dal);o=grid(nx,ny,f,m,'Etek');yirtik(o,lambda u:Lf(u)/Lm,seed,34,am);bm=bmesh.new();bm.from_mesh(o.data);bm.normal_update()
    if sum(q.normal.dot(q.calc_center_median()-V(0,cy0,q.calc_center_median().z)) for q in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces)
    for v in bm.verts:v.co+=v.normal*(.0045*nz3(V(v.co.x*9,v.co.y*9,v.co.z*4),1)+.0022*nz3(V(v.co.x*24,v.co.y*24,v.co.z*12),1))
    bm.to_mesh(o.data);bm.free();P_(temiz(o,.0024,m));
    if kn:
        for uu in(.012,):dikis([f(uu,v)+(f(uu,v)-V(0,cy0,f(uu,v).z)).normalized()*.005 for v in np.linspace(.02,min(.95,Lf(0)/Lm-.05),140)],IP)
    return f,o
def dis(u,n,k=1.):
    q=(u*n)%1;return k*(abs(q-.5)*2)
LA=[]
for q in(1,-1):
    a_in=lambda v,q=q:q*(.05+1.30*(v*.72/.66)**1.05*.66/.72)
    f,o=panel(a_in,lambda v,q=q:q*1.78,lambda u:.63-.10*sst(.0,.45,u)-.03*dis(u,3)+.10*sst(.6,1,u),LAC,.010,.72,seed=q*3+4);LA.append(o)
    f2,o=panel(lambda v,q=q:q*1.70,lambda v,q=q:q*(pi-.02-.10*v),lambda u:.80-.13*dis(u+.02,2.0)+.03*sst(.4,.8,u),LAC,.006,.86,seed=q*7+20);LA.append(o)
    panel(lambda v,q=q:q*(.42+.9*v),lambda v,q=q:q*(pi*.62),lambda u:.90-.13*dis(u+.15,2.4)-.16*(1-sst(0,.3,u)),TEAL,-.004,.95,seed=q*5+31,dal=.014,am=.035,kn=False)
    panel(lambda v,q=q:q*(pi*.58),lambda v,q=q:q*(pi-.05-.06*v),lambda u:.88-.15*dis(u+.3,2.6)-.05*u,TEAL,-.007,.95,seed=q*5+57,dal=.014,am=.035,kn=False)
    # işleme: yan, ön kenar ve arka
    f=lambda a,L,q=q:(lambda p:p)(etek(q*a,L/.86,.86,.0128,.010))
    HL1,HL2=bvh(LA[-2]),bvh(LA[-1])
    def fs(a,L,q=q):
        p=etek(q*a,L/.86,.86,.0,.010);c=V(0,p.y*.0+cy0,p.z);d=(p-c);d.z=0;d=d.normalized();b=None
        for H in(HL1,HL2):
            h=H.ray_cast(c+d*.6,-d,.5)
            if h[0] and(b is None or (h[0]-c).length>(b-c).length):b=h[0]+h[1]*.0010
        return b
    for i,(a,b,r) in enumerate([((1.02,.06),(1.18,.40),.0019),((1.45,.12),(1.40,.50),.0021),((1.62,.05),(1.95,.20),.0017),((2.35,.03),(2.20,.40),.0021),((2.20,.22),(1.98,.62),.0021),((2.80,.03),(2.72,.26),.0018)]):simsek(lambda s_,L_:fs(s_/.22,L_),(a[0]*.22,a[1]),(b[0]*.22,b[1]),random.Random(i*11+(5 if q>0 else 77)),r,2,kv=9,yay=.17)
for zs_,zo,w,off,bx in((1.176,1.150,.023,.009,323),(1.142,1.106,.024,.021,322)):
    zf=lambda a:zs_-(zs_-zo)*max(0,math.cos(a))**1.0+.004*math.cos(a);A=halka2(Hk if zs_>1.15 else Hs,zf,cy0)
    if zs_<1.15:A=[p+(p-V(0,cy0,p.z)).normalized()*0 for p in A]
    o,F=serit(A,w,.0050,KH,Hk if zs_>1.15 else Hs,off,True,sm=8,dik=IP,n=8);x=(bx-CX)/KP;i=min(range(len(F)),key=lambda i:abs(F[i][0].x-x)+(9 if F[i][0].y>0 else 0));toka(*F[i],.040,.036,GUM,.0036);fw=1 if F[i][2].x>0 else -1
    q=[F[(i+fw*k)%len(F)] for k in range(3,26)];serit([p for p,_,_ in q],w*.9,.004,KH,bvh(o),.001,dik=IP,taper=lambda u:1 if u<.82 else max(.1,1-(u-.82)/.18),sm=3)
    percin([(F[(i+fw*k)%len(F)][0],F[(i+fw*k)%len(F)][1]) for k in(-9,-14,-34,40,60,80,100)],GUM,.0026)
    j=(i+fw*14)%len(F);p,n,t=F[j];d=n.cross(t);P(tube([p+n*.008+d*w*.58,p+n*.009,p+n*.008-d*w*.58],.0034,KH,3))
n=V(-.62,-.78,0).normalized();cc=etek(-.98,.145,.86,.016,0);canta(cc,n,.112,.122,.042,KH,GUM)
for dx in(-.030,.030):
    t=V(0,0,1).cross(n);p=cc+t*dx+n*.018;P(tube([p+V(0,0,.05),p+V(0,0,.080)+n*.010,p+V(0,0,.112)+n*.006],.0055,KH,4))
# --- tüy omuzluk
def tuymat(name,base):
    g=G(name);u=g.N.new('ShaderNodeUVMap');u.uv_map='k';s=g.N.new('ShaderNodeSeparateXYZ');g.L.new(u.outputs[0],s.inputs[0]);U,T=s.outputs[0],s.outputs[1];a=g.math('ABSOLUTE',g.math('SUBTRACT',g.math('FRACT',U),.5))
    c=g.N.new('ShaderNodeCombineXYZ');g.L.new(g.math('SUBTRACT',g.math('MULTIPLY',T,26.),g.math('MULTIPLY',a,16.)),c.inputs[0]);g.L.new(g.math('ADD',g.math('MULTIPLY',a,1.2),g.math('FLOOR',U)),c.inputs[1]);bb=g.noise(3.2,3,c.outputs[0],rough=.6);inf=g.noise(1.,1,c.outputs[0])
    col=g.mix(lin(base,.40),lin(base,1.75),g.ramp(bb,.30,.70));col=g.mix(col,lin(0x15151a),g.ramp(a,.30,.52));col=g.mix(col,lin(0x6a4a34),g.math('MULTIPLY',g.math('MULTIPLY',g.ramp(a,.36,.50),g.ramp(g.noise(60,4),.45,.62)),.75));col=g.mix(col,lin(0x0c0c10),g.ramp(T,.72,1.05));col=g.mix(lin(0x050508),col,g.ramp(g.ao(.025),.15,.85))
    return g.end(col,.50,0.,g.bump(bb,.55,.0012),Sheen_Weight=.15,Specular_IOR_Level=.4)
TM=tuymat('Tuy',0x2b303f);RM=deri('Sap',0x26221f,.4,.2)
fv,ff,fu=[],[],[];nf=0;sap=[]
Hm=Hs;NC=V(0,nk.y-.002,1.505)
def tuy(p0,d0,L,W,lift,gr,rn):
    """yüzeyi izleyen, ucu hafif kalkık tek tüy"""
    global nf
    K=26;st=L/K;h,n,_,_=Hm.find_nearest(p0);p=h.copy();d=(d0-n*d0.dot(n)).normalized();C_=[];tw=rn.uniform(-.22,.22);bd=rn.uniform(-.5,.5)
    for i in range(K+1):
        h,n,_,ds=Hm.find_nearest(p);C_.append((p+n*0,n,d));t=i/K;d=(d+V(0,0,-1)*gr*st*7+d.cross(n)*bd*st*3).normalized();q=p+d*st;h,n,_,ds=Hm.find_nearest(q);out=(q-h).dot(n);tg=lift*(.55+.45*min(1,t*4))+.020*t**2.4
        if out<tg:q=q+n*(tg-out)
        elif gr<.5:q=q-n*(out-tg)*.35
        d=(q-p).normalized();p=q
    b0=len(fv);nx=10;ct=[(rn.uniform(.35,.9),rn.choice((1,-1)),rn.uniform(.015,.035)) for _ in range(rn.randint(1,3))]
    for i,(p,n,d) in enumerate(C_):
        t=i/K;x=d.cross(n).normalized();n2=x.cross(d).normalized();w=W*(min(1,(t+.03)/.34)**.62)*max(0,1-max(0,(t-.42)/.58)**1.75)**.95
        for j in range(nx+1):
            s_=(j/nx-.5)*2;ww=w
            for c0,sd,cw in ct:
                if s_*sd>.3:ww*=1-.40*max(0,1-abs(t-c0)/cw)
            ww*=1+.05*MN.noise(V(t*30,nf*3.3,s_>0));y=s_*ww;fv.append(p+x*(y*math.cos(tw))+n2*(-abs(s_)**1.6*ww*.42+.0016*math.exp(-(s_/.12)**2)+y*math.sin(tw)));fu.append((nf*1.0+.5+s_*.499,t))
    for i in range(K):
        for j in range(nx):a=b0+i*(nx+1)+j;ff.append((a,a+1,a+nx+2,a+nx+1))
    sap.append([p+(x_:=n)*.0014 for p,n,d in C_[:-3]]);nf+=1
def kok(th,s_):
    """boyundan s_ uzaklıkta, th yönünde (0 ön, + sol) yüzey noktası"""
    d=V(math.sin(th),-math.cos(th),0);p=NC+V(d.x*s_*1.0,d.y*s_*.62,.0);z=1.80
    h=Hm.ray_cast(V(p.x,p.y,1.72),V(0,0,-1)) if abs(math.sin(th))>.55 or s_<.07 else (None,)
    if h[0] is None or not h[0]:h=Hm.ray_cast(NC+V(0,0,-.35*s_*max(0,abs(d.y)))+d*.5,-d)
    if s_>.07 and abs(d.y)>.3:
        zz=1.505-.62*(s_-.05)*abs(d.y);h2=Hm.ray_cast(V(p.x,math.copysign(.5,d.y),zz),V(0,-math.copysign(1,d.y),0))
        if h2[0]:h=h2
    return h[0]
SIRA=[(.190,.148,.0235,16,.006),(.158,.140,.0230,17,.010),(.124,.128,.0220,17,.014),(.092,.112,.0205,15,.018),(.064,.092,.0175,13,.016)]
for r_,(s0,L,W,N_,lf) in enumerate(SIRA):
    for i in range(N_):
        for sg in(1,-1):
            rn=random.Random(r_*1000+i*10+(sg>0));th=sg*(.30+(pi-.36)*(i+.5+.5*(r_%2)+rn.uniform(-.15,.15))/N_*.985)
            sd=abs(math.sin(th));p=kok(th,s0*(.80+.30*sd))
            if p is None:continue
            fr=abs(math.cos(th));d=V(math.sin(th)*(1.15),-math.cos(th)*.35,-.10-.95*fr**1.5);dw=sst(.45,.9,fr)
            tuy(p,d.normalized(),L*rn.uniform(.88,1.14)*(1+.10*(r_==0)*fr),W*rn.uniform(.9,1.1),lf,.10+.75*(r_==0)*fr,rn)
o=meshob('Tuyler',fv,ff,TM,fu);so=o.modifiers.new('s','SOLIDIFY');so.thickness=.0011;so.offset=0;u=o.modifiers.new('u','SUBSURF');u.levels=1;apply_mods(o);P(smooth(o))
for q in sap:P(tube(q[::3],.00105,RM,2,taper=lambda u:1.15-.9*u))
# --- yakalar
def yaka(a0f,r0,r1,z0f,z1f,m,th,nm,ry=.95):
    f=lambda u,v:(lambda a:V(math.sin(a)*(r0+(r1-r0)*v**1.25),nk.y-.004-math.cos(a)*(r0+(r1-r0)*v**1.25)*ry+.012*v*0,z0f(a)+(z1f(a)-z0f(a))*v+.0015*nz3(V(a*2,v*4,1),1)))(a0f(v)+(2*pi-2*a0f(v))*u);o=grid(160,40,f,m,nm);bm=bmesh.new();bm.from_mesh(o.data);bm.normal_update()
    if sum(q.normal.dot(q.calc_center_median()-V(0,nk.y,q.calc_center_median().z)) for q in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces)
    bm.to_mesh(o.data);bm.free();P_(temiz(o,th,m,off=0));K_=[f(0,v) for v in np.linspace(0,1,24)]+[f(u,1) for u in np.linspace(.01,.99,80)]+[f(1,v) for v in np.linspace(1,0,24)];P(tube(ornek(K_,.006),th*.62,KEN,3));return f
f=yaka(lambda v:.10+.20*v,.060,.063,lambda a:1.505+.022*(1-math.cos(a))/2,lambda a:1.556+.012*(1-math.cos(a))/2,SD,.003,'IcYaka')
f=yaka(lambda v:.12+1.02*v**.9,.070,.098,lambda a:1.488+.050*(1-math.cos(a))/2,lambda a:1.588+.010*(1-math.cos(a))/2,SD,.0042,'DisYaka',.98)
for uu in(.10,.90):dikis([f(uu,v)+(f(uu,v)-V(0,nk.y,f(uu,v).z)).normalized()*.0028 for v in np.linspace(.05,.96,40)],IP)
for vv in(.90,):dikis([f(u,vv)+(f(u,vv)-V(0,nk.y,f(u,vv).z)).normalized()*.0028 for u in np.linspace(.03,.97,160)],IP)
# --- broş: gümüş göz, mavi taş, şimşek
bc=at(325,166,Hs)[0];bc=V(.001,min(bc.y,f(0,0).y)-.034,(GY-165)/KP)
def cok(L,y0,th,m,sc_=1.):
    vs=[bc+V((x-620)/4/KP,y0,-(y-660)/4/KP) for x,y in L];bm=bmesh.new();fc=bm.faces.new([bm.verts.new(v) for v in vs]);r=bmesh.ops.extrude_face_region(bm,geom=[fc]);[setattr(v,'co',v.co+V(0,-th,0)) for v in r['geom'] if isinstance(v,bmesh.types.BMVert)];bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new('Bros');bm.to_mesh(me);bm.free();o=link(bpy.data.objects.new('Bros',me));me.materials.append(m);b=o.modifiers.new('b','BEVEL');b.width=.0016;b.segments=3;apply_mods(o);P(smooth(o))
P(prim('uv_sphere',bc+V(0,0,0),(.0185,.0065,.0145),rot=(0,.35,0),m=GUM,segments=48,ring_count=24));P(prim('torus',bc+V(0,-.0052,0),(.0098,.0098,.0098),rot=(pi/2,0,0),m=GUM,major_radius=1,minor_radius=.16,major_segments=48));P(prim('uv_sphere',bc+V(0,-.0055,0),(.0085,.0052,.0085),m=gem('Safir',(.06,.16,.34),.25),segments=40,ring_count=20))
cok([(598,692),(640,676),(626,706),(664,664),(652,690),(676,684),(640,716),(618,722),(578,778),(600,722),(588,722)],-.004,.005,GUM)
