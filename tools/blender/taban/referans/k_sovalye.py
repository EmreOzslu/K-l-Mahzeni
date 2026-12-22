DK=deri('Deri',0x46301f,.6,.7);DKo=deri('DeriKoyu',0x32241b,.45);DB=deri('Cizme',0x3b2a20,.5,.8);IP=kumas('Iplik',0x9a7a55,weave=900);KA=kumas('Kapitone',0x302f2d,0x453a30,z0=.90);PN=kumas('Pantolon',0x2b2a29,0x4a3f35,z0=.45);KR=kumas('Bordo',0x4f1c1b,weave=430,ton=1.45);KR2=kumas('BordoIc',0x4f1616,0x3a2018,z0=.80);SARG=kumas('Sargi',0xb0a28e,weave=600);CE=celik('Celik',0x7a766f,.46);CK=celik('CelikKoyu',0x5c5955,.46,.35);PR=gold('Pirinc',0x86704a,.38);KMR=celik('Percin',0x5a5248,.4)
EL=deri('Eldiven',0x231d1a,.35)
# --- kapitone ceket (gövde + kol)
nk=J['neck_01'][0]
def kap(o):
    def f(c,n):
        ax=abs(c.x)
        if ax>.215 :
            q=(ax-.215)/.052+.12*MN.noise(V(c.y*9,c.z*9,c.x*2));fr=abs((q%1)-.5)*2;d=-.0125*fr**4+.007*(1-fr**2)
        else:
            a=math.atan2(c.x,-(c.y-.0))/6.283*30;fr=abs((a%1)-.5)*2;d=(-.0065*fr**7+.0022)*(1-sst(.17,.215,ax)*.6)
        return d+.0045*nz3(c,14)+.0022*nz3(V(c.x,c.y,c.z*2.4),32)
    return hdis(o,f,2)
gv=P(plate(['pelvis','spine_01','spine_02','spine_03','clavicle','neck_01','upperarm','lowerarm','thigh'],.011,KA,th=.003,sm=10,name='Kapitone',cuts=[(V(0,0,1.03),V(0,0,1)),(V(0,0,1.640),V(0,0,-1))]+[ax('lowerarm_'+s,-3,.62)[1]+(.3,) for s in 'lr']))
H0=bvh(gv);kap(gv)
# --- pantolon
pt=P(plate(['pelvis','thigh','calf'],.011,PN,th=.0025,sm=8,name='Pantolon',cuts=[(V(0,0,1.17),V(0,0,-1)),(V(0,0,.36),V(0,0,1))]))
hp=bvh(pt)
hdis(pt,lambda c,n:.0105*nz3(V(c.x*8,c.y*8,c.z*21),1)*(1-sst(.72,.95,c.z)*.6)+.0065*nz3(V(c.x*17+c.z*9,c.y*15,c.z*26),1)+.004*sst(.40,.36,c.z),2)
def eks(b,z):
    h,t=J[b];u=(h.z-z)/(h.z-t.z);return h+(t-h)*u
