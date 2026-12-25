"""III Solgun Orman: 7 Puhu · 8 Mantar Ebe · 9 Kütük Ağzı — IV Kızıl Dökümhane: 10 Körük Karın · 11 Pota Başlı · 12 Zincir Kırkayak"""
from uzuv import *
def dal(p,d,L,r,g,der=3,kiv=.5):
    """Dallanan boynuz/dal: tüp listesi."""
    p=V(*p);d=birim(V(*d));q=[p];e=d
    for i in range(4):e=birim(e+g.normal(size=3)*.22*kiv+V(0,0,.10));q.append(q[-1]+e*L/4)
    M=[tup([[*x,r*(1-.20*i)+.0015] for i,x in enumerate(q)],None,8,4,lambda a,t:1+.12*np.sin(a*3+t*9))]
    if der:
        for i in range(1,4):
            if g.random()<.85:f=birim(e+birim(g.normal(size=3))*.95);M+=dal(q[i],f,L*g.uniform(.40,.62),r*(.62-.08*i),g,der-1,kiv)
    return M
def mantar(c,r,h,toh=0,eg=(0,0,1)):
    """(şapka, sap+lamel)"""
    g=rs(toh);z=birim(V(*eg));u=birim(np.cross(z,[0,1,.13]));M=np.column_stack([u,np.cross(z,u),z]);F=g.uniform(0,6)
    a=torna([(.001,h+r*.62),(r*.35,h+r*.58),(r*.72,h+r*.36),(r*.98,h+r*.02),(r*1.0,h-r*.08),(r*.93,h-r*.06)],40,kes=lambda a,t:1+.05*np.sin(a*3+F)*t+.02*np.sin(a*9+F),n=4);b=torna([(r*.94,h-r*.055),(r*.6,h+r*.06),(r*.22,h+r*.04),(r*.17,h-r*.15),(r*.15,h*.5),(r*.21,h*.12),(r*.26,-.01)],80,kes=lambda a,t:1+np.where(t<.42,.045*np.sign(np.sin(a*40)),0),n=4)
    return [(m[0]@M.T+V(*c),m[1]) for m in(a,b)]
def c07():
    Y=Yaratik();g=rs(7);ET=mlz('et','et',0x6E6458,0x342C28,0xA09484);T1=mlz('t1','tuy',0x4A4036,0x211B17,0x857660);T2=mlz('t2','tuy',0x9A8E78,0x5E5344,0xCFC4AC);T3=mlz('t3','tuy',0x2A2522,0x141110,0x524840);YZ=mlz('yz','kemik',0xC4B89C,0x7A6C54,0xE2D8C0);BN=mlz('bn','kabuk',0x5E4E3C,0x30261C,0x94826A);PN=mlz('pn','kemik',0x2A2420,0x14100E,0x5E5248,ruf=.35);GZ=mlz('gz','',0,parla=0xE8B04A,guc=3.2);GS=mlz('gs','et',0x050505,ruf=.08,bump=0,cat=0,kenar=0);IP=mlz('ip','bez',0x6E2A24,0x3A1512,0x94483A);KM=mlz('km','kemik',0xA89C80,0x5E543F,0xD2C8AC)
    A=Alan((-.8,-.75,-.02),(.8,.6,2.35),.009);A.boru([[0,.08,1.15,.17],[0,.07,1.40,.22],[0,.0,1.68,.20],[0,-.06,1.86,.13],[0,-.10,1.98,.12]],k=.08,n=4);A.el((0,-.12,2.06),(.18,.17,.17),k=.06)
    for s in(-1,1):A.el((.20*s,.02,1.72),(.10,.10,.10),k=.08)
    T=[];LB=[(-1,(-.24,-.18,.86),(-.20,.24,.46),(-.22,.06,.07)),(1,(.22,.02,.84),(.25,.36,.45),(.26,.22,.07))]
    for s,k,h,a in LB:   # balıkçıl bacağı: uyluk, ters diz, uzun incik
        A.boru([[.12*s,.08,1.18,.10],[*k,.050]],k=.05);A.boru([[*k,.044],[*h,.034]],k=.03);A.boru([[*h,.036],[*a,.026]],k=.03);A.el(h,.046,k=.02);A.el(k,.056,k=.02)
        for t in np.linspace(.08,.94,12):p=V(*h)+(V(*a)-V(*h))*t;A.boru([p+V(-.028,-.022,0),p+V(0,-.036,.008),p+V(.028,-.022,0)],.0065,k=.008)
        for d in((-.45,-1),(0.05,-1),(.55,-.9),(0,1)):
            u=birim(V(*d,0));p=V(*a);q=p+u*.10+V(0,0,-.02);r=p+u*.20+V(0,0,-.055);A.boru([[*p,.028],[*q,.024],[*r,.018]],k=.015);T.append(koni(r,r+u*.075+V(0,0,-.01),.014,9,V(0,0,.022)))
    KL=[(-1,(-.44,-.12,1.42),(-.40,-.50,1.30)),(1,(.46,-.10,1.44),(.34,-.46,1.52))]
    for s,e,h in KL:uzuv(A,(.24*s,-.02,1.72),e,h,.062,kas=.4);T.append(el(A,h,(-.10*s,-1,-.35 if s<0 else .55),1.35,rot=90*s if s>0 else 30,uz=1.35,ac=.9))
    Y.ekle(A.ag(.004,.006,13),ET,'Beden ve bacaklar');Y.ekle(birles(T),PN,'Beden ve bacaklar')
    # yüz diski: kalp biçimli iki tüy çanağı + kemik maske
    C=V(0,-.245,2.09);F1,F2=[],[]
    for s in(-1,1):
        for k,(R,L,n) in enumerate(((.075,.075,26),(.115,.080,34),(.150,.070,40))):
            for i in range(n):
                a=np.radians(-100+200*i/(n-1));x,z=np.cos(a)*s,np.sin(a);o=C+V(.075*s,.0+.018*k,.0);p=o+V(x*R*.95,-.012,z*R*1.12);(F2 if (k+i)%3 else F1).append(tuy(p,(x,.10+.10*k,z*1.1),(x*.25,-1,z*.25),L,.0125,.15,6))
    for i in range(60):
        a=i*2*np.pi/60;F1.append(tuy(C+V(np.cos(a)*.215,.045,np.sin(a)*.185),(np.cos(a),.55,np.sin(a)),(0,-1,0),.10,.018,.2))
    S=Alan((-.25,-.5,1.85),(.25,-.1,2.32),.0045);S.el(C+V(0,.0,.0),(.085,.05,.105),k=.02)
    for s in(-1,1):S.el(C+V(.075*s,-.01,.018),(.066,.030,.060),k=.02);S.el(C+V(.075*s,-.050,.018),(.048,.040,.042),k=.010,op='-');S.boru([C+V(.012*s,-.055,.060),C+V(.07*s,-.052,.082),C+V(.15*s,-.018,.115)],[.014,.013,.006],k=.012,n=4)
    S.boru([C+V(0,-.045,.075),C+V(0,-.066,.02),C+V(0,-.085,-.03)],[.012,.018,.022],k=.014)
    Y.ekle(S.ag(.0018,.002,20),YZ,'Yüz diski');Y.ekle(birles([koni(C+V(0,-.066,-.015),C+V(0,-.112,-.125),.026,12,V(0,-.030,.012)),koni(C+V(0,-.052,-.045),C+V(0,-.080,-.110),.016,10,V(0,-.012,0))]),PN,'Yüz diski');Y.ekle(birles([kure(C+V(.075*s,-.034,.018),(.040,.022,.040),22) for s in(-1,1)]),GZ,'Yüz diski');Y.ekle(birles([kure(C+V(.075*s,-.055,.018),(.019,.008,.019),16) for s in(-1,1)]),GS,'Yüz diski')
    # tüy pelerin: sıra sıra, omuzdan kalçaya
    for k in range(24):
        t=k/23;z=1.94-1.02*t;R=.185+.27*np.sin(np.pi*min(1,t*.62+.10));n=int(30+22*t)
        for i in range(n):
            a=(i+.5*(k%2))/n*2*np.pi;x,y=np.cos(a),np.sin(a);on=y<-.50 and abs(x)<.52+.22*t
            if on and k>1:continue
            p=(x*R*1.05,.06+y*R*.80+.05*t,z+g.uniform(-.012,.012));L=(.13+.20*t)*g.uniform(.85,1.2);(F1 if g.random()<.60 else F2 if g.random()<.42 else (Y.__dict__.setdefault('F3',[]))).append(tuy(p,(x*(.38+.25*t),y*(.38+.25*t),-1),(x,y,.35),L,.030+.020*t,.10))
    for i in range(210):   # göğüs ince tüy
        a=g.uniform(-.75,.75)-np.pi/2;z=g.uniform(1.16,1.92);R=.215-.05*abs(z-1.5);F2.append(tuy((np.cos(a)*R,.03+np.sin(a)*R-.07*(z>1.5),z),(np.cos(a)*.3,-.3,-1),(np.cos(a),np.sin(a),.2),g.uniform(.07,.12),.016,.1,5))
    for i in range(150):a=g.uniform(0,6.28);u=g.uniform(0,1);z=2.03+.19*u;R=.19*np.sqrt(max(0,1-u*u*.85));F1.append(tuy((np.cos(a)*R,-.10+np.sin(a)*R,z),(np.cos(a)*.6,.7+np.sin(a)*.4,-.3),(np.cos(a),np.sin(a),.8),.09,.02,.15,5))
    Y.ekle(birles(F1),T1,'Tüy pelerin');Y.ekle(birles(F2),T2,'Tüy pelerin');Y.ekle(birles(Y.F3),T3,'Tüy pelerin')
    # dal boynuzlar, muska ipleri, omuz kemikleri
    gg=rs(21);D=[]
    for s in(-1,1):M=birles(dal((.10,-.10,2.20),(.55,.10,1.),.46,.024,rs(33),3,.8));D.append(M if s>0 else ayna(M))
    Y.ekle(birles(D),BN,'Dal boynuzlar');L=[];K=[]
    for s,x,z,h in((-1,.30,2.50,.34),(1,.30,2.50,.28),(1,.18,2.44,.20),(-1,.2,2.46,.24)):p=V(s*x,-.12,z-.05);L.append(tup([[*p,.004],[*(p+V(.01,-.01,-h*.5)),.004],[*(p+V(0,0,-h)),.004]],None,6,4));K+=[kemik(p+V(-.03,0,-h),p+V(.03,0,-h-.015),.007),koni(p+V(0,0,-h-.01),p+V(.008,0,-h-.09),.009,7)]
    L+=[tup([[np.cos(a)*.20,-.03+np.sin(a)*.20,1.80-.05*(1-np.sin(a)),.009] for a in np.linspace(0,6.283,40)],None,8,2,lambda a,t:1+.2*np.sin(a*2+t*200))];K+=[koni((np.cos(a)*.205,-.035+np.sin(a)*.205,1.79-.05*(1-np.sin(a))),(np.cos(a)*.23,-.05+np.sin(a)*.24,1.69-.05*(1-np.sin(a))),.014,8) for a in np.linspace(-2.5,-.64,9)]
    Y.ekle(birles(L),IP,'Muskalar');Y.ekle(birles(K),KM,'Muskalar')
    Y.yogun={'omurga':.5};Y.zayif=['Yüz diski: vurulunca yön duyusunu yitirir, bir süre ıskalar'];Y.kes={'boynuz':[(0,.12)]};Y.kam=dict(aci=-26,yuk=2);Y.kem=[('omurga',[(0,.08,1.15),(0,.07,1.40),(0,.0,1.68),(0,-.08,1.92),(0,-.14,2.16)])]+[('kol',[(.24*s,-.02,1.72),e,h,(h[0]-.02*s,h[1]-.22,h[2]+(-.07 if s<0 else .12))]) for s,e,h in KL]+[('bacak',[(.12*s,.08,1.18),k,h,a]) for s,k,h,a in LB]+[('boynuz',[(.10*s,-.10,2.20),(.28*s,-.06,2.48),(.36*s,-.04,2.68)]) for s in(-1,1)]
    Y.ayr=[((0,-.25,2.10),1.9,-18,0),((.18,-.1,2.45),2.6,24,4),((0,.2,1.45),3.0,150,10)];return Y
