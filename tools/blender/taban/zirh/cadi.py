"""Fırtına Cadısı zırh takımı · gece çeliği, gümüş kenar, tüy ve hilal dili. Deri korse, tüy omuzluk ve palto (yg_govde, yg_etek) altta kalır."""
from ortak import *
B=Beden('cadi');K=B.k;D={}
def par(ad):return D.setdefault(ad,Ag(B))
def aynali(ad,f):p=par(ad);b=len(p.parca);f(p);p.ayna(b)
rad=np.radians
govde=B.ornek(['yg_base','yg_govde'],['pelvis','spine_01','spine_02','spine_03','clavicle_l','clavicle_r'],sec=lambda c:(c[:,1]<1.27)&(np.abs(c[:,0])<.19)|(np.abs(c[:,0])<.125)&(c[:,1]<1.42)&(np.abs(c[:,2]-.02)<.17))
T=Silindir(govde,(0,.95,0.0),(0,1.40,0.0),(0,0,1),yay=(1.6,5),sis=(1,3))
kalca=B.ornek(['yg_base','yg_etek','yg_govde'],['pelvis','thigh_l','thigh_r','spine_01'],sec=lambda c:(c[:,1]>.70)&(c[:,1]<1.12))
Q=Silindir(kalca,(0,.70,0.),(0,1.06,0.),(0,0,1),yay=(2,5),sis=(1,4))
omuz=B.ornek(['yg_base'],['clavicle_l','upperarm_l','spine_03'],sec=lambda c:np.linalg.norm(c-K['upperarm_l'],axis=1)<.14)
OM=K['upperarm_l']+np.array([-.02,-.03,0]);O=Kure(omuz,OM,ust=(.62,.78,0),on=(0,0,1),yay=(4,8),sis=(2,4))
F=Silindir(B.ornek(['yg_base','yg_eldiven'],['lowerarm_l','hand_l']),K['hand_l'],K['lowerarm_l'],(1,.3,-.4),yay=(1.8,4),sis=(1,3))
C=Silindir(B.ornek(['yg_base','yg_cizme'],['calf_l','foot_l']),K['foot_l'],K['calf_l'],(.08,0,1),yay=(1.8,4),sis=(1,3))
BAS=K['head']+np.array([0,.035,.0]);H=Kure(np.concatenate([B.ornek(['yg_base'],['head'],sec=lambda c:c[:,1]>1.55),B.ornek(['yg_sac'],['head'],sec=lambda c:(c[:,1]>1.60))]),BAS,yay=(3,5),sis=(2,4))
wO={'clavicle_l':.6,'upperarm_l':.4};wK={'head':1};w3={'spine_03':1}
def tuy(p,k,d,L,en,w,egri=(0,0,0),duz=(0,.2,1),mal=METAL,sirt=KENAR,isle=.4,kal=.006,m=10):
    """metal tüy: ortası geniş, ucu keskin"""
    t=np.linspace(0,1,m)[:,None];y=np.asarray(k)-unit(d)*.012+unit(d)*L*t+np.asarray(egri)*L*t**2
    p.bicak(y,lambda q:en*np.sin(np.pi*np.clip(q*.80+.17,0,1))**.75+.0008,lambda q:kal*(1-.8*q)+.0008,duz,w,isle=isle,mal=mal,sirtmal=sirt)

# ---- korse: bel altı lameller ve göğüs plakası (tek parça, düz hatlı)
def korse(p,isle):
    p.plaka(T,lambda u:.270-.030*np.abs(u)**1.4,lambda u:.085-.045*(1-np.abs(u)**1.2),rad(-84),rad(84),.006,None,nu=34,nv=13,kabar=.002,sirt=.007,isle=isle,kenar=.0038)
    p.plaka(T,lambda u:.29+.05*(1-u*u),.095,rad(98),rad(262),.006,None,nu=26,nv=9,kabar=.004,isle=isle*.7,kenar=.0038)
    for s in(1,-1):
        for h in(.13,.19,.25):t=np.linspace(0,1,5);p.boru(T(h,s*rad(82+20*t),.016),.0042,None,DERI)
