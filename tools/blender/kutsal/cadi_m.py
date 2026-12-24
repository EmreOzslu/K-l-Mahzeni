"""Cadı başlıkları: M-WH01…06, D-WH01…03. Yüz açık kalır; taç dalları başın yüzeyine oturur, kukuleta omza kadar iner."""
from kit import *
Y=Yuzey('cadi');K=Y.K;H=Y.H;BAS=Y.BAS;wK={'head':1};HB=Y.B.ad.index('head');SB=Y.B.ad.index('spine_03');NB=Y.B.ad.index('neck_01')
def ay(p,f):b=len(p.parca);f();p.ayna(b)
def ark(t):t=np.asarray(t,float);return rad(64)+rad(12)*(1-np.cos(t))*.5+rad(6)*(1-np.cos(t))**2*.25
def B(a,dy=0.,off=.0):return H(ark(a)-dy/.11,a,off)
def cember(p,off=.010,r=.0042,cift=.016,mal=METAL,ar=180,dolgu=True):
    """alın çemberi: iki tel arasında oymalı bant"""
    a=rad(np.linspace(-ar,ar,45))[:-1 if ar==180 else None];kp=ar==180
    if dolgu:P=np.stack([B(a,cift*(v-.5),off-.001+.0025*np.sin(np.pi*v)) for v in np.linspace(1,0,4)]);p.izgara(P,mal,wK,.8,kapali=kp)
    for v in(.5,-.5):p.boru(B(a,cift*v,off),r*.72,wK,kapali=kp,n=5)
def dal(p,a0,a1,dy,egri,r=.0034,off=.013,mal=KENAR,uc=None,n=14):
    """çember boyunca kıvrılan metal dal"""
    t=np.linspace(0,1,n);a=rad(a0+(a1-a0)*t);P=B(a,dy*np.sin(np.pi*t*egri)*(.4+.6*t),off);p.boru(P,r*(1-.70*t),wK,mal,n=5)
    if uc:d=unit(P[-1]-P[-2]);p.yaprak(P[-1]-d*.004,d,nor(H,ark(a[-1]),a[-1]),uc,.0065,wK,r=0,mal=mal,isle=0,ince=True,nv=6)
    return P
def dis_(p,a,L,W,egik=.25,dy=.006,off=.012,mal=METAL,r=.0018,yan=0.,curl=-.16,**k):
    """taç dişi"""
    q=B(rad(a),dy,off);y=unit((q-BAS)*[1,0,1]);x=np.array([y[2],0,-y[0]]);p.yaprak(q,unit(np.array([0,1,0])+y*egik+x*yan),unit(y+[0,.15,0]),L,W,wK,curl=curl,mal=mal,r=r,isle=k.pop('isle',.4),**{**dict(bas=.6,doruk=.28,uc=1.2,kub=.35,sirt=.25,nv=9),**k})
def alin(p,L=.055,W=.020,r=.0115,uz=1.9,ek=.016,mal=TAS,isin=0,dy=.008):q=B(0.,dy,ek);n=nor(H,ark(0.),0.);p.rozet(q,n,wK,r=r,uz=uz,isin=isin,L=1.4,mal=mal)
def sark(p,a,parca,dy=-.010,off=.012,mal=TAS):
    """şakaktan sarkan boncuk + taş dizisi"""
    q=B(rad(a),dy,off);y=0
    for L,r in parca:
        p.zincir(np.stack([q-[0,y+t,0] for t in np.linspace(0,.018,4)]),wK,r=.0010,ara=.008,bon=.0022);y+=.018;p.damla(q-[0,y,0],L,r,wK,mal=mal);y+=L
def orgu(p,dis,dalu=.016,r=.0034):
    ay(p,lambda:[dal(p,a0,a1,dy,e,r,uc=.022) for a0,a1,dy,e in dis])
