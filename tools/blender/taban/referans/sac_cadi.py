exec(open(BU+'sac_ortak.py').read())
boya('sacd',hm,14)
BAG=V(0,hy+.052,e.z+.100)  # tepe düğümü
def yol(p,n,rn,off,son=None):
    """kafa yüzeyini izleyerek düğüme taranmış tel"""
    B_=son or BAG;L=(B_-p).length;K=max(8,int(L/.007));Q=[]
    for i in range(K+1):
        t=i/K;q=p.lerp(B_,t);h_,nn,_,ds=bv.find_nearest(q);w=sst(.80,1,t);o=off*sst(0,.60,t);Q.append((h_+nn*(o+.0007+.0008*min(1,t*6))).lerp(q,w) if (q-h_).dot(nn)<o or t<.8 else q)
    return smo(Q,3)
def akmi(p):return .003+.10*max(0,p.z-e.z-.060)<p.x<.021+.35*max(0,p.z-e.z-.060) and p.y<hy-.030
A=[];W=[]
for k,(p,n) in enumerate(samp(3400,hm)):
    rn=random.Random(k);kn_=not hm(np.array([tuple(p+V(0,-.004,-.009))]))[0] and p.y<hy-.02
    if kn_ and rn.random()<.72:continue
    u_=.5+.5*MN.noise(V(math.atan2(p.x,p.z-e.z)*7,1.7,0))*1.6;pts=spl([tuple(q) for q in yol(p,n,rn,max(.0015,.0032+.0060*u_+rn.gauss(0,.0008)))],34);(W if akmi(p) else A).extend(tutam(pts,rn,20,rn.uniform(.0008,.0017),.8,5,.0005))
# alın çizgisinde ince bebek saçları: kesik kâkül kenarını eritir
for k,(p,n) in enumerate(samp(26000,hm)):
    if p.y>hy-.035 or hm(np.array([tuple(p+V(0,-.004,-.007))]))[0]:continue
    rn=random.Random(20000+k);q0=p+V(0,-.001,-abs(rn.gauss(0,.0032)));pts=yol(q0,n,rn,rn.uniform(.0006,.0042));A.append(np.array(spl([tuple(q) for q in pts[:max(4,int(len(pts)*rn.uniform(.35,.9)))]],18)))
def orgu(path,R_,rb,per,tur,mlz,uc_=1.,ak=None,taper=None,sd=0,al=.55):
    """üç kollu gerçek örgü: kollar sekiz çizerek birbirinin üstünden geçer"""
    P=ornek(path,.0035);K=len(P);T=[(P[min(i+1,K-1)]-P[max(i-1,0)]).normalized() for i in range(K)];N=[bv.find_nearest(p)[1] for p in P];N=smo([(n-t*n.dot(t)).normalized() for n,t in zip(N,T)],12);out=[[],[],[]];L=(K-1)*.0035
    for k in range(3):
        f0=k*2.0944;C_=[]
        for i in range(K):
            u=i/(K-1);th=u*L/tur*6.283+f0;w=(taper(u) if taper else 1);n=(N[i]-T[i]*N[i].dot(T[i])).normalized();x=n.cross(T[i]);C_.append(P[i]+x*R_*w*math.sin(th)+n*R_*al*w*math.sin(2*th))
        C_=np.array([tuple(c) for c in C_]);rn=random.Random(k+sd)
        for j in range(per):
            a=rn.uniform(0,6.283);r=rb*math.sqrt(rn.random());tw=rn.uniform(-3,3);uu=np.linspace(0,1,K);ww=np.array([taper(u) if taper else 1 for u in uu]);tt=np.array([tuple(t) for t in T]);nn=np.array([tuple(v) for v in N]);xx=np.cross(nn,tt);an=a+tw*uu*2;off=(xx*np.cos(an)[:,None]+nn*np.sin(an)[:,None])*(r*ww)[:,None];c=C_+off+np.array([[MN.noise(V(j*.7,u*9,q)) for q in(0,5,9)] for u in uu])*.0012;out[k].append(c)
    return out
kz=KOL=[]
# yan ince örgüler: şakaktan düğüme üçer sıra
for sg in(1,-1):
    for r_,(yy,zz) in enumerate(((-.050,.040),(-.030,.012),(-.004,.030))):
        p=bv.ray_cast(V(sg*.3,hy+yy,e.z+zz),V(-sg,0,0))[0];q=smo(yol(p,None,random,.0095,BAG+V(sg*.012,-.008*r_,-.012*r_)),6);o=orgu(q,.0088,.0056,120,.042,None,sd=r_*7+int(sg)+3,taper=lambda u:.75+.5*min(1,u*3)*(1-.35*u))
        for i,b in enumerate(o):(W if r_==0 and sg>0 and i==0 else A).extend(b)
# tepe düğümü: üst üste iki kıvrım
for k in range(3):
    c=[BAG+V(math.cos(a)*(.031-.008*k),math.sin(a)*(.025-.006*k)+.004*k,.002+.013*k+.004*math.sin(a*2+k)) for a in np.linspace(0,6.6,44)];o=orgu(c,.0105,.0092,300,.060,None,sd=60+k);[A.extend(b) for b in o]
