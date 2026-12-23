"""Şövalye miğferleri: M-KH01…06, D-KH01…03. Kafatası + alınlık + maske + ense; göz aralığı iki plaka arasındaki gerçek boşluktur."""
from kit import *
Y=Yuzey('sovalye');K=Y.K;H=Y.H;wK={'head':1};wE={'head':.72,'neck_01':.28}
class Kat(Kure):
    """başın üstünde, kendi kalkıklığı olan kat"""
    def __init__(s,F,f):s.__dict__.update(F.__dict__);s.f=f
    def __call__(s,h,a,off=0.):return Kure.__call__(s,h,a,off+s.f(np.asarray(h,float),np.asarray(a,float)))
SY=.024
def kama(b=.040,k=1.35,alt=.35):
    """maskenin öne çıkan gaga hattı"""
    return lambda h,a:SY+b*np.clip(1-np.abs(a)/rad(76),0,1)**k*(alt+(1-alt)*yum(rad(78),rad(122),h))
def ay(p,f):b=len(p.parca);f();p.ayna(b)
def kask(p,s):
    iz=s.get('isle',.7);b=s.get('gaga',.042);M=Kat(H,kama(b));B=Kat(H,lambda h,a:SY+.006+b*.55*np.clip(1-np.abs(a)/rad(80),0,1)**1.4*yum(rad(40),rad(80),h))
    # kafatası, iç karanlık
    p.kabuk(H,0.02,rad(74),-np.pi,np.pi,SY-.002,wK,nu=30,nv=9,kapali=True,r=0,isle=iz*.6,kabar=0)
    p.kabuk(H,rad(58),rad(128),rad(-84),rad(84),.013,wK,nu=16,nv=7,r=0,mal=DERI,isle=0,kabar=0)
    # yanak ve ense
    p.kabuk(H,rad(70),lambda u:rad(118)+rad(14)*np.abs(u)**2,rad(66),rad(294),lambda h,a:SY+.012*yum(rad(100),rad(130),h),wK,nu=28,nv=7,r=.0032,isle=iz*.6,kabar=.002)
    # alınlık: kaş ortada iner, şakakta kalkar
    p.kabuk(B,rad(50),lambda u:rad(76)+rad(6)*(1-np.abs(u))**1.5+rad(s.get('burun',14))*np.exp(-(u/.10)**2),rad(-78),rad(78),0.,wK,nu=31,nv=7,r=.0036,isle=iz,kabar=.002)
    # maske
    c=s.get('cene',24);p.kabuk(M,lambda u:rad(92)-rad(9)*np.abs(u)**1.1+rad(3)*np.exp(-(u/.12)**2),lambda u:rad(122)+rad(c)*(1-np.abs(u))**1.25,rad(-74),rad(74),0.,wK,nu=31,nv=10,r=.0036,isle=iz*.55,kabar=.002)
    y=s.get('yarik',4)
    for i in range(y):
        for g in(1,-1):
            a=g*rad(9+7.6*i);p.yarik(M,rad(97.5-.8*i),rad(126-3.2*i),a,rad(1.75),wK,.0035,mal=KOR if s.get('koryarik') else DERI,egim=g*rad(-3),cer=.0010)
    if s.get('goz'):
        for g in(1,-1):t=np.linspace(0,1,7);P=np.stack([H(rad(88)-rad(6)*t+q*rad(2.0)*np.sin(np.pi*np.clip(t*.9+.05,0,1)),g*(rad(13)+rad(30)*t),.0175+.018*(1-t)) for q in(-1,1)],1);p.izgara(P,KOR,wK,0,ters=g<0)
    # ense lamelleri
    for i in range(s.get('ense',3)):
        h0=rad(112+13*i);p.kabuk(Kat(H,lambda h,a,i=i:SY+.012+.020*i+.030*yum(rad(108),rad(160),h)),h0,lambda u,h0=h0:h0+rad(17)-rad(4)*np.abs(u)+rad(5)*np.exp(-(u/.2)**2),rad(88+4*i),rad(272-4*i),0.,wE,nu=22,nv=4,r=.0032,isle=iz*.8,kabar=.003)
    # orta sırt
    if s.get('sirt',1):t=np.linspace(0,1,14);h=rad(46-150*t);P=H(np.abs(h),np.where(h>=0,0.,np.pi),SY+.004);p.boru(P,.0065*(1-.45*t),wK,n=5,ez=.7)
    return M,B