korse(par('armor_0_1'),.3);korse(par('armor_2_6'),1.)
def gogus(p,isle):
    p.plaka(T,lambda u:.385-.035*(1-np.abs(u))**2,lambda u:.262-.034*np.abs(u)**1.4,rad(-72),rad(72),lambda u,v:.011-.003*v,None,nu=34,nv=9,kabar=.006,sirt=.007,isle=isle,kenar=.0042)
gogus(par('armor_1_1'),.3);gogus(par('armor_2_6'),1.)
def serit(p):  # göğüs plakasını izleyen çift kıvrım
    for s in(1,-1):
        t=np.linspace(0,1,14);p.boru(T(.360-.115*t**1.2,s*rad(50)*(1-t)**.75+s*.015,.024+.005*np.sin(np.pi*t)),.0028,None);p.boru(T(.225-.13*t,s*(rad(46)*(1-t)**1.2+.02),.018),.0024,None)
serit(par('armor_2_6'))
# göğüs taşı: hilal ve damla
def arma(p,b,n):
    q=T(.300,0.,.030);k=unit(T(.300,0.,.2)-q);p.tas(q,k,None,r=.0135*b,uz=1.6)
    a=rad(np.linspace(-150,-30,16));p.bicak(np.stack([q[0]+.036*b*np.cos(a),q[1]+.006+.036*b*np.sin(a),q[2]-.002-.012*np.abs(np.cos(a))**2],1),lambda t:.0075*b*np.sin(np.pi*t)+.0008,lambda t:.0035+0*t,(0,1,0),None,mal=KENAR)
    for s in(1,-1):
        for i in range(n):tuy(p,T(.305+.012*i,s*.10,.028),(s*1,.32+.42*i,-.10-.05*i),(.075-.012*i)*b,.0062*b,None,egri=(0,.18,-.28),duz=(0,1,0),mal=KENAR,sirt=None,kal=.003)
arma(par('armor_2_3'),.85,1);arma(par('armor_4_4'),1.,2);arma(par('armor_5_6'),1.15,3)
# omuz: küçük kubbe + üst üste binen metal tüyler
def kubbe(p,h1,off,isle,kn=.0042):
    h=np.linspace(0,rad(h1),7);a=np.linspace(0,2*np.pi,20,endpoint=False);X,A=np.meshgrid(h,a,indexing='ij');v=X/rad(h1);R=O(X*(1+.12*np.cos(2*A)),A,off+.008*np.sin(np.pi*v));p.izgara(R,METAL,wO,isle*yum(1,.7,v),golge=.75+.25*yum(0,.4,v),kapali=True);p.boru(R[-1],kn,wO,kapali=True)
def omuztuy(p,n,L,en,off,kat,mal=METAL,sirt=KENAR,kalk=.25):
    for j in range(kat):
        for i in range(n):
            a=rad(90)+(i-(n-1)/2)*.40;k=O(rad(34+16*j),a,off+.006*(kat-j));d=unit(O(rad(58+16*j),a,off)-k);d=unit(d+np.array([.55,kalk-.35*j,-.25]));tuy(p,k,d,L*(1-.16*abs(i-(n-1)/2))*(1-.10*j),en,wO,egri=(.05,-.22+.35*kalk,-.12),duz=np.cross(d,O(rad(40),a,.2)-O(rad(40),a,0)),mal=mal,sirt=sirt)
