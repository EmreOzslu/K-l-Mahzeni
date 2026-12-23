"""Kül Şövalyesi zırh takımı · kararmış çelik, kor altını, kızıl kumaş. Parça adı: yuva_enaz_ençok[_çeşit]"""
from ortak import *
B=Beden('sovalye');K=B.k;D={}
def par(ad):return D.setdefault(ad,Ag(B))
rad=np.radians
govde=B.ornek(['yg_base','yg_govde'],['pelvis','spine_01','spine_02','spine_03','clavicle_l','clavicle_r'],sec=lambda c:(c[:,1]<1.40)|(np.abs(c[:,0])<.12)*(c[:,1]<1.46))
T=Silindir(govde,(0,1.0,0.0),(0,1.5,0.0),(0,0,1),yay=(5.,4),sis=(4,3))
kalca=B.ornek(['yg_base','yg_etek'],['pelvis','thigh_l','thigh_r','spine_01'],sec=lambda c:c[:,1]>.74)
Q=Silindir(kalca,(0,.75,0.),(0,1.15,0.),(0,0,1),yay=(2,4),sis=(1,4))
omuz=B.ornek(['yg_base'],['clavicle_l','upperarm_l','spine_03'],sec=lambda c:np.linalg.norm(c-K['upperarm_l'],axis=1)<.17)
OM=K['upperarm_l']+np.array([-.02,-.035,0]);O=Kure(omuz,OM,ust=(.62,.78,0),on=(0,0,1),yay=(4,8),sis=(2,4))
kol=B.ornek(['yg_base'],['upperarm_l','lowerarm_l']);U=Silindir(kol,K['lowerarm_l'],K['upperarm_l'],(1,.6,0),yay=(1.5,4),sis=(1,3))
ko=B.ornek(['yg_base','yg_eldiven'],['lowerarm_l','hand_l']);F=Silindir(ko,K['hand_l'],K['lowerarm_l'],(1,.3,-.4),yay=(1.8,4),sis=(1,3))
el=B.ornek(['yg_base','yg_eldiven'],['hand_l','index_01_l','middle_01_l','ring_01_l','pinky_01_l']);
bal=B.ornek(['yg_base','yg_cizme'],['calf_l','foot_l']);C=Silindir(bal,K['foot_l'],K['calf_l'],(.08,0,1),yay=(1.8,4),sis=(1,3))
uy=B.ornek(['yg_base'],['thigh_l','calf_l']);Y=Silindir(uy,K['calf_l'],K['thigh_l'],(.12,0,1),yay=(2,4),sis=(1,3))
ay=B.ornek(['yg_cizme'],['foot_l','ball_l'],sec=lambda c:c[:,1]<.2);A=Silindir(ay,K['foot_l']*[1,0,1]+[0,.035,-.03],K['ball_l']*[1,0,1]+[.0,.035,0],(0,1,0),yay=(1.5,4),sis=(1,3))
BAS=K['head']+np.array([0,.045,.012]);kafa=B.ornek(['yg_base'],['head'],sec=lambda c:c[:,1]>1.63);H=Kure(kafa,BAS,yay=(3,5),sis=(2,4))
wO={'clavicle_l':.55,'upperarm_l':.45};wG={'spine_03':.6,'neck_01':.4};wK={'head':1}

# ---- gövde
def gogus(p,isle):
    p.plaka(T,lambda u:.44-.05*(np.abs(u)**2)+.012*np.cos(u*np.pi),lambda u:.245-.075*(1-np.abs(u)**1.5),rad(-78),rad(78),lambda u,v:.004+.010*v*(1-u*u*.6),None,nu=34,nv=14,kabar=.008,sirt=.012,isle=isle,kenar=.0055)
    p.plaka(T,.44,.20,rad(100),rad(260),.014,None,nu=26,nv=9,kabar=.007,isle=isle*.8,kenar=.0055)
    p.plaka(T,lambda u:.262-.07*(1-np.abs(u)**1.4),.115,rad(-88),rad(88),.013,None,nu=30,nv=8,kabar=.006,sirt=.006,isle=isle*.7,kenar=.004)
    p.plaka(T,.215,.115,rad(94),rad(266),.013,None,nu=24,nv=5,kabar=.005,isle=.4,kenar=.004)
    for s in(1,-1):p.plaka(T,.30,.262,rad(66)*s if s>0 else rad(-112),rad(112)*s if s>0 else rad(-66),.017,None,nu=8,nv=3,kabar=.002,kenar=0,mal=DERI,isle=0)
