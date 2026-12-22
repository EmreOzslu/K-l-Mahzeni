# saç: kökten akan tutamlar; başa ve omza çarpınca dışarı itilir
hc_=V(0,(hh.y+ht.y)/2+.006,e.z+.02)
def inside_push(p,off):
    q,n,_,d=bv.find_nearest(p)
    if q is None:return p
    sd=(p-q).dot(n)
    return q+n*off if sd<off and d<.12 else p
top=max(v.co.z for v in body.data.vertices)
def hairline(c):
    """alın çizgisi: öne doğru yüksek, şakakta iner, kulak üstü, ense"""
    f=(hc_.y-c.y)/.1; a=abs(c.x)/.075
    return e.z+(.052-.012*a*a if f>.35 else .052-.012*a*a-(.35-f)*.075)+.004*MN.noise(c*60)
roots=[]
me=body.data;me.calc_loop_triangles();tr=[t for t in me.loop_triangles if all(me.vertices[i].co.z>e.z-.09 for i in t.vertices)]
ar=np.array([t.area for t in tr]);ar/=ar.sum()
def sample(n):
    o=[]
    while len(o)<n:
        for ti in np.random.choice(len(tr),n,p=ar):
            t=tr[ti];a,b=random.random(),random.random()
            if a+b>1:a,b=1-a,1-b
            A,B_,C_=[me.vertices[i].co for i in t.vertices];p=A+(B_-A)*a+(C_-A)*b
            if p.z>max(hairline(p),e.z-.085) and not(abs(p.x)>.066 and p.z<e.z+.012 and p.y<hc_.y+.012):o.append((p,t.normal.copy()))
            if len(o)>=n:break
    return o
PART=.018  # ayrım hafif solda
def flow(p,n,L,seed,vol=1.,front=False):
    rnd=random.Random(seed);pts=[p.copy()];sd=1 if p.x>PART else -1;step=.0125;N_=max(6,int(L/step))
    back=max(0,min(1,(p.y-hc_.y+.075)/.14));fr=(1-back)
    d=(n*.6+V(sd*.5,.25+.35*back,.1)).normalized();ph=rnd.uniform(0,6.28);wl=rnd.uniform(.085,.14);am=rnd.uniform(.004,.0085)
    lift=rnd.uniform(.002,.011)*vol;q=p.copy()
    for i in range(1,N_):
        s=i*step;g=min(1,s/.09)
        tgt=V(sd*(.5*(1-g)),(.35 if back>.2 else 1.15*(1-g)+.30)*(1-g*.6),-.25-1.1*g)
        if s>.24:tgt+=V(-.10-.10*rnd.random()*0,.05,0)  # rüzgâr
        d=(d*.72+tgt.normalized()*.42).normalized();q=q+d*step
        q=inside_push(q,.006+lift*min(1,s/.05))
        if q.z<e.z-.1 and abs(q.x)<.075 and q.y<hc_.y-.015:q.x+= (.075-abs(q.x))*.35*sd   # yüz ve gerdan açık
        side=V(-d.y,d.x,0);side=side.normalized() if side.length>.1 else V(1,0,0)
        w=am*min(1,max(0,s-.05)/.12)*(1+s*1.1);pts.append(q+side*math.sin(s/wl*6.28+ph)*w+V(0,1,0)*math.cos(s/wl*6.28+ph)*w*.6)
    return pts
def res(pts,n):
    P=np.array([tuple(p) for p in pts]);t=np.linspace(0,len(P)-1,n);i=np.minimum(t.astype(int),len(P)-2);f=(t-i)[:,None]
    a=P[np.maximum(i-1,0)];b=P[i];c=P[i+1];d=P[np.minimum(i+2,len(P)-1)];return .5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f**2+(-a+3*b-3*c+d)*f**3)
LOCKS=[]
def grow(n,per,L0,L1,vol,seed):
    A=[];Bg=[]
    for k,(p,nn) in enumerate(sample(n)):
        L=random.uniform(L0,L1);pts=res(flow(p,nn,L,seed+k,vol),34);LOCKS.append(pts);wd=random.uniform(.006,.0115);sil=(p.x>PART and p.x<PART+.02 and p.y<hc_.y-.045)
        T_=np.linspace(0,1,34)[:,None];sh=np.sin(np.minimum(1,T_*5)*math.pi/2)*(1-.8*T_**1.6)
        for j in range(per):
            o=np.array([random.gauss(0,1) for _ in range(3)])*wd*.62;o*=1;f=random.uniform(0,6.28);tw=np.concatenate([np.cos(f+T_*9)*.0011,np.sin(f*1.7+T_*8)*.0011,np.cos(f*2.3+T_*7)*.0006],1)
            l=random.uniform(.8,1);m=max(8,int(34*l));c=(pts+o*(.35*(1-np.minimum(1,T_*6))+sh)+tw*np.minimum(1,T_*4))[:m]
            (Bg if sil else A).append(c)
    return A,Bg
a1,b1=grow(430,34,.44,.66,1.,100);a2,b2=grow(150,9,.3,.6,1.9,900)
strands('SacAna',a1+a2,.00026,HAIR,.25)
if b1+b2:strands('SacGumus',b1+b2,.00026,GUM,.25)
print('tel',len(a1+a2),'gümüş',len(b1+b2))
