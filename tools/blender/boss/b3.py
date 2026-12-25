"""Nauthar, Derin Kâhin: alt gövdesi sekiz dokunaç, başı mürekkep balığı-insan, sırtında batık gemi kaburgaları ve mercan. Boy ~4 m."""
from arac import *
def kur():
    Y=Boss();g=rs(303)
    ET=mlz('et','kabukdeniz',0x3E5E5A,0x22403E,0x6E938A,ol=2.6,bump=.14,kenar=.2,ruf=.20,sss=.10,cat=.12);AY=mlz('ay','et',0x8A7468,0x4E3A36,0xC8AE9C,ol=8,ruf=.24,sss=.16,bump=.35,cat=.05);VT=mlz('vt','kabukdeniz',0xB89A84,0x7A5A4C,0xE6CCB4,ol=9,ruf=.28);OD=mlz('od','kabuk',0x3A3028,0x15110E,0x6E6050,ol=4,esn=.12,ruf=.7);MR=mlz('mr','et',0x8E3A34,0x4A1614,0xD0786A,ol=12,cat=.05,ruf=.6);MR2=mlz('mr2','kemik',0xC4BCA4,0x7A7462,0xECE4CE,ol=14,cat=.05);DM=mlz('dm','pas',0x4E4038,0x1E1714,0x8E6E58,ol=5);PR=mlz('pr','pirinc',0x7E7A54,0x2E4A42,0xC8A86A,ol=6);GZ=mlz('gz','',0,parla=0x7FF0DC,guc=7);IS=mlz('is','',0,parla=0x5ADCC8,guc=2.4);BZ=mlz('bz','bez',0x2A3A3A,0x101A1B,0x566A66,ol=4,ruf=.6);TR=mlz('tr','kemik',0x1E2220,0x0C0E0D,0x4E5650);MD=mlz('md','kemik',0x9A9684,0x5A584C,0xD8D4C2,ol=14);KM=mlz('km','kemik',0xB8AC8C,0x5E5644,0xE0D8BC,ol=9)
    # ---- dokunaçlar: her biri iki kademeli kıvrım, vantuzlu, dikenli sırt
    TT=[];VZ=[];ck=V(0,.05,1.30)
    acl=[-128,-95,-62,-28,18,75,122,165,-155]
    for i,a in enumerate(acl):
        a=np.radians(a+g.uniform(-5,5));c,s=np.cos(a),np.sin(a);L=g.uniform(.95,1.35);yk=g.uniform(-.5,.5);dy=V(-s,c,0);u=V(c,s,0);r0=.172;P=[[*(ck+u*.10),r0],[*(ck+u*.36+V(0,0,-.24)),r0*.98],[*(ck+u*.52+V(0,0,-.72)+dy*yk*.12),r0*.86],[*(u*(.60+.12*L)+dy*yk*.25+V(0,.05,.21)),r0*.74],[*(u*(.75+.42*L)+dy*yk*.55+V(0,.05,.12)),r0*.56],[*(u*(.72+.72*L)+dy*yk*.55+V(0,.05,.13+.25*(i%2))),r0*.40],[*(u*(.62+.88*L)+dy*(yk*.55+.28*np.sign(yk))+V(0,.05,.16+.62*(i%2))),r0*.25],[*(u*(.50+.80*L)+dy*(yk*.55+.48*np.sign(yk))+V(0,.05,.14+.72*(i%2))),r0*.14],[*(u*(.50+.70*L)+dy*(yk*.55+.36*np.sign(yk))+V(0,.05,.13+.58*(i%2))),r0*.05]]
        Q=egri(P,16);f=g.uniform(0,6);n=len(Q);t=np.linspace(0,1,n);Q[:,:3]+=np.stack([np.sin(t*14+f),np.cos(t*12+f),np.sin(t*17+f)*.4],-1)*(.030*np.sin(t*PI))[:,None];Q[:,2]=np.maximum(Q[:,2],Q[:,3]*.82);TT.append(Q)
    A=Alan((-2.3,-2.3,-.02),(2.3,2.0,1.75),.0125);kb=[]
    A.el(ck+V(0,0,.05),(.40,.34,.30),k=.12)
    for Q in TT:A.boru(Q,k=.05)
    kg=lambda v,n:.005*np.clip(1-np.abs(gur(v,7,3))*3.2,0,1)+.005*gur(v,34,3)-.003*(gur(v,18,2)>.35)
    mD=A.ag(0,.004,7,kg);Y.ekle(mD,ET,'Dokunaç');from scipy.spatial import cKDTree;kD=cKDTree(mD[0])
    # vantuzlar: dokunacın alt-iç yüzünde iki sıra
    vz=torna([(1.,-.35),(1.02,.10),(.92,.36),(.70,.40),(.55,.22),(.30,.02),(.0005,-.04)],18,n=3);pp,nn,oo=[],[],[]
    for Q in TT:
        P=Q[:,:3];T=birim(np.gradient(P,axis=0));m=P[len(P)*2//3:].mean(0);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];s=.35
        while s<d[-1]*.985:
            j=np.searchsorted(d,s).clip(1,len(P)-1);r=Q[j,3];t=T[j];e=birim(m+V(0,0,.12)-P[j]) if j>len(P)*.42 else birim(V(-P[j][0]*.4,-1.,.1));e=birim(e*.55+V(-.35,-1.,.05));e=birim(e-t*(e@t)+1e-6);w=np.cross(t,e)
            for q in(-1,1):k=birim(e+w*q*.52);o_=max(r*.33,.004);w_=mD[0][kD.query_ball_point(P[j],r*2.2+.06)]-P[j];n_=np.linalg.norm(w_,axis=1);u_=n_[(w_@k)>n_*.965];pp.append(P[j]+k*((np.median(u_) if len(u_) else r)+o_*.16));nn.append(k);oo.append(max(r*.33,.004))
            s+=max(r*.56,.012)
    Y.ekle(cogalt(vz,np.array(pp),np.array(nn),np.array(oo)),VT,'Vantuz')
    # ---- üst gövde: zayıf, solungaçlı; öne eğik
    U=Alan((-1.15,-1.15,1.15),(1.15,.75,3.05),.0062);om=V(.40,.05,2.34);govde(U,(0,.05,1.52),(0,.0,2.04),(0,-.10,2.46),om,1.46,.72,10,.07)
    KL=[('kol',-1,(-.40,.05,2.34),(-.82,.12,1.96),(-.94,-.42,2.16)),('kol',1,(.40,.05,2.34),(.86,.10,1.98),(.74,-.52,1.72))];T=[]
    for _,s,o,e,h in KL:adele(U,o,e,h,.125,k=.04)
    for s in(-1,1):
        for i in range(4):U.boru([[.10*s,-.12-.02*i,2.42-.05*i,.004],[.17*s,-.08-.03*i,2.40-.055*i,.011],[.20*s,.0,2.44-.05*i,.004]],k=.012,op='-',n=4)
    U.el((0,-.26,1.72),(.165,.17,.20),k=.05,op='-');Y.ekle(U.ag(.003,.005,8,kg),ET,'Beden')
    # karında kapanmış ikinci ağız yerine ışıklı yumurtalık: saydam kese
    J=saydam(mlz('js','jel',0x3E8A80,0x123A38,0x9AE0D0,ruf=.08),.55);K=Alan((-.35,-.40,1.45),(.35,.1,1.95),.005);K.el((0,-.17,1.72),(.165,.165,.20),k=.02);Y.ekle(K.ag(.001,.008,8),J,'Kese');q=[];g2=rs(5)
    for i in range(22):p=birim(g2.normal(size=3))*g2.uniform(.3,.82);q.append(V(0,-.17,1.72)+p*V(.14,.14,.17))
    Y.ekle(cogalt(kure((0,0,0),1.,18),q,None,g2.uniform(.014,.036,22)),IS,'Kese');Y.isikla((0,-.40,1.70),0x5ADCC8,2.2,.06)
    # ---- eller
    H=Alan((-1.35,-1.35,1.35),(1.2,-.2,2.75),.0042);ac=V(-.98,-.58,2.20);T.append(kavra(H,ac,(.05,.10,1),KL[0][4],1.75,.036));T.append(el(H,KL[1][4],(.12,-.8,.28),1.75,rot=0,ac=1.,uz=1.25));H.boru([[*KL[0][4],.055],[-.95,-.46,2.17,.06]],k=.04)
    Y.ekle(H.ag(.002,.003,12,kg),ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    # ---- baş: geriye uzanan manto, dört göz, ağız yerine dokunaç sakalı
    O=V(0,-.20,2.70);B=Alan((-.50,-.72,2.05),(.50,.85,3.45),.0040);B.boru([[0,-.06,2.40,.16],[0,-.12,2.58,.155]],k=.08);B.el(O,(.150,.165,.150),k=.05);B.boru([[*(O+V(0,.02,.06)),.165],[0,.02,2.92,.200],[0,.22,3.08,.205],[0,.44,3.12,.150],[0,.62,3.06,.070],[0,.72,2.99,.018]],k=.08,n=5)
    for s in(-1,1):
        B.boru([[.02*s,-.355,2.765,.020],[.085*s,-.335,2.800,.028],[.150*s,-.225,2.790,.022]],k=.03,n=4);B.el(O+V(.075*s,-.140,.030),(.040,.040,.028),(0,-14*s,0),.015,'-');B.el(O+V(.118*s,-.085,.100),(.022,.030,.018),(0,-14*s,0),.010,'-')
        B.boru([[.06*s,-.05,2.95,.016],[.13*s,.12,3.12,.020],[.12*s,.36,3.18,.014]],k=.03,n=4)
        # manto yüzgeçleri
        v,f=yuz(lambda u,w:np.stack([s*(.12+w*.26*np.sin(u*PI)**.7+.012*np.sin(u*30)*w),.10+u*.52,3.10-.10*u+.09*np.sin(u*9)*w*.6+.05*w],-1),90,24);Y.ekle((v,f),AY,'Baş',kal=.014)
    SK=[]
    for i in range(17):
        x=(i-8)/8;a=x*1.25;b=O+V(np.sin(a)*.115,-.115*np.cos(a)-.02,-.065-.02*np.cos(a*2));l=g.uniform(.34,.72)*(1.15-.3*abs(x));f=g.uniform(0,6);SK.append(np.array([[*b,.036],[*(b+V(.03*x,-.075,-.08)),.032],[*(b+V(.06*x+.03*np.sin(f),-.10,-.40*l)),.026],[*(b+V(.10*x+.05*np.sin(f+1),-.09+.05*np.cos(f),-.72*l)),.017],[*(b+V(.13*x+.09*np.sin(f+2),-.12+.07*np.cos(f+1),-.92*l)),.010],[*(b+V(.10*x+.13*np.sin(f+2.6),-.16+.05*np.cos(f+2),-.90*l)),.004]]))
    for P in SK:B.boru(P,k=.016,n=6)
    Y.ekle(B.ag(.0012,.004,10,lambda v,n:kg(v*1.6,n)*.45),AY,'Baş');pp,nn,oo=[],[],[]
    for P in SK:
        Q=egri(P,16);T_=birim(np.gradient(Q[:,:3],axis=0))
        for j in range(12,len(Q)-3,3):
            e=V(0,-1,.1);e=birim(e-T_[j]*(e@T_[j]));w=np.cross(T_[j],e);s=1 if j%2 else -1;k=birim(e+w*s*.55);pp.append(Q[j,:3]+k*Q[j,3]*.95);nn.append(k);oo.append(Q[j,3]*.34)
    Y.ekle(cogalt(vz,np.array(pp),np.array(nn),np.array(oo)),VT,'Baş');gz=[(O+V(.074*s,-.118,.030),.027) for s in(-1,1)]+[(O+V(.114*s,-.074,.098),.0155) for s in(-1,1)];Y.ekle(birles([kure(p,r,30) for p,r in gz]),GZ,'Baş');Y.ekle(birles([kure(p+birim(V(np.sign(p[0])*.25,-1,-.05))*r*.62,(r*.20,r*.52,r*.62),18) for p,r in gz]),TR,'Baş')
    for s in(-1,1):Y.isikla(O+V(.10*s,-.28,.04),0x7FF0DC,.8,.02)
    # ---- mercan taç ve omuz mercanları (dallanan)
    def mercan(p,d,r,l,kd,L):
        p=V(*p);d=birim(V(*d));q=p+d*l*.5+g.normal(size=3)*l*.10;e=q+birim(d+g.normal(size=3)*.35)*l*.5;L.append(tup([[*p,r],[*q,r*.86],[*e,r*.70]],None,9,4,lambda a,t:1+.16*np.sin(a*4+t*22)));L.append(kure(e,r*.78,10))
        if kd:
            for _ in range(2 if g.random()<.72 else 3):mercan(e,birim(d+g.normal(size=3)*.62+V(0,0,.12)),r*.72,l*.80,kd-1,L)
    L,L2=[],[]
    for i in range(11):a=np.radians(-100+20*i);b=V(np.sin(a)*.175,.02+.05*abs(np.sin(a)),2.93+np.cos(a)*.10);mercan(b,(np.sin(a)*.9,-.05,1.05+.2*np.cos(a)),.024,.17,3,L if i%3 else L2)
    for s in(-1,1):
        for i in range(8):mercan(V((.40+.12*g.random())*s,.10-.16*g.random()+.10,2.42-.06*g.random()),(s*g.uniform(.3,1),g.uniform(-.3,.5),1),.030,.15,3,L2 if i%2 else L)
    Y.ekle(birles(L),MR,'Mercan');Y.ekle(birles(L2),MR2,'Mercan')
    # ---- sırtta batık tekne kaburgaları, yırtık yelken, halatlar
    L=[];HP=[]
    for i in range(7):
        t=(i-3)/3;a=t*1.02;d=V(np.sin(a),.0,np.cos(a));b=V(.16*t,.26,2.10);l=1.50-.30*abs(t)
        P=[[*b,.060],[*(b+d*l*.35+V(0,.32,0)),.062],[*(b+d*l*.75+V(0,.38,.04)),.050],[*(b+d*l*1.02+V(0,.18,.04)),.034],[*(b+d*l*1.10+V(0,.0,.0)),.012 if i%2 else .026]];L.append(tup(P,None,14,12,lambda a_,t_:1+.10*np.sign(np.cos(a_*2))+.05*np.sin(a_*7+t_*30)));HP.append(egri(P,12))
    for k in(.42,.72):q=np.array([p[int(len(p)*k),:3] for p in HP]);L.append(tup(np.column_stack([egri(q,8),np.full(49,.026)]),None,10,1,lambda a,t:1+.14*np.sin(a*5+t*40)))
    Y.ekle(birles(L),OD,'Tekne kaburgası');H3=[]
    for i in range(6):a,b=HP[i][int(len(HP[i])*.86),:3],HP[i+1][int(len(HP[i+1])*.80),:3];H3.append(halat([a,(a+b)/2+V(0,0,-.20),b],.0095,10,3,10,9))
    for i in(0,2,4,6):e=HP[i][int(len(HP[i])*.93),:3];H3.append(halat([e,e+V(.02,-.03,-.35),e+V(-.03,-.05,-.8-.12*i)],.0095,12,3,14,9))
    Y.ekle(birles(H3),mlz('ht','bez',0x6E6048,0x2E261A,0xA8966E,ol=12),'Halat')
    for i in(1,3,4):
        p,q=HP[i],HP[i+1];fn=lambda u,v,p=p,q=q:(lambda a,b:a*(1-u[...,None])+b*u[...,None]+np.stack([0*u,.10*np.sin(u*PI)*np.sin(v*PI),-.05*np.sin(u*PI)],-1))(np.stack([np.interp(.90-.62*v,np.linspace(0,1,len(p)),p[:,k]) for k in range(3)],-1),np.stack([np.interp(.90-.62*v,np.linspace(0,1,len(q)),q[:,k]) for k in range(3)],-1));Y.ekle(kumas(fn,180,200,i,taban=.80,oy=.24,sik=7,delik=.24),BZ,'Yelken',kal=.004)
    # ---- asa: gemi çapası + kristal küre
    ek=birim(V(-.04,.06,1));sb=ac-ek*2.05;M=cer(ek,(1,0,0));K_=lambda m:(m[0]@M.T+sb,m[1]);D=[torna([(.0005,.0),(.03,.05),(.040,.10),(.034,.18),(.033,2.9),(.045,2.93),(.045,3.0),(.0005,3.02)],28,n=2,kes=lambda a,t:1+.10*np.sin(a*4+t*60))]
    for s in(-1,1):D+=[tup([[0,0,2.62,.045],[s*.16,0,2.60,.045],[s*.34,0,2.74,.040],[s*.42,0,2.98,.026],[s*.415,0,3.10,.006]],None,14,8),koni((s*.36,0,2.90),(s*.56,0,2.78),.036,10,(0,0,.02)),koni((s*.40,0,2.92),(s*.25,0,3.02),.026,10)]
    D+=[halka((0,0,3.22),.17,.022,(90,0,0),70,12),cubuk((0,0,2.42),(.21,.026,.026)),kure((.22,0,2.42),.036,14),kure((-.22,0,2.42),.036,14)];Y.ekle(birles([K_(m) for m in D]),DM,'Çapa asa')
    Y.ekle(K_(kure((0,0,3.22),.118,40)),GZ,'Çapa asa');Y.isikla(sb+ek*3.22+V(0,-.20,0),0x7FF0DC,3,.08);Y.ekle(K_(birles([tup([[np.cos(a)*.13,np.sin(a)*.13*.5-.0,3.22+.13*np.sin(a*2+i),.009] for a in np.linspace(0,2*PI,40)],None,8,1) for i in range(3)])),PR,'Çapa asa');Y.ekle(K_(halat([[np.cos(t*70)*.042,np.sin(t*70)*.042,1.80+.55*t] for t in np.linspace(0,1,160)],.010,1,3,1,8)),mlz('h2','bez',0x6E6048,0x2E261A,0xA8966E),'Çapa asa');Y.ekle(agir_zincir([K_(([(.0,.05,3.0)],[]))[0][0],sb+ek*2.6+V(-.30,-.03,-.10),sb+ek*2.0+V(-.18,-.05,.05),sb+ek*1.2+V(-.10,-.05,0),sb+ek*.8+V(-.26,-.05,-.18)],.036,.011),DM,'Çapa asa')
    # ---- bel: ağ, deniz kabukları, sikkeler, kurukafalar; omuzda midye
    N=[]
    for i in range(26):
        a0=i*2*PI/26
        for s in(-1,1):P=[(ck+V(np.cos(a0+s*t*.9)*(.40+.26*t),np.sin(a0+s*t*.9)*(.35+.26*t)-.0,.22-.62*t+.02*np.sin(t*18))) for t in np.linspace(0,1,20)];N.append(tup(np.column_stack([P,np.full(20,.0062)]),None,6,1))
    Y.ekle(birles(N),mlz('h3','bez',0x5E5642,0x241F16,0x9A8E6A),'Ağ');yer=[ck+V(np.cos(a)*.44,np.sin(a)*.39,.16+.03*np.sin(a*3)) for a in np.linspace(-PI*.95,-PI*.05,8)];Y.ekle(cogalt(kurukafa(),yer,np.stack([don(8,0,np.degrees(a)+90) for a in np.linspace(-PI*.95,-PI*.05,8)]),g.uniform(.55,.78,8)),KM,'Ağ');Y.ekle(halat([ck+V(np.cos(a)*.43,np.sin(a)*.38,.22) for a in np.linspace(0,2*PI,70)],.026,1,3,24,12),OD,'Ağ')
    a_,b_=yuzeyden(U.ag(),190,3,lambda c,n:((c[:,2]>2.15)&(n[:,2]>-.1)&(np.abs(c[:,0])>.18))|((c[:,1]>.05)&(c[:,2]>1.6)));Y.ekle(midye(a_,b_,.020,4),MD,'Midye');vv=A.ag();a_,b_=yuzeyden(vv,170,7,lambda c,n:(n[:,2]>.35)&(c[:,2]>.18));Y.ekle(midye(a_,b_,.022,6),MD,'Midye')
    # omuz pelerini: yosunlu bez
    Y.ekle(cuppe((0,.08),.30,.74,2.46,.95,11,.14,0,180,toh=7,on=.86,us=1.05,nu=460,nv=260,taban=.82,oy=.24,sik=11,delik=.24),BZ,'Pelerin',kal=.005)
    yy=[]
    for i in range(44):a=g.uniform(-.1,PI+.1);p=V(np.cos(a)*.42,.06+np.sin(a)*.34,2.36-.1*g.random());l=g.uniform(.3,.9);yy.append(tup([[*p,.006],[*(p+V(np.cos(a)*.10,np.sin(a)*.10,-l*.4)),.011],[*(p+V(np.cos(a)*.16+.03*np.sin(i),np.sin(a)*.18,-l)),.002]],None,6,6,lambda a,t:1+.5*np.sin(t*60)))
    Y.ekle(birles(yy),mlz('ys','sac',0x3A4A2E,0x141C10,0x6E8250),'Yosun')
    Y.bag={'Çapa asa':'asa!','Baş':'omurga!','Tekne kaburgası':'tekne!','Yelken':'tekne!','Halat':'tekne!','Kese':'omurga','Ağ':'omurga','Dokunaç':'dokunaç','Vantuz':'dokunaç'}
    Y.kem=[('omurga',[(0,.05,1.30),(0,.03,1.62),(0,.0,2.02),(0,-.04,2.42),(0,-.14,2.60),(0,-.10,3.0)])]+[('kol',[o,e,h,tuple(V(*h)+(V(0,-.20,.05) if s<0 else V(.03,-.24,.08)))]) for _,s,o,e,h in KL]
    for i,Q in enumerate(TT):k=np.linspace(0,len(Q)-1,6).astype(int);Y.kem.append(('dokunaç',[tuple(Q[j,:3]) for j in k]))
    Y.kem+=[('asa',[tuple(sb+ek*1.2),tuple(sb+ek*2.1),tuple(sb+ek*3.2)]),('manto',[(0,.10,3.02),(0,.42,3.12),(0,.70,3.0)]),('tekne',[(0,.26,2.10),(0,.60,3.1)])]
    Y.baba={'asa':'kol'};Y.kes={'dokunaç':[(1,.4),(3,.2)],'asa':[(0,.0)],'manto':[],'tekne':[(0,.10)]};Y.eklem={'dokunac':('koni',38,12)};Y.ic='et';Y.oz=950;Y.yogun={'tekne':.20,'asa':.25,'dokunaç':.26,'manto':.35,'omurga':1.5};Y.sonum=[.3,3.]
    Y.zayif=['Karnındaki ışıklı kese: patlayınca dokunaçları bir süre felç olur'];Y.kam=dict(aci=-22,lens=56,alcak=.30,isik=1.25);Y.ayr=[((0,-.25,2.78),3.0,-20,2),((0,-.2,1.75),3.2,-16,0),((-.72,-.45,3.25),3.0,-20,2),((-.1,-1.0,.72),4.4,-24,12)];return Y
