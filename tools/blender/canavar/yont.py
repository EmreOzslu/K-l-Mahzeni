"""Yontma takımı: SDF alanı (yumuşak birleşim) → ağ, tüp/torna/kumaş/zincir kurucuları, gürültü. z yukarı, canavar -y'ye bakar, birim metre."""
import numpy as np
from skimage.measure import marching_cubes
V=lambda *a:np.array(a,float)
def birim(v):v=np.asarray(v,float);return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def don(x=0,y=0,z=0):
    x,y,z=np.radians([x,y,z]);c,s=np.cos,np.sin
    return np.array([[c(z),-s(z),0],[s(z),c(z),0],[0,0,1]])@np.array([[c(y),0,s(y)],[0,1,0],[-s(y),0,c(y)]])@np.array([[1,0,0],[0,c(x),-s(x)],[0,s(x),c(x)]])
def egri(P,n=8):
    """Catmull-Rom: noktalardan yumuşak yol; ek sütunlar (yarıçap) da taşınır."""
    P=np.asarray(P,float)
    if len(P)<3:return P[0]+(P[-1]-P[0])*np.linspace(0,1,n+1)[:,None]
    Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        t=np.linspace(0,1,n,endpoint=False)[:,None];a,b,c,d=Q[i-1:i+3];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t**2+(3*b-a-3*c+d)*t**3))
    return np.vstack(o+[P[-1:]])
# ---- gürültü
_R=np.random.default_rng(7).random((64,64,64)).astype(np.float32)
def gur(p,s=1.,sek=4):
    p=np.asarray(p,np.float32)*s+17.3;o=0;a=.5;T=0
    for _ in range(sek):
        i=np.floor(p).astype(int);f=p-i;f=f*f*(3-2*f);r=0
        for dx in(0,1):
            for dy in(0,1):
                for dz in(0,1):
                    w=(f[...,0] if dx else 1-f[...,0])*(f[...,1] if dy else 1-f[...,1])*(f[...,2] if dz else 1-f[...,2]);r=r+w*_R[(i[...,0]+dx)&63,(i[...,1]+dy)&63,(i[...,2]+dz)&63]
        o=o+a*(r*2-1);T+=a;a*=.5;p=p*2.03+5.1
    return o/T
