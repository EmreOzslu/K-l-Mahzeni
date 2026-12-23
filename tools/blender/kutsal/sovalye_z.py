"""Şövalye zırhları: M-KA01…06, D-KA01…03. Tek kurucu, tasarım başına ayar + kendine özgü süs işlevi."""
from kit import *
Y=Yuzey('sovalye');K=Y.K;T,Q,O,U,F,Yu,C,A,N=Y.T,Y.Q,Y.O,Y.U,Y.F,Y.Y,Y.C,Y.A,Y.N;AD=Y.B.ad
wO={'clavicle_l':.55,'upperarm_l':.45};wP={'pelvis':1};wG={'spine_03':.75,'neck_01':.25}
def wBac(ust=1.02,alt=.55,k0=.62,cal=0.):
    def f(P):
        W=np.zeros((len(P),len(AD)));ar=yum(.02,-.09,P[:,2])*(cal>0);k=yum(ust,alt,P[:,1])*(k0+(.95-k0)*ar);s=yum(-.07,.07,P[:,0]);c=(cal+(.95-cal)*ar)*yum(.54,.10+.18*ar,P[:,1]);i=AD.index;W[:,i('pelvis')]=1-k;W[:,i('thigh_l')]=k*s*(1-c);W[:,i('thigh_r')]=k*(1-s)*(1-c);W[:,i('calf_l')]=k*s*c;W[:,i('calf_r')]=k*(1-s)*c;return W
    return f
def kas(h,a,g=1.):
    """dövme göğüs: pektoral, karın, yan kaburga (m)"""
    d=np.degrees(np.abs(a));al=np.where(h<.345,.050,.10)
    pec=.021*np.exp(-np.abs((d-35)/30)**3.2)*np.exp(-np.abs((h-.345)/al)**2.6);kar=0
    for hi in(.245,.190,.137):kar=kar+.0135*np.exp(-np.abs((d-13)/9.5)**3-np.abs((h-hi)/.023)**3)
    yan=0
    for i in range(4):yan=yan+.006*g2(h-.0016*(d-55),.275-.045*i,.012)*g2(d,55,15)
    return g*(pec+kar+yan)
def sirtk(h,a,g=1.):
    d=np.degrees(np.pi-np.abs(a));return g*(.016*g2(d,42,22)*g2(h,.37,.075)+.010*g2(d,16,9)*np.exp(-np.abs((h-.21)/.11)**4)-.006*g2(d,0,5))
def govde(p,s):
    g=s.get('kas',1.);ust=lambda u:.468-.030*np.abs(u)**2-.085*np.abs(u)**6;iz=s.get('isle',.8)
    p.kabuk(T,ust,lambda u:.088-.022*(1-np.abs(u))**1.2,rad(-86),rad(86),lambda h,a:.010+kas(h,a,g),None,nu=36,nv=24,r=.0042,isle=iz*.55,kabar=.0)
    p.kabuk(T,lambda u:.455-.05*np.abs(u)**4,.088,rad(94),rad(266),lambda h,a:.010+sirtk(h,a,g),None,nu=22,nv=13,r=.0042,isle=iz*.55,kabar=0,mal=METAL)
    for sg in(1,-1):p.kabuk(T,.33,.10,rad(80)*sg if sg>0 else rad(-100),rad(100) if sg>0 else rad(-80),.004,None,nu=6,nv=6,r=0,mal=DERI,isle=0)
    # üst göğüs katı: orta çizgide aşağı süzülen iki kanat plaka
    if s.get('kat',1):
        for sg in(1,-1):
            e=lambda u:(.462-.028*((u+1)/2)**2-.05*((u+1)/2)**6)
            alt=lambda u:.300-.045*np.exp(-((u+1)/.55)**2)+.050*((u+1)/2)**2.2
            f0=lambda h,a:.019+kas(h,a,g)
            if sg>0:p.kabuk(T,e,alt,rad(5),rad(80),f0,None,nu=20,nv=11,r=.0038,isle=iz,kabar=.002)
            else:p.kabuk(T,lambda u:e(-u),lambda u:alt(-u),rad(-80),rad(-5),f0,None,nu=20,nv=11,r=.0038,isle=iz,kabar=.002)
    # karın şeritleri
    for sg in(1,-1):
        for (h0,a0,h1,a1) in s.get('hat',[(.292,8,.10,34),(.255,40,.115,68)]):
            t=np.linspace(0,1,16);h=h0+(h1-h0)*t;a=rad(a0+(a1-a0)*t**1.5+7*np.sin(np.pi*t));p.boru(T(h,sg*a,.0125+kas(h,a,g)),.0034*(1-.35*t),None)
    manto(p,isle=iz)
    # gerdanlık
    for i,(h,b) in enumerate(((.012,.050),(.040,.030))):p.kabuk(N,h+.030,h-.010,-np.pi,np.pi,lambda H,a,b=b:.012+b*(yum(.09,-.02,H)),wG,nu=26,nv=4,kapali=True,r=.0034,isle=.4,kabar=.003)
    b=len(p.parca)
    yk=s.get('yaka',.075)
    if yk:
        for i in range(4):a=rad(34+36*i);q=N(.050,a,.030);p.yaprak(q,unit(np.array([0,1,0])+.42*nor(N,.05,a)),nor(N,.05,a),yk*(1.05-.12*abs(i-1.5)),.030,wG,curl=.10,r=.0026,isle=.7,bas=.95,uc=1.6)
    p.ayna(b)