# --- çizmeler
for s in 'lr':
    sg=1 if s=='l' else -1;b=P(plate(['calf_'+s,'foot_'+s,'ball_'+s],.015,DB,th=.004,sm=14,name='Cizme',cuts=[(V(0,0,.455),V(0,0,-1))]))
    def cz(c,n):
        d=.0085*nz3(V(c.x*6,c.y*6,c.z*27),1)*sst(.08,.14,c.z)*(1-sst(.30,.40,c.z)*.5)+.004*nz3(V(c.x*20,c.y*20+c.z*14,c.z*30),1)*sst(.05,.12,c.z)
        return d+.006*(1-sst(.03,.10,c.z))
    for v in b.data.vertices:v.co.z=max(v.co.z,.020)
    HB_=0;b=botkur(b,s,DB)
    for v in b.data.vertices:
        c=v.co;ym=J['ball_'+s][0].y-.06;k=1-sst(ym,ym+.10,c.y);c.z=max(c.z,.018)*(1+.25*k*sst(.02,.05,c.z))
    hdis(b,cz,0)
    HB=bvh(b);q=[v.co for v in b.data.vertices if v.co.z<.05];x0,x1=min(p.x for p in q),max(p.x for p in q);y0,y1=min(p.y for p in q),max(p.y for p in q)
    # taban: ayak izinin dış hattı
    ang=[];cx_,cy_=(x0+x1)/2,(y0+y1)/2
    for i in range(72):
        a=i/72*6.283;d=V(math.cos(a),math.sin(a),0);best=max(((p.x-cx_)*d.x+(p.y-cy_)*d.y for p in q if abs((p.x-cx_)*d.y-(p.y-cy_)*d.x)<.012),default=.04);ang.append(V(cx_,cy_,0)+d*(best+.005))
    ang=smo(ang,3,True);vs=[p+V(0,0,z) for z in(.0,.012) for p in ang]
    for z,yy in((0,1),):
        n_=72;top=[p+V(0,0,.024) for p in ang];bot=[p+V(0,0,.0) for p in ang];o=meshob('Taban',bot+top+[V(cx_,cy_,0),V(cx_,cy_,.024)],[(i,(i+1)%n_,n_+(i+1)%n_,n_+i) for i in range(n_)]+[((i+1)%n_,i,2*n_) for i in range(n_)]+[(n_+i,n_+(i+1)%n_,2*n_+1) for i in range(n_)],DKo);bv_=o.modifiers.new('b','BEVEL');bv_.width=.003;bv_.segments=3;apply_mods(o);P(o)
    dikis([p+V(0,0,.0245)-(p-V(cx_,cy_,p.z)).normalized()*.003 for p in ang],IP,True)
    # konç kapağı: üstte V kesimli geniş manşet
    c0=eks('calf_'+s,.42);dr=(J['calf_'+s][1]-J['calf_'+s][0]).normalized()
    def mans(z0,z1,off,fl,v_,m):
        A=halka(HB,eks('calf_'+s,.40),V(0,0,1),.3,90);vs=[];nz_=16;k=len(A)
        for j in range(nz_+1):
            t=j/nz_
            for i,p in enumerate(A):
                a=i/k*6.283;f=math.exp(-((min(a,6.283-a))/.55)**2);z=z0+(z1-z0-v_*f)*t;h=HB.ray_cast(eks('calf_'+s,z)*1+V(math.sin(a),-math.cos(a),0)*.3,V(-math.sin(a),math.cos(a),0));cc=eks('calf_'+s,z);r=(h[0]-cc) if h[0] else (p-cc);r.z=0;vs.append(cc+r+r.normalized()*(off+fl*(1-t)+.006*f*t+.0025*nz3(p+V(0,0,z),19)))
        o=meshob('Mans',vs,[(j*k+(i+1)%k,j*k+i,(j+1)*k+i,(j+1)*k+(i+1)%k) for j in range(nz_) for i in range(k)],m,[(i/k,j/nz_) for j in range(nz_+1) for i in range(k)]);P_(temiz(o,.005,m));dikis(ornek([v+(v-eks('calf_'+s,v.z)).normalized()*.0055 for v in vs[nz_*k-2*k:nz_*k-k]],.004,True),IP,True);P(tube(ornek([v+(v-eks('calf_'+s,v.z)).normalized()*.003 for v in vs[:k]],.01,True),.0035,m,3,cyc=True))
    mans(.462,.385,.007,.007,.022,DK)
    HB2=bvh(b)
    for z,w,tl,bx in((.352,.021,.0,.75),(.262,.017,-.05,1.),(.175,.017,.06,1.1)):
        c=eks('calf_'+s,z);A=halka(HB2,c,V(sg*tl,tl*.6,1),.3,80);o,F=serit(A,w,.0036,DKo if z<.3 else DK,HB2,.0025,True,sm=3,dik=IP if z>.3 else None);i=min(range(len(F)),key=lambda i:(F[i][0]-(c+V(sg*bx,-.7,0)*.1)).length);toka(*F[i],.030,w+.010,CE,.0024)
        percin([(F[(i+k)%len(F)][0],F[(i+k)%len(F)][1]) for k in(7,10,13)],KMR,.0022)
    c=eks('foot_'+s,.10)+V(0,-.01,0);A=halka(HB2,V(c.x,c.y-.018,.098),V(0,-.75,.75),.3,80);o,F=serit(A,.019,.0036,DK,HB2,.0025,True,sm=3);i=min(range(len(F)),key=lambda i:(F[i][0]-(c+V(sg*.07,-.09,.02))).length);toka(*F[i],.030,.030,CE,.0024)
    # dizlik
    kz=.615;kc=eks('calf_'+s,kz);HP=hp;cen=HP.ray_cast(kc+V(0,-.4,0),V(0,1,0))[0];vs=[];n1,n2=48,48
    def diz(u,v):
        a=(u-.5)*2;t=v;w=.066*(math.sin(min(1,(t+.12)/.42)*1.5708)**.8)*max(0,1-max(0,(t-.42)/.58)**1.9)**.8+.0006;x=a*w;z=.070-.166*t;y=-.030*(1-a*a*.85)*(math.sin(min(1,t*1.05+.06)*3.0)**.5 if t<.90 else .52*(1-t)/.1*.9+.05)-.006*math.exp(-(a/.07)**2)*sst(.0,.3,t);return cen+V(x,y-.004+.055*abs(a)**2.4*(w/.068),z)
    o=grid(n1,n2,diz,CK if 0 else CE,'Dizlik');bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0004);bm.normal_update()
    if sum(f.normal.y for f in bm.faces)>0:bmesh.ops.reverse_faces(bm,faces=bm.faces)
    bm.to_mesh(o.data);bm.free();P_(temiz(o,.0035,CE))
    kn=[diz(0,j/40) for j in range(1,40)]+[diz(1,j/40) for j in range(39,0,-1)]+[diz(i/14,0) for i in range(13,0,-1)];P(tube(ornek([p+V(0,-.0025,0) for p in kn],.007,True),.0028,CE,3,cyc=True))
    percin([(diz(u,v)+V(0,-.004,0),V(0,-1,0)) for u,v in((.09,.22),(.91,.22),(.5,.06),(.5,.90))],PR,.0036)
    A=halka(HP,eks('calf_'+s,.585),V(0,.12,1),.112,80);o,F=serit(A,.027,.004,DK,HP,.004,True,sm=5,dik=IP)
    for q in(1,-1):
        i=min(range(len(F)),key=lambda i:(F[i][0]-(eks('calf_'+s,.585)+V(q*.12,-.02,0))).length);toka(*F[i],.026,.036,CE,.0024)