class Alan:
    """SDF yontu. ay=True: x'te aynala. k: yumuşak birleşim. op '+', '-' (oy)."""
    def __init__(s,lo,hi,h=.008):
        s.h=h;s.lo=np.array(lo,float);n=np.ceil((np.array(hi)-s.lo)/h).astype(int)+1;s.n=n;s.f=np.full(n,9.,np.float32);s.ax=[(s.lo[i]+np.arange(n[i])*h).astype(np.float32) for i in range(3)]
    def _al(s,lo,hi):
        a=np.clip(np.floor((np.asarray(lo)-s.lo)/s.h).astype(int),0,s.n);b=np.clip(np.ceil((np.asarray(hi)-s.lo)/s.h).astype(int)+1,0,s.n);sl=tuple(slice(i,j) for i,j in zip(a,b))
        return sl,(s.ax[0][sl[0]][:,None,None],s.ax[1][sl[1]][None,:,None],s.ax[2][sl[2]][None,None,:])
    def _koy(s,sl,d,k,op):
        f=s.f[sl]
        if f.size==0:return
        if op=='-':
            d=-d;h=np.maximum(k-np.abs(f-d),0)/max(k,1e-6);s.f[sl]=np.maximum(f,d)+h*h*k*.25
        else:h=np.maximum(k-np.abs(f-d),0)/max(k,1e-6);s.f[sl]=np.minimum(f,d)-h*h*k*.25
    def _p(s,m):m=s.h*3+m;return m
    def el(s,c,r,rot=None,k=.03,op='+',ay=False):
        c=np.asarray(c,float);r=np.broadcast_to(np.asarray(r,float),3);R=np.eye(3) if rot is None else(don(*rot) if np.ndim(rot)==1 else rot)
        e=np.sqrt(((R*r)**2).sum(1))+s._p(k);sl,(X,Y,Z)=s._al(c-e,c+e);X,Y,Z=X-c[0],Y-c[1],Z-c[2];q=[R[0,i]*X+R[1,i]*Y+R[2,i]*Z for i in range(3)]
        a=np.sqrt(sum((q[i]/r[i])**2 for i in range(3)));b=np.sqrt(sum((q[i]/r[i]**2)**2 for i in range(3)));s._koy(sl,(a*(a-1)/np.maximum(b,1e-6)).astype(np.float32),k,op)
        if ay:M=np.diag([-1,1,1.]);s.el(M@c,r,M@R,k,op)
        return s
    def boru(s,P,r=None,k=.03,op='+',n=0,ay=False,yas=1.):
        """Yol boyunca değişen yarıçaplı tüp. P: (x,y,z) + r, ya da (x,y,z,r)."""
        P=np.asarray(P,float)
        if r is not None:P=np.column_stack([P[:,:3],np.broadcast_to(r,len(P))])
        if n:P=egri(P,n)
        for a,b in zip(P[:-1],P[1:]):
            ra,rb=max(a[3],1e-3),max(b[3],1e-3);m=max(ra,rb)+s._p(k);sl,(X,Y,Z)=s._al(np.minimum(a[:3],b[:3])-m,np.maximum(a[:3],b[:3])+m);v=b[:3]-a[:3];L=max(v@v,1e-9)
            X,Y,Z=X-a[0],Y-a[1],Z-a[2];t=np.clip((X*v[0]+Y*v[1]+Z*v[2])/L,0,1);s._koy(sl,(np.sqrt((X-t*v[0])**2+(Y-t*v[1])**2+(Z-t*v[2])**2)-(ra+t*(rb-ra))).astype(np.float32),k,op)
        if ay:Q=P.copy();Q[:,0]*=-1;s.boru(Q,None,k,op)
        return s
    def kutu(s,c,b,rot=None,yu=.01,k=.01,op='+',ay=False):
        c=np.asarray(c,float);b=np.asarray(b,float);R=np.eye(3) if rot is None else(don(*rot) if np.ndim(rot)==1 else rot);e=np.abs(R)@b+s._p(k+yu);sl,(X,Y,Z)=s._al(c-e,c+e);X,Y,Z=X-c[0],Y-c[1],Z-c[2]
        q=[np.abs(R[0,i]*X+R[1,i]*Y+R[2,i]*Z)-b[i]+yu for i in range(3)];s._koy(sl,(np.sqrt(sum(np.maximum(a,0)**2 for a in q))+np.minimum(np.maximum(np.maximum(q[0],q[1]),q[2]),0)-yu).astype(np.float32),k,op)
        if ay:M=np.diag([-1,1,1.]);s.kutu(M@c,b,M@R,yu,k,op)
        return s
    def ag(s,ince=.0,iri=.0,olc=9,cizgi=None):
        """Ağ + kabartı. iri/ince: normal yönünde gürültü genliği. cizgi(p,n): ek kabartı."""
        f=s.f;v,t,n,_=marching_cubes(f,0.,spacing=(s.h,)*3);v=v+s.lo;n=birim(n);n=-n if (np.sum(n*(v-v.mean(0)))<0) else n
        d=0
        if iri:d=d+iri*gur(v,olc,3)
        if ince:d=d+ince*(1-2*np.abs(gur(v,olc*4,4)))
        if cizgi is not None:d=d+cizgi(v,n)
        if np.ndim(d):v=v+n*np.asarray(d)[:,None]
        return v,t[:,::-1]
# ---- doğrudan ağlar
def birles(L):
    v=[];f=[];o=0
    for a,b in L:v.append(np.asarray(a,float));f+= [tuple(int(i)+o for i in q) for q in b];o+=len(a)
    return np.vstack(v),f
def cerceve(P):
    T=birim(np.gradient(P,axis=0));u=np.cross(T[0],[0,0,1.]);u=birim(u if np.linalg.norm(u)>.1 else np.cross(T[0],[1.,0,0]));U=[u]
    for t in T[1:]:u=U[-1]-t*(U[-1]@t);U.append(birim(u))
    U=np.array(U);return T,U,np.cross(T,U)
