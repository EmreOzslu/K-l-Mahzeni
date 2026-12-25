"""Ovidar, Gökküre Bekçisi: başı halkalı gökküre, gövdesi saat düzeneği, dört kollu yıldız bilgini. Boy ~4,4 m."""
from arac import *
def cark(r,dis,kal=.03,kol=5,toh=0):
    """Dişli çark: diş, jant, kollar, göbek."""
    a=np.linspace(0,2*PI,dis*8,endpoint=False);q=(a*dis/(2*PI))%1;R=r*(1+.075*np.where(q<.30,1,np.where(q<.42,(.42-q)/.12,np.where(q<.88,0,(q-.88)/.12)))-.0);n=len(a);v=[]
    for z,k in((-kal/2,0),(kal/2,0),(kal/2,1),(-kal/2,1)):v.append(np.column_stack([np.cos(a)*(R if k==0 else r*.80),np.sin(a)*(R if k==0 else r*.80),0*a+z]))
    v=np.vstack(v);f=[(s*n+i,s*n+(i+1)%n,((s+1)%4)*n+(i+1)%n,((s+1)%4)*n+i) for s in range(4) for i in range(n)];L=[(v,f),torna([(r*.10,-kal*.8),(r*.20,-kal*.8),(r*.20,kal*.8),(r*.10,kal*.8),(.0005,kal*.7)],28)]
    for i in range(kol):t=i*2*PI/kol+toh;L.append(tup([[np.cos(t)*r*.12,np.sin(t)*r*.12,0,kal*.62],[np.cos(t+.22)*r*.48,np.sin(t+.22)*r*.48,0,kal*.42],[np.cos(t)*r*.83,np.sin(t)*r*.83,0,kal*.55]],None,10,6))
    return birles(L)