_y=Y.B.ornek(['yg_base'],['spine_03','clavicle_l','clavicle_r','neck_01','upperarm_l','upperarm_r'],sec=lambda c:c[:,1]>1.38);YH=cKDTree(_y[:,[0,2]])
def tepe(x,z,k=40):
    """gövdenin (x,z) üstündeki en yüksek noktası"""
    P=np.stack(np.broadcast_arrays(x,z),-1);i=YH.query(P,k)[1];return np.sort(_y[i,1],-1)[...,-8:].mean(-1)
def manto(p,rx=.212,on=.172,ar=.156,isle=.6,off=.016,mal=METAL,r=.0038):
    """gerdanlıktan omza ve göğse inen halka plaka"""
    a=np.linspace(-np.pi,np.pi,37)[:-1];v=np.linspace(0,1,6);V,A=np.meshgrid(v,a,indexing='ij');c,sn=np.cos(A),np.sin(A);X=(.070+(rx-.070)*V)*np.sign(sn)*np.abs(sn)**.85;Zz=np.where(c>0,.075+(on-.075)*V,.055+(ar-.055)*V)*c+.012;y=tepe(X,Zz);y=gaussian_filter(y,(.6,1.6),mode=('nearest','wrap'));P=np.stack([X,np.minimum(y,1.60)+off,Zz],-1);p.izgara(P,mal,None,isle*yum(1,.75,V),kapali=True,ters=True);p.boru(P[-1],r,None,kapali=True,n=4)
def etek(p,s):
    """kalça lamelleri + yaprak tasset sıraları"""
    w=wBac(1.04,.60,.72);n=s.get('tasset',3);Lb=s.get('tL',.17)
    b=len(p.parca)
    for j in range(n):
        m=s.get('tm',[4,4,3,3])[j];y=.325-.075*j
        for i in range(m):
            a=rad(24+(i+(.5 if j%2 else 0))*(142/(m-.2)));q=Q(y,a,.018+.012*(n-1-j));dn=nor(Q,y,a);d=unit(np.array([0,-1,0])+dn*(.20+.10*j*.6)+.10*np.array([np.sin(a),0,0]));p.yaprak(q,d,dn,Lb*(1.+.10*j-.05*i),s.get('tW',.054),w,curl=.10*s.get('acil',1),r=.0034,isle=s.get('isle',.8),geri=.006,uc=1.7,bas=.80)
    p.ayna(b)
def uyluk(p,s):
    b=len(p.parca);L=Yu.L;w={'thigh_l':1}
    p.kabuk(Yu,lambda u:L*(.80-.12*np.abs(u)),L*.20,rad(-88),rad(100),.014,w,nu=16,nv=9,r=.0036,kabar=.010,sirt=.010,isle=s.get('isle',.8))
    p.kabuk(Yu,L*.70,L*.24,rad(104),rad(268),.010,w,nu=10,nv=5,r=.003,kabar=.004,isle=.3)
    q=Yu(L*.62,rad(10),.022);p.yaprak(q,-Yu.y,nor(Yu,L*.62,rad(10)),L*.40,.046,w,curl=.02,r=.0032,isle=1.,bas=.35,doruk=.45)
    p.ayna(b)