def tup(P,r=None,seg=12,n=8,kes=None,burgu=0.,uc=True):
    """Tüp ağı. kes(aci,t): kesit çarpanı."""
    P=np.asarray(P,float)
    if r is not None:P=np.column_stack([P[:,:3],np.broadcast_to(r,len(P))])
    P=egri(P,n) if n else P;T,U,W=cerceve(P[:,:3]);m=len(P);a=np.linspace(0,2*np.pi,seg,endpoint=False);t=np.linspace(0,1,m);A=a[None]+burgu*t[:,None]*2*np.pi;k=np.maximum(P[:,3:4],2e-4)*(kes(np.broadcast_to(a[None],A.shape),t[:,None]) if kes else 1)
    v=P[:,None,:3]+(np.cos(A)*k)[...,None]*U[:,None]+(np.sin(A)*k)[...,None]*W[:,None];f=[(i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j) for i in range(m-1) for j in range(seg)]
    v=v.reshape(-1,3)
    if uc:f+=[tuple(range(seg))[::-1],tuple((m-1)*seg+j for j in range(seg))]
    return v,f
def torna(prof,seg=48,merkez=(0,0,0),rot=None,kes=None,a0=0,a1=360,n=0,kal=0.):
    """prof: (yarıçap, z). kes(aci,t): yarıçap çarpanı. kal>0: kalınlık (iç yüz)."""
    p=np.asarray(prof,float);p=egri(p,n) if n else p
    if kal:
        T=np.gradient(p,axis=0);T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-9);q=p-np.column_stack([T[:,1],-T[:,0]])*kal;q[:,0]=np.maximum(q[:,0],1e-4);p=np.vstack([p,q[::-1]])
    tam=a1-a0>=359.9;a=np.radians(np.linspace(a0,a1,seg,endpoint=not tam));m=len(p);t=np.linspace(0,1,m);R=p[:,:1]*(kes(a[None],t[:,None]) if kes else 1);v=np.stack([R*np.cos(a),R*np.sin(a),np.broadcast_to(p[:,1:2],(m,seg))],-1).reshape(-1,3)
    f=[(i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j) for i in range(m-1) for j in range(seg if tam else seg-1)]
    if rot is not None:v=v@(don(*rot).T if np.ndim(rot)==1 else np.asarray(rot).T)
    return v+np.asarray(merkez,float),f
def yuz(fn,nu=60,nv=40,yirt=None):
    """Parametrik yüzey fn(u,v)->(...,3); yirt(u,v)->bool: silinen yüzler."""
    u,v=np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv),indexing='ij');P=np.asarray(fn(u,v)).reshape(-1,3);f=[]
    for i in range(nu-1):
        for j in range(nv-1):
            if yirt is not None and yirt((i+.5)/(nu-1),(j+.5)/(nv-1)):continue
            f.append((i*nv+j,(i+1)*nv+j,(i+1)*nv+j+1,i*nv+j+1))
    return P,f
def yirtik(taban=.8,oy=.2,sik=9,toh=0,delik=.0):
    def y(u,v):
        k=taban+oy*float(gur(V(u*sik,toh,.3)[None],1,3)[0])*1.6
        return v>k or (delik and v>.25 and float(gur(V(u*sik*1.3,v*7,toh+4.)[None],1,2)[0])>1-delik)
    return y
def etek(C,r0,r1,z0,z1,kat=14,gen=.12,a0=0,a1=360,toh=0,on=1.,yay=None,taban=.86,oy=.14,delik=0.,nu=150,nv=46,us=1.3):
    """Belden sarkan kumaş: kat kat, ucu yırtık. on: ön-arka basıklık."""
    r=np.random.default_rng(toh);F=r.uniform(0,6.28,4)
    def fn(u,v):
        a=np.radians(a0+(a1-a0)*u);R=r0+(r1-r0)*v**us;k=np.sin(a*kat+F[0]+1.5*np.sin(a*3+F[1]))*.6+np.sin(a*kat*.53+F[2]+v*1.5)*.5;R=R*(1+gen*k*np.minimum(1,v*1.8+.12));z=z0+(z1-z0)*v
        P=np.stack([C[0]+np.cos(a)*R,C[1]+np.sin(a)*R*on,z],-1);P=P+gur(P,6,3)[...,None]*.012*(v[...,None]+.2)
        return yay(P,u,v) if yay else P
    return yuz(fn,nu,nv,yirtik(taban,oy,(a1-a0)/30,toh,delik))
