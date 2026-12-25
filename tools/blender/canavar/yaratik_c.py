"""V Kemik Katedral: 13 Org Göğüs · 14 Vitray Güve · 15 Yüz Toplayan — Her diyar (nadir): 16 Terazi Yargıcı · 17 Kuyu Gözü · 18 Derisiz Süvari"""
from uzuv import *
_M={}
def maske(tip):
    """Ölü maskesi ağı, yüz -y, boy ~.21. tip: 0 huzur, 1 feryat, 2 keder, 3 gülüş."""
    if tip in _M:return _M[tip]
    A=Alan((-.12,-.10,-.15),(.12,.05,.14),.0042);A.el((0,.0,0),(.074,.052,.104),k=.02);A.el((0,-.012,-.052),(.050,.044,.052),k=.03);A.boru([(0,-.046,.032),(0,-.062,.004),(0,-.070,-.014)],[.009,.012,.015],k=.016)
    e=(.0,.010,-.004,.006)[tip];d=(-14,-30,-26,16)[tip]
    for s in(-1,1):
        A.boru([(.010*s,-.052,.040+(-.006 if tip==0 else 0)),(.034*s,-.052,.046+e),(.060*s,-.034,.036-(.012 if tip in(1,2) else 0))],[.009,.009,.005],k=.012,n=4);A.el((.034*s,-.040,-.012),(.022,.018,.018),k=.02);A.el((.031*s,-.052,.018),(.017,.040,.0065 if tip==0 else .011),(0,d*s*.6,0),.006,'-')
    if tip==1:A.el((0,-.055,-.062),(.020,.040,.031),k=.012,op='-')
    elif tip==3:A.boru([(-.036,-.045,-.040),(-.02,-.056,-.056),(0,-.060,-.060),(.02,-.056,-.056),(.036,-.045,-.040)],.0062,k=.006,op='-',n=4)
    elif tip==2:A.boru([(-.028,-.048,-.066),(0,-.060,-.052),(.028,-.048,-.066)],.0055,k=.006,op='-',n=4)
    else:A.boru([(-.022,-.052,-.052),(0,-.060,-.054),(.022,-.052,-.052)],.0040,k=.008,op='-',n=4)
    A.el((0,.028,0),(.064,.052,.094),k=.01,op='-');A.kutu((0,.06,0),(.12,.045,.14),k=.004,op='-');v,f=A.ag(.0012,.0018,16);_M[tip]=(v,[tuple(q) for q in f]);return _M[tip]
def bakan(p,yon,o=1.,egik=0,tip=0):
    """Maskeyi p'ye, yüzü yon'a dönük koy."""
    y=-birim(V(*yon));u=birim(np.cross(y,[0,0,1.]));w=np.cross(u,y);c,s=np.cos(np.radians(egik)),np.sin(np.radians(egik));u,w=c*u+s*w,c*w-s*u;v,f=maske(tip);return (v*o)@np.column_stack([u,y,w]).T+V(*p),f
def boru_org(p,r,h,rot=(0,0,0)):
    """Org borusu: konik ayak, ağız yarığı, taç."""
    a=torna([(r*.30,0),(r*.95,h*.13),(r,h*.15),(r,h*.985),(r*1.10,h*.99),(r*1.10,h),(r*.86,h),(r*.86,h*.8),(.001,h*.78)],20,p,rot);R=don(*rot);b=[];z=h*.18
    b.append((lambda m:(m[0]@R.T+V(*p),m[1]))(torna([(r*1.012,z),(r*1.012,z+r*1.1)],8,(0,0,0),a0=-125,a1=-55)))
    c=[(lambda m:(m[0]@R.T+V(*p),m[1]))(halka((0,0,q),r*1.03,r*.10,(0,0,0),20,6)) for q in(h*.155,h*.55,h*.93)]
    c.append((lambda m:(m[0]@R.T+V(*p),m[1]))(tup([[-r*.75,-r*.75,z+r*1.05,r*.10],[0,-r*1.10,z+r*1.75,r*.10],[r*.75,-r*.75,z+r*1.05,r*.10]],None,6,4)));return a,birles(b),birles(c)
