"""I Kül Mahzeni: 1 Mum Anası · 2 Urna Yengeci · 3 Tabut Taşıyan — II Boğuk Katakomplar: 4 Kuyu Fenercisi · 5 Kabuklu Nöbetçi · 6 Islak Dua"""
from uzuv import *
def c01():
    Y=Yaratik();ET=mlz('et','et',0x8E6E58,0x472C26,0xC0A080,sss=.15);MU=mlz('mum','mum',0xCDB88C,0x9A7647,0xE6D9B4);MK=mlz('mumk','mum',0x7E2A20,0x4A1512,0xA8452F);BZ=mlz('bez','bez',0x4A3830,0x241A17,0x6B5545);FT=mlz('fit','bez',0x14100e);AL=mlz('al','',0,parla=0xFF9A3C,guc=22);DM=mlz('dm','pas',0x5A4A3C,0x3A2418,0x8A6A48);TR=mlz('tr','kemik',0x4A3A2C,0x2A1E18,0x7A664C);PR=mlz('pr','pirinc',0x8C734B,0x54401F,0xB89B6A);GZ=mlz('gz','',0,parla=0xFFB347,guc=6)
    g=rs(3);A=Alan((-.75,-.75,.55),(.75,.62,1.72),.0075)
    # kambur gövde, boyun öne
    A.boru([[0,.02,.72,.17],[0,.09,.95,.185],[0,.14,1.18,.20],[0,.05,1.36,.155],[0,-.12,1.42,.085],[0,-.25,1.40,.062]],k=.08,n=5)
    A.el((.20,.05,1.30),(.11,.10,.09),k=.07,ay=True);A.el((0,-.13,1.10),(.15,.08,.13),k=.08);A.el((.07,-.17,1.05),(.055,.05,.085),(12,0,0),.04,ay=True)
    for i in range(5):A.boru([[.16,.02-.01*i,1.22-.055*i],[.12,-.13,1.19-.055*i],[.02,-.185+.012*i,1.165-.052*i]],.011,k=.028,n=4,ay=True)
    # baş: sarkık derili ihtiyar yüz, gaga burun, düşük çene
    c=V(0,-.31,1.43);R=don(14,0,0);H=lambda x,y,z:c+R@V(x,y,z)
    A.el(H(0,.015,.02),(.076,.098,.098),(14,0,0),.05);A.el(H(0,-.045,-.055),(.054,.055,.062),(14,0,0),.03);A.el(H(0,-.062,-.112),(.027,.028,.030),k=.03)
    A.boru([H(0,-.088,.022),H(0,-.120,-.004),H(0,-.138,-.034),H(0,-.120,-.046)],[.010,.0135,.0165,.010],k=.014)
    for x in(-1,1):
        A.el(H(.034*x,-.094,.006),(.0225,.030,.0165),(0,24*x,0),.010,'-');A.boru([H(.008*x,-.100,.030),H(.036*x,-.099,.036),H(.068*x,-.066,.018)],[.010,.0125,.009],k=.012)
        A.boru([H(.030*x,-.090,-.020),H(.056*x,-.066,-.016),H(.074*x,-.02,-.004)],[.012,.014,.010],k=.016);A.boru([H(.018*x,-.112,-.036),H(.036*x,-.094,-.062),H(.036*x,-.074,-.105),H(.030*x,-.040,-.135)],.0075,k=.012,n=4)
        A.boru([H(.058*x,-.045,-.03),H(.052*x,-.036,-.09),H(.040*x,-.005,-.150)],[.010,.011,.007],k=.016);A.boru([H(.078*x,.01,.01),H(.100*x,.035,.035)],[.016,.006],k=.012);A.boru([H(.025*x,.0,-.10),H(.035*x,.06,-.16),H(.04*x,.15,-.19)],.011,k=.02)
    A.boru([H(-.030,-.094,-.078),H(0,-.108,-.072),H(.030,-.094,-.078)],.0085,k=.005,op='-',n=4)
    for i in range(4):A.boru([H(-.05,-.068+.02*i,.055+.017*i),H(0,-.088+.022*i,.062+.017*i),H(.05,-.068+.02*i,.055+.017*i)],.003,k=.006,op='-',n=4)
    # kollar: sağ (−x) mum uzatır, sol karnı tutar
    A.boru([[-.27,.04,1.30,.060],[-.40,-.06,1.10,.050],[-.44,-.12,1.03,.045],[-.40,-.34,1.10,.036],[-.385,-.44,1.14,.027]],k=.03,n=4);T1=el(A,(-.385,-.44,1.14),(.05,-1,.25),1.15,rot=90)
    A.boru([[.27,.04,1.30,.060],[.41,-.02,1.08,.050],[.43,-.06,.99,.046],[.28,-.27,.90,.036],[.20,-.32,.89,.027]],k=.03,n=4);T2=el(A,(.20,-.32,.89),(-1,-.18,-.05),1.15,rot=20)
    Y.ekle(A.ag(.0035,.006,13),ET,'Gövde ve eller');Y.ekle(birles([T1,T2]),TR,'Gövde ve eller')
    Y.ekle(cift(torna([[0,.0],[.012,.004],[.012,.012],[0,.017]],14,H(.034,-.088,.001),n=2)),GZ,'Alevler ve gözler')
    # erimiş mum pelerini: sırt üstünde kalın akıntı + damlalar
    M=Alan((-.6,-.45,.0),(.6,.62,1.72),.0085)
    M.el((0,.17,1.32),(.27,.22,.20),k=.06);M.el((.19,.10,1.35),(.13,.13,.10),k=.06,ay=True);M.el((0,.33,1.08),(.22,.12,.26),k=.08)
    for i in range(46):
        a=g.uniform(-1.9,1.9)+np.pi/2;R=g.uniform(.24,.30);z0=1.38-abs(a-np.pi/2)*.06;L=g.uniform(.12,.62)*(1 if np.sin(a)>0 else .5);x,y=np.cos(a),np.sin(a);r=g.uniform(.011,.026)
        M.boru([[x*R*.92,.08+y*R*.85,z0,r*1.1],[x*R*1.05,.10+y*R*1.05,z0-L*.4,r],[x*R*1.07,.10+y*R*1.08,z0-L,r*1.15],[x*R*1.07,.10+y*R*1.08,z0-L-r,r*.8]],k=.035)
    Y.ekle(M.ag(.001,.004,12),MU,'Mum pelerini')
    # mum ormanı
    W,W2,F,E=[],[],[],[]
    for i in range(54):
        a=g.uniform(0,6.28);q=np.sqrt(g.uniform(0,1));x=np.cos(a)*q*.30;y=.17+np.sin(a)*q*.24;z=1.32+.20*np.sqrt(max(0,1-(x/.33)**2-((y-.17)/.29)**2))-.03;h=g.uniform(.07,.17)*(1.55-q*.8);r=g.uniform(.017,.034)
        m,f,t=mum((x,y,z),r,h,i,(x*.55,(y-.17)*.55));(W2 if i%6==0 else W).append(m);F.append(f)
        if i%3!=1:E.append(alev(t,g.uniform(.9,1.35)))
    m,f,t=mum((-.375,-.60,1.10),.030,.16,99);W2.append(m);F.append(f);E.append(alev(t,1.5));Y.isikla(t+V(0,-.03,.05),0xFF8A3A,5)
    for x,z,h in((-.04,1.50,.075),(.03,1.51,.095),(.0,1.515,.06),(.065,1.49,.05),(-.075,1.485,.045)):
        m,f,t=mum((x,-.29+abs(x)*.3,z-.005),.017,h,int(1000*abs(x)+h*100),(x*1.2,.1));W.append(m);F.append(f);E.append(alev(t,.9))
    Y.ekle(birles(W),MU,'Mumlar');Y.ekle(birles(W2),MK,'Mumlar');Y.ekle(birles(F),FT,'Mumlar');Y.ekle(birles(E),AL,'Alevler ve gözler');Y.isikla((0,.15,1.85),0xFF8A3A,16,.15);Y.isikla((0,-.25,1.72),0xFF8A3A,5,.05)
    # kat kat etek + mumla mühürlü kuşak
    Y.ekle(etek((0,.04),.19,.44,.98,.02,15,.13,toh=2,on=.95),BZ,'Yırtık etek',kal=.006);Y.ekle(etek((0,.04),.205,.37,1.0,.30,12,.15,toh=5,on=.95,taban=.7,oy=.3),mlz('bz2','bez',0x5E4A3C,0x33261F,0x84705A),'Yırtık etek',kal=.006)
    Y.ekle(tup([[np.cos(a)*.215,.04+np.sin(a)*.205,.985+.012*np.sin(3*a),.018] for a in np.linspace(0,6.2832,30)],None,9,2,lambda a,t:1+.25*np.sin(a*2+t*160)),DM,'Kuşak ve zincir')
    Y.ekle(zincir([[-.20,-.07,.98],[-.10,-.24,.86],[.06,-.26,.84],[.20,-.10,.97]],.020,.005),DM,'Kuşak ve zincir')
    v=[]
    for i,(x,y,z) in enumerate(((-.10,-.25,.85),(-.01,-.27,.83),(.075,-.265,.835))):
        v.append(torna([[.004,.0],[.010,-.004],[.012,-.02],[.02,-.05],[.026,-.065],[.022,-.067],[.0,-.055]],16,(x,y,z-.005),n=3))
    Y.ekle(birles(v),PR,'Kuşak ve zincir')
    # yere eriyen mum gölcüğü
    B=Alan((-.9,-.85,-.05),(.9,.95,.09),.009);B.el((0,.04,-.005),(.50,.50,.022),k=.05)
    for i in range(26):a=g.uniform(0,6.28);q=g.uniform(.2,.52);B.el((np.cos(a)*q,.04+np.sin(a)*q,0),(g.uniform(.07,.16),g.uniform(.07,.16),g.uniform(.012,.035)),k=.05)
    Y.ekle(B.ag(0,.002,10),mlz('mum2','mum',0xB89E70,0x7E5E38,0xD2C096,ruf=.92,esn=.2),'Mum pelerini')
    Y.kem=[('omurga',[(0,.05,.9),(0,.12,1.15),(0,.03,1.36),(0,-.18,1.42),(0,-.31,1.44)]),('kol',[(-.27,.04,1.30),(-.44,-.12,1.03),(-.385,-.44,1.14),(-.38,-.58,1.17)]),('kol',[(.27,.04,1.30),(.43,-.06,.99),(.20,-.32,.89),(.08,-.34,.88)]),('etek',[(0,.05,.9),(-.25,-.05,.45),(-.36,-.08,.05)]),('etek',[(0,.05,.9),(.25,-.05,.45),(.36,-.08,.05)])]
    Y.ic='mum';Y.yogun={'etek':.12};Y.kes={'etek':[]};Y.zayif=['Sırtındaki mumlar: hepsi sönünce kör kalır, elini yüzünü yoklar'];Y.ayr=[((0,-.33,1.46),1.9,-24,4),((-.02,.20,1.55),2.4,40,22),((-.38,-.52,1.18),1.8,-46,6)];return Y