g=par('armor_0_1');gogus(g,.35)
g=par('armor_2_6');gogus(g,1.)
# göğüs hattı: üst göğüste kıvrık şerit
g=par('armor_1_6')
for s in(1,-1):
    t=np.linspace(0,1,14);g.boru(T(.405-.17*t**1.3,s*rad(58)*(1-t)**.8+s*.02,.030+.010*np.sin(np.pi*t)),.0042,None)
g.plaka(T,.485,.425,rad(-62),rad(62),lambda u,v:.020+.012*(1-v),wG,nu=22,nv=4,kabar=.003,kenar=.0045,isle=.6)
# etek plakaları (yatay lameller) ve uyluklar
def fald(p,n,isle):
    for i in range(n):
        h=.335-.052*i;w={'pelvis':.92-.16*i,'thigh_l':.04+.08*i,'thigh_r':.04+.08*i}
        for s in(1,-1):
            q=lambda p_,w0=.08*i:(lambda x:np.eye(1))
            def wf(P,i=i):
                W=np.zeros((len(P),len(B.ad)));yan=yum(-.12,.12,P[:,0]);b=.06+.14*i;W[:,B.ad.index('pelvis')]=1-b;W[:,B.ad.index('thigh_l')]=b*yan;W[:,B.ad.index('thigh_r')]=b*(1-yan);return W
            a0,a1=(rad(16),rad(172)) if s>0 else (rad(-172),rad(-16))
            p.plaka(Q,h,lambda u,i=i:h-.068-.010*(1-u*u),a0,a1,.013+.009*i,wf,nu=24,nv=5,kabar=.004,isle=isle,kenar=.0036)
g=par('armor_0_1');fald(g,2,.2)
g=par('armor_2_6');fald(g,3,.7)
def uyluk(p,uz,isle,en=1.):
    b=len(p.parca);w={'pelvis':.42,'thigh_l':.58}
    p.plaka(Q,.20,lambda u:.20-uz*(1-.42*np.abs(u)**1.6),rad(20),rad(20+62*en),lambda u,v:.030+.012*v,w,nu=14,nv=9,kabar=.010,sirt=.007,isle=isle,kenar=.0048,civi=5);p.ayna(b)
g=par('armor_2_3');uyluk(g,.15,1.)
g=par('armor_4_6');uyluk(g,.20,1.,1.12)
# omuzluklar
def kubbe(p,h1,off,isle,nh=7,na=22,w=wO,kn=.0055,sivri=0):
    h=np.linspace(.0,rad(h1),nh);a=np.linspace(0,2*np.pi,na,endpoint=False);Hh,Aa=np.meshgrid(h,a,indexing='ij');v=Hh/rad(h1);R=O(Hh*(1+.10*np.cos(Aa*2)),Aa,off+.010*np.sin(np.pi*v)+sivri*np.exp(-(np.sin(Aa)/.18)**2)*np.maximum(0,np.cos(Aa*0))*v*(1-v)*4)
    p.izgara(R,METAL,w,isle*yum(1,.75,v)*yum(.02,.2,v),golge=.75+.25*yum(0,.4,v),kapali=True,ters=False);p.boru(R[-1],kn,w,KENAR,kapali=True)
def lamel(p,n,off,acil,isle,bas=.80,uz=.17):
    for i in range(n):
        k=.45+.5*(i+1)/n;w={'clavicle_l':1-k,'upperarm_l':k};h=U.L*(bas-uz*i)
        p.plaka(U,h,lambda u,h=h:h-U.L*(uz+.05)-.012*(1-u*u),rad(-112),rad(112),off+acil*(n-1-i),w,nu=20,nv=4,kabar=.005,isle=isle,kenar=.0042,alt=acil*.8)
def aynali(ad,f):
    p=par(ad);b=len(p.parca);f(p);p.ayna(b)
def om0(p):kubbe(p,62,.016,.3);lamel(p,1,.016,.0,.2)
def om1(p):kubbe(p,64,.022,.9);lamel(p,3,.014,.007,.6)
def om2(p):
    kubbe(p,66,.034,1.,sivri=.012);kubbe(p,38,.046,1.,nh=5,kn=.0045);lamel(p,4,.014,.011,.8,bas=.84,uz=.15)