def serit(P,en,toh=0,yon=(1,0,0),dalga=.03,yirt=True,nu=14,nv=40,burus=1.):
    """Yol boyunca sarkan bez şerit."""
    Q=egri(P,10);n=len(Q);yon=birim(V(*yon));E=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(np.atleast_1d(en))),np.atleast_1d(en)) if np.ndim(en) else np.full(n,en)
    T=birim(np.gradient(Q,axis=0));N=birim(np.cross(T,yon))
    def fn(u,v):
        i=v*(n-1);a=np.floor(i).astype(int).clip(0,n-2);f=(i-a)[...,None];p=Q[a]*(1-f)+Q[a+1]*f;w=E[a];nn=N[a];x=(u-.5)*2
        return p+yon*(x*w*(1-.12*np.sin(v*9+toh)))[...,None]+nn*(dalga*burus*np.sin(x*4.2+toh+v*5)*(.3+v))[...,None]
    return yuz(fn,nu,nv,yirtik(.86,.18,6,toh) if yirt else None)
def halka(C,R,r,rot=(0,0,0),seg=24,k=8,uz=0.):
    a=np.linspace(0,2*np.pi,seg,endpoint=False);P=np.column_stack([np.cos(a)*R,np.sin(a)*R+np.sign(np.sin(a))*uz,0*a]);T=birim(np.roll(P,-1,0)-np.roll(P,1,0));N=np.cross(T,[0,0,1.]);b=np.linspace(0,2*np.pi,k,endpoint=False)
    v=(P[:,None]+N[:,None]*(np.cos(b)*r)[None,:,None]+V(0,0,1)*(np.sin(b)*r)[None,:,None]).reshape(-1,3);f=[(i*k+j,((i+1)%seg)*k+j,((i+1)%seg)*k+(j+1)%k,i*k+(j+1)%k) for i in range(seg) for j in range(k)]
    return v@(don(*rot).T if np.ndim(rot)==1 else np.asarray(rot).T)+np.asarray(C,float),f
def zincir(P,R=.022,r=.006,n=10):
    Q=egri(P,n*3);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];adim=R*2.35;L=[]
    for i,s in enumerate(np.arange(adim/2,d[-1],adim)):
        c=np.array([np.interp(s,d,Q[:,k]) for k in range(3)]);e=np.array([np.interp(min(s+adim*.3,d[-1]),d,Q[:,k]) for k in range(3)]);t=birim(e-c) if np.linalg.norm(e-c)>1e-6 else V(0,0,1)
        u=np.cross(t,[1,0,0] if abs(t[0])<.8 else [0,1.,0]);u=birim(u);w=np.cross(t,u)
        if i%2:u,w=w,-u
        L.append(halka(c,R*.62,r,np.column_stack([u,t,w]),16,7,R*.55))
    return birles(L) if L else (np.zeros((0,3)),[])
def koni(a,b,r,seg=10,eg=(0,0,0),uc=.0008,kes=None):
    """Diş, diken, pençe: a'dan b'ye incelen eğri koni."""
    a,b=V(*a),V(*b);m=(a+b)/2+V(*eg);return tup([[*a,r],[*m,r*.68],[*b,uc]],None,seg,6,kes)
def tas(c,r,toh=0,n=3,sert=.25):
    """Köşeli taş parçası."""
    g=np.random.default_rng(toh);i=np.arange(500)+.5;ph=np.arccos(1-2*i/500);th=np.pi*(1+5**.5)*i;p=np.column_stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)])
    from scipy.spatial import ConvexHull
    d=np.ones(500)
    for _ in range(11):
        w=birim(g.normal(size=3));k=p@w;s=g.uniform(1-sert*1.6,1.02);d=np.where(k>0.05,np.minimum(d,s/np.maximum(k,.05)),d)
    v=p*d[:,None]*np.broadcast_to(r,3);h=ConvexHull(p);f=[]
    for t in h.simplices:
        n_=np.cross(p[t[1]]-p[t[0]],p[t[2]]-p[t[0]]);f.append(tuple(t) if n_@p[t[0]]>0 else tuple(t[::-1]))
    return v@don(*g.uniform(0,360,3)).T+np.asarray(c,float),f
def ayna(m):v,f=m;w=np.array(v);w[:,0]*=-1;return w,[tuple(q)[::-1] for q in f]
def cift(m):return birles([m,ayna(m)])
def tasi(m,yer=(0,0,0),rot=(0,0,0),olc=1.):v,f=m;return (np.asarray(v)*olc)@don(*rot).T+np.asarray(yer,float),f