def c02():
    Y=Yaratik();g=rs(2);KM=mlz('km','kemik',0xA8987A,0x5E4B38,0xD2C6A8);SR=mlz('sr','tas',0x5C3428,0x331A15,0x8A5A42,ruf=.55,bump=.6,cat=.6);SI=mlz('si','tas',0x1E1A19,0x0F0D0D,0x4A3A30,ruf=.4,bump=.3,cat=.3);PR=mlz('pr','pirinc',0x8C734B,0x4A3819,0xB89B6A);KL=mlz('kl','tas',0x6E6862,0x3A3633,0xA39C93,ruf=1.);ET=mlz('et','et',0x5A3A34,0x2E1A19,0x8A5E50);GZ=mlz('gz','',0,parla=0x56E0D2,guc=5);BZ=mlz('bz','bez',0x2E2624,0x171313,0x5A4A42)
    R=don(116,0,0);O=V(0,.62,.98);T=lambda x,y,z:O+R@V(x,y,z)
    pr=[(.001,0),(.17,0),(.185,.02),(.175,.05),(.115,.085),(.125,.11),(.24,.22),(.355,.40),(.405,.57),(.375,.72),(.27,.83),(.215,.87),(.21,.93),(.27,.975),(.30,1.0),(.30,1.02)]
    m=torna(pr,120,O,R,lambda a,t:1+.012*np.sin(a*3+t*9)+np.where((t>.32)&(t<.52),.016*np.abs(np.sin(a*14)),0),n=5,kal=.022);D=T(.26,-.26,.47)
    v,f=m;f=[q for q in f if np.linalg.norm(v[list(q)].mean(0)-D)+.05*float(gur(v[q[0]][None],14,2)[0])>.135];Y.ekle((v,f),SR,'Urna')
    sr=np.array(pr);B=[]
    for z,r,k in((.60,.408,.011),(.515,.398,.008),(.70,.388,.008),(.865,.222,.014),(1.0,.302,.017),(.235,.255,.010)):v,f=halka((0,0,z),r,k,(0,0,0),90,8);B.append((v@R.T+O,f))
    Y.ekle(birles(B),SI,'Urna');K=[]
    for i in range(26):   # kuşak kabartması: meander ve küçük kurukafalar
        a=i*2*np.pi/26;c=V(np.cos(a)*.402,np.sin(a)*.402,.558);rz=np.degrees(a)
        if np.linalg.norm(T(*c)-D)<.17:continue
        if i%2:K.append((lambda q:(q[0]@R.T+O,q[1]))(birles([kure(c,(.018,.022,.024),12,(0,0,rz)),kure(c+V(0,0,-.022),(.013,.014,.014),10)])))
        else:K.append((lambda q:(q[0]@R.T+O,q[1]))(birles([cubuk(c+V(0,0,s*.018),(.008,.030,.004),(0,0,rz)) for s in(-1,0,1)]+[cubuk(c+V(-np.sin(a)*.028*s,np.cos(a)*.028*s,0),(.008,.004,.022),(0,0,rz)) for s in(-1,1)])))
    Y.ekle(birles(K),PR,'Urna')
    for s in(-1,1):Y.ekle(tup([[*T(s*.33,0,.66),.028],[*T(s*.50,0,.74),.026],[*T(s*.50,0,.90),.024],[*T(s*.36,0,.97),.022],[*T(s*.25,0,.94),.022]],None,14,8,lambda a,t:1+.14*np.sin(a*2+t*40)),SI,'Urna')
    # kırıktan dökülen kül + içerdeki kemikler
    A=Alan((-.1,-.4,.2),(.75,.7,1.35),.011);A.el(D-R@V(.06,-.06,0),(.15,.15,.15),k=.05)
    for i in range(16):t=g.uniform(0,1);A.el(D+V(.02+.07*t,0,-.05-.42*t)+g.normal(size=3)*.03,g.uniform(.02,.05),k=.05)
    Y.ekle(A.ag(.004,.012,16),KL,'Kül ve kemik');Y.ekle(birles([kemik(D+V(-.06,-.05,-.02),D+V(.10,-.10,.16),.016),kemik(D+V(-.02,.06,-.02),D+V(.13,.05,.10),.014),kemik(D+V(0,0,0),D+V(.17,-.02,.02),.012)]),KM,'Kül ve kemik')
    # gövde: ağızdan çıkan etli kök + kafatası yüz
    A=Alan((-.62,-1.15,-.02),(.62,.2,.95),.0075);A.boru([[0,.10,.66,.20],[0,-.16,.52,.19],[0,-.32,.47,.15],[0,-.42,.47,.10]],k=.06,n=4)
    for i in range(9):a=i*.7;A.boru([[np.cos(a)*.20,-.02,.60+np.sin(a)*.17],[np.cos(a+.3)*.17,-.22,.51+np.sin(a+.3)*.14],[np.cos(a+.6)*.09,-.40,.47+np.sin(a+.6)*.07]],[.022,.020,.012],k=.022,n=5)
    for s in(-1,1):
        for j in range(3):A.boru([[.13*s,-.04-.12*j,.46],[.24*s,-.02-.13*j,.53]],[.06,.045],k=.05)
    Y.ekle(A.ag(.004,.006,14),ET,'Gövde');S=Alan((-.30,-.85,.18),(.30,-.25,.85),.0048);dis=kafatasi(S,(0,-.52,.50),1.55,(24,0,0),.7)
    for s in(-1,1):S.boru([[.09*s,-.44,.60],[.12*s,-.52,.70],[.115*s,-.60,.76]],[.022,.015,.017],k=.02,n=4)
    Y.ekle(S.ag(.0022,.003,18),KM,'Kafa');Y.ekle(dis,KM,'Kafa');RR=don(24,0,0);Y.ekle(birles([kure(V(0,-.52,.50)+RR@V(.029*s,-.080,.004)*1.55,.021,14) for s in(-1,1)]+[kure((.115*s,-.605,.765),.024,14) for s in(-1,1)]),GZ,'Kafa');Y.isikla((0,-.72,.56),0x56E0D2,1.6)
    Y.ekle(birles([koni((s*(.05+.03*i),-.58-.02*i,.40-.01*i),(s*(.015+.02*i),-.70,.33),.014,8,(s*.05,-.03,-.02)) for s in(-1,1) for i in range(3)]),KM,'Kafa')
    # bacaklar: uyluk kemiği eklem eklem, ucu kaval sivrisi
    L=[]
    for s in(-1,1):
        for j,(y1,y2,x2,zk) in enumerate(((-.34,-.52,.74,.70),(-.02,.0,.90,.80),(.18,.48,.80,.74))):
            h=V(s*.22,-.04-.13*j,.53);d=V(s*x2*.62,y1*.9+.05*j,zk);e=V(s*x2*.92,y2*.95,.36);u=V(s*x2,y2*1.12,.0);L+=[kemik(h,d,.036),kemik(d,e,.031),koni(e+V(0,0,.03),u,.034,10,(s*.06,0,.02)),kure(e,.042,14)]
            for q in(d,e):L+=[koni(q,q+V(s*.03,.02,.085),.013,7)]
    Y.ekle(birles(L),KM,'Bacaklar');B=[]
    for s in(-1,1):
        for j,(y1,x2,zk) in enumerate(((-.34,.74,.70),(-.02,.90,.80),(.18,.80,.74))):d=V(s*x2*.62,y1*.9+.05*j,zk);B+=[halka(d,.038,.011,(j*30,70,20*s),18,7),halka(d+V(s*.015,0,-.02),.036,.010,(j*30,60,40*s),18,7)]
    Y.ekle(birles(B),BZ,'Bacaklar')
    # kıskaçlar: kaburga ve çene kemiğinden
    def kis(s,o,p):
        a,b=V(s*.17,-.36,.44),V(s*(.40+.06*o),-.52,.60+.05*o);L=[kemik(a,b,.036*o),kemik(b,p,.038*o),kure(b,.05*o,14)]
        y=birim(V(-s*.45,-1,-.12));u=birim(V(0,.1,1)-y*(y@V(0,.1,1)));A=Alan(p-.42*o,p+.42*o,.0075);A.el(p+y*.05*o,V(.055,.085,.075)*o,k=.03);A.boru([[*(p+y*.04*o+u*.03*o),.052*o],[*(p+y*.16*o+u*.10*o),.050*o],[*(p+y*.28*o+u*.085*o),.034*o],[*(p+y*.37*o+u*.015*o),.008]],k=.03,n=6);A.boru([[*(p+y*.03*o-u*.02*o),.040*o],[*(p+y*.14*o-u*.085*o),.038*o],[*(p+y*.25*o-u*.075*o),.026*o],[*(p+y*.33*o-u*.02*o),.006]],k=.02,n=6)
        for i in range(6):t=.12+.04*i;L+=[koni(p+y*t*o+u*(.062-.10*(t-.16)**2*8)*o,p+y*(t+.005)*o+u*.026*o,.0095*o,7),koni(p+y*(t-.02)*o-u*.050*o,p+y*(t-.015)*o-u*.018*o,.0085*o,7)]
        Y.ekle(birles(L),KM,'Kıskaçlar');Y.ekle(A.ag(.003,.006,16),KM,'Kıskaçlar')
    kis(-1,1.35,V(-.44,-.74,.44));kis(1,.95,V(.42,-.70,.36))
    Y.ekle(serit([T(-.30,-.20,.80),T(-.38,-.12,.62),T(-.42,.02,.52)+V(0,0,-.10),T(-.42,.06,.44)+V(0,0,-.34),T(-.40,.05,.42)+V(0,0,-.52)],[.05,.06,.075,.08],3,(0,1,.2)),BZ,'Urna',kal=.004)
    Y.ekle(zincir([T(.22,-.05,.88),T(.33,-.12,.80)+V(0,0,-.12),T(.36,-.1,.70)+V(0,0,-.30)],.024,.006),PR,'Urna')
    Y.ic='kemik';Y.oz=800;Y.zayif=['Küpün kırık yanı: kül oradan boşalınca kabuğuna çekilemez'];Y.kam=dict(aci=-34,yuk=13);Y.kem=[('gövde',[(0,.45,.85),(0,.05,.62),(0,-.30,.47),(0,-.55,.50)])]+[('bacak',[(s*.22,-.04-.13*j,.53),(s*x*.62,y1*.9+.05*j,zk),(s*x*.92,y2*.95,.36),(s*x,y2*1.12,0)]) for s in(-1,1) for j,(y1,y2,x,zk) in enumerate(((-.34,-.52,.74,.70),(-.02,.0,.90,.80),(.18,.48,.80,.74)))]+[('kıskaç',[(-.17,-.36,.44),(-.48,-.52,.67),(-.44,-.74,.44),(-.25,-1.1,.4)]),('kıskaç',[(.17,-.36,.44),(.46,-.52,.65),(.42,-.70,.36),(.28,-.98,.33)])]
    Y.ayr=[((0,-.55,.52),1.9,-22,8),((.05,.12,.86),2.7,38,24),((-.38,-.85,.46),1.9,-48,12)];return Y