aynali('armor_0_1',om0);aynali('armor_2_3',om1);aynali('armor_4_6',om2)
def yaka(p,yk=.075):  # boyun siperi: omuzluğun içinden yükselen kanat plaka
    a=np.linspace(rad(-62),rad(62),14);tb=O(rad(58),a+np.pi*1.5 if False else np.pi*1.5+a,.03);u=np.linspace(-1,1,14);boy=yk*(1-u**2)**.6;yon=unit(np.array([-.12,1,0.]));P=np.stack([tb+yon*(boy*t)[:,None]+np.array([.018,0,0])*np.sin(np.pi*t*.5) for t in np.linspace(0,1,5)]);p.izgara(P,METAL,wO,.7,ters=True);p.boru(P[-1],.005,wO)
aynali('armor_3_4',yaka);aynali('armor_5_6',lambda p:yaka(p,.115))
def diken(p,L,n):  # omuzdan dışa ve geriye süpürülen bıçak tüyler
    for i in range(n):
        a=rad(90)-(i-(n-1)/2)*.42;k=O(rad(44),a,.030);d=unit(O(rad(44),a,.2)-k);d=unit(d+np.array([.1,.55,-.35]));t=np.linspace(0,1,9)[:,None];l=L*(1-.22*abs(i-(n-1)/2));y=k-d*.02+d*l*t+np.array([0,.32,-.10])*l*t**2
        p.bicak(y,lambda q:.030*(1-q)**.7*(.6+.4*np.minimum(1,q*4))+.0012,lambda q:.010*(1-q)+.0008,(0,.2,1),wO,isle=.5,sirtmal=KENAR)
aynali('armor_4_4_0',lambda p:diken(p,.09,3));aynali('armor_4_4_1',lambda p:diken(p,.11,1));aynali('armor_5_6',lambda p:diken(p,.15,3))
# kol plakası
aynali('armor_1_6',lambda p:p.plaka(U,U.L*.50,U.L*.16,rad(-95),rad(95),.010,{'upperarm_l':1},nu=16,nv=5,isle=.6,kenar=.0036))
# göğüs arması
def arma(p,b,isin):
    q=T(.335,0.,.046);n=unit(T(.335,0.,.2)-q);p.tas(q,n,None,r=.017*b)
    for s in(1,-1):
        for i in range(isin):
            a=rad(12+i*34);t=np.linspace(0,1,8);L=(.085-.014*i)*b;y=T(.335+np.sin(a)*(.012+L*t)+.03*b*t*t*(i<2),s*(np.cos(a)*(.012+L*t))/.15,.043-.006*t);p.bicak(y,lambda q:.0085*b*(1-q)**.6*(.35+.65*np.minimum(1,q*5))+.0008,lambda q:.004*(1-q)+.0008,(0,1,0),None,mal=KENAR)
arma(par('armor_2_3'),.85,2);arma(par('armor_4_4'),1.,3);arma(par('armor_5_6'),1.2,4)
# kemerden inen ön kumaş, pelerin
def kumas(p,F_,h0,h1,a0,a1,off0,off1,w,kivrim,nu=22,nv=16,dis=.05,mal=KUMAS,yirtik=.03,serit=False):
    u=np.linspace(-1,1,nu);v=np.linspace(0,1,nv);U_,V=np.meshgrid(u,v);rng=np.random.default_rng(5);y=yirtik*(rng.random(nu)*.6+.4*np.abs(np.sin(u*13)));h=h0+(h1+0*u-h0)*V+(y[None]*V**4);a=a0+(a1-a0)*(U_+1)/2;a=(a0+a1)/2+(a-(a0+a1)/2)*(1+dis*V)
    P=F_(np.maximum(h,F_.h0+.01) if False else h,a,off0+(off1-off0)*V**1.3+kivrim*np.sin(U_*kivrim*0+U_*9.5+V*1.2)*(.15+V)**.8)
    p.izgara(P,mal,w,isle=1.,golge=.55+.45*(.5+.5*np.sin(U_*9.5+V*1.2)),serbest=V**1.4,ters=True)
    if serit:
        for e,sv in((P[:,0],v**1.4),(P[:,-1],v**1.4),(P[-1],np.ones(nu))):p.boru(e,.0042,w,KENAR,n=4,serbest=sv)
