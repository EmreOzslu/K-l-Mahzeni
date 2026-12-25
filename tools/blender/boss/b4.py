"""Ismere, Diken Kraliçe: sekiz örgü dikenli bacak, karnı dev kara gül, üstü ağaç kabuklu kraliçe; altında dikene sarılmış şövalyeler. Boy ~4,2 m."""
from arac import *
def kur():
    Y=Boss();g=rs(404)
    TN=mlz('tn','et',0xB8B49C,0x6E7058,0xE2DEC8,ol=8,bump=.35,sss=.14,ruf=.45,cat=.25);KB=mlz('kb','kabuk',0x4A3A2C,0x18120D,0x8A745A,ol=5,ruf=.75);DL=mlz('dl','kabuk',0x3A2C26,0x120D0B,0x7A6250,ol=7,esn=.5,ruf=.65,cat=.4);DK=mlz('dk','kemik',0x6A3A30,0x2A1210,0xC89A80,ol=9,ruf=.35);GU=mlz('gu','et',0x5E1420,0x22060C,0xA8323E,ol=5,bump=.3,ruf=.5,sss=.12,cat=.05);G2=mlz('g2','et',0x8A2A30,0x3A0C12,0xD0686A,ol=9,bump=.3,ruf=.55,sss=.15,cat=.05);YP=mlz('yp','deri',0x3E4A2A,0x181E10,0x7A8450,ol=7,bump=.5,ruf=.6);YS=mlz('ys','sac',0x46522E,0x1A200F,0x828E54,ol=9);SC=mlz('sc','sac',0x2A2018,0x0E0A07,0x5E4C3A,ol=12);KM=mlz('km','kemik',0xBCAC88,0x5E503A,0xE4D8B6,ol=9);DM=mlz('dm','demir',0x4A4844,0x1C1B19,0x8E8A80,ol=6);PR=mlz('pr','pirinc',0x8C734B,0x4A3014,0xC8A468);GZ=mlz('gz','',0,parla=0xD8F070,guc=6);IS=mlz('is','',0,parla=0xC4E050,guc=5);TR=mlz('tr','kemik',0x201814,0x0C0907,0x5A4838);IP=mlz('ip','bez',0x8A846C,0x4A4636,0xC0BA9E,ol=9)
    # ---- bacaklar: yukarı kalkıp inen sekiz dal örgüsü
    ck=V(0,.18,1.62);BC=[];L,D=[],[]
    for i,(a,l,y) in enumerate(((-72,1.40,1.72),(-34,1.62,1.92),(8,1.62,2.02),(46,1.50,1.95),(-160,1.55,1.86),(166,1.62,2.0),(130,1.50,1.98),(92,1.35,1.92))):
        a=np.radians(a+g.uniform(-3,3));u=V(np.cos(a),np.sin(a),0);P=[[*(ck+u*.10+V(0,0,-.05)),1.5],[*(ck+u*.42+V(0,0,.12)),1.35],[*(u*l*.52+V(0,.18,y)),1.12],[*(u*l*.70+V(0,.18,y-.10)),1.08],[*(u*l*.92+V(0,.15,1.05)),.80],[*(u*l*1.02+V(0,.12,.45)),.60],[*(u*l*1.12+V(0,.10,.0)),.18]];BC.append(P);L.append(orgu(P,.092,7,2.6,i,10,.40,14));D.append(diken_yol(P,.092,120,i,1.75,kal=.17))
        for j in range(3):   # yan sürgünler
            k=2+g.integers(0,3);p=V(*P[k][:3]);d=birim(u*g.uniform(-.2,1)+V(0,0,g.uniform(.2,1))+g.normal(size=3)*.35);q=p+d*.32+V(0,0,-.03);e=q+birim(d+g.normal(size=3)*.6)*.30;S=[[*p,.40],[*q,.26],[*e,.06]];L.append(orgu(S,.075,2,1.5,i*9+j,7));D.append(diken_yol(S,.075,18,i*7+j,1.9,kal=.18))
    Y.ekle(birles(L),DL,'Bacak');Y.ekle(birles(D),DK,'Bacak')
    # ---- karın: dev kara gül + ışıklı öz; çanak yaprakları
    gd=birim(V(0,.80,.45));M=cer(gd,(1,0,0));gc=V(0,.42,1.62);m=gul(46,1.05,34,30,3);Y.ekle((m[0]*.80@M.T+gc,m[1]),GU,'Gül karın',kal=.012);Y.ekle(koy(kure((0,0,0),.20,40),gc+gd*.28),IS,'Gül karın');Y.isikla(gc+gd*.62,0xC4E050,9,.12);yp=yaprak();P_,M_,o_=[],[],[]
    for i in range(18):a=i*2*PI/9+(.35 if i>8 else 0);d=birim(M[:,0]*np.cos(a)+M[:,1]*np.sin(a)-gd*(.15+.35*(i>8)));P_.append(gc+gd*-.22+d*.22);z=birim(gd-d*(gd@d));M_.append(np.column_stack([d,np.cross(z,d),z]));o_.append(g.uniform(.70,1.0))
    Y.ekle(cogalt(yp,P_,np.array(M_),np.array(o_)),YP,'Gül karın',kal=.008)
    # ---- gövde
    A=Alan((-1.35,-1.35,1.25),(1.35,.60,3.05),.0056);A.boru([[0,.16,1.50,.25],[0,.06,1.72,.19],[0,.02,1.98,.112],[0,-.02,2.20,.14],[0,.0,2.42,.125]],k=.06,n=4);A.el((0,-.02,2.32),(.19,.13,.17),k=.05);om=V(.265,.0,2.52)
    for s in(-1,1):A.boru([[.27*s,.0,2.52,.054],[.13*s,-.055,2.545,.030],[.02*s,-.075,2.52,.020]],k=.03,n=4);A.boru([[.25*s,.01,2.51,.055],[.10*s,.03,2.58,.055],[0,.01,2.62,.06]],k=.05);A.el((.082*s,-.110,2.30),(.080,.048,.070),k=.05)
    A.boru([[0,.0,2.52,.066],[0,-.02,2.68,.052],[0,-.05,2.78,.056]],k=.05,n=4);KL=[('kol',-1,(-.27,.0,2.52),(-.64,.04,2.24),(-.86,-.44,2.38)),('kol',1,(.27,.0,2.52),(.66,-.02,2.26),(.62,-.52,2.10)),('alt',-1,(-.20,.06,2.10),(-.62,-.10,1.80),(-.52,-.58,1.62)),('alt',1,(.20,.06,2.10),(.70,.0,1.84),(1.02,-.42,1.72))]
    for _,s,o,e,h in KL:adele(A,o,e,h,.070,k=.03);A.el(o,(.076,.07,.07),k=.045)
    kbk=lambda v,n:.0065*np.clip(1-np.abs(gur(v*V(1,1,.28),17,3))*3.0,0,1)*np.clip((gur(v,3.0,2)+(2.30-v[:,2])*1.1+.02)*4,0,1)
    v,f=A.ag(.0010,.002,9,lambda v,n:kbk(v,n)+et_yuzu(1.4,.0016)(v,n));c=v[f].mean(1);kk=(gur(c,3.0,2)+(2.30-c[:,2])*1.1+.02)>.10;Y.ekle((v,f[~kk]),TN,'Beden');Y.ekle((v,f[kk]),KB,'Beden')
    H=Alan((-1.3,-1.25,1.35),(1.35,-.2,2.75),.0036);T=[];sc=V(-.90,-.58,2.44);T.append(kavra(H,sc,(.12,-.10,1),KL[0][4],1.18,.024));T.append(el(H,KL[1][4],(-.05,-.75,.45),1.18,rot=0,ac=1.,uz=1.4,k=.014));T.append(el(H,KL[2][4],(.25,-.6,-.5),1.15,rot=30,ac=.8,uz=1.45,k=.014));T.append(el(H,KL[3][4],(.35,-.55,-.45),1.15,rot=-20,ac=.9,uz=1.45,k=.014));Y.ekle(H.ag(.0010,.0014,16,et_yuzu(2,.0016)),TN,'Beden');Y.ekle(birles(T),TR,'Beden')
    # ---- baş: yarısı yüz, yarısı kabuk; sol gözden gül bitmiş
    O=V(0,-.085,2.90);R=don(6,0,8);B=Alan((-.20,-.32,2.64),(.20,.14,3.14),.0021);gz=yuzu(B,O,1.18,(6,0,8),False,uzun=1.10);B.boru([[0,-.02,2.64,.058],[0,-.05,2.80,.064]],k=.05);yr=lambda v:np.clip((v@V(1,.25,.12)-(O@V(1,.25,.12))-.012+.05*gur(v,14,2))*60,0,1);v,f=B.ag(.0004,.0008,20,lambda v,n:yr(v)*(.0045*np.clip(1-np.abs(gur(v*V(1,1,.35),44,3))*2.6,0,1)+.001));c=v[f].mean(1);k=yr(c)>.5;Y.ekle((v,f[~k]),TN,'Baş');Y.ekle((v,f[k]),KB,'Baş');Y.ekle(kure(gz[0]+V(0,-.0035,0),.0165,26),GZ,'Baş');Y.isikla(gz[0]+V(-.01,-.10,.0),0xD8F070,.25,.02)
    kg=gul(22,.9,12,12,5);Mg=cer(R@V(.35,-1,.15));Y.ekle((kg[0]*.052@Mg.T+gz[1]+V(.004,-.016,.004),kg[1]),G2,'Baş');Y.ekle(birles([tup([[*(gz[1]+V(.01,-.02,-.02)),.004],[*(gz[1]+V(.018,-.028,-.06)),.0035],[*(gz[1]+V(.005,-.02,-.11)),.003],[*(gz[1]+V(.02,-.005,-.17)),.001]],None,7,6),tup([[*(gz[1]+V(.02,-.01,.02)),.004],[*(gz[1]+V(.035,.0,.07)),.004],[*(gz[1]+V(.02,.02,.13)),.002]],None,7,6)]),DL,'Baş')
    # ---- saç: sarmaşık + tel; taç: boynuzlu diken + güller
    Y.ekle(birles([sac_demet([(s*.03,-.10,3.02),(s*.085,.05,2.99)],[(s*.26,-.10,1.95),(s*.46,.22,1.62)],170,.0058,40+i,.07,(s*.16,.02,.10)) for i,s in enumerate((-1,1))]+[sac_demet([(-.07,.0,3.04),(.07,.07,3.0)],[(-.35,.30,1.7),(.35,.42,1.55)],150,.0060,47,.07,(0,.16,.1))]),SC,'Saç');L,D,P_,M_,o_=[],[],[],[],[]
    for i in range(12):
        s=-1 if i%2 else 1;a=s*np.radians(16+12.5*(i//2));b=O+V(np.sin(a)*.10,.02,.125+np.cos(a)*.02);l=(.78-.07*(i//2))*(1 if i//2 else 1.05);u=V(np.sin(a),.06*(i%3),np.cos(a));P=[[*b,.9],[*(b+u*l*.30+V(s*.05,-.03,0)),.75],[*(b+u*l*.62+V(s*.10,.0,.02)),.5],[*(b+u*l*.86+V(s*.03,.04,.05)),.30],[*(b+u*l+V(-s*.03,.05,.08)),.05]];L.append(orgu(P,.026,3,2.5,i+90,8,.55,9));D.append(diken_yol(P,.026,26,i+60,2.6))
        for j in range(2):k=1+j;p=V(*P[k][:3]);d=birim(u+V(s*g.uniform(.2,.9),g.uniform(-.4,.3),g.uniform(-.2,.6)));S=[[*p,.45],[*(p+d*.12),.34],[*(p+d*.20+V(0,0,.09)),.04]];L.append(orgu(S,.024,2,1.4,i*3+j,7));D.append(diken_yol(S,.024,8,i*5+j,2.4))
    L.append(orgu([[*(O+V(np.sin(a)*.098,-np.cos(a)*.115,.105+.012*np.sin(a*3))),1.] for a in np.linspace(0,2*PI,14)],.021,4,5,3,8,.55,10));Y.ekle(birles(L),DL,'Taç');Y.ekle(birles(D),DK,'Taç')
    for i in range(9):a=np.radians(-100+25*i);p=O+V(np.sin(a)*.125,-.075*np.cos(a)-.06,.125+.045*np.cos(a));P_.append(p);M_.append(cer(birim(V(np.sin(a),-.9,.55))));o_.append(g.uniform(.036,.062))
    Y.ekle(cogalt(kg,P_,np.array(M_),np.array(o_)),G2,'Taç')
    # ---- korse ve yaka: yaprak pullu, omuzda gül demetleri, dikenli yaka yelpazesi
    P_,M_,o_=[],[],[]
    for r in range(13):
        z=2.36-.058*r;w=np.interp(z,[1.58,1.78,1.98,2.20,2.40],[.255,.200,.125,.155,.200]);d=w*.80;n=20
        for i in range(n):
            a=(i+.5*(r%2))*2*PI/n;q=V(np.cos(a)*w,.0+np.interp(z,[1.58,1.98,2.4],[.13,.02,-.01])+np.sin(a)*d,z)
            if z>2.30 and np.sin(a)<-.5 and abs(np.cos(a))<.25:continue
            nr=birim(V(np.cos(a),np.sin(a)*1.2,.25));dn=birim(V(np.cos(a)*.28,np.sin(a)*.28,-1));z_=birim(nr-dn*(nr@dn));P_.append(q+nr*.010);M_.append(np.column_stack([dn,np.cross(z_,dn),z_]));o_.append(.105*g.uniform(.9,1.15))
    Y.ekle(cogalt(yaprak(7,8),P_,np.array(M_),np.array(o_)),YP,'Korse',kal=.004);L,D,P_,M_,o_=[],[],[],[],[]
    for i in range(15):
        a=np.radians(-105+15*i);b=V(np.sin(a)*.23,.10,2.50+.02*np.cos(a));l=.52+.16*np.cos(a);u=V(np.sin(a)*1.05,.42,.35+.75*np.cos(a));P=[[*b,.8],[*(b+u*l*.4+V(0,.06,0)),.6],[*(b+u*l*.8+V(0,.02,.0)),.35],[*(b+u*l*1.02+V(0,-.10,.02)),.05]];L.append(orgu(P,.024,3,2,i+20,8));D.append(diken_yol(P,.024,18,i+30,2.6));Q=egri(P,8)
        for j in range(3):p=Q[int(len(Q)*(.35+.22*j)),:3];d=birim(u+g.normal(size=3)*.5);z_=birim(V(0,-1,.3)-d*(V(0,-1,.3)@d));P_.append(p);M_.append(np.column_stack([d,np.cross(z_,d),z_]));o_.append(g.uniform(.12,.22))
    Y.ekle(birles(L),DL,'Yaka');Y.ekle(birles(D),DK,'Yaka');Y.ekle(cogalt(yp,P_,np.array(M_),np.array(o_)),YP,'Yaka',kal=.003);P_,M_,o_=[],[],[]
    for s in(-1,1):
        for i in range(7):P_.append(V((.24+.09*g.random())*s,-.04+g.uniform(-.09,.12),2.56+.05*g.random()-.04*(i>4)));M_.append(cer(birim(V(s*.8,g.uniform(-1,.4),.8))));o_.append(g.uniform(.05,.092))
    Y.ekle(cogalt(kg,P_,np.array(M_),np.array(o_)),G2,'Yaka')
    # ---- etek: kopuk yaprak-kumaş, kökler, yosun
    YE=mlz('ye','bez',0x3A3226,0x15110C,0x6E6248,ol=4,ruf=.8);Y.ekle(cuppe((0,.14),.27,.74,1.70,.78,12,.17,-205,25,toh=3,on=.95,us=1.5,nu=760,nv=260,taban=.78,oy=.30,sik=20,delik=.16),YE,'Etek',kal=.006);Y.ekle(cuppe((0,.14),.28,.58,1.72,1.18,15,.15,-200,20,toh=8,on=.95,us=1.5,nu=640,nv=180,taban=.78,oy=.28,sik=18),GU,'Etek',kal=.005);L,D=[],[]
    for i in range(16):a=np.radians(-190+12.5*i*1.05);c,s=np.cos(a),np.sin(a);l=g.uniform(.55,1.15);P=[[c*.26,.14+s*.25,1.66,.8],[c*.40,.14+s*.40,1.66-l*.4,.7],[c*.44+.06*np.sin(i),.14+s*.46,1.66-l*.75,.45],[c*.50-.05*np.sin(i),.14+s*.52,1.66-l,.05]];L.append(orgu(P,.030,3,2.4,i+140,8));D.append(diken_yol(P,.030,20,i+150,2.2))
    Y.ekle(birles(L),DL,'Etek');Y.ekle(birles(D),DK,'Etek')
    # ---- tırpan: dikenli dal sapı, kemik ağız
    ek=birim(V(.12,-.10,1));sb=sc-ek*1.55;P=[[*(sb+ek*t+V(.02*np.sin(t*5),.02*np.cos(t*4),0)*(abs(t-1.55)>.15)),k] for t,k in((0,.4),(.4,.8),(.9,.9),(1.45,.9),(1.65,.9),(2.1,1.),(2.6,1.1),(2.85,1.2),(3.0,.5))];Y.ekle(orgu(P,.026,4,7,77,9,.60,12),DL,'Tırpan');Y.ekle(diken_yol(P[4:],.026,34,78,2.8),DK,'Tırpan');tp=sb+ek*2.86;AG=[]
    fn=lambda u,v:np.stack([-(.02+1.18*np.sin(u*1.45))*1.,.0*u+(.017*(1-np.abs(v-.35)/.65)*(1-u*.75)),.16*np.sin(u*2.6)-.66*u**2.1+(v-.35)*(.24*(1-u)**.65+.004)+.011*(np.abs((u*30)%1-.5)*2-.5)*(v<.10)*(1-u)-.006*oyma(u*22,v*5)*(v>.2)*(v<.8)*0],-1);a,b=yuz(fn,420,26);a[:,1]+=.0045*oyma(a[:,0]*26,a[:,2]*30)*(a[:,1]>.004);Y.ekle(birles([(a@don(0,0,18).T+tp,b),((a*V(1,-1,1))@don(0,0,18).T+tp,b)]),KM,'Tırpan');ys_=np.linspace(.04,.93,26);sr=np.array([(np.array([-(.02+1.18*np.sin(u*1.45)),0,.16*np.sin(u*2.6)-.66*u**2.1+.65*(.24*(1-u)**.65+.004)]))@don(0,0,18).T+tp for u in ys_]);Y.ekle(cogalt(koni((0,0,-.2),(0,0,1.),.26,10,(.10,0,0)),sr,np.column_stack([-.25+0*ys_-ys_*.6,0*ys_,1.1-ys_*.8]),.105*(1.1-ys_)*(1+.5*(np.arange(26)%2))),DK,'Tırpan');Y.ekle(tup(np.column_stack([sr,.017*(1.08-ys_)]),None,12,3),DL,'Tırpan');Y.ekle(koy(kurukafa(),tp+V(.02,-.05,.02),don(0,0,-10),.72),KM,'Tırpan');Y.ekle(birles([koni(tp+V(.05,0,.02+.06*i),tp+V(.32-.05*i,0,.16+.12*i),.026,10,(0,0,.03)) for i in range(3)]),DK,'Tırpan')
    # ---- diken kozasında asılı iki şövalye
    kz=[]
    for i,(p,u) in enumerate(((V(1.02,-.40,1.66),.98),(V(-.62,-.66,1.44),.70))):
        o=.74 if i==0 else .56;b=p+V(.0,-.02,-u*.42);K=Alan(b+V(-.24,-.24,-1.1)*o*1.05,b+V(.24,.24,.35)*o*1.05,.0042);t=kafatasi(K,b+V(0,-.02,.10*o),o*.95,(-24,0,14),.6);K.el(b+V(0,.02,-.20*o),V(.15,.10,.17)*o,k=.04);K.boru([b+V(0,.02,-.3*o),b+V(0,.03,-.6*o)],.07*o,k=.04)
        for s in(-1,1):K.boru([[*(b+V(.13*s,.0,-.10*o)*V(o,1,1)),.045*o],[*(b+V(.17*s*o,.02,-.36*o)),.035*o],[*(b+V(.08*s*o,-.09,-.52*o)),.025*o]],k=.02,n=3);K.boru([[*(b+V(.06*s*o,.03,-.55*o)),.06*o],[*(b+V(.07*s*o,.0,-.82*o)),.045*o],[*(b+V(.05*s*o,.03,-1.05*o)),.035*o]],k=.02,n=3)
        Y.ekle(K.ag(.002,.004,12),DM,f'Koza {i+1}');Y.ekle(t,KM,f'Koza {i+1}');L,D=[],[]
        for j in range(4):f=j*PI/2;P=[[*(b+V(np.cos(f+t*7)*(.155+.03*np.sin(t*PI))*o,np.sin(f+t*7)*(.150+.03*np.sin(t*PI))*o,(.22-1.30*t)*o)),.8*np.sin(min(1,t*1.1+.1)*PI)**.4+.1] for t in np.linspace(0,.96,16)];L.append(orgu(P,.021*o/.7,2,5,j+i*7,7,.6,5));D.append(diken_yol(P,.021*o/.7,34,j+i*9,2.6))
        L.append(orgu([[*(p+V(0,0,.05)),.6],[*(p+V(.02,0,-.12)),.6],[*(b+V(0,0,.24*o)),.7]],.018,3,3,i,7));Y.ekle(birles(L),DL,f'Koza {i+1}');Y.ekle(birles(D),DK,f'Koza {i+1}');kz.append((p,b))
    # serbest elden sarkan ipli kuzgun kafatası ve asma yosunlar, bacaklarda gül
    L=[]
    for i in range(90):P=BC[g.integers(0,8)];Q=egri(P,6);p=Q[g.integers(8,len(Q)-12),:3]+V(0,0,-.05);l=g.uniform(.12,.55);L.append(tup([[*p,.0045],[*(p+V(.02*np.sin(i),.02*np.cos(i),-l*.5)),.0075],[*(p+V(.03*np.sin(i*2),.0,-l)),.001]],None,5,5,lambda a,t:1+.6*np.sin(t*50)))
    Y.ekle(birles(L),YS,'Yosun');P_,M_,o_=[],[],[]
    for i in range(34):P=BC[i%8];Q=egri(P,6);j=g.integers(6,26);d=birim(g.normal(size=3)+V(0,-.5,.8));P_.append(Q[j,:3]+d*Q[j,3]*.10);M_.append(cer(d));o_.append(g.uniform(.045,.10))
    Y.ekle(cogalt(kg,P_,np.array(M_),np.array(o_)),G2,'Yosun')
    Y.bag={'Baş':'omurga!','Taç':'omurga!','Saç':'omurga!','Tırpan':'tırpan!','Gül karın':'gül','Korse':'omurga','Yaka':'omurga'}
    Y.kem=[('omurga',[(0,.20,1.55),(0,.08,1.80),(0,.01,2.08),(0,.0,2.50),(0,-.04,2.74),(0,-.08,3.08)])]+[(t,[o,e,h,tuple(V(*h)+d)]) for (t,_,o,e,h),d in zip(KL,(V(-.04,-.18,.08),V(-.01,-.22,.12),V(.07,-.18,-.13),V(.09,-.16,-.12)))]+[('bacak',[P[1][:3],P[3][:3],P[4][:3],P[6][:3]]) for P in BC]+[('gül',[(0,.40,1.60),(0,1.05,1.95)]),('tırpan',[tuple(sb+ek*.7),tuple(sb+ek*1.7),tuple(tp)])]+[(f'koza {i+1}',[tuple(p),tuple(b),tuple(b+V(0,0,-.6))]) for i,(p,b) in enumerate(kz)]
    Y.kem=[(('kol' if a=='alt' else a),b) for a,b in Y.kem]
    Y.baba={'tırpan':'kol'};Y.kes={'tırpan':[(0,.0)],'gül':[(0,.1)],'koza 1':[(0,.1)],'koza 2':[(0,.1)],'bacak':[(0,.45),(1,.6)]};Y.ic='odun';Y.oz=600;Y.yogun={'gül':.25,'tırpan':1.};Y.sonum=[.25,2.5]
    Y.zayif=['Sırtındaki kara gül: yaprakları dökülünce ortasındaki ışıklı öz açığa çıkar'];Y.kam=dict(aci=-26,lens=56,alcak=.34,isik=1.45);Y.ayr=[((0,-.1,2.95),2.7,-14,2),((0,.0,2.25),3.2,-22,0),((-.95,-.55,2.95+.6),3.4,-18,-4),((1.05,-.45,1.25),3.2,14,2)];return Y
