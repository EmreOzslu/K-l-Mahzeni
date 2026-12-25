"""Azmerith, Kül Tutulması: boynuzları tutulmayı taşıyan, kanatları yanıp küle dönen baş iblis. Boy ~4,9 m."""
from arac import *
def kur():
    Y=Boss();g=rs(909)
    ET=mlz('et','et',0x3E2A28,0x140C0C,0x80564A,ol=6,bump=.5,ruf=.42,cat=.35,kor=0xFF4A14,korg=8,korol=3.1,kork=.032,sss=.05);YZ=mlz('yz','et',0x5E423A,0x221412,0xA47C68,ol=9,bump=.55,ruf=.42,cat=.25,kor=0xFF4A14,korg=5,korol=6.0,kork=.020);BN=mlz('bn','kemik',0x3A302A,0x120E0C,0x8E7A64,ol=7,ruf=.36,esn=.4,cat=.3);BU=mlz('bu','kemik',0xA88E6A,0x4E3C28,0xDCC49A,ol=8,ruf=.36);ZR=mlz('zr','deri',0x4A1C18,0x1A0808,0x8E3E30,ol=4,bump=.45,ruf=.55,sss=.30,cat=.6,kor=0xFF5A1A,korg=6,korol=4.2,kork=.030);KL_=mlz('kl','kabuk',0x2A2624,0x0E0C0C,0x5E5652,ol=8);KR=mlz('kr','',0,parla=0xFF5A1C,guc=12,lav=1);GZ=mlz('gz','',0,parla=0xFFB050,guc=24);SY=mlz('sy','bez',0x040303,0x010101,0x080505);TC=mlz('tc','',0,parla=0xFFA050,guc=16);PR=mlz('pr','pirinc',0x9A7844,0x46300F,0xD8B070,ol=7);DM=mlz('dm','demir',0x44403E,0x1A1716,0x8C847C,ol=6);BZ=mlz('bz','bez',0x3A1A1C,0x160809,0x703A38,ol=4,bump=.45);B2=mlz('b2','bez',0x242022,0x0E0C0D,0x4E484A,ol=4);DS=mlz('ds','kemik',0xD0BA90,0x7A623E,0xF0E2BC,ruf=.32);TR=mlz('tr','kemik',0x1E1816,0x090707,0x5A4A40,ruf=.32);KM=mlz('km','kemik',0xBCA682,0x5E4C34,0xE6D6B2,ol=9);PT=mlz('pt','sac',0x2A2220,0x0E0A0A,0x5E4E46,ol=10)
    kg=lambda v,n:.0065*np.clip(1-np.abs(gur(v,8,3))*3.2,0,1)+.0030*gur(v,32,3)-.0045*(gur(v,15,2)>.38)
    A=Alan((-1.35,-1.2,-.02),(1.35,.95,3.30),.0068);om=V(.50,.04,2.66)
    A.el((0,.06,1.60),(.25,.20,.20),k=.08);A.boru([[0,.06,1.60,.22],[0,.02,1.92,.185],[0,.0,2.30,.27],[0,.02,2.60,.24]],k=.1,n=4);A.el((0,.0,2.42),(.40,.26,.33),k=.09);A.boru([[0,.02,2.62,.16],[0,-.08,2.84,.125],[0,-.13,2.94,.115]],k=.09)
    for s in(-1,1):
        A.el((.175*s,-.19,2.50),(.175,.080,.125),(0,0,16*s),.045);A.boru([[.48*s,.06,2.70,.13],[.22*s,.10,2.82,.12],[0,.0,2.84,.12]],k=.08);A.el((.50*s,.03,2.64),(.155,.165,.16),k=.06);A.boru([[.44*s,-.06,2.72,.05],[.20*s,-.14,2.74,.036],[.02*s,-.15,2.70,.028]],k=.04,n=4)
        for i in range(3):A.el((.070*s,-.185+.012*i,2.12-.125*i),(.062,.040,.055),k=.028)
        for i in range(5):A.boru([[.20*s,-.17,2.24-.085*i,.016],[.31*s,-.06,2.28-.085*i,.022],[.30*s,.10,2.32-.085*i,.016]],k=.03,n=4)
        A.el((.26*s,.16,2.44),(.17,.09,.26),(0,16*s,0),.06)
    KL=[(-1,(-.94,-.02,2.28),(-1.16,-.56,2.42)),(1,(.96,.02,2.24),(1.02,-.52,1.84))];T=[]
    for s,e,h in KL:adele(A,(om[0]*s,.04,2.64),e,h,.148,k=.045)
    LB=[(-1,(-.38,-.34,1.12),(-.42,.22,.58),(-.44,.02,.12)),(1,(.36,-.24,1.12),(.44,.30,.60),(.50,.10,.12))]
    for s,k1,k2,k3 in LB:
        a=(.20*s,.06,1.56);A.boru([[*a,.205],[*(V(*a)*.55+V(*k1)*.45),.195],[*k1,.120]],k=.07,n=4);A.boru([[*(V(*a)*.8+V(*k1)*.2+V(0,-.07,0)),.10],[*(V(*a)*.45+V(*k1)*.55+V(0,-.09,.02)),.10],[*k1,.06]],k=.05,n=4);A.boru([[*k1,.120],[*(V(*k1)*.6+V(*k2)*.4),.118],[*k2,.070]],k=.05,n=4);A.boru([[*k2,.072],[*(V(*k2)*.5+V(*k3)*.5),.060],[*k3,.085]],k=.04,n=4)
    Y.ekle(A.ag(.0025,.005,7,kg),ET,'Beden')
    H=Alan((-1.6,-1.35,1.40),(1.45,-.2,3.0),.0044);T.append(el(H,KL[0][2],(-.22,-.62,.76),1.95,rot=-20,ac=1.05,uz=1.35,k=.02));kc=V(1.06,-.68,1.78);T.append(kavra(H,kc,(-.05,-.28,1),KL[1][2],1.95,.036));H.boru([[*KL[1][2],.066],[1.04,-.58,1.81,.072]],k=.04);Y.ekle(H.ag(.0016,.003,11,lambda v,n:kg(v*1.4,n)*.55),ET,'Beden')
    # toynaklar, kıllı baldır
    L=[]
    for s,k1,k2,k3 in LB:
        b=V(k3[0],k3[1],0)
        for q in(-1,1):v,f=torna([(.0005,.19),(.050,.185),(.066,.12),(.080,.03),(.084,.0),(.0005,.0)],40,n=4);v=v*V(.78,1.35,1);v[:,1]-=(.19-v[:,2])*.55;L.append((v+b+V(q*.054,-.0,0),f))
    Y.ekle(birles(L),TR,'Beden');kp,kd,ko=[],[],[]
    for s,k1,k2,k3 in LB:
        for i in range(900):
            t=g.random();P0,P1=(V(*k1),V(*k2)) if i%2 else (V(*k2),V(*k3));p=P0+(P1-P0)*t;r=(.118 if i%2 else .070)*(1-.30*t*(i%2));a=g.uniform(0,2*PI);d=birim(P1-P0);u=birim(np.cross(d,[1.,0,0]));w=np.cross(d,u);q=u*np.cos(a)+w*np.sin(a);kp.append(p+q*r*.92);kd.append(birim(d+q*.45+g.normal(size=3)*.18));ko.append(g.uniform(.10,.20))
    Y.ekle(cogalt(tup([[0,0,0,.045],[.05,0,.4,.060],[.02,0,.75,.040],[-.04,0,1.,.004]],None,5,3),np.array(kp),np.array(kd),np.array(ko)),PT,'Beden');Y.ekle(birles(T),TR,'Beden')
    # ---- baş: keçi-insan; geniş boynuzlar tutulmayı çerçeveler
    O=V(0,-.24,3.10);R=don(5,0,-10);P=lambda x,y,z:O+R@V(x,y,z);B=Alan((-.36,-.72,2.74),(.36,.16,3.50),.0034);bo=lambda L_,k,op='+',n=4:B.boru([[*P(*q[:3]),q[3]] for q in L_],k=k,n=n,op=op)
    B.el(P(0,.02,.04),(.125,.150,.125),R,.04);bo([(0,-.06,.05,.105),(0,-.16,-.02,.085),(0,-.25,-.09,.066),(0,-.29,-.125,.052)],.045);bo([(0,.02,-.05,.11),(0,.09,-.16,.12)],.07)
    for s in(-1,1):
        bo([(.015*s,-.155,.092,.022),(.065*s,-.140,.100,.027),(.118*s,-.065,.085,.020)],.02);B.el(P(.062*s,-.150,.052),V(.033,.036,.019),R@don(0,-16*s,0),.010,'-');bo([(.100*s,-.06,.010,.034),(.070*s,-.14,-.020,.028),(.045*s,-.22,-.075,.018)],.025);B.el(P(.036*s,-.318,-.092),V(.020,.040,.016),R@don(35,0,-30*s),.004,'-');bo([(.058*s,-.10,.02,.010),(.066*s,-.19,-.045,.012),(.046*s,-.27,-.075,.008)],.012,'-');bo([(.105*s,.0,-.06,.030),(.085*s,-.10,-.125,.026),(.045*s,-.21,-.185,.022),(0,-.245,-.200,.024)],.022);v,f=yuz(lambda u,w,s=s:np.stack([s*(.115+.25*w),.02+.06*w+(u-.5)*.09*np.sin(np.pi*np.clip(w*.86+.12,0,1)),.045-.06*w+.030*np.abs(u-.5)*2*(1-w)],-1),14,26);Y.ekle((v@R.T+O,f),YZ,'Baş',kal=.010)
    bo([(-.110,-.090,-.085,.006),(-.080,-.200,-.138,.022),(-.035,-.300,-.158,.030),(0,-.345,-.160,.032),(.035,-.300,-.158,.030),(.080,-.200,-.138,.022),(.110,-.090,-.085,.006)],.006,'-');[B.el(P(.108*s,-.115,-.030),V(.030,.085,.030),R@don(24,0,-14*s),.022,'-') for s in(-1,1)];bo([(0,-.10,.115,.030),(0,-.19,.045,.026),(0,-.27,-.030,.024),(0,-.315,-.080,.020)],.014);bo([(0,-.02,.12,.026),(0,-.14,.07,.022),(0,-.23,-.02,.018),(0,-.285,-.075,.017)],.02)
    for i in range(5):bo([(-.055,-.165-.022*i,.035-.022*i,.0045),(0,-.185-.022*i,.045-.022*i,.007),(.055,-.165-.022*i,.035-.022*i,.0045)],.008)
    Y.ekle(B.ag(.0012,.003,14,lambda v,n:kg(v*2,n)*.42),YZ,'Baş');Y.ekle(birles([kure(P(.066*s,-.148,.050),(.030,.022,.017),24,(0,-16*s,0)) for s in(-1,1)]),GZ,'Baş');Y.isikla(P(-.16,-.62,-.10),0xFFC088,3.2,.08);Y.isikla(P(0,-.30,.06),0xFF8A3A,.6,.02);L=[]
    for i in range(13):x=(i-6)*.0125;L.append(koni(P(x,-.292+abs(x)*.85,-.122),P(x*1.03,-.286+abs(x)*.75,-.128-(.060 if abs(i-6)==3 else .032)),.0060,8));L.append(koni(P(x,-.262+abs(x)*.8,-.190),P(x,-.270+abs(x)*.8,-.188+(.056 if abs(i-6)==4 else .028)),.0056,8))
    Y.ekle(birles(L),DS,'Baş');Y.ekle(birles([sac_demet([P(-.045,-.205,-.205),P(.045,-.16,-.185)],[P(-.05,-.23,-.58),P(.05,-.15,-.50)],90,.0060,31,.03,(0,-.03,0)),sac_demet([P(-.10,.06,.13),P(.10,.12,.06)],[P(-.26,.30,-.75),P(.26,.36,-.60)],200,.0068,32,.07,(0,.12,.10))]),PT,'Baş')
    # boynuzlar: aşağıdan yukarı açılıp tutulmayı saran iki yay + yan boynuzlar
    ec=V(0,.34,4.05);L=[];L2=[];hr=lambda s,k:lambda a,t:1+.095*np.sin(t*k)+.05*np.sin(a*3+t*9)
    for s in(-1,1):
        L.append(tup([[*P(.075*s,.0,.13),.070],[*P(.20*s,.04,.22),.076],[-.0+.50*s,-.06,3.50,.068],[.70*s,.04,3.86,.058],[.66*s,.08,4.28,.045],[.42*s,.06,4.62,.030],[.20*s,.03,4.80,.004]],None,34,22,hr(s,150)));L2.append(tup([[*P(.105*s,.04,.08),.050],[*P(.26*s,.12,.08),.046],[*P(.38*s,.12,-.04),.036],[*P(.42*s,.03,-.17),.024],[*P(.38*s,-.08,-.22),.003]],None,26,16,hr(s,95)));L2.append(koni(P(.045*s,-.09,.145),P(.075*s,-.12,.34),.022,12,R@V(0,.03,0)))
        for t in(.30,.45,.60):L2.append(halka((0,0,0),0.001,0.0005,seg=3,k=3))
    Y.ekle(birles(L),BN,'Boynuz');Y.ekle(birles([q for q in L2 if len(q[0])>12]),BN,'Boynuz');bl=[]
    for s in(-1,1):   # boynuz bilezikleri, zincir
        Q=egri([[*P(.20*s,.04,.22),.076],[.50*s,-.06,3.50,.068],[.70*s,.04,3.86,.058],[.66*s,.08,4.28,.045]],20)
        for k in(12,30,34,50):d=birim(Q[k+1,:3]-Q[k,:3]);bl.append(halka(Q[k,:3],Q[k,3]*1.12,.011,cer(d),50,10))
        Y.ekle(agir_zincir([Q[32,:3],Q[32,:3]+V(-.10*s,-.12,-.30),P(.20*s,-.02,.24)],.020,.006),PR,'Boynuz')
    Y.ekle(birles(bl),PR,'Boynuz')
    # ---- tutulma: kara disk, ışıklı taç, çevresinde dönen kaya parçaları
    Y.ekle(kure(ec,(.335,.05,.335),80),SY,'Tutulma');Y.ekle(halka(ec+V(0,.03,0),.345,.016,(90,0,0),160,12),TC,'Tutulma');L=[]
    for i in range(70):t=i*2*PI/70+g.normal()*.02;b=ec+V(np.sin(t),.10,np.cos(t))*V(.35,.4,.35);l=g.uniform(.05,.16)*(2.0 if i%7==0 else 1);L.append(koni(b,b+V(np.sin(t)*l,.0,np.cos(t)*l),.0075,6,V(np.cos(t),0,-np.sin(t))*l*.12))
    Y.ekle(birles(L),TC,'Tutulma');Y.isikla(ec+V(0,-.40,0),0xFF9A4A,14,.2);Y.isikla(ec+V(0,.5,0),0xFF6A2A,20,.3);L=[]
    for i in range(74):t=g.uniform(0,2*PI);r=g.uniform(.46,.66)*(1+.12*g.normal());L.append(tas(ec+V(np.cos(t)*r,.03+np.sin(t)*r*.30,np.sin(t)*r*.42+g.normal()*.03),(g.uniform(.008,.040),)*3,i))
    Y.ekle(birles(L),KL_,'Tutulma',False)
    # ---- kanatlar: yırtık zar, kemik parmak, uçları kül olup dağılan
    KN=[];KU=[]
    for s in(-1,1):
        X=lambda *p:V(p[0]*s,p[1],p[2]);o,e,w=X(.24,.24,2.62),X(.92,.64,2.95),X(1.18,.44,3.90);uc=[X(1.95,.70,4.35),X(2.18,.86,3.40),X(2.02,.94,2.46),X(1.62,.94,1.62),X(1.10,.90,1.12)];W=Alan(np.minimum(np.minimum(o,e),w)-.3,np.maximum(np.maximum(o,e),w)+.3,.0080);W.boru([[*o,.130],[*((o+e)/2+V(0,.02,.04)),.105],[*e,.075]],k=.05,n=5);W.boru([[*e,.075],[*((w+e)/2+V(.04*s,0,0)),.078],[*w,.055]],k=.05,n=5);Y.ekle(W.ag(.002,.005,8,kg),ET,'Kanat');F=[]
        for i,u in enumerate(uc):m1=w+(u-w)*.34+V(.10*s*(1-i*.25),.02,.12-.02*i);m2=w+(u-w)*.70+V(.08*s,.0,.08-.02*i);Pq=egri([[*w,.042],[*m1,.033],[*m2,.023],[*u,.005]],22);F.append(Pq);Y.ekle(tup(Pq,None,16,1,lambda a,t:1+.32*np.exp(-((t-.34)/.018)**2)+.32*np.exp(-((t-.68)/.018)**2)+.07*np.sin(a*3+t*50)),ET,'Kanat');Y.ekle(koni(u-birim(u-m2)*.03,u+birim(u-m2)*.14,.012,10),TR,'Kanat')
        Y.ekle(birles([koni(w+V(0,-.02,.02),w+V(-.06*s,-.18,.34),.045,14,(0,-.03,.06)),koni(w,w+V(.14*s,-.10,.20),.026,12),koni(e+V(0,.03,0),e+V(.10*s,.22,.16),.040,12)]),BU,'Kanat');G_=egri([[*e,0],[.62*s,.86,2.20,0],[.30*s,.70,1.50,0]],22);F.append(G_)
        for i in range(5):Y.ekle(zar(F[i][:,:3],F[i+1][:,:3] if i<4 else np.vstack([np.linspace(w,e,24)[:-1],G_[:,:3]]),i+5+s,130,210,.20,.05*(1 if s>0 else -1),.095,0,.42),ZR,'Kanat zarı',kal=.006)
        for i in range(130):q=F[g.integers(0,5)];p=q[int(g.uniform(.55,1)*(len(q)-1)),:3];d=V(s*g.uniform(.0,.34),g.uniform(-.1,.2),g.uniform(-.25,.45));KU.append(tas(p+d,(g.uniform(.004,.026),g.uniform(.004,.026),.004),i))
        KN.append((o,e,w,uc))
    Y.ekle(birles(KU),KL_,'Kanat zarı',False)
    # ---- zırh ve örtü: kemik omuzlar, altın göğüs takısı, kemer, yanık etek
    zirhla(Y,[omuzluk((.56*s,.04,2.78),(.90*s,-.05,.55),.250,5,s,.0065,8) for s in(-1,1)],DM,PR,PR,'Omuzluk');zirhla(Y,[boru_zirh(V(*e)+(V(*h)-V(*e))*.22,V(*e)+(V(*h)-V(*e))*.90,.122,.080,.10,.004) for s,e,h in KL],DM,PR,PR,'Kolluk');ku=kurukafa();Y.ekle(cogalt(ku,[V(.60*s,-.20,2.80) for s in(-1,1)],np.stack([don(0,0,28*s) for s in(-1,1)]),1.02),KM,'Omuzluk');L=[]
    for j,(r,z,dr) in enumerate(((.20,2.80,.18),(.26,2.78,.30),(.32,2.76,.44))):
        Q=np.array([[np.sin(a)*r*1.15,-.10-np.cos(a)*(.18+.02*j),z-np.cos(a)**2*dr*np.clip(np.cos(a),0,1)] for a in np.linspace(-1.55,1.55,50)]);q,t=yol_boyu(Q,.045);L.append(cogalt(cubuk((0,0,0),(.0165,.006,.024)),q,np.stack([cer(V(0,0,1),b) for b in t])));L.append(tup(np.column_stack([Q,np.full(50,.0085)]),None,8,1));L+=[koni(p+V(0,-.004,-.02),p+V(0,-.02,-.085-.02*j),.008,8) for p in q[2:-2:2]]
    Y.ekle(birles(L),PR,'Göğüs takısı');Y.ekle(kure((0,-.300,2.36),(.034,.022,.046),30),KR,'Göğüs takısı');Y.isikla((0,-.42,2.36),0xFF5A1C,1.2,.03);Y.ekle(halka((0,-.296,2.36),.050,.009,(90,0,0),44,10,.012),PR,'Göğüs takısı')
    KB=lambda a:V(np.cos(a)*.275,.05+np.sin(a)*.235,1.66-.035*np.cos(a)**2*0);L=[]
    for k in range(3):L.append(tup([[*(KB(a)*V(1+.03*k,1+.03*k,1)+V(0,0,-.055*k)),.027] for a in np.linspace(0,2*PI,90)],None,12,1,lambda a,t:1+.07*np.sin(t*320)))
    Y.ekle(birles(L),PR,'Kemer');Y.ekle(koy(ku,(0,-.235,1.60),don(-8),1.02),KM,'Kemer');Y.ekle(birles([tup([[s*.055,-.27,1.68,.022],[s*.16,-.28,1.72,.022],[s*.24,-.30,1.66,.016],[s*.22,-.33,1.56,.003]],None,16,10) for s in(-1,1)]),BN,'Kemer')
    Y.ekle(cuppe((0,.05),.285,.56,1.60,.46,13,.16,-60,70,toh=3,on=.92,us=1.3,nu=560,nv=280,taban=.78,oy=.28,sik=13,delik=.20),BZ,'Etek',kal=.006);Y.ekle(cuppe((0,.05),.285,.56,1.60,.40,13,.16,110,240,toh=5,on=.92,us=1.3,nu=560,nv=280,taban=.78,oy=.28,sik=13,delik=.20),BZ,'Etek',kal=.006);Y.ekle(cuppe((0,.06),.29,.66,1.60,.16,12,.15,55,125,toh=6,on=.92,us=1.3,nu=360,nv=300,taban=.80,oy=.26,sik=9,delik=.2),B2,'Etek',kal=.006);Y.ekle(bant([(0,-.225,1.60),(0,-.34,1.28),(0,-.36,.90),(.02,-.32,.55)],[.115,.135,.14,.12],(1,0,0),9,110,340,.035,taban=.80,oy=.24,sik=5,delik=.12),B2,'Etek',kal=.006)
    yer,yo=[],[]
    for i,a in enumerate((-2.85,-2.42,-2.02,-1.12,-.72,-.30)):p=KB(a)+V(np.cos(a)*.10,np.sin(a)*.10,-.30-.12*(i%2));yer.append(p);yo.append(don(5,0,np.degrees(a)+90))
    Y.ekle(cogalt(ku,yer,np.array(yo),.66),KM,'Kemer');Y.ekle(birles([agir_zincir([p+V(0,0,.32+.12*(i%2)),p+V(0,0,.08)],.020,.006) for i,p in enumerate(yer)]),DM,'Kemer')
    # ---- kuyruk
    KQ=egri([[0,.24,1.56,.115],[.10,.58,1.22,.100],[.42,.84,.66,.080],[.92,.74,.28,.062],[1.36,.30,.20,.048],[1.52,-.24,.38,.036],[1.34,-.58,.66,.026],[1.08,-.66,.72,.018]],16);W=Alan((-.3,-.95,.02),(1.8,1.1,1.85),.0095);W.boru(KQ,k=.03);Y.ekle(W.ag(.002,.004,9,kg),ET,'Kuyruk');q,t=yol_boyu(KQ[10:-6,:3],.085);Y.ekle(birles([koni(p,p+birim(V(0,0,1)-d*d[2]+V(.0,.2,0))*(.13*(1-i/len(q))+.03)+d*.03,.022*(1-.5*i/len(q)),10) for i,(p,d) in enumerate(zip(q,t))]+[tup([[1.09,-.66,.72,.018],[.98,-.70,.76,.052],[.82,-.72,.80,.003]],None,4,8)]),BU,'Kuyruk')
    # ---- silah: kor zincirli iki ağızlı mızrak; açık elde kül küresi
    ek=birim(V(-.05,-.28,1));sb=kc-ek*1.75;Mk=cer(ek,(1,0,0));K=lambda m:(m[0]@Mk.T+sb,m[1]);Y.ekle(K(birles([torna([(.0005,.02),(.034,.10),(.028,.16),(.030,.3),(.030,2.40),(.046,2.44),(.050,2.52),(.034,2.58),(.0005,2.6)],26,n=3,kes=lambda a,t:1+.10*np.sin(a*4+t*160)*((t>.15)&(t<.85))),koni((0,0,.10),(0,0,-.16),.036,14)])),DM,'Mızrak');L=[]
    for s in(-1,1):fn=lambda u,v,s=s:np.stack([s*(.035+(.19*np.sin(u*2.5)**.8+.02)*v*(1-.35*u)),(1-v)*.022*(1-u)+.004,2.50+.98*u-.34*v*(1-u)**1.5+.03*np.abs((u*7)%1-.5)*v],-1);a,b=yuz(fn,120,18);L+=[(a,b),(a*V(1,-1,1),b)]
    L.append(koni((0,0,2.52),(0,0,3.62),.040,8));Y.ekle(K(birles(L)),mlz('cl','demir',0x6E6660,0x342E2C,0xC8BCB0,ruf=.28),'Mızrak');L=[]
    for sy in(-1,1):L.append(tup([[0,sy*.036,2.60,.010],[.012,sy*.032,2.85,.009],[-.010,sy*.026,3.10,.007],[0,sy*.016,3.40,.003]],None,8,8));L+=[tup([[s*.05,sy*.022,2.66+.16*i,.0045],[s*(.13-.02*i),sy*.018,2.72+.16*i,.0055],[s*(.16-.03*i),sy*.012,2.64+.16*i,.003]],None,7,5) for s in(-1,1) for i in range(4)]
    Y.ekle(K(birles(L)),KR,'Mızrak');Y.isikla(sb+ek*2.95+V(0,-.2,0),0xFF5A1C,2.,.05);Y.ekle(K(koy(ku,(0,-.030,2.50),don(-6),.60)),KM,'Mızrak')
    kr=V(-1.30,-.92,2.92);S=Alan(kr-.30,kr+.30,.0042);S.el(kr,(.095,.095,.095),k=.03)
    for i in range(9):t=i*2*PI/9;d=V(np.cos(t),np.sin(t)*.6,.8+.5*np.sin(i*3));S.boru([[*(kr+birim(d)*.07),.030],[*(kr+birim(d)*.13+V(0,0,.05)),.018],[*(kr+birim(d)*.12+V(.02*np.sin(i),0,.15)),.005]],k=.03,n=4)
    Y.ekle(S.ag(.004,.012,12),KR,'Kor küre');Y.isikla(kr+V(.05,-.10,.12),0xFF5A1C,6,.07)
    Y.bag={'Omuzluk':'kol','Kolluk':'kol','Boynuz':'boynuz','Baş':'omurga!','Kanat':'kanat','Kanat zarı':'kanat','Kuyruk':'kuyruk','Mızrak':'mızrak!','Göğüs takısı':'omurga','Kemer':'omurga'}
    Y.kem=[('omurga',[(0,.06,1.56),(0,.04,1.88),(0,.0,2.28),(0,.0,2.66),(0,-.10,2.92),(0,-.22,3.30)])]+[('kol',[(om[0]*s,.04,2.64),e,h,tuple(V(*h)+V(-.07,-.20,.24) if s<0 else kc)]) for s,e,h in KL]+[('bacak',[(.20*s,.06,1.56),k1,k2,(k3[0],k3[1]-.06,.05)]) for s,k1,k2,k3 in LB]+[('kanat',[tuple(o),tuple(e),tuple(w),tuple((uc[1]+uc[2])/2)]) for o,e,w,uc in KN]+[('kuyruk',[tuple(KQ[int(k),:3]) for k in np.linspace(3,len(KQ)-1,6)]),('mızrak',[tuple(kc),tuple(kc+ek*.8),tuple(kc+ek*1.8)])]+[('boynuz',[(.19*s,-.18,3.30),(.70*s,.04,3.86),(.30*s,.05,4.74)]) for s in(-1,1)]
    Y.sabit={'Tutulma','Kor küre'};Y.baba={'mızrak':'kol'};Y.kes={'kanat':[(0,.35),(2,.0)],'kuyruk':[(1,.0),(3,.0)],'mızrak':[(0,.0)],'boynuz':[(0,.35)]};Y.ic='kor';Y.oz=950;Y.yogun={'kanat':.30,'mızrak':.7,'boynuz':.35};Y.eklem={'kanat':('koni',45,20),'kuyruk':('koni',28,12),'boynuz':('koni',6,4)};Y.sonum=[.3,3.5]
    Y.zayif=['Boynuzları: biri kırılınca tutulma dağılır, karanlık alanı biter'];Y.kam=dict(aci=-18,lens=52,alcak=.22,dolu=1.03);Y.ayr=[((0,-.24,3.14),2.3,-24,-4),((0,.1,3.95),4.2,-10,-4),((0,-.2,2.35),3.4,-20,0),((-1.4,.6,3.0),5.0,-20,0)];return Y