def wPel(P):
    W=np.zeros((len(P),len(B.ad)));k=yum(1.45,.75,P[:,1]);W[:,B.ad.index('spine_03')]=1-.75*k;W[:,B.ad.index('pelvis')]=.75*k;return W
class Sirt:  # pelerin yüzeyi: sırttan aşağı serbest inen düzlem
    def __init__(s):s.h0=0
    def __call__(s,h,a,off):
        x=np.sin(a)*.20*(1+.55*yum(1.4,.3,h));z=-(.135+.05*np.cos(a))-off-.015;return np.stack(np.broadcast_arrays(x*np.where(h>1.3,1+.25*yum(1.3,1.47,h),1),h,z+.055*yum(1.40,1.50,h)),-1)
SR=Sirt()
kumas(par('armor_2_2'),SR,1.485,.80,rad(80),rad(-80),0,.07,wPel,.014)
kumas(par('armor_3_4'),SR,1.485,.48,rad(82),rad(-82),0,.12,wPel,.018,nv=20)
kumas(par('armor_5_6'),SR,1.49,.34,rad(84),rad(-84),0,.16,wPel,.021,nu=22,nv=18,serit=True,yirtik=.05)
def wOn(P):
    W=np.zeros((len(P),len(B.ad)));k=yum(1.0,.5,P[:,1])*.5;W[:,B.ad.index('pelvis')]=1-k;W[:,B.ad.index('thigh_l')]=k/2;W[:,B.ad.index('thigh_r')]=k/2;return W
class On:
    h0=0
    def __call__(s,h,a,off):return np.stack(np.broadcast_arrays(a*(1+.25*yum(1.0,.5,h)),h,Q.o[2]+Q.r(np.maximum(h-Q.o[1],.12),np.zeros_like(h))+off),-1)
kumas(par('armor_1_2'),On(),1.075,.66,-.062,.062,.040,.075,wOn,.006,nu=12,nv=12)
kumas(par('armor_3_4'),On(),1.075,.55,-.075,.075,.042,.085,wOn,.008,nu=14,nv=14)
kumas(par('armor_5_6'),On(),1.075,.50,-.085,.085,.044,.09,wOn,.009,nu=16,nv=16,serit=True)
# pelerin tokaları
def toka(p):p.tas(T(.455,rad(48),.030),T(.455,rad(48),.2)-T(.455,rad(48),.03),None,r=.013,uz=1.)
aynali('armor_3_6',toka)
# en üst kademe: sırtta kırık kılıç güneşi
def gunes(p,n,L,mal):
    w={'spine_03':1};m=np.array([0,1.47,-.215])
    for i in range(n):
        a=rad(-78+156*i/(n-1));d=np.array([np.sin(a),np.cos(a),-.10]);l=L*(1-.30*abs(np.sin(a))**2)*(1 if i%2==0 else .72);y=m+d*.15+d*l*np.linspace(0,1,8)[:,None]
        p.bicak(y,lambda q:.017*(1-q)**.6*(.5+.5*np.minimum(1,q*4))+.001,lambda q:.006*(1-q)+.001,np.cross(d,(0,0,1)),w,isle=1.,mal=METAL,sirtmal=mal)
    a=np.linspace(rad(-92),rad(92),26);h=m+.145*np.stack([np.sin(a),np.cos(a),-.1*np.ones(26)],1);p.boru(h,.007,w);p.boru(m+.128*np.stack([np.sin(a),np.cos(a),-.1*np.ones(26)],1),.0035,w,KOR)
gunes(par('armor_5_5'),7,.17,KENAR);gunes(par('armor_6_6'),11,.25,KOR)

# ---- miğfer
def kask(p,ac,off,isle,ens=.0055,alt=122):
    """ac(φ derece): yarım açıklık (derece)"""
    v=np.linspace(0,1,13);u=np.linspace(0,1,30);V,Uu=np.meshgrid(v,u,indexing='ij');ph=rad(3+(alt-3)*V);o=rad(ac(np.degrees(ph)));a=o+(2*np.pi-2*o)*Uu
    P=H(ph,a,off+.012*yum(rad(95),rad(125),ph)*(-np.cos(a)*.6+.4)+.006*np.exp(-(np.sin(a)/.10)**2)*yum(rad(100),rad(60),ph));kn=np.minimum(yum(0,.10,Uu),yum(1,.90,Uu));p.izgara(P,METAL,wK,isle*kn*yum(1,.85,V),golge=.8+.2*yum(1,.7,V))
    k=np.nonzero(ac(np.degrees(ph[:,0]))>.5)[0];k0=max(0,k[0]-1);y=np.concatenate([P[-1,::-1],P[-2:k0:-1,0],P[k0:-1,-1]]);p.boru(P[k0:,0],ens,wK);p.boru(P[k0:,-1],ens,wK);p.boru(P[-1],ens,wK)