def alin(p,B,h=62,r=.013,uz=1.9,isin=6,L=1.5,ek=.006,mal=TAS):q=B(rad(h),0.,ek);p.rozet(q,nor(B,rad(h),0.),wK,r=r,uz=uz,isin=isin,L=L,mal=mal)
def tepelik(p,B,b=.10,W=.026,ek=.003,h=58,geri=.35,**k):q=B(rad(h),0.,ek);p.yaprak(q,unit(np.array([0,1,-geri])),unit(np.array([0,geri,1])),b,W,wK,**{**dict(r=.0032,bas=.7,doruk=.30,uc=1.25,curl=-.05),**k})
def kanat(p,n,L,W,sat=2,kalk=.55,h=82,a=74,mal=METAL,kmal=KENAR,ac=.42,dis=0,uc=1.35):
    """şakaktan geriye açılan metal tüyler"""
    for j in range(sat):
        for i in range(n):
            t=i/max(1,n-1);q=H(rad(h-16*t+7*j),rad(a+5*j+10*t),SY+.010+.007*(sat-1-j)+.002*i);d=unit(np.array([.34-.10*j,kalk*(.12+1.25*t)-.12*j,-.86]));p.yaprak(q,d,unit(np.array([1,.10,.25])),L*(1-.10*j)*(.80+.34*t),W,wK,curl=-.10,yan=.16,r=.0026,mal=mal,kmal=kmal,isle=.5,dis=dis,uc=uc,bas=.72,doruk=.4,nv=8)
def mentese(p,r=.013,mal=TAS):q=H(rad(94),rad(80),SY+.012);n=nor(H,rad(94),rad(80));p.rozet(q,n,wK,r=r,uz=1.,isin=0,mal=mal);a=np.arange(16)*np.pi/8;y=np.array([0,1.,0]);x=unit(np.cross(y,n));p.boru(np.stack([q+x*np.cos(b)*r*2+y*np.sin(b)*r*2 for b in a]),r*.28,wK,kapali=True,n=4)
def dikenler(p,B,ac,L,W=.015,mal=KENAR,kmal=KENAR,h=56,ek=.004,kalk=1.,isle=0,r=0,**k):
    for a,l in zip(ac,L):q=(B if abs(a)<78 else H)(rad(h),rad(a),ek+(0 if abs(a)<78 else SY));y=unit((q-H.o)*[1,0,1]);p.yaprak(q,unit(np.array([0,kalk,0])+y*.30),unit(y+[0,.2,0]),l,W,wK,curl=-.10,mal=mal,kmal=kmal,isle=isle,r=r,**{**dict(bas=.6,doruk=.28,uc=1.2,kub=.35,sirt=.3,nv=8),**k})
def dkh01(p,s):
    M,B=kask(p,s);alin(p,B,58,.016,2.1,0);tepelik(p,B,.125,.030,ek=-.004,h=66);p.tas(B(rad(56),0.,.022),nor(B,rad(56),0.),wK,r=.013,uz=2.4)
    ay(p,lambda:(kanat(p,4,.175,.026,2,.75),mentese(p,.010),dikenler(p,B,[22,42,60],[.095,.085,.10],W=.021,mal=METAL,isle=.6,r=.0026),p.akant(B,rad(66),rad(34),.045,wK,off=.004,r=.0020,iki=False,don=-1.2),p.tas(H(rad(100),rad(56),SY+.022),nor(H,rad(100),rad(56)),wK,r=.006,uz=2.)))
def dkh02(p,s):
    M,B=kask(p,s);alin(p,B,60,.012,2.2,0);tepelik(p,B,.115,.022,ek=0,h=66);p.tas(B(rad(54),0.,.020),nor(B,rad(54),0.),wK,r=.010,uz=2.6)
    ay(p,lambda:(kanat(p,5,.165,.022,2,.60,mal=METAL),mentese(p,.012),dikenler(p,B,[26,48],[.120,.140],W=.022,mal=METAL,isle=.8,r=.0030),[p.kivrim(yerel(M,rad(100),rad(30)),np.stack([np.linspace(-.03,.045,10),.030-.012*i+.018*np.linspace(0,1,10)**2],1),.0022,wK,.004) for i in range(2)]))
    for g in(1,-1):t=np.linspace(0,1,10);p.boru(H(rad(20+90*t),np.pi+g*rad(34)*np.sin(np.pi*t),SY+.008),.0030,wK)
    p.tas(H(rad(70),np.pi,SY+.010),nor(H,rad(70),np.pi),wK,r=.011,uz=1.8)