def c08():
    Y=Yaratik();g=rs(9);ET=mlz('et','et',0xA09682,0x5A5244,0xCCC4AE,sss=.2);SP=mlz('sp','et',0x6E3A2E,0x34191A,0xA8705A,ruf=.35,bump=.7,ol=6,cat=.1);LM=mlz('lm','et',0xC4B294,0x7E6A50,0xE4D8BC,sss=.3);BZ=mlz('bz','bez',0x4E4A38,0x262418,0x7E785C);BZ2=mlz('bz2','bez',0x8A7E66,0x4A4234,0xB8AE92);IP=mlz('ip','bez',0x5E4A34,0x32261A,0x8E7654);BN=mlz('bn','kabuk',0x4E3C2C,0x261C14,0x82705A);GZ=mlz('gz','',0,parla=0xD8F09A,guc=5);BK=mlz('bk','et',0xD0C49C,0x94885E,0xE8E0C0,sss=.35,isi=(0xA8C860,.25));PR=mlz('pr','pirinc',0x8C734B,0x4A3C20,0xB89B6A);YS=mlz('ys','kabuk',0x5E6A38,0x2E3820,0x8E9A5A)
    A=Alan((-.75,-.8,-.02),(.75,.55,1.75),.0085);A.boru([[0,.08,.55,.24],[0,.12,.85,.25],[0,.08,1.12,.21],[0,-.06,1.30,.13],[0,-.17,1.38,.10]],k=.09,n=4);A.el((0,-.12,.82),(.22,.20,.24),k=.10)
    for s in(-1,1):A.el((.20*s,.02,1.16),(.11,.11,.10),k=.08);A.el((.09*s,-.18,1.02),(.10,.08,.12),k=.05)
    c=V(0,-.24,1.36);A.el(c,(.13,.125,.135),k=.05);A.el(c+V(0,-.07,-.05),(.10,.08,.07),k=.05);A.boru([c+V(0,-.11,.028),c+V(0,-.165,-.012),c+V(0,-.195,-.062),c+V(0,-.185,-.095)],[.018,.027,.031,.016],k=.02,n=4);A.boru([c+V(0,-.10,-.10),c+V(0,-.145,-.150),c+V(0,-.165,-.135)],[.040,.030,.012],k=.03)
    for s in(-1,1):A.el(c+V(.050*s,-.115,.022),(.026,.03,.014),(0,-16*s,0),.012,'-');A.el(c+V(.072*s,-.095,-.035),(.040,.035,.032),k=.03);A.boru([c+V(.012*s,-.122,.045),c+V(.05*s,-.120,.052),c+V(.095*s,-.08,.028)],.011,k=.016,n=4)
    A.boru([c+V(-.065,-.112,-.078),c+V(0,-.150,-.094),c+V(.065,-.112,-.078)],.008,k=.008,op='-',n=5);[A.boru([c+V(s*(.105-.02*i),-.075-.012*i,.0-.012*i),c+V(s*(.10-.018*i),-.095-.01*i,-.06),c+V(s*(.075-.015*i),-.09-.01*i,-.125)],.0085,k=.010,n=4) for s in(-1,1) for i in range(3)]
    T=[];KL=[(-1,(-.44,-.02,.90),(-.36,-.40,.98)),(1,(.42,-.10,.88),(.16,-.42,.86))]
    for s,e,h in KL:uzuv(A,(.24*s,.0,1.16),e,h,.088,kas=.5);T.append(el(A,h,(-.02,-1,.15) if s<0 else(-1,-.3,-.25),1.45,rot=90 if s<0 else 20,ac=.7))
    m=A.ag(.005,.007,11);Y.ekle(m,ET,'Beden');Y.ekle(birles(T),BN,'Beden');Y.ekle(birles([kure(c+V(.050*s,-.100,.020),.015,12) for s in(-1,1)]),GZ,'Beden');Y.isikla(c+V(0,-.25,0),0xD8F09A,.7)
    # şapka: geniş kapak, lameller, siğiller, sarkan zar etek
    R=don(-11,0,-5);O=V(0,-.05,1.47);kp=torna([(.001,.36),(.13,.345),(.30,.275),(.46,.15),(.555,.0),(.572,-.06),(.55,-.075)],170,O,R,lambda a,t:1+t*(.035*np.sin(a*3+1)+.025*np.sin(a*7))+.006*np.sin(a*31),n=8);Y.ekle(kp,SP,'Şapka');Y.ekle(torna([(.553,-.070),(.40,.035),(.24,.075),(.13,.045),(.12,-.03)],420,O,R,lambda a,t:1+.020*np.sign(np.sin(a*70)),n=6),LM,'Şapka');P,N=yuzeyden((kp[0],np.array([q[:3] for q in kp[1]])),120,3,lambda q,n:n[:,2]>.15);L=[]
    for i in range(120):r=g.uniform(.008,.034);L.append(tas(P[i],(r,r*g.uniform(.7,1.1),r*.55),i))
    Y.ekle(birles(L),LM,'Şapka');v,f=torna([(.125,-.03),(.155,-.075),(.20,-.115),(.215,-.155)],150,O,R,lambda a,t:1+.09*t*np.sin(a*13),n=6);f=[q for q in f if not(v[q[0]][2]<1.36 and float(gur(v[q[0]][None],16,2)[0])>.0)]
    Y.ekle((v,f),BZ2,'Şapka',kal=.004);D=[]
    for i in range(22):a=g.uniform(0,6.28);b=O+R@V(np.cos(a)*.54,np.sin(a)*.54,-.07);h=g.uniform(.08,.30);D.append(tup([[*b,.005],[*(b+V(.01,0,-h*.6)),.004],[*(b+V(0,.01,-h)),.007],[*(b+V(0,.01,-h-.012)),.001]],None,6,4))
    Y.ekle(birles(D),YS,'Şapka');M1,M2=[],[]
    for p,r,h,e in(((.24,.10,1.62),.075,.16,(.3,.2,1)),((.33,.02,1.57),.05,.11,(.5,0,1)),((-.30,.10,1.60),.055,.12,(-.4,.2,1)),((.16,.20,1.66),.045,.12,(.1,.4,1)),((-.20,.30,1.02),.10,.12,(-.3,1,.5)),((-.05,.36,.90),.12,.12,(0,1,.35)),((.16,.33,1.06),.08,.11,(.3,1,.5)),((.10,.38,.72),.09,.10,(.1,1,.3))):a,b=mantar(p,r,h,int(r*1000),e);M1.append(a);M2.append(b)
    Y.ekle(birles(M1),SP,'Yavru mantarlar');Y.ekle(birles(M2),LM,'Yavru mantarlar')
    # etek, önlük, bohça; içinde bebek mantarlar
    Y.ekle(etek((0,.08),.26,.46,.82,.01,17,.10,toh=3,on=.95,taban=.93,oy=.09),BZ,'Etek ve önlük',kal=.007);Y.ekle(etek((0,.07),.285,.42,.80,.24,8,.09,a0=-150,a1=-30,toh=6,on=1.02,taban=.86,oy=.16),BZ2,'Etek ve önlük',kal=.007);Y.ekle(tup([[np.cos(a)*.285,.075+np.sin(a)*.275,.80+.01*np.sin(5*a),.020] for a in np.linspace(0,6.2832,34)],None,9,2,lambda a,t:1+.22*np.sin(a*2+t*150)),IP,'Etek ve önlük')
    B=Alan((-.35,-.70,.35),(.35,-.15,.80),.007);B.el((0,-.36,.60),(.20,.13,.11),k=.03);B.el((0,-.38,.70),(.155,.10,.10),k=.03,op='-');B.boru([[-.20,-.34,.66],[-.12,-.46,.665],[0,-.49,.66],[.12,-.46,.665],[.20,-.34,.66]],.022,k=.03,n=5);Y.ekle(B.ag(.002,.008,12),BZ2,'Etek ve önlük');Y.ekle(cift(tup([[.20,-.33,.66,.013],[.30,-.10,.90,.013],[.20,-.05,1.24,.013],[.08,.02,1.30,.013]],None,8,7,lambda a,t:1+.2*np.sin(a*2+t*90))),IP,'Etek ve önlük')
    a_,b_,G_=[],[],[]
    for x,y,r,h in((-.10,-.40,.055,.10),(.0,-.42,.066,.13),(.10,-.40,.052,.09),(.04,-.35,.04,.13),(-.05,-.34,.045,.14)):a,b=mantar((x,y,.64),r,h,int(x*100+50),(x*1.4,-.35,1));a_.append(a);b_.append(b);G_+=[kure((x+s*.012+x*.06,y-.030-r*.18,.64+h*.60),.0055,8) for s in(-1,1)]
    Y.ekle(birles(a_),SP,'Yavru mantarlar');Y.ekle(birles(b_),BK,'Yavru mantarlar');Y.ekle(birles(G_),BN,'Yavru mantarlar')
    # yürüyen iki yavru
    for x,y,r,h in((.52,-.46,.10,.20),(-.56,-.30,.075,.15)):
        a,b=mantar((x,y,.07),r,h,int(r*999),(.1,-.12,1));Y.ekle(a,SP,'Yavru mantarlar');Y.ekle(b,BK,'Yavru mantarlar');Y.ekle(birles([tup([[x+s*.02,y,.10,.014],[x+s*.045,y-.02*s,.05,.011],[x+s*.04,y-.03-.03*s,.0,.013]],None,7,4) for s in(-1,1)]+[tup([[x+s*.02,y,.16,.009],[x+s*.07,y-.04,.15,.007],[x+s*.08,y-.08,.19,.004]],None,6,4) for s in(-1,1)]),BK,'Yavru mantarlar');Y.ekle(birles([kure((x+s*.018,y-.040-r*.12,.07+h*.62),.008,8) for s in(-1,1)]),BN,'Yavru mantarlar')
    # asa: dal + sallanan beşik + ot demetleri
    h=V(-.37,-.55,1.0);Y.ekle(birles([tup([[-.42,-.52,.0,.026],[-.38,-.555,.5,.023],[-.37,-.555,1.0,.022],[-.52,-.56,1.45,.022],[-.66,-.58,1.76,.020],[-.80,-.62,1.88,.017],[-.92,-.66,1.80,.012],[-.93,-.66,1.70,.006]],None,12,7,lambda a,t:1+.14*np.sin(a*3+t*30))]+dal((-.58,-.57,1.62),(-.5,.1,.8),.26,.013,rs(4),1)),BN,'Asa ve beşik')
    q=V(-.93,-.66,1.36);L=[tup([[-.93,-.66,1.71,.0035],[*(q+V(s*.07,t*.045,.05)),.0035]],None,5,3) for s in(-1,1) for t in(-1,1)];Y.ekle(birles(L),IP,'Asa ve beşik');v,f=torna([(.02,-.055),(.075,-.045),(.105,.01),(.112,.06)],40,q,n=5,kal=.010);v=(v-q)*V(1,.68,1)+q;Y.ekle((v,f),BN,'Asa ve beşik');a,b=mantar(q-V(0,0,.03),.05,.09,5,(.1,-.2,1));Y.ekle(a,SP,'Asa ve beşik');Y.ekle(b,BK,'Asa ve beşik')
    for k,(x,y,z) in enumerate(((.24,-.215,.79),(-.25,-.20,.79),(.30,-.08,.80))):Y.ekle(birles([tup([[x+.01*np.cos(i),y+.01*np.sin(i),z,.003],[x+.02*np.cos(i),y-.015+.02*np.sin(i),z-.09,.004],[x+.04*np.cos(i),y-.02+.04*np.sin(i),z-.17,.006]],None,5,3) for i in range(9)]),YS,'Etek ve önlük')
    Y.ekle(birles([torna([(.012,.0),(.012,-.01),(.022,-.02),(.028,-.05),(.024,-.075),(.0,-.078)],14,(-.13+.0*i,-.265,.78),n=3) for i in(0,)]+[halka((.13,-.27,.74),.030,.0045,(90,0,0),20,7),halka((.13,-.27,.69),.018,.004,(90,0,0),16,7)]),PR,'Etek ve önlük')
    Y.ic='mantar';Y.oz=600;Y.yogun={'şapka':.25};Y.zayif=['Şapkanın altındaki lameller: ateş görünce spor salamaz'];Y.kam=dict(aci=-22,yuk=3);Y.kes={'şapka':[(0,.25)]};Y.kem=[('omurga',[(0,.08,.50),(0,.12,.85),(0,.08,1.12),(0,-.12,1.33),(0,-.22,1.42)]),('şapka',[(0,-.18,1.42),(0,-.10,1.72)])]+[('kol',[(.24*s,0,1.16),e,h,(h[0],h[1]-.16,h[2]+.02) if s<0 else (h[0]-.15,h[1]-.05,h[2]-.03)]) for s,e,h in KL]+[('bacak',[(.12*s,.06,.52),(.14*s,-.02,.30),(.14*s,.04,.08),(.15*s,-.10,.02)]) for s in(-1,1)]
    Y.ayr=[((0,-.28,1.40),2.0,-18,-4),((0,-.42,.70),1.9,-14,16),((-.86,-.64,1.5),2.0,-30,4)];return Y
