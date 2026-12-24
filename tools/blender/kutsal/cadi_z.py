"""Cadı zırhları: M-WA01…06, D-WA01…03. Korse + göğüs plakası + katlı uzun etek; etek kumaşı kalça-uyluk-baldır kemiklerini izler."""
from kit import *
Y=Yuzey('cadi');K=Y.K;T,Q,O,U,F,C,A,N=Y.T,Y.Q,Y.O,Y.U,Y.F,Y.C,Y.A,Y.N;AD=Y.B.ad;KY=K['upperarm_l'][1]
wO={'clavicle_l':.6,'upperarm_l':.4};wP={'pelvis':1};wG={'spine_03':.7,'neck_01':.3};BEL=Q.o[1]
def ay(p,f):b=len(p.parca);f();p.ayna(b)
def wE(k0=.80,cal=.55,ust=.98,alt=.52):
    def f(P):
        W=np.zeros((len(P),len(AD)));ar=yum(.03,-.09,P[:,2])*(cal>0);k=yum(ust,alt,P[:,1])*(k0+(.97-k0)*ar);s=yum(-.13+.05*ar,.13-.05*ar,P[:,0]);c=(cal+(.96-cal)*ar)*yum(.52,.10+.16*ar,P[:,1]);  # koşuda baldır geri kalkar: arka kat onunla gider
        i=AD.index;W[:,i('pelvis')]=1-k;W[:,i('thigh_l')]=k*s*(1-c);W[:,i('thigh_r')]=k*(1-s)*(1-c);W[:,i('calf_l')]=k*s*c;W[:,i('calf_r')]=k*(1-s)*c;return W
    return f
W=wE();wK_=wE(.55,0.,1.0,.6)
def wPel(P):
    W=np.zeros((len(P),len(AD)));k=yum(1.32,.80,P[:,1])*.75;W[:,AD.index('spine_03')]=1-k;W[:,AD.index('pelvis')]=k;return W
_y=Y.B.ornek(['yg_base'],['spine_03','clavicle_l','clavicle_r','neck_01','upperarm_l','upperarm_r'],sec=lambda c:c[:,1]>1.26);YH=cKDTree(_y[:,[0,2]])
def tepe(x,z,k=40):i=YH.query(np.stack(np.broadcast_arrays(x,z),-1),k)[1];return np.sort(_y[i,1],-1)[...,-8:].mean(-1)
def manto(p,rx=.172,on=.146,ar=.132,isle=.6,off=.021,mal=METAL,r=.0030,uc=.03):
    a=np.linspace(-np.pi,np.pi,33)[:-1];v=np.linspace(0,1,6);V,Az=np.meshgrid(v,a,indexing='ij');c,sn=np.cos(Az),np.sin(Az);X=(.052+(rx-.052)*V)*np.sign(sn)*np.abs(sn)**.85;Z=np.where(c>0,.058+(on+uc*g2(Az,0,.25)-.058)*V,.045+(ar-.045)*V)*c+.006;y=gaussian_filter(tepe(X,Z),(.6,1.4),mode=('nearest','wrap'));P=np.stack([X,np.minimum(y,KY+.075)+off,Z],-1);p.izgara(P,mal,None,isle*yum(1,.75,V),kapali=True,ters=True);p.boru(P[-1],r,None,kapali=True,n=4)
def iclik(p,s):
    m=s.get('ic',DERI)
    p.kabuk(T,.455,.03,-np.pi,np.pi,.004,None,nu=30,nv=12,kapali=True,r=0,mal=m,isle=0,kabar=0)
    p.tup(N,-.01,.082,.010,.006,wG,mal=m,nu=18,nv=5,r=.0026)
    b=len(p.parca);p.kabuk(O,0.02,rad(80),-np.pi,np.pi,.003,None,nu=18,nv=7,kapali=True,r=0,mal=m,isle=0,kabar=0);p.tup(U,U.L*.86,-U.L*.10,.006,.010,None,mal=m,nu=12,nv=8);p.tup(F,F.L*1.02,F.L*.05,.012,.007,None,mal=m,nu=12,nv=6);p.ayna(b)