# --- deri göğüs zırhı: iki yarım, kendi üstüne binen kayışlı
H=bvh(gv);Hs=H0
def ayna(pg):return [(2*CX-x,y) for x,y in pg][::-1]
sol=[(339-15,176),(327-10,170),(300,152),(287,152),(281,168),(280,185),(268,215),(259,228),(262,242),(268,250),(275,278),(332,272),(336,268),(336,218),(337,205)]
G1=[(320,172),(299,150),(286,152),(282,172),(281,190),(270,214),(260,228),(265,243),(292,226),(316,204),(337,206),(337,186)]
G2=[(272,216+14),(268,252),(274,279),(333,272),(336,268),(336,215),(318,218),(296,228)]
AF=.019
for q in(lambda g:g,ayna):
    yama(q(G2),Hs,DK,.0055,.006,rm=DKo,dik=IP,per=KMR,pst=.055,kose=1)
    yama(q(G1),Hs,DK,.0055,.0095,rm=DKo,dik=IP,kose=1)
    yama(q([(259,226),(263,243),(284,234),(312,219),(337,221),(337,203),(312,203),(285,216)]),Hs,DK,.005,.0155,rm=DKo,per=KMR,pst=.07,pin=.009,kose=1)
    yama(q([(268,250),(274,280),(288,277),(285,247)]),Hs,DK,.005,.0125,rm=DKo,per=KMR,pst=.030,pin=.008,kose=1)
    percin([(lambda h:(h[0]+h[1]*.0125,h[1]))(at(*p,Hs)) for p in q([(330,226),(330,247),(330,266),(296,266),(301,266)])],KMR,.0052)