def kuk(p,ac=52,mal=KUMAS,astar=KUMAS2,off=.030,alt=.30,gen=.62,serit=.0036,yirtik=0.,isle=1.,on=.012,kiv=.012,nu=37,nv=22):
    """kukuleta: başı sarar, yandan omza açılır"""
    u=np.linspace(-1,1,nu);v=np.linspace(0,1,nv);U,V=np.meshgrid(u,v);q=np.clip(V/.52,0,1);z=np.clip((V-.52)/.48,0,1);ph=rad(4+(96-4)*q);acv=rad(ac)*yum(.18,.62,V)*(1-.18*z);aa=np.pi+U*(np.pi-acv);P=H(ph,aa,off+on*np.maximum(0,np.cos(aa))*yum(.1,.4,V)-.0*q)
    # tepe çizgisi arkaya hafif sivri, aşağısı omza açılır
    P=P+np.stack([0*U,.010*np.exp(-((ph-rad(28))/.35)**2)*(np.cos(aa)<.2),-.012*g2(np.abs(U),0,.35)*yum(.2,.45,V)*(1-z)],-1);r=unit(np.stack([np.sin(aa),0*aa,np.cos(aa)],-1));rng=np.random.default_rng(6);kf=np.sin(U*17+z*2)*.6+.4*np.sin(U*29+1);uz=alt*(.80+.20*np.abs(np.cos(aa*.5+np.pi/2)))
    ez=yirtik*(np.arange(nu)%2)*rng.random(nu);P=P+np.stack([0*z,-(uz-ez[None])*z,0*z],-1)+r*(gen*alt*(.10*z+.32*z**2.2)*(1-.45*np.clip(np.cos(aa),0,1)))[...,None]+r*(kiv*kf*(.15*yum(.3,.6,V)+z))[...,None]
    def w(p_):
        k=yum(BAS[1]-.06,BAS[1]-.24,p_[:,1]);W=np.zeros((len(p_),len(Y.B.ad)));W[:,HB]=1-k*.85;W[:,NB]=k*.25;W[:,SB]=k*.60;return W
    iz=isle*np.maximum(yum(.80,.95,np.abs(U)),yum(.80,.95,V));gl=.66+.34*(.5+.5*kf*yum(.35,.7,V));p.izgara(P,mal,w,iz,golge=gl,serbest=.35*z**1.5,ters=False);n_=np.cross(np.gradient(P,axis=1),np.gradient(P,axis=0));n_=unit(n_);n_=n_*np.sign((n_*(P-BAS)).sum(-1).mean())
    p.izgara(P-n_*.005,astar,w,0,golge=gl*.75,serbest=.35*z**1.5,ters=True)
    k0=3
    if serit:
        y=np.concatenate([P[k0:-1,0],P[-1],P[-2:k0-1:-1,-1]]);sb=np.concatenate([(.35*z**1.5)[k0:-1,0],(.35*z**1.5)[-1],(.35*z**1.5)[-2:k0-1:-1,-1]]);p.boru(y,serit,w,n=4,serbest=sb);y2=np.concatenate([P[k0:-2,1],P[-2,1:-1],P[-3:k0-1:-1,-2]])+0;p.boru(y2+np.concatenate([n_[k0:-2,1],n_[-2,1:-1],n_[-3:k0-1:-1,-2]])*.0018,serit*.4,w,n=3)
    return P,n_
def serp(p,liste,mal,serit=.0024,h=84,off=.014,wd=.021,uc=.13,isle=1.,dal_=.028):
    """enseden/şakaktan inen dik kumaş şeritler: (açı, boy)"""
    def w(P_,k0):W=np.zeros((len(P_),len(Y.B.ad)));k=.55*yum(.02,.20,k0-P_[:,1]);W[:,HB]=1-k;W[:,SB]=k;return W
    for i,(a,uz) in enumerate(liste):
        v=np.linspace(0,1,10);u=np.array([-1,-.4,.4,1.]);k=H(rad(h),rad(a),off);r=unit((k-BAS)*[1,0,1]);x=np.array([r[2],0,-r[0]]);yy=uz*v[:,None]*(1+uc*(1-np.abs(u))*(v[:,None]>.98));P=k+np.stack([0*yy,-yy,0*yy],-1)+r*(dal_*v**1.3+.004*np.sin(v*5+i*1.7))[:,None,None]+x*(wd*(1+.18*v)[:,None]*u)[...,None];wf=lambda P_,k0=k[1]:w(P_,k0)
        p.izgara(P,mal,wf,isle*np.maximum(yum(.3,.9,v)[:,None],.35)*np.ones(4),golge=np.broadcast_to(np.array([.7,1,1,.7]),(10,4)),serbest=.4*v[:,None]**1.5*np.ones(4));p.boru(np.concatenate([P[:-1,0],P[-1],P[-2::-1,-1]]),serit,wf,n=3)