def c03():
    Y=Yaratik();g=rs(4);ET=mlz('et','et',0x7C7870,0x35302F,0xB4AC9E);TH=mlz('th','kabuk',0x3E2A1E,0x1E1410,0x6E5038,bump=1.,cat=.3,ruf=.75);DM=mlz('dm','pas',0x4A4038,0x2A1C16,0x7E6650);KF=mlz('kf','bez',0x8E8270,0x54483C,0xB8AC94);BZ=mlz('bz','bez',0x3A2A26,0x1C1413,0x5E4840);TR=mlz('tr','kemik',0x3E3228,0x201814,0x6E5E4A);PR=mlz('pr','pirinc',0x8C734B,0x54401F,0xB89B6A);KN=mlz('kn','et',0x5E3630,0x2E1817,0x9A7462);ST=mlz('st','deri',0x33231B,0x1A120E,0x6A4A34)
    A=Alan((-.85,-.85,-.02),(.85,.42,2.32),.0085);om=V(.25,-.02,1.86)
    govde(A,(0,.04,1.13),(0,-.02,1.58),(0,-.08,1.90),om,1.12,.85,11)
    for i in range(12):A.el((0,.13-.03*abs(i-6)/6,1.15+.065*i),(.018,.030,.018),k=.02)
    A.boru([[0,-.06,1.88,.062],[0,-.16,1.97,.052],[0,-.24,2.00,.06]],k=.05);A.el((0,-.30,2.03),(.095,.115,.125),(20,0,0),.04);A.el((0,-.36,1.95),(.06,.06,.06),k=.04)
    H=(-.60,-.50,1.20);H2=(.52,-.62,1.05);T=[]
    # üst kollar tabutu tutar; alt kollar çekiç ve çivi
    uzuv(A,om+V(.02,0,0),(.52,.02,2.08),(.37,.20,2.26),.066,kas=.5,ay=True)
    for s in(-1,1):T.append(el(A,(.37*s,.20,2.26),(-s*.30,.90,.12),1.2,rot=0))
    uzuv(A,(-.22,-.02,1.62),(-.50,.02,1.34),H,.062,kas=.6);uzuv(A,(.22,-.02,1.62),(.48,-.06,1.30),H2,.062,kas=.6);T+=[el(A,H,(-.05,-1,-.05),1.3,rot=90,ac=.6),el(A,H2,(-.05,-1,-.1),1.3,rot=90,ac=.6)]
    for s,k,a in((-1,(-.20,-.22,.60),(-.19,.02,.11)),(1,(.21,-.12,.58),(.25,.16,.11))):uzuv(A,(.115*s,.04,1.08),k,a,.092,kas=.45,ters=-1);T.append(ayak(A,a,(.12*s,-1,0),1.25,pence=.6))
    Y.ekle(A.ag(.004,.006,12),ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    # kefen baş: sarılı, ağız yırtığı
    K=Alan((-.2,-.55,1.78),(.2,-.02,2.24),.005);K.el((0,-.30,2.03),(.105,.125,.135),(20,0,0),.03);K.el((0,-.37,1.945),(.066,.066,.066),k=.03)
    for i in range(13):
        z=1.90+i*.024;t=(i-6)/7;w=.116*np.sqrt(max(.05,1-t*t*.72));K.boru([[np.cos(a)*w,-.30-.018*i*.3+np.sin(a)*w*1.12,z+.05*np.sin(a+i*.9)*.6] for a in np.linspace(0,6.28,22)],.0085,k=.007)
    for s in(-1,1):K.el((.042*s,-.425,2.045),(.024,.03,.013),(0,18*s,0),.012,'-')
    K.boru([[-.045,-.43,1.955],[0,-.455,1.94],[.045,-.43,1.955]],.016,k=.01,op='-',n=4);Y.ekle(K.ag(.0015,.002,30),KF,'Kefen');Y.ekle(birles([koni((x,-.425+abs(x)*.4,1.965),(x,-.442+abs(x)*.4,1.936),.0055,6) for x in np.linspace(-.036,.036,7)]),TR,'Beden')
    for s,yy in((-1,.0),(1,.02)):Y.ekle(serit([(.05*s,-.22,1.93),(.10*s,-.20,1.80),(.13*s,-.24,1.62),(.12*s,-.28,1.40)],[.03,.045,.05],7+s,(1,0,0),.02),KF,'Kefen',kal=.003)
    # tabut: altı kenarlı, dövme demirli, kapağı aralık; içinden eller
    C=V(0,.36,1.62);RT=don(-9,0,4);q=[(-.17,-.95),(.17,-.95),(.335,.42),(.20,.82),(-.20,.82),(-.335,.42)]
    def kap(o,y0,y1):v=np.array([[x*o,y0,z*(1+(o-1)*.45)] for x,z in q]+[[x*o,y1,z*(1+(o-1)*.45)] for x,z in q]);return v@RT.T+C,[tuple(range(6)),tuple(range(11,5,-1))]+[(i,i+6,(i+1)%6+6,(i+1)%6) for i in range(6)]
    def tahta(y0,y1,o=1.):
        L=[]
        for i in range(6):
            a,b=V(q[i][0]*o,0,q[i][1]),V(q[(i+1)%6][0]*o,0,q[(i+1)%6][1]);d=birim(b-a);n_=2 if i in(1,5) else 1;w=(y1-y0)/3
            for j in range(3):m=(a+b)/2;ln=np.linalg.norm(b-a)/2+.012;L.append((lambda v,f:(v@RT.T+C,f))(*cubuk((m[0],y0+w*(j+.5),m[2]),(ln,w*.47,.013+g.uniform(0,.004)),np.column_stack([d,[0,1,0],np.cross(d,[0,1.,0])]))))
        return birles(L)
    h=Y.ekle(tahta(-.15,.15),TH,'Tabut',False);h2=Y.ekle(kap(.97,-.155,-.13),TH,'Tabut',False);KP=[]
    kr=don(0,0,9)@don(0,5,0);ko=V(.05,.20,.02)
    for i in range(5):   # kapak tahtaları
        x0=-.30+.12*i;pts=[(x,z) for x in(x0+.004,x0+.116) for z in(0,1)]
        def zz(x):x=abs(x);return (-.97,.84-.0*x) if x<.18 else (-.97+(x-.18)/.165*1.37,.84-(x-.20)/.135*.40 if x>.2 else .84)
        a,b=zz(x0+.004),zz(x0+.116);v=np.array([[x0+.004,y,a[0]] for y in(0,.026)]+[[x0+.116,y,b[0]] for y in(0,.026)]+[[x0+.116,y,b[1]] for y in(0,.026)]+[[x0+.004,y,a[1]] for y in(0,.026)]);v=(v@kr.T+ko)@RT.T+C;KP.append((v,[(0,2,4,6),(7,5,3,1),(0,1,3,2),(2,3,5,4),(4,5,7,6),(6,7,1,0)]))
    h3=Y.ekle(birles(KP),TH,'Tabut',False)
    for q_ in(h,h2,h3):x=q_.modifiers.new('b','BEVEL');x.width=.005;x.segments=2
    P_=lambda x,y,z:(kr@V(x,y,z)+ko)@RT.T+C;D=[]
    for z in(-.55,.02,.52):w=.335-.12*abs(z-.42) if z<.42 else .30;D+=[(lambda m:(m[0],m[1]))((cubuk((0,.036,z),(w*.94,.007,.026))[0]@kr.T+ko)@RT.T+C) if False else ((cubuk((0,.036,z),(w*.94,.007,.026))[0]@kr.T+ko)@RT.T+C,cubuk((0,0,0),(1,1,1))[1])]
    D+=[((cubuk((0,.034,-.05),(.024,.006,.80))[0]@kr.T+ko)@RT.T+C,cubuk((0,0,0),(1,1,1))[1])];Y.ekle(birles(D),DM,'Demir')
    Y.ekle(birles([kure(P_(x,.045,z),.013,10) for z in(-.55,.02,.52) for x in np.linspace(-.24,.24,6)]+[kure(P_(0,.045,z),.012,10) for z in np.linspace(-.8,.7,8)]),DM,'Demir');hc=[halka(P_(0,.055,.27),.085,.011,(90,0,4),40,9)]+[torna([(0,0),(.020,.0),(.016,.012),(0,.018)],14,P_(0,.05,.27),don(-90,0,0))];Y.ekle(birles(hc),PR,'Demir')
    A=Alan((-.6,.1,1.2),(.62,.95,2.5),.008);T=[]
    for p,q_,d in(((.20,.45,2.00),(.42,.50,2.02),(.8,-.1,-.6)),((.18,.47,1.62),(.41,.52,1.56),(.7,.0,-.7)),((-.12,.48,2.30),(-.16,.52,2.47),(-.3,.5,.7))):A.boru([[*p,.034],[*q_,.028]],k=.02);T.append(el(A,q_,d,1.0,rot=30))
    Y.ekle(A.ag(.003,.004,14),KN,'Tabuttaki eller');Y.ekle(birles(T),TR,'Tabuttaki eller')
    for s in(-1,1):   # askılar ve zincir
        Y.ekle(serit([(.17*s,.22,2.02),(.20*s,.02,1.99),(.175*s,-.165,1.80),(.19*s,-.15,1.50),(.24*s,.05,1.28),(.22*s,.22,1.22)],.030,4,(1,0,0),.0,False,6),ST,'Askı',kal=.012);Y.ekle(birles([halka((.18*s,-.178,1.70),.032,.006,(80,0,0),24,8)]+[kure((.185*s,-.168,1.62-.05*i),.007,8) for i in range(4)]),PR,'Askı')
    Y.ekle(zincir([(-.34,.30,1.52),(-.26,-.02,1.40),(0,-.18,1.34),(.26,-.02,1.40),(.34,.30,1.52)],.030,.0075),DM,'Demir')
    # çekiç ve çiviler
    a,b=V(-.63,-.64,.92),V(-.60,-.64,1.62);Y.ekle(tup([[*(a),.021],[*((a+b)/2),.018],[*b,.021]],None,12,5,lambda t,u:1+.06*np.sin(t*3+u*20)),TH,'Çekiç ve çivi');Y.ekle(birles([torna([(0,-.13),(.052,-.13),(.060,-.115),(.056,-.05),(.044,-.03),(.044,.03),(.056,.05),(.060,.115),(.052,.13),(0,.13)],8,b+V(0,0,.0),(90,0,0)),halka(b+V(0,0,-.05),.026,.008),halka(b+V(0,0,.05),.026,.008)]),DM,'Çekiç ve çivi',False)
    def civi(p,d,L,r):d=birim(V(*d));u=birim(np.cross(d,[.2,1,.1]));M=np.column_stack([u,np.cross(d,u),d]);m=torna([(0,.0),(r*2.4,.0),(r*2.1,r*.9),(r,r*1.1),(r*.85,L*.7),(.001,L)],4,(0,0,0));return m[0]@M.T+V(*p),m[1]
    Y.ekle(birles([civi((.47+.028*i,-.76+.01*i,1.20),(.12*(i-1),-.1,-1),.40,.014) for i in range(3)]+[civi((s*.30+.02,-.02,1.985),(-s*.4,.15,-1),.20,.013) for s in(-1,1)]+[civi((.16,-.13,1.86),(-.1,.6,-1),.17,.012),civi((-.10,.10,1.99),(.1,-.3,-1),.16,.012)]),DM,'Çekiç ve çivi',False)
    Y.ekle(etek((0,.03),.150,.26,1.16,.42,10,.14,toh=8,on=.85,taban=.62,oy=.34,nu=170),BZ,'Peştamal',kal=.005);Y.ekle(serit([(0,-.115,1.17),(0,-.20,.95),(.01,-.21,.70),(.0,-.19,.40)],[.075,.09,.10,.085],11,(1,0,0)),KF,'Peştamal',kal=.005)
    Y.ekle(tup([[np.cos(a)*.165,.03+np.sin(a)*.130,1.165,.017] for a in np.linspace(0,6.2832,30)],None,9,2,lambda a,t:1+.2*np.sin(a*2+t*150)),ST,'Peştamal')
    Y.zayif=['Askı tokaları: ikisi de kırılınca tabut arkaya düşer'];Y.kes={'tabut':[(0,.0)]};Y.yogun={'tabut':.35};Y.kam=dict(aci=-30,yuk=3);Y.kem=[('omurga',[(0,.04,1.13),(0,0,1.45),(0,-.04,1.80),(0,-.14,1.95),(0,-.32,2.04)])]+[('üst kol',[(s*.27,-.02,1.86),(s*.52,.02,2.08),(s*.37,.20,2.26),(s*.32,.32,2.28)]) for s in(-1,1)]+[('alt kol',[(-.22,-.02,1.62),(-.50,.02,1.34),H,(-.60,-.63,1.19)]),('alt kol',[(.22,-.02,1.62),(.48,-.06,1.30),H2,(.51,-.75,1.03)]),('bacak',[(-.115,.04,1.08),(-.20,-.22,.60),(-.19,.02,.11),(-.2,-.2,.02)]),('bacak',[(.115,.04,1.08),(.21,-.12,.58),(.25,.16,.11),(.27,-.05,.02)]),('tabut',[(0,.25,.9),(0,.36,1.62),(0,.46,2.4)])]
    Y.ayr=[((0,-.34,2.0),1.75,-26,4),((.1,.5,1.95),3.2,150,14),((-.55,-.6,1.35),2.4,-38,8)];return Y
def c04():
    Y=Yaratik();g=rs(5);ET=mlz('et','et',0x3E5450,0x1C2A2B,0x7E9284,ruf=.34,cat=.1,sss=.12);AG=mlz('ag','et',0x6E3B3C,0x331719,0xA0605A,ruf=.25,cat=.1);DS=mlz('ds','kemik',0xC2B898,0x7E7050,0xE0D8C0,ruf=.35);DM=mlz('dm','pas',0x4A4640,0x2A201A,0x6E8078);PR=mlz('pr','pirinc',0x7E6E4E,0x3E4A40,0xA89468);AL=mlz('al','',0,parla=0x62E6D6,guc=26);CM=mlz('cm','cam',0xB8E8E0,0x7FC9C0,0xE0F4F0);YZ=mlz('yz','jel',0x4E6E68,0x2A4442,0x8AA89A,gec=.25,cat=0);GZ=mlz('gz','et',0x8E957C,0x4E5A4E,0xB4BCA0,ruf=.12,bump=.1,cat=0,kenar=0);GS=mlz('gs','et',0x0A0C0C,ruf=.1,bump=0,cat=0,kenar=0);MD=mlz('md','kabukdeniz',0x8A8676,0x4E4C44,0xC4BEA8);IP=mlz('ip','bez',0x4E4634,0x2A251C,0x7A6E52)
    A=Alan((-.86,-1.0,-.02),(.86,.95,1.75),.0095);c=V(0,.05,.92)
    A.el(c,(.56,.60,.50),k=.05);A.el(c+V(0,.35,.05),(.38,.45,.36),k=.12);A.el(c+V(0,-.36,-.20),(.50,.34,.26),k=.10);A.el(c+V(0,-.28,.28),(.42,.34,.22),k=.10);A.boru([[0,.55,.92,.24],[0,.78,.96,.12],[0,.90,1.02,.06]],k=.08)
    for s in(-1,1):A.el(c+V(.33*s,-.36,.30),(.125,.13,.12),k=.05);A.boru([c+V(.20*s,-.55,.36),c+V(.34*s,-.50,.44),c+V(.47*s,-.34,.38)],.030,k=.04,n=4);A.boru([c+V(.48*s,-.40,-.02),c+V(.56*s,-.18,.05),c+V(.50*s,.05,.12)],[.04,.05,.03],k=.05,n=4)
    A.boru([c+V(-.50,-.42,-.10),c+V(-.36,-.66,-.32),c+V(0,-.76,-.38),c+V(.36,-.66,-.32),c+V(.50,-.42,-.10)],[.06,.075,.08,.075,.06],k=.05,n=5);A.boru([c+V(-.47,-.44,.06),c+V(-.30,-.60,.17),c+V(0,-.66,.20),c+V(.30,-.60,.17),c+V(.47,-.44,.06)],[.05,.05,.055,.05,.05],k=.05,n=5)
    A.el(c+V(0,-.52,-.09),(.43,.44,.20),k=.05,op='-');A.el(c+V(0,-.30,-.10),(.32,.40,.16),k=.05,op='-')
    for s in(-1,1):A.el(c+V(.345*s,-.45,.315),(.070,.070,.062),k=.012,op='-')
    for i in range(6):   # solungaç yarıkları
        for s in(-1,1):A.boru([c+V(s*.60,.06+.05*i,.18-.01*i),c+V(s*.66,.10+.05*i,-.02),c+V(s*.55,.08+.05*i,-.24)],.010,k=.022,op='-',n=4)
    T=[]
    for s in(-1,1):   # çarpık insan bacağı, küçük kollar
        kn=V(s*.52,-.14+.05*s,.46);an=V(s*.40,-.02+.10*s,.12);uzuv(A,(s*.30,.10,.60),kn,an,.125,kas=.9,ters=-1);T.append(ayak(A,an,(s*.35,-1,0),1.55,parmak=4,pence=1.))
        e=V(s*.80,-.10,.72);h=V(s*.72,-.46,.62);uzuv(A,(s*.50,-.02,.88),e,h,.062,kas=.5);T.append(el(A,h,(-s*.10,-1,-.35),1.35,rot=30*s,ac=1.5))
    A.boru([[0,-.30,1.38,.075],[0,-.42,1.50,.045],[0,-.45,1.60,.035]],k=.06,n=3)
    m=A.ag(.006,.012,7);Y.ekle(m,ET,'Beden');Y.ekle(birles(T),DS,'Dişler ve tırnaklar')
    I=Alan((-.5,-.75,.5),(.5,.3,1.2),.012);I.el(c+V(0,-.18,-.12),(.42,.42,.26),k=.02);I.el(c+V(0,-.30,-.09),(.39,.42,.19),k=.03,op='-');I.boru([c+V(0,.0,-.24),c+V(.02,-.30,-.24),c+V(-.03,-.52,-.20),c+V(.03,-.70,-.22)],[.12,.12,.10,.03],k=.04,n=5)
    for i in range(7):I.boru([c+V(-.3,-.05-.07*i,.06),c+V(0,-.05-.07*i,.095),c+V(.3,-.05-.07*i,.06)],.013,k=.02,n=4)
    Y.ekle(I.ag(.004,.006,14),AG,'Ağız içi');L=[]
    for i in range(15):   # iğne dişler
        t=(i-7)/7;x=.45*np.sin(t*1.42);y=-.40-.33*np.cos(t*1.42);h=(.25-.09*abs(t))*g.uniform(.62,1.12);b=c+V(x*.97,y,-.315+.17*t*t);L.append(koni(b,b+V(g.uniform(-.03,.03),-.02,h),.021,8,(0,-.045,0)))
        if i%2==0:b=c+V(x*.90,y+.10,.135-.10*t*t);L.append(koni(b,b+V(g.uniform(-.02,.02),.01,-h*.85),.018,8,(0,-.035,0)))
        b=c+V(x*.88,y+.06,-.30+.17*t*t);L.append(koni(b,b+V(0,.0,h*.4),.012,7,(0,-.02,0)))
    Y.ekle(birles(L),DS,'Dişler ve tırnaklar');Y.ekle(birles([kure(c+V(.345*s,-.450,.312),.064,28) for s in(-1,1)]),GZ,'Gözler');Y.ekle(birles([kure(c+V(.352*s,-.502,.312),(.0085,.014,.030),18) for s in(-1,1)]),GS,'Gözler')
    # sırt yüzgeci: diken + zar
    D=[];Z=[];pts=[]
    for i in range(9):
        t=i/8;b=V(0,-.18+.98*t,1.40-.04*t-.42*max(0,t-.45)**1.2);h=(.34*np.sin(np.pi*(.18+.72*t))+.03);u=b+V(0,.16+.10*t,h);D.append(koni(b-V(0,0,.05),u,.018,8,(0,-.03,.02)));pts.append((b-V(0,0,.04),u))
    def zar(P):
        def fn(u,v):i=u*(len(P)-1);a=np.floor(i).astype(int).clip(0,len(P)-2);f=(i-a)[...,None];B=np.array([p for p,_ in P]);U=np.array([q for _,q in P]);sag=1-.42*np.sin(np.pi*f);return (B[a]*(1-f)+B[a+1]*f)*(1-v[...,None]*.93*sag)+(U[a]*(1-f)+U[a+1]*f)*v[...,None]*.93*sag+V(1,0,0)*(.02*np.sin(u*30+v*5))[...,None]
        return yuz(fn,90,16,lambda u,v:v>.55 and float(gur(V(u*14,v*7,2.)[None],1,2)[0])>.32)
    Y.ekle(zar(pts),YZ,'Yüzgeçler',kal=.006);p2=[]
    for i in range(7):
        a=np.radians(-62+20*i);b=V(0,.88,1.01);u=b+V(0,np.cos(a)*.32,np.sin(a)*.36+.02);D.append(koni(b,u,.014,8));p2.append((b+V(0,.02,0),u))
    Y.ekle(zar(p2),YZ,'Yüzgeçler',kal=.006)
    for s in(-1,1):
        p3=[]
        for i in range(6):a=np.radians(-50+22*i);b=c+V(.55*s,.16,.0);u=b+V(s*.26*np.cos(a),.22,.28*np.sin(a));D.append(koni(b,u,.012,7));p3.append((b,u))
        Y.ekle(zar(p3),YZ,'Yüzgeçler',kal=.005)
    Y.ekle(birles(D),DS,'Yüzgeçler')
    # fener sapı + dövme fener
    sp=[[0,-.45,1.58,.034],[.02,-.52,1.80,.028],[.03,-.72,1.98,.023],[.02,-.98,1.97,.018],[.0,-1.10,1.86,.014]];Y.ekle(tup(sp,None,12,9,lambda a,t:1+.16*np.sin(t*70)),ET,'Fener');F=V(0,-1.105,1.56);Y.ekle(zincir([(0,-1.10,1.87),(0,-1.105,1.79),(0,-1.105,1.73)],.018,.005),DM,'Fener');q=[halka(F+V(0,0,.165),.022,.006,(90,0,0),20,8),torna([(0,.150),(.03,.148),(.055,.118),(.108,.090),(.112,.082),(.0,.082)],6,F),torna([(0,-.125),(.05,-.125),(.105,-.110),(.112,-.098),(.10,-.088),(0,-.088)],6,F)]+[tup([[np.cos(a)*.092,F[1]+np.sin(a)*.092,F[2]+z,.007] for z in(-.09,.085)],None,8,0) for a in np.arange(6)*np.pi/3]+[halka(F+V(0,0,z),.094,.005,(0,0,0),6,7) for z in(-.03,.03)]
    Y.ekle(birles(q),DM,'Fener',False);Y.ekle(birles([alev(F+V(0,0,-.08),2.4),kure(F+V(0,0,-.02),.022,12)]),AL,'Fener');Y.ekle(torna([(.080,-.085),(.080,.08)],6,F),CM,'Fener',False);Y.isikla(F+V(0,0,-.02),0x62E6D6,34,.05)
    P,N=yuzeyden(m,64,3,lambda c_,n:(c_[:,2]>1.0)&(n[:,2]>.35)&(c_[:,1]>-.35)&(np.abs(c_[:,0])>.10));Y.ekle(midye(P,N,.019,1),MD,'Midyeler');P,N=yuzeyden(m,30,8,lambda c_,n:(np.abs(c_[:,0])>.38)&(c_[:,2]>.75)&(c_[:,1]>.0));Y.ekle(midye(P,N,.022,2),MD,'Midyeler')
    Y.ekle(birles([tup([[*(c+V(.30,-.70,-.33)),.010],[*(c+V(.36,-.74,-.44)),.010],[*(c+V(.34,-.72,-.66)),.009]],None,8,6),halka(c+V(.30,-.70,-.30),.045,.009,(70,20,0))]),IP,'Fener');Y.ekle(birles([tup([[*(c+V(.34,-.72,-.62)),.011],[*(c+V(.34,-.72,-.76)),.011],[*(c+V(.28,-.72,-.83)),.012],[*(c+V(.22,-.72,-.78)),.010],[*(c+V(.21,-.72,-.72)),.002]],None,10,6)]),DM,'Fener')
    Y.zayif=['Ağzının içi: yutmaya açtığı anda iki kat hasar'];Y.kes={'omurga':[(2,.3)],'çene':[(1,.0)],'fener sapı':[(1,.4)]};Y.kam=dict(aci=-30,yuk=6,dz=-.03);Y.kem=[('omurga',[(0,-.2,1.0),(0,.2,.98),(0,.6,.95),(0,.9,1.02)]),('çene',[(0,.05,.72),(0,-.4,.58),(0,-.72,.55)]),('fener sapı',[tuple(x[:3]) for x in sp]+[(0,-1.105,1.56)])]+[('bacak',[(s*.30,.10,.60),(s*.52,-.14+.05*s,.46),(s*.40,-.02+.1*s,.12),(s*.48,-.2,.03)]) for s in(-1,1)]+[('kol',[(s*.50,-.02,.88),(s*.80,-.10,.72),(s*.72,-.46,.62),(s*.7,-.6,.57)]) for s in(-1,1)]
    Y.ayr=[((0,-1.08,1.62),2.0,-34,4),((.05,-.55,.92),3.2,18,2),((.1,.3,1.35),3.6,140,28)];return Y
def tarak(n=15,R=.4,ac=62):
    """Tarak kabuğu ağı: kök (0,0,0), yelpaze +z, dışı -y."""
    def fn(u,v):
        a=np.radians((u-.5)*2*ac);k=np.cos((u*n)*2*np.pi);r=R*v*(1-.10*np.abs(u-.5)**2*4)*(1+.018*k*v);bom=np.sin(np.pi*np.clip(v*.82+.06,0,1))*.42*R;d=bom*np.cos(a*.9)+.030*R*k*v*(.4+v)+.012*R*np.sin(v*38);return np.stack([np.sin(a)*r,-d,np.cos(a)*r],-1)
    return yuz(fn,n*9,44,lambda u,v:v>.93 and float(gur(V(u*16,0,3.)[None],1,2)[0])>.16)
def c05():
    Y=Yaratik();g=rs(6);ET=mlz('et','et',0x55655E,0x26322F,0x8C9A88,ruf=.4,cat=.15);KB=mlz('kb','kabukdeniz',0x9A8468,0x5A4238,0xD0C0A0);KB2=mlz('kb2','kabukdeniz',0x6E4A44,0x38211F,0xB08A74);SD=mlz('sd','kabukdeniz',0xB8B4A8,0x8A9A98,0xD8D4CC,ruf=.2,bump=.15,cat=0);DM=mlz('dm','pas',0x3E4644,0x231E1A,0x6A8C84);YS=mlz('ys','bez',0x2E3E30,0x141E18,0x5A6E4A,ruf=.5);TR=mlz('tr','kemik',0x9A927A,0x4E4A3E,0xC8C0A8);GZ=mlz('gz','',0,parla=0x5CE4D4,guc=5);AN=mlz('an','et',0x9A4A48,0x5A2428,0xD08A78,ruf=.3,cat=0,sss=.3);IP=mlz('ip','bez',0x4E4634,0x2A251C,0x7A6E52)
    A=Alan((-1.0,-.75,-.02),(1.0,.55,2.05),.009);om=V(.33,.0,1.62);govde(A,(0,.05,.98),(0,.02,1.38),(0,-.06,1.68),om,1.35,.35,8);T=[]
    LK=[(-1,(-.30,-.20,.54),(-.30,.05,.13)),(1,(.31,-.10,.53),(.36,.20,.13))]
    for s,k,a in LK:uzuv(A,(.16*s,.05,.92),k,a,.135,kas=.75,ters=-1);T.append(ayak(A,a,(.2*s,-1,0),1.6,parmak=3,pence=1.2))
    E1,E2=((-.66,-.02,1.38),(-.50,-.44,1.24)),((.70,.06,1.36),(.72,-.30,1.12))
    for s,(e,h) in((-1,E1),(1,E2)):uzuv(A,(om[0]*s,0,1.62),e,h,.115,kas=.8)
    A.boru([[0,-.05,1.66,.10],[0,-.14,1.80,.10]],k=.06);m=A.ag(.005,.009,9);Y.ekle(m,ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    # kalkan-kabuklar
    v,f=tarak(15,.74,64);a=don(8,0,-22)
    KS=lambda R,yer,o:((v*o)@R.T+V(*yer),f);R1=don(-6,8,-18);R2=don(4,-14,34)
    p1,p2=V(-.52,-.60,.62),V(.82,-.40,.62)
    Y.ekle(KS(R1,p1,1.22),KB,'Kalkan kabukları',kal=.030);Y.ekle(KS(R2,p2,.98),KB2,'Kalkan kabukları',kal=.026)
    for R,p,o in((R1,p1,1.22),(R2,p2,.98)):q=[kure(p+R@V(0,-.02,.01)*o,(.10*o,.06*o,.07*o),18),kure(p+R@V(.08,-.01,.03)*o,(.07*o,.04*o,.04*o),14),kure(p+R@V(-.08,-.01,.03)*o,(.07*o,.04*o,.04*o),14)];Y.ekle(birles(q),KB,'Kalkan kabukları');M=(KS(R,p,o)[0]);F=np.array([(q_[0],q_[1],q_[2]) for q_ in f]);P,N=yuzeyden((M,F),20,int(o*50));nn=R@V(0,-1,0);N=np.where((N@nn)[:,None]<0,-N,N);Y.ekle(midye(P+N*.016,N,.023,int(o*9)),TR,'Midyeler')
    # gövde plakaları: üst üste binen küçük taraklar
    kv,kf=tarak(9,.30,58);L=[]
    for i,(x,y,z,o,rx,ry,rz) in enumerate([(-.40,.0,1.66,1.05,-60,-28,-78),(.40,.02,1.66,1.05,-60,28,78),(-.34,-.05,1.56,1.0,-32,-20,-72),(.35,-.03,1.56,1.0,-32,20,72),(0,-.17,1.24,.98,180,0,0),(-.13,-.155,1.40,.80,185,8,-12),(.13,-.155,1.40,.80,185,-8,12),(-.20,-.09,1.02,.88,180,6,-38),(.20,-.09,1.02,.88,180,-6,38),(0,-.13,.98,.80,182,0,0),(0,.24,1.72,1.35,180,0,180),(0,.25,1.42,1.2,180,0,180),(0,.22,1.14,1.05,180,0,180),(-.31,-.30,.62,.60,180,0,-14),(.32,-.21,.62,.60,180,0,14)]):
        w=kv.copy()
        if abs(rx)>170:w=w*V(1,1,-1)
        rr=don(rx-180 if abs(rx)>170 else rx,ry,rz);L.append(((w*o)@rr.T+V(x,y,z),kf))
    Y.ekle(birles(L[::2]),KB2,'Zırh kabukları',kal=.014);Y.ekle(birles(L[1::2]),KB,'Zırh kabukları',kal=.014)
    # baş: sarmal deniz kabuğu miğfer
    c=V(0,-.16,1.90);S=[];n=150;th=np.linspace(0,2*np.pi*3.6,n);rr=np.exp(-th*.135)
    P=np.column_stack([np.cos(th)*rr*.155,np.sin(th)*rr*.150+.06,.02+.36*(1-rr)]);P=P@don(-34,0,0).T+c+V(0,.02,.02);W=rr*.105;S=tup(np.column_stack([P,W]),None,28,0,lambda a,t:1+.05*np.sin(a*9)+.05*np.sin(t*230));Y.ekle(S,KB,'Miğfer kabuk')
    s_=[]
    for i in range(0,95,9):d=birim(P[i]-(c+V(0,.06,.1)));s_.append(koni(P[i]+d*W[i]*.8,P[i]+d*(W[i]+.085*rr[i]+.02)+V(0,0,.02),.020*rr[i]+.004,8))
    Y.ekle(birles(s_),KB2,'Miğfer kabuk');H=Alan((-.2,-.45,1.62),(.2,.1,2.05),.0052);H.el(c+V(0,-.02,-.05),(.092,.10,.105),k=.02);H.el(c+V(0,-.07,-.12),(.066,.07,.06),k=.04)
    for s in(-1,1):H.el(c+V(.038*s,-.115,-.025),(.026,.03,.020),k=.010,op='-');H.boru([c+V(.008*s,-.125,.005),c+V(.045*s,-.118,.012),c+V(.085*s,-.07,-.01)],.012,k=.014)
    for i in range(9):x=(i-4)*.017;H.boru([c+V(x,-.125+abs(x)*.4,-.10),c+V(x*1.25,-.145+abs(x)*.3,-.17),c+V(x*1.5,-.12+abs(x)*.3,-.235-.02*(i%2))],[.012,.010,.004],k=.010,n=4)
    Y.ekle(H.ag(.002,.003,18),ET,'Beden');Y.ekle(birles([kure(c+V(.038*s,-.100,-.025),.0145,12) for s in(-1,1)]),GZ,'Gözler');Y.isikla(c+V(0,-.24,-.02),0x5CE4D4,.9)
    # deniz şakayıkları, yosun, zıpkın
    for p,o in(((-.30,.10,1.80),1.),((.36,.14,1.80),.8),((.12,.26,1.50),.8),((-.22,.24,1.20),.7)):
        p=V(*p);d=birim(p-V(0,.0,1.4)+V(0,.0,.2));L=[torna(np.array([[.05,-.05],[.048,.02],[.055,.045],[.03,.050],[.0,.04]])*o,16,p)]
        for i in range(26):a=i*2.4;q=.045*np.sqrt(i/26);b=p+V(np.cos(a)*q,np.sin(a)*q,.045)*o;L.append(tup([[*b,.0075*o],[*(b+V(np.cos(a)*.035,np.sin(a)*.035,.045)*o),.007*o],[*(b+V(np.cos(a)*.065,np.sin(a)*.065,.065+.02*np.sin(i))*o),.004*o]],None,6,4))
        Y.ekle(birles(L),AN,'Şakayık ve yosun')
    L=[]
    for i in range(30):
        a=g.uniform(0,6.28);x,y=np.cos(a)*.20,.05+np.sin(a)*.15;z=1.0+g.uniform(-.04,.05);h=g.uniform(.2,.55);L.append(serit([(x,y,z),(x*1.15,y*1.15-.01,z-h*.4),(x*1.2,y*1.2,z-h)],[.012,.018,.010],i,(-np.sin(a),np.cos(a),0),.012,False,4,14))
    Y.ekle(birles(L),YS,'Şakayık ve yosun',kal=.003);b=V(.25,.22,1.15);u=V(.42,.42,2.35);Y.ekle(tup([[*b,.016],[*u,.015]],None,10,4),IP,'Zıpkın');d=birim(u-b);Y.ekle(birles([torna([(.024,-.05),(.020,.02),(.012,.05)],10,u),koni(u,u+d*.26,.016,8)]+[koni(u+d*(.12+.05*i),u+d*(.05+.05*i)+V(s*.055,0,0),.009,6) for i in range(2) for s in(-1,1)]),DM,'Zıpkın');Y.ekle(tup([[.33,-.12,1.78,.014],[.05,-.21,1.52,.014],[-.24,-.12,1.16,.014],[-.18,.18,1.10,.014],[.1,.26,1.35,.014],[.33,.14,1.74,.014]],None,8,9,lambda a,t:1+.2*np.sin(a*2+t*260)),IP,'Zıpkın')
    P,N=yuzeyden(m,60,4,lambda q,n:(q[:,2]>.3)&(n[:,1]<.4)&(np.abs(q[:,0])>.16));Y.ekle(midye(P,N,.017,5),TR,'Midyeler')
    Y.zayif=['Miğfer kabuğunun ağzı: arkadan vurulunca çatlar'];Y.kam=dict(aci=-24,yuk=4);Y.kem=[('omurga',[(0,.05,.98),(0,.03,1.38),(0,-.05,1.68),(0,-.16,1.88)])]+[('kol+kalkan',[(-.33,0,1.62),*E1,(-.55,-.72,1.1)]),('kol+kalkan',[(.33,0,1.62),*E2,(.80,-.50,1.0)])]+[('bacak',[(.16*s,.05,.92),k,a,(a[0]*1.1,a[1]-.25,.03)]) for s,k,a in LK]
    Y.ayr=[((0,-.2,1.95),2.1,-20,4),((-.5,-.75,1.05),3.0,-34,4),((0,.25,1.55),3.3,160,14)];return Y
def c06():
    Y=Yaratik();g=rs(8);JL=mlz('jl','jel',0x5A9A94,0x2E6462,0xB0D8CC,gec=.60,isi=(0x2C8F88,.10));KM=mlz('km','kemik',0xB8B09A,0x5E5A4E,0xD8D2BE);PR=mlz('pr','pirinc',0x8C7A52,0x3E4A3C,0xB8A070);BZ=mlz('bz','bez',0x223A3C,0x101E20,0x4A6A68,ruf=.6);BY=mlz('by','bez',0x8E9A92,0x4E5E5A,0xC0C8BC,ruf=.7);AL=mlz('al','',0,parla=0x5CE4D4,guc=12);DK=mlz('dk','jel',0x7AAAA0,0x3A6E6A,0xB8C8B0,gec=.2,isi=(0x3AB0A6,.5))
    zc=1.97;pr=[(.001,.30),(.14,.285),(.27,.22),(.365,.10),(.405,-.04),(.40,-.13),(.375,-.18)]
    kf=lambda a,t:1+.045*t*np.abs(np.sin(a*8))+.02*np.sin(a*3+t*4);Y.ekle(torna(pr,160,(0,.05,zc),(8,0,0),kf,n=8,kal=.012),JL,'Çan başlık')
    v,f=torna([(.02,.255),(.13,.235),(.235,.175),(.31,.08),(.335,-.03)],90,(0,.05,zc),(8,0,0),n=6);Y.ekle((v,f),BY,'Peçe',kal=.004)
    R=don(8,0,0);C=V(0,.05,zc);L=[];K=[]
    for i in range(16):   # kaburga damarları, sarkan pirinç püskül
        a=i*np.pi/8;L.append(tup([[*(C+R@V(np.cos(a)*r*1.012,np.sin(a)*r*1.012,z)),.0065] for r,z in pr[1:]],None,7,5));b=C+R@V(np.cos(a)*.392,np.sin(a)*.392,-.17);K+=[kure(b,.013,10),torna([(.002,.0),(.012,-.012),(.009,-.03),(.014,-.05),(.0,-.062)],10,b)]
    Y.ekle(birles(L+K+[halka(C+R@V(0,0,-.135),.405,.0085,(8,0,0),120,8)]),PR,'Çan başlık')
    v,f=torna([(.378,-.17),(.388,-.20),(.372,-.235),(.36,-.27)],200,C,(8,0,0),lambda a,t:1+.09*t*np.sin(a*26)+.05*t*np.sin(a*11),n=6);f=[q for i,q in enumerate(f) if not(v[q[0]][2]<zc-.21 and float(gur(v[q[0]][None],15,2)[0])>.05)];Y.ekle((v,f),JL,'Çan başlık',kal=.003)
    # kemik yüz ve gövde
    A=Alan((-.45,-.62,.75),(.45,.35,1.95),.0065);dis=kafatasi(A,(0,-.10,1.66),1.12,(12,0,0),.25);A.boru([[0,-.03,1.60,.035],[0,.02,1.48,.034],[0,.05,1.30,.036],[0,.06,1.08,.034],[0,.06,.85,.022]],k=.02,n=4)
    for i in range(8):t=i/7;w=.15-.045*(2*t-.8)**2;z=1.44-.045*i;A.boru([[.02,.06,z+.03],[w,.03,z+.01],[w*.75,-.08,z-.02],[.02,-.10-.01*t,z-.01]],.0095,k=.012,n=5,ay=True)
    A.boru([[.20,.0,1.47,.026],[.10,-.05,1.49,.018],[.02,-.08,1.46,.016]],k=.015,ay=True)
    for s in(-1,1):kemikli(A,(s*.20,.0,1.46),(s*.27,-.12,1.20),.021);kemikli(A,(s*.27,-.12,1.20),(s*.05,-.37,1.32),.017)
    T=[el(A,(s*.045,-.37,1.32),(-s*.10,-.35,1),.92,rot=90*s,ac=.35,uz=1.15) for s in(-1,1)];Y.ekle(A.ag(.002,.0035,16),KM,'Kemik beden');Y.ekle(birles([dis]+T),KM,'Kemik beden')
    RR=don(12,0,0);Y.ekle(birles([kure(V(0,-.10,1.66)+RR@V(.029*s,-.078,.004)*1.12,.0135,12) for s in(-1,1)]),AL,'Işıklar');Y.isikla((0,-.32,1.62),0x5CE4D4,1.4);Y.isikla((0,.03,2.03),0x5CE4D4,7,.1);Y.isikla((0,.0,1.15),0x3AB0A6,5,.12)
    # tespih
    q=egri([[-.05,-.39,1.38],[-.10,-.42,1.22],[-.03,-.43,1.02],[.03,-.43,1.02],[.10,-.42,1.22],[.05,-.39,1.38]],9);Y.ekle(birles([kure(p,.0125 if i%6 else .019,10) for i,p in enumerate(q)]),PR,'Tespih');Y.ekle(birles([cubuk((0,-.43,.93),(.006,.005,.055)),cubuk((0,-.43,.945),(.030,.005,.006)),halka((0,-.43,.945),.021,.004,(90,0,0))]),PR,'Tespih',False)
    # cüppe parçaları: omuzdan süzülen peçe ve dokunaç şeritleri
    for i in range(16):
        a=i*2*np.pi/16+.2;x,y=np.cos(a),np.sin(a);r=.17;L=g.uniform(.75,1.35);s_=g.uniform(-.15,.15)
        if y<-.72 and abs(x)<.55:continue
        Y.ekle(serit([(x*r,.04+y*r*.7,1.50),(x*r*1.5,.05+y*r*1.3,1.50-L*.3),(x*r*1.6+s_*.4,.10+y*r*1.7,1.50-L*.65),(x*r*2.1+s_,.20+y*r*2.0,1.50-L)],[.055,.085,.080,.030],i,(-y,x,0),.03),BZ if i%3 else BY,'Peçe',kal=.003)
    D=[]
    for i in range(34):
        a=g.uniform(0,6.28);r=g.uniform(.10,.36);b=C+V(np.cos(a)*r,np.sin(a)*r,-.10);L=g.uniform(.9,1.62);w=g.uniform(.05,.12);F=g.uniform(0,6.28);P=[[b[0]+np.sin(t*7+F)*w*t+np.cos(a)*.10*t,b[1]+np.cos(t*6+F)*w*t+.16*t*t,b[2]-L*t,.0115*(1-t*.78)] for t in np.linspace(0,1,12)];D.append(tup(P,None,8,4,lambda a_,t:1+.25*np.sin(t*90)))
    Y.ekle(birles(D),DK,'Dokunaçlar');D=[]
    for i in range(6):   # kalın, büzgülü ağız kolları
        a=i*np.pi/3+.5;x,y=np.cos(a),np.sin(a);F=i;D.append(serit([(x*.07,.06+y*.06,1.0),(x*.13,.07+y*.12,.72),(x*.09+.06*np.sin(F),.13+y*.10,.42),(x*.17,.24+y*.16,.14)],[.05,.075,.065,.02],i+30,(-y,x,.1),.055,False,16,60,1.4))
    Y.ekle(birles(D),JL,'Dokunaçlar',kal=.004)
    Y.ic='kemik';Y.oz=700;Y.yogun={'çan':.2,'dokunaç':.12,'omurga':.4};Y.zayif=['Çan başlığı: yırtılınca süzülemez, yere iner'];Y.kam=dict(aci=-26,yuk=1,dz=.01);Y.kem=[('omurga',[(0,.05,.9),(0,.05,1.25),(0,.02,1.5),(0,-.05,1.66)]),('çan',[(0,-.03,1.76),(0,.03,1.98),(0,.05,2.20)])]+[('kol',[(s*.20,0,1.46),(s*.27,-.12,1.20),(s*.045,-.37,1.32),(s*.03,-.40,1.45)]) for s in(-1,1)]+[('dokunaç',[(x,y,1.0),(x*1.6,y*1.6+.05,.65),(x*1.3,y*1.4+.12,.35),(x*2.2,y*2+.2,.12)]) for x,y in((.12,0),(-.12,0),(0,.12),(0,-.1))]
    Y.ayr=[((0,-.12,1.68),1.9,-20,-3),((0,-.36,1.30),1.8,-34,4),((0,.05,1.88),2.9,140,16)];return Y