def dkh03(p,s):
    M,B=kask(p,s);alin(p,B,60,.011,2.2,0);tepelik(p,B,.165,.015,ek=.002,h=62,mal=KENAR,r=0,kub=.4,sirt=.3,isle=0);p.tas(B(rad(54),0.,.018),nor(B,rad(54),0.),wK,r=.009,uz=2.4)
    p.boru(np.concatenate([B(rad(56),rad(np.linspace(-76,76,30)),.004)]),.0048,wK)
    ay(p,lambda:(dikenler(p,B,[15,30,46,62,76,96],[.075,.105,.080,.125,.085,.110],W=.011,h=54),mentese(p,.011),p.akant(B,rad(60),rad(26),.050,wK,off=.006,r=.0026,iki=False,don=-.9),p.akant(H,rad(60),rad(78),.075,wK,off=SY+.006,r=.0030,iki=False,don=-.4),p.akant(H,rad(88),rad(112),.085,wK,off=SY+.006,r=.0030,iki=False,don=-1.4),p.akant(M,rad(112),rad(44),.045,wK,off=.004,r=.0022,iki=False,don=.6),[p.tas(q,nor(H,rad(50),rad(a)),wK,r=.0052,uz=1.8) for a in(38,69) for q in[(B)(rad(57),rad(a),.008)]]))
    for g in(1,-1):t=np.linspace(0,1,12);p.boru(H(rad(12+104*t),np.pi+g*rad(40)*np.sin(np.pi*t)**1.2,SY+.008),.0034,wK)
    p.akant(H,rad(96),np.pi,.075,wK,off=SY+.010,r=.0028)
def mkh01(p,s):
    M,B=kask(p,s);alin(p,B,63,.010,1.9,6,1.5);tepelik(p,B,.085,.017,mal=KENAR,r=0,h=62,isle=0,kub=.35)
    p.boru(B(rad(54),rad(np.linspace(-76,76,26)),.003),.0050,wK)
    ay(p,lambda:(dikenler(p,B,[24,50,72],[.050,.060,.052],W=.016),mentese(p,.010,KENAR),p.akant(H,rad(96),rad(130),.06,wK,off=SY+.008,r=.0024,iki=False),[p.boru(H(rad(np.linspace(20,100,9)),rad(a),SY+.003),.0032,wK) for a in(52,128)]))
def mkh02(p,s):
    M,B=kask(p,s);alin(p,B,60,.012,2.,0);tepelik(p,B,.105,.026,h=66,ek=-.002)
    def f():
        t=np.linspace(0,1,18);k=H(rad(56),rad(62),SY-.004);a=rad(-60+250*t);y=k+np.stack([.030*t+.062*(np.cos(a)-np.cos(a[0]))*.55+.05*np.sin(np.pi*t*.9),.060*(np.sin(a)-np.sin(a[0]))+.030*t,-.055*np.sin(np.pi*t)+.045*t],1);yl(p,y,.019,wK)
        dikenler(p,B,[34],[.075],W=.016,mal=METAL,r=.0024);p.akant(B,rad(68),rad(40),.04,wK,off=.004,r=.0020,iki=False,don=-1.3)
    ay(p,f);p.pullar(Kat(H,lambda h,a:SY+.010+.034*yum(rad(84),rad(165),h)),rad(86),rad(158),rad(82),rad(278),6,10,wE,.004,uz=2.3,r=.0014,dar=.12)
def yl(p,yol,r,w):
    from sovalye_z import yilan
    yilan(p,yol,r,w,L=.052)
