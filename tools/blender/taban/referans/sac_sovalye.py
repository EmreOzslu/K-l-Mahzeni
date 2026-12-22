exec(open(BU+'sac_ortak.py').read())
boya('sacd',hm)
def klit(p,n,rn,L,vol,am,wl,flow):
    d=(n*.9+flow*.6).normalized();ph=rn.uniform(0,6.28);q=p.copy();pts=[p.copy()];st=.0045;K=max(7,int(L/st));s0=rn.choice((1,-1));x_=flow.cross(n).normalized() if flow.cross(n).length>.05 else V(1,0,0)
    for i in range(1,K):
        s_=i*st;h_,nn,_,ds=bv.find_nearest(q);g_=min(1,s_/.03);tg=(flow*(1-.35*g_)+V(0,0,-1)*.55*g_*g_);tg-=nn*tg.dot(nn)*.6;d=(d*.66+tg.normalized()*.45).normalized();q=q+d*st
        h_,nn,_,ds=bv.find_nearest(q);out=(q-h_).dot(nn);t_=vol*(.35+.65*math.sin(min(1,s_/.045)*1.57))
        q=q+nn*(t_-out)*(.35 if out<t_ else .22);w=am*min(1,s_/.018)*(1+s_*5);a=s_/wl*6.28*s0+ph;pts.append(q+x_*math.cos(a)*w+nn*(math.sin(a)*w*.8+w*.3))
    return spl([tuple(v) for v in pts],34)
A=[];W=[]
def akis(p):
    top=sst(e.z+.035,e.z+.085,p.z);fr=1-sst(hy-.07,hy-.01,p.y);s_=1 if p.x>-.018 else -1
    return (V(s_*(.35+.25*fr),.85-.10*fr,.42*fr*top-.55*(1-top))).normalized(),top,fr
for k,(p,n) in enumerate(samp(980,hm)):
    rn=random.Random(k);fl,top,fr=akis(p);nape=sst(hy+.02,hy+.07,p.y)*(1-top);L=mix3(.040,.090,top)*rn.uniform(.75,1.2)+.018*nape;fl=(fl+V(rn.gauss(0,.22),rn.gauss(0,.2),rn.gauss(0,.18))).normalized()
    pts=klit(p,n,rn,L,mix3(.006,.017,top)*rn.uniform(.5,1.25),rn.uniform(.0030,.0062),rn.uniform(.045,.075),fl);ak=-.034<p.x<-.016 and p.y<hy-.068 and p.z>e.z+.045;A.extend(tutam(pts,rn,40,rn.uniform(.0014,.0027),.30))
for k,(p,n) in enumerate(samp(1500,hm)):
    rn=random.Random(9000+k);fl,top,fr=akis(p);pts=klit(p,n,rn,mix3(.03,.06,top)*rn.uniform(.6,1.1),mix3(.004,.013,top)*rn.uniform(.3,1.4),rn.uniform(.002,.006),rn.uniform(.03,.055),(fl+V(rn.gauss(0,.4),rn.gauss(0,.3),rn.gauss(0,.3))).normalized());A.extend(tutam(pts,rn,7,.002,.8))
# alna düşen beyaz perçem ve iki koyu bukle
def pr_(k,rn):
    x0=-.013-.0009*k;a=yz(x0,.058+.0006*k);x1=-.026-.0021*k+rn.gauss(0,.0012);z1=.030+.0012*k+rn.gauss(0,.003);b=yz(x1,z1);u=.010+.0006*k
    return spl([tuple(q) for q in(a+V(0,.006,.002),a+V(-.003,-.003,.012+u*.4),a+V(-.008,-.010,.014+u*.3),(a+b)/2+V(-.012,-.013,.008),b+V(-.007,-.010,.008),b+V(-.001,-.0065,-.002),b+V(.0055,-.0055,-.007)+V(rn.gauss(0,.002),0,rn.gauss(0,.002)))],46)
for k in range(13):
    rn=random.Random(400+k);(A if k in(3,9) else W).extend(tutam(pr_(k,rn),rn,46,.0017,.45,5,.0016))
for k in range(16):  # beyaz kök arkaya da tarar
    rn=random.Random(460+k);p=yz(-.012-.0009*k,.060);n=BV1.find_nearest(p)[1];pts=klit(p,n,rn,.075,.011,.0032,.07,V(-.35,.9,.25).normalized());W.extend(tutam(pts,rn,34,.0017,.35))
for x0,x1,z1 in((.004,.010,.040),(.026,.040,.032),(-.044,-.056,.022)):
    rn=random.Random(int(x0*9999));a=yz(x0,.060);b=yz(x1,z1);A.extend(tutam(spl([tuple(q) for q in(a,a+V(0,-.012,.016),(a+b)/2+V(.004,-.022,.012),b+V(.004,-.010,.004),b+V(-.003,-.007,-.004))],36),rn,70,.0019,.25))
HC=lin(0x15110f);strands('Sac',A,.000155,hairmat('SacM',HC,.30,.3),.25);strands('SacAk',W,.000155,hairmat('SacA',lin(0xb3afa8),.30,.2),.25)
def bmk(c):
    x=np.abs(c[:,0]);y=c[:,1];z=c[:,2]-e.z;lo=-.124+.66*(y-e.y);m=(z>lo)&(x<.085)&(y<hy+.012);chk=z<-.060+.62*np.maximum(0,x-.036)+.0*y;mus=(x<.034)&(z<-.0545)&(z>-.071)&(y<e.y+.012);lip=(x/.0285)**2+((z+.0762)/.0088)**2<1;ed_=.004*np.array([MN.noise(Vector(q)*160) for q in c]) if len(c)<3e6 else 0;sb=(x>.052)&(y>hy-.047-1.2*np.maximum(0,-z-.015)+2*ed_)&(z<.040)
    return m&(chk|mus|sb)&~lip

def bmk2(c):
    m=bmk(c)&(c[:,1]<hy-.030);x=np.abs(c[:,0]);z=c[:,2]-e.z;return m|((x<.040)&(z<-.052)&(z>-.075)&(c[:,1]<e.y+.014)&~((x/.0285)**2+((z+.0762)/.0088)**2<1))|((x>.026)&(x<.042)&(z<-.055)&(z>-.10)&(c[:,1]<e.y+.02))
boya('sakd',bmk2,9);cs=[];gr=[]
for p,n in samp(40000,bmk2):
    z=p.z-e.z;chin=math.exp(-(p.x/.030)**2)*sst(-.080,-.100,z);mu=math.exp(-((z+.062)/.008)**2)*(abs(p.x)<.04);L=(.0050+.0095*chin+.0030*mu)*R.uniform(.6,1.25)*(.55+.45*(1-sst(-.05,.0,z)));sx=1 if p.x>0 else -1
    d=(n*.42+(V(sx*.9,-.05,-.55) if mu>.4 else V(p.x*1.6,-.10,-1.))+V(*(R.gauss(0,.22) for _ in range(3)))).normalized();q=[tuple(p+d*L*t-n*L*.26*t*t+V(-p.x*.14*t*t*chin,0,0)) for t in(0,.3,.6,.85,1)];(gr if R.random()<(.06 if chin>.4 else .015) else cs).append(q)
strands('Sakal',cs,.00011,hairmat('SakM',lin(0x120d0b),.35),.3);strands('SakalKir',gr,.00011,hairmat('SakG',lin(0x8b8680),.35),.3)