def omuz(p,s):
    b=len(p.parca);iz=s.get('isle',.8);o=s['omuz'];g=o.get('b',1.);kal=o.get('kalk',.35)
    p.kabuk(O,0.02,rad(66),-np.pi,np.pi,.026*g,wO,nu=26,nv=7,kapali=True,r=.0045,isle=iz,kabar=.010,ust=False)
    # koldan aşağı lameller
    for i in range(o.get('lam',3)):
        k=.5+.16*i;h=U.L*(.80-.17*i);p.kabuk(U,h,lambda u,h=h:h-U.L*.22-.020*(1-np.abs(u)),rad(-118),rad(118),.030-.007*i,{'clavicle_l':max(0,.5-.25*i),'upperarm_l':k},nu=16,nv=4,r=.0036,isle=iz*.8,kabar=.004)
    # yaprak katları: (tepe açısı, boy, en, sayı, a0, a1, kalkış, yayılma) · alttan üste, üstteki alttakinin kökünü örter
    nk=len(o['kat'])
    for j,(th,L,W,n,a0,a1,lf,ya) in enumerate(o['kat']):
        for i in range(n):
            t=i/max(1,n-1) if n>1 else .5;a=rad(a0+(a1-a0)*t);h=rad(th);dn=nor(O,h,a);tn=unit(O(h+.12,a,.02)-O(h,a,.02));d=unit(np.array([.86,lf,0])+tn*.30+np.array([0,0,ya*np.cos(a)]));d=unit(d-dn*min(0,np.dot(d,dn))*.9+dn*.10);q=O(h,a,(.026+.0085*j)*g)
            p.yaprak(q,d,dn,L*g*(1-.20*abs(2*t-1)**1.5),W*g,wO,curl=o.get('curl',-.10),yan=o.get('yan',0)*(t-.5),r=.0034,isle=iz,geri=.003,dis=o.get('dis',0),uc=o.get('uc',1.6),bas=.80,nv=o.get('nv',8))
    # ense tarafında yükselen siper
    for i in range(o.get('siper',3)):
        a=rad(-90+(i-(o.get('siper',3)-1)/2)*46);q=O(rad(50),a,.030*g);d=unit(np.array([-.05,1,0])+.25*nor(O,rad(50),a)*[0,0,1]);p.yaprak(q,d,unit(np.array([1.,.15,0])),.105*g*(1-.18*abs(i-1)),.040*g,wO,curl=.12,r=.0034,isle=iz,bas=.9,uc=1.7)
    p.ayna(b)
def kol(p,s):
    b=len(p.parca);iz=s.get('isle',.8);wU={'upperarm_l':1}
    p.tup(U,U.L*.62,-U.L*.10,.005,.026,None,mal=DERI,nu=12,nv=5)
    p.kabuk(U,U.L*.40,U.L*.12,rad(-105),rad(105),.012,wU,nu=14,nv=4,r=.003,isle=iz*.7)
    # dirsek
    E=K['lowerarm_l'];w={'upperarm_l':.45,'lowerarm_l':.55};n=unit(np.array([.72,-.05,-.55]));p.yaprak(E-n*.0+n*.058-np.array([0,.045,0]),(0.05,1,0),n,.105,.046,w,curl=-.35,r=.0034,isle=iz,bas=.5,doruk=.45,kub=.5)
    p.ayna(b)
def eldiven(p,s):
    b=len(p.parca);iz=s.get('isle',.8);w={'lowerarm_l':1};L=F.L
    p.kabuk(F,lambda u:L*(.93-.14*np.abs(u)**1.5),lambda u:L*(.08+.05*np.abs(u)),rad(-110),rad(110),lambda h,a:.014+.030*yum(.55*L,.95*L,h),w,nu=18,nv=10,r=.0036,isle=iz,sirt=.006)
    p.tup(F,L*1.02,L*.62,.024,.012,None,mal=DERI,nu=12,nv=4);p.kabuk(F,L*.86,L*.12,rad(108),rad(252),.010,w,nu=9,nv=5,r=.003,isle=.2)
    for i in range(s.get('kolk',3)):
        q=F(L*(.30+.20*i),rad(8),.020);dn=nor(F,L*.5,rad(8));p.yaprak(q,unit(F.y*(1)+dn*(.32+.10*i)),dn,.115+.016*i,.036,w,curl=.10,r=.0032,isle=iz,geri=.004)
    h=K['hand_l'];m=(K['middle_01_l']+K['ring_01_l'])/2;f=m-h;Le=np.linalg.norm(f);f=f/Le;x=unit(K['index_01_l']-K['pinky_01_l']);n=unit(np.cross(f,x));n=n if n[0]>0 else -n;wh={'hand_l':1}
    for j in range(3):p.yaprak(h+f*Le*(-.12+.34*j)+n*(.030-.003*j),f,n,Le*.62,.040-.003*j,wh,curl=-.18,r=.0028,isle=iz*.6,bas=.95,doruk=.3,uc=2.4,nv=6)
    for ad in('index','middle','ring','pinky'):
        for i in('01','02'):
            a=f'{ad}_{i}_l';c=f'{ad}_0{int(i[1])+1}_l'
            if a in K and c in K:d=K[c]-K[a];l=np.linalg.norm(d);p.yaprak(K[a]+n*.0125,d,n,l*1.10,.0095,{a:1},curl=-.05,r=0,isle=0,bas=.95,doruk=.3,uc=3,nv=4,ince=True)
    p.ayna(b)