def korse(p,s):
    iz=s.get('isle',.7);ust=lambda u:.285-.030*np.abs(u)**1.5
    p.kabuk(T,ust,lambda u:.075-.055*(1-np.abs(u))**1.15,rad(-86),rad(86),lambda h,a:.009+.004*g2(np.abs(a),rad(28),.10),None,nu=32,nv=14,r=.0032,isle=iz,kabar=0,sirt=.004)
    p.kabuk(T,lambda u:.33-.02*np.abs(u),.075,rad(94),rad(266),.009,None,nu=22,nv=9,r=.0032,isle=iz*.7,kabar=.002)
    # göğüs: kalp yakalı plaka
    p.kabuk(T,lambda u:.400-.030*np.exp(-(u/.22)**2)-.040*np.abs(u)**3,lambda u:.276-.028*(1-np.abs(u))**1.4,rad(-78),rad(78),.014,None,nu=34,nv=10,r=.0034,isle=iz,kabar=.004)
    def yan():
        for (h0,a0,h1,a1) in((.268,16,.075,9),(.262,40,.082,26),(.258,64,.085,48)):t=np.linspace(0,1,14);p.boru(T(h0+(h1-h0)*t,rad(a0+(a1-a0)*t),.0125),.0024,None,n=4)
        p.akant(T,.325,rad(30),.055,None,off=.021,r=.0020,iki=False,don=.9);p.akant(T,.135,rad(13),.07,None,off=.014,r=.0018,iki=False,don=.1)
        # yakadan omza metal dal
        t=np.linspace(0,1,10);p.boru(T(.395+.045*t,rad(58-18*t),.014+.004*np.sin(np.pi*t)),.0034*(1-.3*t),None)
    ay(p,yan)
    if s.get('manto',1):manto(p,isle=iz,mal=s.get('mmal',METAL))
    if s.get('yaka',.05):
        def yk():
            for i in range(4):a=rad(52+34*i);q=N(.040,a,.016);n=nor(N,.04,a);p.yaprak(q,unit(np.array([0,1,0])+.40*n),n,s['yaka']*(.8+.14*i),.022,wG,curl=.12,r=.0022,isle=.6,bas=.95,uc=1.5,nv=7)
        ay(p,yk)
def omuz(p,s):
    o=s['omuz'];g=o.get('b',1.);iz=s.get('isle',.7);nk=len(o['kat'])
    def f():
        p.kabuk(O,0.02,rad(58),-np.pi,np.pi,.018*g,wO,nu=20,nv=6,kapali=True,r=.0032,isle=iz,kabar=.008,ust=False)
        for j,(th,L,Wd,n,a0,a1,lf,ya) in enumerate(o['kat']):
            for i in range(n):
                t=i/max(1,n-1) if n>1 else .5;a=rad(a0+(a1-a0)*t);h=rad(th);dn=nor(O,h,a);tn=unit(O(h+.12,a,.02)-O(h,a,.02));d=unit(np.array([.86,lf,0])+tn*.30+np.array([0,0,ya*np.cos(a)]));d=unit(d-dn*min(0,np.dot(d,dn))*.9+dn*.10)
                p.yaprak(O(h,a,(.020+.0070*j)*g),d,dn,L*g*(1-.20*abs(2*t-1)**1.5),Wd*g,wO,curl=o.get('curl',-.10),yan=o.get('yan',0)*(t-.5),r=.0026,isle=iz,geri=.003,uc=o.get('uc',1.4),bas=.75,nv=8,mal=o.get('mal',METAL))
        if o.get('tas'):h,a,r,uz=o['tas'];q=O(rad(h),rad(a),.052*g);p.rozet(q,nor(O,rad(h),rad(a)),wO,r=r,uz=uz,isin=8,L=1.1)
    ay(p,f)
def yen(p,s):
    """kol: çan yen, katlı yen ya da dar"""
    k=s.get('yen')
    if not k:return
    def f():
        for z,(h0,h1,o1,kiv,mal,sark) in enumerate(k):
            p.tup(F if h0<=1.05 else U,(F.L if h0<=1.05 else U.L)*(h0 if h0<=1.05 else h0-1),(F.L if h0<=1.05 else U.L)*(h1 if h0<=1.05 else h1-1),.014+.012*z,o1+.012*z,{'lowerarm_l':.85,'upperarm_l':.15} if h0<=1.05 else None,mal=mal,nu=20,nv=8,kiv=kiv,r=.0026,isle=1.,serbest=.45,sark=sark)
    ay(p,f)