aynali('armor_0_1',lambda p:kubbe(p,48,.050,.3))
aynali('armor_2_3',lambda p:(kubbe(p,46,.052,1.),omuztuy(p,4,.10,.017,.046,1)))
aynali('armor_4_4',lambda p:(kubbe(p,46,.054,1.),omuztuy(p,5,.13,.019,.048,2,kalk=.35)))
aynali('armor_5_6',lambda p:(kubbe(p,46,.056,1.),omuztuy(p,4,.165,.030,.050,2,kalk=.6)))
aynali('armor_6_6',lambda p:omuztuy(p,2,.20,.020,.058,1,mal=KENAR,sirt=KOR,kalk=1.5))
aynali('armor_3_6',lambda p:p.tas(O(rad(8),rad(60),.064),O(rad(8),rad(60),.2)-O(rad(8),rad(60),.06),wO,r=.011,uz=1.))
# yüksek yaka: enseden açılan iki kanat
def yaka(p,yk,mal):
    n=11;t=np.linspace(0,1,n);a=rad(28+118*t);r=.098+.012*np.sin(np.pi*t);ta=np.stack([r*np.sin(a),1.405+.028*t,.004+r*np.cos(a)*.95],1);boy=yk*(.10+.90*np.sin(np.pi*np.clip(t*.80+.06,0,1))**1.3);yon=unit(np.stack([np.sin(a)*.55,np.ones(n),np.cos(a)*.40-.10],1));P=np.stack([ta+yon*(boy*v)[:,None]+np.stack([np.sin(a),0*a,np.cos(a)],1)*(.022*v**2) for v in np.linspace(0,1,6)]);w={'spine_03':.7,'neck_01':.3};p.izgara(P,METAL,w,yum(0,.2,np.linspace(0,1,6))[:,None]*yum(1,.8,np.linspace(0,1,6))[:,None]*np.ones(n));p.boru(np.concatenate([P[::-1,0],P[0,1:-1],P[:,-1]]) if False else P[-1],.0040,w,mal);p.boru(P[:,0],.0034,w);p.boru(P[:,-1],.0034,w)
aynali('armor_3_4',lambda p:yaka(p,.095,KENAR));aynali('armor_5_5',lambda p:yaka(p,.125,KENAR));aynali('armor_6_6',lambda p:yaka(p,.145,KOR))
# kalça yaprakları
def kalcay(p,n,uz,isle):
    for i in range(n):
        a0=30+26*i;b=.30-.012*i
        p.plaka(Q,b,lambda u,i=i:b-uz*(1-.12*i)*(1-.85*np.abs(u)**1.5),rad(a0),rad(a0+38),lambda u,v,i=i:.018+.006*i+.016*v,{'pelvis':.55,'thigh_l':.45},nu=14,nv=9,kabar=.006,sirt=.005,isle=isle,kenar=.0036)
aynali('armor_2_3',lambda p:kalcay(p,2,.13,.9));aynali('armor_4_6',lambda p:kalcay(p,3,.17,1.))
# çift kuyruklu pelerin
def pelerin(p,alt,en,cift,serit):
    nu,nv=22,18;u=np.linspace(-1,1,nu);v=np.linspace(0,1,nv);U,V=np.meshgrid(u,v);uc=alt+cift*(1-np.abs(np.abs(u)-.55)/.55)*-1+.03*np.abs(np.sin(u*17));h=1.405+(uc[None]-1.405)*V;x=U*(.135+en*V**.8);z=-(.115+.035*np.cos(U*1.4))-.13*V**1.2-.034*np.exp(-((h-1.20)/.13)**2)-.013*np.sin(U*10+V)*(.15+V)+.045*(1-V)**6;P=np.stack([x,h,z],-1)
    k=yum(1.35,.7,h).reshape(-1);W=np.zeros((nu*nv,len(B.ad)));W[:,B.ad.index('spine_03')]=1-.75*k;W[:,B.ad.index('pelvis')]=.75*k;p.izgara(P,KUMAS,lambda q:W,1.,golge=.55+.45*(.5+.5*np.sin(U*10+V)),serbest=V**1.4)
    if serit:
        for e,s in((P[:,0],v**1.4),(P[:,-1],v**1.4),(P[-1],np.ones(nu))):
            i=np.array([np.argmin(np.linalg.norm(P.reshape(-1,3)-q,axis=1)) for q in e]);p.boru(e,.0036,lambda q,i=i:np.repeat(W[i],4,0),KENAR,serbest=s)