def mkh03(p,s):
    M,B=kask(p,s);alin(p,B,62,.010,1.7,6,1.6);tepelik(p,B,.070,.018,mal=KENAR,r=0,h=60,isle=0,kub=.35);p.boru(B(rad(54),rad(np.linspace(-76,76,26)),.003),.0052,wK)
    def dal():
        for a,b in((30,.050),(58,.062),(84,.070)):
            q=(B if a<78 else H)(rad(56),rad(a),.004+(0 if a<78 else SY));y=unit((q-H.o)*[1,0,1]);t=np.linspace(0,1,7)[:,None];g=q+np.array([0,1,0])*b*t+y*b*(.75*t-.45*t**2);p.boynuz(g,.0062,wK,mal=KENAR,n=5);p.boynuz(g[3]+(y*.7+np.array([0,.35,0]))*b*.55*np.linspace(0,1,4)[:,None],.0040,wK,mal=KENAR,n=4)
        for a in(98,140,166):p.kemer(H,rad(98),rad(a),.052,.085,wK,off=SY+.010,r=.0028)
    ay(p,dal)
    def yer(rng):
        if rng.random()<.45:h=rad(rng.uniform(46,62));a=rad(rng.uniform(-80,80));return B(h,a,.004),nor(B,h,a)
        h=rad(rng.uniform(20,135));a=rad(rng.uniform(75,285));return H(h,a,SY+.006+.03*(h>rad(112))),nor(H,h,a)
    p.yosun(yer,230,wK,.012)
def mkh04(p,s):
    M,B=kask(p,s);alin(p,B,58,.016,1.9,8,1.1)
    # geniş, arkaya uzayan siper
    f=Kat(H,lambda h,a:SY+.010+(.050+.050*yum(rad(60),rad(180),np.abs((np.asarray(a)+np.pi)%(2*np.pi)-np.pi)))*yum(rad(64),rad(100),h)**1.1)
    p.kabuk(f,rad(64),lambda u:rad(92)+rad(16)*np.abs(u)**1.5-rad(6)*np.exp(-(u/.10)**2)*-1,rad(-179.9),rad(179.9),0.,wK,nu=40,nv=6,r=.0042,isle=.8,kabar=-.002)
    # tepe sorgucu
    t=np.linspace(0,1,14);h=rad(52-150*t);Pp=H(np.abs(h),np.where(h>=0,0.,np.pi),SY);u=unit(Pp-H.o);b=.040*np.sin(np.pi*np.clip(t*.86+.10,0,1))**.7;G=np.stack([Pp+u*(b*v)[:,None]+np.array([x,0,0]) for v,x in((0,.010),(.6,.006),(1,0),(.6,-.006),(0,-.010))],1);p.izgara(G,METAL,wK,.4);p.boru(G[:,2],.0034,wK)
    ay(p,lambda:(p.akant(H,rad(56),rad(40),.055,wK,off=SY+.004,r=.0022,iki=False,don=-.8),[p.boru(H(rad(np.linspace(14,64,8)),rad(a),SY+.002),.0030,wK) for a in(55,120)],p.civi(H(rad(92),rad(78),SY+.030),nor(H,rad(92),rad(78)),wK,r=.007)))