def etek(p,s):
    e=s['etek'];ac=e.get('ac',.23)*.66;E=Etek(Y,1.00,.10,ac,1.05,.92);yk=e.get('yirtik',0)
    # iç etek: tam kapalı
    a=np.linspace(-np.pi,np.pi,41)[:-1];v=np.linspace(0,1,13);V,Az=np.meshgrid(v,a,indexing='ij');y1=e.get('ic',.13);rng=np.random.default_rng(2);uc=y1+(.045*(np.arange(40)%2)+e.get('icy',.02)*rng.random(40));Hh=1.0+(uc[None]-1.0)*V;fz=np.sin(Az*13)*.5+.5*np.sin(Az*8+1);p.izgara(E(Hh,Az,-.012+.013*fz*(.12+V)),e.get('icmal',KUMAS2),W,0,golge=.60+.40*(.5+.5*fz),kapali=True,serbest=.8*V**1.6,ters=True)
    for j,(n,a0,a1,en,y0,y1,uc,mal,ast,cat,off) in enumerate(e['kat']):
        def f():
            for i in range(n):
                t=i/max(1,n-1) if n>1 else 0;ang=a0+(a1-a0)*t;p.panel(E,rad(ang),rad(en),y0,y1+e.get('dal',.03)*(i%2),W,off=off+.004*(i%2),uc=uc,mal=mal,astar=ast,yirtik=yk,serit=e.get('serit',.0026),kiv=.010,sik=7,nu=7,nv=11,ac=.30,cat=cat,tohum=j*7+i,ic=i%2==0,isle=e.get('isle',.8),dal=.008)
        if n==1 and a0 in(0,180):f()
        else:ay(p,f)
    # ön panel
    o=e.get('on')
    if o:p.panel(E,0.,rad(o[0]),1.0,o[1],W,off=o[4] if len(o)>4 else .034,uc=o[2],mal=o[3],serit=.0034,kiv=.004,nu=9,nv=14,isle=1.,ac=.35)
    return E
def kalca(p,s):
    k=s.get('kalca')
    if not k:return
    def f():
        for j,(n,L,Wd,y,ac,mal) in enumerate(k):
            for i in range(n):a=rad(22+(i+.5*(j%2))*(146/n));dn=nor(Q,y,a);p.yaprak(Q(y,a,.026+.009*(len(k)-1-j)),unit(np.array([.10*np.sin(a),-1,0])+dn*(ac+.10)),dn,L*(1-.05*i),Wd,wK_,curl=.10,r=.0028,isle=s.get('isle',.7),geri=.005,uc=1.5,bas=.82,mal=mal,nv=8)
    ay(p,f)
def eldiven(p,s):
    iz=s.get('isle',.7);w={'lowerarm_l':1};L=F.L
    def f():
        p.kabuk(F,lambda u:L*(.86-.14*np.abs(u)**1.4),lambda u:L*(.06+.05*np.abs(u)),rad(-112),rad(112),lambda h,a:.011+.012*yum(.55*L,.9*L,h),w,nu=14,nv=8,r=.0028,isle=iz,sirt=.005);p.kabuk(F,L*.70,L*.10,rad(110),rad(250),.009,w,nu=8,nv=4,r=.0022,isle=.2)
        for i in range(s.get('kolk',2)):q=F(L*(.34+.22*i),rad(6),.016);dn=nor(F,L*.5,rad(6));p.yaprak(q,unit(F.y+dn*(.30+.14*i)),dn,.085+.014*i,.022,w,curl=.10,r=.0024,isle=iz,geri=.003,nv=7)
        p.rozet(F(L*.48,0.,.022),nor(F,L*.48,0.),w,r=.007,uz=1.6,isin=6)
        h=K['hand_l'];m=(K['middle_01_l']+K['ring_01_l'])/2;ff=m-h;Le=np.linalg.norm(ff);ff=ff/Le;x=unit(K['index_01_l']-K['pinky_01_l']);n=unit(np.cross(ff,x));n=n if n[0]>0 else -n;p.yaprak(h+ff*Le*-.10+n*.021,ff,n,Le*1.05,.030,{'hand_l':1},curl=-.10,r=.0022,isle=iz,bas=.9,doruk=.3,uc=1.8,nv=7)
    ay(p,f)