def cizme(p,s):
    b=len(p.parca);iz=s.get('isle',.8);w={'calf_l':1};L=C.L
    p.kabuk(C,lambda u:L*(.96-.12*np.abs(u)**1.4),lambda u:L*(.10+.05*np.abs(u)),rad(-100),rad(100),.014,w,nu=20,nv=12,r=.0038,isle=iz,sirt=.012,kabar=.004)
    p.kabuk(C,L*.92,L*.10,rad(98),rad(262),lambda h,a:.012+.012*g2(h,.66*L,.10),w,nu=12,nv=7,r=.0032,isle=iz*.4)
    p.kabuk(C,L*.14,-L*.10,-np.pi,np.pi,.016,{'calf_l':.5,'foot_l':.5},nu=18,nv=3,r=.0030,kapali=True,isle=.2)
    # diz: kubbe yaprak + kanat
    E=K['calf_l'];wd={'thigh_l':.4,'calf_l':.6};n=unit(np.array([.14,.05,1]));q=E+n*.080
    p.yaprak(q+[0,-.085,0],(0.02,1,0),n,.205,.074,wd,curl=-.10,r=.0040,isle=iz,bas=.55,doruk=.45,kub=.55,sirt=.22,uc=1.5)
    p.yaprak(q+[0,-.050,-.010],(0.02,-1,0),n,.12,.050,w,curl=-.10,r=.0036,isle=iz,bas=.9,kub=.45)
    for sg in(1,-1):p.yaprak(E+[sg*.060,-.01,.030],(sg*.42,.55,-.55),(sg,0,.3),.105,.036,wd,curl=-.05,r=.0032,isle=iz)
    q=C(L*.66,0.,.030);p.yaprak(q,-C.y,nor(C,L*.66,0.),L*.42,.034,w,r=.003,isle=1.,bas=.4,doruk=.4)
    # sabaton: bileğe binen lameller ve sivri burun
    Lf=A.L;wf={'foot_l':1};wb={'ball_l':.8,'foot_l':.2}
    for i in range(4):h=Lf*(-.10+.32*i);p.kabuk(A,h,h+Lf*.42,rad(-104),rad(104),.016-.002*i,wf if i<3 else wb,nu=12,nv=3,r=.0028,isle=iz*.5,kabar=.003,sirt=.004)
    q=A(Lf*1.12,0.,.012);p.yaprak(q,(0.02,-.16,1),(0,1,0),.105,.046,wb,curl=-.25,r=.0030,isle=iz,bas=.98,doruk=.2,uc=2.2,kub=.40)
    p.ayna(b)
def kemer_(p,s):
    p.kabuk(Q,.365,.320,-np.pi,np.pi,.022,wP,nu=30,nv=4,kapali=True,r=.0036,mal=DERI if s.get('kemer','deri')=='deri' else METAL,isle=.5,kabar=.003)
    b=len(p.parca)
    for i in range(3):a=rad(20+30*i);q=Q(.352,a,.026);p.yaprak(q,unit(np.array([np.cos(a),-.55,-np.sin(a)])),nor(Q,.34,a),.085,.026,wP,r=.0026,isle=.8,geri=.002)
    p.ayna(b);q=Q(.338,0.,.040);p.rozet(q,(0,0,1),wP,r=s.get('ktas',.017),uz=1.25,isin=8,L=1.7)
def onkumas(p,s):
    """öndeki uzun işlemeli kumaş + yan ve arka parçalar"""
    k=s['kumas'];E=Etek(Y,1.06,.35,k.get('ac',.06));w=wBac(1.0,.45,.55,.35);yk=k.get('yirtik',0)
    def dz(a0,en,y1,uc,off,mal,**q):p.panel(E,a0,en,1.075,y1,w,off=off,uc=uc,mal=mal,yirtik=yk,serit=k.get('serit',.0034),**q)
    dz(0.,rad(k.get('on',19)),k.get('y',.42),k.get('uc',.075),.050,k.get('mal',KUMAS),astar=None,nu=11,kiv=.004,isle=1.)
    if k.get('arka',1):dz(np.pi,rad(24),k.get('ya',.42),.07,.062,k.get('mal',KUMAS),nu=11,kiv=.007)
    if k.get('yan'):
        b=len(p.parca)
        for a,en,y1,uc,c in k['yan']:p.panel(E,rad(a),rad(en),1.05,y1,w,off=k.get('yo',.030),uc=uc,mal=k.get('ymal',KUMAS),astar=k.get('astar',KUMAS2),yirtik=yk,serit=.003,kiv=.013,nu=9,nv=13,ac=.42,cat=c,isle=.7,dal=.012)
        p.ayna(b)