def tuyler(p,n,L,W,sat=2,kalk=.8,mal=METAL,r=.0018,a=70,off=.014):
    def f():
        for j in range(sat):
            for i in range(n):t=i/max(1,n-1);q=H(rad(84-14*t+7*j),rad(a+6*j+10*t),off+.006*(sat-1-j)+.0015*i);d=unit(np.array([.40-.10*j,kalk*(-.20+1.45*t)-.10*j,-.80]));p.yaprak(q,d,unit(np.array([1,.10,.25])),L*(1-.12*j)*(.72+.44*t),W,wK,curl=-.10,yan=.18,r=r,mal=mal,isle=.4,uc=1.45,bas=.72,doruk=.45,nv=9)
    ay(p,f)
def zinc(p,a0,a1,sark_,off=.016,dy=-.008,n=16,bmal=KENAR,w=wK,bon=.0026):t=np.linspace(0,1,n);P=B(rad(a0+(a1-a0)*t),dy,off)-np.stack([0*t,4*sark_*t*(1-t),0*t],1);p.zincir(P,w,r=.0011,ara=.0095,bon=bon,bmal=bmal);return P
# ================= tasarımlar
def mwh01(p):
    cember(p,cift=.011,dolgu=False,r=.0040);orgu(p,((4,62,.030,1.3),(30,96,-.016,1.5),(60,128,.026,1.2),(100,164,-.014,1.4),(130,176,.016,1.)));alin(p,r=.0125,uz=1.75);dis_(p,0,.062,.012,dy=.020,egik=.10)
    ay(p,lambda:([dis_(p,a,L,.0075,yan=y,dy=.010) for a,L,y in((13,.036,.5),(38,.030,.3),(74,.050,-.25),(92,.040,-.5))],[p.tas(B(rad(a),0,.013),nor(H,ark(rad(a)),rad(a)),wK,r=.0042,uz=1.3) for a in(26,52,80)],sark(p,82,[(.018,.0036),(.026,.0050)])));q=B(np.pi,0,.016);p.rozet(q,nor(H,ark(np.pi),np.pi),wK,r=.0075,uz=1.9,isin=4);sark(p,180,[(.020,.0040)],dy=-.014)
def mwh02(p):
    # yelpaze paneller: koyu yeşim emaye, gümüş çerçeve
    cember(p,cift=.014)
    for a,L,W in((0,.098,.030),(27,.086,.026),(-27,.086,.026),(52,.074,.024),(-52,.074,.024),(76,.064,.022),(-76,.064,.022)):dis_(p,a,L,W,egik=.18,dy=.002,off=.016-.002*(abs(a)>1),mal=METAL2,r=.0032,isle=.9,bas=.80,doruk=.55,uc=1.9,curl=-.05,kub=.22,sirt=.12)
    P=np.stack([H(rad(4)+(ark(rad(np.linspace(-180,180,33))[:-1])-rad(4))*v,rad(np.linspace(-180,180,33))[:-1],.012) for v in np.linspace(0,1,8)]);p.izgara(P,KUMAS,wK,.5,kapali=True);alin(p,r=.014,uz=2.0,ek=.026,dy=.024)
    serp(p,[(a,L) for a,L in((78,.215),(100,.250),(124,.205),(152,.235),(180,.275),(208,.235),(236,.205),(260,.250),(282,.215))],KUMAS,h=80);ay(p,lambda:p.yaprak(H(rad(84),rad(72),.018),(.10,-1,.10),(1,0,.35),.115,.018,wK,mal=METAL2,r=.0026,isle=.8,curl=.05));p.rozet(B(np.pi,0,.022),nor(H,ark(np.pi),np.pi),wK,r=.010,uz=1.8,isin=4)
