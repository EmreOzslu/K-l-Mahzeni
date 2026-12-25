"""Hadran, Bin Kilit: kafesli başı, sırtında anahtar halesi, göğsünde mahzen kapısı olan zindancı. Boy ~3,9 m."""
from arac import *
def kur():
    Y=Boss();g=rs(101)
    ET=mlz('et','et',0x8A6E60,0x4A2E28,0xC2A48E,ol=8,bump=.6,sss=.10,ruf=.5);DM=mlz('dm','demir',0x4A4643,0x1E1B1A,0x8E867C,ol=6,bump=.32);PS=mlz('ps','pas',0x5E4030,0x2A1A13,0x9A7050,ol=6,bump=.4);PR=mlz('pr','pirinc',0x9A7C4E,0x4E3618,0xD0AE74,ol=7);DR=mlz('dr','deri',0x4E3526,0x1E130E,0x80593E,ol=6);BZ=mlz('bz','bez',0x3E2A28,0x1A1110,0x684842,ol=4,bump=.4);KM=mlz('km','kemik',0xBCA888,0x5E4C38,0xE2D4B8,ol=9);TR=mlz('tr','kemik',0x2C2420,0x120E0C,0x5E5044);GZ=mlz('gz','',0,parla=0xFF7A26,guc=26);KR=mlz('kr','',0,parla=0xFF6A1C,guc=7,lav=1);MU=mlz('mu','mum',0xC8AE84,0x8A6A44,0xE8D6B0);AL=mlz('al','',0,parla=0xFF9444,guc=14)
    # ---- gövde: göbekli, omuzları devasa, hafif öne eğik
    A=Alan((-1.40,-1.15,.0),(1.35,.95,3.15),.0068);om=V(.60,.02,2.44)
    A.el((0,.06,1.42),(.40,.32,.28),k=.1);A.el((0,-.10,1.62),(.50,.46,.40),k=.14);A.el((0,.0,2.02),(.50,.36,.44),k=.14);A.el((0,.06,2.34),(.48,.32,.24),k=.12);A.boru([[0,.02,2.36,.24],[0,-.12,2.66,.17]],k=.12)
    for s in(-1,1):
        A.el((.23*s,-.27,2.18),(.25,.13,.17),(0,0,14*s),.07);A.boru([[.60*s,.05,2.46,.16],[.28*s,.10,2.62,.14],[.0,.02,2.66,.15]],k=.10);A.el((.60*s,.02,2.42),(.21,.21,.22),k=.09);A.el((.36*s,.22,2.18),(.22,.12,.30),(0,14*s,0),.08)
        for i in range(4):A.boru([[.30*s,.24,1.98-.13*i,.03],[.50*s,.06,1.95-.13*i,.035],[.44*s,-.22,1.92-.13*i,.02]],k=.05,n=4)
    KL=[(-1,(-1.06,-.02,1.94),(-1.02,-.62,1.84)),(1,(1.02,.02,2.00),(.86,-.52,1.62))];LB=[(-1,(-.36,-.12,.80),(-.40,.12,.20)),(1,(.34,-.20,.82),(.42,-.10,.20))];T=[]
    for s,e,h in KL:adele(A,(om[0]*s,.02,2.42),e,h,.200,k=.06)
    for s,k_,a in LB:adele(A,(.22*s,.04,1.40),k_,a,.235,k=.07,ters=-1)
    # bıçkı ve dikiş izleri, kesik yaralar
    A.boru([[.20,-.52,1.92,.006],[.34,-.42,1.76,.016],[.42,-.30,1.60,.006]],k=.02,op='-',n=6);A.boru([[-.44,-.26,2.26,.006],[-.30,-.38,2.14,.014],[-.14,-.42,2.10,.005]],k=.02,op='-',n=6)
    Y.ekle(A.ag(.0030,.006,6,et_yuzu(1,.0055)),ET,'Beden')
    # ---- eller
    H=Alan((-1.45,-1.3,1.3),(1.35,-.2,2.15),.0038);c1=V(-1.02,-.80,1.80);T.append(kavra(H,c1,(-.10,-.05,1),KL[0][2],2.35,.052));H.boru([[*KL[0][2],.085],[-1.02,-.60,1.83,.092]],k=.05)
    T.append(kavra(H,(.86,-.68,1.52),(1,.05,-.12),KL[1][2],2.2,.034));H.boru([[*KL[1][2],.085],[.90,-.46,1.66,.090]],k=.05);Y.ekle(H.ag(.002,.003,14,et_yuzu(1.6,.0035)),ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    # ---- baş: kafese kilitli, dudakları dikilmiş, gözleri kor
    O=V(0,-.31,2.79);B=Alan((-.22,-.58,2.46),(.22,-.02,3.06),.0026);D_=kafatasi(B,O+V(0,-.02,.03),1.56,(8,0,0),.9,.03,.86);B.boru([[0,-.02,2.56,.15],[0,-.18,2.64,.13],[0,-.24,2.72,.12]],k=.06)
    for s in(-1,1):B.boru([[.105*s,-.36,2.76,.020],[.085*s,-.42,2.66,.017],[.045*s,-.455,2.58,.014]],k=.03,n=5);B.el((.118*s,-.27,2.75),(.018,.034,.052),(0,14*s,0),.012)
    B.boru([[-.085,-.435,2.835,.020],[-.02,-.468,2.820,.018],[.02,-.468,2.820,.018],[.085,-.435,2.835,.020]],k=.02,n=5)
    Y.ekle(B.ag(.0012,.003,16,et_yuzu(2.4,.0028)),ET,'Baş');Y.ekle(D_,KM,'Baş');gz=[O+V(0,-.02,.03)+don(8)@(V(.029*s,-.078,.004)*1.56) for s in(-1,1)];Y.ekle(birles([kure(q,.020,20) for q in gz]),GZ,'Baş');Y.isikla(O+V(0,-.34,-.02),0xFF9A4A,2.6,.05)
    S=[tup([[x,-.462+.9*x*x,2.655+(-.030 if i%2 else .030),.0042],[x+.008,-.475+.9*x*x,2.655,.0045],[x+.012,-.462+.9*x*x,2.655+(.030 if i%2 else -.030),.0042]],None,8,4) for i,x in enumerate(np.linspace(-.05,.05,9))];Y.ekle(birles(S),DR,'Baş')
    # kafes: kaburgalı çubuklar, üç kuşak, dikenli taç, önünde asma kilit
    K=[];Kp=[];C=V(0,-.24,0);
    for i in range(12):
        a=-PI/2+np.sign(i-5.5)*(.50+(abs(i-5.5)-.5)*.527);c,s=np.cos(a),np.sin(a);K.append(tup([[*(C+V(c*r,s*r,z)),.0125] for r,z in((.265,2.50),(.285,2.62),(.285,2.86),(.262,2.98),(.17,3.08),(.05,3.13))],None,10,6,lambda a,t:1+.16*np.sin(t*60)));Kp.append((C+V(c*.29,s*.29,2.86),V(c,s,0)));Kp.append((C+V(c*.283,s*.283,2.60),V(c,s,0)))
    for z,r,k in((2.49,.268,.022),(2.60,.286,.016),(2.86,.288,.022),(3.09,.13,.020)):K.append(halka(C+V(0,0,z),r,k,(0,0,0),90,12))
    for i in range(9):
        a=i*2*PI/9+.2;c,s=np.cos(a),np.sin(a);h=.40 if i%3==0 else .24;p=C+V(c*.275,s*.275,2.87);K.append(koni(p,p+V(c*.13,s*.13,h),.030,12,V(c*.05,s*.05,-.02)));K.append(kure(p+V(c*.02,s*.02,-.005),.034,14))
    K.append(torna([(.05,3.10),(.07,3.13),(.045,3.16),(.028,3.20),(.045,3.23),(.03,3.27),(.0005,3.40)],24,C,n=4));Y.ekle(birles(K),DM,'Kafes');Y.ekle(percin([p for p,_ in Kp],[q for _,q in Kp],.013),PR,'Kafes')
    kl=V(0,-.555,2.47);Y.ekle(birles([cubuk(kl,(.052,.020,.048)),cubuk(kl+V(0,-.02,0),(.040,.006,.036)),tup([[-.030,-.555,2.51,.009],[-.030,-.555,2.55,.009],[0,-.55,2.572,.009],[.030,-.555,2.55,.009],[.030,-.555,2.51,.009]],None,12,6)]),PR,'Kafes',False,pah=.004);Y.ekle(birles([torna([(.012,-.004),(.012,.004),(.0005,.004)],16,kl+V(0,-.028,.010),(90,0,0)),koni(kl+V(0,-.028,.008),kl+V(0,-.029,-.024),.008,8,uc=.011)]),TR,'Kafes')
    # ---- göğüste mahzen kapısı: çarklı, sürgülü, içinden kor sızar
    M=cer((0,-1,.20));dk=V(0,-.50,1.98);T_=lambda m,z=0:(m[0]@M.T+dk+M[:,2]*z,m[1]);L=[];L2=[];Q=[]
    v,f=torna([(.0005,.030),(.10,.032),(.20,.026),(.262,.012),(.272,-.05),(.262,-.12)],220,n=10);r=np.hypot(v[:,0],v[:,1]);a=np.arctan2(v[:,1],v[:,0]);v[:,2]+=.011*oyma(a*4.0+np.log(r+.02)*2.2,r*24,1.6)*((r>.115)&(r<.238));L.append(T_((v,f)))
    for R,k in((.272,.022),(.245,.009),(.105,.012)):L2.append(T_(halka((0,0,.018 if R<.27 else -.01),R,k,(0,0,0),120,12)))
    w=np.arange(20)*PI/10;Q.append(T_(percin(np.column_stack([np.cos(w)*.272,np.sin(w)*.272,0*w+.010]),(0,0,1),.013)))
    for i in range(8):a=i*PI/4+.2;c,s=np.cos(a),np.sin(a);L2.append(T_(cubuk((c*.325,s*.325,-.018),(.060,.021,.016),(0,0,np.degrees(a)))));L2.append(T_(cubuk((c*.375,s*.375,-.022),(.014,.036,.026),(0,0,np.degrees(a)))))
    for i in range(5):a=i*2*PI/5+.3;c,s=np.cos(a),np.sin(a);L2.append(T_(tup([[0,0,.075,.015],[c*.09,s*.09,.080,.012],[c*.165,s*.165,.075,.013]],None,12,5)));L2.append(T_(kure((c*.172,s*.172,.075),.020,16)))
    L2+=[T_(halka((0,0,.078),.120,.0105,(0,0,0),80,12)),T_(torna([(.045,.0),(.046,.07),(.036,.095),(.022,.10),(.020,.085),(.0005,.085)],40,n=3))]
    Y.ekle(birles(L),DM,'Mahzen kapısı',alt=0);Y.ekle(birles(L2),PR,'Mahzen kapısı');Y.ekle(birles(Q),PR,'Mahzen kapısı');Y.ekle(birles([T_(torna([(.0005,.101),(.017,.100),(.017,.092)],24)),T_(halka((0,0,-.030),.262,.010,(0,0,0),100,8))]),KR,'Mahzen kapısı');Y.isikla(dk+V(0,-.16,0),0xFF6A1C,2.4,.05)
    kn=[]   # kapı çerçevesi göbeğe zincirle çakılı
    for a in(35,145,215,325):
        c,s=np.cos(np.radians(a)),np.sin(np.radians(a));p=dk+M@V(c*.37,s*.37,-.03);e=V(c*.62,.0+.12*abs(c),2.0+s*.42);kn.append(agir_zincir([p,(p+e)/2+V(0,-.10,-.02),e],.030,.0092))
    Y.ekle(birles(kn),PS,'Zincirler')
    # ---- omuzlar: çift katlı demir + zincirli kurukafalar
    zirhla(Y,[omuzluk((.66*s,.0,2.56),(.90*s,-.10,.62),.36,5,s,.006,6) for s in(-1,1)],DM,PR,PR,'Omuzluk')
    ku=kurukafa();yer,yon,ol=[],[],[]
    for s in(-1,1):
        for i in range(7):t=i/6;p=V((.46+.56*np.sin(t*2.6))*s,-.36+.10*np.cos(t*5)-.06*np.sin(t*3),2.42-.20*np.sin(t*PI)-.08*t);yer.append(p);yon.append(don(g.uniform(-10,25),g.uniform(-18,18),s*(10+75*t)+g.uniform(-15,15)));ol.append(g.uniform(.70,.92))
    Y.ekle(cogalt(ku,yer,np.array(yon),np.array(ol)),KM,'Kurukafalar');Y.ekle(birles([agir_zincir([V(*p)+V(0,-.02,.10) for p in yer[k:k+7]],.026,.008) for k in(0,7)]),PS,'Zincirler')
    # ---- kollar: kollukta zincir sargısı
    zirhla(Y,[boru_zirh(V(*e)+(V(*h)-V(*e))*.16,V(*e)+(V(*h)-V(*e))*.86,.150,.108,.10,.004) for s,e,h in KL]+[omuzluk(V(*e)+V(.05*s,.06,0),(.7*s,.7,.05),.150,2,s,.003) for s,e,h in KL],DM,PR,PR,'Kolluk');L=[]
    for s,e,h in KL:
        a,b=V(om[0]*s,.02,2.42),V(*e);d=birim(b-a);M2=cer(d,(0,1,0));P=[a+(b-a)*(.34+.46*t)+M2@V(np.cos(t*4*2*PI)*.178,np.sin(t*4*2*PI)*.178,0) for t in np.linspace(0,1,44)];L.append(agir_zincir(P,.030,.0095,2))
    Y.ekle(birles(L),PS,'Zincirler')
    # ---- anahtar halesi: dokuz dev anahtar + ara ışınlar, dişli kasnak
    hb=V(0,.42,2.42);AN=[];AP=[];W=[]
    for i in range(11):
        a=np.radians(-82+16.4*i);d=V(np.sin(a),.10,np.cos(a));b=1.62-.028*abs(i-5)**1.7 if i%2 else 1.36-.02*abs(i-5)**1.7;m=anahtar(b,i%3,16);v=np.asarray(m[0]);v=(v-V(0,0,1.02*b))*V(1,1,-1);v=v+V(0,0,.0);R=np.column_stack([np.cross([0,1.,0],d),[0,1.,0],d]);(AP if i%2 else AN).append((v@R.T+hb+V(0,.03*(i%2),0)+birim(d)*.10,[q[::-1] for q in m[1]]))
    Y.ekle(birles(AP),PR,'Anahtar halesi',alt=0);Y.ekle(birles(AN),DM,'Anahtar halesi')
    for r,k in((.30,.034),(.62,.018)):W.append(tup([[*(hb+V(np.sin(t)*r,.03,np.cos(t)*r)),k] for t in np.linspace(-1.62,1.62,60)],None,12,1))
    W+=[(lambda m:(m[0]@don(90).T+hb+V(0,.0,0),m[1]))(torna([(.0005,-.10),(.24,-.09),(.27,-.03),(.25,.03),(.16,.05),(.0005,.06)],90,kes=lambda a,t:1+.05*np.sign(np.sin(a*12)),n=5))];Y.ekle(birles(W),DM,'Anahtar halesi')
    # ---- dev anahtar-topuz
    ek=birim(V(-.10,-.05,1));sb=c1-ek*1.74;Mk=cer(ek,(-1,-.35,0));tb=[];Kp=[]
    sap=torna([(.0005,.0),(.05,.03),(.085,.09),(.055,.15),(.050,.20),(.046,.9),(.060,.93),(.060,.97),(.046,1.0),(.046,2.2),(.075,2.24),(.095,2.30),(.075,2.36),(.055,2.40),(.055,3.30),(.080,3.33),(.080,3.38),(.050,3.42),(.0005,3.52)],40,n=4,kes=lambda a,t:1+.05*np.sin(a*6+t*90)*((t>.10)&(t<.62)));tb.append(sap)
    for x,z,w,h,dy in((.0,2.62,.52,.075,.060),(.0,2.95,.40,.070,.060),(.40,2.78,.13,.24,.055),(.17,3.18,.30,.060,.055),(-.02,2.78,.20,.10,.05)):tb.append(cubuk((x+w/2+.04,0,z),(w/2,dy,h/2)))
    for z in(2.50,2.70,2.90,3.10):tb.append(koni((-.04,0,z),(-.30,0,z+.06),.045,10,(0,0,-.02)))
    Y.ekle(birles([(v@Mk.T+sb,f) for v,f in tb]),DM,'Anahtar topuz',alt=0,pah=.007);kz=[]
    for x,z in((.12,2.62),(.46,2.62),(.12,2.95),(.36,2.95),(.42,2.82)):
        for y in(-1,1):kz.append(((x,y*.058,z),(0,y,0)))
    q=percin([p for p,_ in kz],[n for _,n in kz],.017);Y.ekle((q[0]@Mk.T+sb,q[1]),PR,'Anahtar topuz');Y.ekle((lambda m:(m[0]@Mk.T+sb,m[1]))(birles([halat([[np.cos(t*60)*.052,np.sin(t*60)*.052,1.34+.52*t] for t in np.linspace(0,1,130)],.0085,1,2,1,8)])),DR,'Anahtar topuz')
    # ---- sol el: zincirde asılı küçük kafes, içinde kurukafa ve mumlar
    zz=V(.86,-.68,1.50);zt=V(.90,-.72,.98);Y.ekle(agir_zincir([zz+V(0,0,.14),zz+V(.0,-.035,.02),zz+V(.02,-.02,-.2),zt+V(0,0,.34)],.036,.0115),PS,'Kafes fener');F=[]
    for i in range(10):a=i*PI/5;c,s=np.cos(a),np.sin(a);F.append(tup([[*(zt+V(c*r,s*r,z)),.0085] for r,z in((.05,.30),(.13,.24),(.165,.10),(.165,-.12),(.12,-.22),(.02,-.26))],None,8,5))
    F+=[halka(zt+V(0,0,z),r,k,(0,0,0),60,10) for z,r,k in((.24,.13,.012),(.10,.166,.009),(-.12,.166,.014))]+[torna([(.0005,-.14),(.16,-.135),(.165,-.115),(.0005,-.11)],50,zt),torna([(.055,.28),(.075,.30),(.05,.33),(.022,.36),(.0005,.37)],24,zt,n=3),koni(zt+V(0,0,-.24),zt+V(0,0,-.42),.028,12)];Y.ekle(birles(F),DM,'Kafes fener')
    Y.ekle(koy(ku,zt+V(0,.0,-.02),don(-8,0,-20),.80),KM,'Kafes fener');mm,fl=[],[]
    for i in range(7):a=i*.9+.3;m,ft,tp=mum(zt+V(np.cos(a)*.11,np.sin(a)*.11,-.112),.018,g.uniform(.06,.14),i);mm+=[m];fl.append(alev(tp,1.0))
    Y.ekle(birles(mm),MU,'Kafes fener');Y.ekle(birles(fl),AL,'Kafes fener');Y.isikla(zt+V(0,-.05,.06),0xFFA050,5,.05)
    # ---- kemer, anahtar destesi, deri önlük, cüppe
    KB=lambda a:V(np.cos(a)*.47,-.06+np.sin(a)*.42,1.36);t=np.linspace(0,2*PI,90);Y.ekle(tup([[*KB(a),.052] for a in t],None,16,1,lambda a,t:1+.05*np.sin(t*300)),DR,'Kemer');Y.ekle(birles([agir_zincir([KB(a)+V(0,0,-.07+.03*np.sin(a*5)) for a in t],.032,.010,1)]),PS,'Zincirler')
    Mb=cer((0,-1,.05));kf=birles([torna([(.0005,.035),(.07,.032),(.115,.018),(.13,-.02)],80,n=5)]);v=kf[0];r=np.hypot(v[:,0],v[:,1]);v[:,2]+=.008*oyma(np.arctan2(v[:,1],v[:,0])*3,r*40)*(r>.05);Y.ekle((v@Mb.T+V(0,-.505,1.36),kf[1]),PR,'Kemer');Y.ekle(koy(ku,(0,-.56,1.36),don(-5),.55),KM,'Kemer')
    AK=[];AK2=[];HL=[]
    for i in range(54):
        a=g.uniform(-PI*.98,.0) if i<44 else g.uniform(0,PI);p=KB(a)+V(np.cos(a)*.05,np.sin(a)*.05,-.05);b=g.uniform(.15,.34);d=birim(V(np.cos(a)*g.uniform(.0,.35)+g.normal()*.08,np.sin(a)*g.uniform(.02,.25),-1));m=anahtar(b,i%3,8);v=np.asarray(m[0])+V(0,0,.30*b);w=g.uniform(0,6.28);R=cer(d,(np.cos(w),np.sin(w),0));(AK if i%3 else AK2).append((v@R.T+p,m[1]));HL.append(halka(p,.030,.0045,(g.uniform(0,90),90,g.uniform(0,180)),22,7))
    Y.ekle(birles(AK),PS,'Anahtar destesi');Y.ekle(birles(AK2),PR,'Anahtar destesi');Y.ekle(birles(HL),DM,'Anahtar destesi')
    Y.ekle(bant([(0,-.49,1.36),(0,-.60,1.12),(0,-.60,.86),(0,-.56,.58),(0,-.60,.34)],[.24,.29,.31,.33,.30],(1,0,0),3,160,320,.035,taban=.88,oy=.12,sik=7),DR,'Önlük',kal=.012)
    Y.ekle(cuppe((0,.0),.43,.66,1.38,.16,13,.12,-42,222,toh=5,on=.94,taban=.82,oy=.20,delik=.18),BZ,'Etek',kal=.006);Y.ekle(cuppe((0,.0),.46,.62,1.36,.62,17,.10,-62,-8,toh=8,on=.94,nu=220,taban=.8,oy=.2,sik=5),DR,'Etek',kal=.010);Y.ekle(cuppe((0,.0),.46,.62,1.36,.66,17,.10,188,242,toh=9,on=.94,nu=220,taban=.8,oy=.2,sik=5),DR,'Etek',kal=.010)
    Y.ekle(cuppe((0,.10),.52,1.02,2.50,.06,10,.13,14,166,toh=12,on=.80,us=1.1,nu=520,nv=300,taban=.86,oy=.16,delik=.20),BZ,'Pelerin',kal=.006)
    # ---- çizmeler
    zirhla(Y,[boru_zirh(V(*k_)+V(0,.0,-.06),V(*a)+V(0,0,.02),.185,.135,.10,.004) for s,k_,a in LB]+[omuzluk(V(*k_)+V(0,-.10,.02),(.05*s,-1,.10),.175,2,s,.004) for s,k_,a in LB],DM,PR,PR,'Çizme');CZ=Alan((-.8,-.75,-.01),(.8,.45,.34),.0045)
    for s,k_,a in LB:
        for i in range(5):CZ.el((a[0]*(1+.02*i),a[1]+.06-.105*i,.10-.006*i),(.155-.008*i,.10,.115-.012*i),(12,0,0),.006)
        CZ.kutu((a[0]*1.04,a[1]-.15,.022),(.140,.29,.022),yu=.02,k=.01)
    Y.ekle(CZ.ag(0,.002,20,lambda v,n:cizik(v,n,1.4,.002)),DM,'Çizme')
    Y.bag={'Omuzluk':'kol','Kolluk':'kol','Anahtar halesi':'hale!','Anahtar topuz':'topuz!','Kafes fener':'fener!','Baş':'omurga!','Kafes':'omurga!','Mahzen kapısı':'omurga','Kemer':'omurga','Anahtar destesi':'omurga'}
    Y.kem=[('omurga',[(0,.06,1.38),(0,-.02,1.70),(0,.0,2.08),(0,.0,2.48),(0,-.16,2.66),(0,-.26,2.98)])]+[('kol',[(om[0]*s,.02,2.42),e,h,tuple(V(*h)+(V(-1.02,-.84,1.80)-V(*KL[0][2]) if s<0 else V(.0,-.20,-.14)))]) for s,e,h in KL]+[('bacak',[(.22*s,.04,1.40),k_,a,(a[0]*1.04,a[1]-.34,.05)]) for s,k_,a in LB]+[('topuz',[tuple(sb+ek*.9),tuple(sb+ek*2.0),tuple(sb+ek*3.3)]),('fener',[tuple(zz+V(0,0,-.05)),tuple(zt+V(0,0,.22)),tuple(zt+V(0,0,-.30))]),('hale',[tuple(hb),(0,.52,3.3)])]
    Y.baba={'topuz':'kol','fener':'kol'};Y.kes={'topuz':[(0,.0)],'fener':[(0,.1)],'hale':[(0,.08)]};Y.ic='et';Y.oz=900;Y.yogun={'hale':.25,'topuz':.8,'fener':1.3};Y.sonum=[.2,2.2]
    Y.zayif=['Göğsündeki mahzen kapısı: üç kilidi kırılınca açılır, içindeki kor savunmasız kalır'];Y.kam=dict(aci=-24,lens=55);Y.ayr=[((0,-.3,2.80),2.6,-18,2),((0,-.4,1.95),3.4,-22,0),((.0,.2,3.30),4.6,-14,-6),((.5,-.6,1.20),3.6,24,4)];return Y