def mkh05(p,s):
    M,B=kask(p,s);tepelik(p,B,.150,.030,h=74,ek=0,mal=METAL2,r=.0034,geri=.30,bas=.4,doruk=.45);alin(p,B,72,.007,1.8,0,ek=.010)
    def f():
        k=B(rad(60),rad(44),.0);t=np.linspace(0,1,12)[:,None]
        for j,(d,b,r) in enumerate((((.55,1.0,-.10),.170,.0085),((.95,.55,-.45),.125,.0075))):
            q=k if j==0 else H(rad(62),rad(74),SY);d=unit(np.array(d));y=q+d*b*t+np.array([.10,-.02,0])*b*3*np.sin(np.pi*t)*.4*t+np.array([-.35,.25,0])*b*t**2.4;p.boynuz(y,r,wK,mal=KENAR,n=6,uc=.05)
            for i,g in((4,.040),(7,.032)):p.boynuz(y[i]+unit(np.array([.9,.5,.2]))*g*np.linspace(0,1,5)[:,None]+np.array([0,.3,0])*g*np.linspace(0,1,5)[:,None]**2,r*.55,wK,mal=KENAR,n=4,uc=.05)
        for g_ in(0,):p.kivrim(yerel(M,rad(104),rad(26)),np.stack([np.linspace(-.022,.030,9),-.025+.05*np.linspace(0,1,9)**1.6],1),.0024,wK,.004,mal=METAL2)
    ay(p,f)
    # enseden inen işlemeli şeritler
    for i,a in enumerate((92,122,151,180,209,238,268)):
        uz=.235 if a in(92,268) else .185+.02*(a==180);v=np.linspace(0,1,9);u=np.array([-1,-.4,.4,1.]);k=H(rad(82),rad(a),SY+.010);r=unit((k-H.o)*[1,0,1]);x=np.array([r[2],0,-r[0]]);P=np.stack([k+np.array([0,-1,0])*uz*(v[:,None]*(1+.13*(1-np.abs(u))*(v[:,None]>.98)))[...,None][:,j]+r*(.030*v**1.3+.004*np.sin(v*5+i))[:,None]+x*.021*u[j] for j in range(4)],1);w=lambda P_:np.stack([np.where(np.arange(len(Y.B.ad))==Y.B.ad.index('head'),1.-.5*yum(0,.2,k[1]-y_),0)+np.where(np.arange(len(Y.B.ad))==Y.B.ad.index('spine_03'),.5*yum(0,.2,k[1]-y_),0) for y_ in P_[:,1]]);p.izgara(P,KUMAS,w,np.where(np.abs(u)>.5,.4,1.)[None]*yum(.1,.5,v)[:,None],serbest=.35*v[:,None]**1.5*np.ones(4));p.boru(np.concatenate([P[:-1,0],P[-1],P[-2::-1,-1]]),.0024,w,n=3)
def mkh06(p,s):
    M,B=kask(p,s);alin(p,B,60,.012,1.8,6,1.2);tepelik(p,B,.090,.028,h=64,mal=METAL2,ek=0)
    p.kabuk(B,rad(60),lambda u:rad(74)+rad(5)*(1-np.abs(u)),rad(-78),rad(78),.006,wK,nu=25,nv=4,r=.0034,mal=METAL2,isle=1.)
    def f():
        k=H(rad(58),rad(58),SY-.004);t=np.linspace(0,1,12)[:,None];y=k+np.array([.105,.018,.0])*np.sin(t*np.pi*.62)+np.array([-.022,.135,.020])*t**1.7;p.boynuz(y[:9],.0165,wK,mal=METAL2,n=7,uc=.42,bog=5);p.boynuz(y[8:],.0070,wK,mal=KOR,n=6,uc=.05)
        for i,(a,h,L) in enumerate(((84,66,.110),(92,80,.120),(98,96,.105))):q=H(rad(h),rad(a),SY+.008);p.yaprak(q,unit(np.array([.62,.55-.42*i,-.62])),unit(np.array([.7,.3,.6])),L,.025,wK,curl=-.12,mal=METAL2,r=.0030,isle=.8)
        [p.tas(B(rad(68),rad(a),.012),nor(B,rad(68),rad(a)),wK,r=.0045,uz=1.) for a in(22,40,58)];p.yaprak(M(rad(112),rad(58),.002),unit(np.array([-.45,-1,.4])),nor(M,rad(112),rad(58)),.075,.020,wK,mal=METAL2,r=.0028,isle=.8)
    ay(p,f)
T_={'D-KH01':(dkh01,dict(yarik=4,isle=.55)),'D-KH02':(dkh02,dict(yarik=5,isle=.8,gaga=.046)),'D-KH03':(dkh03,dict(yarik=4,isle=.6)),
 'M-KH01':(mkh01,dict(yarik=5,koryarik=1,goz=1,gaga=.030,cene=14,isle=.7)),'M-KH02':(mkh02,dict(yarik=3,goz=1,cene=28,ense=0,isle=.5)),'M-KH03':(mkh03,dict(yarik=4,isle=.4,cene=20)),
 'M-KH04':(mkh04,dict(yarik=0,cene=22,isle=.7,ense=3,burun=4)),'M-KH05':(mkh05,dict(yarik=2,cene=30,gaga=.034,ense=0,isle=.6,burun=10)),'M-KH06':(mkh06,dict(yarik=3,cene=22,isle=.8,ense=3))}
def kur(kod):p=Kit(Y);f,s=T_[kod];f(p,s);return {'helm':p}
