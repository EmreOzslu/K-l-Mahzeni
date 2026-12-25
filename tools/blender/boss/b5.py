"""Vargrim, Zincirli Ejder: kaburgası ocak, pulları demir, kanatlarından zincirlenmiş ejder. Boy ~4,6 m."""
from arac import *
def kur():
    Y=Boss();g=rs(505)
    ET=mlz('et','et',0x3A2E2A,0x130E0D,0x7A6050,ol=6,bump=.5,ruf=.5,cat=.5,kor=0xFF5A14,korg=5,korol=2.6);PL=mlz('pl','demir',0x2A2422,0x0E0B0A,0x5E4E44,ol=7,bump=.35,ruf=.40,met=.55);PL2=mlz('pl2','pas',0x4A2418,0x1A0C08,0x8A4A30,ol=7,bump=.4,ruf=.5,met=.4);BY=mlz('by','kemik',0x8A7458,0x33261C,0xD4BE98,ol=8,ruf=.42,esn=.3);ZR=mlz('zr','deri',0x3E1A12,0x140706,0x7A3A24,ol=5,bump=.5,ruf=.6,sss=.12,cat=.7);DM=mlz('dm','demir',0x44403E,0x1A1716,0x8C8278,ol=6);PS=mlz('ps','pas',0x5E4030,0x2A1A13,0x9A7050);PR=mlz('pr','pirinc',0x8C6E44,0x46300F,0xC89E62);KR=mlz('kr','',0,parla=0xFF6A1C,guc=11,lav=1);GZ=mlz('gz','',0,parla=0xFFA030,guc=22);TR=mlz('tr','kemik',0x231B17,0x0C0908,0x66523E,ruf=.35);DS=mlz('ds','kemik',0xC8B288,0x6E5634,0xEEDCB4,ruf=.35);DL=mlz('dl','et',0x7A2A1C,0x34100A,0xC05A3A,ruf=.25,sss=.2);TS=mlz('ts','tas',0x35302C,0x14110F,0x6A6058)
    A=Alan((-1.65,-1.75,-.02),(1.65,1.75,4.25),.0118)
    # gövde ekseni: kuyruk → kalça → göğüs → boyun
    GV=egri([[.02,.62,1.18,.37],[0,.46,1.60,.34],[0,.20,2.02,.42],[0,.06,2.40,.375],[0,.14,2.74,.245],[0,.32,3.06,.190],[0,.36,3.36,.165],[.01,.20,3.66,.150],[.02,-.08,3.84,.142],[.03,-.34,3.86,.138]],12);A.boru(GV,k=.10)
    KY_=egri([[.02,.62,1.10,.36],[-.10,.98,.62,.27],[-.55,1.22,.30,.215],[-1.15,1.02,.21,.175],[-1.46,.42,.17,.145],[-1.34,-.26,.145,.115],[-.92,-.86,.12,.088],[-.34,-1.18,.10,.062],[.16,-1.28,.10,.040],[.42,-1.22,.16,.020]],12);A.boru(KY_,k=.07)
    A.el((0,-.12,2.16),(.34,.26,.36),k=.12);LB=[(-1,(-.34,.42,1.22),(-.62,-.24,.98),(-.60,.22,.46),(-.62,-.10,.12)),(1,(.36,.42,1.22),(.66,-.22,1.02),(.70,.26,.48),(.74,-.04,.12))]
    for s,k0,k1,k2,k3 in LB:   # digitigrad arka bacak
        A.el((k0[0]*.95,k0[1]-.05,k0[2]-.02),(.26,.36,.36),(-28,0,0),.12);A.boru([[*k0,.25],[*(V(*k0)*.45+V(*k1)*.55),.215],[*k1,.140]],k=.08,n=4);A.boru([[*k1,.140],[*(V(*k1)*.6+V(*k2)*.4),.135],[*k2,.080]],k=.05,n=4);A.boru([[*k2,.080],[*k3,.075]],k=.04)
    T=[];KL=[(-1,(-.36,-.04,2.34),(-.78,.0,1.92),(-.66,-.56,1.98)),(1,(.36,-.04,2.34),(.82,-.04,1.94),(.78,-.56,1.62))]
    for s,o,e,h in KL:adele(A,o,e,h,.150,k=.05)
    H=Alan((-1.35,-1.35,-.02),(1.35,.45,2.5),.0062)
    for s,k0,k1,k2,k3 in LB:
        b=V(*k3);H.boru([[*k2,.074],[*b,.075],[*(b+V(0,-.10,-.04)),.080]],k=.04)
        for i in range(4):
            t=(i-1.5)/1.5;d=birim(V(t*.62,-1,0));p=b+V(t*.05,-.06,-.045);q=p+d*.17+V(0,0,.030);r=q+d*.13+V(0,0,-.052);H.boru([[*p,.052],[*q,.047],[*r,.036]],k=.03,n=4);T.append(koni(r-d*.02+V(0,0,.004),r+d*.20+V(0,0,-.030),.030,14,(0,0,.040)))
        d=V(0,1,0);T.append(koni(b+V(0,.05,-.02),b+V(0,.24,-.09),.030,12,(0,0,.03)))
    zc=V(-.66,-.76,2.02);T.append(kavra(H,zc,(.10,.05,1),KL[0][3],1.9,.050));H.boru([[*KL[0][3],.062],[-.66,-.62,1.99,.068]],k=.04);T.append(el(H,KL[1][3],(.02,-.75,-.20),2.05,rot=10,ac=1.,uz=1.35,k=.02));kg=lambda v,n:.007*np.clip(1-np.abs(gur(v,9,3))*3,0,1)+.004*gur(v,30,3)
    mA=A.ag(.002,.012,5,kg);
    # ---- açık kaburga ocağı: göğüs ön yüzü oyulur, içi kor
    c=mA[0][mA[1]].mean(1);oy=(((c[:,0]/.245)**2+((c[:,2]-2.06)/.40)**2)<1+.25*gur(c,9,2))&(c[:,1]<-.02);Y.ekle((mA[0],mA[1][~oy]),ET,'Beden');Y.ekle(H.ag(.002,.004,10,kg),ET,'Beden');Y.ekle(birles(T),TR,'Beden')
    K=Alan((-.40,-.45,1.55),(.40,.5,2.6),.008);K.el((0,.10,2.08),(.27,.17,.42),k=.02);Y.ekle(K.ag(.006,.03,9),KR,'Ocak');Y.isikla((0,-.34,2.05),0xFF6A1C,16,.12);L=[]
    for i in range(8):
        z=2.42-.098*i;w=.30-.004*(i-3)**2
        for s in(-1,1):L.append(tup([[s*w*1.02,.10,z+.06,.030],[s*w*1.10,-.14,z+.03,.032],[s*w*.72,-.365+.012*(i-3)**2,z-.02,.030],[s*w*.18,-.42+.012*(i-3)**2,z-.035,.020]],None,14,9,lambda a,t:1+.10*np.sin(a*2)+.05*np.sin(t*40+a*3)))
    L.append(tup([[0,-.36,2.52,.040],[0,-.445,2.24,.046],[0,-.44,1.94,.038],[0,-.36,1.62,.024]],None,16,9));Y.ekle(birles(L),BY,'Kaburga')
    # ---- pullar: sırtta iri, yanlarda küçük; akış yönü kuyruğa
    TM=np.vstack([GV[::-1],KY_]);TY=birim(np.gradient(TM[:,:3],axis=0));from_=__import__('scipy.spatial',fromlist=['cKDTree']).cKDTree(TM[:,:3]);yon=lambda p:birim(TY[from_.query(p)[1]]+V(0,0,-.25));uzk=lambda p:from_.query(p)[0]-TM[from_.query(p)[1],3]
    sir=lambda p:np.clip((np.sum((p-TM[from_.query(p)[1],:3])*birim(V(0,1,.55)),1)),-1,1)
    boy=lambda p:np.clip(.030+.095*TM[from_.query(p)[1],3]+.10*np.clip(sir(p),0,.4),.026,.115)
    kos=lambda c,n:~(((c[:,0]/.33)**2+((c[:,2]-2.05)/.50)**2<1)&(c[:,1]<.02))&(gur(c,2.2,2)<.52);p,M,b=dose(mA,150000,5,yon,boy,kos,.80);PU=pul(.13);r=g.random(len(p));Y.ekle(cogalt(PU,p[r>.16],M[r>.16],b[r>.16]*1.18),PL,'Pullar',kal=.004);Y.ekle(cogalt(PU,p[r<=.16],M[r<=.16],b[r<=.16]*1.22),PL2,'Pullar',kal=.004)
    # sırt dikenleri
    L=[];TT=np.vstack([GV[::-1],KY_[8:]]);q,t=yol_boyu(TT[:,:3],.118)
    from scipy.spatial import cKDTree as KD;kt=KD(TT[:,:3])
    for i,(p,d) in enumerate(zip(q,t)):R=TT[kt.query(p)[1],3];u=birim(V(0,1,.6)-d*(V(0,1,.6)@d));h=(.10+.62*R)*(1.2 if i%2 else .85);L.append(koni(p+u*R*.80,p+u*(R*.9+h)+d*h*.55,.030+.10*R,12,u*h*.10,kes=lambda a,t_:1+.12*np.sin(a*3)))
    Y.ekle(birles(L),BY,'Sırt dikeni')
    # ---- baş: uzun çene, iki kat boynuz
    O=V(.03,-.44,3.88);R=don(20,0,16);Pp=lambda x,y,z:O+R@V(x,y,z);B=Alan((-.62,-1.40,3.10),(.75,.35,4.35),.0050);bo=lambda L_,k,op='+',n=5:B.boru([[*Pp(*q[:3]),q[3]] for q in L_],k=k,n=n,op=op)
    B.el(Pp(0,.0,.04),(.165,.20,.150),R,.06);bo([(0,-.05,.06,.135),(0,-.24,.055,.105),(0,-.42,.035,.082),(0,-.56,.02,.068),(0,-.62,.005,.045)],.05);B.el(Pp(0,-.10,-.02),(.150,.16,.10),R,.05)
    for s in(-1,1):
        bo([(.03*s,.02,.16,.030),(.095*s,-.13,.150,.038),(.085*s,-.24,.110,.024),(.050*s,-.40,.095,.018)],.03);bo([(.13*s,.04,-.02,.055),(.125*s,-.12,-.035,.040),(.085*s,-.36,-.030,.026),(.050*s,-.58,-.030,.024)],.03);B.el(Pp(.105*s,-.165,.072),V(.034,.050,.027),R@don(0,0,-22*s),.012,'-');B.el(Pp(.034*s,-.605,.045),V(.016,.030,.014),R@don(20,0,-18*s),.01,'-');B.el(Pp(.052*s,-.56,.060),V(.028,.034,.022),R,.02)
    J=don(33);j=lambda x,y,z:tuple(V(0,.06,-.09)+J@V(x,y,z));
    for s in(-1,1):bo([(*j(.125*s,-.02,-.02),.050),(*j(.118*s,-.18,-.035),.042),(*j(.082*s,-.40,-.030),.034),(*j(.036*s,-.56,-.022),.032)],.03)
    bo([(*j(0,-.10,-.05),.070),(*j(0,-.30,-.052),.052),(*j(0,-.54,-.035),.040)],.05);bo([(0,.12,-.02,.15),(0,.02,-.06,.12)],.08)
    for y in np.linspace(-.18,-.56,8):bo([(-.07,y,.140-.12*(-y),.007),(0,y-.03,.150-.12*(-y),.011),(.07,y,.140-.12*(-y),.007)],.012)
    mB=B.ag(.0022,.004,12,lambda v,n:kg(v*1.8,n)*.5);Y.ekle(mB,ET,'Baş');yo2=R@V(0,1,.12);p,M,b=dose(mB,26000,8,lambda q:yo2,lambda q:np.clip(.034+.085*np.clip((q-Pp(0,-.45,0))@yo2,0,.6),.03,.085),lambda c,n:((n@(R@V(0,0,1)))>-.25)&(((c-Pp(0,0,0))@(R@V(0,1,0)))>-.52),.78);Y.ekle(cogalt(PU,p,M,b*1.15),PL,'Baş',kal=.003);L=[]
    for i in range(13):
        y=-.10-.040*i;w=np.interp(-y,[.1,.36,.6],[.120,.082,.046]);h=(.085 if i in(1,4,9,11) else .050)*(1.15 if i>8 else 1)
        for s in(-1,1):L.append(koni(Pp(w*s,y,-.045),Pp(w*s*.98,y-.012,-.045-h),.0145,10,R@V(0,.008,0)));L.append(koni(Pp(*j(w*s*.94,y+.0,.0)),Pp(*j(w*s*.92,y-.008,h*.95)),.0135,10))
    Y.ekle(birles(L),DS,'Baş');Y.ekle(tup([[*Pp(*j(0,.02,-.0)),.050],[*Pp(*j(0,-.22,.028)),.042],[*Pp(*j(.02,-.44,.030)),.030],[*Pp(*j(.04,-.60,.075)),.017],[*Pp(*j(.03,-.70,.05)),.003]],None,18,8,lambda a,t:1-.25*np.abs(np.sin(a))),DL,'Baş');gz=[Pp(.124*s,-.172,.078) for s in(-1,1)];Y.ekle(birles([kure(p,.037,24) for p in gz]),GZ,'Baş');Y.ekle(birles([kure(p+R@V(.028*s,-.016,0),(.009,.010,.032),14) for p,s in zip(gz,(-1,1))]),TR,'Baş');Y.ekle(kure(Pp(0,.02,-.09),(.085,.10,.07),24),KR,'Baş');Y.isikla(Pp(0,-.30,-.12),0xFF6A1C,3,.06);Y.isikla(Pp(-.5,-1.1,.15),0xFFB070,5,.12);L=[]
    for s in(-1,1):
        L.append(tup([[*Pp(.10*s,.06,.12),.062],[*Pp(.17*s,.28,.22),.056],[*Pp(.27*s,.50,.26),.044],[*Pp(.34*s,.70,.40),.030],[*Pp(.33*s,.82,.60),.004]],None,26,12,lambda a,t:1+.09*np.sin(t*75)+.05*np.sin(a*3)));L.append(tup([[*Pp(.13*s,.06,.04),.044],[*Pp(.25*s,.18,.06),.038],[*Pp(.36*s,.24,.16),.026],[*Pp(.41*s,.24,.30),.003]],None,20,10,lambda a,t:1+.09*np.sin(t*50)));L.append(tup([[*Pp(.13*s,.04,-.06),.034],[*Pp(.23*s,.14,-.12),.028],[*Pp(.30*s,.26,-.12),.003]],None,16,8))
        for i in range(5):L.append(koni(Pp((.07+.012*i)*s,-.30+.065*i,.105+.014*i),Pp((.10+.025*i)*s,-.25+.075*i,.165+.03*i),.017,10))
        for i in range(4):L.append(koni(Pp(*j(.09*s,-.42+.11*i,-.05)),Pp(*j((.13+.01*i)*s,-.36+.11*i,-.12)),.016,10))
    L.append(koni(Pp(0,-.58,.07),Pp(0,-.55,.19),.026,12,R@V(0,-.02,0)));Y.ekle(birles(L),BY,'Boynuz')
    BK=1.30
    for o_ in Y.L:
        if o_.name.split('.')[0] in('Baş','Boynuz'):n_=len(o_.data.vertices);a_=np.zeros(n_*3,np.float32);o_.data.vertices.foreach_get('co',a_);a_=(a_.reshape(-1,3)-O)*BK+O;o_.data.vertices.foreach_set('co',a_.astype(np.float32).ravel());o_.data.update()
    Pp=lambda x,y,z:O+R@V(x,y,z)*BK
    # ---- kanatlar
    KN=[]
    for s in(-1,1):
        X=lambda *p:V(p[0]*s,p[1],p[2]);o,e,w=X(.30,.34,2.40),X(.98,.82,3.12),X(1.06,.52,4.48);uc=[X(1.92,.74,5.10),X(2.36,.98,4.12),X(2.22,1.06,2.98),X(1.60,1.05,1.90)]
        W=Alan(np.minimum(np.minimum(o,e),w)-.3,np.maximum(np.maximum(o,e),w)+.3,.0085);W.boru([[*o,.150],[*((o+e)/2+V(0,.03,.03)),.120],[*e,.085]],k=.06,n=5);W.boru([[*e,.085],[*((w+e)/2+V(.03*s,0,0)),.088],[*w,.062]],k=.05,n=5);W.boru([[*o,.07],[*((o+e)/2+V(0,-.06,.09)),.05],[*e,.03]],k=.04,n=5);mw=W.ag(.002,.007,8,kg);Y.ekle(mw,ET,'Kanat');d=birim(w-e);p,M,b=dose(mw,20000,int(11+s),lambda q:-d,lambda q:.052+0*q[:,0],lambda c,n:n[:,1]<.35,.8);Y.ekle(cogalt(PU,p,M,b*1.1),PL,'Kanat',kal=.004);F=[]
        for i,u in enumerate(uc):
            m1=w+(u-w)*.34+V(.10*s*(1-i*.3),.02,.13-.02*i);m2=w+(u-w)*.70+V(.07*s,.0,.09-.02*i);P=egri([[*w,.046],[*m1,.036],[*m2,.026],[*u,.006]],20);F.append(P);Y.ekle(tup(P,None,16,1,lambda a,t:1+.30*np.exp(-((t-.34)/.018)**2)+.30*np.exp(-((t-.68)/.018)**2)+.06*np.sin(a*3+t*50)),BY if i%2==9 else ET,'Kanat');Y.ekle(koni(u-birim(u-m2)*.03,u+birim(u-m2)*.13,.012,10,(0,0,-.012)),TR,'Kanat')
        Y.ekle(birles([koni(w+V(0,-.02,.02),w+V(-.10*s,-.16,.30),.044,14,(0,-.03,.06)),koni(w+V(.02*s,0,0),w+V(.12*s,-.12,.16),.026,12)]),TR,'Kanat');G_=egri([[*e,.0],[*(e*.55+V(.52*s,1.02,2.25)*.45),0],[.42*s,.86,1.55,0]],20);F.append(G_)
        for i in range(4):Y.ekle(zar(F[i][:,:3],F[i+1][:,:3] if i<3 else np.vstack([np.linspace(w,e,24)[:-1],G_[:,:3]]),i+3+s,110,170,.24 if i<3 else .30,.05*(1 if s>0 else -1),.052,0,.16),ZR,'Kanat zarı',kal=.007)
        # zar delen halkalar ve zincir
        hl=[];kk=[]
        for i,t in((0,.52),(1,.50),(2,.46)):
            a=F[i][int(len(F[i])*t),:3]*.5+F[i+1][int(len(F[i+1])*t),:3]*.5;hl.append(a);kk.append(halka(a,.075,.014,(80,0,30*i),34,10))
        Y.ekle(birles(kk),PR,'Zincir');Y.ekle(birles([agir_zincir([hl[k],(hl[k]+hl[k+1])/2+V(0,-.10,-.16),hl[k+1]],.030,.0090) for k in(0,1)]+[agir_zincir([hl[2],hl[2]+V(-.1*s,-.12,-.5),hl[2]+V(-.05*s,-.05,-1.0)],.036,.011),agir_zincir([w+V(0,-.05,-.10),w+V(-.30*s,-.18,-.62),e*.4+o*.6+V(0,-.30,.40)],.036,.011)]),PS,'Zincir');KN.append((o,e,w,uc))
    # ---- prangalar, tasma, örs
    L1,S1,B1=[],[],[]
    def pranga(c,d,r,b):
        M=cer(d);v,f=torna([(r,-b),(r*1.10,-b*.7),(r*1.10,b*.7),(r,b)],90,n=4,kal=.02);L1.append((v@M.T+c,f));w=np.arange(10)*PI/5;q=np.column_stack([np.cos(w)*r*1.11,np.sin(w)*r*1.11,0*w]);B1.append(percin(q@M.T+c,np.column_stack([np.cos(w),np.sin(w),0*w])@M.T,.022));S1.extend([(lambda m:(m[0]@M.T+c,m[1]))(halka((0,0,z*b),r*1.08,.017,(0,0,0),70,10)) for z in(-.85,.85)]);return c+M[:,1]*0+V(0,-r*1.2,0)
    e1=pranga(V(0,.30,3.04),birim(V(0,.35,1)),.235,.075);zn=[]
    for s,o,e,h in KL:zn.append(pranga(V(*h)*.80+V(*e)*.20,birim(V(*h)-V(*e)),.122,.062))
    for s,k0,k1,k2,k3 in LB:zn.append(pranga(V(*k2)*.35+V(*k3)*.65,birim(V(*k2)-V(*k3)),.118,.058))
    Y.ekle(birles(L1),DM,'Pranga');Y.ekle(birles(S1),DM,'Pranga');Y.ekle(birles(B1),PR,'Pranga');Y.ekle(birles([agir_zincir([e1,e1+V(-.22,-.24,-.30),zc+V(.05,.02,.30),zc,zc+V(-.06,-.03,-.42),zc+V(-.20,-.10,-1.0),V(-1.02,-1.05,.42),V(-1.25,-1.30,.05),V(-.95,-1.55,.05)],.066,.020),agir_zincir([zn[1],zn[1]+V(.10,-.06,-.42),zn[1]+V(.06,-.10,-.95),V(1.02,-.92,.05),V(1.30,-.72,.05)],.050,.0155),agir_zincir([zn[2],V(-.75,-.52,.05),V(-1.05,-.62,.05)],.044,.0135),agir_zincir([zn[3],V(.95,-.42,.05),V(1.35,-.35,.05),V(1.5,-.05,.05)],.044,.0135)]),PS,'Zincir')
    # kırık külçe / örs: önünde
    ox=V(.52,-1.02,0);v,f=cubuk((0,0,0),(1,1,1));bl=[cubuk((ox[0],ox[1],.09),(.22,.17,.09),(0,0,14)),cubuk((ox[0],ox[1],.24),(.13,.11,.08),(0,0,14)),cubuk((ox[0],ox[1],.38),(.27,.15,.075),(0,0,14))];Y.ekle(birles(bl),DM,'Örs',False,pah=.018);Y.ekle(koni(ox+V(-.24,-.06,.40),ox+V(-.56,-.14,.44),.075,20,(0,0,.0)),DM,'Örs')
    Y.ekle(birles([tas((g.normal()*1.0,-.6+g.normal()*.6,.04),(g.uniform(.03,.09),)*3,i) for i in range(26)]),TS,'Örs',False)
    Y.bag={'Baş':'omurga!','Boynuz':'omurga!','Kaburga':'omurga','Ocak':'omurga','Kanat':'kanat','Kanat zarı':'kanat'}
    Y.kem=[('omurga',[tuple(GV[0,:3]),tuple(GV[14,:3]),tuple(GV[28,:3]),tuple(GV[46,:3]),tuple(GV[72,:3]),tuple(GV[len(GV)-6,:3]),tuple(Pp(0,-.30,0))])]+[('kol',[o,e,h,tuple(V(*h)+V(.0,-.28,-.02))]) for s,o,e,h in KL]+[('bacak',[k0,k1,k2,k3]) for s,k0,k1,k2,k3 in LB]+[('kuyruk',[tuple(KY_[int(k),:3]) for k in np.linspace(8,len(KY_)-1,8)])]+[('kanat',[tuple(o),tuple(e),tuple(w),tuple((uc[0]+uc[1])/2)]) for o,e,w,uc in KN]
    Y.kes={'kanat':[(0,.35),(2,.0)],'kuyruk':[(1,.0),(3,.0),(5,.0)]};Y.ic='kor';Y.oz=900;Y.yogun={'kanat':.30};Y.eklem={'kanat':('koni',45,20),'kuyruk':('koni',28,12)};Y.sonum=[.2,2.5]
    Y.zayif=['Açık kaburga ocağı: alev üflemeden önce körüklenir, o an iki kat hasar alır'];Y.kam=dict(aci=-24,lens=50,alcak=.24,mekan=.45,dolu=1.02);Y.ayr=[(tuple(Pp(0,-.2,0)),4.4,-26,-4),((0,-.2,2.10),3.4,-20,0),((-1.4,.7,3.9),5.0,-22,-2),((-.3,-.9,.45),4.6,-20,14)];return Y
