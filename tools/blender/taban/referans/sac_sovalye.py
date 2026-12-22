exec(open(BU+'sac_ortak.py').read())
boya('sacd',hm)
def dalga(p,rn,L,vol,am,fl,kd=1.):
    """geriye taranmış dalgalı bukle: komşular aynı fazda, uçta tek kıvrım"""
    st=.0045;K=max(8,int(L/st));q=p.copy();pts=[p.copy()];d=fl.normalized();ph=6.28*MN.noise(p*11)+p.y*30+rn.gauss(0,.35);wl=.050
    for i in range(1,K):
        s_=i*st;u=i/(K-1);h_,nn,_,ds=bv.find_nearest(q);x_=d.cross(nn).normalized();g=sst(.012,.075,s_)
        tg=d*(1-.25*g)+V(0,.10,-.62)*g*kd+x_*math.cos(s_/wl*6.28+ph)*.55*am;tg-=nn*tg.dot(nn)*.75;d=(d*.62+tg.normalized()*.38).normalized();q=q+d*st
        h_,nn,_,ds=bv.find_nearest(q);out=(q-h_).dot(nn);t_=vol*sst(0,.030,s_)*(1-.30*sst(.6,1,u))+.0035*math.sin(s_/wl*6.28+ph)*am*min(1,s_/.02)+.0015+.006*sst(.80,1,u)*am
        q=q+nn*(t_-out)*.55;pts.append(q.copy())
    return spl([tuple(v) for v in smo(pts,1)],40)
PX=-.012
A=[];W=[]
def akis(p):
    """ayrımdan yana ve geriye"""
    fr=1-sst(hy-.075,hy-.005,p.y);top=sst(e.z+.030,e.z+.080,p.z);s_=1 if p.x>PX else -1;ya=min(1,abs(p.x-PX)/.045)
    return V(s_*(.30+.55*ya*fr),.80,.75*fr*(1-.6*ya)*top-.45*(1-top)),top,fr
for k,(p,n) in enumerate(samp(1500,hm)):
    rn=random.Random(k);fl,top,fr=akis(p);en=sst(hy+.01,hy+.07,p.y)*(1-top);L=(mix3(.050,.118,top)+.014*en)*rn.uniform(.82,1.12);fl=fl+V(rn.gauss(0,.07),rn.gauss(0,.06),rn.gauss(0,.06))
    A.extend(tutam(dalga(p,rn,L,mix3(.0045,.0155,top)*rn.uniform(.65,1.2),rn.uniform(.8,1.25),fl),rn,44,rn.uniform(.0013,.0026),.16,5,.0006))
for k,(p,n) in enumerate(samp(1100,hm)):  # az sayıda serbest tel
    rn=random.Random(9000+k);fl,top,fr=akis(p);A.extend(tutam(dalga(p,rn,mix3(.03,.08,top)*rn.uniform(.6,1.1),mix3(.003,.014,top)*rn.uniform(.5,1.25),1.2,fl+V(rn.gauss(0,.15),rn.gauss(0,.12),rn.gauss(0,.1))),rn,4,.0014,.7,5,.0008))
# beyaz tutam: ayrımdan yükselir, kavis çizip alna düşer
def pr_(k,rn):
    f=k/21;a=yz(-.010-.014*f,.057+.002*f);b=yz(-.026-.016*(1-f)+rn.gauss(0,.0018),.028+.012*f*rn.uniform(.6,1.3));t=.018+.006*f
    return spl([tuple(q) for q in(a+V(0,.010,.001),a+V(-.002,-.003,.013),a+V(-.008,-.011,t),a+V(-.019-.003*f,-.013,t*.72),b+V(-.006,-.012,.010),b+V(-.003,-.0085,.002),b+V(.003,-.0065,-.006),b+V(.0085,-.0055,-.0105)+V(rn.gauss(0,.0012),0,rn.gauss(0,.0015)))],52)