def goguste(p,h,r=.018,uz=1.5,isin=8,L=1.6,mal=TAS,ek=.034):q=T(h,0.,ek);p.rozet(q,nor(T,h,0.),None,r=r,uz=uz,isin=isin,L=L,mal=mal)
def aynala(p,f):b=len(p.parca);f();p.ayna(b)
def kur(kod):
    s=TAS_[kod];D={y:Kit(Y) for y in('armor','gloves','boots','belt')};a=D['armor'];govde(a,s);etek(a,s);uyluk(a,s);omuz(a,s);kol(a,s);onkumas(a,s);eldiven(D['gloves'],s);cizme(D['boots'],s);kemer_(D['belt'],s);s['sus'](D,s);return D
class Pel:
    """sırt pelerini yüzeyi · h dünya yüksekliği"""
    def __init__(s,ac=.16):s.ac=ac;s.o=np.array([0,0,0.])
    def r(s,h,a):return T.r(np.clip(h-T.o[1],.16,.44),a)+s.ac*np.clip((1.44-h)/1.1,0,1.2)**1.2
    def __call__(s,h,a,off=0.):h,a=np.broadcast_arrays(np.asarray(h,float),np.asarray(a,float));r=s.r(h,a)+off;return np.stack([r*np.sin(a),h,r*np.cos(a)-.012],-1)
def wPel(P):W=np.zeros((len(P),len(AD)));k=yum(1.42,.85,P[:,1])*.75;W[:,AD.index('spine_03')]=1-k;W[:,AD.index('pelvis')]=k;return W
# ================= tasarımlar
def om_tas(p,h,a,r,uz=1.,mal=TAS,isin=8,L=1.2,ek=.040):aynala(p,lambda:p.rozet(O(rad(h),rad(a),ek),nor(O,rad(h),rad(a)),wO,r=r,uz=uz,mal=mal,isin=isin,L=L))
def diztas(D,r=.011,uz=1.5,mal=TAS):p=D['boots'];aynala(p,lambda:p.rozet(K['calf_l']+unit(np.array([.14,.05,1]))*.132,(.14,.2,1),{'thigh_l':.4,'calf_l':.6},r=r,uz=uz,isin=6,mal=mal))
def koltas(D,r=.010,mal=TAS):p=D['gloves'];aynala(p,lambda:p.rozet(F(F.L*.80,0.,.038),nor(F,F.L*.8,0.),{'lowerarm_l':1},r=r,isin=6,mal=mal))
def eteks(p,h,a,r,mal=TAS,ek=.066,uz=1.6):aynala(p,lambda:p.tas(Q(h,rad(a),ek),nor(Q,h,rad(a)),wBac(1.04,.6,.72),r=r,uz=uz,mal=mal))
def gakant(p,**k):
    d=dict(r=.0026,iki=False);d.update(k);aynala(p,lambda:(p.akant(T,.335,rad(33),.085,None,off=.058,don=.5,**d),p.akant(T,.19,rad(62),.07,None,off=.017,yon=-1,**d)))
def onF(p,y0,y1,s,off=.0):
    """ön kumaşın üstüne motif: yerel düzlem"""
    k=s['kumas'];E=Etek(Y,1.06,.35,k.get('ac',.06));return E,wBac(1.0,.45,.55,.35)
def ondal(p,s,y,b,off=.058,**q):E,w=onF(p,0,0,s);p.akant(E,y,0.,b,w,off=off,r=.0024,**q)
def s_dka01(D,s):
    p=D['armor'];goguste(p,.372,.020,1.7);gakant(p);om_tas(p,32,20,.013,1.4,ek=.066);eteks(p,.21,40,.011);diztas(D);koltas(D);ondal(p,s,.55,.10)