def acikyuz(f):  # kaş altından açılan yüz
    f=np.asarray(f,float);return 52*yum(70,75,f)*(1-.25*yum(100,118,f))
def barbut(f):  # T yarık
    f=np.asarray(f,float);return 40*yum(75,78,f)*yum(99,94,f)+13*yum(75,78,f)
kask(par('helm_0_1_0'),acikyuz,.012,.3);kask(par('helm_0_1_1'),barbut,.016,.3)
kask(par('helm_2_3_0'),barbut,.018,1.);kask(par('helm_2_3_1'),acikyuz,.016,1.)
kask(par('helm_4_6'),acikyuz,.018,1.,alt=126)
def burun(p):
    h=rad(np.linspace(62,98,8));p.bicak(H(h,0*h,.022+.004*np.linspace(0,1,8)),lambda q:.0095+.003*q,lambda q:.004+0*q,(1,0,0),wK,mal=KENAR)
burun(par('helm_0_1_0'));burun(par('helm_2_3_1'))
def siper(p,isle=1.):  # siperlik: gaga gibi öne çıkan, göz yarıklı iki plaka
    f=lambda u,v:.030+.030*np.exp(-(u/.38)**2)*(.35+.65*v)
    p.plaka(H,rad(58),lambda u:rad(80)-rad(3)*np.abs(u),rad(-62),rad(62),lambda u,v:.027+.012*np.exp(-(u/.4)**2)*v,wK,nu=26,nv=6,isle=isle,sirt=.006,kenar=.0045)
    p.plaka(H,lambda u:rad(87)-rad(4)*np.abs(u),lambda u:rad(124)+rad(8)*np.exp(-(u/.35)**2),rad(-60),rad(60),f,wK,nu=26,nv=9,isle=isle*.8,sirt=.010,kenar=.0045)
    for s in(1,-1):
        for i in range(4):q=H(rad(100+i*5),s*rad(20+0*i),.052-.002*i);p.boru(np.stack([H(rad(101+i*5),s*rad(12),.054),H(rad(100+i*5),s*rad(24),.046),H(rad(98+i*5),s*rad(34),.040)]),.0022,wK,KENAR,n=4)
        t=np.linspace(0,1,8);p.boru(H(rad(83.5-1.*t),s*rad(6+30*t),.012+0*t),.0045,wK,KOR,n=4)
        p.tas(H(rad(76),s*rad(66),.030),H(rad(76),s*rad(66),.2)-H(rad(76),s*rad(66),.03),wK,r=.012,uz=1.)
siper(par('helm_4_6'))
def ibik(p,y0,yk,n=22):  # ön-arka sırt
    f=rad(np.linspace(-52,95,n));t=np.linspace(0,1,n);b=yk*np.sin(np.pi*np.clip(t*.93+.05,0,1))**.7;al=H(np.abs(f),np.where(f<0,0,np.pi),y0);yo=unit(al-BAS);P=np.stack([al,al+yo*(b*.55)[:,None],al+yo*b[:,None]])
    for s in(1,-1):p.izgara(P+np.array([s*.0045,0,0])*np.array([1.2,.8,.1])[:,None,None],METAL,wK,.4,ters=s>0)
    p.boru(P[-1],.0042,wK)
ibik(par('helm_1_1'),.012,.020);ibik(par('helm_2_3'),.014,.034);ibik(par('helm_4_4'),.014,.040)
def sorguc(p,L,n):  # kızıl sorguç
    rng=np.random.default_rng(3)
    for i in range(n):
        q=i/(n-1);k=H(rad(abs(-20+95*q)),0 if q<.21 else np.pi,.045);d=unit(k-BAS);t=np.linspace(0,1,8)[:,None];y=k-d*.02+d*L*.55*t+np.array([rng.normal(0,.012),.02,-1])*L*(.55+.45*q)*t**1.7+np.array([0,-1,0])*L*.45*t**2.6
        p.bicak(y,lambda z:.013*np.sin(np.pi*np.clip(z*.9+.07,0,1))**.6+.001,lambda z:.004*(1-z)+.001,(0,.6,1),wK,mal=KUMAS,isle=0,serbest=.25*np.linspace(0,1,8)**1.5)