def c09():
    Y=Yaratik();g=rs(10);KB=mlz('kb','kabuk',0x54463A,0x241C17,0x8A7862,ol=8);IC=mlz('ic','kabuk',0x8A6A48,0x4E3422,0xB8966A,esn=.5,cat=.2);AG=mlz('ag','et',0x7A3630,0x3A1716,0xB06858,ruf=.25,cat=.05);DS=mlz('ds','kemik',0xC4B48E,0x7E6A48,0xE4D8B8);YS=mlz('ys','kabuk',0x5E6E38,0x2C3A1E,0x92A25E,esn=1.);SP=mlz('sp','et',0xA8783E,0x5E3C1C,0xD0A868,ruf=.6);LM=mlz('lm','et',0xD0C0A0,0x8E7E60,0xEAE0C8);GZ=mlz('gz','',0,parla=0xD0A040,guc=1.6);GS=mlz('gs','et',0x060505,ruf=.1,bump=0,cat=0,kenar=0);DM=mlz('dm','pas',0x5A544E,0x3A231A,0x94887A);SA=mlz('sa','kabuk',0x7A5E40,0x3E2C1C,0xA88A62,esn=.15,bump=.5);IP=mlz('ip','bez',0x6E2A24,0x3A1512,0x94483A)
    A=Alan((-1.05,-1.05,-.03),(1.05,1.0,1.42),.0105);A.boru([[0,.02,.18,.46],[0,.02,.42,.42],[0,.0,.75,.38],[0,-.02,1.02,.40]],k=.08,n=4)
    for i in range(24):   # gövde damarları
        a=i*2*np.pi/24+g.uniform(-.06,.06);R=.40+g.uniform(-.02,.03);A.boru([[np.cos(a)*(R+.12),np.sin(a)*(R+.12),.05,.055],[np.cos(a+.1)*R,np.sin(a+.1)*R,.40,.045],[np.cos(a+.05)*(R-.05),np.sin(a+.05)*(R-.05),.78,.042],[np.cos(a)*(R-.0),np.sin(a)*(R-.0),1.06+g.uniform(-.05,.14),.028]],k=.045,n=4)
    A.el((0,-.05,1.06),(.33,.33,.34),k=.05,op='-');A.el((0,-.20,1.06),(.25,.26,.26),(24,0,0),.05,'-')   # ağız çukuru, öne eğik
    KK=[]
    for i in range(9):   # kök bacaklar
        a=-np.pi/2+(i+.5)*2*np.pi/9;c_,s_=np.cos(a),np.sin(a);L=g.uniform(.86,1.0);z=g.uniform(.34,.48);w=g.uniform(-.25,.25);P=[[c_*.34,s_*.34,.36,.115],[c_*.58,s_*.58,z,.080],[np.cos(a+w*.5)*.78,np.sin(a+w*.5)*.78,.20,.055],[np.cos(a+w)*L,np.sin(a+w)*L,.03,.034],[np.cos(a+w*1.4)*L*1.08,np.sin(a+w*1.4)*L*1.08,.01,.012]];A.boru(P,k=.07,n=5);KK.append([tuple(p[:3]) for p in P[:4]])
        for j in range(3):b=V(*P[2][:3])*(.75+.18*j);d=V(np.cos(a+w+(-1)**j*.7),np.sin(a+w+(-1)**j*.7),0);A.boru([[*(b*V(1,1,0)+V(0,0,.18-.05*j)),.030],[*(b*V(1,1,0)+d*.14+V(0,0,.07)),.018],[*(b*V(1,1,0)+d*.26+V(0,0,.0)),.008]],k=.03,n=4)
    E=[((-.17,-.40,.66),.070),((.20,-.38,.60),.058),((.03,-.43,.52),.046),((-.31,-.27,.50),.040),((.33,-.24,.76),.042)]
    for p,r in E:p=V(*p);d=birim(p*V(1,1,0));A.el(p,(r*1.55,)*3,k=.03);A.el(p+d*r*1.0,(r*1.12,r*1.12,r*.92),k=.015,op='-')
    m=A.ag(.010,.012,9,lambda v,n:.010*np.clip(np.sin(np.arctan2(v[:,1],v[:,0])*46+gur(v,4,3)*9),-1,.4)*(np.linalg.norm(v[:,:2],axis=1)>.36));Y.ekle(m,KB,'Kütük gövde')
    I=Alan((-.5,-.78,.5),(.5,.5,1.3),.010);I.el((0,-.06,1.02),(.335,.335,.33),k=.02);I.el((0,-.08,1.07),(.30,.31,.32),k=.02,op='-');I.el((0,-.05,1.36),(.6,.6,.24),k=.02,op='-');I.boru([[0,.02,.78,.12],[.02,-.12,.92,.10],[-.03,-.30,1.02,.075],[.02,-.46,.98,.055],[.05,-.55,.84,.035],[.03,-.56,.74,.016]],k=.05,n=6);Y.ekle(I.ag(.004,.008,12),AG,'Ağız');L=[]
    for k,(R,n,h,z) in enumerate(((.335,26,.145,1.07),(.295,22,.12,1.00),(.25,17,.095,.93))):
        for i in range(n):a=(i+.5*k)*2*np.pi/n;c_,s_=np.cos(a),np.sin(a);b=V(c_*R,s_*R-.05-.06*(s_<0),z-.10*max(0,-s_)+g.uniform(-.01,.01));L.append(koni(b,b+V(-c_*h*.72,-s_*h*.72,h*.62*g.uniform(.6,1.15)),.021-.003*k,8,V(-c_*.0,0,.03)))
    Y.ekle(birles(L),DS,'Ağız');Y.ekle(birles([kure(V(*p)+birim(V(*p)*V(1,1,0))*r*.30,r*1.02,20) for p,r in E]),GZ,'Budak gözler');Y.ekle(birles([kure(V(*p)+birim(V(*p)*V(1,1,0))*r*1.20,(r*.18,r*.18,r*.50),14) for p,r in E]),GS,'Budak gözler')
    # yosun, raf mantarı, sürgün, saplı balta, asılı adaklar
    P,N=yuzeyden(m,520,5,lambda q,n:(n[:,2]>.35)&(q[:,2]>.10));Y.ekle(birles([tup([[*p,.010],[*(p+n*.022+V(g.normal()*.01,g.normal()*.01,.004)),.007],[*(p+n*.040+V(g.normal()*.02,g.normal()*.02,-.004)),.002]],None,5,2) for p,n in zip(P,N)]),YS,'Yosun ve mantar');S1,S2=[],[]
    for a,z,r in((.3,.62,.13),(.5,.74,.10),(.15,.82,.08),(2.6,.55,.14),(2.8,.70,.10),(2.45,.80,.075),(-2.6,.86,.07)):
        c_,s_=np.cos(a),np.sin(a);b=V(c_*.40,s_*.40,z);v,f=torna([(.001,.30),(.5,.26),(.9,.10),(1.,-.02),(.94,-.08)],30,n=4);S1.append(((v*r)*V(1,1,.8)+b,f));v,f=torna([(.95,-.08),(.5,-.16),(.05,-.42)],60,kes=lambda a,t:1+.03*np.sign(np.sin(a*30)),n=4);S2.append((v*r+b,f))
    Y.ekle(birles(S1),SP,'Yosun ve mantar');Y.ekle(birles(S2),LM,'Yosun ve mantar');D=[]
    for i,a in enumerate((.9,1.5,2.2,.4)):D+=dal((np.cos(a)*.38,np.sin(a)*.38,1.12),(np.cos(a)*.6,np.sin(a)*.6,1),.42+.05*i,.026,rs(40+i),2,1.)
    Y.ekle(birles(D),KB,'Dal sürgünler');a,b=V(.36,-.20,.92),V(.86,-.40,1.34);d=birim(b-a);Y.ekle(tup([[*(a-d*.02),.022],[*((a+b)/2+V(0,0,.02)),.018],[*b,.023]],None,10,6),SA,'Balta')
    n_=birim(np.cross(d,[0,0,1.]));u=np.cross(n_,d);bl=np.array([[-.05,.03],[.05,.03],[.10,-.17],[.04,-.20],[-.04,-.20],[-.12,-.16]]);v=np.array([a+d*.05+d*x+u*z+n_*s*(.018 if z>0 else .002) for s in(-1,1) for x,z in bl]);Y.ekle((v,[tuple(range(6)),tuple(range(11,5,-1))]+[(i,i+6,(i+1)%6+6,(i+1)%6) for i in range(6)]),DM,'Balta',False);L=[];K=[]
    for a,z,h in((-2.0,.92,.22),(-1.2,.90,.30),(-.55,.95,.20)):p=V(np.cos(a)*.44,np.sin(a)*.44,z);L.append(tup([[*p,.0045],[*(p+V(.0,-.02,-h)),.0045]],None,6,3));K+=[kafa_kucuk(p+V(0,-.02,-h-.035),.045)]
    Y.ekle(birles(L+[tup([[np.cos(a)*.445,np.sin(a)*.445,.93+.02*np.sin(3*a),.013] for a in np.linspace(0,6.283,50)],None,8,2,lambda a,t:1+.2*np.sin(a*2+t*260))]),IP,'Adaklar');Y.ekle(birles(K),DS,'Adaklar')
    Y.ic='odun';Y.oz=700;Y.zayif=['Budak gözler: beşi de kapanınca saldırısını rastgele savurur'];Y.kam=dict(aci=-24,yuk=20);Y.kem=[('omurga',[(0,.02,.15),(0,.0,.60),(0,-.05,1.05)]),('dil',[(0,.02,.80),(-.03,-.30,1.02),(.04,-.54,.86)])]+[('kök',k) for k in KK]+[('balta',[tuple(a) for a in(V(.36,-.20,.92),V(.86,-.40,1.34))])];Y.kes={'omurga':[(1,.35)],'kök':[(0,.6)]};Y.eklem={'kok':('koni',35,10),'dil':('koni',45,20)}
    Y.ayr=[((0,-.2,1.05),2.6,-14,34),((.0,-.42,.60),2.2,-20,2),((.55,-.35,1.05),2.4,30,10)];return Y