def s_dka02(D,s):
    p=D['armor'];q=T(.385,0.,.030);p.yaprak(q+[0,.03,0],(0,-1,.1),nor(T,.38,0.),.15,.030,None,r=.003,mal=METAL2,isle=0,bas=.5,doruk=.35);goguste(p,.385,.013,1.6,6);gakant(p,kat=2)
    om_tas(p,44,14,.036,1.,isin=12,L=.75,ek=.098);b=D['belt'];b.rozet(Q(.338,0.,.052),(0,0,1),wP,r=.030,uz=1.,isin=12,L=.8);diztas(D,.013,1.);koltas(D);eteks(p,.22,40,.009,KOR);ondal(p,s,.53,.11,kat=2)
def s_dka03(D,s):
    p=D['armor'];goguste(p,.380,.014,1.8,8,2.2);gakant(p,r=.0030);om_tas(p,24,25,.012,1.5,ek=.064);diztas(D);koltas(D);E,w=onF(p,0,0,s)
    for sg in(-1,0,1):p.kemer(E,.70,rad(sg*9.5),.040 if sg else .048,.24 if sg else .29,w,off=.058,r=.0030)
    p.rozet(E(.62,0.,.060),(0,0,1),w,r=.010,uz=1.8,isin=6)
    for sg in(1,-1):p.kemer(T,.14,rad(sg*15),.045,.13,None,off=.022,r=.0024)
def s_mka01(D,s):
    p=D['armor'];goguste(p,.36,.011,1.5,8,2.2);om_tas(p,36,22,.026,1.,isin=8,L=.6,ek=.064);diztas(D,.009);ondal(p,s,.55,.10);gakant(p,kat=1,r=.0030)
    aynala(p,lambda:[p.civi(T(.34+.022*i,rad(62+i*2),.030),nor(T,.34,rad(62)),None,r=.0055) for i in range(4)])
def yilan(p,yol,r,w,L=.075,g=1):
    """kabartma yılan: gövde borusu + iki çeneli baş + yeşim göz"""
    y=np.asarray(yol,float);t=np.linspace(0,1,len(y));p.boru(y,r*(.25+.75*np.sin(np.pi*np.clip(t*.55+.12,0,1))),w,METAL2,n=6);d=unit(y[-1]-y[-2]);n=unit(np.array([.35*g,1,.3])-d*np.dot([.35*g,1,.3],d));q=y[-1]-d*.012;x=np.cross(n,d)
    p.yaprak(q+n*r*.4,d,n,L,r*2.0,w,curl=-.22,r=.0020,mal=METAL2,isle=0,bas=.75,doruk=.35,kub=.6,sirt=.25,uc=2.2,nv=7);p.yaprak(q-n*r*.3,unit(d-n*.38),-n,L*.82,r*1.5,w,curl=-.1,r=.0016,mal=METAL,isle=0,bas=.8,kub=.4,nv=6)
    for sg in(1,-1):p.tas(q+d*L*.34+n*r*1.15+x*sg*r*1.15,unit(n+x*sg*.9),w,r=.0055,uz=1.2,yuva=False);p.yaprak(q+n*r*.8+x*sg*r*.8,unit(-d+n*.7+x*sg*.4),n,L*.5,r*.5,w,r=0,mal=KENAR,isle=0,nv=5,ince=True)
def s_mka02(D,s):
    p=D['armor'];goguste(p,.35,.012,2.2,4,1.6);om_tas(p,58,12,.011,1.6,ek=.05)
    def f():
        t=np.linspace(0,1,16);a=rad(205-215*t);h=rad(44-16*np.sin(np.pi*t));yilan(p,O(h,a,.058+.012*np.sin(t*9)),.014,wO)
    aynala(p,f);E,w=onF(p,0,0,s);p.pullar(E,1.02,.56,-rad(20),rad(20),17,6,w,.060,dar=.45,uz=2.3);aynala(p,lambda:p.pullar(T,.27,.10,rad(30),rad(80),8,6,None,.018,uz=2.2));aynala(D['boots'],lambda:D['boots'].pullar(C,C.L*.62,C.L*.22,rad(34),rad(96),9,4,{'calf_l':1},.022,uz=2.2));diztas(D,.010)