def fp(L,view='f'):return pis(L,Hs,view)
serit(fp([(300,150),(312,170),(326,190)]),.022,.004,DK,Hs,.016,dik=IP);serit(fp([(382,150),(370,170),(356,190)]),.022,.004,DK,Hs,.016,dik=IP)
serit(fp([(358,214),(372,236),(390,262)]),.013,.0035,DKo,Hs,.0135,dik=None)
# yan bağlantı ve sırt: yatay kuşaklar, Y askı
for zp,w in((239,.036),(268,.040)):
    c=V(0,.0,(GY-zp)/KP);A=halka(Hs,c,V(0,0,1),.5,140);A=[p for p in A if p.y>-.03];A.sort(key=lambda p:math.atan2(p.x,p.y));o,F=serit(A,w,.0045,DK,Hs,.006,sm=4,dik=IP,n=10);percin([(F[i][0],F[i][1]) for i in range(4,len(F)-4,11)],KMR,.004)
yama([(1120,232),(1120,278),(1145,282),(1145,236)],Hs,DK,.005,.011,'b',rm=DKo,per=KMR,pst=.05,kose=1);yama([(1260,232),(1260,278),(1235,282),(1235,236)],Hs,DK,.005,.011,'b',rm=DKo,per=KMR,pst=.05,kose=1)
rg,rn=at(1197,206,Hs,'b')
for L in([(1135,140),(1160,168),(1190,198)],[(1258,128),(1230,165),(1204,198)],[(1197,214),(1197,250),(1197,296)]):
    o,F=serit(fp(L,'b'),.034,.0045,DK,Hs,.0125,dik=IP,sm=8);percin([(F[i][0],F[i][1]) for i in(4,len(F)-6)],PR,.0045)
P(prim('torus',rg+rn*.021,(.025,.025,.025),rot=rn.to_track_quat('Z','Y').to_euler(),m=PR,major_radius=1,minor_radius=.17,major_segments=64,minor_segments=16))
# --- güneş amblemi (ortadan bölünmüş)
sc,sn=at(341,191,Hs);sc=sc+V(0,-.036,0)
for q in(1,-1):
    arc=[sc+V(q*(.006+.0*0)+q*.017*math.sin(a),0,.019*math.cos(a)) for a in np.linspace(.12,3.02,20)];P(tube(arc,.0036,PR,4))
    P(tube([sc+V(q*.006,0,.030),sc+V(q*.006,0,-.034)],.0026,PR,3))
    for i,a in enumerate(np.linspace(.25,2.9,9)):
        d=V(q*math.sin(a),0,math.cos(a));L_=.017 if i%2==0 else .010;b0=sc+V(q*.006,0,0)+d*.021;vs=[b0+d.cross(V(0,1,0))*.0032,b0-d.cross(V(0,1,0))*.0032,b0+d*L_,b0+V(0,-.0035,0)+d*L_*.2];P(meshob('Isin',vs,[(0,3,2),(3,1,2),(0,2,1),(0,1,3)],PR))