def kafa_kucuk(c,r):
    """Uzaktan okunan küçük kafatası (ağ)."""
    A=Alan(V(*c)-r*2.6,V(*c)+r*2.6,r*.11);T=kafatasi(A,V(*c)-V(0,0,r*.3),r/.085,(6,0,0),.2);v,f=A.ag();return birles([(v,[tuple(q) for q in f]),T])
def c10():
    Y=Yaratik();g=rs(11);ET=mlz('et','et',0x7A4E40,0x34201C,0xB0806A,ruf=.5);DR=mlz('dr','deri',0x4E3022,0x1E1411,0x84583E);DM=mlz('dm','demir',0x3A3634,0x1E1917,0x6E6862);PS=mlz('ps','pas',0x5E3E2C,0x2E1C14,0x96684A);PR=mlz('pr','pirinc',0x8C734B,0x4A3014,0xC09C64);KR=mlz('kr','',0,parla=0xFF6A1E,guc=9);IS=mlz('is','tas',0x1E1917,0x0E0B0A,0x3E322C,kor=0xFF5A14,korg=10,korol=7);TR=mlz('tr','kemik',0x2E2622,0x161210,0x5E5048);BZ=mlz('bz','bez',0x3A2A22,0x1A1310,0x64483A)
    A=Alan((-1.05,-.9,-.02),(1.05,.65,2.12),.0105);A.el((0,.10,1.58),(.40,.27,.24),k=.10);A.el((0,.06,.72),(.36,.28,.20),k=.08);A.boru([[0,.02,1.70,.17],[0,-.14,1.82,.14]],k=.08)
    for s in(-1,1):A.el((.36*s,.06,1.66),(.19,.18,.18),k=.08);A.boru([[.10*s,.0,1.86,.08],[.34*s,.06,1.80,.10]],k=.08)
    T=[];LB=[(-1,(-.34,-.22,.42),(-.36,.02,.13)),(1,(.35,-.12,.42),(.42,.12,.13))]
    for s,k,a in LB:uzuv(A,(.21*s,.06,.68),k,a,.185,kas=.7,ters=-1);T.append(ayak(A,a,(.25*s,-1,0),1.75,parmak=4,pence=.3))
    KL=[(-1,(-.70,-.02,1.30),(-.62,-.44,1.08)),(1,(.72,.02,1.32),(.66,-.36,1.18))]
    for s,e,h in KL:uzuv(A,(.40*s,.05,1.64),e,h,.150,kas=1.,ince=.75)
    T.append(el(A,(.66,-.36,1.18),(-.15,-1,.25),1.7,rot=90,ac=.6));m=A.ag(.006,.011,8);Y.ekle(m,ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    # körük gövde: pilili deri, demir halkalar, arada kor
    z0,z1=.78,1.46;n=6;pr=[]
    for i in range(n*2+1):t=i/(n*2);pr.append((.36+.13*np.sin(np.pi*(t*.80+.12))+(.055 if i%2 else -.055),z0+(z1-z0)*t))
    v,f=torna(np.array(pr),120,(0,-.02,0),kes=lambda a,t:1+.012*np.sin(a*24+t*40),n=4);v=v*V(1,.86,1);Y.ekle((v,f),DR,'Körük karın',kal=.012);H=[];K=[];C=[]
    for i,(r,z) in enumerate(pr):
        q,ff=halka((0,-.02,z),r+(.008 if i%2 else -.002),.013 if i%2 else .009,(0,0,0),80,8);(H if i%2 else K).append((q*V(1,.86,1),ff))
        if i%2:C+=[kure((np.cos(a)*(r+.018),(-.02+np.sin(a)*(r+.018))*.86,z),.013,8) for a in np.arange(20)*np.pi/10]
    Y.ekle(birles(H),DM,'Körük karın');Y.ekle(birles(K),KR,'Kor');Y.ekle(birles(C),PR,'Körük karın');L=[]
    for a in np.radians([-60,-120,20,160]):   # dikey kılavuz kayışlar
        L.append(tup([[np.cos(a)*(np.interp(z,[q[1] for q in pr],[q[0] for q in pr])*.0+.52-.10*abs(z-1.15)/.35),(-.02+np.sin(a)*(.52-.10*abs(z-1.15)/.35))*.86,z,.018] for z in np.linspace(z0-.03,z1+.04,9)],None,8,3))
    Y.ekle(birles(L),DM,'Körük karın')
    # ocak kapağı göbekte
    O=V(0,-.455,1.12);Y.ekle(birles([halka(O,.155,.024,(90,0,0),40,10),halka(O+V(0,-.012,0),.118,.012,(90,0,0),40,8)]+[tup([[x,O[1]-.02,O[2]-.11*np.sqrt(1-(x/.12)**2),.010],[x,O[1]-.02,O[2]+.11*np.sqrt(1-(x/.12)**2),.010]],None,8,2) for x in(-.08,-.04,0,.04,.08)]+[kure(O+V(np.cos(a)*.155,-.022,np.sin(a)*.155),.015,8) for a in np.arange(10)*np.pi/5]+[cubuk(O+V(.17,-.005,s*.06),(.022,.018,.022)) for s in(-1,1)]),DM,'Körük karın');Y.ekle(torna([(.001,0),(.13,0)],30,O+V(0,.012,0),(90,0,0)),KR,'Kor');Y.isikla(O+V(0,-.14,0),0xFF6A1E,14,.08)
    # baş: ızgara ağızlı demir gem + tepe baca
    c=V(0,-.24,1.90);H=Alan((-.26,-.55,1.60),(.26,.05,2.16),.0062);H.el(c,(.135,.145,.140),k=.04);H.el(c+V(0,-.06,-.08),(.125,.11,.085),k=.05)
    for s in(-1,1):H.el(c+V(.052*s,-.135,.028),(.024,.030,.013),(0,20*s,0),.010,'-');H.boru([c+V(.010*s,-.142,.046),c+V(.055*s,-.135,.062),c+V(.115*s,-.085,.035)],[.018,.018,.012],k=.018,n=4);H.boru([c+V(.13*s,-.02,.03),c+V(.165*s,.0,.055)],[.035,.012],k=.02);H.boru([c+V(.06*s,-.13,-.01),c+V(.11*s,-.09,-.06)],[.02,.018],k=.02)
    H.boru([c+V(0,-.145,.02),c+V(0,-.170,-.015)],[.018,.026],k=.02);Y.ekle(H.ag(.004,.005,14),ET,'Baş');Y.ekle(birles([kure(c+V(.052*s,-.120,.026),.0145,10) for s in(-1,1)]),KR,'Kor');G=[halka(c+V(0,-.155,-.088),.092,.016,(98,0,0),34,9,0.)]+[tup([[x,c[1]-.168,c[2]-.088-.072*np.sqrt(1-(x/.092)**2),.0075],[x,c[1]-.178,c[2]-.088,.0075],[x,c[1]-.168,c[2]-.088+.072*np.sqrt(1-(x/.092)**2),.0075]],None,7,3) for x in(-.06,-.03,0,.03,.06)]
    G+=[tup([[s*.092,c[1]-.15,c[2]-.088,.013],[s*.15,c[1]-.04,c[2]-.06,.013],[s*.13,c[1]+.08,c[2]-.03,.013],[0,c[1]+.15,c[2]-.02,.013]],None,8,6) for s in(-1,1)];Y.ekle(birles(G),DM,'Baş');Y.ekle(torna([(.001,0),(.088,0)],24,c+V(0,-.135,-.088),(98,0,0)),KR,'Kor');Y.isikla(c+V(0,-.30,-.08),0xFF6A1E,3)
    B=[]
    for x,y,h,r,e in((-.20,.24,.50,.070,-.10),(.16,.27,.38,.060,.12),(.0,.30,.62,.055,.0)):   # sırt bacaları
        v,f=torna([(r*1.25,0),(r*1.25,.03),(r,.04),(r*.95,h*.8),(r*1.2,h*.82),(r*1.25,h*.88),(r*1.05,h*.9),(r*1.1,h),(r*.85,h),(r*.8,h*.6),(.002,h*.55)],24,(0,0,0),(-14,np.degrees(e),0),n=2);B.append((v+V(x,y,1.66),f));Y.ekle(torna([(.001,h*.90),(r*.82,h*.90)],18,(x,y,1.66),(-14,np.degrees(e),0)),KR,'Kor')
    Y.ekle(birles(B),PS,'Sırt bacaları')
    # sağ kol: pirinç üfleç; sol elde maşa kolu
    p,q=V(-.62,-.42,1.09),V(-.56,-.88,.98);d=birim(q-p);u=birim(np.cross([0,0,1.],-d));M=np.column_stack([u,np.cross(d,u),d]);v,f=torna([(.10,-.06),(.125,-.04),(.125,.02),(.105,.04),(.10,.14),(.115,.15),(.115,.19),(.095,.20),(.070,.30),(.050,.42),(.062,.44),(.066,.48),(.045,.48),(.036,.40),(.002,.36)],36,n=2);Y.ekle((v@M.T+p,f),PR,'Üfleç kol');Y.ekle(birles([(lambda w:(w[0]@M.T+p,w[1]))(halka((0,0,z),r,.013,(0,0,0),34,8)) for z,r in((-.05,.128),(.03,.12),(.17,.118))]+[(lambda w:(w[0]@M.T+p,w[1]))(kure((np.cos(a)*.13,np.sin(a)*.13,-.01),.013,8)) for a in np.arange(10)*np.pi/5]),DM,'Üfleç kol');e=p+d*.50;Y.ekle(kure(p+d*.42,.034,12),KR,'Kor');Y.isikla(e+d*.05,0xFF7A2A,7,.03)
    Y.ekle(tup([[*(p+V(0,.0,.12)),.040],[-.74,-.30,1.36,.038],[-.72,.05,1.62,.040],[-.48,.30,1.62,.044],[-.24,.34,1.30,.05],[-.18,.34,1.05,.05]],None,14,12,lambda a,t:1+.13*np.sign(np.sin(t*300))),DR,'Üfleç kol')
    h=V(.64,-.53,1.22);d=birim(V(-.15,-.35,1));a=h-d*.42;b=h+d*.62;Y.ekle(tup([[*a,.022],[*b,.020]],None,10,4),DM,'Ocak demiri');Y.ekle(birles([koni(b,b+d*.17,.022,8),koni(b-d*.02,b+V(-.16,-.05,.02),.018,8,V(-.02,0,.06)),halka(a-d*.05,.045,.012,(70,0,20))]),IS,'Ocak demiri')
    Y.ekle(etek((0,.05),.35,.40,.80,.36,14,.10,toh=5,on=.82,taban=.72,oy=.24),BZ,'Önlük',kal=.007);Y.ekle(serit([(0,-.30,.80),(0,-.38,.62),(0,-.39,.42),(0,-.35,.24)],[.19,.21,.20,.17],3,(1,0,0),.03),DR,'Önlük',kal=.010);Y.ekle(tup([[np.cos(a)*.385,.04+np.sin(a)*.335,.79,.030] for a in np.linspace(0,6.2832,40)],None,10,2),DR,'Önlük');Y.ekle(birles([cubuk((0,-.325,.79),(.055,.014,.042)),halka((.27,-.24,.74),.045,.007,(80,0,40)),halka((-.27,-.24,.74),.045,.007,(80,0,-40))]),DM,'Önlük')
    Y.ic='kor';Y.kam=dict(aci=-24,yuk=3);Y.zayif=['Karındaki ocak kapağı: kırılınca körük söner, üfleç alev atamaz'];Y.kem=[('omurga',[(0,.06,.68),(0,.04,1.12),(0,.08,1.56),(0,-.10,1.80),(0,-.28,1.94)])]+[('kol',[(.40*s,.05,1.64),e,h,(h[0]+.03,h[1]-(.45 if s<0 else .2),h[2]-(.10 if s<0 else -.04))]) for s,e,h in KL]+[('bacak',[(.21*s,.06,.68),k,a,(a[0]*1.12,a[1]-.24,.04)]) for s,k,a in LB]+[('baca',[(0,.28,1.66),(0,.16,2.24)])]
    Y.ayr=[((0,-.35,1.88),2.1,-16,2),((0,-.4,1.14),2.6,-22,4),((-.55,-.62,1.05),2.3,-50,6)];return Y
def c11():
    Y=Yaratik();g=rs(12);ET=mlz('et','et',0x4A3830,0x1C1412,0x7E6252,kor=0xFF5A14,korg=2.6,korol=5);DM=mlz('dm','demir',0x3E3A38,0x1C1816,0x767068);PT=mlz('pt','tas',0x3A302C,0x1A1412,0x6E5C50,ruf=.8);CR=mlz('cr','tas',0x241C1A,0x100C0B,0x4E3E36,kor=0xFF6A1A,korg=16,korol=5);ER=mlz('er','',0,parla=0xFF7A1E,guc=3.2,lav=1);DR=mlz('dr','deri',0x4A3022,0x1E1310,0x7E563C);PR=mlz('pr','pirinc',0x8C734B,0x4A3014,0xC09C64);TR=mlz('tr','kemik',0x221C1A,0x100D0C,0x4E423C)
    A=Alan((-.9,-.85,-.02),(.9,.5,2.0),.0088);om=V(.29,-.02,1.62);govde(A,(0,.05,.98),(0,.0,1.36),(0,-.06,1.66),om,1.15,.55,9);T=[];LB=[(-1,(-.22,-.24,.54),(-.23,.06,.12)),(1,(.24,-.06,.52),(.30,.22,.12))]
    for s,k,a in LB:uzuv(A,(.125*s,.05,.94),k,a,.112,kas=.75,ters=-1);T.append(ayak(A,a,(.15*s,-1,0),1.35,parmak=5,pence=.4))
    KL=[(-1,(-.52,.08,1.34),(-.48,-.34,1.18)),(1,(.54,.04,1.36),(.50,-.36,1.34))]
    for s,e,h in KL:uzuv(A,(om[0]*s,-.02,1.62),e,h,.088,kas=1.,ince=.8);T.append(el(A,h,(0,-1,-.15 if s<0 else .2),1.35,rot=90,ac=.45))
    A.boru([[0,-.04,1.66,.085],[0,-.06,1.78,.095]],k=.05);Y.ekle(A.ag(.005,.007,11),ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    # pota baş: dudaklı döküm kabı, öne eğik; içinden metal taşar
    R=don(16,0,-7);O=V(0,-.08,1.74);v,f=torna([(.03,.0),(.135,.01),(.185,.08),(.225,.20),(.255,.33),(.262,.40),(.285,.41),(.288,.45),(.262,.46),(.235,.44),(.205,.30),(.15,.12),(.002,.07)],90,(0,0,0),n=3)
    a=np.arctan2(v[:,1],v[:,0]);w=np.exp(-((np.abs(np.angle(np.exp(1j*(a+np.pi/2)))))/.30)**2)*np.clip((v[:,2]-.24)/.2,0,1);v[:,1]-=w*.10;v[:,2]-=w*.035;v=v@R.T+O;gz=[O+R@V(s*.085,-.200,.17) for s in(-1,1)]
    f=[q for q in f if min(np.linalg.norm((v[list(q)].mean(0)-p)*V(1,1,1.7)) for p in gz)>.050 or v[q[0]] @V(0,1,0)>-.15];Y.ekle((v,f),PT,'Pota baş',kal=.004)
    H=[]
    for z,r in((.10,.200),(.27,.245)):q,ff=halka((0,0,z),r,.013,(0,0,0),60,8);H.append((q@R.T+O,ff));H+=[kure(O+R@V(np.cos(a_)*(r+.01),np.sin(a_)*(r+.01),z),.013,8) for a_ in np.arange(14)*np.pi/7]
    H+=[(lambda m:(m[0]@R.T+O,m[1]))(torna([(.028,-.04),(.034,0),(.034,.05),(.020,.06),(.020,.10),(.030,.105),(.0,.115)],18,(s*.235,0,.27),(0,90*s,0),n=2)) for s in(-1,1)];H.append(tup([[*(O+R@V(-.33,0,.27)),.016],[*(O+R@V(-.36,.03,.50)),.015],[*(O+R@V(-.18,.05,.68)),.015],[*(O+R@V(.18,.05,.68)),.015],[*(O+R@V(.36,.03,.50)),.015],[*(O+R@V(.33,0,.27)),.016]],None,10,7));Y.ekle(birles(H),DM,'Pota baş')
    S=Alan((-.36,-.62,1.0),(.36,.3,2.30),.0085)   # eriyik yüzey ve akış
    pp=O+R@V(0,-.0,.40);S.el(pp,(.225,.225,.022),(16,0,-7),.02);S.el(O+R@V(0,-.25,.395),(.085,.10,.022),(20,0,0),.03);S.boru([[*(O+R@V(0,-.33,.40)),.045],[*(O+R@V(.0,-.365,.34)),.040],[.0,-.50,1.92,.034],[-.02,-.42,1.74,.030],[.02,-.36,1.60,.026]],k=.04,n=5)
    for i in range(9):a_=g.uniform(-2.6,-.5);L=g.uniform(.06,.24);b=O+R@V(np.cos(a_)*.288,np.sin(a_)*.288,.43);S.boru([[*b,.017],[*(b+V(np.cos(a_)*.008,np.sin(a_)*.012,-L*.5)),.014],[*(b+V(0,.02,-L)),.018]],k=.03,n=3)
    for i in range(14):x=g.uniform(-.16,.16);z=1.60-g.uniform(0,.12);L=g.uniform(.05,.30);S.boru([[x,-.150-.02*np.cos(x*9),z,.022],[x*1.03,-.170,z-L*.5,.016],[x*1.03,-.160,z-L,.019]],k=.05,n=3)
    v,f=S.ag(.002,.005,12);Y.ekle((v,f),ER,'Eriyik');Y.ekle(birles([kure(p+V(0,.03,0),.036,12) for p in gz]),ER,'Eriyik');Y.isikla(O+V(0,-.15,.70),0xFF6A1E,16,.12);Y.isikla((0,-.62,1.72),0xFF6A1E,5,.05);C=[];g2=rs(3)
    for i in range(26):a_=g2.uniform(0,6.28);q=.20*np.sqrt(g2.uniform(.2,1));C.append(tas(O+R@V(np.cos(a_)*q,np.sin(a_)*q,.415),(g2.uniform(.02,.05),g2.uniform(.02,.05),.014),i))
    for i in range(30):x=g2.uniform(-.2,.2);C.append(tas((x,-.165+.25*x*x,g2.uniform(1.22,1.62)),(g2.uniform(.012,.034),.014,g2.uniform(.012,.034)),i+60))
    Y.ekle(birles(C),CR,'Cüruf')
    # omuz/ön kol demirleri, önlük
    def om_(s):
        L=[]
        for k in range(4):v,f=torna([(.02,.10),(.09,.085),(.135,.03),(.145,-.02)],30,(0,0,0),(0,0,0),a0=-100,a1=100,n=4,kal=.010);L.append(((v*(1-.10*k))@don(0,(58+17*k)*1,0).T@np.diag([1,1.05,1])+V(.29+.030*k,-.01,1.66-.052*k),f))
        m=birles(L);return m if s>0 else ayna(m)
    Y.ekle(birles([om_(-1),om_(1)]),DM,'Zırh');L=[]
    for s,e,h in KL:e,h=V(*e),V(*h);d=birim(h-e);u=birim(np.cross(d,[1,0,.1]));M=np.column_stack([u,np.cross(d,u),d]);v,f=torna([(.086,.02),(.092,.05),(.078,.18),(.072,.30),(.078,.33)],24,n=3,kal=.009);L.append((v@M.T+e,f));L+=[(lambda w:(w[0]@M.T+e,w[1]))(halka((0,0,z),r,.007,(0,0,0),26,7)) for z,r in((.05,.094),(.20,.080),(.32,.080))]
    Y.ekle(birles(L),DM,'Zırh');Y.ekle(serit([(0,-.155,1.34),(0,-.185,1.12),(0,-.20,.92),(0,-.24,.66),(0,-.22,.40)],[.12,.155,.17,.19,.17],2,(1,0,0),.03),DR,'Önlük',kal=.012);Y.ekle(etek((0,.05),.185,.27,1.02,.50,9,.10,a0=-35,a1=215,toh=3,on=.86,taban=.8,oy=.18),DR,'Önlük',kal=.008);Y.ekle(birles([tup([[np.cos(a)*.195,.045+np.sin(a)*.165,1.02,.022] for a in np.linspace(0,6.2832,36)],None,10,2),cift(tup([[.10,-.155,1.33,.014],[.16,-.12,1.52,.014],[.12,.02,1.68,.014],[.02,.14,1.56,.014]],None,8,6))]),DR,'Önlük');Y.ekle(birles([cubuk((0,-.145,1.02),(.045,.012,.036))]+[kure((x,-.172-.012*(z<1.),z),.009,8) for x in(-.10,.10) for z in(1.30,1.16,.92,.80)]),PR,'Önlük')
    # dev maşa: iki elle; ucunda kor külçe
    h1,h2=V(-.48,-.48,1.16),V(.50,-.50,1.38);m0=(h1+h2)/2+V(0,-.03,0);X=V(-1.02,-.50,1.02);L=[]
    for s in(-1,1):L.append(tup([[*(h2+V(.24,.0,.055*s+.05)),.017],[*(h2+V(0,0,.035*s)),.018],[*(m0+V(0,0,.030*s)),.018],[*(h1+V(-.02,0,-.0*s)),.020],[*(h1+V(-.16,0,-.075*s-.04)),.018],[*(X+V(-.08,0,-.072*s)),.017],[*(X+V(-.20,0,-.035*s-.03)),.014]],None,10,8))
    Y.ekle(birles(L+[torna([(.0,-.03),(.030,-.028),(.030,.028),(.0,.03)],14,h1+V(-.02,0,0),(90,0,0))]),DM,'Maşa ve külçe');Y.ekle(tas(X+V(-.13,0,-.03),(.13,.075,.060),5),CR,'Maşa ve külçe')
    Y.ic='kor';Y.kam=dict(aci=-22,yuk=4);Y.kes={'pota':[(0,.05)]};Y.zayif=['Pota: kırılınca eriyik dökülür, canavar kendi önünü yakar'];Y.kem=[('omurga',[(0,.05,.94),(0,.03,1.18),(0,0,1.42),(0,-.06,1.70),(0,-.10,1.86)]),('pota',[(0,-.10,1.80),(0,-.16,2.16)])]+[('kol',[(om[0]*s,-.02,1.62),e,h,(h[0],h[1]-.18,h[2]+(-.03 if s<0 else .03))]) for s,e,h in KL]+[('bacak',[(.125*s,.05,.94),k,a,(a[0]*1.1,a[1]-.20,.03)]) for s,k,a in LB]+[('maşa',[tuple(h2+V(.2,0,0)),tuple(m0),tuple(X)])]
    Y.ayr=[((0,-.2,1.98),2.4,-20,14),((-.95,-.5,1.05),2.4,-20,8),((0,-.15,1.30),2.6,-30,4)];return Y
def c12():
    Y=Yaratik();g=rs(13);DM=mlz('dm','demir',0x3A3735,0x191615,0x7A746C);PS=mlz('ps','pas',0x5A3A28,0x2A1912,0x92664A);ET=mlz('et','et',0x3E2C28,0x181110,0x6E4C40,kor=0xFF5414,korg=4,korol=6);KR=mlz('kr','',0,parla=0xFF6A1E,guc=8);PR=mlz('pr','pirinc',0x8C734B,0x4A3014,0xC09C64)
    P=egri([[.62,.92,.17],[.30,1.12,.20],[-.18,.98,.22],[-.40,.62,.24],[-.18,.28,.26],[.20,.10,.30],[.34,-.14,.46],[.16,-.34,.80],[-.02,-.40,1.18],[-.06,-.46,1.46],[-.05,-.66,1.60]],16);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];n=17;S=np.linspace(.04,d[-1]*.955,n);at=lambda s:np.array([np.interp(s,d,P[:,k]) for k in range(3)])
    A=Alan((-.85,-.95,.0),(.95,1.35,1.8),.012);A.boru(np.column_stack([P,np.interp(np.linspace(0,1,len(P)),[0,.1,.6,.9,1],[.035,.075,.100,.095,.07])]),k=.03);L1,L2,L3,B,KP=[],[],[],[],[]
    for i,s in enumerate(S):
        c=at(s);t=birim(at(min(s+.04,d[-1]))-at(max(s-.04,0)));up=birim(V(0,0,1)-t*t[2]) if abs(t[2])<.8 else birim(V(0,1,.0)*1.-t*t[1]);kk=np.clip((t[2]-.3)/.5,0,1);up=birim((V(0,0,1)-t*t[2])*(1-kk)+(V(0,1,0)-t*t[1])*kk);u=np.cross(t,up);M=np.column_stack([u,t,up]);o=.62+.50*np.sin(np.pi*min(1,(i+2.5)/(n+1.5)))**.8
        # örs biçimli sırt plakası
        v,f=torna([(.001,.150),(.075,.142),(.135,.105),(.165,.04),(.170,-.02),(.155,-.03),(.13,.03),(.06,.10),(.001,.115)],32,n=3,a0=0,a1=360);v=v*V(1.05,.62,1.);L1.append(((v*o)@M.T+c,f));q=[cubuk((0,-.02,.135),(.060,.085,.018)),koni((0,-.09,.142),(0,-.235,.215),.034,8,(0,0,.02))]+[kure((x,y,.105),.014,8) for x in(-.10,.10) for y in(-.045,.045)];L2+=[((np.asarray(a)*o)@M.T+c,b) for a,b in q]
        L3+=[((np.asarray(a)*o)@M.T+c,b) for a,b in[halka((sx*.175,0,.0),.052,.014,(90,0,0),24,8,.02) for sx in(-1,1)]]
        for sx in(-1,1):   # kanca bacak
            b=c+M@V(sx*.17,0,-.01)*o;yer=c[2]<.42;dd=u*sx
            if yer:k=b+dd*.20+V(0,0,.16)+t*.03;e=b+dd*.40+t*.05*np.sin(i*1.3);e[2]=.10;uc=b+dd*.44+t*(.07*np.sin(i*1.3)-.03);uc[2]=.0
            else:k=b+dd*.21*o+V(0,-.05,.05);e=k+dd*.10+V(0,-.16,-.05);uc=e+V(-dd[0]*.10,-.08,-.10)
            B+=[kemik(b,k,.021*o),kemik(k,e,.018*o),koni(e,uc,.019*o,9,dd*.045)];KP.append((i,sx,[tuple(b),tuple(k),tuple(e),tuple(uc)]))
    Y.ekle(A.ag(.004,.008,12),ET,'Zincir et');Y.ekle(birles(L1),DM,'Örs plakalar');Y.ekle(birles(L2),PS,'Örs plakalar');Y.ekle(birles(L3),PR,'Örs plakalar');Y.ekle(birles(B),DM,'Kanca bacaklar')
    # baş: mengene çene, ocak ağız, boynuz demirler
    c=V(-.05,-.74,1.62);R=don(16,0,0);H=lambda x,y,z:c+R@V(x,y,z);L=[]
    v,f=torna([(.001,.150),(.10,.140),(.175,.085),(.20,.0),(.19,-.04),(.16,-.02),(.12,.06),(.001,.10)],40,n=3);L.append(((v*V(1,1.15,1))@R.T+c,f));L+=[(cubuk((0,-.02,.145),(.036,.17,.018))[0]@R.T+c,cubuk((0,0,0),(1,1,1))[1])];L+=[kure(H(np.cos(a)*.18,np.sin(a)*.205,.045),.016,8) for a in np.arange(14)*np.pi/7]
    J=Alan(c-.42,c+.42,.0075)
    for s in(-1,1):   # mengene kıskaçlar
        J.boru([[*H(.13*s,-.05,-.03),.058],[*H(.215*s,-.19,-.055),.052],[*H(.17*s,-.33,-.08),.040],[*H(.045*s,-.39,-.095),.014]],k=.03,n=6);L+=[koni(H(s*(.185-.028*i),-.20-.045*i,-.065),H(s*(.105-.026*i),-.21-.042*i,-.072),.017,7) for i in range(4)]
        for j in range(2):L.append(koni(H(.13*s,.05+.06*j,.09),H((.26+.05*j)*s,.22+.10*j,.22+.03*j),.030-.006*j,10,R@V(.03*s,-.02,.05)))
    J.el(H(0,-.02,-.05),(.135,.16,.075),k=.04);J.el(H(0,-.17,-.055),(.072,.06,.042),k=.02,op='-');Y.ekle(J.ag(.003,.005,12),PS,'Mengene baş');Y.ekle(birles(L),DM,'Mengene baş');Y.ekle(birles([kure(H(0,-.125,-.055),(.062,.03,.034),16)]+[kure(H(s*x,-.185+abs(x)*.55,z),r,12) for s in(-1,1) for x,z,r in((.055,.045,.018),(.098,.035,.014),(.130,.02,.011))]),KR,'Kor');Y.isikla(H(0,-.30,-.02),0xFF6A1E,7,.04)
    Y.ekle(zincir([H(.16,.02,-.02),H(.24,.04,-.20),H(.18,.10,-.36)],.030,.0085),PS,'Zincirler');Y.ekle(zincir([H(-.16,.02,-.02),H(-.27,.04,-.16),H(-.22,.06,-.46)],.030,.0085),PS,'Zincirler');b=P[0];Y.ekle(birles([zincir([b,b+V(.16,-.10,-.06),b+V(.30,-.28,-.12),b+V(.50,-.34,-.13)],.040,.012),koni(b+V(.50,-.34,-.13),b+V(.72,-.20,-.10),.035,10,(.03,-.08,.03)),koni(b+V(.52,-.34,-.13),b+V(.60,-.52,-.08),.026,9,(.05,-.02,.02))]),PS,'Zincirler')
    k=[at(s) for s in(S[-1],S[14],S[12],S[10],S[8],S[6],S[4],S[2],0.)];Y.ic='kor';Y.oz=1500;Y.kem=[('omurga',[tuple(q) for q in(k[4],k[3],k[2],k[1],k[0],H(0,-.22,0))]),('kuyruk',[tuple(q) for q in k[4:]])]
    Y.kes={'omurga':[(2,.5),(4,.0)],'kuyruk':[(i,.5) for i in range(4)]};Y.eklem={'kuyruk':('koni',32,12)};Y.kam=dict(aci=-34,yuk=12,uz=.86);Y.zayif=['Plaka araları: her boğum ayrı kopar; kopan boğum yerde 3 sn kıvranır']
    Y.ayr=[((-.05,-.86,1.60),2.2,-24,2),((.18,-.15,.75),3.0,60,14),((-.2,.7,.24),3.4,150,30)];return Y