def s_mka03(D,s):
    p=D['armor'];goguste(p,.36,.012,1.4,8,1.8);om_tas(p,42,20,.013,1.,ek=.064)
    def yer(rng):h=rad(rng.uniform(0,46));a=rad(rng.uniform(-60,215));return O(h,a,.050+.012*rng.random()),nor(O,h,a)
    aynala(p,lambda:p.yosun(yer,230,wO,.029))
    def yer2(rng):a=rad(rng.uniform(20,150));h=rng.uniform(.22,.33);return Q(h,a,.052),nor(Q,h,a)
    aynala(p,lambda:p.yosun(yer2,40,wBac(1.04,.6,.72),.014,tohum=5))
    E,w=onF(p,0,0,s);f=yerel(E,.56,0.)
    for g in(1,-1):
        for k,(x,yy) in enumerate(((.035,.10),(.055,.055),(.030,.145))):t=np.linspace(0,1,9);p.kivrim(f,np.stack([g*x*t**.7,yy*.5+yy*.8*t**1.5],1),.0030,w,.059)
        t=np.linspace(0,1,7);p.kivrim(f,np.stack([g*.03*t,-.05-.035*t],1),.0028,w,.059)
    p.kivrim(f,np.stack([0*np.linspace(0,1,8),np.linspace(-.07,.17,8)],1),.0045,w,.059);aynala(p,lambda:[p.tas(T(h,rad(a),.020+kas(h,rad(a))),nor(T,h,rad(a)),None,r=.0065,uz=1.) for h,a in((.40,58),(.345,66),(.30,70),(.25,60))]);diztas(D,.009,1.);gakant(p,kat=1)
def s_mka04(D,s):
    p=D['armor'];goguste(p,.31,.011,2.,4,2.);aynala(p,lambda:(p.simsek(T,.385,rad(26),.135,.030,None,.046,don=-1.0),p.simsek(T,.22,rad(36),.095,.022,None,.028,don=-.35),p.simsek(O,rad(30),rad(30),.12,.030,wO,.068,don=1.1),p.simsek(Yu,Yu.L*.50,rad(6),.13,.022,{'thigh_l':1},.040)));b=D['boots'];aynala(b,lambda:b.simsek(C,C.L*.50,rad(4),.15,.024,{'calf_l':1},.040));ondal(p,s,.55,.07,kat=1)
def s_mka05(D,s):
    p=D['armor'];goguste(p,.36,.011,2.3,6,1.9);P=Pel(.17)
    for i,(a,e,y1) in enumerate(((180,24,.52),(142,17,.44),(218,17,.46),(160,15,.36),(200,15,.38))):p.panel(P,rad(a),rad(e),1.45,y1,wPel,off=.028+.012*(i%3),uc=.06,mal=KUMAS2,yirtik=.09,serit=0,kiv=.014,nu=9,nv=14,tohum=i+3,isle=0)
    def f():
        rng=np.random.default_rng(4)
        for i in range(5):a=rad(18+36*i);q=O(rad(60),a,.036);p.yaprak(q,unit(np.array([.18,-1,.12*np.cos(a)])),nor(O,rad(60),a),.30+.16*rng.random(),.044,wO,mal=KUMAS2,r=0,isle=0,serbest=.45,bas=1.,doruk=.12,uc=1.1,dis=3,kub=.12,sirt=-.1)
        p.kemer(O,rad(52),rad(8),.055,.075,wO,off=.066,r=.0028)
    aynala(p,f);aynala(p,lambda:(p.kemer(T,.30,rad(28),.055,.12,None,off=.054,r=.0030),p.kemer(T,.12,rad(16),.045,.12,None,off=.024),p.kemer(Yu,Yu.L*.34,rad(8),.055,.16,{'thigh_l':1},off=.040)));b=D['boots'];aynala(b,lambda:b.kemer(C,C.L*.28,0.,.045,.14,{'calf_l':1},off=.042));om_tas(p,34,18,.009,2.2,ek=.066);diztas(D,.009,2.)
def s_mka06(D,s):
    p=D['armor'];om_tas(p,38,18,.016,1.,isin=8,L=.8,ek=.066);gakant(p,r=.0032);ondal(p,s,.53,.11)
    # göğüste kanat açan anka
    q=T(.36,0.,.040);goguste(p,.352,.010,1.3,0);aynala(p,lambda:[p.yaprak(T(.365+.010*i,rad(4),.044),unit(np.array([1,.05+.34*i,-.28])),nor(T,.36,rad(12)),.105-.012*i,.012,None,curl=-.12,yan=.18,r=0,mal=KENAR,isle=0,ince=True,kub=.4) for i in range(5)]);p.yaprak(q+[0,.018,0],(0,1,.05),nor(T,.36,0.),.050,.011,None,r=0,mal=KENAR,isle=0,ince=True);[p.yaprak(q-[0,.018,0],unit(np.array([.35*g,-1,0])),nor(T,.36,0.),.070,.011,None,r=0,mal=KENAR,isle=0,ince=True) for g in(-1,0,1)];diztas(D,.010,1.);koltas(D,.009)