sorguc(par('helm_3_3'),.16,9);sorguc(par('helm_4_4'),.20,12)
def tac(p,n,L,mal):
    for i in range(n):
        a=rad(-104+208*i/(n-1));m=np.cos(a*.8);k=H(rad(56),a,.026);d=unit(unit(k-BAS)*[1,0,1]+np.array([0,1.9,-.15]));l=L*(.55+.45*max(0,m))*(1 if i%2==0 else .62);t=np.linspace(0,1,8)[:,None];y=k-d*.015+d*l*t-unit((k-BAS)*[1,0,1])*l*.22*t**2
        p.bicak(y,lambda z:.0105*(1-z)**.7+.001,lambda z:.0055*(1-z)+.001,np.cross(d,k-BAS),wK,isle=.4,sirtmal=mal)
    a=rad(np.linspace(-112,112,34));p.boru(H(rad(57)+0*a,a,.027),.0065,wK);k=H(rad(56),0,.040);p.tas(k,unit(k-BAS),wK,r=.014)
tac(par('helm_5_5'),9,.10,KENAR);tac(par('helm_6_6'),13,.155,KOR)
def boynuz(p,L):
    t=np.linspace(0,1,14);y=H(rad(66),rad(82),.012)+np.stack([L*(.62*np.sin(t*1.9)),L*(1.0*t**1.6),-L*.35*np.sin(t*2.2)],1);p.bicak(y,lambda z:.019*(1-z)**.7+.001,lambda z:.017*(1-z)**.7+.001,(0,0,1),wK,isle=.7,sirtmal=KENAR)
aynali('helm_6_6',lambda p:boynuz(p,.17));aynali('helm_4_4_1',lambda p:boynuz(p,.12))
def kanat(p):
    for i in range(4):
        k=H(rad(70+i*9),rad(88),.018);t=np.linspace(0,1,9)[:,None];L=.15-.022*i;d=unit(np.array([.28,.80-.25*i,-.65]));y=k+d*L*t+np.array([0,.2,-.25])*L*t**2;p.bicak(y,lambda z:.0125*np.sin(np.pi*np.clip(z*.82+.16,0,1))**.7+.0008,lambda z:.0035*(1-z)+.0008,(0,1,.4),wK,isle=.3,mal=KENAR)
aynali('helm_3_3_1',kanat)

# ---- eldiven: önkol, dirsek, el sırtı
wF={'lowerarm_l':1};L=F.L
def onkol(p,off,isle,sirt):
    p.plaka(F,L*.93,lambda u:L*.10-.0*u,rad(-128),rad(128),lambda u,v:off+.012*yum(.78,1,v)+.004*(1-v),wF,nu=24,nv=9,sirt=sirt,isle=isle,kenar=.0046);p.plaka(F,L*.90,L*.12,rad(134),rad(226),off-.002,wF,nu=8,nv=4,kabar=.002,isle=0,mal=DERI,kenar=0)
aynali('gloves_0_1',lambda p:onkol(p,.010,.3,.002));aynali('gloves_2_6',lambda p:onkol(p,.013,1.,.007))
def dirsek(p,b,isle):
    w={'upperarm_l':.5,'lowerarm_l':.5};E=K['lowerarm_l'];d=unit(E-(K['upperarm_l']+K['hand_l'])/2);E=E+d*.012;S=Kure(E+unit(np.random.default_rng(2).normal(size=(9000,3)))*.062*b,E,ust=d,on=(1,0,0));h=np.linspace(0,rad(74),5);a=np.linspace(0,2*np.pi,16,endpoint=False);X,Z=np.meshgrid(h,a,indexing='ij');R=S(X,Z,.006*np.cos(X*2));p.izgara(R,METAL,w,isle*yum(rad(74),rad(50),X),kapali=True,ters=False);p.boru(R[-1],.0042,w,kapali=True)
    return E,d,w