def cizme(p,s):
    iz=s.get('isle',.7);w={'calf_l':1};L=C.L
    def f():
        p.kabuk(C,lambda u:L*(.90-.14*np.abs(u)**1.4),lambda u:L*(.08+.06*np.abs(u)),rad(-96),rad(96),.010,w,nu=14,nv=9,r=.0028,isle=iz,sirt=.008);q=A(A.L*1.05,0.,.008);p.yaprak(q,(0.02,-.18,1),(0,1,0),.078,.030,{'ball_l':.8,'foot_l':.2},curl=-.22,r=.0022,isle=iz,bas=.95,doruk=.2,uc=1.9,nv=7);p.yaprak(C(L*.80,0.,.018),(0,1,.06),nor(C,L*.8,0.),.105,.040,{'thigh_l':.4,'calf_l':.6},r=.0026,isle=iz,bas=.7,nv=7)
    ay(p,f)
def kemer_(p,s):
    p.kabuk(Q,lambda u:.352,lambda u:.318-.030*np.exp(-(u/.10)**2)-.006,-np.pi,np.pi,.018,wP,nu=36,nv=4,kapali=True,r=.0028,mal=s.get('kmal',METAL),isle=.8,kabar=.003);p.rozet(Q(.325,0.,.030),(0,0,1),wP,r=s.get('ktas',.0125),uz=1.55,isin=8,L=1.7)
    def f():
        for i in range(2):a=rad(18+26*i);p.yaprak(Q(.340,a,.022),unit(np.array([np.cos(a),-.50,-np.sin(a)])),nor(Q,.34,a),.062,.017,wP,r=.0020,isle=.8,geri=.002,nv=7)
    ay(p,f);z=s.get('zincir',0)
    def g():
        for k in range(z):a=rad(np.linspace(6,74+14*k,18));t=np.linspace(0,1,18);d=.040+.034*k;p.zincir(Q(np.maximum(.312-d*np.sin(np.pi*t),.14),a,.046+.006*k),wK_,r=.0013,bmal=s.get('zmal',KENAR));p.damla(Q(.312-d+.002,rad(40+7*k),.052+.006*k),.040,.0058,wK_)
        if s.get('sark',1):p.damla(Q(.300,rad(30),.044),.036,.0052,wP);p.damla(Q(.298,rad(62),.040),.040,.0052,wP)
    if z or s.get('sark',1):ay(p,g)
class Pel:
    def __init__(s,ac=.18):s.ac=ac;s.o=np.array([0,0,0.])
    def r(s,h,a):return T.r(np.clip(h-T.o[1],.16,.40),a)+s.ac*np.clip((KY-.03-h)/1.1,0,1.2)**1.1
    def __call__(s,h,a,off=0.):h,a=np.broadcast_arrays(np.asarray(h,float),np.asarray(a,float));r=s.r(h,a)+off;return np.stack([r*np.sin(a),h,r*np.cos(a)-.010],-1)
def gog(p,h=.300,r=.0125,uz=1.7,ek=.024,**k):q=T(h,0.,ek);p.rozet(q,nor(T,h,0.),None,r=r,uz=uz,**{**dict(isin=8,L=1.6),**k})
def sarkit(p,E,liste,w=None):
    for a,y,L,r,off in liste:p.damla(E(y,rad(a),off),L,r,W if w is None else w)
def kolserit(p,n,L,mal,tohum=4,wd=.040,ac=.0):
    rng=np.random.default_rng(tohum)
    def f():
        for i in range(n):a=rad(10+160*i/(n-1));q=O(rad(58),a,.026);p.yaprak(q,unit(np.array([.30+ac,-1,.14*np.cos(a)])),nor(O,rad(58),a),L*(.75+.5*rng.random()),wd,wO,mal=mal,r=0,isle=0,serbest=.4,bas=1.,doruk=.15,uc=1.1,dis=3,kub=.12,sirt=-.1)
    ay(p,f)