pelerin(par('armor_3_4'),.62,.12,.10,False);pelerin(par('armor_5_6'),.42,.17,.16,True)
# fırtına halkası: sırtta kırık halka, dışına şimşek kıymıkları
def halka(p,parca,R,kiy,mal):
    m=np.array([0,1.42,-.205])
    for a0,a1 in parca:
        a=rad(np.linspace(a0,a1,16));f=lambda r:m+np.stack([r*np.sin(a),r*np.cos(a),-.03*np.cos(a)],1);p.bicak(f(R),lambda t:.011*np.sin(np.pi*np.clip(t*.94+.03,0,1))**.5+.001,lambda t:.005+0*t,np.stack([np.sin(a),np.cos(a),0*a],1),w3,isle=1.,mal=METAL);p.boru(f(R+.013),.0032,w3,KENAR);p.boru(f(R-.017),.0030,w3,mal)
    for i,g in enumerate(kiy):
        a=rad(g);d=np.array([np.sin(a),np.cos(a),-.12]);o=np.cross(d,(0,0,1));L=.16 if i%2==0 else .11;k=m+d*(R+.022);t=np.linspace(0,1,9);zz=np.array([0,.5,.9,.1,-.7,-.2,.5,.2,0])*.012;p.bicak(k+d*(L*t)[:,None]+o*zz[:,None],lambda q:.017*(1-q)**.8+.0008,lambda q:.006*(1-q)+.0006,o,w3,isle=0,mal=KENAR if i%2==0 else mal,sirtmal=None)
halka(par('armor_5_5'),[(-118,-22),(22,118)],.205,(-74,-40,40,74),KENAR)
halka(par('armor_6_6'),[(-135,-52),(-40,40),(52,135)],.245,(-96,-46,0,46,96),KOR)

# ---- baş: saçı örtmeyen taç
def cember(p,off,kal,mal=KENAR,a=168,yuk=62):
    t=rad(np.linspace(-a,a,40));p.boru(H(rad(yuk)-.16*np.cos(t)*-1*.6+0*t,t,off),kal,wK,mal,ez=1.5)
def alin(p,b,tas_):
    q=H(rad(66),0.,.016);n=unit(H(rad(66),0.,.2)-q);a=rad(np.linspace(-172,-8,18));p.bicak(np.stack([.036*b*np.cos(a),q[1]+.030*b+.036*b*np.sin(a),q[2]+.004-.016*np.cos(a)**2],1),lambda t:.0075*b*np.sin(np.pi*t)**.8+.0008,lambda t:.0035+0*t,(0,1,0),wK,mal=KENAR)
    if tas_:p.tas(q+np.array([0,.020*b,.004]),n,wK,r=.0105*b,uz=1.5)
cember(par('helm_0_1'),.008,.0052,METAL);alin(par('helm_1_1'),.8,1);cember(par('helm_2_6'),.009,.0046)
alin(par('helm_2_3'),1.,1);alin(par('helm_4_6'),1.25,1)
def sakak(p,n,L,en,mal=METAL,sirt=KENAR):  # şakaktan geriye süpürülen tüyler
    for i in range(n):
        k=H(rad(70-7*i),rad(66+7*i),.008);tuy(p,k,(.34,.55+.32*i,-.85),L*(1-.13*i),en,wK,egri=(.10,.24,-.15),duz=(0,1,.35),mal=mal,sirt=sirt,kal=.0035)
aynali('helm_2_3',lambda p:sakak(p,2,.085,.0085));aynali('helm_4_6',lambda p:sakak(p,4,.135,.0115))
def sivri(p,n,L,sirt):  # taç dikenleri: ortada uzun, yana kısalan
    for i in range(n):
        a=rad(-78+156*i/(n-1));k=H(rad(54),a,.010);y=unit(k-BAS);d=unit(y*[1,0,1]*.45+np.array([0,1.5,0]));tuy(p,k,d,L*(.42+.58*np.cos(a)**2)*(1 if i%2==0 else .62),.0068,wK,egri=tuple(y*[-.16,0,-.16]),duz=np.cross(d,y),mal=KENAR if i%2==0 else METAL,sirt=sirt,kal=.0042)