aynali('gloves_1_3',lambda p:dirsek(p,.92,.6))
def dirsek2(p):
    E,d,w=dirsek(p,1.02,1.)
    for i in range(3):
        t=np.linspace(0,1,8)[:,None];q=unit(d+np.array([.5,.35*(i-1),-.25*(i-1)]));y=E+q*.045+q*.085*(1-.25*abs(i-1))*t+np.array([0,.03,-.02])*t**2;p.bicak(y,lambda z:.012*(1-z)**.7+.001,lambda z:.005*(1-z)+.001,(0,1,0),w,isle=.3,sirtmal=KENAR)
aynali('gloves_4_6',dirsek2)
def elsirti(p,isle):
    h=K['hand_l'];m=(K['middle_01_l']+K['ring_01_l'])/2;f=m-h;L_=np.linalg.norm(f);f=f/L_;x=unit(K['index_01_l']-K['pinky_01_l']);n=unit(np.cross(f,x));n=n if n[0]>0 else -n
    for i in range(3):
        u=np.linspace(-1,1,9);v=np.linspace(0,1,4);U_,V=np.meshgrid(u,v);s0=(-.12+.36*i)*L_;P=h+f*(s0+V*.44*L_)[...,None]+x*(U_*(.030+.004*i))[...,None]+n*(.026-.013*U_**2+.004*np.sin(np.pi*V)+.003*V)[...,None];p.izgara(P,METAL,{'hand_l':1},isle*yum(1,.7,np.abs(U_)),ters=bool(np.dot(np.cross(P[0,1]-P[0,0],P[1,0]-P[0,0]),n)>0));p.boru(P[-1],.003,{'hand_l':1})
aynali('gloves_1_6',lambda p:elsirti(p,.8))
def kanatcik(p,n,L0,mal):
    for i in range(n):
        q=F(L*(.42+.20*i),0.,.018);d=unit(F(L*(.42+.20*i),0.,.2)-q);t=np.linspace(0,1,8)[:,None];y=q+d*(L0*.62*t)+F.y*(L0*(.35*t+.9*t**2));p.bicak(y,lambda z:.015*(1-z)**.8+.001,lambda z:.005*(1-z)+.001,F.y,wF,isle=.3,sirtmal=mal)
aynali('gloves_4_5',lambda p:kanatcik(p,2,.055,KENAR));aynali('gloves_6_6',lambda p:kanatcik(p,3,.085,KOR))
aynali('gloves_3_6',lambda p:p.tas(F(L*.72,0.,.026),F(L*.72,0,.2)-F(L*.72,0,.02),wF,r=.011))

# ---- çizme: baldır, diz, ayak
wC={'calf_l':1};LC=C.L
def baldir(p,off,isle,sirt):p.plaka(C,lambda u:LC*.90-.02*np.abs(u),LC*.12,rad(-118),rad(118),lambda u,v:off+.010*yum(.85,1,v)+.006*yum(.15,0,v),wC,nu=24,nv=12,sirt=sirt,kabar=.006,isle=isle,kenar=.005)
aynali('boots_0_1',lambda p:baldir(p,.008,.3,.005));aynali('boots_2_6',lambda p:baldir(p,.011,1.,.013))
def diz(p,b,kan,isle):
    w={'thigh_l':.45,'calf_l':.55};E=K['calf_l']+np.array([.006,.004,.030]);d=unit(np.array([.1,.12,1]));r=.090*b;S=Kure(E+unit(np.random.default_rng(2).normal(size=(9000,3)))*r,E,ust=d,on=(0,1,0));h=np.linspace(0,rad(78),6);a=np.linspace(0,2*np.pi,18,endpoint=False);X,Z=np.meshgrid(h,a,indexing='ij');R=S(X,Z,.012*np.cos(Z*2)*np.sin(X)+.012*np.exp(-(X/.28)**2)+.004*np.exp(-(np.sin(Z)/.14)**2));p.izgara(R,METAL,w,isle*yum(rad(78),rad(55),X),kapali=True);p.boru(R[-1],.0045,w,kapali=True)
    if kan:
        u=np.linspace(0,1,8);v=np.linspace(-1,1,9);Uu,V=np.meshgrid(u,v,indexing='ij');o=E+np.array([.058*b,0,.012]);P=o+np.stack([.012+.030*Uu*kan,(.030+.030*Uu*kan)*V*(1-.25*np.abs(V)*Uu),.028-.085*Uu*kan+0*V],-1);p.izgara(P,METAL,w,.8*yum(1,.7,np.abs(V)),ters=False);p.boru(np.concatenate([P[:,0],P[-1,1:-1],P[::-1,-1]]),.004,w)
    hh=Y.L*.15;p.plaka(Y,lambda u:hh+Y.L*(.20-.09*np.abs(u)**1.6),hh,rad(-84),rad(84),.006,{'thigh_l':.88,'calf_l':.12},nu=20,nv=6,kabar=.006,sirt=.005,isle=isle*.7,kenar=.0038)