def yaprakdal(p,a0,a1,n,L=.030,mal=KENAR,off=.036):
    def f():
        a=rad(np.linspace(a0,a1,n*3));P=B(a,.004*np.sin(np.arange(n*3)*.9),off);p.boru(P,.0030,wK,mal,n=5)
        for i in range(n):
            k=i*3+1;d=unit(P[min(k+1,len(P)-1)]-P[k-1]);nn=nor(H,ark(a[k]),a[k]);up=np.cross(nn,d);up=up*np.sign(up[1])
            for g in(1,-1):p.yaprak(P[k],unit(d*.75+up*g*.75+nn*.35),nn,L*(1.1 if g>0 else .85),L*.27,wK,r=0,mal=mal,isle=0,ince=True,nv=6,kub=.3,sirt=.35,bas=.4,doruk=.45,uc=1.4,curl=-.2)
    ay(p,f)
def mwh03(p):
    kuk(p,ac=50,serit=.0026);yaprakdal(p,6,170,10,.034,METAL);yaprakdal(p,12,150,7,.026,KENAR,.040);dis_(p,0,.058,.013,off=.038,egik=.05,dy=.014);alin(p,r=.0095,uz=2.,ek=.044,dy=.006)
    ay(p,lambda:(dis_(p,16,.040,.009,off=.038,yan=.5),sark(p,40,[(.022,.0042)],off=.040),sark(p,64,[(.020,.0040)],off=.040)));p.rozet(B(np.pi,0,.044),(0,0,-1),wK,r=.0085,uz=1.9,isin=6)
    f=yerel(H,rad(96),np.pi);[p.kivrim(f,np.stack([g*.045*t**.8,-.02+.0*t-.05*(1-t)+.08*t**1.6*(1 if k else .5)],1),.0022,wK,.036) for g in(1,-1) for k in(0,1) for t in[np.linspace(0,1,9)]]
def mwh04(p):
    kuk(p,ac=50,yirtik=.075,serit=.0018,alt=.32);cember(p,off=.036,cift=.014,ar=150);orgu2(p,.040,((6,58,.030,1.3),(26,92,-.018,1.4),(52,118,.024,1.2)));alin(p,r=.0135,uz=1.7,ek=.046);dis_(p,0,.066,.014,off=.040,dy=.018,egik=.05)
    ay(p,lambda:([dis_(p,a,L,.009,off=.038,yan=y,dy=.008) for a,L,y in((18,.046,.4),(44,.036,.2),(78,.052,-.4))],sark(p,86,[(.018,.0036),(.026,.0050)],off=.042)));p.yaprak(B(np.pi,.03,.046),(0,-1,0),(0,0,-1),.085,.020,wK,mal=METAL,r=.0026,isle=.7);p.tas(B(np.pi,-.004,.056),(0,0,-1),wK,r=.007,uz=1.7);sark(p,180,[(.020,.0040)],dy=-.050,off=.048)
def orgu2(p,off,dis,r=.0034):ay(p,lambda:[dal(p,a0,a1,dy,e,r,off=off,uc=.022) for a0,a1,dy,e in dis])
def mwh05(p):
    cember(p,cift=.010,dolgu=False,r=.0036);orgu(p,((4,70,.034,1.2),(24,100,-.018,1.3),(50,140,.030,1.1),(96,172,-.016,1.2)));alin(p,r=.0115,uz=2.2,dy=.010);dis_(p,0,.082,.012,dy=.022,egik=.08)
    ay(p,lambda:([dis_(p,a,L,.0085,yan=y,dy=.012,egik=e) for a,L,y,e in((12,.050,.55,.1),(30,.036,.4,.2),(62,.082,-.35,.5),(76,.105,-.6,.6),(92,.075,-.9,.6))],sark(p,72,[(.018,.0034),(.022,.0040),(.028,.0050)]),sark(p,88,[(.018,.0034),(.026,.0046)]),zinc(p,88,180,.045),zinc(p,96,180,.070),zinc(p,70,104,.040)))
    p.rozet(B(np.pi,0,.016),nor(H,ark(np.pi),np.pi),wK,r=.0075,uz=1.9,isin=4);sark(p,180,[(.020,.0036),(.026,.0048)],dy=-.045)