# ================= tasarımlar
def x_mwa01(D,s,E):p=D['armor'];gog(p);ay(p,lambda:(p.tas(T(.345,rad(26),.028),nor(T,.345,rad(26)),None,r=.007,uz=1.7),p.simsek(E,.42,rad(20),.16,.03,W,.052,mal=KENAR)));p.akant(E,.40,0.,.10,W,off=.050,r=.0022)
def x_mwa02(D,s,E):p=D['armor'];gog(p);p.akant(E,.46,0.,.11,W,off=.046,r=.0022);ay(p,lambda:p.akant(E,.34,rad(38),.10,W,off=.040,r=.0020,iki=False))
def x_mwa03(D,s,E):
    p=D['armor'];gog(p)
    def f():
        t=np.linspace(0,1,26)
        for k,(a0,a1,y0,y1) in enumerate(((20,70,.98,.42),(60,130,.96,.36))):
            y=y0+(y1-y0)*t;a=rad(a0+(a1-a0)*t+9*np.sin(t*9+k));Pp=E(y,a,.036+.004*np.sin(t*20));p.boru(Pp,.0034*(1-.6*t),W,n=4)
            for i in range(3,24,4):p.yaprak(Pp[i],unit(np.array([(-1)**i*.8,-.5,.2])),unit(Pp[i]*[1,0,1]),.034,.010,W,r=0,mal=KENAR,isle=0,ince=True,nv=5)
        for a in(24,52):p.damla(E(.70,rad(a),.050),.05,.007,W)
    ay(p,f);p.akant(E,.44,0.,.09,W,off=.046,r=.0020)
def x_mwa04(D,s,E):p=D['armor'];gog(p);ay(p,lambda:(p.akant(E,.22,rad(44),.15,W,off=.046,r=.0024,iki=False),p.akant(E,.22,rad(82),.13,W,off=.044,r=.0022,iki=False,yon=-1)))
def x_mwa05(D,s,E):p=D['armor'];gog(p,r=.013,uz=2.);kolserit(p,6,.42,KUMAS);kolserit(p,5,.26,KUMAS,9,.034,.15)
def x_mwa06(D,s,E):
    p=D['armor'];gog(p);P=Pel(.26)
    for i,(a,e,y1) in enumerate(((180,26,.10),(134,24,.12),(226,24,.12))):p.panel(P,rad(a),rad(e),KY+.010,y1,wPel,off=.030+.006*(i>0),uc=.03,mal=KUMAS,astar=KUMAS2,kiv=.016,nu=13,nv=16,tohum=i,serit=.0032,isle=1.,ac=.10)
    def f():
        p.panel(P,rad(96),rad(17),KY+.004,.16,wPel,off=.052,uc=.05,mal=KUMAS,astar=KUMAS2,kiv=.014,nu=9,nv=16,tohum=7,isle=1.)
        for k in range(3):a=rad(np.linspace(-0,62,14));t=np.linspace(0,1,14);p.zincir(T(.40-.030*k-.045*np.sin(np.pi*t*.5)[::-1]*(1+k*.4),a,.030+.004*k),None,r=.0012,bon=.0034,ara=.013,bmal=TAS)
    ay(p,f);a=np.linspace(-np.pi,np.pi,30);manto(p,rx=.180,on=.150,ar=.140,mal=KUMAS,off=.030,isle=1.)
    ay(p,lambda:p.akant(P,.24,rad(158),.17,wPel,off=.052,r=.0026,iki=False))
def x_dwa01(D,s,E):p=D['armor'];gog(p,.300,.013,1.9);p.akant(E,.24,0.,.20,W,off=.052,r=.0030);sarkit(p,E,[(0,.84,.05,.007,.052),(0,.72,.045,.006,.052),(0,.61,.05,.007,.052)]);p.zincir(E(np.linspace(.92,.55,16),0*np.linspace(0,1,16),.054),W)
def x_dwa02(D,s,E):
    p=D['armor'];gog(p,.300,.012,1.8,isin=12,L=2.2)
    for g in(-1,0,1):p.kemer(E,.62,rad(g*6.2),.036,.26,W,off=.052,r=.0022)
    for g in(1,-1):p.kemer(E,.30,rad(g*4.6),.036,.24,W,off=.052,r=.0020)
    p.rozet(E(.56,0.,.056),nor(E,.56,0.),W,r=.010,uz=1.2,isin=8,L=2.);p.rozet(E(.20,0.,.056),nor(E,.20,0.),W,r=.011,uz=1.7,isin=8,L=1.8)
    # sırtta güneş çemberi
    c=Q(.20,np.pi,.062);t=np.arange(24)*np.pi/12
    for R in(.075,.058):p.boru(c+np.stack([R*np.cos(t),R*np.sin(t),0*t],1),.0030,wK_,kapali=True)
    p.rozet(c,(0,0,-1),wK_,r=.014,uz=1.,isin=12,L=3.)
