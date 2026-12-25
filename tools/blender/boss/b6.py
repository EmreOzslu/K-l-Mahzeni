"""Serafel, Kör Melek: altı kanatlı, gözü bağlı, mermeri çatlamış melek; çatlaktan altın sızar. Boy ~4,6 m."""
from arac import *
def kur():
    Y=Boss();g=rs(606)
    MR=mlz('mr','tas',0xC0B6AA,0x7E7468,0xEEE6DA,ol=3.2,bump=.18,ruf=.42,cat=.0,kenar=.2,kor=0xFFB648,korg=5,korol=2.2,sss=.10);TY=mlz('ty','tuy',0xC2B8AC,0x7A7066,0xF0EAE0,ol=5,bump=.25,sss=.10);T2=mlz('t2','tuy',0x8A7C74,0x4A403C,0xC8BCB0,ol=5,bump=.25);T3=mlz('t3','tuy',0x3E3438,0x171316,0x7C7078,ol=5,bump=.25);AL=mlz('al','pirinc',0xB08A4A,0x5E4018,0xE8C880,ol=7,ruf=.28);A2=mlz('a2','pirinc',0x7E6238,0x3A2810,0xC8A468,ol=7,ruf=.42);BZ=mlz('bz','bez',0xB4A898,0x6A6056,0xE4DACA,ol=3.5,bump=.35);B2=mlz('b2','bez',0x5A4668,0x261C30,0x92789E,ol=4,bump=.4);CL=mlz('cl','demir',0x8E8A88,0x4A4846,0xD8D4CC,ol=5,bump=.12,ruf=.22,kenar=.6);DR=mlz('dr','deri',0x4A3224,0x1C120C,0x7E5A40);IS=mlz('is','',0,parla=0xFFB850,guc=9);SC=mlz('sc','sac',0xA08E70,0x5A4A34,0xE0D0AC,ol=10);KN=mlz('kn','et',0x8A5A18,0x3E2408,0xE8B050,ruf=.18);TR=mlz('tr','kemik',0x9A9084,0x5A5148,0xD8D0C4)
    zz=.42   # havada süzülür
    A=Alan((-1.35,-1.3,.30),(1.35,.55,3.55),.0062);A.el((0,.04,1.78+.06),(.215,.155,.17),k=.06);A.boru([[0,.04,1.84,.17],[0,.02,2.10,.130],[0,.0,2.36,.165],[0,.01,2.62,.15]],k=.06,n=4);A.el((0,-.01,2.50),(.225,.150,.21),k=.05);om=V(.32,.02,2.74)
    for s in(-1,1):A.boru([[.32*s,.02,2.74,.066],[.15*s,-.045,2.765,.034],[.02*s,-.065,2.735,.022]],k=.03,n=4);A.boru([[.30*s,.03,2.73,.066],[.12*s,.05,2.81,.062],[0,.03,2.86,.068]],k=.05);A.el((.098*s,-.110,2.52),(.092,.045,.072),(0,0,10*s),.045);A.el((.11*s,.11,2.52),(.10,.05,.15),k=.04)
    A.boru([[0,.02,2.74,.078],[0,.0,2.92,.062],[0,-.02,3.02,.066]],k=.05,n=4);KL=[('kol',-1,(-.32,.02,2.74),(-.72,-.02,2.44),(-.40,-.56,2.42)),('kol',1,(.32,.02,2.74),(.76,.04,2.52),(1.04,-.40,2.80))];LB=[(-1,(-.115,.03,1.82),(-.17,-.14,1.22),(-.10,.14,.62)),(1,(.115,.03,1.82),(.15,-.20,1.24),(.12,.06,.66))];T=[]
    for _,s,o,e,h in KL:adele(A,o,e,h,.090,k=.035);A.el(o,(.095,.09,.095),k=.045)
    for s,k,q,a in LB:uzuv(A,k,q,a,.128,k=.05,kas=.8,ters=-1);
    F=Alan((-.35,-.35,.28),(.35,.30,.75),.0042)
    for s,k,q,a in LB:F.boru([[*a,.040],[a[0],a[1]-.03,a[2]-.09,.046],[a[0],a[1]-.10,a[2]-.18,.036],[a[0],a[1]-.13,a[2]-.25,.022]],k=.02,n=4);[F.boru([[a[0]+(j-2)*.013,a[1]-.125,a[2]-.235,.013],[a[0]+(j-2)*.016,a[1]-.15,a[2]-.285+.006*abs(j-1),.009]],k=.008) for j in range(5)];F.el((a[0],a[1]+.035,a[2]-.05),(.028,.032,.04),k=.02)
    Y.ekle(A.ag(.0008,.0025,8),MR,'Beden');Y.ekle(F.ag(.0006,.001,14),MR,'Beden')
    H=Alan((-1.0,-1.25,2.0),(1.35,-.15,3.30),.0038);kc=V(-.24,-.66,2.44);T.append(kavra(H,kc,(.12,.0,1),KL[0][4],1.35,.024));kc2=V(-.27,-.66,2.27);T.append(el(H,KL[1][4],(.42,-.55,.72),1.35,rot=-40,ac=.7,uz=1.25,k=.014));Y.ekle(H.ag(.0006,.001,14),MR,'Beden');Y.ekle(birles(T),TR,'Beden')
    # ---- baş: gözleri altın bantla bağlı, bandın altından altın yaş
    O=V(0,-.055,3.16);R=don(10,0,-10);P=lambda x,y,z:O+R@(V(x,y,z)*1.26);B=Alan((-.22,-.30,2.86),(.22,.18,3.42),.0022);yuzu(B,O,1.26,(10,0,-10),True,uzun=1.06);B.boru([[0,.0,2.88,.070],[0,-.02,3.05,.076]],k=.05);Y.ekle(B.ag(.0003,.0006,20,lambda v,n:-.0020*np.clip(1-np.abs(gur(v,8,2))*30,0,1)*(gur(v,3,2)>-.1)),MR,'Baş');fn=lambda u,v:(lambda a,r:np.stack([np.sin(a)*(.076+r),-np.cos(a)*(.0935+r)-.0*a,.016+(v-.5)*.046+.003*np.sin(a*9+v*8)-.006*np.cos(a)],-1))(u*2*PI,.005+.0035*np.sin(v*17+u*20));a,b=yuz(fn,160,18);Y.ekle((np.array([P(*q) for q in a]),b),B2,'Baş',kal=.004);Y.ekle(birles([tup([[*P(np.sin(a)*.083,-np.cos(a)*.1015,.016+dz-.006*np.cos(a)),.0030] for a in np.linspace(0,2*PI,60)],None,8,1) for dz in(-.023,.023)]),AL,'Baş');L=[]
    for s in(-1,1):
        for j in range(5):x=s*(.0305+(j-2)*.0062);l=g.uniform(.04,.115);L.append(tup([[*P(x,-.0905,-.006),.0022],[*P(x*1.05,-.094+.1*abs(x),-.006-l*.4),.0030],[*P(x*1.1,-.079+.15*abs(x),-.006-l),.0036]],None,8,6))
    Y.ekle(birles(L),KN,'Baş');Y.ekle(birles([bant([P(.0,.105,.02),P(.05,.16,-.05),P(.09,.20,-.25),P(.16,.24,-.52)],[.022,.028,.032,.028],(1,.2,0),3,20,160,.02,taban=.9,oy=.1,sik=3),bant([P(.0,.105,.02),P(-.04,.17,-.08),P(-.11,.20,-.30),P(-.10,.26,-.46)],[.022,.028,.032,.028],(1,.2,0),5,20,160,.02,taban=.9,oy=.1,sik=3)]),B2,'Baş',kal=.003)
    Y.ekle(birles([sac_demet([P(s*.02,-.06,.118),P(s*.07,.06,.09)],[P(s*.17,.02,-.52),P(s*.27,.14,-.72)],170,.0056,60+i,.05,(s*.11,.03,.10)) for i,s in enumerate((-1,1))]+[sac_demet([P(-.06,.05,.12),P(.06,.09,.09)],[P(-.2,.16,-.6),P(.2,.2,-.8)],130,.0058,67,.05,(0,.12,.1))]),SC,'Saç')
    # ---- hale: üç iç içe altın halka, ışın kılıçları, kırık bir parça
    hc=O+V(0,.24,.10);L,L2,I=[],[],[]
    for r,k,a0,a1 in((.62,.022,-2.55,2.9),(.54,.009,-3.14,3.14),(.78,.013,-2.9,2.35)):L.append(tup([[*(hc+V(np.sin(t)*r,0,np.cos(t)*r)),k] for t in np.linspace(a0,a1,170)],None,14,1))
    for i in range(48):
        t=i*2*PI/48;b=hc+V(np.sin(t),0,np.cos(t))*.62;l=.50 if i%8==0 else(.28 if i%4==0 else .13)
        if -2.55<((t+PI)%(2*PI)-PI)<2.35:L2.append(koni(b,b+V(np.sin(t),0,np.cos(t))*l,.020 if i%4==0 else .011,10,kes=lambda a,t_:1+.0*a))
    w=np.arange(72)*2*PI/72;L.append(cogalt(kure((0,0,0),.0125,12),np.column_stack([hc[0]+np.sin(w)*.58,0*w+hc[1]-.012,hc[2]+np.cos(w)*.58])));fn=lambda u,v:np.stack([hc[0]+np.sin(u*2*PI)*(.545+.070*v),hc[1]+.004-.010*oyma(u*60,v*4+u*3),hc[2]+np.cos(u*2*PI)*(.545+.070*v)],-1);Y.ekle(yuz(fn,900,20),A2,'Hale',kal=.008);Y.ekle(birles(L+L2),AL,'Hale');Y.ekle(halka(hc+V(0,.02,0),.70,.006,(90,0,0),160,8),IS,'Hale');Y.isikla(hc+V(0,-.02,0),0xFFB850,5,.3)
    # ---- altı kanat: üst, orta, alt çiftler; her biri dört kat tüy
    TU=tuyler();KN_=[];rk=[(TY,T2,TY),(TY,TY,T2),(T2,T3,T2)];zi=[]
    for i,(e,w,u,b1) in enumerate((((.62,.50,3.34),(.84,.46,4.22),(1.02,.52,4.66),1.12),((.92,.56,2.92),(1.44,.46,3.46),(1.76,.50,3.72),1.00),((.62,.48,2.12),(.98,.42,1.86),(1.22,.46,1.50),.92))):
        for s in(-1,1):
            X=lambda p:V(p[0]*s,p[1],p[2]);o=X((.14,.18,2.62-.20*i));KM_=[o,X(e),X(w),X(u)];d0,d1,d2=[((.15,-.0,-1),(.55,.0,-.9),(.42,.05,.85)),((.05,.0,-1),(.55,.0,-.95),(.95,.0,.35)),((-.05,.0,-1),(.18,.0,-1),(.75,.0,-.85))][i]
            def yon(t,d0=d0,d1=d1,d2=d2,s=s):v=V(*d0)*(1-t*2)+V(*d1)*t*2 if t<.5 else V(*d1)*(2-2*t)+V(*d2)*(2*t-1);return V(v[0]*s,v[1],v[2])
            ms=(rk[i] if s>0 else (rk[i][1],rk[i][2],rk[i][0]))
            for k,(n,b,kt,m) in enumerate(((44,lambda t:b1*(.55+.75*t**.8)*(1-.18*(t>.96)),.05,ms[0]),(46,lambda t:b1*(.42+.42*t),.0,ms[1]),(52,lambda t:b1*(.28+.20*t),-.030,ms[2]),(60,lambda t:b1*(.17+.09*t),-.055,ms[0]))):
                p,M,q=kanat_tuy([*KM_],yon,n,b,i*10+k+int(s+1),kt);k_=g.random(n)>(.10 if k<2 else .04);Y.ekle(cogalt(TU,p[k_],M[k_],q[k_]),m,'Kanat',kal=.003)
            W=Alan(np.min(KM_,0)-.2,np.max(KM_,0)+.2,.008);W.boru([[*KM_[0],.085],[*((KM_[0]+KM_[1])/2),.078],[*KM_[1],.062],[*((KM_[1]+KM_[2])/2),.055],[*KM_[2],.040],[*KM_[3],.014]],k=.03,n=5);Y.ekle(W.ag(.001,.004,9),MR,'Kanat');p,M,b=dose(W.ag(),2600,i*3+int(s)+2,lambda q,s=s:np.column_stack([0*q[:,0]+s*.3,0*q[:,0],0*q[:,0]-1]),lambda q:.10+0*q[:,0],lambda c,n:n[:,1]<.5,.7);Y.ekle(cogalt(TU,p,M,b*1.5),ms[2],'Kanat',kal=.002);KN_.append(KM_);zi.append(KM_)
    # ---- zırh ve örtü: altın göğüslük (oymalı), omuz başları, kemer, kat kat etek
    v,f=levha([(.236,.04),(.232,.12),(.250,.22),(.262,.30),(.244,.40),(.18,.47)],178,520,sus=.0062,n=24,sk=30)[:2];v=v*V(1,.74,1)+V(0,.005,2.20);v[:,1]-=.024*np.exp(-((np.abs(v[:,0])-.10)/.065)**2-((v[:,2]-2.52)/.085)**2);Y.ekle((v,f),AL,'Göğüslük',kal=.012);L=[]
    for z,r in((.045,.238),(.47,.182),(.235,.256)):L.append(tup([[np.cos(a)*r,.005+np.sin(a)*r*.74,2.20+z,.0105] for a in np.linspace(0,2*PI,90)],None,10,1))
    L+=[kure((0,-.196,2.50),(.030,.018,.040),24)];Y.ekle(birles(L),A2,'Göğüslük');Y.ekle(kure((0,-.212,2.50),(.019,.012,.028),24),IS,'Göğüslük');Y.isikla((0,-.32,2.50),0xFFB850,.8,.03);zirhla(Y,[omuzluk((.345*s,.02,2.80),(.92*s,-.08,.40),.165,4,s,.004) for s in(-1,1)],AL,A2,AL,'Omuzluk');zirhla(Y,[boru_zirh(V(*e)+(V(*h)-V(*e))*.12,V(*e)+(V(*h)-V(*e))*.88,.074,.052,.10,.0025) for _,s,o,e,h in KL],AL,A2,AL,'Kolluk')
    L=[]
    for k,z in enumerate((1.98,1.925,1.87)):L.append(tup([[np.cos(a)*(.196+.014*k),.03+np.sin(a)*(.150+.012*k),z-.012*np.cos(a*2),.020] for a in np.linspace(0,2*PI,80)],None,12,1,lambda a,t:1+.08*np.sin(t*260)))
    Y.ekle(birles(L),AL,'Kemer');MB=cer((0,-1,.1));v,f=torna([(.0005,.028),(.045,.026),(.080,.012),(.088,-.012)],90,n=5);r=np.hypot(v[:,0],v[:,1]);v[:,2]+=.006*oyma(np.arctan2(v[:,1],v[:,0])*4,r*60)*(r>.03);Y.ekle((v@MB.T+V(0,-.165,1.925),f),AL,'Kemer');Y.ekle(kure((0,-.196,1.925),(.024,.012,.024),24),IS,'Kemer')
    sr=lambda ak:(lambda P,u,v:P+np.stack([.22*v**2*ak,.30*v**1.8,0*v],-1))
    Y.ekle(cuppe((0,.03),.205,.66,1.90,.26,15,.17,-250,70,toh=2,on=.90,us=1.35,nu=980,nv=360,taban=.84,oy=.20,sik=22,delik=.07,yay=sr(.6),burus=.011),BZ,'Etek',kal=.005);Y.ekle(cuppe((0,.03),.215,.56,1.90,.72,14,.16,-215,-10,toh=7,on=.92,us=1.3,nu=560,nv=240,taban=.82,oy=.22,sik=14,yay=sr(-.4)),B2,'Etek',kal=.005);Y.ekle(cuppe((0,.03),.215,.60,1.90,.55,13,.16,10,170,toh=9,on=.92,us=1.3,nu=560,nv=260,taban=.82,oy=.22,sik=14,yay=sr(.8)),B2,'Etek',kal=.005)
    Y.ekle(bant([(0,-.175,1.86),(.01,-.27,1.50),(.05,-.30,1.05),(.12,-.18,.62),(.22,.0,.30)],[.085,.105,.12,.125,.11],(1,0,0),4,60,420,.03,taban=.90,oy=.12,sik=5),B2,'Etek',kal=.005);q=egri([(0,-.183,1.86),(.01,-.279,1.50),(.05,-.309,1.05)],20);Y.ekle(cogalt(torna([(.0005,.006),(.020,.005),(.024,-.004)],20),yol_boyu(q,.062)[0],(0,-1,.1)),AL,'Etek')
    # eteğe dizili altın levhalar
    LV=[]
    for i in range(11):a=np.radians(-172+16.4*i);d=V(np.cos(a),np.sin(a)*.9,0);fn=lambda u,v,d=d,a=a:(lambda x:V(0,.03,0)+d*(.232+.13*v)[...,None]+V(-np.sin(a),np.cos(a),0)*(x*.052*(1-.0*v)*np.where(v>.78,np.maximum((1-v)/.22,0)**.6,1))[...,None]+V(0,0,1)*(1.86-.36*v)[...,None]+d*((1-x*x)*.014+.007*oyma(x*4+i,v*17))[...,None])((u-.5)*2);LV.append(yuz(fn,34,110))
    Y.ekle(birles(LV),AL,'Kemer',kal=.006)
    # ---- dev kılıç (iki el boyu), sol elde yükselen ışık küresi ve gözler
    ek=birim(V(.12,.0,1));Mk=cer(ek,(1,0,0));S,Hk,D=kilic(1.92,.086,.017,.27,.40,tip=2);S2=S[0].copy();K_=lambda m:(m[0]@Mk.T+kc-ek*.14,m[1]);Y.ekle(K_(S),CL,'Kılıç');Y.ekle(K_(Hk),AL,'Kılıç');Y.ekle(K_(D),DR,'Kılıç');fr=[]
    for i in range(9):z=-.22-.15*i;fr.append(tup([[-.012,-.0165,z,.0022],[.012,-.0165,z+.03,.0026],[-.010,-.0165,z+.06,.0022]],None,6,5));fr.append(tup([[0,-.0165,z-.01,.0020],[.0,-.0165,z+.075,.0020]],None,6,1))
    Y.ekle(K_(birles(fr)),IS,'Kılıç');kr=V(1.24,-.66,3.12);Y.ekle(kure(kr,.055,30),IS,'Işık küresi');Y.isikla(kr+V(0,-.12,.0),0xFFB850,4,.06);L=[halka(kr,r,k,(a,b,0),70,8) for r,k,a,b in((.12,.0055,70,20),(.155,.0045,20,60),(.19,.0040,110,-35))];Y.ekle(birles(L),AL,'Işık küresi')
    # kopup düşen mermer kırıkları ve tüyler
    L=[]
    for i in range(46):a=g.uniform(0,2*PI);r=g.uniform(.15,.75);z=g.uniform(.05,1.3);L.append(tas((np.cos(a)*r+.1,.15+np.sin(a)*r,z*g.random()),(g.uniform(.008,.045),)*3,i))
    Y.ekle(birles(L),MR,'Kırıklar',False);P_,M_=[],[]
    for i in range(38):P_.append(V(g.uniform(-1.4,1.4),g.uniform(-.9,1.),.02 if i<26 else g.uniform(.2,1.6)));M_.append(don(*(g.uniform(-14,14,2) if i<26 else g.uniform(-60,60,2)),g.uniform(0,360)))
    Y.ekle(cogalt(TU,P_,np.array(M_),g.uniform(.16,.42,38)),TY,'Kırıklar',kal=.002)
    Y.bag={'Omuzluk':'kol','Kolluk':'kol','Baş':'omurga!','Saç':'omurga!','Hale':'hale!','Kılıç':'kılıç!','Kanat':'kanat','Göğüslük':'omurga','Kemer':'omurga'}
    Y.kem=[('omurga',[(0,.04,1.82),(0,.03,2.06),(0,.0,2.36),(0,.02,2.74),(0,-.01,2.96),(0,-.06,3.34)])]+[('kol',[o,e,h,tuple(kc if s<0 else V(*h)+V(.10,-.14,.17))]) for _,s,o,e,h in KL]+[('bacak',[k,q,a,(a[0],a[1]-.13,a[2]-.26)]) for s,k,q,a in LB]+[('kanat',[tuple(q) for q in K]) for K in KN_]+[('kılıç',[tuple(kc),tuple(kc-ek*.9),tuple(kc-ek*2.0)]),('hale',[tuple(hc),tuple(hc+V(0,0,.75))])]
    Y.baba={'kılıç':'kol'};Y.kes={'kanat':[(0,.25),(1,.4)],'kılıç':[(0,.0)],'hale':[(0,.1)]};Y.ic='tas';Y.oz=1100;Y.yogun={'kanat':.36,'hale':.15,'kılıç':.8};Y.eklem={'kanat':('koni',38,18)};Y.sonum=[.35,4.]
    Y.zayif=['Alnındaki bant: koparsa ışığını denetleyemez, kendi saldırısından yanar'];Y.kam=dict(aci=-18,lens=56,alcak=.22,dolu=1.12);Y.ayr=[((0,-.05,3.18),2.8,-14,0),((0,-.1,2.40),3.2,-20,0),((-1.0,.5,3.7),4.6,-12,-4),((0,-.1,1.55),3.6,-24,0)];return Y