def mwh06(p):
    P=np.stack([H(rad(3)+(ark(rad(np.linspace(-180,180,33))[:-1])-rad(3))*v,rad(np.linspace(-180,180,33))[:-1],.012) for v in np.linspace(0,1,8)]);p.izgara(P,KUMAS,wK,.35,kapali=True);[p.boru(H(rad(np.linspace(6,66,8)),rad(a),.014),.0026,wK,n=4) for a in(0,60,120,180,240,300)]
    cember(p,off=.015,cift=.017);orgu2(p,.020,((6,60,.030,1.2),(36,100,-.016,1.4),(70,150,.026,1.1)));alin(p,r=.014,uz=1.5,ek=.024);dis_(p,0,.066,.013,off=.018,dy=.020,egik=.08);ay(p,lambda:([dis_(p,a,L,.009,off=.018,yan=y,dy=.010) for a,L,y in((15,.044,.5),(40,.036,.3),(76,.050,-.4))],[p.tas(B(rad(a),0,.020),nor(H,ark(rad(a)),rad(a)),wK,r=.0042,uz=1.) for a in(26,48,70,96)],zinc(p,100,180,.050,off=.040),sark(p,82,[(.022,.0042)],off=.022)))
    serp(p,[(a,L) for a,L in((80,.205),(104,.245),(129,.225),(154,.250),(180,.285),(206,.250),(231,.225),(256,.245),(280,.205))],KUMAS,h=82,wd=.027,uc=.10);p.rozet(B(np.pi,0,.024),nor(H,ark(np.pi),np.pi),wK,r=.009,uz=1.2,isin=6)
def dwh01(p):
    cember(p,cift=.016,r=.0044);orgu(p,((4,60,.040,1.2),(20,88,-.020,1.4),(46,120,.036,1.2),(84,160,-.018,1.3),(120,176,.028,1.)),r=.0042);dis_(p,0,.125,.021,dy=.004,off=.018,egik=.12,r=.0030,isle=.6);alin(p,r=.0165,uz=2.2,ek=.026,dy=.034)
    def f():
        for a,L,y,e in((16,.070,.35,.1),(32,.092,.10,.2),(50,.118,-.05,.30),(68,.140,-.20,.40),(86,.118,-.45,.45),(108,.085,-.5,.4)):dis_(p,a,L,.0135,yan=y,dy=.004,egik=e,curl=-.30,r=.0022)
        for a in(24,58):p.tas(B(rad(a),.004,.018),nor(H,ark(rad(a)),rad(a)),wK,r=.0065,uz=1.9)
        sark(p,70,[(.020,.0040),(.026,.0050),(.032,.0056)]);sark(p,86,[(.020,.0040),(.030,.0052)]);sark(p,112,[(.018,.0036),(.026,.0046)]);p.yaprak(H(rad(86),rad(78),.014),(.12,-1,.12),(1,0,.3),.075,.016,wK,r=.0024,isle=.6,curl=.10);p.tas(H(rad(92),rad(78),.024),nor(H,rad(92),rad(78)),wK,r=.0068,uz=2.);[sark(p,a,[(.018,.0036),(.024,.0046)]) for a in(140,160)]
    ay(p,f);dis_(p,180,.085,.017,off=.018,dy=.010,r=.0026);p.rozet(B(np.pi,0,.022),nor(H,ark(np.pi),np.pi),wK,r=.012,uz=2.,isin=6);sark(p,180,[(.022,.0042),(.034,.0060)],dy=-.022)
