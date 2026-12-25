"""Selmeth, Yas Gelini: altı kollu, kaburga korseli, tül duvaklı gelin; eteğinin ucu mezar çiçeği ve kurukafa. Boy ~4,3 m (hale ile)."""
from arac import *
def kur():
    Y=Boss();g=rs(202)
    TN=mlz('tn','et',0xC4B4A8,0x8A7470,0xE8DCD0,ol=9,bump=.35,sss=.16,ruf=.42,cat=.35);GL=mlz('gl','bez',0xA89C90,0x5E5450,0xDCD2C4,ol=3.5,bump=.35);KY=mlz('ky','bez',0x3A2226,0x160C0F,0x6A4044,ol=4,bump=.4);TL=saydam(mlz('tl','bez',0xC8BEB4,0x8A807A,0xF0E8DE,ol=3,bump=.2),.58);KM=mlz('km','kemik',0xC4B292,0x665440,0xE8DCC0,ol=9);PR=mlz('pr','pirinc',0x9A7C4E,0x4E3618,0xD0AE74,ol=7);DM=mlz('dm','demir',0x44403E,0x1C1918,0x857C72,ol=6);MU=mlz('mu','mum',0xD8C4A0,0x9A7C54,0xF0E4CC);AL=mlz('al','',0,parla=0xFF9444,guc=13);SC=mlz('sc','sac',0x1C1618,0x0A0809,0x4A4044);KN=mlz('kn','et',0x1A0E10,0x0A0506,0x3A1E20,ruf=.25);TR=mlz('tr','kemik',0x241C1C,0x0E0A0A,0x5A4A46);CC=mlz('cc','tuy',0x8A7A72,0x4A3A38,0xD0C2B4);CK=mlz('ck','tuy',0x6A2428,0x2A0C10,0xA8484A);KR=mlz('kr','',0,parla=0xFF6A24,guc=4.5,lav=1);UR=mlz('ur','kabukdeniz',0x3A3436,0x141013,0x7A6E6A,ruf=.3)
    # ---- gövde: ince, uzun; dik ve kederli
    A=Alan((-1.5,-1.25,1.25),(1.5,.55,3.35),.0056);A.el((0,.04,1.52),(.20,.15,.16),k=.06);A.boru([[0,.04,1.52,.16],[0,.02,1.78,.108],[0,.0,2.02,.135],[0,.01,2.22,.12]],k=.06,n=4);A.el((0,-.0,2.14),(.185,.125,.17),k=.05)
    for s in(-1,1):A.boru([[.265*s,.02,2.36,.052],[.13*s,-.035,2.385,.030],[.02*s,-.055,2.36,.020]],k=.03,n=4);A.boru([[.25*s,.03,2.35,.055],[.10*s,.05,2.42,.055],[0,.03,2.46,.06]],k=.05);A.el((.08*s,-.095,2.13),(.080,.048,.070),k=.05);A.el((.10*s,.10,2.14),(.09,.045,.13),k=.04)
    A.boru([[0,.02,2.36,.068],[0,.0,2.52,.054],[0,-.02,2.62,.058]],k=.05,n=4)
    # altı kol: üst çift yukarıda tespih tutar, orta çift yana açık, alt çift göğüste urna
    KL=[('üst',-1,(-.27,.03,2.37),(-.66,.02,2.66),(-.56,-.14,3.10)),('üst',1,(.27,.03,2.37),(.68,.02,2.62),(.62,-.14,3.06)),('orta',-1,(-.21,.05,2.18),(-.72,.10,2.06),(-1.10,-.26,2.20)),('orta',1,(.21,.05,2.18),(.74,.10,2.02),(1.12,-.24,1.94)),('alt',-1,(-.17,.0,1.98),(-.46,-.14,1.72),(-.17,-.50,1.72)),('alt',1,(.17,.0,1.98),(.46,-.14,1.72),(.17,-.50,1.72))];T=[]
    for _,s,o,e,h in KL:adele(A,o,e,h,.070,k=.03);A.el(o,(.075,.07,.07),k=.045)
    yon={0:(.35,-.1,.9),1:(-.30,-.1,.9),2:(-.75,-.5,.25),3:(.7,-.45,-.45),4:(.55,-.35,-.05),5:(-.55,-.35,-.05)}
    H=Alan((-1.45,-1.0,1.5),(1.45,.1,3.45),.0036)
    for i,(_,s,o,e,h) in enumerate(KL):
        if i==3:T.append(kavra(H,(1.24,-.33,1.86),(.16,-.10,-1),h,1.15,.011));continue
        T.append(el(H,h,yon[i],1.20,rot=(60*s if i<2 else(-20*s if i<4 else 95*s)),ac=.8 if i in(2,3) else .45,uz=1.35,k=.014))
    for _,s,o,e,h in KL:d=birim(V(*h)-V(*e));H.boru([[*(V(*h)-d*.07),.029],[*V(*h),.030]],k=.02)
    Y.ekle(A.ag(.0016,.003,9,et_yuzu(1.3,.0022)),TN,'Beden');Y.ekle(H.ag(.0010,.0012,16,et_yuzu(2,.0014)),TN,'Beden');Y.ekle(birles(T),TR,'Beden')
    # ---- yüz: porselen gibi çatlak, kapalı gözlerden kara yaş
    O=V(0,-.045,2.74);B=Alan((-.20,-.26,2.48),(.20,.16,2.98),.0021);gz=yuzu(B,O,1.22,(8,0,-6),True,uzun=1.10);B.boru([[0,.0,2.50,.060],[0,-.01,2.64,.066]],k=.05);R=don(8,0,-6)
    Y.ekle(B.ag(.0004,.0008,20,lambda v,n:-.0016*np.clip(1-np.abs(gur(v,11,2))*26,0,1)),TN,'Baş');L=[]
    for q,s in zip(gz,(-1,1)):
        for j in range(4):x=(j-1.5)*.0085;b=q+R@V(x,-.019+abs(x)*.25,-.004);l=g.uniform(.05,.12);L.append(tup([[*b,.0022],[*(b+V(.003*s,-.006,-l*.35)),.0030],[*(b+V(.005*s,.004,-l*.8)),.0026],[*(b+V(.005*s,.010,-l)),.0034]],None,7,5))
    Y.ekle(birles(L),KN,'Baş')
    Y.ekle(birles([sac_demet([(s*.03,-.07,2.86),(s*.085,.05,2.84)],[(s*.20,-.16,1.80),(s*.34,.06,1.55)],210,.0052,i,.05,(s*.10,-.03,.16)) for i,s in enumerate((-1,1))]),SC,'Saç')
    # ---- taç: kaburga kemiklerinden ışın + mumlar; arkasında gül pencere halesi
    C=V(0,.02,2.85);L=[];K2=[];mm,fl,ft=[],[],[]
    for i in range(13):a=np.radians(-96+16*i);d=V(np.sin(a),.05,np.cos(a)*.95+.12);b=C+V(np.sin(a)*.10,-.02,np.cos(a)*.06+.02);l=(.34 if i%2 else .24)+.10*np.cos(a);L.append(tup([[*b,.013],[*(b+d*l*.45+V(0,-.05,0)),.0125],[*(b+d*l*.85+V(0,-.03,.02)),.008],[*(b+d*l+V(0,.02,.05)),.002]],None,9,6))
    L.append(tup([[*(C+V(np.sin(a)*.112,-np.cos(a)*.128,.0+.012*np.cos(a*9))),.0165] for a in np.linspace(0,2*PI,70)],None,12,1));Y.ekle(birles(L),KM,'Taç');Y.ekle(koy(kurukafa(),C+V(0,-.150,.035),don(-6),.40),KM,'Taç')
    hc=V(0,.22,2.92);RR=.80
    for r,k in((RR,.026),(RR*.93,.010),(RR*.55,.016),(RR*1.055,.009)):K2.append(halka(hc,r,k,(90,0,0),150,12))
    for i in range(16):
        a=i*PI/8;q=lambda r,t:hc+V(np.sin(t)*r,0,np.cos(t)*r);K2.append(tup([[*q(RR*.55,a),.011],[*q(RR*.92,a),.013]],None,10,2))
        for s in(-1,1):K2.append(tup([[*q(RR*.60,a),.008],[*q(RR*.74,a+s*.10),.009],[*q(RR*.86,a+s*.16),.009],[*q(RR*.91,a+s*.196),.008]],None,9,6))
        K2.append(halka(q(RR*.80,a+PI/16),.044,.007,(90,0,0),28,8));p=q(RR*1.06,a);K2.append(koni(p,p+birim(p-hc)*(.20 if i%2 else .11),.020,10))
    for i in range(23):
        a=np.radians(-88+8*i);p=hc+V(np.sin(a)*RR,-.045,np.cos(a)*RR+.005);K2.append(torna([(.0005,-.02),(.022,-.012),(.036,.004),(.034,.010),(.0005,.006)],22,p,n=3));m,f_,t=mum(p+V(0,0,.004),.0165,g.uniform(.07,.17),i,(g.uniform(-.04,.04),0));mm.append(m);ft.append(f_);fl.append(alev(t,1.15))
        if i%4==1:Y.isikla(t+V(0,-.05,.04),0xFFA050,1.5,.04)
    Y.ekle(birles(K2),PR,'Hale');Y.ekle(birles(mm),MU,'Hale');Y.ekle(birles(fl),AL,'Hale');Y.ekle(birles(ft),KN,'Hale');Y.ekle(tup([[0,.12,2.30,.022],[0,.24,2.36,.02],[0,.24,2.60,.018],[0,.22,2.92-RR*.55,.018]],None,12,6),PR,'Hale')
    # ---- duvak: iki kat tül, yüzü açık bırakır
    def duvak(r,uz,a0,a1,t,m):
        def fn(u,v):
            a=np.radians(a0+(a1-a0)*u);k=1+.10*np.sin(a*13+t)*np.minimum(1,v*2);z0=C[2]+.045;f=np.minimum(v*3.2,1);x=np.cos(a)*(r*np.sin(f*PI/2)+.78*np.maximum(v-.22,0)**1.15)*k;y=.03+np.sin(a)*(r*1.1*np.sin(f*PI/2)+.52*np.maximum(v-.3,0)**1.1)*k;return np.stack([x,y,z0+.03*np.cos(f*PI/2)-(uz)*np.maximum(v-.16,0)**1.05],-1)
        Y.ekle(kumas(fn,420,260,t,taban=.88,oy=.14,sik=13,delik=.10,burus=.007),m,'Duvak',kal=.003)
    duvak(.180,2.05,-14,194,2,TL);duvak(.200,1.45,-4,184,5,TL)
    # ---- kaburga korse
    L=[]
    for i in range(9):
        z=2.20-.062*i;w=np.interp(z,[1.62,1.80,2.02,2.22],[.185,.135,.160,.200]);d=np.interp(z,[1.62,1.80,2.02,2.22],[.150,.125,.155,.165])
        for s in(-1,1):L.append(tup([[0,.13,z+.05,.012],[s*w*.75,d*.75,z+.045,.014],[s*w*1.08,.0,z+.01,.015],[s*w*.80,-d*.85,z-.025,.0135],[s*w*.20,-d*1.06,z-.030+.012*i/9,.010]],None,10,8,lambda a,t:1+.10*np.sin(a*2)))
    L.append(tup([[0,-.150,2.24,.018],[0,-.168,2.06,.022],[0,-.150,1.84,.016],[0,-.165,1.62,.010]],None,12,8));L+=[kure((0,.145,2.40-.055*i),(.026,.030,.020),14) for i in range(16)];Y.ekle(birles(L),KM,'Kaburga korse');Y.ekle(cuppe((0,.015),.150,.178,2.10,1.60,22,.03,toh=4,on=.80,us=1.,oy=0,nu=260,nv=70,burus=.004,yay=lambda P,u,v:P*V(1,1,1)-np.stack([P[...,0]*.20*np.sin(np.clip(v,0,1)*PI),P[...,1]*.18*np.sin(np.clip(v,0,1)*PI),0*v],-1)),KY,'Korse',kal=.004)
    Y.ekle(birles([tup([[-.05 if (i%2) else .05,-.176,2.12-.045*i,.0045],[.05 if (i%2) else -.05,-.176,2.12-.045*(i+1),.0045]],None,7,2) for i in range(11)]),KN,'Korse')
    br=V(0,-.185,2.26);v,f=torna([(.0005,.020),(.030,.019),(.052,.010),(.058,-.008)],70,n=4);r=np.hypot(v[:,0],v[:,1]);v[:,2]+=.005*oyma(np.arctan2(v[:,1],v[:,0])*3,r*90)*(r>.022);Mb=cer((0,-1,.1));Y.ekle((v@Mb.T+br,f),PR,'Korse');Y.ekle(kure(br+V(0,-.020,0),(.019,.012,.024),24),KR,'Korse');Y.isikla(br+V(0,-.10,0),0xFF6A24,.7,.03)
    # ---- gelinlik: beş kat, yere yayılan kuyruk
    yy=lambda ak:(lambda P,u,v:P+np.stack([0*v,ak*np.maximum(v-.55,0)**1.6*np.clip(P[...,1],-.2,9),0*v],-1))
    Y.ekle(cuppe((0,.03),.20,1.28,1.60,.012,19,.115,toh=1,on=.96,us=2.3,nu=1100,nv=330,taban=.94,oy=.07,sik=30,yay=yy(.75),burus=.012),GL,'Gelinlik',kal=.005)
    Y.ekle(cuppe((0,.03),.205,1.05,1.61,.34,16,.13,toh=6,on=.96,us=2.0,nu=900,nv=260,taban=.84,oy=.20,sik=22,delik=.12,yay=yy(.6)),GL,'Gelinlik',kal=.004);Y.ekle(cuppe((0,.03),.212,.78,1.62,.72,15,.14,-60,240,toh=9,on=.96,us=1.8,nu=700,nv=220,taban=.82,oy=.22,sik=16,delik=.14),KY,'Gelinlik',kal=.004)
    Y.ekle(cuppe((0,.03),.22,.52,1.63,1.10,13,.15,-20,200,toh=12,on=.96,us=1.6,nu=460,nv=150,taban=.80,oy=.24,sik=12,delik=.1),TL,'Gelinlik',kal=.003)
    for i in range(9):
        a=np.radians(-160+17.5*i);e=.05+.02*(i%2);c,s=np.cos(a),np.sin(a);Y.ekle(bant([(c*.22,.03+s*.20,1.60),(c*.36,.03+s*.36,1.30),(c*.56,.03+s*.56,.90),(c*.92,.03+s*.92,.40),(c*1.10,.03+s*1.10,.22)],[e*.7,e,e*1.2,e*1.4,e*1.2],(-s,c,0),i,24,240,.018,taban=.86,oy=.16,sik=4),KY if i%2 else TL,'Gelinlik',kal=.003)
    # ---- etek ucu: kurukafa, zambak, dal; belden sarkan tespihler
    yer,yo,ol,cy,cn,co=[],[],[],[],[],[]
    for i in range(46):a=g.uniform(0,2*PI) if i>30 else np.radians(-175+170*(i/30)+g.uniform(-4,4));r=1.22+.12*g.random()+.42*max(0,np.sin(a));yer.append(V(np.cos(a)*r,.03+np.sin(a)*r,.075+.06*g.random()));yo.append(don(g.uniform(-30,10),g.uniform(-30,30),np.degrees(a)+90+g.uniform(-35,35)));ol.append(g.uniform(.62,.92))
    Y.ekle(cogalt(kurukafa(),yer,np.array(yo),np.array(ol)),KM,'Etek ucu')
    for i in range(210):
        a=np.radians(g.uniform(-180,0)) if i<150 else g.uniform(0,PI);t=g.random()**.6;r=.62+.72*t;z=max(.05,1.60-1.588*np.clip((r-.20)/1.08,0,1)**(1/2.3))+.03;cy.append(V(np.cos(a)*r,.03+np.sin(a)*r,z*(1 if t>.35 else 1)));cn.append(birim(V(np.cos(a),np.sin(a),.75)+g.normal(size=3)*.35));co.append(g.uniform(.75,1.5))
    cy,cn,co=np.array(cy),np.array(cn),np.array(co);k=g.random(210)<.62;ce=cicek(1.);Y.ekle(cogalt(ce,cy[k],cn[k],co[k]),CC,'Etek ucu',kal=.0015);Y.ekle(cogalt(ce,cy[~k],cn[~k],co[~k]),CK,'Etek ucu',kal=.0015)
    L=[]
    for i in range(7):
        a=np.radians(-155+22*i);c,s=np.cos(a),np.sin(a);l=.5+.35*(i%2);P=egri([(c*.21,.03+s*.19,1.62),(c*.31,.03+s*.30,1.62-l*.5),(c*(.32+.22*l),.03+s*(.32+.22*l),1.62-l)],14);q,_=yol_boyu(P,.026);L.append(cogalt(kure((0,0,0),.0115,10),q));e=q[-1];L.append(torna([(.004,.02),(.018,.0),(.026,-.05),(.034,-.062),(.0005,-.058)],20,e,n=3))
    Y.ekle(birles(L),PR,'Tespih')
    # üst eller arasında kafatası tespihi
    a,b=V(*KL[0][4])+V(.05,-.03,.15),V(*KL[1][4])+V(-.05,-.03,.15);P=egri([a,a+V(.18,-.06,-.02),(a+b)/2+V(0,-.10,.34),b+V(-.18,-.06,-.02),b],16);P2=egri([a,a+V(-.02,-.05,-.30),a+V(.05,-.04,-.66)],12);P3=egri([b,b+V(.02,-.05,-.36),b+V(-.04,-.04,-.78)],12);L=[];q,t=yol_boyu(P,.074)
    Y.ekle(birles([cogalt(kurukafa(),q,np.stack([don(0,0,g.uniform(-25,25)) for _ in q]),.30)]+[cogalt(kurukafa(),yol_boyu(p_,.074)[0],np.stack([don(0,0,g.uniform(-60,60)) for _ in yol_boyu(p_,.074)[0]]),.30) for p_ in(P2,P3)]),KM,'Tespih');Y.ekle(birles([halat(p_,.005,8,2,9,1) for p_ in(P,P2,P3)]),KN,'Tespih')
    # urna: alt eller; ağzından kor kül taşar
    uc=V(0,-.60,1.62);v,f=torna([(.0005,.0),(.075,.005),(.085,.02),(.050,.045),(.060,.07),(.125,.15),(.155,.24),(.150,.31),(.105,.37),(.070,.39),(.066,.42),(.098,.45),(.100,.462),(.080,.465),(.06,.43),(.0005,.42)],160,n=6);r=np.hypot(v[:,0],v[:,1]);aa=np.arctan2(v[:,1],v[:,0]);k=((v[:,2]>.13)&(v[:,2]<.33));q=1+.030*oyma(aa*5,v[:,2]*42)*k;v=v*np.stack([q,q,1+0*q],-1);Y.ekle((v+uc+V(0,0,-.10),f),UR,'Urna')
    Y.ekle(birles([halka(uc+V(0,0,-.10+z),r,k,(0,0,0),80,10) for z,r,k in((.115,.103,.007),(.345,.130,.008),(.455,.099,.008),(.012,.084,.007))]+[tup([[s*.125,-.60,1.86,.010],[s*.215,-.60,1.90,.011],[s*.225,-.60,1.78,.011],[s*.150,-.60,1.70,.010]],None,10,7) for s in(-1,1)]),PR,'Urna');S=Alan((-.16,-.80,1.40),(.16,-.42,2.08),.0045);S.el(uc+V(0,0,.345),(.084,.084,.022),k=.02)
    for i in range(7):a=-PI/2+(i-3)*.42;c,s=np.cos(a),np.sin(a);l=g.uniform(.08,.30);S.boru([[*(uc+V(c*.06,s*.06,.360)),.022],[*(uc+V(c*.108,s*.108,.350)),.015],[*(uc+V(c*.118,s*.118,.330-l*.5)),.010],[*(uc+V(c*.150,s*.150,.330-l)),.012]],k=.014,n=4)
    Y.ekle(S.ag(.002,.003,16),KR,'Urna');Y.isikla(uc+V(0,-.06,.50),0xFF6A24,2.,.05);Y.isikla((.06,-.42,2.82),0xFFC890,.9,.06)
    # orta eller: çan ve kancalı mezar iğnesi
    a=V(-1.24,-.36,2.22);Y.ekle(agir_zincir([a+V(0,0,.03),a+V(0,0,-.12),a+V(.02,0,-.34)],.018,.0055),DM,'Çan');cn_=a+V(.02,0,-.62);Y.ekle(birles([torna([(.0005,.27),(.022,.265),(.03,.25),(.062,.225),(.080,.17),(.092,.08),(.125,.015),(.130,.0),(.112,.0),(.075,.10),(.05,.20),(.0005,.22)],90,cn_,n=6),halka(cn_+V(0,0,.28),.026,.007,(90,0,0),28,8),halka(cn_+V(0,0,.04),.110,.006,(0,0,0),70,8),halka(cn_+V(0,0,.17),.082,.005,(0,0,0),60,8),kure(cn_+V(.01,0,-.012),.030,20)]),PR,'Çan')
    b=V(1.24,-.33,1.86);d=birim(V(.16,-.10,-1));Y.ekle(birles([tup([[*(b-d*.46),.004],[*(b-d*.40),.017],[*(b-d*.1),.011],[*(b+d*.5),.010],[*(b+d*1.15),.009],[*(b+d*1.38),.0008]],None,14,7),halka(b-d*.50,.040,.008,(90,0,0),36,9),koni(b+d*1.02,b+d*.88+V(.12,0,.03),.010,9)]),PR,'İğne');Y.ekle(halat([[*(b-d*.50+V(.03*np.sin(t*7),.02*np.sin(t*5),-t*1.2)),.0035] for t in np.linspace(0,1,40)],.0035,1,2,18,6),KY,'İğne')
    # taç yüzükler, bilezikler
    L=[]
    for _,s,o,e,h in KL:e,h=V(*e),V(*h);d=birim(h-e);M=cer(d);L+=[(lambda m:(m[0]@M.T+h-d*t,m[1]))(halka((0,0,0),.040+.02*t,.006,(0,0,0),40,9)) for t in(.03,.055,.14)]
    Y.ekle(birles(L),PR,'Bilezik')
    Y.bag={'Hale':'hale!','Baş':'omurga!','Taç':'omurga!','Saç':'omurga!','Duvak':'omurga!','Kaburga korse':'omurga','Korse':'omurga'}
    Y.kem=[('omurga',[(0,.04,1.50),(0,.03,1.74),(0,.0,2.02),(0,.02,2.36),(0,-.02,2.58),(0,-.05,2.92)])]+[(f'{t} kol',[o,e,h,tuple(V(*h)+birim(V(*yon[i]))*.22)]) for i,(t,s,o,e,h) in enumerate(KL)]+[('etek',[(0,.04,1.46),(0,.06,.85),(0,.12,.10)]),('hale',[(0,.22,2.50),(0,.22,3.6)])]
    Y.kes={'hale':[(0,.05)],'etek':[]};Y.baba={'hale':'omurga'};Y.ic='mum';Y.oz=800;Y.yogun={'hale':.12,'etek':.5};Y.eklem={'etek':('koni',18,8)};Y.sonum=[.3,3.5]
    Y.zayif=['Kucağındaki urna: kırılınca külü biter, altı elinden ikisi boş kalır'];Y.kam=dict(aci=-20,lens=58,alcak=.30);Y.ayr=[((0,-.05,2.80),2.7,-16,2),((0,-.4,1.85),3.0,-22,2),((0,.1,3.35),4.4,-10,-4),((-.3,-1.1,.35),4.0,-20,14)];return Y