# ana örgü: düğümden arkaya, bele kadar
wy=lambda y:(GY-y)/KP;zz=[wy(16),wy(12),wy(24),wy(48),wy(80),wy(140),wy(200),wy(250),wy(300)];y0=BAG.y;yy=[y0+.002,y0+.018,y0+.036,y0+.046,y0+.050,y0+.052,y0+.054,y0+.056,y0+.056]
path=[V(.002*math.sin(i*1.3),y,z) for i,(y,z) in enumerate(zip(yy,zz))];path=[Vector(q) for q in spl([tuple(p) for p in path],120)]
o=orgu(path,.0150,.0135,900,.105,None,taper=lambda u:.80+.30*math.sin(min(1,u*3)*1.57)-.30*u,sd=99,al=.5)
for i,b in enumerate(o):
    for c in b:A.append(c)
W.extend([c+np.array([0,0,0]) for c in o[1][:230] ])
# uç püskülü
e_=path[-1]
for k in range(26):
    rn=random.Random(700+k);a=rn.uniform(0,6.28);d=V(math.cos(a),math.sin(a),0);L=rn.uniform(.10,.15);A.extend(tutam(spl([tuple(q) for q in(e_+d*.006+V(0,0,.012),e_+d*.013+V(0,0,-.02),e_+d*.017+V(.004*math.sin(k),0,-.06),e_+d*.007+V(0,0,-L))],26),rn,46,.0026,.2))
GUM=celik('Gumus',0x9a968e,.30,.15)
def bilezik(z,r,h_):
    i=min(range(len(path)),key=lambda i:abs(path[i].z-z)+(9 if i<12 else 0));c=path[i];pr=[(r*.97,-h_),(r*1.10,-h_*.98),(r*1.13,-h_*.82),(r*1.05,-h_*.72),(r*1.05,h_*.72),(r*1.13,h_*.82),(r*1.10,h_*.98),(r*.97,h_)];n=96;vs=[c+V(math.cos(a)*q[0],math.sin(a)*q[0]*.92,q[1]) for q in pr for a in(j/n*6.283 for j in range(n))];o=meshob('Bilezik',vs,[(k*n+j,k*n+(j+1)%n,k*n+n+(j+1)%n,k*n+n+j) for k in range(len(pr)-1) for j in range(n)],GUM);so=o.modifiers.new('s','SOLIDIFY');so.thickness=.0022;so.offset=-1;apply_mods(o);smooth(o)
    for j in range(8):  # kabartma düğüm deseni
        a0=j/8*6.283;q=[c+V(math.cos(a0+s_*.36)*r*1.065,math.sin(a0+s_*.36)*r*1.065*.92,h_*.5*math.sin(s_*3.14*(1 if j%2 else -1))) for s_ in np.linspace(-1,1,14)];tube(q,.0011,GUM,3)
for y_,r in((74,.0275),(139,.0265),(206,.0245),(284,.0215)):bilezik(wy(y_),r,.0150)
b_=path[0]
# yüz çevresinde serbest ince lüleler
for sg in(1,-1):
    for k in range(7):
        rn=random.Random(int(300+k*3+sg));yy_=(-.052,-.046,-.030,-.012,-.050,.002,-.040)[k];z0=(.034,.022,.010,.006,.044,.0,.028)[k];p=bv.ray_cast(V(sg*.3,hy+yy_,e.z+z0),V(-sg,0,0))[0];L=rn.uniform(.075,.135);wl=rn.uniform(.055,.085);ph=rn.uniform(0,6.28);pts=[p]
        for i in range(1,24):
            s_=i/23;w=.0052*min(1,s_*3)*(.5+.7*s_);pts.append(p+V(sg*(.010*math.sin(min(1,s_*4)*1.57)+.004*s_)+w*math.cos(s_*L/wl*6.28+ph)+.004*math.sin(s_*7+k),-.006*math.sin(min(1,s_*3)*1.57)+w*math.sin(s_*L/wl*6.28+ph)*.8,.008*math.sin(s_*3.14)*(s_<.4)-L*s_))
        A.extend(tutam(spl([tuple(q) for q in pts],48),rn,11 if k%2 else 6,.0011,.6,6,.0010))
for k,(p,n) in enumerate(samp(900,hm)):
    rn=random.Random(5000+k)
    if rn.random()<.55:continue
    pts=yol(p,n,rn,rn.uniform(.006,.015));A.extend(tutam(spl([tuple(q) for q in pts[:max(5,int(len(pts)*rn.uniform(.3,.8)))]],20),rn,1,.001,1,5,.0022))
HC=lin(0x171210);strands('Sac',A,.00015,hairmat('SacM',HC,.27,.25),.5);strands('SacAk',W,.00015,hairmat('SacA',lin(0xd8d3ca),.28,.2),.5)

# yüzde soluk şimşek izleri
IZ=hairmat('Iz',(.8,.8,.8,1));g=G('IzTen');IZ=g.end(lin(0xe8d3c6),.45,0.,Subsurface_Weight=.2,Subsurface_Scale=.004)
def iz(L,r=.00062):
    q=[]
    for x,z in L:h=bv.ray_cast(V(x,-.6,e.z+z),V(0,1,0));q.append(h[0]+h[1]*.00002)
    tube(ornek(q,.0025),r,IZ,2,taper=lambda u:max(.15,math.sin(3.14*min(.97,u+.08))))
for L in([(.047,.062),(.044,.054),(.049,.047),(.045,.040),(.050,.033),(.048,.026)],[(.049,.047),(.054,.042),(.055,.036)],[(.045,.040),(.041,.036)],[(.058,-.004),(.052,-.012),(.055,-.017),(.047,-.027)],[(.052,-.012),(.046,-.014),(.042,-.020)],[(.055,-.017),(.060,-.022)]):iz(L)