sivri(par('helm_3_3'),5,.050,None);sivri(par('helm_4_4'),7,.075,None);sivri(par('helm_5_5'),9,.115,KENAR);sivri(par('helm_6_6'),11,.155,KOR)
def hilal(p,L):  # tacın üstünde açılan hilal boynuz
    t=np.linspace(0,1,14);a=rad(-88+128*t);k=H(rad(48),rad(38),.010);y=k+np.stack([L*.62*(np.cos(a)-np.cos(a[0])),L*(np.sin(a)-np.sin(a[0]))*.95,-.10*L*t],1);p.bicak(y,lambda q:.012*np.sin(np.pi*np.clip(q*.86+.13,0,1))**.7+.0008,lambda q:.0055*(1-q)+.001,(1,.2,0),wK,isle=.6,sirtmal=KENAR)
aynali('helm_5_6',lambda p:hilal(p,.125))

# ---- eldiven
wF={'lowerarm_l':1};L=F.L
def onkol(p,off,isle):
    p.plaka(F,lambda u:L*(.88-.10*np.abs(u)),lambda u:L*(.10+.10*np.abs(u)),rad(-104),rad(104),lambda u,v:off+.008*yum(.8,1,v),wF,nu=22,nv=10,sirt=.005,kabar=.004,isle=isle,kenar=.0036)
    for h in(.28,.62):a=rad(np.linspace(100,260,9));p.boru(F(L*h,a,.004),.0038,wF,DERI)
aynali('gloves_0_1',lambda p:onkol(p,.007,.3));aynali('gloves_2_6',lambda p:onkol(p,.009,1.))
def elsirti(p):
    h=K['hand_l'];m=(K['middle_01_l']+K['ring_01_l'])/2;f=m-h;L_=np.linalg.norm(f);f=f/L_;x=unit(K['index_01_l']-K['pinky_01_l']);n=unit(np.cross(f,x));n=n if n[0]>0 else -n;u=np.linspace(-1,1,7);v=np.linspace(0,1,5);U,V=np.meshgrid(u,v);P=h+f*((-.05+V*(1.0-.25*np.abs(U)))*L_)[...,None]+x*(U*.028*(1-.55*V))[...,None]+n*(.021-.010*U**2+.003*np.sin(np.pi*V))[...,None];w={'hand_l':1};p.izgara(P,METAL,w,.8*yum(1,.6,np.abs(U)));p.boru(np.concatenate([P[0,:-1],P[:-1,-1],P[-1,:0:-1],P[:0:-1,0]]),.0024,w,kapali=True)
aynali('gloves_1_6',elsirti)
aynali('gloves_3_6',lambda p:p.tas(F(L*.60,0.,.021),F(L*.60,0,.2)-F(L*.60,0,.02),wF,r=.010,uz=1.6))
def kanat(p,n,L0,sirt):
    for i in range(n):q=F(L*(.42+.17*i),rad(12),.014);d=unit(F(L*(.42+.17*i),rad(12),.2)-q);tuy(p,q,unit(d*.55+F.y*(.9+.1*i)),L0*(1+.12*i),.0115,wF,egri=tuple(d*.12),duz=F.y,sirt=sirt,kal=.0035)
aynali('gloves_4_5',lambda p:kanat(p,3,.085,KENAR));aynali('gloves_6_6',lambda p:kanat(p,4,.115,KOR))