for k in range(22):
    rn=random.Random(400+k);(A if k in(5,13) else W).extend(tutam(pr_(k,rn),rn,46,.0021,.42,6,.0013))
for k in range(9):
    rn=random.Random(460+k);p=yz(-.013-.0009*k,.058);W.extend(tutam(dalga(p,rn,.070,.0150,1.,V(-.12,.95,.35)),rn,40,.0018,.25,5,.0006))
for x0,x1,z1 in((.018,.034,.040),(-.044,-.058,.018)):
    rn=random.Random(int(x0*9999));a=yz(x0,.060);b=yz(x1,z1);A.extend(tutam(spl([tuple(q) for q in(a,a+V(0,-.012,.016),(a+b)/2+V(.004,-.022,.012),b+V(.004,-.010,.004),b+V(-.003,-.007,-.004))],36),rn,70,.0019,.25))
HC=lin(0x15110f);strands('Sac',A,.000155,hairmat('SacM',HC,.30,.3),.25);strands('SacAk',W,.000155,hairmat('SacA',lin(0xb3afa8),.30,.2),.25)
def bmk(c):
    x=np.abs(c[:,0]);y=c[:,1];z=c[:,2]-e.z;lo=-.116+.66*(y-e.y);m=(z>lo)&(x<.085)&(y<hy+.012);ed_=.004*np.array([MN.noise(Vector(q)*160) for q in c]) if len(c)<3e6 else 0;chk=z<-.071+.70*np.maximum(0,x-.040)-.012*np.exp(-((x-.030)/.010)**2)+.0*y;mus=(x<.031)&(z<-.0580-.14*x-ed_*.6)&(z>-.0690-.20*x)&(x>.0004)&(y<e.y+.012);lip=(x/.0285)**2+((z+.0762)/.0088)**2<1;sb=(x>.056)&(y>hy-.036-1.2*np.maximum(0,-z-.015)+2*ed_)&(z<.040)
    return m&(chk|mus|sb)&~lip

def bmk2(c):
    m=bmk(c)&(c[:,1]<hy-.030);x=np.abs(c[:,0]);z=c[:,2]-e.z;return m|((x<.033)&(x>.0004)&(z<-.0585-.14*x)&(z>-.0695-.22*x)&(c[:,1]<e.y+.014)&~((x/.0285)**2+((z+.0762)/.0088)**2<1))|((x>.025)&(x<.037)&(z<-.062)&(z>-.10)&(c[:,1]<e.y+.02))
boya('sakd',bmk2,9);cs=[];gr=[]
_S=samp(46000,bmk2);_Q=np.array([tuple(p) for p,_ in _S]);_ic=np.zeros(len(_S))
for dy,dz in((0,.006),(-.007,.004),(.006,.004),(0,.011),(-.012,.006)):
    _ic+=bmk2(_Q+np.array([0,dy,dz]))/5.
for (p,n),_k in zip(_S,_ic):
    if R.random()>.12+.95*_k:continue
    z=p.z-e.z;chin=math.exp(-(p.x/.030)**2)*sst(-.080,-.100,z);mu=math.exp(-((z+.062)/.008)**2)*(abs(p.x)<.04);L=(.0032+.0050*chin+.0026*mu)*R.uniform(.6,1.25)*(.55+.45*(1-sst(-.05,.0,z)));sx=1 if p.x>0 else -1
    d=(n*.42+(V(sx*.9,-.05,-.55) if mu>.4 else V(p.x*1.6,-.10,-1.))+V(*(R.gauss(0,.22) for _ in range(3)))).normalized();q=[tuple(p+d*L*t-n*L*.26*t*t+V(-p.x*.14*t*t*chin,0,0)) for t in(0,.3,.6,.85,1)];(gr if R.random()<(.06 if chin>.4 else .015) else cs).append(q)
strands('Sakal',cs,.00011,hairmat('SakM',lin(0x120d0b),.35),.3);strands('SakalKir',gr,.00011,hairmat('SakG',lin(0x8b8680),.35),.3)
