"""Rothgar, Kılıç Mezarı: sırtına onlarca kılıç saplanmış, sancakları yırtık dev şövalye. Boy ~4,5 m."""
from arac import *
def kur():
    Y=Boss();g=rs(808)
    DM=mlz('dm','demir',0x504C4A,0x211E1E,0x9C948C,ol=4.5,bump=.28,ruf=.36);D2=mlz('d2','demir',0x34302F,0x141212,0x746C66,ol=4.5,bump=.28,ruf=.42);PS=mlz('ps','pas',0x6A4030,0x2E1A13,0xA87450,ol=6,bump=.4);PR=mlz('pr','pirinc',0x9A7A48,0x4A3216,0xD4B074,ol=7);CL=mlz('cl','demir',0x6E6A68,0x343130,0xC0B8B0,ol=5,bump=.2,ruf=.28);BZ=mlz('bz','bez',0x5A1E20,0x240A0C,0x92403C,ol=4,bump=.4);B2=mlz('b2','bez',0x2E2A2A,0x121010,0x5C5450,ol=4,bump=.4);B3=mlz('b3','bez',0x4A5450,0x1C2422,0x82908A,ol=4,bump=.4);DR=mlz('dr','deri',0x4A3224,0x1C110C,0x7E583E);KM=mlz('km','kemik',0xBCAA88,0x5E4E38,0xE6D8B8,ol=9);KR=mlz('kr','',0,parla=0xFF5A1C,guc=9,lav=1);GZ=mlz('gz','',0,parla=0xFF7A2A,guc=24);KG=mlz('kg','sac',0x4A3E36,0x1C1613,0x8E7E6E,ol=9);ZH=mlz('zh','demir',0x3E3A38,0x181616,0x7E7670,ol=12,ruf=.45)
    # ---- iç gövde: zincir zırh dokulu
    hl=lambda v,n:.0050*np.abs(np.sin(v[:,2]*150+np.sin((v[:,0]+v[:,1])*150)*1.2))
    A=Alan((-1.35,-1.2,.10),(1.35,.85,3.35),.0072);om=V(.58,.04,2.66);A.el((0,.06,1.56),(.31,.24,.24),k=.1);A.boru([[0,.06,1.56,.27],[0,.02,1.92,.27],[0,.0,2.32,.34],[0,.02,2.62,.28]],k=.12,n=4);A.el((0,.0,2.40),(.44,.30,.36),k=.1);A.boru([[0,.02,2.6,.18],[0,-.12,2.86,.14]],k=.1)
    for s in(-1,1):A.boru([[.56*s,.06,2.68,.16],[.26*s,.10,2.82,.14],[0,.02,2.84,.15]],k=.1)
    KL=[(-1,(-.96,-.04,2.20),(-.58,-.66,2.10)),(1,(1.02,.06,2.16),(1.06,-.36,1.66))];LB=[(-1,(-.38,-.18,.92),(-.46,.10,.22)),(1,(.36,-.10,.92),(.46,-.16,.22))]
    for s,e,h in KL:uzuv(A,(om[0]*s,.04,2.64),e,h,.170,k=.06,kas=.8,ince=.8)
    for s,k,a in LB:uzuv(A,(.22*s,.06,1.52),k,a,.205,k=.07,kas=.7,ters=-1,ince=.8)
    Y.ekle(A.ag(0,.003,6,hl),ZH,'Beden')
    # ---- göğüs zırhı: iki yarım, oymalı, ortadan yarılmış; yarıktan kor
    v,f,_=levha([(.30,.0),(.335,.10),(.42,.30),(.485,.52),(.47,.70),(.38,.86),(.25,.94)],180,760,sus=.0070,n=30,sk=27);v=v*V(1.,.80,1)+V(0,-.0,1.92);v[:,1]-=.10*np.exp(-((v[:,0])/.20)**2-((v[:,2]-2.42)/.26)**2)*(v[:,1]<0);c=np.array(v)[np.array(f)].mean(1);yr=np.abs(c[:,0]-.05-.05*np.sin(c[:,2]*13)-.035*gur(c,9,3)-(c[:,2]-2.3)*.18);acik=(yr<.016+.030*np.clip(1-np.abs(c[:,2]-2.40)/.30,0,1))&(c[:,1]<0)&(c[:,2]>2.06)&(c[:,2]<2.72);f=np.array(f);Y.ekle((v,f[~acik]),DM,'Göğüslük',kal=.024);Y.ekle(koy(kure((0,0,0),1.,40),(0,.0,0),np.diag([.40,.33,.36]))if False else (kure((0,-.06,2.40),(.33,.29,.32),50)),KR,'Göğüslük');Y.isikla((.06,-.62,2.40),0xFF5A1C,3.,.05)
    L=[]
    for z in(1.93,2.86):k=(.302 if z<2 else .262);L.append(tup([[np.cos(a)*k,np.sin(a)*k*.82,z,.022] for a in np.linspace(0,2*PI,90)],None,12,1))
    for s in(-1,1):L.append(tup([[.10*s,-.285,1.97,.012],[.26*s,-.35,2.26,.014],[.33*s,-.36,2.50,.014],[.24*s,-.30,2.76,.012]],None,10,10))
    Y.ekle(birles(L),PR,'Göğüslük');pz=[(s*x,y,z) for s in(-1,1) for x,y,z in((.16,-.335,2.06),(.30,-.36,2.36),(.33,-.35,2.60),(.22,-.31,2.80),(.40,-.20,2.40),(.38,-.18,2.62))];Y.ekle(percin(pz,[birim(V(p[0],p[1]*1.6,0)) for p in pz],.017),PR,'Göğüslük')
    LK=[]
    for k in range(5):v,f,_=levha([(.322+.028*k,.02),(.350+.030*k,-.06),(.365+.032*k,-.135)],180,300,sus=.004,n=8,sk=20);LK.append((v*V(1,.86,1)+V(0,.03,1.94-.098*k),f))
    Y.ekle(birles(LK),D2,'Etek zırhı',kal=.014)
    for s in(-1,1):   # uyluk levhaları
        for k in range(4):v,f,_=levha([(.27+.012*k,.03),(.30+.012*k,-.08),(.305+.012*k,-.17)],68,130,sus=.005,n=8,sk=22);v=v@don(-8-2*k,0,24*s).T;LK2=(v*V(1,.85,1)+V(.17*s,.02-.03*k,1.50-.135*k),f);Y.ekle(LK2,DM,'Etek zırhı',kal=.014)
    # ---- omuz, kol, bacak zırhları
    zirhla(Y,[omuzluk((.62*s,.03,2.80),(.88*s,-.08,.58),.37 if s<0 else .33,6,s,.0085,7 if s<0 else 0) for s in(-1,1)],DM,PR,PR,'Omuzluk')
    zirhla(Y,[boru_zirh(V(*e)+(V(*h)-V(*e))*.12,V(*e)+(V(*h)-V(*e))*.90,.150,.104,.12,.005) for s,e,h in KL]+[boru_zirh(V(om[0]*s,.04,2.64)*.45+V(*e)*.55,V(om[0]*s,.04,2.64)*.12+V(*e)*.88,.152,.136,.05,.004) for s,e,h in KL]+[omuzluk(V(*e)+V(.03*s,.06,0),(.55*s,.85,.05),.158,3,s,.004) for s,e,h in KL],D2,PR,PR,'Kolluk')
    zirhla(Y,[boru_zirh(V(*k)+V(0,0,-.08),V(*a)+V(0,0,.0),.170,.120,.14,.006) for s,k,a in LB]+[omuzluk(V(*k)+V(0,-.09,.03),(.06*s,-1,.12),.172,4,s,.005) for s,k,a in LB]+[boru_zirh(V(.22*s,.06,1.52)*.35+V(*k)*.65,V(.22*s,.06,1.52)*.10+V(*k)*.90,.185,.168,.04,.004) for s,k,a in LB],DM,PR,PR,'Bacaklık');P_=[]
    for s,k,a in LB:   # demir ayak: burnu sivri, katlı
        y=birim(V(.16*s,-1,0));M=np.column_stack([np.cross(y,[0,0,1.]),y,V(0,0,1)])
        for i in range(8):t=i/7;r=.142-.055*t;v,f,_=levha([(r*1.06,.0),(r,.05),(r*.96,.085)],90,70,n=5);v=np.column_stack([v[:,0],-v[:,2],-v[:,1]*(.95-.45*t)]) ;P_.append((v@np.column_stack([M[:,0],-M[:,1],M[:,2]]).T*1.+V(*a)*V(1,1,0)+y*(-.05+.060*i)+V(0,0,.0),f))
        P_.append(koni(V(*a)*V(1,1,0)+y*.42+V(0,0,.030),V(*a)*V(1,1,0)+y*.62+V(0,0,.05),.045,14,(0,0,.01)));P_.append(tup([[*(V(*a)*V(1,1,0)-y*.10+V(0,0,.012)),.10],[*(V(*a)*V(1,1,0)+y*.40+V(0,0,.012)),.05]],None,20,2,lambda a_,t:1.));q=V(*a)*V(1,1,0)-y*.12+V(0,0,.12);P_+=[koni(q,q-y*.20+V(0,0,.03),.018,10)]+[koni(q-y*.20+V(0,0,.03),q-y*.20+V(0,0,.03)+V(np.cos(b)*.0,0,0)+M[:,0]*0+birim(-y*np.cos(b)+V(0,0,1)*np.sin(b))*.07,.010,8) for b in np.arange(8)*PI/4]
    Y.ekle(birles([(np.clip(v,[-9,-9,.0],9),f) for v,f in P_]),D2,'Bacaklık',kal=.008)
    # ---- miğfer: gagalı vizör, kırık taç, kor gözler, boynuz
    O=V(0,-.20,3.02);R=don(10,0,-10);P=lambda x,y,z:O+R@V(x,y,z);v,f,_=levha([(.165,-.16),(.180,-.08),(.182,.02),(.172,.11),(.13,.19),(.06,.228),(.002,.236)],180,420,sus=.004,n=18,sk=34);v=v*V(.92,1.08,1);fr=v[:,1]<0;v[:,1]-=fr*(.085*np.exp(-(v[:,0]/.055)**2)*np.clip(1-np.abs(v[:,2]+.03)/.16,0,1));v[:,2]+=.030*np.exp(-(v[:,0]/.022)**2)*np.clip((v[:,2]-.04)/.1,0,1);f=np.array(f);c=v[f].mean(1);gzk=(c[:,1]<-.03)&(np.abs(c[:,2]-(.030+.22*np.abs(c[:,0])))<.0135)&(np.abs(c[:,0])>.016)&(np.abs(c[:,0])<.135);nf=np.zeros(len(c),bool)
    for s in(-1,1):
        for i in range(5):nf|=(c[:,1]<-.05)&(np.abs(c[:,0]-s*(.040+.018*i))<.0050)&(np.abs(c[:,2]+.075-.006*i)<.034-.003*i)
    Y.ekle((v@R.T+O,f[~(gzk|nf)]),DM,'Miğfer',kal=.012);Y.ekle(kure(O,(.125,.135,.150),30),mlz('ks','bez',0x050404,0x020202,0x080606),'Miğfer');Y.ekle(birles([kure(P(s*.062,-.150,.044),(.026,.012,.012),20,(0,12*s,0)) for s in(-1,1)]),GZ,'Miğfer');Y.isikla(P(0,-.30,.04),0xFF7A2A,1.2,.03);L,L2=[],[]
    L.append(tup([[*P(np.sin(a)*.174,-np.cos(a)*.204,.105),.017] for a in np.linspace(0,2*PI,80)],None,12,1));L.append(tup([[*P(np.sin(a)*.170,-np.cos(a)*.200,-.150),.013] for a in np.linspace(0,2*PI,80)],None,12,1))
    for i in range(11):
        a=np.radians(-150+30*i);h=(.30 if i==5 else .22 if i%2 else .14)*(1 if i not in(2,8) else .45);b=V(np.sin(a)*.176,-np.cos(a)*.206,.105);u=V(np.sin(a)*.25,-np.cos(a)*.25,1);w=V(np.cos(a),np.sin(a),0);L2.append(birles([koni(P(*b),P(*(b+u*h)),.030,12),koni(P(*(b+u*h*.35)),P(*(b+u*h*.62+w*.045)),.012,8),koni(P(*(b+u*h*.35)),P(*(b+u*h*.62-w*.045)),.012,8),kure(P(*(b+u*.02)),.022,14)]))
    Y.ekle(birles(L+L2),PR,'Miğfer');v,f,_=levha([(.24,.0),(.255,.07),(.235,.15),(.22,.19)],180,260,sus=.005,n=10,sk=24);Y.ekle((v*V(1,.95,1)+V(0,-.06,2.74),f),D2,'Miğfer',kal=.014);Y.ekle(tup([[np.cos(a)*.222,-.06+np.sin(a)*.211,2.93,.013] for a in np.linspace(0,2*PI,80)],None,10,1),PR,'Miğfer')
    # ---- sırttaki kılıçlar: otuz dört kılıç yelpaze hâlinde; bazıları kırık, bazılarında sancak
    CK,HK,DK,UC,PZ=[],[],[],[],[]
    for i in range(38):
        t=(i%19)/18*2-1;sr=i//19;a=t*(1.28 if sr==0 else 1.02)+g.normal()*.05;b=g.uniform(1.0,1.65)*(1.10-.22*abs(t))*(1.0 if sr==0 else .86);d=birim(V(np.sin(a),.42-.30*sr+.1*g.normal(),np.cos(a)*(1.)+.10));kk=V(t*.40,.24-.08*sr,2.34+.22*np.cos(a)+.05*sr);en=g.uniform(.030,.052)
        S,H_,D_=kilic(b*.62+.35,en,.009,g.uniform(.13,.22),g.uniform(.17,.26),tip=int(g.integers(0,3)));M=cer(d,(np.cos(a+g.uniform(-.5,.5)),g.uniform(-.4,.4),-np.sin(a)));p=kk+d*b*.95;K=lambda m:(m[0]@M.T+p,m[1]);(PZ if i%3==0 else CK).append(K(S));HK.append(K(H_));DK.append(K(D_));UC.append((p,d,M))
    Y.ekle(birles(CK),CL,'Kılıçlar');Y.ekle(birles(PZ),PS,'Kılıçlar');Y.ekle(birles(HK[::2]),PR,'Kılıçlar');Y.ekle(birles(HK[1::2]),D2,'Kılıçlar');Y.ekle(birles(DK),DR,'Kılıçlar')
    ky=kurkcu=None
    for j,i in enumerate((2,6,12,16,22,33)):   # yırtık sancaklar
        p,d,M=UC[i];x=p[0];yn=birim(V(1,.15*np.sign(x),0));l=g.uniform(.75,1.25);q=[p+V(0,.02,.02),p+V(.03*np.sign(x),.05,-l*.35),p+V(.08*np.sign(x),.10,-l*.70),p+V(.05*np.sign(x),.05,-l)];Y.ekle(bant(q,[.13,.135,.14,.12],yn,j+20,90,260,.045,taban=.80,oy=.24,sik=6,delik=.18),(BZ,B2,B3)[j%3],'Sancak',kal=.004)
    Y.ekle(birles([halat([UC[i][0]+V(0,-.02,0),(UC[i][0]+UC[i+3][0])/2+V(0,-.03,-.16),UC[i+3][0]+V(0,-.02,0)],.0075,10,3,9,9) for i in(1,5,9,13)]),DR,'Sancak')
    # ---- kürk yaka ve pelerin
    kp,kd,ko=[],[],[]
    for i in range(1500):
        a=g.uniform(-.55,PI+.55);r=g.uniform(.86,1.14);p=V(np.cos(a)*.44*r,.04+np.sin(a)*.32*r,2.86-.16*abs(np.cos(a))**2-.10*(r-1)*5*.4);kp.append(p);kd.append(birim(V(np.cos(a)*1.,np.sin(a)*1.,-.9)+g.normal(size=3)*.35));ko.append(g.uniform(.12,.24))
    Y.ekle(cogalt(tup([[0,0,0,.05],[.06,0,.4,.075],[.03,0,.75,.05],[-.05,0,1.,.004]],None,5,3),np.array(kp),np.array(kd),np.array(ko)),KG,'Kürk');Y.ekle(cuppe((0,.10),.40,.98,2.74,.03,12,.15,12,168,toh=21,on=.80,us=1.1,nu=820,nv=460,taban=.84,oy=.20,sik=15,delik=.16,burus=.013),BZ,'Pelerin',kal=.006)
    # ---- tabard, kemer, kurukafa, zincirler
    Y.ekle(bant([(0,-.335,1.88),(0,-.42,1.60),(0,-.44,1.20),(-.02,-.42,.80),(-.03,-.50,.42)],[.150,.165,.175,.18,.17],(1,0,0),7,130,420,.035,taban=.84,oy=.18,sik=6,delik=.10),BZ,'Tabard',kal=.006);q=egri([(0,-.345,1.86),(0,-.43,1.60),(0,-.45,1.20)],20);Y.ekle(birles([kilic(.50,.024,.006,.085,.11)[0],kilic(.50,.024,.006,.085,.11)[1]]) and (lambda m:(m[0]@cer((0,.02,1)).T+V(0,-.462,1.62),m[1]))(birles(kilic(.50,.026,.008,.10,.12)[:2])),PR,'Tabard')
    KB=lambda a:V(np.cos(a)*.355,.03+np.sin(a)*.305,1.92);Y.ekle(tup([[*KB(a),.042] for a in np.linspace(0,2*PI,90)],None,14,1,lambda a,t:1+.05*np.sin(t*300)),DR,'Kemer');MB=cer((0,-1,.05));v,f=torna([(.0005,.030),(.06,.028),(.100,.014),(.108,-.012)],90,n=5);r=np.hypot(v[:,0],v[:,1]);v[:,2]+=.007*oyma(np.arctan2(v[:,1],v[:,0])*4,r*48)*(r>.045);Y.ekle((v@MB.T+V(0,-.330,1.92),f),PR,'Kemer');Y.ekle(koy(kurukafa(),(0,-.365,1.92),don(-6),.46),KM,'Kemer');Y.ekle(birles([agir_zincir([KB(a)+V(0,-.02,-.02),KB(a+.35)+V(0,-.07,-.20-.05*i),KB(a+.75)+V(0,-.02,-.02)],.026,.0080) for i,a in enumerate((-2.9,-2.35,-1.45,-.95))]),PS,'Kemer')
    yer=[KB(a)+V(np.cos(a)*.06,np.sin(a)*.06,-.24-.10*(i%2)) for i,a in enumerate((-2.75,-2.35,-.85,-.42))];Y.ekle(cogalt(kurukafa(),yer,np.stack([don(6,0,np.degrees(a)+90) for a in(-2.75,-2.35,-.85,-.42)]),.72),KM,'Kemer')
    # ---- büyük kılıç: yere saplı, iki el? sağ el kabzada, sol yumruk sarkık (gürzlü zincir)
    H=Alan((-1.0,-1.25,1.25),(1.4,-.05,2.55),.0042);kc=V(-.50,-.86,2.10);T=[kavra(H,kc,(.02,.03,1),KL[0][2],2.15,.034)];zc=V(1.10,-.52,1.56);T.append(kavra(H,zc,(.15,-.05,1),KL[1][2],2.05,.034));H.boru([[*KL[0][2],.085],[-.56,-.74,2.10,.088]],k=.05);H.boru([[*KL[1][2],.085],[1.08,-.44,1.61,.088]],k=.05);Y.ekle(H.ag(0,.001,14,lambda v,n:.004*np.abs(np.sin(v[:,2]*90))),D2,'Beden')
    ek=birim(V(.02,.03,1));Mk=cer(ek,(1,-.30,0));K=lambda m:(m[0]@Mk.T+kc-ek*.20,m[1]);S,Hk,D=kilic(1.98,.155,.026,.40,.50,tip=1);Y.ekle(K(S),CL,'Büyük kılıç');Y.ekle(K(Hk),PR,'Büyük kılıç');Y.ekle(K(D),DR,'Büyük kılıç');L=[];L2=[]
    for sy in(-1,1):
        L2.append(tup([[.0,sy*.0125,-.12,.006],[.010,sy*.0135,-.5,.007],[-.010,sy*.0125,-.95,.006],[.004,sy*.011,-1.45,.004]],None,8,12))
        for i in range(10):z=-.20-.125*i;L2.append(tup([[-.026,sy*.0165,z,.0032],[.024,sy*.0165,z+.045,.0036],[-.018,sy*.0165,z+.085,.0030]],None,7,4))
    Y.ekle(K(birles(L2)),KR,'Büyük kılıç');Y.ekle(K(koy(kurukafa(),(0,-.035,-.015),don(-4),.62)),KM,'Büyük kılıç');Y.ekle(K(birles([koni((s*.135,0,-.18-.0*i),(s*.30,0,-.10),.030,10) for s in(-1,1) for i in range(1)]+[tup([[s*.40,0,.045,.022],[s*.47,0,.09,.018],[s*.46,0,.16,.003]],None,12,6) for s in(-1,1)])),PR,'Büyük kılıç')
    Y.ekle(agir_zincir([zc+V(.03,-.01,.16),zc,zc+V(-.02,.01,-.18),V(1.14,-.62,.95),V(1.10,-.66,.48)],.052,.016),PS,'Gürz');gm=V(1.10,-.66,.30);Y.ekle(kure(gm,.165,44),D2,'Gürz');fi=np.arccos(1-2*(np.arange(34)+.5)/34);th=PI*(1+5**.5)*np.arange(34);d=np.column_stack([np.cos(th)*np.sin(fi),np.sin(th)*np.sin(fi),np.cos(fi)]);Y.ekle(cogalt(koni((0,0,-.1),(0,0,1),.26,12),gm+d*.155,d,.125),CL,'Gürz');Y.ekle(birles([halka(gm,.168,.013,rt,70,10) for rt in((0,0,0),(90,0,0),(90,0,90))]),PR,'Gürz')
    # yerdeki kırık kılıçlar
    L,L2=[],[]
    for i in range(15):a=g.uniform(0,2*PI);r=g.uniform(.95,1.55);p=V(np.cos(a)*r,.15+np.sin(a)*r*.8,g.uniform(.45,.85));p=p*V(1,1,1)+(V(0,.9,0) if (abs(p[0]+.35)<.45 and p[1]<0) else V(0,0,0));S,H_,D_=kilic(1.0,g.uniform(.026,.040),.008,.13,.18,tip=i%3);M=cer(birim(V(g.normal()*.28,g.normal()*.28,1)),(np.cos(a),np.sin(a),0));sv=S[0]@M.T+p;L.append((sv,[q for q in S[1] if sv[list(q),2].min()>-.03]));L2+=[(H_[0]@M.T+p,H_[1]),(D_[0]@M.T+p,D_[1])]
    Y.ekle(birles(L),PS,'Yerdeki kılıçlar');Y.ekle(birles(L2),D2,'Yerdeki kılıçlar')
    Y.bag={'Omuzluk':'kol','Kolluk':'kol','Kılıçlar':'yelpaze!','Sancak':'yelpaze!','Miğfer':'omurga!','Göğüslük':'omurga','Kemer':'omurga','Etek zırhı':'omurga','Kürk':'omurga','Tabard':'omurga','Büyük kılıç':'kılıç!','Gürz':'gürz!','Bacaklık':'bacak'}
    Y.kem=[('omurga',[(0,.06,1.52),(0,.04,1.90),(0,.0,2.32),(0,.0,2.72),(0,-.10,2.90),(0,-.20,3.25)])]+[('kol',[(om[0]*s,.04,2.64),e,h,tuple(kc if s<0 else zc)]) for s,e,h in KL]+[('bacak',[(.22*s,.06,1.52),k,a,(a[0]*1.12,a[1]-.38,.05)]) for s,k,a in LB]+[('kılıç',[tuple(kc),tuple(kc-ek*1.0),tuple(kc-ek*2.1)]),('gürz',[tuple(zc),tuple(V(1.14,-.62,.95)),tuple(gm)]),('yelpaze',[(0,.22,2.45),(0,.55,3.6)])]
    Y.sabit={'Yerdeki kılıçlar'};Y.baba={'kılıç':'kol','gürz':'kol'};Y.kes={'kılıç':[(0,.0)],'gürz':[(0,.10)],'yelpaze':[(0,.1)]};Y.ic='kor';Y.oz=1200;Y.yogun={'yelpaze':.25,'kılıç':.8,'gürz':.8};Y.sonum=[.25,2.5]
    Y.zayif=['Göğüs zırhındaki yarık: sırtından her kılıç söküldüğünde biraz daha açılır'];Y.kam=dict(aci=-22,lens=54,alcak=.24);Y.ayr=[((0,-.2,3.02),3.0,-18,0),((0,-.2,2.40),3.2,-20,0),((0,.3,3.30),4.6,-14,-4),((-.5,-.8,1.95),3.2,-26,2)];return Y