def dwh02(p):
    cember(p,cift=.015,r=.0040);orgu(p,((4,56,.034,1.2),(24,80,-.018,1.3)));alin(p,r=.0165,uz=1.55,ek=.022,isin=8,dy=.014);dis_(p,0,.080,.013,dy=.030,off=.016,egik=.08);tuyler(p,6,.215,.0215,3,.95);ay(p,lambda:([dis_(p,a,L,.0095,yan=y,dy=.010) for a,L,y in((15,.052,.4),(34,.060,.2),(54,.066,0))],sark(p,74,[(.020,.0040),(.022,.0044),(.034,.0058)]),sark(p,90,[(.022,.0042),(.030,.0054)])))
    # hale: başın arkasında dikenli çember, opal dizili
    c=BAS+np.array([0,.085,-.075]);R=.150;t=np.linspace(-rad(122),rad(122),46);f=lambda r,a:c+np.stack([r*np.sin(a),r*np.cos(a),0*a],-1)
    p.boru(f(R,t),.0046,wK,n=6);p.boru(f(R-.013,t),.0022,wK,n=4)
    for i,a in enumerate(rad(np.linspace(-112,112,17))):
        d=f(1,a)-f(0,a)
        if i%4==0:p.tas(f(R,a)+[0,0,.005],(0,0,1),wK,r=.0062,uz=1.3,yukari=d);p.tas(f(R,a)-[0,0,.005],(0,0,-1),wK,r=.0062,uz=1.3,yukari=d)
        p.yaprak(f(R+.002,a),d,(0,0,1),.034 if i%4==0 else .022,.0050,wK,r=0,mal=KENAR,isle=0,ince=True,nv=5,bas=.9,doruk=.1);
    for g in(1,-1):p.boru(np.stack([f(R,rad(122*g)),H(rad(86),rad(128*g),.012)]),.0036,wK,n=5)
    # arkada panel ve sarkan şeritler
    p.yaprak(B(np.pi,.055,.022),(0,-1,-.08),(0,0,-1),.150,.036,wK,r=.0030,isle=.7,bas=.85);p.rozet(B(np.pi,.004,.034),(0,.05,-1),wK,r=.014,uz=1.5,isin=8);serp(p,[(148,.165),(165,.205),(180,.240),(195,.205),(212,.165)],METAL2,h=88,wd=.014,off=.012);sark(p,180,[(.026,.0050),(.036,.0062)],dy=-.115,off=.044)
def dwh03(p):
    kuk(p,ac=48,serit=.0040,alt=.36,gen=.66,off=.030);cember(p,off=.038,cift=.018,ar=112);orgu2(p,.043,((4,54,.036,1.2),(24,80,-.020,1.3),(44,104,.030,1.1)),.0040);dis_(p,0,.105,.018,off=.044,dy=.010,egik=.06,r=.0026,isle=.6);alin(p,r=.0155,uz=2.0,ek=.054,dy=.028)
    def f():
        [dis_(p,a,L,.0115,off=.042,yan=y,dy=.008,curl=-.25) for a,L,y in((16,.062,.4),(34,.066,.1),(54,.082,-.1),(74,.095,-.4),(92,.070,-.6))]
        for s_ in(.050,.085,.125):zinc(p,84,180,s_,off=.052,bmal=TAS,bon=.0036,n=22)
        sark(p,14,[(.018,.0036)],off=.044,dy=-.012);sark(p,84,[(.022,.0042),(.030,.0052),(.034,.0058)],off=.050)
    ay(p,f);p.rozet(B(np.pi,0,.050),(0,.1,-1),wK,r=.0105,uz=1.8,isin=6);sark(p,180,[(.022,.0044),(.024,.0046),(.036,.0062)],dy=-.022,off=.056)
def kur(kod):p=Kit(Y);globals()[kod.lower().replace('-','')](p);return {'helm':p}