P(prim('uv_sphere',sc+V(0,.004,0),(.0125,.006,.0125),m=celik('Goz',0x5a4a38,.3),segments=40,ring_count=20))
# --- omuz: sağda (−x) kat kat deri, solda çelik
for s,sg in(('r',-1),('l',1)):
    h,t=J['upperarm_'+s]
    def omz(u,v,L0,L1,R0_,off,dr=0.):
        x=sg*(L0+(L1-L0)*v);a=(u-.5)*3.9;c=V(x,h.y+.0,h.z-.004);d=V(0,-math.sin(a),math.cos(a));hh_=Hs.ray_cast(c+d*.3,-d);r=((hh_[0]-c).length if hh_[0] else .07);r=min(r,.125);return c+d*(r+off)+V(sg*(-.012*abs(math.sin(a))*0),0,0)
    n_=5 if sg<0 else 3
    for k in range(n_):
        L0=.158+.026*k;L1=L0+.040;o=grid(56,14,lambda u,v:omz(u,v,L0-.012*(abs(u-.5)*2)**2,L1-.030*(abs(u-.5)*2)**3,0,.017-.0022*k+.004*math.sin(v*3.14)+.002*nz3(V(u*7,v*2,k),1)),DK,'Omuz');bm=bmesh.new();bm.from_mesh(o.data);bm.normal_update()
        if sum(f.normal.z for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces)
        bm.to_mesh(o.data);bm.free();P_(temiz(o,.0045,DK));e_=[omz(u,.86,L0-.012*(abs(u-.5)*2)**2,L1-.030*(abs(u-.5)*2)**3,0,.0225-.0022*k) for u in np.linspace(.02,.98,60)];dikis(e_,IP);P(tube(ornek([omz(u,1,L0-.012*(abs(u-.5)*2)**2,L1-.030*(abs(u-.5)*2)**3,0,.0195-.0022*k) for u in np.linspace(0,1,40)],.008),.0022,DKo,3))
        percin([(omz(u,.5,L0,L1,0,.026-.0022*k),V(0,-math.sin((u-.5)*3.9),math.cos((u-.5)*3.9))) for u in(.05,.95)],KMR,.004)
h=J['upperarm_l'][0]
def pol(u,v,k=0):
    """çelik omuzluk: boyna kalkık yaka, dışa doğru inen kubbe"""
    a=(u-.5)*2.75;x=.122+.172*v+.010*math.cos(a);r=.112+.022*math.sin(min(1,v*1.15)*3.0)**.8-.030*v*v+.034*math.exp(-(v/.10)**2);c=V(0,h.y+.002,h.z-.012);p=c+V(x-.050*(abs(u-.5)*2)**2.2*(v),-math.sin(a)*r*1.02,math.cos(a)*r);return p
for k in range(1,-1,-1):
    if k:
        f_=lambda u,v,k=k:(lambda p:V(p.x+.030*k,p.y*1.0,p.z-.010*k-.0*v))(pol(u*.9+.05,.55+.40*v))
        o=grid(60,20,f_,CK,'Lame');rm_=[f_(u,1) for u in np.linspace(0,1,50)]
    else:f_=pol;o=grid(90,60,pol,CK,'Omuzluk');rm_=[pol(u,1) for u in np.linspace(0,1,50)]+[pol(1,v) for v in np.linspace(.98,0,30)]+[pol(u,0) for u in np.linspace(1,0,50)]+[pol(0,v) for v in np.linspace(.02,1,30)]
    bm=bmesh.new();bm.from_mesh(o.data);bm.normal_update()
    if sum(f.normal.z for f in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces)
    if k==0:
        for v in bm.verts:v.co+=v.normal*(.0022*nz3(v.co,24)+.0012*nz3(v.co,55))
    bm.to_mesh(o.data);bm.free();P_(temiz(o,.004,CK));P(tube(ornek(rm_,.008,k==0),.0036 if k==0 else .0026,CE,4,cyc=k==0))
YR=kumas('Yarik',0x6a1f14)
for du in(-.0,.085):  # pençe izleri
    q=[pol(.655+du-.15*t,.26+.40*t)+V(-.0,-.0055,.0036) for t in np.linspace(0,1,14)];P(tube(q,.0046,YR,4,taper=lambda u:math.sin(3.14*min(1,max(0,u*.96+.02)))**.7));
    for s_ in(1,-1):P(tube([p+V(.0040*s_,-.0012,.0022) for p in q],.0017,CE,3,taper=lambda u:.4+math.sin(3.14*u)))