def kt(*a):return list(a)
GOV=kt((58,.140,.048,4,15,165,-1.0,.25),(38,.150,.050,5,-2,182,-.55,.28),(18,.150,.050,4,-15,195,-.10,.30))
TAS_={
 'D-KA01':dict(isle=.9,omuz=dict(b=1.24,curl=-.10,siper=3,lam=3,kat=kt((58,.150,.046,4,15,165,-1.0,.25),(38,.165,.048,5,-2,182,-.50,.30),(18,.165,.046,4,-15,195,-.02,.35),(5,.150,.040,3,-40,220,.55,.40))),tL=.200,kumas=dict(on=16,y=.40,uc=.085,ac=.08,yan=[(88,15,.24,.10,True),(124,17,.22,.12,False)]),sus=s_dka01),
 'D-KA02':dict(isle=.9,omuz=dict(b=1.30,curl=-.16,siper=2,lam=4,uc=2.0,kat=kt((60,.135,.058,4,10,170,-1.1,.2),(40,.140,.062,4,0,180,-.70,.25),(20,.125,.060,4,-20,200,-.25,.35),(6,.115,.040,2,-20,200,.75,.5))),tL=.200,tW=.058,kumas=dict(on=16,y=.40,uc=.085,ac=.08,astar=KUMAS2,yan=[(84,15,.24,.10,True),(122,18,.20,.13,False)],ymal=KUMAS2),sus=s_dka02),
 'D-KA03':dict(isle=.8,omuz=dict(b=1.16,curl=-.06,siper=2,lam=3,uc=1.25,nv=8,kat=kt((60,.180,.032,6,10,170,-1.05,.25),(44,.200,.033,6,0,180,-.55,.30),(28,.215,.033,6,-10,190,-.10,.35),(12,.205,.030,5,-25,205,.40,.42))),tL=.215,tW=.050,kumas=dict(on=19,y=.36,uc=.090,ac=.09,yan=[(78,14,.26,.10,False),(106,14,.20,.12,True),(134,15,.22,.12,False)]),sus=s_dka03),
 'M-KA01':dict(isle=.55,omuz=dict(b=1.28,curl=.02,siper=2,lam=3,uc=1.35,kat=kt((58,.130,.060,3,15,165,-.95,.2),(38,.160,.062,4,0,180,-.35,.25),(16,.185,.058,3,-10,190,.18,.35))),tm=[4,3,3],tL=.165,tW=.064,kumas=dict(on=15,y=.44,uc=.08,yirtik=.03,ya=.46),kemer='metal',sus=s_mka01),
 'M-KA02':dict(isle=.5,omuz=dict(b=1.16,curl=-.18,siper=2,lam=4,kat=GOV),tm=[4,4,3],tL=.165,kumas=dict(on=19,y=.46,uc=.05,yirtik=.05,ya=.48,yan=[(118,18,.40,.06,False)],yo=.04),sus=s_mka02),
 'M-KA03':dict(isle=.55,omuz=dict(b=1.24,curl=-.14,siper=2,lam=3,uc=2.,kat=GOV[:2]),tm=[4,3,3],tL=.170,tW=.062,kumas=dict(on=18,y=.42,uc=.08,yirtik=.015,ya=.44),sus=s_mka03),
 'M-KA04':dict(isle=.7,omuz=dict(b=1.20,curl=.10,siper=3,lam=3,uc=1.05,kat=kt((58,.150,.046,4,15,165,-.9,.3),(38,.190,.046,4,0,180,-.25,.4),(18,.225,.042,3,-10,190,.38,.5))),tm=[4,4,3],tL=.180,tW=.052,kumas=dict(on=12,y=.42,uc=.13,ya=.44),sus=s_mka04),
 'M-KA05':dict(isle=.7,omuz=dict(b=1.16,curl=.02,siper=3,lam=3,uc=1.3,kat=kt((40,.150,.050,4,0,180,-.5,.3),(18,.165,.046,3,-15,195,.15,.4))),tm=[4,3,3],tL=.170,kumas=dict(on=15,y=.40,uc=.06,mal=KUMAS2,yirtik=.09,serit=0,ya=.42),sus=s_mka05),
 'M-KA06':dict(isle=.95,omuz=dict(b=1.26,curl=-.06,siper=2,lam=3,uc=1.45,kat=kt((58,.150,.044,5,12,168,-1.0,.25),(40,.170,.044,5,0,180,-.45,.3),(22,.185,.042,5,-12,192,.08,.38))),tm=[4,4,3],tL=.175,kemer='metal',kumas=dict(on=16,y=.40,uc=.085,ya=.42),sus=s_mka06),
}