def c13():
    Y=Yaratik();g=rs(14);ET=mlz('et','et',0x8A8078,0x453C40,0xBEB4A6);KM=mlz('km','kemik',0xBDB095,0x72644F,0xDDD2B8);PR=mlz('pr','pirinc',0x8C734B,0x3E2F1A,0xC8A870);KY=mlz('ky','demir',0x7E7A78,0x3A3840,0xB0ACA4,ruf=.38);SY=mlz('sy','tas',0x0A0809,ruf=.9,kenar=0);BZ=mlz('bz','bez',0x32283C,0x17121E,0x5E4E68);BZ2=mlz('bz2','bez',0x6E2A2C,0x35141A,0x9A4C44);TH=mlz('th','kabuk',0x3E2A20,0x1C1210,0x74543A,cat=.2,bump=.5);PL=mlz('pl','',0,parla=0xC8A0F0,guc=4);TR=mlz('tr','kemik',0x3A3230,0x1A1616,0x6E645C)
    A=Alan((-1.05,-.95,-.02),(1.05,.65,2.45),.0112);A.el((0,.08,1.16),(.30,.24,.20),k=.08);A.boru([[0,.08,1.16,.24],[0,.06,1.45,.25],[0,.02,1.72,.30]],k=.1,n=4);A.el((0,.04,1.76),(.40,.29,.30),k=.1);om=V(.46,.02,1.90)
    for s in(-1,1):A.el((.46*s,.02,1.90),(.17,.17,.17),k=.08);A.boru([[.12*s,-.02,1.98,.10],[.42*s,.02,1.96,.11]],k=.08)
    A.boru([[0,-.06,1.98,.13],[0,-.24,2.08,.10],[0,-.36,2.12,.085]],k=.07,n=4)
    for i in range(7):A.el((0,-.02-.05*i,2.115+.012*i-.0035*i*i),(.022,.026,.030),k=.02)
    A.el((0,-.20,1.70),(.21,.20,.27),k=.03,op='-')
    T=[];KL=[(-1,(-.88,-.10,1.52),(-.40,-.62,1.36)),(1,(.90,-.06,1.55),(.30,-.64,1.38))]
    for s,e,h in KL:uzuv(A,(om[0]*s,.02,1.90),e,h,.125,kas=.9,ince=.75);T.append(el(A,h,(-s*.35,-.75,.25 if s<0 else -.1),1.55,rot=180 if s<0 else 180,ac=1.5,uz=1.25))
    LB=[(-1,(-.24,-.20,.66),(-.26,.10,.13)),(1,(.26,-.06,.64),(.32,.22,.13))]
    for s,k,a in LB:uzuv(A,(.17*s,.08,1.10),k,a,.155,kas=.6,ters=-1);T.append(ayak(A,a,(.2*s,-1,0),1.6,pence=.5))
    Y.ekle(A.ag(.006,.009,9),ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    # açık kaburga: kapı gibi iki yana açılmış; içinde küçük borular
    K=[]
    for i in range(8):
        z=1.94-.066*i;w=.235-.010*abs(i-3)
        for s in(-1,1):K.append(tup([[s*w*.96,-.06,z+.03,.020],[s*(w+.075),-.20,z+.02,.019],[s*(w+.085),-.36,z-.005,.016],[s*(w*.86),-.47-.008*i,z-.02,.012],[s*(w*.62),-.45,z-.025,.007]],None,9,6))
    Y.ekle(birles(K),KM,'Göğüs orgu');B1,B2,B3=[],[],[]
    for i in range(9):x=(i-4)*.043;a,b,c=boru_org((x,-.13-.02*np.cos(x*9),1.47),.0185,.34-.028*abs(i-4)+.03*(i%2));B1.append(a);B2.append(b);B3.append(c)
    # sırt boruları: iki sıra, kanat gibi açılan
    for i in range(15):
        t=(i-7)/7;h=1.42-.62*abs(t)**1.25+.05*(i%2);r=.066-.022*abs(t);a,b,c=boru_org((t*.52,.29-.05*abs(t),1.66+.05*abs(t)),r,h,(-7,t*24,0));B1.append(a);B2.append(b);B3.append(c)
    for i in range(12):
        t=(i-5.5)/5.5;h=1.02-.45*abs(t)+.04*(i%2);r=.046-.010*abs(t);a,b,c=boru_org((t*.46,.19-.03*abs(t),1.80),r,h*.78,(-3,t*22,0));B1.append(a);B2.append(b);B3.append(c)
    Y.ekle(birles(B1),KY,'Org boruları');Y.ekle(birles(B2),SY,'Org boruları');Y.ekle(birles(B3),PR,'Org boruları')
    for zz,o in((2.02,1.),(2.34,1.22)):Y.ekle(tup([[t*.60*o,.235-.03*abs(t)+.0*o,zz-.10*t*t+.05*np.cos(t*9),.024] for t in np.linspace(-1,1,40)],None,8,2),PR,'Org boruları')
    Y.isikla((0,-.26,1.66),0xC8A0F0,5,.08);Y.ekle(birles([kure((0,-.05,1.55+.09*i),.020,10) for i in range(4)]),PL,'Göğüs orgu')
    # klavye: diş tuşlar, ahşap yatak
    KB,D1,D2=[],[],[]
    yay=lambda a,r:V(np.sin(a)*r,.02-np.cos(a)*r,0)
    KB.append(tup([[*(yay(a,.62)+V(0,0,1.255)),.050] for a in np.linspace(-.95,.95,30)],None,8,2));KB.append(tup([[*(yay(a,.52)+V(0,0,1.315)),.032] for a in np.linspace(-.95,.95,30)],None,8,2))
    for i in range(27):
        a=-.92+1.84*i/26;p=yay(a,.60)+V(0,0,1.305);u=yay(a,1.)-V(0,.02,0);dz=-.012 if i in(5,8,17,20) else 0;D1.append(koni(p-u*.075+V(0,0,.008),p+u*.095+V(0,0,dz-.004),.021,8,(0,0,.010),.012))
        if i%7 not in(2,6) and i<26:q=yay(a+.035,.565)+V(0,0,1.332);D2.append(koni(q-u*.045,q+u*.040,.011,7,(0,0,.005),.007))
    Y.ekle(birles(KB),TH,'Klavye');Y.ekle(birles(D1),KM,'Klavye');Y.ekle(birles(D2),SY,'Klavye');Y.ekle(birles([halka(yay(a,.60)+V(0,0,1.27),.075,.012,(90,0,np.degrees(a)),22,8) for a in(-.97,.97)]+[tup([[s*.50,-.33,1.27,.014],[s*.40,-.14,1.40,.014],[s*.30,.0,1.52,.014]],None,8,5) for s in(-1,1)]),PR,'Klavye')
    # baş: açık çeneli, göz oyukları dikili; ucu kırık haleli
    S=Alan((-.24,-.72,1.86),(.24,-.18,2.44),.0052);d=kafatasi(S,(0,-.44,2.14),1.42,(10,0,0),1.15);R=don(10,0,0);c=V(0,-.44,2.14)
    for s in(-1,1):S.boru([c+R@V(.060*s,-.05,-.04)*1.42,c+R@V(.052*s,-.055,-.13)*1.42],.012,k=.016)
    Y.ekle(S.ag(.002,.004,14),KM,'Baş');Y.ekle(d,KM,'Baş');Y.ekle(birles([kure(c+R@V(.029*s,-.078,.004)*1.42,.016,12) for s in(-1,1)]),PL,'Baş');L=[halka(c+V(0,.10,.12),.235,.011,(82,0,0),60,8)]
    for i in range(24):a=i*np.pi/12;L.append(koni(c+V(np.cos(a)*.235,.10,.12+np.sin(a)*.235),c+V(np.cos(a)*(.30+.05*(i%2)),.11,.12+np.sin(a)*(.30+.05*(i%2))),.010,6))
    Y.ekle(birles(L),PR,'Baş')
    # etek, kaymış cüppe, sırma şerit
    Y.ekle(etek((0,.08),.31,.50,1.20,.10,17,.10,toh=4,on=.86,taban=.80,oy=.22),BZ,'Cüppe',kal=.007);Y.ekle(etek((0,.08),.325,.46,1.18,.42,11,.10,a0=20,a1=160,toh=9,on=.9,taban=.8,oy=.2),BZ2,'Cüppe',kal=.007)
    for s in(-1,1):Y.ekle(serit([(.12*s,-.26,1.16),(.16*s,-.40,.92),(.18*s,-.42,.62),(.19*s,-.38,.34)],[.07,.085,.09],3+s,(1,0,0),.02),BZ2,'Cüppe',kal=.006);Y.ekle(birles([kure((s*(.14+.012*i),-.375-.028*min(i,3)+.0*i,1.02-.10*i),.012,8) for i in range(6)]),PR,'Cüppe')
    Y.ekle(tup([[np.cos(a)*.325,.08+np.sin(a)*.285,1.19,.022] for a in np.linspace(0,6.2832,40)],None,9,2,lambda a,t:1+.2*np.sin(a*2+t*160)),PR,'Cüppe')
    Y.ic='toz';Y.kam=dict(aci=-24,yuk=2);Y.zayif=['Göğüsteki küçük borular: kırılınca ses dalgası saldırısı kesilir'];Y.kes={'org':[(0,.12)]}
    Y.kem=[('omurga',[(0,.08,1.12),(0,.06,1.42),(0,.03,1.78),(0,-.10,2.02),(0,-.52,2.20)])]+[('kol',[(om[0]*s,.02,1.90),e,h,(h[0]-.08*s,h[1]-.20,h[2]+.03)]) for s,e,h in KL]+[('bacak',[(.17*s,.08,1.10),k,a,(a[0]*1.1,a[1]-.22,.03)]) for s,k,a in LB]+[('org',[(.26*s,.27,1.74),(.44*s,.33,2.62)]) for s in(-1,1)]
    Y.ayr=[((0,-.50,2.12),2.1,-20,0),((0,-.62,1.38),2.7,-16,22),((.1,.25,2.35),3.6,150,8)];return Y
def c14():
    Y=Yaratik();g=rs(15);KR=mlz('kr','demir',0x2E2C30,0x141316,0x6A6670,ruf=.5);TY=mlz('ty','tuy',0x8E8070,0x4A3E3A,0xC8BCA4);TY2=mlz('ty2','tuy',0x4A3A4E,0x221A28,0x7E6A80);KT=mlz('kt','kabuk',0x3A3036,0x18141A,0x6E5E60,ruf=.45,bump=.4,cat=.2);KM=mlz('km','kemik',0xB8AC94,0x6A5E4E,0xDCD2BC);PR=mlz('pr','pirinc',0x8C734B,0x3E2F1A,0xC8A870);GZ=mlz('gz','',0,parla=0xD8A850,guc=1.6);BZ=mlz('bz','bez',0x3A2E44,0x1A1420,0x66566E)
    cam=[mlz('c%d'%i,'cam',c,c2,c3,isi=(c,e),gec=.35,ruf=.18,bump=.5,ol=9) for i,(c,c2,c3,e) in enumerate(((0x6A1E1E,0x300A0C,0xA8443A,.42),(0x8E6428,0x4E3212,0xC89A50,.45),(0x43345E,0x1E162E,0x7A6498,.42),(0x2C5456,0x122C2E,0x5E9690,.36),(0x94875F,0x544A30,0xC4B68C,.36)))]
    P=[[] for _ in range(5)];K=[];U=[]
    def kanat(kok,a0,a1,n,T,Lf,s,secim,gul=None):
        kok=V(*kok);nok=lambda a,t:kok+V(s*np.cos(a)*Lf(a)*t,.05+.26*t*t+.02*np.sin(a*9)*t,np.sin(a)*Lf(a)*t);A_=np.linspace(np.radians(a0),np.radians(a1),n+1)
        def uc(a,t):   # dış kenar: iki damar arasında sivri kemer
            i=(a-A_[0])/(A_[1]-A_[0]);f=i-np.floor(i);b=1+(.085*(1-abs(2*f-1))**.7-.02 if t>.985 else 0);return nok(a,t*b)
        G=None
        if gul:G=nok(np.radians(gul[0]),gul[1])
        for i in range(n):
            for j in range(len(T)-1):
                a,b,c,d=A_[i]+.012,A_[i+1]-.012,T[j]+.008,T[j+1]-(.006 if j<len(T)-2 else 0);m=nok((a+b)/2,(c+d)/2)
                if G is not None and np.linalg.norm((m-G)*V(1,0,1))<gul[2]*1.02:continue
                bol_=2 if j>=2 and (i*7+j*3)%3 else 1   # bazı camlar çaprazdan bölünür
                ks=[(a,b)] if bol_==1 else [(a,(a+b)/2-.008),((a+b)/2+.008,b)]
                for q,(x,y) in enumerate(ks):
                    if g.random()<.045 and j>2:continue   # kırık cam
                    P[secim(i,j,q)].append(yuz(lambda u,v:np.array([[uc(x+(y-x)*uu,c+(d-c)*vv) for uu,vv in zip(r1,r2)] for r1,r2 in zip(u,v)]),7,5))
                if bol_==2:K.append(tup([[*nok((a+b)/2,q),.0055] for q in np.linspace(c,d,4)],None,6,2))
        for i,a in enumerate(A_):K.append(tup([[*nok(a,q),.017*(1-.55*q)+.002] for q in np.linspace(.0,1.015,9)],None,8,2))
        for j,t in enumerate(T[1:]):K.append(tup([[*uc(a,t),.0085 if j<len(T)-2 else .0125] for a in np.linspace(A_[0],A_[-1],n*10+1)],None,7,0))
        if gul:   # gül pencere gözü
            r=gul[2];G=G+V(0,-.025,0);K.extend([halka(G,r,.013,(90,0,0),40,8),halka(G,r*.36,.010,(90,0,0),26,8),halka(G,r*.80,.006,(90,0,0),40,6)])
            for q in range(10):
                z=q*np.pi/5;K.append(tup([[*(G+V(np.cos(z)*r*k,0,np.sin(z)*r*k)),.006] for k in(.36,.7,1.)],None,6,2));P[(0,2)[q%2]].append(yuz(lambda u,v:np.stack([G[0]+np.cos(z+.05+u*.53)*r*(.38+.40*v),G[1]+0*u,G[2]+np.sin(z+.05+u*.53)*r*(.38+.40*v)],-1),7,4));P[1].append(yuz(lambda u,v:np.stack([G[0]+np.cos(z+.05+u*.53)*r*(.82+.16*v),G[1]+0*u,G[2]+np.sin(z+.05+u*.53)*r*(.82+.16*v)],-1),7,2))
            U.append(torna([(.001,.02),(r*.18,.016),(r*.33,0)],20,G,(90,0,0)))
    on=lambda a:1.12*(1-.30*abs((np.degrees(a)-38)/50)**1.6)+.02*np.sin(a*5);ar=lambda a:.80*(1-.36*abs((np.degrees(a)+52)/42)**1.5)+.16*np.exp(-((np.degrees(a)+66)/9)**2)
    for s in(-1,1):
        kanat((.07*s,.08,1.56),84,-6,9,[.07,.22,.40,.60,.80,1.],on,s,lambda i,j,q:(2,0,1,0,2)[j] if (i+q)%3 else (1,4,0,2,3)[j],(40,.62,.185));kanat((.06*s,.13,1.40),-14,-92,7,[.08,.30,.55,.80,1.],ar,s,lambda i,j,q:(1,3,2,0)[j] if (i+q)%2 else (4,1,3,2)[j],(-50,.60,.115))
    for i,p in enumerate(P):
        if p:Y.ekle(birles(p),cam[i],'Vitray kanatlar',kal=.006)
    Y.ekle(birles(K),KR,'Kurşun damarlar');Y.ekle(birles(U),GZ,'Vitray kanatlar')
    # beden: tüylü göğüs, boğumlu karın
    A=Alan((-.5,-.6,.15),(.5,.4,2.05),.0075);A.el((0,.02,1.52),(.135,.125,.17),k=.05);A.el((0,-.03,1.72),(.075,.08,.08),k=.05);T=[]
    for i in range(9):t=i/8;A.el((0,.03+.10*np.sin(t*2.2),1.34-.115*i),((.105-.075*t)*1.,(.10-.07*t),.075-.02*t),k=.018)
    KL=[(-1,(-.30,-.10,1.36),(-.17,-.40,1.46),.036),(1,(.30,-.10,1.36),(.17,-.40,1.46),.036),(-1,(-.27,-.12,1.12),(-.22,-.38,.98),.030),(1,(.27,-.12,1.12),(.22,-.38,.98),.030)]
    for i,(s,e,h,r) in enumerate(KL):uzuv(A,(.10*s,-.02,1.58-.16*(i//2)),e,h,r,kas=.3);T.append(el(A,h,((-.5*s,-.5,.8) if i<2 else(-.1*s,-.7,-.7)),.88,rot=90*s,ac=.7,uz=1.3))
    LB=[(s,(.17*s,-.13,.92),(.13*s,.06,.60),(.15*s,-.04,.42)) for s in(-1,1)]
    for s,k,h,a in LB:A.boru([[.07*s,.03,1.26,.040],[*k,.024],[*h,.016],[*a,.010]],k=.02);T+=[koni(a,V(*a)+V(d*.03,-.05,-.06),.009,7) for d in(-1,0,1)]
    Y.ekle(A.ag(.002,.004,16),KT,'Beden');Y.ekle(birles(T),KM,'Beden');F,F2=[],[]
    for i in range(420):   # göğüs kürkü
        th=g.uniform(0,6.28);z=g.uniform(-1,1);r=np.sqrt(1-z*z);n=V(np.cos(th)*r,np.sin(th)*r,z);p=V(0,.02,1.55)+n*V(.135,.125,.165)
        (F if g.random()<.6 else F2).append(tuy(p,n*.9+V(0,0,-.75),n,g.uniform(.07,.13),.013,.25,5))
    for i in range(260):t=g.uniform(0,1);th=g.uniform(0,6.28);r=.105-.075*t;p=V(np.cos(th)*r,.03+.10*np.sin(t*2.2)+np.sin(th)*r,1.36-.92*t);F2.append(tuy(p,(np.cos(th)*.35,np.sin(th)*.35,-1),(np.cos(th),np.sin(th),0),g.uniform(.05,.10)*(1.1-.4*t),.011,.1,5))
    for i in range(130):a=g.uniform(0,6.28);F.append(tuy((np.cos(a)*.085,-.02+np.sin(a)*.09,1.68+g.uniform(-.02,.04)),(np.cos(a),np.sin(a),.15-.4*g.random()),(0,0,1),g.uniform(.09,.15),.015,.35,5))
    Y.ekle(birles(F),TY,'Kürk yaka');Y.ekle(birles(F2),TY2,'Kürk yaka')
    # baş: ölü maskesi + bileşik göz + tarak anten + kemer taç
    c=V(0,-.09,1.83);H=Alan((-.18,-.28,1.68),(.18,.08,2.02),.0045);d=kafatasi(H,c-V(0,0,.02),.95,(6,0,0),.1,oyuk=1.25);Y.ekle(H.ag(.0015,.002,20),KM,'Baş');Y.ekle(d,KM,'Baş');Y.ekle(birles([kure(c+V(.030*s,-.072,-.014),(.026,.022,.027),20) for s in(-1,1)]),GZ,'Baş');L=[]
    for s in(-1,1):
        q=egri([c+V(.03*s,-.04,.07),c+V(.10*s,-.08,.20),c+V(.24*s,-.09,.30),c+V(.42*s,-.05,.33)],9);L.append(tup(np.column_stack([q,np.linspace(.008,.003,len(q))]),None,7,0))
        for i in range(3,len(q)-1):
            t=birim(q[i+1]-q[i-1]);n=birim(np.cross(t,[0,1,0]));w=.085*np.sin(np.pi*(i/len(q)*.8+.15))
            for z in(-1,1):L.append(koni(q[i],q[i]+(n*z+t*.55)*w,.0032,5,uc=.0008))
    Y.ekle(birles(L),TY2,'Baş');L=[]
    for x,h in((-.05,.075),(-.025,.11),(0,.15),(.025,.11),(.05,.075)):L.append(koni(c+V(x,-.035,.070),c+V(x*1.4,-.02,.075+h),.009,6))
    Y.ekle(birles(L),PR,'Baş');Y.ekle(birles([kure(V(s*.02,-.44,1.62)*1.,.008,8) for s in(-1,1)]+[halka((0,-.13,1.66),.05,.004,(70,0,0),24,6)]),PR,'Baş')
    # yırtık cüppe şeritleri + avuçta tutulan vitray şamdan
    for i in range(7):a=-2.4+i*.55;x,y=np.cos(a),np.sin(a);Y.ekle(serit([(x*.10,.02+y*.10,1.24),(x*.17,.04+y*.17,.95),(x*.15+.02*np.sin(i),.10+y*.16,.62),(x*.2,.16+y*.15,.34)],[.035,.05,.045,.012],i,(-y,x,0),.02),BZ,'Cüppe şeritleri',kal=.003)
    m=V(0,-.52,1.52);Y.ekle(birles([torna([(.05,0),(.052,.012),(.012,.022),(.010,.06),(.030,.075),(.030,.082),(.0,.082)],20,m-V(0,0,.06)),halka(m+V(0,0,.09),.055,.005,(0,0,0),6,6)]+[tup([[np.cos(a)*.052,m[1]+np.sin(a)*.052,m[2]+.02,.004],[np.cos(a)*.055,m[1]+np.sin(a)*.055,m[2]+.09,.004],[0,m[1],m[2]+.17,.003]],None,6,0) for a in np.arange(6)*np.pi/3]),PR,'Fener');Y.ekle(alev(m+V(0,0,.022),1.5),GZ,'Fener');Y.isikla(m+V(0,0,.05),0xE8B060,2.6);Y.isikla((0,.9,1.5),0xF0D0B0,55,.6)
    Y.ic='cam';Y.oz=900;Y.yogun={'kanat':.05};Y.kam=dict(aci=-16,yuk=0,dz=.0);Y.zayif=['Gül pencere gözleri: dört göz kırılınca güve yere düşer'];Y.kes={'kanat':[(0,.12),(1,.0)]}
    LB=[(s,k,h,h) for s,k,h,a in LB];Y.kem=[('omurga',[(0,.10,.95),(0,.05,1.25),(0,.02,1.52),(0,-.02,1.70),(0,-.10,1.86)]),('karın',[(0,.12,.95),(0,.12,.68),(0,.09,.42)])]+[('kol',[(.10*s,-.02,1.58-.16*(i//2)),e,h,(h[0]*.8,h[1]-.08,h[2]+(.08 if i<2 else -.08))]) for i,(s,e,h,r) in enumerate(KL)]+[('bacak',[(.07*s,.03,1.26),k,h]) for s,k,h,a in LB]+[('kanat',[(.07*s,.08,1.56),(.45*s,.18,1.92),(.86*s,.36,2.24)]) for s in(-1,1)]+[('kanat',[(.06*s,.13,1.40),(.30*s,.20,1.10),(.50*s,.34,.82)]) for s in(-1,1)]
    Y.ayr=[((0,-.12,1.80),1.7,-14,2),((.55,.25,2.0),3.0,-4,0),((0,-.3,1.35),2.4,-30,6)];return Y
def c15():
    Y=Yaratik();g=rs(16);ET=mlz('et','et',0x9A8E86,0x4E444C,0xC8BEB0,sss=.12);BZ=mlz('bz','bez',0x2A2430,0x130F18,0x50465A);BZ2=mlz('bz2','bez',0x5E5250,0x2E2628,0x8A7C72);M1=mlz('m1','kemik',0xC4B89E,0x82745E,0xE4DAC4,ruf=.4,cat=.25);M2=mlz('m2','pirinc',0x8C734B,0x3E2F1A,0xC8A870);M3=mlz('m3','kabukdeniz',0x8E8A90,0x4E4A56,0xBEBAC0,cat=.6);IP=mlz('ip','bez',0x6E2A2C,0x35141A,0x9A4C44);TR=mlz('tr','kemik',0x2E2628,0x141012,0x5E5254);GZ=mlz('gz','',0,parla=0xC8A0F0,guc=4);KP=mlz('kp','et',0x0A080A,ruf=.7,kenar=0,cat=0)
    A=Alan((-1.15,-1.0,-.02),(1.15,.6,2.95),.0098);A.boru([[0,.12,.95,.13],[0,.13,1.25,.14],[0,.08,1.62,.17],[0,.0,1.90,.12]],k=.08,n=4)
    q=egri([[0,.04,1.90,.085],[0,.06,2.12,.062],[0,-.06,2.34,.056],[0,-.26,2.46,.055],[0,-.42,2.44,.062]],6);A.boru(q,k=.03)
    for i in range(2,len(q)-2,2):A.el(q[i][:3]+V(0,.030,.030),(.030,.026,.026),k=.02)
    for s in(-1,1):A.boru([q[4][:3]+V(.035*s,-.03,0),q[14][:3]+V(.038*s,-.02,-.03),q[-2][:3]+V(.04*s,0,-.03)],.016,k=.02,n=4)
    T=[];KL=[(-1,1.80,(-.62,.02,2.06),(-.80,-.42,2.30),0),(1,1.80,(.64,.04,2.02),(.86,-.36,2.20),1),(-1,1.66,(-.70,-.06,1.50),(-.68,-.62,1.60),2),(1,1.66,(.68,-.08,1.46),(.60,-.64,1.44),3),(-1,1.52,(-.46,-.12,1.12),(-.30,-.62,1.16),1),(1,1.52,(.48,-.12,1.08),(.26,-.60,.92),0)]
    for i,(s,z,e,h,t) in enumerate(KL):A.el((.18*s,.03,z),(.075,.075,.07),k=.05);uzuv(A,(.19*s,.03,z),e,h,.058,kas=.35);T.append(el(A,h,((-.15*s,-.75,.65),(-.15*s,-.75,.65),(.1*s,-.8,.5),(.1*s,-.8,.55),(-.2*s,-.8,.5),(-.2*s,-.8,.5))[i],1.25,rot=180,ac=.9,uz=1.3))
    hc=V(0,-.50,2.43);A.el(hc,(.088,.095,.118),k=.03);A.el(hc+V(0,-.10,-.0),(.056,.05,.080),k=.02,op='-')   # yüzü yok: içe çökük
    LB=[(s,(.13*s,-.12-.05*s,.52),(.14*s,.10,.12)) for s in(-1,1)]
    for s,k,a in LB:uzuv(A,(.08*s,.12,.92),k,a,.075,kas=.4,ters=-1);T.append(ayak(A,a,(.15*s,-1,0),1.15,pence=.6))
    Y.ekle(A.ag(.004,.006,12),ET,'Beden');Y.ekle(birles(T),TR,'Beden');Y.ekle(kure(hc+V(0,-.052,0),(.052,.012,.075),20),KP,'Beden');Y.ekle(birles([kure(hc+V(x,-.075,z),r,10) for x,z,r in((-.018,.022,.0085),(.020,.018,.0085))]),GZ,'Beden')
    # eldeki maskeler; başta yana kaymış maske
    G=[[],[],[]]
    for i,(s,z,e,h,t) in enumerate(KL):G[(0,1,2,0,2,1)[i]].append(bakan(V(*h)+V(0,-.16,.135),(s*.35,-1,.05),1.28,s*(-12+7*i%20),t))
    G[0].append(bakan(hc+V(.105,-.105,.035),(.75,-1,.12),1.18,-24,3));L=[tup([[*(hc+V(.17,-.05,.05)),.004],[*(hc+V(.06,.085,.06)),.004],[*(hc+V(-.09,.02,.03)),.004],[*(hc+V(-.03,-.11,.09)),.004]],None,6,6)]
    # pelerin: iki katman + dikili maskeler
    yv=lambda a,z,R:V(np.cos(a)*R,.10+np.sin(a)*R*.85,z)
    Y.ekle(etek((0,.12),.20,.52,1.92,.03,21,.11,a0=-62,a1=242,toh=12,on=.86,taban=.93,oy=.10,us=.95,nu=200),BZ,'Maske pelerin',kal=.007);Y.ekle(etek((0,.10),.215,.40,1.95,1.05,15,.12,a0=-40,a1=220,toh=5,on=.86,taban=.76,oy=.3,us=.8),BZ2,'Maske pelerin',kal=.006)
    for k,(z,R,n) in enumerate(((1.42,.44,9),(1.10,.48,10),(.78,.52,11),(.46,.55,11))):
        for i in range(n):
            a=np.radians(-46+272*(i+.5*(k%2)+.2)/n);p=yv(a,z+g.uniform(-.03,.03),R+.02);t=int(g.integers(0,4));o=g.uniform(.82,1.12);G[int(g.choice(3,p=[.55,.2,.25]))].append(bakan(p,(np.cos(a),np.sin(a),.12),o,g.uniform(-16,16),t));u=p+V(0,0,.09*o);L.append(tup([[*u,.004],[*(u+V(g.normal()*.015,0,.10)-V(np.cos(a),np.sin(a),0)*.03),.004]],None,5,3))
    for i,m in enumerate((M1,M2,M3)):Y.ekle(birles(G[i]),m,'Maskeler',kal=.0)
    for s in(-1,1):
        for i in range(3):p=hc+V(.09*s,.02,.02-.03*i);L.append(tup([[*p,.004],[*(p+V(.02*s,.04,-.18)),.004],[*(p+V(.03*s,.03,-.42-.08*i)),.003]],None,5,5))
    Y.ekle(birles(L+[tup([[np.cos(a)*.215,.08+np.sin(a)*.18,1.93+.02*np.sin(a*4),.024] for a in np.linspace(0,6.2832,36)],None,9,2,lambda a,t:1+.24*np.sin(a*2+t*140))]),IP,'İpler');Y.ekle(serit([(0,-.10,1.60),(0,-.09,1.30),(0,-.06,1.0),(.02,-.10,.62)],[.13,.14,.16,.17],6,(1,0,0),.03),BZ2,'Maske pelerin',kal=.006)
    # belinde iğne ve makara
    Y.ekle(birles([koni((.10,-.13,1.18),(.02,-.20,.80),.007,7),halka((.105,-.13,1.20),.012,.003,(90,0,20),14,6)]),M2,'İpler')
    Y.kam=dict(aci=-20,yuk=0);Y.zayif=['Başındaki maske: düşünce boş yüz açılır, 4 sn sersemler'];Y.sabit={'Maskeler':1,'İpler':1}
    Y.kem=[('omurga',[(0,.12,.95),(0,.13,1.25),(0,.08,1.60),(0,.03,1.90),(0,.05,2.14),(0,-.16,2.41),(0,-.52,2.44)])]+[('kol',[(.19*s,.03,z),e,h,(h[0],h[1]-.13,h[2]+.09)]) for s,z,e,h,t in KL]+[('bacak',[(.08*s,.12,.92),k,a,(a[0]*1.1,a[1]-.17,.03)]) for s,k,a in LB]
    Y.ayr=[((.02,-.50,2.42),2.0,-20,0),((-.70,-.70,1.76),1.9,-24,2),((.0,.40,1.1),3.0,160,6)];return Y
def c16():
    Y=Yaratik();g=rs(17);ET=mlz('et','et',0x8E8A82,0x4A4848,0xC0BAAC,sss=.1);BZ=mlz('bz','bez',0x24383A,0x101C1E,0x4A6664);BZ2=mlz('bz2','bez',0x8A7E68,0x4A4238,0xB8AC94);PR=mlz('pr','pirinc',0x8C734B,0x3A3420,0xC8A870);DM=mlz('dm','demir',0x3E4242,0x1C1E1E,0x7E8682);KM=mlz('km','kemik',0xB8AC92,0x6E624E,0xDAD0B8);KN=mlz('kn','bez',0x6E2422,0x34100F,0x9A4238);KL_=mlz('kl','et',0x7A2E2A,0x3E1414,0xA8564A,ruf=.3,cat=.05);TR=mlz('tr','kemik',0x34302E,0x181514,0x645C56);AL=mlz('al','',0,parla=0x5CE4D4,guc=9);TH=mlz('th','kabuk',0x3A2C22,0x1A1310,0x6E563E,cat=.2,bump=.5);GZ=mlz('gz','et',0xC8C4B0,0x8E8A7A,0xE4E0D0,ruf=.1,bump=.1,cat=0,kenar=0);SY=mlz('sy','et',0x0A0C0C,ruf=.1,bump=0,cat=0,kenar=0)
    A=Alan((-.95,-.85,.35),(.95,.45,2.35),.0088);om=V(.23,.0,1.70);govde(A,(0,.05,1.10),(0,.02,1.46),(0,-.02,1.76),om,1.0,.75,10);A.boru([[0,-.02,1.76,.055],[0,-.06,1.90,.05]],k=.04);T=[]
    h1,h2=V(-.34,-.52,1.34),V(.42,-.50,1.62);KL=[(-1,(-.40,-.10,1.36),h1),(1,(.48,-.08,1.40),h2)]
    for s,e,h in KL:uzuv(A,(.23*s,0,1.70),e,h,.062,kas=.4)
    T.append(el(A,h1,(.05,-1,.05),1.3,rot=90,ac=.4));T.append(el(A,h2,(0,-.25,1),1.45,rot=0,ac=1.1,uz=1.2))
    c=V(0,-.09,2.02);A.el(c+V(0,.015,.03),(.088,.100,.118),k=.03);A.el(c+V(0,-.03,-.055),(.060,.065,.065),k=.04);A.boru([c+V(0,-.085,.0),c+V(0,-.112,-.030)],[.012,.017],k=.02);A.boru([c+V(-.028,-.080,-.070),c+V(0,-.094,-.068),c+V(.028,-.080,-.070)],.005,k=.006,op='-',n=4)
    for s in(-1,1):A.boru([c+V(.05*s,-.06,-.02),c+V(.045*s,-.055,-.07)],.012,k=.03)
    Y.ekle(A.ag(.004,.005,13),ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    # göz bağı + uçları, ağız dikişi, terazi halesi
    L=[]
    for i in range(4):L.append(tup([[np.cos(a)*(.094+.002*i),c[1]+.010+np.sin(a)*.110,c[2]+.028+.014*(i-1.5)+.010*np.sin(a*2+i),.0095] for a in np.linspace(0,6.2832,34)],None,8,0))
    Y.ekle(birles(L),KN,'Göz bağı');[Y.ekle(serit([c+V(.02*s,.115,.03),c+V(.06*s,.20,-.06),c+V(.09*s,.21,-.28),c+V(.10*s,.26,-.55)],[.022,.034,.038,.03],s+4,(1,.2,0),.03),KN,'Göz bağı',kal=.003) for s in(-1,1)];Y.ekle(birles([tup([[x,c[1]-.094+abs(x)*.4,c[2]-.054,.0024],[x+.004,c[1]-.102+abs(x)*.4,c[2]-.068,.0024],[x,c[1]-.092+abs(x)*.4,c[2]-.083,.0024]],None,5,3) for x in np.linspace(-.024,.024,5)]),TR,'Göz bağı')
    H=c+V(0,.13,.04);L=[halka(H,.27,.012,(90,0,0),70,8),halka(H,.215,.007,(90,0,0),60,7)]
    for i in range(48):a=i*np.pi/24;r=(.225,.262) if i%4 else(.215,.33);L.append(koni(H+V(np.cos(a)*r[0],0,np.sin(a)*r[0]),H+V(np.cos(a)*r[1],0,np.sin(a)*r[1]),.0045 if i%4 else .009,6,uc=.003 if i%4 else .001))
    L.append(koni(H+V(0,-.0,.0),H+V(.10,-.01,.225),.007,6));Y.ekle(birles(L),PR,'Hale')
    # omuz kirişi: boyunduruk + zincir + iki kefe (dengesiz)
    z0=1.83;eg=.10;K=lambda x:V(x,.055,z0+eg*x+.05*np.cos(x*1.6)-.05);Y.ekle(tup([[*K(x),.040-.012*abs(x)] for x in np.linspace(-1.0,1.0,17)],None,12,2,lambda a,t:1+.08*np.sin(a*3+t*25)),TH,'Terazi kirişi');L=[]
    for x in(-.98,-.55,-.20,.20,.55,.98):L+=[halka(K(x),.042-.010*abs(x),.010,(0,90,0),22,7)]
    for s in(-1,1):p=K(1.0*s);L+=[koni(p,p+V(.14*s,0,.05),.026,9,(.0,0,-.02)),torna([(.001,.09),(.016,.075),(.028,.05),(.020,.02),(.028,.0),(.0,-.0)],14,p+V(-.02*s,0,.02)),halka(p+V(-.02*s,0,-.05),.026,.007,(90,0,0),18,7)]
    PN={}
    for s,dz in((-1,.60),(1,.40)):
        p=K(.98*s)+V(0,0,-.07);b=p-V(0,0,dz);PN[s]=b;L.append(torna([(.001,-.050),(.10,-.040),(.185,-.005),(.205,.022),(.212,.026),(.205,.032),(.175,.008),(.09,-.024),(.001,-.034)],50,b,n=2));L+=[halka(b+V(0,0,.024),.208,.006,(0,0,0),50,6),torna([(.001,-.13),(.010,-.115),(.018,-.09),(.010,-.07),(.022,-.05),(.0,-.045)],12,b)];L+=[kure(b+V(np.cos(a)*.21,np.sin(a)*.21,.026),.010,8) for a in np.arange(12)*np.pi/6]
        Y.ekle(birles([zincir([p,b+V(np.cos(a)*.205,np.sin(a)*.205,.03)],.017,.0045) for a in(np.pi/2,np.pi*7/6,np.pi*11/6)]),PR,'Kefeler')
    Y.ekle(birles(L),PR,'Kefeler');b=PN[-1];hh=Alan(b-.24,b+.30,.0065)   # sol kefe: kalpler; sağ kefe: tek alev + tüy
    for x,y,z,r in((-.05,-.05,.045,1.),(.07,-.03,.04,.9),(.0,.07,.045,.95),(.01,-.01,.12,1.)):
        q=b+V(x,y,z);hh.el(q,V(.055,.045,.060)*r,(0,18,30),.012);hh.el(q+V(-.02,0,.035)*r,V(.032,.032,.032)*r,k=.015);hh.boru([q+V(.015,0,.04)*r,q+V(.03,0,.085)*r],[.015*r,.010*r],k=.012);hh.boru([q+V(-.015,-.01,.05)*r,q+V(-.045,-.02,.08)*r],[.011*r,.008*r],k=.010)
    Y.ekle(hh.ag(.002,.003,20),KL_,'Kefeler');b=PN[1];Y.ekle(alev(b+V(0,0,0),3.4),AL,'Kefeler');Y.isikla(b+V(0,0,.12),0x5CE4D4,7,.04);Y.ekle(birles([tuy(b+V(-.10,-.09,.03),(.8,.1,.35),(0,-.3,1),.22,.030,.2,9),tuy(b+V(.08,-.12,.03),(-.4,.6,.35),(0,-.3,1),.16,.022,.2,9)]),BZ2,'Kefeler')
    # sol elde hüküm iğnesi (uzun ibre-kılıç), sağ avuçta göz
    p=h1+V(.02,-.14,.0);d=birim(V(.05,-.05,-1));L=[koni(p,p+d*1.24,.020,4,uc=.002),tup([[*(p-d*.02),.013],[*(p-d*.26),.013]],None,10,3),kure(p-d*.29,.028,14),halka(p-d*.29,.045,.006,(90,0,0),24,7),tup([[*(p+V(-.14,0,.02)),.012],[*(p+V(0,0,.0)),.018],[*(p+V(.14,0,.02)),.012]],None,8,4)];Y.ekle(birles(L),DM,'Hüküm iğnesi');Y.ekle(birles([halka(p+V(s*.15,0,.02),.022,.006,(90,0,0),18,7) for s in(-1,1)]),PR,'Hüküm iğnesi')
    q=h2+V(-.01,-.075,.165);Y.ekle(kure(q,.040,22),GZ,'Beden');Y.ekle(kure(q+V(0,-.030,.006),(.020,.014,.020),16),AL,'Beden');Y.ekle(kure(q+V(0,-.040,.006),(.006,.008,.014),12),SY,'Beden')
    # cüppe: katlı sütun etek, geniş yaka, mühürler
    Y.ekle(etek((0,.05),.185,.40,1.20,.0,24,.085,toh=14,on=.92,taban=.95,oy=.07,us=1.1,nu=210,nv=60),BZ,'Cüppe',kal=.007);Y.ekle(etek((0,.02),.21,.30,1.80,1.30,17,.09,toh=3,on=.78,taban=.82,oy=.18,us=.8),BZ,'Cüppe',kal=.006)
    Y.ekle(serit([(0,-.17,1.72),(0,-.225,1.45),(0,-.225,1.18),(0,-.33,.80),(0,-.39,.42),(0,-.41,.20)],[.075,.085,.09,.10,.11],8,(1,0,0),.010),BZ2,'Cüppe',kal=.005);L=[cubuk((0,-.245-.105*max(0,(1.2-z)/.8),z),(.030,.006,.005)) for z in np.linspace(.55,1.55,14)];L+=[tup([[np.cos(a)*.195,.05+np.sin(a)*.18,1.20,.020] for a in np.linspace(0,6.2832,34)],None,9,2,lambda a,t:1+.2*np.sin(a*2+t*140))];Y.ekle(birles(L),PR,'Cüppe')
    for i,a in enumerate((-2.2,-1.95,-1.15,-.9)):x,y=np.cos(a)*.215,.05+np.sin(a)*.20;Y.ekle(birles([tup([[x,y,1.18,.004],[x*1.1,y*1.1-.01,1.02-.04*i,.004]],None,5,3),torna([(.001,.008),(.030,.006),(.034,0),(.030,-.006),(.001,-.008)],20,(x*1.12,y*1.12-.02,.99-.04*i),(80,0,0))]),KN,'Cüppe')
    # ayak dibinde ağırlıklar
    Y.kam=dict(aci=-20,yuk=2);Y.zayif=['Kefeler: biri kopunca yargıç kırılan yana devrilir, ağır vuruş alır'];Y.kes={'kefe':[(0,.1)],'kiriş':[(0,.35)]};Y.eklem={'kefe':('koni',70,30),'kiris':('koni',14,6)};Y.baba={'kefe':'kiriş'};S={-1:PN[-1],1:PN[1]}
    Y.kem=[('omurga',[(0,.05,1.06),(0,.03,1.34),(0,.0,1.60),(0,-.03,1.84),(0,-.09,2.10)])]+[('kol',[(.23*s,0,1.70),e,tuple(h),(h[0],h[1]-(.16 if s<0 else .05),h[2]+(.0 if s<0 else .16))]) for s,e,h in KL]+[('bacak',[(.10*s,.05,1.02),(.13*s,-.06,.55),(.14*s,.06,.10),(.15*s,-.10,.02)]) for s in(-1,1)]+[('kiriş',[tuple(K(.12*s)),tuple(K(.97*s))]) for s in(-1,1)]+[('kefe',[tuple(K(.98*s)-V(0,0,.07)),tuple(S[s])]) for s in(-1,1)]
    Y.ayr=[((0,-.10,2.04),2.1,-18,0),((-.96,.0,1.18),2.2,-24,16),((.42,-.56,1.76),1.9,-10,4)];return Y
def c17():
    Y=Yaratik();g=rs(18);TS=mlz('ts','tas',0x5E6462,0x2A2E2E,0x949A92,ruf=.85);YS=mlz('ys','kabuk',0x4A5E3A,0x222E1E,0x7E9258,esn=1.);GA=mlz('ga','et',0xB8B49C,0x7E7A68,0xDCD8C4,ruf=.14,bump=.15,cat=0,kenar=0,sss=.15);DA=mlz('da','et',0x8A2E2A,0x5A1816,0xA8483E,ruf=.2,cat=0);IR=mlz('ir','',0,parla=0x3EC4B4,guc=2.2);IR2=mlz('ir2','demir',0x1E4A46,0x0C2422,0x4E9A90,ruf=.25);SY=mlz('sy','et',0x040606,ruf=.05,bump=0,cat=0,kenar=0);ET=mlz('et','et',0x6A4A46,0x301E20,0xA07A6E,ruf=.35);DM=mlz('dm','pas',0x4A4642,0x2A1E18,0x7E766A);PR=mlz('pr','pirinc',0x8C734B,0x3A3420,0xC8A870);TH=mlz('th','kabuk',0x4A3828,0x221812,0x7E6448,esn=.2,cat=.3);IP=mlz('ip','bez',0x5E5240,0x322A20,0x8E7E62);SU=mlz('su','jel',0x6AB4AC,0x2E6A66,0xB8DCD0,gec=.6,isi=(0x3AB0A6,.4));KM=mlz('km','kemik',0xB8AC92,0x6E624E,0xDAD0B8)
    C=V(0,0,1.45);R0=.56;S1=[]
    for kat in range(2):   # bilezik taşları, iki sıra derinlik
        n=17
        for i in range(n):
            a=(i+.5*kat)/n*2*np.pi;kop=(kat==0 and i in(3,4)) or (kat==1 and i in(3,));r=R0+g.uniform(-.012,.02);y=-.115+.23*kat;d=V(np.cos(a),0,np.sin(a));p=C+d*r+V(0,y,0);ek=V(0,0,0);rot=np.column_stack([d,[0,1.,0],np.cross(d,[0,1.,0])])
            if kop:p=p+d*.22*(1+.3*i%2)+V(0,-.05,.05);rot=don(*g.uniform(-25,25,3))@rot
            w=np.pi*R0/n*.93;v,f=tas((0,0,0),(1.25,1.25,1.25),i+kat*40,sert=.05);v=np.sign(v)*np.minimum(np.abs(v),1)*V(.098,.106,w)*(1-.0*np.abs(v));v=v+gur(v,14,3)[:,None]*.010*birim(v);S1.append(((v)@rot.T+p,f))
    h=Y.ekle(birles(S1),TS,'Kuyu bileziği');L=[]
    for y in(-.225,.225):L.append(halka(C+V(0,y,0),R0,.013,(90,0,0),90,8))
    for i in range(9):a=i*2*np.pi/9+.35;d=V(np.cos(a),0,np.sin(a));L+=[tup([[*(C+d*(R0+.115)+V(0,-.22,0)),.014],[*(C+d*(R0+.125)),.014],[*(C+d*(R0+.115)+V(0,.22,0)),.014]],None,7,4)]+[kure(C+d*(R0+.02)+V(0,-.235,0),.020,9)]
    Y.ekle(birles(L),DM,'Kuyu bileziği')
    # göz: küre, damarlar, derin iris, göz kapakları
    E=C+V(0,-.05,0);r=.335;Y.ekle(kure(E,r,64),GA,'Göz');bk=birim(V(-.12,-1,-.05));u=birim(np.cross(bk,[0,0,1.]));w=np.cross(u,bk);M=np.column_stack([u,w,bk]);D=[]
    for i in range(46):   # yüzey damarları
        a=g.uniform(0,6.28);t0=g.uniform(1.15,1.5);q=[]
        for k in range(7):t=t0-(t0-.62)*k/6;a+=g.normal()*.09;q.append([*(E+M@V(np.sin(t)*np.cos(a),np.sin(t)*np.sin(a),np.cos(t))*r*1.001),.0052*(1-k/7.5)])
        D.append(tup(q,None,5,3))
        if i%2:k=q[3];a+=.25;D.append(tup([k,[*(E+M@V(np.sin(.85)*np.cos(a),np.sin(.85)*np.sin(a),np.cos(.85))*r*1.001),.0015]],None,5,3))
    Y.ekle(birles(D),DA,'Göz');I=[]
    v,f=torna([(.150,.300),(.146,.306),(.120,.300),(.080,.286),(.055,.276)],120,kes=lambda a,t:1+.02*np.sin(a*37),n=4);v[:,2]+=.004*np.sin(np.arctan2(v[:,1],v[:,0])*60);Y.ekle((v@M.T+E,f),IR2,'Göz')
    for i in range(90):a=i*2*np.pi/90+g.normal()*.01;l=g.uniform(.6,1);I.append(tup([[*(E+M@V(np.cos(a)*.056,np.sin(a)*.056,.280)),.0022],[*(E+M@V(np.cos(a)*(.056+.085*l),np.sin(a)*(.056+.085*l),.290+.012*l)),.0010]],None,4,2))
    I.append((lambda m:(m[0]@M.T+E,m[1]))(halka((0,0,.281),.057,.004,(0,0,0),50,6)));Y.ekle(birles(I),IR,'Göz')
    v,f=torna([(.001,.30),(.030,.299),(.054,.282)],40);v=v*V(.62,1.10,1);Y.ekle((v@M.T+E,f),SY,'Göz');Y.isikla(E+bk*.62,0x5CE4D4,6,.08)
    A=Alan((-.62,-.52,.80),(.62,.35,2.10),.0085)
    for s,(a0,ck) in((1,(28,.09)),(-1,(-30,.07))):   # üst/alt kapak halkaları
        for k in range(4):
            e=np.radians(a0*(1+.28*k));A.boru([E+V(np.cos(t)*r*1.03*np.cos(e*.55),-np.sin(t)*r*1.05*np.cos(e),np.sin(e)*r*1.10*np.sin(t)**.6+0) for t in np.linspace(.12,np.pi-.12,15)],.030-.004*k,k=.028)
    for i in range(18):a=i*np.pi/9+.1;d=V(np.cos(a),0,np.sin(a));A.boru([C+d*.32+V(0,.02,0),C+d*.41+V(0,-.03+g.uniform(-.05,.05),0),C+d*.50+V(0,-.08,0)],[.045,.020,.032],k=.05,n=4)
    A.el(C+V(0,.16,0),(.36,.10,.36),k=.05);Y.ekle(A.ag(.004,.007,12),ET,'Göz kapakları');Y.ekle(birles([koni(E+V(x,-r*1.02*np.sqrt(max(.05,1-(x/r)**2*.9)),.205-.35*x*x),E+V(x*1.35,-r*1.10-.05,.30-.4*x*x),.0065,6,(0,-.02,-.01)) for x in np.linspace(-.24,.24,11)]),TR_(),'Göz kapakları')
    # kuyu çatısı: dikme, kiriş, makara, kol
    L=[]
    for s in(-1,1):L+=[tup([[.50*s,.0,1.86,.034],[.47*s,.0,2.18,.030],[.44*s,.0,2.46,.028]],None,9,3,lambda a,t:1+.08*np.sin(a*4)),tup([[.44*s,0,2.42,.028],[.22*s,0,2.58,.026],[0,0,2.70,.026]],None,9,3),koni((.44*s,0,2.44),(.56*s,0,2.36),.026,8)]
    L.append(tup([[-.60,0,2.24,.030],[.60,0,2.22,.030]],None,10,6));Y.ekle(birles(L),TH,'Kuyu çatısı');K=[]
    for s in(-1,1):   # çatı tahtaları, kırık
        n=birim(V(s*.52,0,.86));d=birim(V(.86*s,0,-.52))
        for i in range(5):
            if (s,i) in((1,3),(-1,4)):continue
            K.append(cubuk(V(0,0,2.73)+d*(.05+.105*i)+n*.012*(i%2),(.049,g.uniform(.20,.26),.010),np.column_stack([d,[0,1,0],np.cross(d,[0,1.,0])])@don(0,g.uniform(-4,4),g.uniform(-4,4))))
    Y.ekle(birles(K),TH,'Kuyu çatısı',False);Y.ekle(birles([tup([[x,.0,2.235,.052+.006*np.sin(x*70)] for x in np.linspace(-.16,.16,22)],None,14,0)]),IP,'Kuyu çatısı');Y.ekle(birles([tup([[.60,0,2.22,.012],[.68,0,2.22,.012],[.69,0,2.10,.012],[.70,0,2.06,.012],[.80,0,2.06,.012]],None,8,4)]+[halka((x,0,2.23),.045,.009,(0,90,0),24,7) for x in(-.20,.20,-.44,.44)]),DM,'Kuyu çatısı')
    # zincirler, kova, sarkan eller, su
    alt=[(-.40,-.10,-.42,.68,.04),(-.18,-.12,-.55,.52,-.02),(.14,-.10,-.56,.40,.03),(.40,-.08,-.40,.42,.02)];Z=[];UC=[]
    for x,y,z,l,k in alt:p=C+V(x,y,z);e=p+V(k,-.05,-l+ .0);Z.append(zincir([p,p+V(k*.2,-.02,-l*.5),e],.026,.0075));UC.append((p,e))
    Y.ekle(birles(Z),DM,'Zincirler');e=UC[0][1];Y.ekle(birles([(lambda m:m)(torna([(.001,-.20),(.075,-.20),(.095,-.05),(.105,.0),(.098,.0),(.088,-.05),(.07,-.185),(.001,-.185)],16,e+V(0,0,-.09),(6,8,0),n=2))]),TH,'Zincirler',False);Y.ekle(birles([halka(e+V(0,0,-.09+z),q,.007,(6,8,0),30,7) for z,q in((-.03,.102),(-.15,.086))]+[tup([[*(e+V(-.10,0,-.10)),.006],[*e,.006],[*(e+V(.10,0,-.08)),.006]],None,7,6)]),DM,'Zincirler')
    e=UC[1][1];Y.ekle(birles([koni(e,e+V(.07,0,-.16),.014,8,(-.09,0,-.06)),koni(e,e+V(-.07,0,-.15),.014,8,(.07,0,-.06))]),DM,'Zincirler');A=Alan((-.05,-.35,.12),(.65,.2,.95),.0068);T=[]
    for (p,e),s,o in((UC[2],1,1.),(UC[3],-1,.95)):uzuv(A,e+V(0,0,.05),e+V(.03*s,.05,-.13),e+V(.0,-.02,-.28),.040,kas=.4);T.append(el(A,e+V(0,-.02,-.28),(.1*s,-.35,-1),1.0,rot=30*s,uz=1.25))
    Y.ekle(A.ag(.003,.004,16),ET,'Sarkan eller');Y.ekle(birles(T),KM,'Sarkan eller');W=[]
    for i in range(15):a=g.uniform(np.pi*1.12,np.pi*1.88);p=C+V(np.cos(a)*.50,-.20,np.sin(a)*.52);l=g.uniform(.12,.5);W.append(tup([[*p,.012],[*(p-V(0,0,l*.3)),.006],[*(p-V(0,0,l*.8)),.004],[*(p-V(0,0,l)),.011],[*(p-V(0,0,l+.015)),.002]],None,7,5))
    Y.ekle(birles(W),SU,'Su');V_=np.vstack([m[0] for m in S1]);j=g.choice(len(V_),900);P=V_[j];N=birim(np.column_stack([P[:,0],0*P[:,0]-.3,P[:,2]-C[2]+.25]));k=(P[:,2]>C[2]-.1)|(g.random(900)<.2);Y.ekle(birles([tup([[*p,.012],[*(p+n*.014-V(0,0,.012)),.009],[*(p+n*.018-V(0,0,.05+.05*g.random())),.002]],None,5,2) for p,n in zip(P[k],N[k])]),YS,'Yosun')
    Y.ic='tas';Y.oz=900;Y.sonum=[.4,3.];Y.kam=dict(aci=-22,yuk=4);Y.zayif=['Göz bebeği: kapaklar açıkken üç kat hasar'];Y.agac=0;Y.kes={'gövde':[(1,.0)],'zincir':[(0,.08)],'bilezik':[(0,.0)],'çatı':[(0,.15)]};Y.eklem={'zincir':('koni',85,60),'bilezik':('kırılır',0,0),'cati':('koni',12,4)}
    Y.kem=[('gövde',[(0,.20,1.45),(0,-.02,1.45),(0,-.38,1.44)])]+[('bilezik',[tuple(C+V(np.cos(a),0,np.sin(a))*.50),tuple(C+V(np.cos(a),0,np.sin(a))*.66)]) for a in np.arange(6)*np.pi/3+.2]+[('çatı',[(0,.03,2.10),(0,.02,2.60)])]+[('zincir',[tuple(p),tuple(p*.5+e*.5),tuple(e),tuple(e+V(0,0,-.22))]) for p,e in UC]
    Y.ayr=[((-.02,-.36,1.45),2.0,-14,2),((0,0,2.42),2.6,-26,10),((.28,-.16,.42),2.2,-20,4)];return Y
def TR_():return mlz('trk','kemik',0x2A2624,0x141110,0x5A524C)
def c18():
    Y=Yaratik();g=rs(19);KS=mlz('ks','et',0x74302A,0x34110F,0xA85E4E,ruf=.32,bump=.6,cat=.04,sss=.10);TN=mlz('tn','et',0xB0A488,0x74644E,0xD8CEB4,ruf=.35,cat=.05);KM=mlz('km','kemik',0xB8AC92,0x64584A,0xDCD2BA);YL=mlz('yl','bez',0x223634,0x0E1817,0x4A6A5E,ruf=.4);TR=mlz('tr','kemik',0x2E2A28,0x141211,0x5E5650);GZ=mlz('gz','',0,parla=0x5CE4D4,guc=9);DM=mlz('dm','pas',0x4A4642,0x2A1E18,0x7E8A80);PR=mlz('pr','pirinc',0x8C734B,0x3A3420,0xC8A870);DR=mlz('dr','deri',0x3A2A22,0x1A1310,0x6A4E3C)
    A=Alan((-.80,-1.55,-.02),(.80,1.35,2.65),.0125);B_=A.boru
    A.el((0,.62,1.17),(.27,.34,.30),k=.10);A.el((0,.12,1.12),(.255,.42,.275),k=.10);A.el((0,-.32,1.18),(.25,.30,.32),k=.10)   # sağrı, karın, göğüs
    bn=[[0,-.42,1.32,.20],[0,-.66,1.56,.155],[0,-.86,1.78,.125],[0,-.98,1.86,.115]];B_(bn,k=.08,n=5)
    # kas demetleri
    for s in(-1,1):
        for P,q in(([[.20*s,-.38,1.42],[.27*s,-.30,1.20],[.23*s,-.42,.98]],[.05,.10,.06]),([[.12*s,.60,1.44],[.27*s,.66,1.22],[.24*s,.60,.92]],[.06,.12,.08]),([[.16*s,.40,1.40],[.27*s,.44,1.12],[.22*s,.42,.88]],[.04,.07,.04]),([[.05*s,-.52,1.52],[.12*s,-.72,1.58],[.10*s,-.90,1.74]],[.05,.06,.04]),([[.14*s,-.44,1.20],[.13*s,-.64,1.40],[.09*s,-.86,1.66]],[.06,.055,.04]),([[.08*s,-.58,1.12],[.10*s,-.58,1.28]],[.10,.07])):B_(np.column_stack([P,q]),k=.03,n=5)
        for i in range(8):B_([[.10*s,-.14+.085*i,1.38],[.245*s,-.12+.085*i,1.20],[.245*s,-.09+.085*i,1.02],[.12*s,-.06+.085*i,.87]],.021,k=.022,n=4)
    LG=[(-1,(-.17,-.42,1.02),(-.21,-.66,.66),(-.20,-.52,.34),(-.20,-.62,.07)),(1,(.17,-.42,1.02),(.20,-.38,.60),(.20,-.34,.32),(.20,-.42,.07)),(-1,(-.18,.66,1.02),(-.23,.52,.72),(-.21,.84,.50),(-.21,.72,.07)),(1,(.18,.66,1.02),(.23,.70,.70),(.22,1.02,.46),(.22,.94,.07))]
    T=[]
    for i,(s,a,b,c_,d) in enumerate(LG):
        B_([[*a,.125],[*(V(*a)*.5+V(*b)*.5),.092],[*b,.062]],k=.05,n=4);B_([[*b,.060],[*(V(*b)*.6+V(*c_)*.4),.052],[*c_,.040]],k=.03,n=4);B_([[*c_,.042],[*(V(*c_)*.5+V(*d)*.5),.028],[*(V(*d)+V(0,0,.09)),.036],[*d,.044]],k=.025,n=4);B_([[*(V(*a)+V(.05*s,.03,-.03)),.05],[*(V(*b)+V(.02*s,.03,.05)),.028],[*(V(*c_)+V(0,.028,.02)),.014],[*(V(*d)+V(0,.030,.08)),.013]],k=.018,n=4)
        T.append(torna([(.001,.075),(.046,.07),(.058,.03),(.066,-.055),(.0,-.055)],20,V(*d)+V(0,-.02,-.005),(8,0,0),lambda a_,t:1+.10*(np.sin(a_)<-.96),n=2))
        for k in range(5):p=V(*d)+V(.03*(k-2),.03,.10);T.append(koni(p,p+V(.02*(k-2),.12,-.02-.02*(k%2)),.010,6,(0,.0,.03)))   # topuk dikenleri
    # binici gövdesi atın sırtından büyür
    om=V(.27,-.06,2.02);uzc=V(0,.02,1.36);govde(A,(0,.04,1.48),(0,-.02,1.80),(0,-.10,2.10),om,1.16,.70,9,.045)
    for s in(-1,1):B_([[.10*s,.02,1.52,.075],[.22*s,-.10,1.40,.060],[.255*s,-.20,1.18,.040],[.25*s,-.22,.98,.016]],k=.05,n=4)   # eriyip kaynaşan bacaklar
    for i in range(6):a=i*np.pi/3;B_([[np.cos(a)*.12,.04+np.sin(a)*.12,1.62,.026],[np.cos(a)*.20,.04+np.sin(a)*.24,1.44,.024],[np.cos(a)*.22,.04+np.sin(a)*.38,1.36,.012]],k=.03,n=4)
    KL=[(-1,(-.58,-.20,1.42),(-.62,-.62,.82)),(1,(.60,-.02,1.46),(.70,-.18,.80))]
    for s,e,h in KL:uzuv(A,(om[0]*s,-.06,2.02),e,h,.092,kas=.8,ince=.75);T.append(el(A,h,(.05*s,-.35,-1),1.75,rot=40*s,uz=1.45,ac=1.1))
    B_([[0,-.10,2.10,.075],[.03,-.20,2.22,.07]],k=.05)
    def lif(v,n):   # kas lifleri
        t=v[:,2]*60+v[:,1]*46+gur(v,5,3)*7+np.abs(v[:,0])*30;return .0042*np.sin(t)*np.clip(gur(v,3,2)*2+.9,.2,1)
    Y.ekle(A.ag(.003,.006,10,lif),KS,'At ve binici gövdesi');Y.ekle(birles(T),TR,'Toynak ve pençe')
    # binicinin başı: gövdeye göre iri, yana devrik, kapaksız gözlü
    c=V(.05,-.30,2.32);H=Alan((-.24,-.62,2.05),(.34,-.02,2.64),.0058);d1=kafatasi(H,c,1.55,(12,16,10),.8);R=don(12,16,10)
    for s in(-1,1):H.boru([c+R@V(.055*s,-.05,-.02)*1.55,c+R@V(.05*s,-.05,-.12)*1.55],.014,k=.016);H.boru([c+R@V(.07*s,.0,.09)*1.55,c+R@V(.07*s,-.03,.0)*1.55,c+R@V(.05*s,-.04,-.06)*1.55],.014,k=.02,n=4)
    Y.ekle(H.ag(.002,.003,18,lif),KS,'Binici başı');Y.ekle(d1,KM,'Binici başı');Y.ekle(kure(c+R@V(-.029,-.082,.004)*1.55,.020,14),GZ,'Binici başı');Y.ekle(kure(c+R@V(.029,-.078,.004)*1.55,.013,12),GZ,'Binici başı')
    # at başı: derisiz kafatası, tek alın gözü
    q=V(0,-.98,1.86);H=Alan((-.24,-1.62,1.20),(.24,-.72,2.12),.0072);z=don(48,0,0);P=lambda x,y,z_:q+z@V(x,y,z_)
    H.el(P(0,-.02,.0),(.105,.13,.115),(48,0,0),.03);H.boru([[*P(0,-.10,-.0),.088],[*P(0,-.26,-.01),.062],[*P(0,-.42,-.02),.050],[*P(0,-.50,-.03),.050]],k=.03,n=4)
    ce=don(26,0,0);PJ=lambda x,y,z_:P(x,0,-.06)+z@ce@V(0,y,z_)
    H.boru([[*PJ(0,-.02,-.05),.060],[*PJ(0,-.20,-.06),.036],[*PJ(0,-.38,-.045),.030],[*PJ(0,-.46,-.03),.030]],k=.02,n=4)
    for s in(-1,1):H.el(P(.082*s,-.10,.030),(.030,.040,.032),(48,0,0),.010,'-');H.boru([P(.085*s,-.04,.055),P(.10*s,-.12,.055),P(.075*s,-.20,.02)],.018,k=.02,n=4);H.el(P(.028*s,-.51,.012),(.014,.022,.018),(48,0,0),.008,'-');H.boru([P(.10*s,.0,-.05),PJ(.05*s,-.06,-.03)],.030,k=.03)
    Y.ekle(H.ag(.003,.004,12),KM,'At başı');L=[]
    for i in range(9):
        for s in(-1,1):t=-.24-.030*i;L+=[koni(P(.044*s-.002*s*i*.5,t,-.052),P(.044*s-.002*s*i*.5,t-.004,-.105-.012*(i>6)),.0135,7),koni(PJ(.030*s,t+.03,-.022),PJ(.030*s,t+.026,.022+.015*(i>6)),.0125,7)]
    Y.ekle(birles(L),TN,'At başı');Y.ekle(birles([kure(P(.076*s,-.10,.030),.022,14) for s in(-1,1)]),GZ,'At başı');Y.isikla(P(0,-.30,-.15),0x5CE4D4,3,.04)
    # yele/kuyruk: deniz yosunu; tendon ve damar ağları; koşum
    W=[]
    for i in range(46):
        t=i/45;p=np.array([np.interp(t,[0,.33,.66,1],[b[k] for b in bn]) for k in range(3)])+V(g.uniform(-.03,.03),.07,.10);s=(-1)**i;l=g.uniform(.28,.62);W.append(serit([p,p+V(.10*s,.06,.03),p+V(.17*s,.10,-l*.45),p+V(.19*s+g.normal()*.03,.10,-l)],[.012,.020,.016,.005],i,(0,1,.2),.012,False,4,14))
    for i in range(34):p=V(g.uniform(-.05,.05),.93,1.26+g.uniform(-.04,.04));l=g.uniform(.6,1.05);x=g.uniform(-.16,.16);W.append(serit([p,p+V(x*.3,.14,.02),p+V(x*.8,.22,-l*.5),p+V(x,.20+.1*np.sin(i),-l)],[.014,.024,.020,.005],i,(1,.3,0),.014,False,4,16))
    for i in range(30):a=g.uniform(-.3,3.4);p=c+R@V(np.cos(a)*.075,.03,.09+np.sin(a)*.04)*1.55;l=g.uniform(.25,.55);W.append(serit([p,p+V(np.cos(a)*.06,.07,.0),p+V(np.cos(a)*.10,.13,-l*.5),p+V(np.cos(a)*.12,.14,-l)],[.010,.016,.012,.004],i,(1,.2,0),.01,False,4,12))
    Y.ekle(birles(W),YL,'Yosun yele',kal=.003);L=[]
    for s in(-1,1):
        for i in range(7):y=-.30+.17*i;L.append(tup([[.262*s,y,1.24+.05*np.sin(i*2.),.0065],[.285*s,y+.06,1.12,.006],[.262*s,y+.05+.04*np.sin(i),.98,.004]],None,6,5))
        L+=[tup([[.10*s,-.60,1.50,.011],[.13*s,-.76,1.60,.010],[.10*s,-.92,1.72,.007]],None,7,5),tup([[.30*s,-.06,1.98,.010],[.46*s,-.14,1.70,.009],[.57*s,-.2,1.46,.006]],None,7,5)]
    Y.ekle(birles(L),TN,'At ve binici gövdesi');L=[tup([[np.cos(a)*.285,-.10+.0*a,1.14+np.sin(a)*.315,.018] for a in np.linspace(0,6.2832,40)],None,9,2)];Y.ekle(birles(L),DR,'Koşum');S=V(-.30,-.12,1.02);Y.ekle(birles([zincir([(.11,-1.16,1.72),(.24,-.80,1.42),(.26,-.36,1.36)],.024,.0065),zincir([(-.11,-1.16,1.72),(-.30,-.86,1.24),(-.60,-.62,.90)],.024,.0065),halka((-.085,-1.22,1.66),.042,.008,(20,70,0),22,7),halka((.085,-1.22,1.66),.042,.008,(20,70,0),22,7)]),DM,'Koşum');Y.ekle(birles([halka((s*.292,-.10,1.12),.036,.008,(0,90,0),20,7) for s in(-1,1)]+[kure((np.cos(a)*.300,-.115,1.14+np.sin(a)*.33),.012,8) for a in np.arange(16)*np.pi/8]),PR,'Koşum')
    p=V(-.62,-.62,.82)
    Y.oz=720;Y.sonum=[.2,3.];Y.kam=dict(aci=-52,yuk=5);Y.zayif=['Binicinin beli: iki etin kaynadığı yer, en az dayanan yeri'];Y.kes={'omurga':[(0,.15),(3,.0)],'boyun':[(0,.5)],'ön bacak':[(0,.55),(2,.0)],'arka bacak':[(0,.55),(2,.0)],'at gövdesi':[]};Y.eklem={'boyun':('koni',35,18),'sagri':('koni',14,8),'gogus':('koni',14,8)};Y.baba={'ön bacak':'göğüs','arka bacak':'sağrı','boyun':'göğüs','kuyruk':'sağrı'}
    Y.kem=[('omurga',[(0,.04,1.42),(0,.0,1.66),(0,-.04,1.88),(.0,-.10,2.10),(.05,-.30,2.42)]),('sağrı',[(0,.10,1.20),(0,.62,1.20)]),('göğüs',[(0,.05,1.20),(0,-.38,1.24)]),('boyun',[tuple(b[:3]) for b in(bn[0],bn[1],bn[3])]+[tuple(P(0,-.48,-.02))])]+[('kol',[(om[0]*s,-.06,2.02),e,h,(h[0],h[1]-.10,h[2]-.26)]) for s,e,h in KL]+[(('ön bacak','ön bacak','arka bacak','arka bacak')[i],[a,b,c_,d]) for i,(s,a,b,c_,d) in enumerate(LG)]+[('kuyruk',[(0,.90,1.26),(0,1.10,.95),(0,1.12,.45)])]
    Y.ayr=[((.04,-.34,2.32),2.3,-30,0),((0,-1.18,1.68),2.6,-56,4),((-.62,-.70,.70),2.4,-60,8)];return Y