def x_dwa03(D,s,E):
    p=D['armor'];gog(p,.300,.015,1.6)
    # kalçadan inen kat kat lamel (metal pul şeritler)
    def f():
        for j in range(7):
            y=.93-.092*j
            for i in range(5):
                n=5;a=rad(32+(i+.5*(j%2))*118/n);dn=unit(E(y,a,.1)-E(y,a,0));p.yaprak(E(y,a,.030+.003*(7-j)),unit(np.array([0,-1,0])+dn*.28),dn,.150,.046+.003*j,W,curl=.05,r=.0026,isle=.7,uc=2.1,bas=.96,doruk=.3,kub=.20,sirt=.10,nv=7,geri=.004)
        for a in(20,150):p.zincir(E(np.linspace(.95,.45,14),rad(a)+0*np.linspace(0,1,14),.050),W);p.damla(E(.45,rad(a),.050),.05,.007,W)
    ay(p,f)
    for y in(.80,.62,.44):p.rozet(E(y,0.,.058),nor(E,y,0.),W,r=.0115 if y!=.62 else .008,uz=1.7,isin=6,L=1.4,mal=TAS if y!=.62 else KOR)
    p.akant(E,.24,0.,.13,W,off=.054,r=.0026)
OK=lambda b,L,uz=1.4,lf=(-.9,-.35,.25),n=4,**k:dict(b=b,uc=uz,kat=[(54,L*.85,.032,n,15,165,lf[0],.25),(36,L,.034,n,0,180,lf[1],.30),(16,L*1.05,.032,max(2,n-1),-10,190,lf[2],.38)],**k)
KUM=METAL2
T_={
 'M-WA01':dict(f=x_mwa01,isle=.6,yaka=.050,omuz=OK(1.05,.115,tas=(34,22,.013,1.3)),yen=[(.80,.30,.060,.006,KUMAS,.03)],kalca=[(4,.150,.044,.30,.16,METAL),(4,.150,.046,.255,.22,METAL)],zincir=2,etek=dict(ac=.24,icmal=KUMAS,yirtik=.03,kat=[(5,26,172,15,.96,.24,.10,KUMAS2,None,0,.020),(4,38,165,15,.96,.42,.11,KUMAS,None,0,.030),(4,24,170,14,.98,.60,.10,KUMAS2,None,0,.038)],on=(11,.34,.09,KUMAS,.044))),
 'M-WA02':dict(f=x_mwa02,isle=.9,yaka=.055,omuz=OK(1.05,.110,1.7,(-1.,-.5,.05),tas=(36,20,.013,1.3)),yen=[(.98,.18,.115,.010,KUMAS2,.10)],kalca=[(4,.140,.048,.30,.16,METAL)],zincir=0,etek=dict(ac=.24,icmal=KUMAS,kat=[(3,60,165,17,.96,.22,.07,KUMAS,None,0,.020),(3,30,150,16,.98,.30,.13,KUMAS2,None,1,.032),(1,180,180,20,.98,.24,.08,KUMAS2,None,0,.040)],on=(13,.30,.10,KUMAS,.040))),
 'M-WA03':dict(f=x_mwa03,isle=.8,yaka=.060,omuz=OK(1.02,.125,1.2,(-.7,-.1,.5),n=5,curl=.06,tas=(36,20,.008,1.7)),yen=[(.78,.42,.050,.006,KUMAS,.02)],kalca=[(5,.150,.036,.30,.18,METAL),(5,.150,.036,.25,.26,METAL)],zincir=1,etek=dict(ac=.22,icmal=KUMAS2,yirtik=.05,icy=.05,kat=[(5,28,172,14,.96,.20,.10,KUMAS,None,0,.018),(5,36,168,12,.96,.44,.10,KUMAS2,None,0,.028)],on=(11,.32,.10,KUMAS,.038))),
 'M-WA04':dict(f=x_mwa04,isle=.7,yaka=.060,omuz=OK(1.02,.115,1.3,(-.9,-.3,.35)),yen=[(1.0,.16,.120,.010,KUMAS,.11),(.80,.30,.060,.006,KUMAS2,.03)],kalca=[(3,.120,.046,.30,.14,METAL)],zincir=2,etek=dict(ac=.27,icmal=KUMAS2,kat=[(4,42,170,20,.98,.15,.05,KUMAS,KUMAS2,0,.030),(3,60,160,15,.98,.52,.08,KUMAS2,None,0,.044)],on=(9,.30,.09,KUMAS2,.030))),
 'M-WA05':dict(f=x_mwa05,isle=.5,yaka=.050,omuz=OK(1.02,.110,1.3,(-.8,-.2,.4),tas=(38,16,.009,2.)),yen=[(.95,.24,.085,.010,KUMAS,.09)],kalca=[(4,.130,.042,.30,.16,METAL)],zincir=2,etek=dict(ac=.25,icmal=KUMAS2,yirtik=.07,icy=.06,serit=0,isle=0,kat=[(6,18,172,13,.96,.16,.10,KUMAS,None,0,.018),(5,26,165,12,.97,.36,.11,KUMAS,None,0,.028),(5,20,170,11,.98,.56,.12,KUMAS,None,0,.038)],on=(9,.26,.10,KUMAS,.042))),
 'M-WA06':dict(f=x_mwa06,isle=.7,yaka=.055,omuz=OK(.98,.110,1.5,(-1.,-.5,.1),tas=(34,16,.011,1.2)),yen=[(.80,.30,.060,.006,KUMAS,.03)],kalca=[(3,.120,.046,.30,.14,METAL)],zincir=3,zmal=TAS,etek=dict(ac=.22,icmal=KUMAS2,kat=[(3,34,120,16,.97,.18,.07,KUMAS,None,0,.022),(2,26,60,13,.98,.46,.09,KUMAS2,None,0,.032)],on=(9,.28,.09,KUMAS2,.036))),
 'D-WA01':dict(f=x_dwa01,isle=.55,yaka=.062,omuz=OK(1.10,.125,1.3,(-.9,-.3,.45),n=4,tas=(36,18,.010,1.7)),yen=[(1.55,1.12,.050,.006,KUM,.02),(.98,.20,.085,.010,KUM,.10)],kalca=[(4,.170,.046,.30,.15,METAL),(4,.180,.048,.25,.22,METAL)],zincir=1,etek=dict(ac=.27,icmal=KUMAS2,kat=[(4,40,168,17,.97,.14,.07,KUMAS2,None,0,.014),(3,34,150,14,.97,.20,.12,KUM,KUMAS2,1,.028),(3,26,120,10,.98,.46,.15,KUM,KUMAS2,0,.040),(1,180,180,17,.98,.18,.07,KUMAS,None,0,.040)],on=(16,.17,.07,KUMAS,.046))),
 'D-WA02':dict(f=x_dwa02,isle=.55,yaka=.060,omuz=OK(1.06,.115,1.6,(-1.,-.4,.2),tas=(36,18,.012,1.2)),yen=[(1.0,.10,.130,.012,KUMAS,.14),(.98,.34,.090,.010,KUM,.08)],kalca=[(3,.150,.048,.30,.14,METAL)],zincir=1,etek=dict(ac=.28,icmal=KUMAS,kat=[(4,44,170,17,.97,.14,.06,KUMAS,None,0,.012),(3,40,158,11,.97,.17,.10,KUM,KUMAS,0,.024),(3,28,140,10,.98,.42,.12,KUMAS2,None,0,.034),(3,34,130,10,.98,.60,.12,KUM,KUMAS,1,.044),(1,180,180,13,.98,.20,.09,KUM,None,0,.050)],on=(12,.22,.11,KUM,.046))),
 'D-WA03':dict(f=x_dwa03,isle=.6,yaka=.066,omuz=OK(1.12,.125,1.35,(-.9,-.25,.5),n=5,tas=(36,18,.012,1.4)),yen=[(1.0,.16,.120,.012,KUMAS,.12),(.98,.45,.080,.006,KUM,.05)],kalca=[(4,.140,.050,.31,.14,METAL)],zincir=2,etek=dict(ac=.29,icmal=KUMAS,kat=[(4,46,168,18,.97,.13,.05,KUMAS,None,0,.004),(3,40,140,11,.97,.17,.09,KUM,KUMAS,0,.014),(1,180,180,17,.98,.18,.07,KUMAS,None,0,.034)],on=(16,.18,.08,KUMAS,.044))),
}
def kur(kod):
    s=T_[kod];D={y:Kit(Y) for y in('armor','gloves','boots','belt')};a=D['armor'];iclik(a,s);korse(a,s);omuz(a,s);yen(a,s);E=etek(a,s);kalca(a,s);eldiven(D['gloves'],s);cizme(D['boots'],s);kemer_(D['belt'],s);s['f'](D,s,E);return D