aynali('boots_1_3',lambda p:diz(p,.95,0,.6));aynali('boots_4_6',lambda p:diz(p,1.06,1.,1.))
def ayak(p,isle):
    for i in range(5):
        h=A.L*(.10+.30*i);w={'foot_l':1} if i<3 else {'ball_l':1};p.plaka(A,h+A.L*.38,h,rad(-82),rad(82),.012-.0012*i,w,nu=16,nv=3,kabar=.003,isle=isle,kenar=.003)
aynali('boots_1_6',lambda p:ayak(p,.5))
def dizdiken(p,L,mal):
    E=K['calf_l']+np.array([.018,.012,.088]);t=np.linspace(0,1,9)[:,None];d=unit(np.array([.10,.75,.62]));y=E-d*.02+d*L*t+np.array([0,.25,-.35])*L*t**2;p.bicak(y,lambda z:.016*(1-z)**.75+.001,lambda z:.008*(1-z)+.001,(1,0,0),{'thigh_l':.45,'calf_l':.55},isle=.3,sirtmal=mal)
aynali('boots_5_5',lambda p:dizdiken(p,.09,KENAR));aynali('boots_6_6',lambda p:dizdiken(p,.13,KOR))
aynali('boots_3_6',lambda p:p.tas(C(LC*.78,0.,.030),C(LC*.78,0,.2)-C(LC*.78,0,.02),wC,r=.011))

# ---- kemer
def kemer(p,off,isle,tas_):
    wB=lambda P:np.eye(len(B.ad))[np.full(len(P),B.ad.index('pelvis'))]
    a=np.linspace(-np.pi,np.pi,33)[:-1];v=np.linspace(0,1,4);V,A_=np.meshgrid(v,a,indexing='ij');P=Q(.345-.040*V,A_,off+.004*np.sin(np.pi*V));p.izgara(P,DERI,wB,0,kapali=True,ters=True)
    for e in(P[0],P[-1]):p.boru(e,.0028,wB,kapali=True,n=4)
    for i in range(12):
        if i in(0,):continue
        q=Q(.325,i*np.pi/6,off+.005);p.civi(q,q-Q(.325,i*np.pi/6,0),wB,r=.007)
    c=Q(.325,0.,off+.010);n=np.array([0,0,1.]);t=np.arange(24)*np.pi/12
    for r,k in((.036,.0055),(.026,.003)):p.boru(np.stack([c+np.array([r*np.cos(b),r*np.sin(b),.004*np.cos(2*b)]) for b in t]),k,wB,kapali=True)
    u=np.linspace(0,1,5);X,Z=np.meshgrid(u,np.r_[t,2*np.pi],indexing='ij');p.izgara(c+np.stack([.034*X*np.cos(Z),.034*X*np.sin(Z),.007*(1-X**2)],-1),METAL,wB,isle,ters=False)
    if tas_:p.tas(c+n*.008,n,wB,r=.013*tas_,uz=1.)
kemer(par('belt_0_2'),.024,.4,0);kemer(par('belt_3_4'),.026,1.,1.);kemer(par('belt_5_6'),.028,1.,1.25)
def zincir(p,n):
    w={'pelvis':.8,'thigh_l':.2}
    for k in range(n):
        a=rad(np.linspace(14,92,20));t=np.linspace(0,1,20);p.boru(Q(.318-(.05+.028*k)*np.sin(np.pi*t),a,.040+.004*k),.0030,w,n=4)
        q=Q(.318-(.05+.028*k),rad(53),.044+.004*k);p.bicak(q+np.array([0,-1,0])*np.linspace(0,.045,6)[:,None],lambda z:.009*np.sin(np.pi*np.clip(z*.85+.12,0,1))+.0006,lambda z:.003+0*z,(1,0,0),w,mal=KENAR)
aynali('belt_4_6',lambda p:zincir(p,2))
if __name__=='__main__':
    from uret import bitir;bitir(B,D)