percin([(pol(u,v)+V(0,-math.sin((u-.5)*2.75),math.cos((u-.5)*2.75))*.0045,V(0,-math.sin((u-.5)*2.75),math.cos((u-.5)*2.75))) for u,v in((.07,.15),(.07,.45),(.12,.80),(.93,.15),(.93,.45),(.88,.8))],PR,.0048)
# --- önkol: sargı, deri kolluk, kayışlar, parmaksız eldiven
for s in 'lr':
    sg=1 if s=='l' else -1;h,t=J['lowerarm_'+s];w0=J['hand_'+s][0];dr=(t-h).normalized();L=(t-h).length
    for k in range(5):
        c=h+dr*L*(-.0+.062*k);A=halka(Hs,c,V(sg,.07*(-1)**k,.06*(-1)**(k//2)),.3,72);serit(A,.028,.0035,SARG,Hs,.005+.0016*(k%2),True,sm=4,kiv=.0018,n=14)
    ko=plate(['lowerarm_'+s,'hand_'+s],.015,DK,th=.005,sm=12,name='Kolluk',cuts=[ax('lowerarm_'+s,.34,9)[0],ax('lowerarm_'+s,-3,.93)[1]]);P(ko);P(rim(ko,.0028,DKo));HK=bvh(ko);hdis(ko,lambda c,n:.0028*nz3(c,20)+.0016*nz3(c,50),1)
    c=h+dr*L*.62;yama_=None
    for q,w in((.42,.024),(.60,.022),(.86,.026)):
        c=h+dr*L*q;A=halka(HK,c,dr,.3,72);o,F=serit(A,w,.004,DKo if q>.5 else DK,HK,.002,True,sm=3,dik=IP);i=min(range(len(F)),key=lambda i:(F[i][0]-(c+V(0,-.10,.01))).length);toka(*F[i],.026,w+.010,CE,.0024);percin([(F[(i+k)%len(F)][0],F[(i+k)%len(F)][1]) for k in(8,12,-8)],KMR,.003)
    el=P(plate(['hand_'+s,'lowerarm_'+s,'thumb_01_'+s,'index_01_'+s,'middle_01_'+s,'ring_01_'+s,'pinky_01_'+s],.0042,EL,th=.0018,sm=3,name='Eldiven',cuts=[ax('lowerarm_'+s,.84,9)[0]]));P(rim(el,.0016,EL));HE=bvh(el)
    for q in(.10,.32):
        c=w0+(J['middle_01_'+s][0]-w0)*q;A=halka(HE,c,V(sg,0,0),.2,60);serit(A,.013,.0025,DKo,HE,.002,True,sm=3)
# --- kemerler
def kemer(zp,w,m,tl,off,bx,bw,bh,uc=None,ty=0.):
    c=V(0,.0,(GY-zp)/KP);A=halka(Hs,c,V(tl,ty,1),.6,160);o,F=serit(A,w,.0062,m,Hs,off,True,sm=8,dik=IP,n=10);x=(bx-CX)/KP;i=min(range(len(F)),key=lambda i:abs(F[i][0].x-x)+(9 if F[i][0].y>0 else 0));toka(*F[i],bw,bh,PR,.0048)
    fw=1 if F[i][2].x>0 else -1;q=[F[(i+fw*k)%len(F)] for k in range(3,30)];serit([p for p,_,_ in q],w*.92,.005,m,bvh(o),.001,dik=IP,taper=lambda u:1 if u<.80 else max(.10,1-(u-.8)/.2),sm=3,n=10)
    j=(i+fw*13)%len(F);p,n,t=F[j];d=n.cross(t);P(tube([p+n*.008+d*w*.56,p+n*.010+d*w*.3,p+n*.010-d*w*.3,p+n*.008-d*w*.56],.0045,PR if uc else DKo,4))
    percin([(F[(i-fw*k)%len(F)][0],F[(i-fw*k)%len(F)][1]) for k in(9,14,34,60)],PR,.003);return o,F
kemer(305,.043,DK,.0,.010,348,.056,.054)
kb,kF=kemer(334,.038,DK,-.10,.022,366,.046,.050,1,-.0)
HKm=bvh(kb)
# çapraz arka kemer
A=pis(((1112,352),(1150,336),(1190,322),(1230,317),(1240,326)),Hs,'b');serit(A,.030,.005,DK,Hs,.026,dik=IP)
# ucu sarkan kayış
zt=(GY-338)/KP
def sark(u,v):return V((372-CX)/KP+(u-.5)*.028*(1 if v<.93 else max(.1,1-(v-.93)/.07))-.004*v,-.158-.026*v-.020*math.sin(v*2.2)+.003*math.sin(v*9),zt-.385*v)
# --- etek: dilimli kapitone, yırtık uç, altında bordo astar
wz=1.150
RB=halka(Hs,V(0,0,wz-.02),V(0,0,1),.6,180);cy0=sum(p.y for p in RB)/len(RB)
def bel_r(a):
    d=V(math.sin(a),-math.cos(a),0);h=Hs.ray_cast(V(0,cy0,wz-.02)+d*.6,-d);return (h[0]-V(0,cy0,wz-.02)).length if h[0] else .16
RT=[bel_r(i/180*6.283) for i in range(180)];RT=np.array([sum(RT[(i+k)%180] for k in range(-5,6))/11 for i in range(180)])
def etek(a,v,L,off,dal=.0,ex=.232,ey=.190):
    """a: açı (0 ön), v: 0 bel → 1 uç"""
    i=(a/6.283*180)%180;r0=RT[int(i)%180]*(1-i%1)+RT[(int(i)+1)%180]*(i%1);d=V(math.sin(a),-math.cos(a),0);z=wz-L*v;t=min(1,(L*v)/.38);re=1/math.sqrt((d.x/ex)**2+(d.y/ey)**2);r=r0+off+(re-r0)*(t**.85)+dal*t*math.sin(a*15+1.3*math.sin(a*4));return V(0,cy0,z)+d*r
def panel(a0f,a1f,Lf,m,off,cap=True,am=.05,seed=0,Lm=.46,dal=.006,nx=220,ny=150,ds=22):
    f=lambda u,v:etek(a0f(v)+(a1f(v)-a0f(v))*u,v,Lm,off,dal);o=grid(nx,ny,f,m,'Etek');yirtik(o,lambda u:Lf(u)/Lm,seed,am=am);bm=bmesh.new();bm.from_mesh(o.data);bm.normal_update()
    if sum(q.normal.dot(q.calc_center_median()-V(0,cy0,q.calc_center_median().z)) for q in bm.faces)<0:bmesh.ops.reverse_faces(bm,faces=bm.faces)
    bm.to_mesh(o.data);bm.free();uvl=o.data.uv_layers['k'];uu=np.empty(len(o.data.loops)*2,'f');uvl.data.foreach_get('uv',uu);vi=np.empty(len(o.data.loops),'i');o.data.loops.foreach_get('vertex_index',vi);U=np.zeros(len(o.data.vertices));Vv=U.copy();U[vi]=uu[::2];Vv[vi]=uu[1::2]
    for v in o.data.vertices:
        q=U[v.index]*abs(a1f(.5)-a0f(.5))/6.283*ds;fr=abs((q%1)-.5)*2;v.co+=v.normal*((-.0085*fr**8+.0025 if cap else 0)+.004*nz3(V(v.co.x*10,v.co.y*10,v.co.z*6),1)+.0025*nz3(V(v.co.x*26,v.co.y*26,v.co.z*18),1))
    P_(temiz(o,.006 if cap else .0022,m));return f
pi=math.pi
for q in(1,-1):
    fl=(lambda q:(lambda v:q*(.03+.62*v**1.25 if q<0 else .02+.42*v**1.15)))(q);panel(fl,lambda v,q=q:q*(pi*.80-.0*v),lambda u:.40-.115*sst(0,.40,u)+.04*sst(.5,1,u)*1,KA,.012,seed=q*3+5)
    panel(lambda v,q=q:q*(pi*.78),lambda v,q=q:q*(pi-.03-.22*v**1.2),lambda u:.28+.135*u,KA,.006,seed=q*7+20,nx=110,ds=22)
    panel(lambda v,q=q:q*(.01+.10*v),lambda v,q=q:q*(pi*.36),lambda u:.405-.02*u,KR2,-.004,False,seed=q*5+31,dal=.010,am=.09)
    panel(lambda v,q=q:q*(pi*.70),lambda v,q=q:q*(pi-.02-.05*v),lambda u:.33+.09*u,KR2,-.006,False,seed=q*5+51,dal=.010,am=.09)
def sark(u,v):
    p=etek(.215-.02*v,v*.93,.40,.020,0);n=V(0,-1,0);return p+V((u-.5)*.030*(1 if v<.92 else max(.08,1-(v-.92)/.08)),0,0)+n*.004
o=grid(8,110,sark,DK,'Sarkan');bm=bmesh.new();bm.from_mesh(o.data);bm.normal_update()
if sum(f.normal.y for f in bm.faces)>0:bmesh.ops.reverse_faces(bm,faces=bm.faces)
bm.to_mesh(o.data);bm.free();P_(temiz(o,.0045,DK))
for u in(.14,.86):dikis([sark(u,v)+V(0,-.005,0) for v in np.linspace(.01,.92,80)],IP)
percin([(sark(.5,v)+V(0,-.0045,0),V(0,-1,0)) for v in(.15,.21,.27,.33)],PR,.0026)
# --- çanta
c,n=at(268,362,Hs);n=V(-.55,-.85,0).normalized();cc=etek(-1.02,.30,.46,.012,0);canta(cc+V(-.012,-.012,0),n,.108,.130,.046,DK,PR)
for dx in(-.028,.028):
    t=V(0,0,1).cross(n);p=cc+t*dx+n*.018;P(serit_:=tube([p+V(0,0,.05),p+V(0,0,.085)+n*.012,p+V(0,0,.115)+n*.012],.006,DKo,4))
# sol kalçada küçük kılıf
canta(etek(1.32,.16,.46,.010,0),V(.97,-.25,0),.040,.070,.018,DKo,PR)
# --- boyun atkısı: iç içe dökümlü halkalar + sırta düşen yırtık uç
nb=V(0,J['neck_01'][0].y-.002,0)
def atki(i,n_,seed):
    q=i/(n_-1);R0_=.078+.068*q;zt=1.690-.090*q;dr_=.060+.040*q;rr=.021+.003*math.sin(i*2.1)
    def f(u,v):
        a=u*6.283;b=v*6.283;fr=max(0,math.cos(a));bk_=max(0,-math.cos(a));R=R0_*(1+.05*math.sin(a*2+seed))+.030*fr*q+.010*bk_;z=zt-dr_*fr**1.5-.040*bk_*q*.6-.012*math.sin(a+seed)
        r=rr*(1+.28*math.sin(a*3+seed)+.0*b)+.0060*math.sin(b*2+a*2+seed)+.0022*math.sin(b*5-a*2+seed*2)+.004*MN.noise(V(math.cos(a)*3,math.sin(a)*3,b*1.3+seed*5));d=V(math.sin(a),-math.cos(a)*1.0,0);return nb+d*(R+r*math.cos(b)*.95)+V(0,0,z+r*math.sin(b)*1.45)
    o=grid(260,54,f,KR,'Atki',cyc=True);bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.00005);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free();u=o.modifiers.new('u','SUBSURF');u.levels=u.render_levels=1;P(smooth(o))
for i,sd in enumerate((.3,1.9,3.1,4.6,5.5)):atki(i,5,sd)
def uc(u,v):
    x0=(CXB-1133)/KP;gk=sst(0,.24,v);x=x0*(.50+.50*gk)+(u-.5)*(.085+.055*gk+.015*v)+.012*math.sin(v*5);z=1.665-.535*v;h=Hs.ray_cast(V(x,.7,z),V(0,-1,0));y=(h[0].y if h[0] else .10);y=max(y,.085+.03*(1-v))+.034;y=(nb.y+.066)*(1-gk)+y*gk;return V(x,y+.0085*math.sin(u*13+v*3.4+math.sin(v*4))+.0035*math.sin(u*31+1+v*5)+.012*v,z)
o=grid(130,240,uc,KR,'AtkiUc')
for _ in range(3):
    bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.smooth_vert(bm,verts=bm.verts,factor=.5,use_axis_y=True,use_axis_x=False,use_axis_z=False);bm.to_mesh(o.data);bm.free()
yirtik(o,lambda u:.98-.34*abs(u-.42)**1.0-.16*(math.sin(u*23)>.5),9.,40,.16);P_(temiz(o,.0024,KR,off=0))