# ---- çizme
wC={'calf_l':1};LC=C.L
def baldir(p,off,isle):p.plaka(C,lambda u:LC*(.98-.16*np.abs(u)**1.3),lambda u:LC*(.10+.10*np.abs(u)),rad(-92),rad(92),off,wC,nu=22,nv=13,sirt=.009,kabar=.004,isle=isle,kenar=.0038)
aynali('boots_0_1',lambda p:baldir(p,.008,.3));aynali('boots_2_6',lambda p:baldir(p,.010,1.))
def diz(p,b,isle):
    w={'thigh_l':.4,'calf_l':.6};E=K['calf_l']+np.array([.004,.012,.012]);d=unit(np.array([.1,.10,1]));S=Kure(E+unit(np.random.default_rng(2).normal(size=(9000,3)))*.060*b,E,ust=d,on=(0,1,0));h=np.linspace(0,rad(74),6);a=np.linspace(0,2*np.pi,18,endpoint=False);X,Z=np.meshgrid(h,a,indexing='ij');R=S(X,Z,.026*np.maximum(0,np.cos(Z))**3*np.sin(X)**2+.008*np.exp(-(X/.3)**2));p.izgara(R,METAL,w,isle*yum(rad(74),rad(50),X),kapali=True);p.boru(R[-1],.0036,w,kapali=True)
aynali('boots_1_3',lambda p:diz(p,1.,.6));aynali('boots_4_6',lambda p:diz(p,1.10,1.))
aynali('boots_3_6',lambda p:p.tas(C(LC*.80,0.,.024),C(LC*.80,0,.2)-C(LC*.80,0,.02),wC,r=.0095,uz=1.6))
def topuk(p,n,L0,sirt):  # baldırın iki yanında kanat
    for i in range(n):
        for a in(78,):q=C(LC*(.44+.16*i),rad(a),.012);d=unit(C(LC*.5,rad(a),.2)-C(LC*.5,rad(a),0));tuy(p,q,unit(d*.45+np.array([0,.9,-.55])),L0*(1+.10*i),.012,wC,egri=(.04,.10,-.12),duz=(0,.4,1),sirt=sirt,kal=.0035)
aynali('boots_4_5',lambda p:topuk(p,3,.085,KENAR));aynali('boots_6_6',lambda p:topuk(p,4,.12,KOR))

# ---- kemer
def kemer(p,off,isle,tas_):
    wB={'pelvis':1};a=np.linspace(-np.pi,np.pi,29)[:-1];v=np.linspace(0,1,4);V,A=np.meshgrid(v,a,indexing='ij');P=Q(.335-.030*V-.030*np.maximum(0,np.cos(A))**2,A,off+.003*np.sin(np.pi*V));p.izgara(P,DERI,wB,0,kapali=True);p.boru(P[0],.0022,wB,kapali=True);p.boru(P[-1],.0022,wB,kapali=True)
    c=Q(.288,0.,off+.006);t=np.arange(20)*np.pi/10;p.boru(np.stack([c+np.array([.027*np.cos(b),.027*np.sin(b),0]) for b in t]),.0042,wB,kapali=True);X,Z=np.meshgrid(np.linspace(0,1,4),np.r_[t,2*np.pi],indexing='ij');p.izgara(c+np.stack([.026*X*np.cos(Z),.026*X*np.sin(Z),.005*(1-X**2)],-1),METAL,wB,isle)
    for s in(1,-1):tuy(p,c+np.array([s*.026,0,-.002]),(s,.10,-.12),.062,.0085,wB,egri=(0,.12,-.30),duz=(0,1,0),mal=KENAR,sirt=None,kal=.003)
    if tas_:p.tas(c+np.array([0,0,.006]),(0,0,1),wB,r=.0115*tas_,uz=1.35)
kemer(par('belt_0_2'),.020,.4,0);kemer(par('belt_3_4'),.022,1.,1.);kemer(par('belt_5_6'),.024,1.,1.2)
def zincir(p,n):
    w={'pelvis':.8,'thigh_l':.2}
    for k in range(n):
        a=rad(np.linspace(16,96,16));t=np.linspace(0,1,16);d=.035+.024*k;p.boru(Q(.292-d*np.sin(np.pi*t)+.012*t,a,.034+.004*k),.0022,w);q=Q(.292-d+.006,rad(56),.038+.004*k);tuy(p,q,(0,-1,0),.045,.006,w,duz=(1,0,0),mal=KENAR,sirt=None,kal=.0025)
aynali('belt_4_6',lambda p:zincir(p,2))
