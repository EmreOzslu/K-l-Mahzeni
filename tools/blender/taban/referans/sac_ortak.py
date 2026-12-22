# saç
me=body.data;me.calc_loop_triangles();vc=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',vc);vc=vc.reshape(-1,3);ti=np.empty(len(me.loop_triangles)*3,'i');me.loop_triangles.foreach_get('vertices',ti);ti=ti.reshape(-1,3);TC=vc[ti];cen=TC.mean(1);nr=np.cross(TC[:,1]-TC[:,0],TC[:,2]-TC[:,0]);ar_=np.linalg.norm(nr,axis=1);nr/=ar_[:,None]+1e-12
def samp(n,mask):
    k=np.where(mask(cen))[0];w=ar_[k]/ar_[k].sum();c=np.random.choice(k,n,p=w);a=np.sqrt(np.random.rand(n,1));b=np.random.rand(n,1);p=TC[c,0]*(1-a)+TC[c,1]*a*(1-b)+TC[c,2]*a*b;return [(Vector(p[i]),Vector(nr[c[i]])) for i in range(n)]
def hl(P):
    f=(hy-P[:,1])/.1;a=np.abs(P[:,0])/.075;b0=.053 if KN else .067;j=np.array([MN.noise(Vector(q)*70) for q in P])*.004;rec=(.001*np.exp(-((a-.62)/.22)**2) if KN else 0)
    ln=np.where(f>.35,e.z+b0-.014*a*a+rec,e.z+b0-.014*a*a-(.35-f)*(.125 if KN else .150))+j*(1 if KN else 1.6)
    if not KN:ln=ln-.11*np.maximum(0,np.minimum(a,1)-.25)**1.6*(f>.2)
    ear=(np.abs(P[:,0])>.066)&(P[:,2]<e.z+.014)&(P[:,1]<hy+.016)&(P[:,1]>hy-.03);wp=0 if KN else .0;return (P[:,2]>np.maximum(ln-(0 if KN else .013*np.exp(-(np.abs(P[:,0])/.016)**1.5)*(P[:,1]<hy-.05)),e.z-(.112 if KN else .108)))&~ear
def hm(c):
    m=(c[:,2]>e.z-.09)&(np.abs(c[:,0])<.1);r=np.zeros(len(c),bool);r[m]=hl(c[m]);return r
def spl(P,n):
    P=np.array(P);t=np.linspace(0,len(P)-1,n);i=np.minimum(t.astype(int),len(P)-2);f=(t-i)[:,None];a=P[np.maximum(i-1,0)];b=P[i];c=P[i+1];d=P[np.minimum(i+2,len(P)-1)];return .5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f**2+(-a+3*b-3*c+d)*f**3)
def push(p,off):
    h_,nn,_,ds=bv.find_nearest(p);sd=(p-h_).dot(nn);return h_+nn*off if sd<off and ds<.1 else p
def boya(ad,mask,k=5):
    m=mask(vc).astype('f');ed=np.empty(len(me.edges)*2,'i');me.edges.foreach_get('vertices',ed);ed=ed.reshape(-1,2);dg=np.bincount(ed.ravel(),minlength=len(m))+1
    for _ in range(k):m=(m+np.bincount(ed[:,0],m[ed[:,1]],len(m))+np.bincount(ed[:,1],m[ed[:,0]],len(m)))/dg
    at=me.attributes.new(ad,'FLOAT','POINT');at.data.foreach_set('value',m.astype('f'))

R=random
def tutam(pts,rn,per,wd,uc_=.35,ac=4,tel=.0011):
    """tutam ekseninden saç telleri"""
    P=np.array([tuple(p) for p in pts]);NN=len(P);T_=np.linspace(0,1,NN)[:,None];sh=np.sin(np.minimum(1,T_*ac)*1.57)*(1-(1-uc_)*T_**1.4);A=[]
    for j in range(per):
        o=np.array([rn.gauss(0,1) for _ in range(3)])*wd;f=rn.uniform(0,6.28);tw=np.concatenate([np.cos(f+T_*8),np.sin(f*1.7+T_*7),np.cos(f*2.3+T_*6)],1)*tel;r0=np.array([rn.gauss(0,.0020) for _ in range(3)])*(1-np.minimum(1,T_*5));m=max(6,int(NN*rn.uniform(.80,1)));A.append((P+r0+o*sh+tw*np.minimum(1,T_*4))[:m])
    return A