def kur():
    Y=Boss();g=rs(707)
    ET=mlz('et','et',0x8E8290,0x4A404E,0xC8BCC4,ol=8,bump=.4,sss=.10,ruf=.5,cat=.3);PR=mlz('pr','pirinc',0xA88448,0x523A16,0xE4C27C,ol=7,ruf=.28);P2=mlz('p2','pirinc',0x7A6038,0x34240E,0xC09A5C,ol=7,ruf=.42);DM=mlz('dm','demir',0x4E4C50,0x201F22,0x9A969C,ol=6);BZ=mlz('bz','bez',0x2E2A46,0x100E1C,0x5E5684,ol=4,bump=.4);B2=mlz('b2','bez',0x6E5A3A,0x32260F,0xB09868,ol=4,bump=.4);B3=mlz('b3','bez',0x4A2A3A,0x1E0E18,0x7E4E62,ol=4);IS=mlz('is','',0,parla=0xB894FF,guc=8);I2=mlz('i2','',0,parla=0xFFC060,guc=9);CM=saydam(mlz('cm','cam',0x9A8AC8,0x4A3E78,0xE0D8F4,ruf=.05),.30);KM=mlz('km','kemik',0xC4B494,0x665640,0xE8DEC4,ol=9);DR=mlz('dr','deri',0x4A3226,0x1C120D,0x7E5A42);TR=mlz('tr','kemik',0x2A2430,0x100D14,0x625A6A);GK=mlz('gk','tas',0x24203C,0x0C0A18,0x4A4270,ol=4,ruf=.3,cat=.0,bump=.2);AY=mlz('ay','tas',0xA89E8E,0x5E564A,0xDCD4C4,ol=6);KT=mlz('kt','bez',0xA89470,0x5E4E34,0xD8C8A0,ol=6,bump=.3)
    A=Alan((-1.5,-1.35,1.15),(1.5,.6,3.30),.0060);om=V(.34,.04,2.62);govde(A,(0,.05,1.66),(0,.02,2.30),(0,-.04,2.76),om,1.30,.75,10,.06)
    KL=[('kol',-1,(-.34,.04,2.62),(-.78,.10,2.88),(-.98,-.36,3.24)),('kol',1,(.34,.04,2.62),(.80,.06,2.42),(1.10,-.42,2.62)),('kol',-1,(-.27,.03,2.36),(-.72,-.08,2.02),(-.72,-.62,2.02)),('kol',1,(.27,.03,2.36),(.66,-.12,2.00),(.28,-.62,1.94))];T=[]
    for _,s,o,e,h in KL:adele(A,o,e,h,.090,k=.035);A.el(o,(.09,.085,.085),k=.05)
    Y.ekle(A.ag(.002,.004,8,et_yuzu(1.2,.003)),ET,'Beden');H=Alan((-1.35,-1.25,1.55),(1.45,-.15,3.75),.0042);T.append(el(H,KL[0][4],(-.25,-.45,.85),1.45,rot=-30,ac=.9,uz=1.35,k=.015));T.append(el(H,KL[1][4],(.55,-.70,.25),1.45,rot=90,ac=.9,uz=1.35,k=.015));ac=V(-.72,-.78,2.06);T.append(kavra(H,ac,(.0,-.05,1),KL[2][4],1.45,.028));T.append(el(H,KL[3][4],(-.35,-.65,.18),1.45,rot=0,ac=.8,uz=1.2,k=.015));Y.ekle(H.ag(.0014,.002,14,et_yuzu(1.8,.002)),ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    # ---- baş: halkalı gökküre; içinde küçük güneş, kabukta takımyıldız
    O=V(0,-.06,3.30);L,L2=[],[];Y.ekle(tup([[0,-.02,2.72,.10],[0,-.03,2.86,.062],[0,-.05,2.98,.050],[0,-.06,3.02,.075]],None,30,8,lambda a,t:1+.06*np.sin(a*12)),P2,'Baş')
    m=kure((0,0,0),1.,120);v=m[0]*.215;c=np.array([np.array(m[0])[list(q)].mean(0) for q in m[1]]);ac_=(gur(c,1.6,3)>.02)&(c[:,1]<.5);Y.ekle((v+O,[q for q,k in zip(m[1],ac_) if not k]),GK,'Baş',kal=.010);Y.ekle(kure(O,.110,40),I2,'Baş');Y.isikla(O+V(0,-.18,0),0xFFC060,4,.08);ys=[]
    for i in range(130):d=birim(g.normal(size=3));ys.append(O+d*.222)
    Y.ekle(cogalt(kure((0,0,0),1.,8),ys,None,g.uniform(.0018,.0060,130)),IS,'Baş');ys=np.array(ys);cz=[]
    for i in range(46):
        d=np.linalg.norm(ys-ys[i],axis=1);j=np.argsort(d)[1+i%2]
        if d[j]<.13:cz.append(tup([[*ys[i],.0012],[*(O+birim((ys[i]+ys[j])/2-O)*.224),.0012],[*ys[j],.0012]],None,5,3))
    Y.ekle(birles(cz),IS,'Baş')
    for r,k,rot in((.275,.0125,(90,0,0)),(.318,.0155,(78,28,0)),(.365,.0125,(112,-34,0)),(.42,.017,(8,16,0)),(.262,.009,(0,90,0))):L.append(halka(O,r,k,rot,150,12));w=np.arange(48)*2*PI/48;p=np.column_stack([np.cos(w)*r,np.sin(w)*r,0*w])@don(*rot).T+O;L2.append(cogalt(cubuk((0,0,0),(.0022,.0022,.016)),p[::1],np.broadcast_to(don(*rot),(48,3,3))));L2.append(cogalt(kure((0,0,0),.017,14),p[::12]))
    Y.ekle(birles(L),PR,'Baş');Y.ekle(birles(L2),P2,'Baş');Y.ekle(birles([kure(O+don(78,28,0)@V(.318*np.cos(1.9),.318*np.sin(1.9),0),.040,30),kure(O+don(112,-34,0)@V(.365*np.cos(4.3),.365*np.sin(4.3),0),.028,30)]),AY,'Baş');Y.ekle(kure(O+don(8,16,0)@V(.42*np.cos(-1.1),.42*np.sin(-1.1),0),.034,30),I2,'Baş')
    # ---- arkada dev usturlap halesi: burç halkası, ibreler, dönen gezegenler
    hc=V(0,.34,3.16);q=lambda r,t,y=0:hc+V(np.sin(t)*r,y,np.cos(t)*r);L,L2=[],[]
    fn=lambda u,v:np.stack([hc[0]+np.sin(u*2*PI)*(.88+.17*v),hc[1]+.0-.009*oyma(u*96,v*7+u*4),hc[2]+np.cos(u*2*PI)*(.88+.17*v)],-1);Y.ekle(yuz(fn,1400,34),P2,'Usturlap',kal=.012)
    for r,k in((.88,.016),(1.05,.022),(1.10,.008),(.60,.014),(.63,.006)):L.append(halka(hc,r,k,(90,0,0),190,12))
    for i in range(12):
        t=i*PI/6;L.append(tup([[*q(.60,t),.010],[*q(.74,t+.05),.012],[*q(.88,t),.010]],None,10,6));p=q(1.05,t);L.append(koni(p,p+(p-hc)*(.26 if i%3==0 else .13),.026,12));L2.append((lambda m:(m[0]@don(90,0,0).T+q(.965,t,-.022),m[1]))(torna([(.0005,.012),(.040,.010),(.052,.0),(.054,-.012)],32,n=3)));s=[[(-.5,0),(0,.6),(.5,0),(0,-.6)],[(-.5,.5),(.5,-.5)],[(-.5,-.4),(0,.5),(.5,-.4)],[(0,.6),(0,-.6)],[(-.5,.2),(.5,.2),(-.3,-.5),(.3,-.5)],[(-.5,-.5),(-.2,.5),(.2,-.5),(.5,.5)]][i%6];L.append(tup([[q(.965,t)[0]+x*.044,hc[1]-.038,q(.965,t)[2]+z*.044,.0042] for x,z in s],None,8,3 if len(s)>2 else 1))
    for t,l,k in((.55,1.02,.016),(-1.15,.86,.020),(2.5,.80,.012)):L.append(tup([[*q(.10,t+PI,-.05),.004],[*q(.0,t,-.05),k],[*q(l*.55,t,-.05),k*.7],[*q(l*.8,t,-.05),k*1.5],[*q(l,t,-.05),.002]],None,10,7))
    Y.ekle(birles(L),PR,'Usturlap');Y.ekle(birles(L2),DM,'Usturlap');Y.ekle(tup([[0,.12,2.50,.045],[0,.30,2.56,.040],[0,.36,2.80,.036],[0,.35,3.16,.030]],None,16,7),P2,'Usturlap');L=[]
    for i,(t,r,k) in enumerate(((.95,1.40,.080),(-.70,1.34,.058),(-1.62,1.30,.092),(1.85,1.34,.052),(.12,1.44,.045))):
        p=q(r,t,-.02);Y.ekle(kure(p,k,40),(AY,GK,I2,AY,IS)[i],'Gezegen');L.append(tup([[*q(1.05,t),.009],[*q(r*.92,t+.03),.007],[*p,.006]],None,8,6));L.append(halka(p,k*1.55,.0055,(60+20*i,25*i,0),60,8))
        if i==2:Y.isikla(p+V(0,-.2,0),0xFFC060,2.5,.08)
    Y.ekle(birles(L),PR,'Gezegen')
    # ---- göğüste açık saat düzeneği
    CR=[];C2=[];M=cer((0,-1,.12));K_=lambda m,p:(m[0]@M.T+V(*p),m[1])
    for i,(x,z,r,n,y) in enumerate(((0,2.36,.150,30,-.235),(.150,2.50,.080,18,-.255),(-.150,2.52,.092,20,-.225),(.125,2.20,.070,16,-.255),(-.130,2.21,.084,18,-.215),(0,2.13,.066,16,-.250),(.0,2.57,.056,14,-.262),(.215,2.36,.046,12,-.225),(-.222,2.36,.050,12,-.205))):(CR if i%2 else C2).append(K_(cark(r,n,.022,5+i%2,i),(x,y,z)))
    Y.ekle(birles(CR),PR,'Düzenek');Y.ekle(birles(C2),P2,'Düzenek');Y.ekle(K_(halka((0,0,0),.300,.022,(0,0,0),130,14),(0,-.170,2.36)),PR,'Düzenek');Y.ekle(K_(torna([(.0005,.105),(.12,.095),(.22,.055),(.292,.0)],80,n=6),(0,-.185,2.36)),CM,'Düzenek');Y.ekle(K_(kure((0,0,.035),.040,26),(0,-.235,2.36)),IS,'Düzenek');Y.isikla((0,-.42,2.36),0xB894FF,1.6,.05);w=np.arange(24)*PI/12;Y.ekle(K_(percin(np.column_stack([np.cos(w)*.300,np.sin(w)*.300,0*w+.018]),(0,0,1),.012),(0,-.170,2.36)),DM,'Düzenek')
    # ---- omuz: güneş kadranları, kürklü değil katlı pelerin yakası
    zirhla(Y,[omuzluk((.37*s,.04,2.70),(.90*s,-.08,.45),.200,4,s,.0055,5) for s in(-1,1)],P2,PR,PR,'Omuzluk');zirhla(Y,[boru_zirh(V(*e)+(V(*h)-V(*e))*.14,V(*e)+(V(*h)-V(*e))*.88,.076,.054,.12,.003) for _,s,o,e,h in KL],P2,PR,PR,'Kolluk')
    Y.ekle(cuppe((0,.04),.22,.36,2.84,2.62,9,.09,-20,200,toh=4,on=.85,us=.8,nu=360,nv=90,taban=.95,oy=.05,sik=10),B3,'Yaka',kal=.012);Y.ekle(cuppe((0,.06),.36,.92,2.70,.10,13,.15,8,172,toh=14,on=.86,us=1.15,nu=820,nv=420,taban=.88,oy=.14,sik=16,delik=.09,burus=.012),BZ,'Pelerin',kal=.006)
    # pelerin üstünde işlenmiş takımyıldızlar
    # ---- cüppe: katlar, orta şerit (yıldız haritası), kemerde kum saatleri, tomarlar
    Y.ekle(cuppe((0,.04),.235,.70,1.80,.02,17,.13,-240,60,toh=2,on=.94,us=1.45,nu=960,nv=360,taban=.95,oy=.06,sik=24,burus=.012),BZ,'Cüppe',kal=.006);Y.ekle(cuppe((0,.04),.245,.62,1.82,.40,14,.13,-86,52,toh=6,on=.94,us=1.4,nu=520,nv=260,taban=.88,oy=.14,sik=12),B3,'Cüppe',kal=.006);Y.ekle(cuppe((0,.04),.245,.62,1.82,.40,14,.13,-232,-94,toh=8,on=.94,us=1.4,nu=520,nv=260,taban=.88,oy=.14,sik=12),B3,'Cüppe',kal=.006)
    sp=[(0,-.245,1.84),(0,-.37,1.50),(0,-.51,1.05),(0,-.66,.60),(0,-.74,.22)];Y.ekle(bant(sp,[.110,.130,.150,.165,.165],(1,0,0),4,90,460,.018,taban=.95,oy=.05,sik=5),B2,'Cüppe',kal=.007);Q=egri(sp,20);L=[]
    for i in range(9):k=int(6+i*8);p=Q[k]+V(0,-.020,0);n=birim(np.cross(V(1,0,0),Q[k+1]-Q[k]));n=n if n[1]<0 else -n;M2=cer(n);r=.062+.006*i;L+=[(lambda m:(m[0]@M2.T+p,m[1]))(m) for m in(halka((0,0,0),r,.0052,(0,0,0),50,8),halka((0,0,0),r*.55,.0040,(0,0,0),40,8))]+[(lambda m:(m[0]@M2.T+p,m[1]))(tup([[np.cos(t)*r*.55,np.sin(t)*r*.55,0,.004],[np.cos(t)*r*1.35,np.sin(t)*r*1.35,0,.0012]],None,6,1)) for t in np.arange(8)*PI/4+(i%2)*.39]
    Y.ekle(birles(L),PR,'Cüppe');KB=lambda a:V(np.cos(a)*.262,.04+np.sin(a)*.235,1.80);Y.ekle(tup([[*KB(a),.034] for a in np.linspace(0,2*PI,80)],None,14,1,lambda a,t:1+.06*np.sin(t*280)),DR,'Kemer');MB=cer((0,-1,0));Y.ekle((lambda m:(m[0]@MB.T+V(0,-.225,1.80),m[1]))(birles([cark(.080,22,.018,6),halka((0,0,.012),.052,.006,(0,0,0),50,8)])),PR,'Kemer');L,L2,L3,L4=[],[],[],[]
    for i,a in enumerate(np.radians((-150,-122,-60,-32,-8))):
        p=KB(a)+V(np.cos(a)*.07,np.sin(a)*.07,-.20-.04*(i%2));o=.9+.2*(i%2);L+=[torna([(.0005,z),(.046,z),(.048,z+.006),(.046,z+.014),(.0005,z+.014)],30,p) for z in(-.082,.068)]+[tup([[*(p+V(np.cos(t)*.040,np.sin(t)*.040,-.075)),.0042],[*(p+V(np.cos(t)*.040,np.sin(t)*.040,.075)),.0042]],None,8,1) for t in np.arange(4)*PI/2+.4];L2.append(torna([(.0005,-.066),(.030,-.062),(.033,-.040),(.018,-.010),(.0045,.0),(.018,.010),(.033,.040),(.030,.062),(.0005,.066)],34,p,n=5));L3.append(torna([(.0005,-.064),(.028,-.060),(.027,-.040),(.003,-.024),(.0005,-.022)],24,p,n=3));L4.append(agir_zincir([KB(a),p+V(0,0,.09)],.014,.0045))
    Y.ekle(birles(L+L4),PR,'Kum saati');Y.ekle(birles(L2),CM,'Kum saati');Y.ekle(birles(L3),I2,'Kum saati');L=[]
    for i in range(7):a=np.radians(200+i*22+(-0));p=KB(a)+V(np.cos(a)*.06,np.sin(a)*.05,-.02);d=birim(V(np.cos(a)*.3+g.normal()*.2,.1,1));L.append(tup([[*(p-d*.20),.024],[*(p+d*.20),.024]],None,18,8,lambda a_,t:1+.05*np.sign(np.sin(t*40))));L.append(halka(p-d*.1,.027,.004,cer(d),20,6))
    Y.ekle(birles(L),KT,'Kum saati')
    # ---- asa: güneş saati başlı; açık elde dönen küçük güneş dizgesi; kitap
    ek=birim(V(.0,-.05,1));sb=ac-ek*2.02;Mk=cer(ek,(1,0,0));K2=lambda m:(m[0]@Mk.T+sb,m[1]);D=[torna([(.0005,.0),(.012,.02),(.030,.10),(.022,.14),(.025,.20),(.025,3.02),(.040,3.05),(.052,3.10),(.030,3.16),(.022,3.20),(.0005,3.22)],26,n=3,kes=lambda a,t:1+.09*np.sin(a*6+t*130)*((t>.2)&(t<.8)))]
    D+=[halka((0,0,3.46),.235,.0165,(90,0,0),100,12),halka((0,0,3.46),.175,.008,(90,0,0),90,10),halka((0,0,3.46),.235,.010,(90,0,90),90,10),halka((0,0,3.46),.235,.008,(0,0,0),90,10)]+[koni((np.sin(t)*.235,0,3.46+np.cos(t)*.235),(np.sin(t)*(.36 if i%2 else .44),0,3.46+np.cos(t)*(.36 if i%2 else .44)),.017,10) for i,t in enumerate(np.arange(16)*PI/8) if i!=8];Y.ekle(K2(birles(D)),PR,'Asa');Y.ekle(K2(kure((0,0,3.46),.078,34)),IS,'Asa');Y.isikla(sb+ek*3.46+V(0,-.16,0),0xB894FF,5,.07);Y.ekle(K2(halat([[np.cos(t*60)*.031,np.sin(t*60)*.031,1.86+.40*t] for t in np.linspace(0,1,140)],.007,1,2,1,8)),DR,'Asa')
    gz=V(1.36,-.72,2.86);Y.ekle(kure(gz,.052,30),I2,'Güneş dizgesi');Y.isikla(gz+V(-.03,-.08,0),0xFFC060,2.5,.05);L=[]
    for i in range(5):r=.10+.045*i;rt=(12+6*i,18-8*i,0);L.append(halka(gz,r,.0030,rt,80,7));t=i*2.1;Y.ekle(kure(gz+don(*rt)@V(np.cos(t)*r,np.sin(t)*r,0),.012+.004*(i%3),20),(AY,GK,AY,I2,GK)[i],'Güneş dizgesi')
    Y.ekle(birles(L),PR,'Güneş dizgesi');bk=V(.12,-.84,1.98);R=don(-32,0,6);L=[]
    for s in(-1,1):fn=lambda u,v,s=s:np.stack([s*(.004+.205*u),(v-.5)*.30,.052*np.sin(np.minimum(u*2.2,1)*PI/2)-.030*u+.0015*np.sin(v*90)],-1);v_,f_=yuz(fn,30,60);L.append((v_@R.T+bk,f_))
    Y.ekle(birles(L),KT,'Kitap',kal=.004);Y.ekle(birles([(lambda m:(m[0]@R.T+bk,m[1]))(cubuk((s*.110,0,-.008),(.112,.162,.008),(0,-8*s,0))) for s in(-1,1)]),DR,'Kitap',False,pah=.004);Y.ekle(birles([(lambda m:(m[0]@R.T+bk+V(0,0,.0),m[1]))(tup([[s*(.05+.02*j),-.10+.035*j,.043,.0022],[s*(.17-.01*j),-.10+.035*j,.030,.0022]],None,5,4)) for s in(-1,1) for j in range(6)]),TR,'Kitap')
    # sayfalar havada savrulur
    L=[]
    for i in range(18):
        a=g.uniform(-2.6,-.4);r=g.uniform(.8,1.35);p=V(np.cos(a)*r,np.sin(a)*r*.7,g.uniform(.3,2.0));R=don(*g.uniform(-70,70,3));k=g.uniform(.5,1.4);v_,f_=yuz(lambda u,v:np.stack([(u-.5)*.15,(v-.5)*.21,.03*np.sin(u*3+k*3)+.03*np.cos(v*4*k)],-1),12,16);L.append((v_@R.T+p,f_))
    Y.ekle(birles(L),KT,'Sayfa',kal=.0015)
    Y.bag={'Omuzluk':'kol','Kolluk':'kol','Baş':'omurga!','Usturlap':'usturlap!','Gezegen':'usturlap!','Düzenek':'omurga','Asa':'asa!','Kemer':'omurga','Kum saati':'omurga','Yaka':'omurga'}
    Y.kem=[('omurga',[(0,.05,1.62),(0,.04,1.92),(0,.02,2.26),(0,.02,2.66),(0,-.03,2.92),(0,-.06,3.52)])]+[('kol',[o,e,h,tuple(V(*h)+d)]) for (_,s,o,e,h),d in zip(KL,(V(-.06,-.12,.21),V(.13,-.17,.06),V(0,-.20,.03),V(-.09,-.18,.04)))]+[('etek',[(0,.04,1.58),(0,.04,.9),(0,.05,.10)]),('asa',[tuple(sb+ek*1.2),tuple(sb+ek*2.1),tuple(sb+ek*3.6)]),('usturlap',[(0,.34,2.62),(0,.34,4.2)])]
    Y.baba={'asa':'kol'};Y.kes={'asa':[(0,.0)],'etek':[],'usturlap':[(0,.08)]};Y.ic='tas';Y.oz=850;Y.yogun={'usturlap':.10,'etek':.5,'asa':.7};Y.eklem={'etek':('koni',15,8)};Y.sonum=[.25,2.5]
    Y.zayif=['Göğsündeki saat düzeneği: camı kırılınca zamanı yavaşlatamaz'];Y.kam=dict(aci=-20,lens=58,alcak=.28);Y.ayr=[((0,-.06,3.30),3.4,-16,2),((0,-.2,2.36),2.8,-18,2),((-.3,.3,4.0),4.4,-10,-4),((.1,-.6,1.95),3.2,18,8)];return Y
