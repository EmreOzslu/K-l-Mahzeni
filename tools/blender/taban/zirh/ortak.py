"""Zırh üretici ortak katmanı (689). Blender istemez: NumPy + SciPy.
Plakalar oyundaki gövde GLB'sinin (assets/hero/<sınıf>_yeni.glb) duruş yüzeyinden kaldırılır, bu yüzden bedene tam oturur.
Eksen: Y yukarı, +Z ön, +X karakterin solu. Köşe rengi: R malzeme/8, G işleme payı, B gölge, A kumaş serbestliği."""
import json,struct
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter,maximum_filter
from scipy.spatial import cKDTree
KOK=Path(__file__).resolve().parents[4]
NU,NV=.62,.72  # ızgara seyreltme
METAL,KENAR,KUMAS,DERI,TAS,KOR=range(6)
CT={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def unit(v):v=np.asarray(v,float);return v/np.maximum(1e-9,np.linalg.norm(v,axis=-1,keepdims=True))
def yum(a,b,x):t=np.clip((np.asarray(x,float)-a)/(b-a),0,1);return t*t*(3-2*t)
class Glb:
    def __init__(s,p):
        b=Path(p).read_bytes();n=struct.unpack('<I',b[12:16])[0];s.j=json.loads(b[20:20+n]);s.b=b[28+n:]
    def acc(s,i):
        a=s.j['accessors'][i];v=s.j['bufferViews'][a['bufferView']];t=np.dtype(CT[a['componentType']]);c=NC[a['type']]
        r=np.ndarray((a['count'],c),t,s.b,v.get('byteOffset',0)+a.get('byteOffset',0),(v.get('byteStride',0) or t.itemsize*c,t.itemsize)).copy()
        return r.astype('f4')/np.iinfo(t).max if a.get('normalized') else r
class Beden:
    def __init__(s,cls):
        g=Glb(KOK/f'assets/hero/{cls}_yeni.glb');sk=g.j['skins'][0];s.cls=cls
        s.ad=[g.j['nodes'][i]['name'] for i in sk['joints']];s.ib=g.acc(sk['inverseBindMatrices']).reshape(-1,4,4)
        s.k={n:np.linalg.inv(m.T)[:3,3].astype(float) for n,m in zip(s.ad,s.ib)};s.p={}
        for n in g.j['nodes']:
            if 'mesh' not in n:continue
            q=g.j['meshes'][n['mesh']]['primitives'][0];A=q['attributes'];w=g.acc(A['WEIGHTS_0']).astype(float);J=g.acc(A['JOINTS_0']);W=np.zeros((len(w),len(s.ad)))
            for i in range(4):np.add.at(W,(np.arange(len(w)),J[:,i]),w[:,i])
            s.p[n['name']]=(g.acc(A['POSITION']).astype(float),g.acc(q['indices']).ravel().astype(int).reshape(-1,3),W/W.sum(1,keepdims=True))
        P=np.concatenate([s.p[n][0] for n in('yg_base','yg_govde')]);s.W=np.concatenate([s.p[n][2] for n in('yg_base','yg_govde')]);s.T=cKDTree(P)
    def ornek(s,adlar,kemik,n=260000,sec=None):
        """verilen kemiklere bağlı yüzeyden sık nokta örneği"""
        rng=np.random.default_rng(1);out=[]
        for a in adlar:
            p,t,W=s.p[a];c=p[t];ok=W[t].mean(1)[:,[s.ad.index(k) for k in kemik]].sum(1)>.5
            if sec is not None:ok&=sec(c.mean(1))
            c=c[ok]
            if not len(c):continue
            ar=np.linalg.norm(np.cross(c[:,1]-c[:,0],c[:,2]-c[:,0]),axis=1);i=rng.choice(len(c),n//len(adlar),p=ar/ar.sum());u=rng.random((len(i),2));f=u.sum(1)>1;u[f]=1-u[f]
            out.append(c[i,0]+(c[i,1]-c[i,0])*u[:,:1]+(c[i,2]-c[i,0])*u[:,1:])
        return np.concatenate(out)
    def agirlik(s,p,k=10):
        d,i=s.T.query(p,k);w=1/(d+.004)**2;w/=w.sum(1,keepdims=True);return (s.W[i]*w[...,None]).sum(1)
class Silindir:
    """bir eksen çevresinde yüzey yarıçapı tablosu · h metre, a radyan (0 ön, + sol)"""
    def __init__(s,pts,o,ust,on,nh=64,na=128,yay=(1.2,2.5),sis=(1,3)):
        s.o=np.asarray(o,float);d=np.asarray(ust,float)-s.o;s.L=np.linalg.norm(d);s.y=d/s.L
        s.z=unit(np.asarray(on,float)-s.y*np.dot(on,s.y));s.x=np.cross(s.y,s.z);q=pts-s.o;h=q@s.y;x=q@s.x;z=q@s.z;r=np.hypot(x,z);a=np.arctan2(x,z)
        s.h0,s.h1=-.35*s.L,1.35*s.L;s.nh,s.na=nh,na;i=((h-s.h0)/(s.h1-s.h0)*nh).astype(int);j=((a/(2*np.pi)+.5)*na).astype(int)%na;ok=(i>=0)&(i<nh)
        R=np.zeros((nh,na));np.maximum.at(R,(i[ok],j[ok]),r[ok]);s._bit(R,yay,sis)
    def _bit(s,R,yay,sis):
        R=np.tile(R,(1,3));m=(R>0).astype(float)
        for _ in range(24):
            g=gaussian_filter(R*m,1.5)/np.maximum(1e-6,gaussian_filter(m,1.5));R=np.where(m>0,R,g);m=np.maximum(m,(gaussian_filter(m,1.5)>.02)*1.)
        R=maximum_filter(R,size=(2*sis[0]+1,2*sis[1]+1));s.R=gaussian_filter(R,yay)[:,s.na:2*s.na]
    def r(s,h,a):
        i=np.clip((h-s.h0)/(s.h1-s.h0)*s.nh-.5,0,s.nh-1.001);j=((a/(2*np.pi)+.5)*s.na-.5)%s.na;i0=i.astype(int);j0=j.astype(int);fi=i-i0;fj=j-j0;j1=(j0+1)%s.na
        return (s.R[i0,j0]*(1-fi)+s.R[i0+1,j0]*fi)*(1-fj)+(s.R[i0,j1]*(1-fi)+s.R[i0+1,j1]*fi)*fj
    def __call__(s,h,a,off=0.):
        h,a=np.broadcast_arrays(np.asarray(h,float),np.asarray(a,float));r=s.r(h,a)+off
        return s.o+h[...,None]*s.y+r[...,None]*(np.cos(a)[...,None]*s.z+np.sin(a)[...,None]*s.x)
class Kure(Silindir):
    """merkezden yüzeye · h = tepeden inen açı (radyan), a = yatay açı"""
    def __init__(s,pts,o,nh=48,na=128,yay=(2.,3.5),sis=(2,3),ust=(0,1,0),on=(0,0,1)):
        y=unit(ust);z=unit(np.asarray(on,float)-y*np.dot(on,y));s.M=np.stack([np.cross(y,z),y,z]);s.o=np.asarray(o,float);q=(pts-s.o)@s.M.T;r=np.linalg.norm(q,axis=1);h=np.arccos(np.clip(q[:,1]/r,-1,1));a=np.arctan2(q[:,0],q[:,2]);s.h0,s.h1,s.nh,s.na=0,np.pi,nh,na
        R=np.zeros((nh,na));np.maximum.at(R,(np.minimum(nh-1,(h/np.pi*nh).astype(int)),((a/(2*np.pi)+.5)*na).astype(int)%na),r);s._bit(R,yay,sis);s.R[:3]=s.R[:3].mean()
    def __call__(s,h,a,off=0.):
        h,a=np.broadcast_arrays(np.asarray(h,float),np.asarray(a,float));r=(s.r(h,a)+off)[...,None]
        return s.o+r*np.stack([np.sin(h)*np.sin(a),np.cos(h),np.sin(h)*np.cos(a)],-1)@s.M
class Ag:
    def __init__(s,B):s.B=B;s.parca=[]
    def _w(s,p,w):
        n=len(p)
        if w is None:return s.B.agirlik(p)
        if callable(w):W=np.asarray(w(p),float);return W/W.sum(1,keepdims=True)
        W=np.zeros((n,len(s.B.ad)))
        for k,v in w.items():W[:,s.B.ad.index(k)]+=v
        return W/W.sum(1,keepdims=True)
    def ekle(s,p,t,uv,mal,w,isle=0.,golge=1.,serbest=0.):
        n=len(p);c=np.zeros((n,4));c[:,0]=mal;c[:,1]=isle;c[:,2]=golge;c[:,3]=serbest
        s.parca.append(dict(p=np.asarray(p,float),t=np.asarray(t,int),uv=np.asarray(uv,float),c=c,W=s._w(np.asarray(p,float),w)))
    def izgara(s,P,mal,w,isle=0.,golge=None,serbest=0.,kapali=False,ters=False,uv=None):
        nv,nu=P.shape[:2];i=np.arange(nv*nu).reshape(nv,nu)
        if kapali:i=np.c_[i,i[:,:1]]
        a,b,c,d=i[:-1,:-1],i[:-1,1:],i[1:,:-1],i[1:,1:];t=np.concatenate([np.stack([a,c,b],-1).reshape(-1,3),np.stack([b,c,d],-1).reshape(-1,3)])
        if ters:t=t[:,::-1]
        if uv is None:
            du=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=1),axis=2).mean(0))];dv=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=2).mean(1))];uv=np.stack(np.broadcast_arrays(du[None]-du[-1]/2,dv[:,None]),-1)
        s.ekle(P.reshape(-1,3),t,uv.reshape(-1,2),mal,w,np.broadcast_to(isle,(nv,nu)).ravel(),1. if golge is None else np.broadcast_to(golge,(nv,nu)).ravel(),np.broadcast_to(serbest,(nv,nu)).ravel())
    def boru(s,yol,r,w,mal=KENAR,n=4,kapali=False,ez=1.,golge=1.,serbest=0.):
        """yol boyunca kenar kıvrımı; r sayı ya da dizi"""
        y=np.asarray(yol,float);m=len(y);r=np.broadcast_to(np.asarray(r,float),m);T=unit(np.roll(y,-1,0)-np.roll(y,1,0)) if kapali else unit(np.gradient(y,axis=0))
        N=np.zeros_like(y);u=np.cross(T[0],[0,1,0]);u=u if np.linalg.norm(u)>.1 else np.cross(T[0],[1,0,0]);N[0]=unit(u)
        for i in range(1,m):N[i]=unit(N[i-1]-T[i]*np.dot(N[i-1],T[i]))
        Bn=np.cross(T,N);a=np.arange(n)*2*np.pi/n;P=y[:,None]+r[:,None,None]*(np.cos(a)[None,:,None]*N[:,None]+ez*np.sin(a)[None,:,None]*Bn[:,None])
        i=np.arange(m*n).reshape(m,n);i=np.c_[i,i[:,:1]]
        if kapali:i=np.r_[i,i[:1]]
        A,Bb,C,D=i[:-1,:-1],i[:-1,1:],i[1:,:-1],i[1:,1:];t=np.concatenate([np.stack([A,Bb,C],-1).reshape(-1,3),np.stack([Bb,D,C],-1).reshape(-1,3)])
        L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(y,axis=0),axis=1))];uv=np.stack(np.broadcast_arrays(a[None]*r.mean(),L[:,None]),-1);s.ekle(P.reshape(-1,3),t,uv.reshape(-1,2),mal,w,0,golge,np.repeat(np.broadcast_to(serbest,m),n))
    def plaka(s,F,h0,h1,a0,a1,off,w,nu=18,nv=7,kenar=.0045,mal=METAL,isle=1.,kabar=.006,sirt=0.,kvr=(1,1,1,1),civi=0,kmal=KENAR,sivri=0.,alt=0.):
        """F yüzeyinde plaka. h0 üst, h1 alt: sayı ya da f(u∈[-1,1]) · off: sayı ya da f(u,v) · sirt: orta hat çıkıntısı"""
        nu=max(6,round(nu*NU));nv=max(3,round(nv*NV));u=np.linspace(-1,1,nu);v=np.linspace(0,1,nv);U,V=np.meshgrid(u,v);f=lambda g,x:g(x) if callable(g) else np.full_like(x,g,dtype=float)
        H=f(h0,U)*(1-V)+f(h1,U)*V;A0=f(a0,V);A1=f(a1,V);A=A0+(A1-A0)*(U+1)/2;bom=(1-np.abs(U)**3)*(1-np.abs(2*V-1)**3)
        O=(off(U,V) if callable(off) else off)+kabar*bom+sirt*np.exp(-(U/.16)**2)*(1-.5*V)+alt*V
        P=F(H,A,O);iz=np.minimum(yum(1,.72,np.abs(U)),yum(1,.68,np.abs(2*V-1)));s.izgara(P,mal,w,isle*iz,.62+.38*yum(0,.22,V),ters=not isinstance(F,Kure))
        if kenar:
            e=[P[0],P[:,-1],P[-1],P[:,0]]
            if all(kvr):
                y=np.concatenate([P[0,:-1],P[:-1,-1],P[-1,:0:-1],P[:0:-1,0]]);s.boru(y,kenar,w,kmal,kapali=True)
            else:
                for q,k in zip(e,kvr):
                    if k:s.boru(q,kenar,w,kmal)
        if civi:
            c=F(f(h0,u)*.85+f(h1,u)*.15,f(a0,u*0+.15)+(f(a1,u*0+.15)-f(a0,u*0+.15))*(u+1)/2,(off(u,u*0+.15) if callable(off) else off)+kabar*.6)
            for q in c[np.linspace(1,nu-2,civi).astype(int)]:s.civi(q,q-F.o-(F.y*np.dot(q-F.o,F.y) if hasattr(F,'y') else 0),w)
        return P
    def civi(s,q,n,w,r=.0045,mal=KENAR):
        n=unit(n);x=unit(np.cross(n,[.3,1,.1]));y=np.cross(n,x);a=np.arange(6)*np.pi/3;h=np.stack([q+r*(np.cos(b)*x+np.sin(b)*y) for b in a]);m=h*.62+q*.38+n*r*.65
        p=np.r_[h,m,[q+n*r*.95]];t=[]
        for i in range(6):j=(i+1)%6;t+=[[i,j,6+i],[j,6+j,6+i],[6+i,6+j,12]]
        s.ekle(p,t,p[:,:2],mal,w)
    def bicak(s,yol,en,kal,duz,w,mal=METAL,isle=.0,sirtmal=None,serbest=0.,golge=1.):
        """yol boyunca iki yüzü sırtlı bıçak/tüy/diken. en: yarı genişlik f(t), kal: yarı kalınlık f(t), duz: genişlik yönü"""
        y=np.asarray(yol,float);m=len(y);t=np.linspace(0,1,m);T=unit(np.gradient(y,axis=0));D=np.broadcast_to(np.asarray(duz,float),y.shape);D=unit(D-T*(D*T).sum(1,keepdims=True));N=np.cross(T,D);e=en(t)[:,None];k=kal(t)[:,None]
        P=np.stack([y+D*e,y+D*e*.45+N*k*.7,y+N*k,y-D*e*.45+N*k*.7,y-D*e,y-D*e*.45-N*k*.7,y-N*k,y+D*e*.45-N*k*.7],1);n=8;i=np.arange(m*n).reshape(m,n);i=np.c_[i,i[:,:1]]
        a,b,c,d=i[:-1,:-1],i[:-1,1:],i[1:,:-1],i[1:,1:];tr=np.concatenate([np.stack([a,b,c],-1).reshape(-1,3),np.stack([b,d,c],-1).reshape(-1,3)])
        L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(y,axis=0),axis=1))];uu=np.array([1,.5,0,-.5,-1,-.5,0,.5]);uv=np.stack(np.broadcast_arrays(uu[None]*e,L[:,None]),-1)
        iz=np.broadcast_to(isle*np.array([0,1,1,1,0,1,1,1.])[None],(m,n)).ravel();s.ekle(P.reshape(-1,3),tr,uv.reshape(-1,2),mal,w,iz,golge,np.repeat(np.broadcast_to(serbest,m),n))
        if sirtmal is not None:s.boru(y+N*k*.92,np.maximum(.0008,en(t)*.13),w,sirtmal,n=5);s.boru(y-N*k*.92,np.maximum(.0008,en(t)*.13),w,sirtmal,n=5)
    def tas(s,q,n,w,r=.014,uz=1.35,mal=TAS,yuva=True,yukari=(0,1,0)):
        """fasetli taş ve yuvası"""
        q=np.asarray(q,float);n=unit(n);y=unit(np.asarray(yukari,float)-n*np.dot(yukari,n));x=np.cross(y,n);a=np.arange(8)*np.pi/4;h=lambda R,z:np.stack([q+R*(np.cos(b)*x+uz*np.sin(b)*y)+n*z for b in a])
        p=np.r_[h(r,.1*r),h(r*.62,.62*r),[q+n*.7*r]];t=[]
        for i in range(8):j=(i+1)%8;t+=[[i,j,8+i],[j,8+j,8+i],[8+i,8+j,16]]
        s.ekle(p,t,np.c_[(p-q)@x,(p-q)@y],mal,w)
        if yuva:s.boru(h(r*1.12,.12*r),r*.2,w,KENAR,kapali=True,n=4)
    def ayna(s,bas=0):
        """bas'tan sonraki parçaları sağ tarafa yansıtır"""
        es=[s.B.ad.index(a[:-2]+{'_l':'_r','_r':'_l'}[a[-2:]]) if a[-2:] in('_l','_r') else i for i,a in enumerate(s.B.ad)]
        for q in list(s.parca[bas:]):s.parca.append(dict(p=q['p']*[-1,1,1],t=q['t'][:,::-1],uv=q['uv']*[-1,1],c=q['c'].copy(),W=q['W'][:,es]))
    def cozul(s,aci=50):
        """keskin kenarı koruyan normaller, birleşik tampon"""
        n0=0;P=[];Tt=[];U=[];C=[];W=[]
        for q in s.parca:P.append(q['p']);Tt.append(q['t']+n0);U.append(q['uv']);C.append(q['c']);W.append(q['W']);n0+=len(q['p'])
        P,Tt,U,C,W=map(np.concatenate,(P,Tt,U,C,W));fn=np.cross(P[Tt[:,1]]-P[Tt[:,0]],P[Tt[:,2]]-P[Tt[:,0]]);ar=np.linalg.norm(fn,axis=1);ok=ar>1e-11;Tt,fn=Tt[ok],fn[ok];fu=unit(fn)
        kose=Tt.ravel();yz=np.repeat(np.arange(len(Tt)),3);sira=np.argsort(kose,kind='stable');say=np.bincount(kose,minlength=n0);bas=np.r_[0,np.cumsum(say)];N=np.zeros((len(kose),3));esik=np.cos(np.radians(aci))
        for v in np.nonzero(say)[0]:
            i=sira[bas[v]:bas[v+1]];f=yz[i];m=(fu[f]@fu[f].T)>esik;N[i]=unit(m@fn[f])
        anah=np.c_[kose,np.round(N*50).astype(int)];_,ilk,ters=np.unique(anah,axis=0,return_index=True,return_inverse=True);k=kose[ilk]
        return dict(p=P[k],n=N[ilk],uv=U[k],c=C[k],W=W[k],t=ters.ravel().reshape(-1,3))
def yaz(yol,B,parcalar):
    """parcalar: ad → cozul() çıktısı"""
    bin=bytearray();views=[];acc=[]
    def koy(a,ct,ty,norm=False,mm=False,hedef=34962):
        while len(bin)%4:bin.append(0)
        views.append(dict(buffer=0,byteOffset=len(bin),byteLength=a.nbytes,target=hedef) if hedef else dict(buffer=0,byteOffset=len(bin),byteLength=a.nbytes));bin.extend(a.tobytes());d=dict(bufferView=len(views)-1,componentType=ct,count=len(a),type=ty)
        if norm:d['normalized']=True
        if mm:d['min']=a.min(0).tolist();d['max']=a.max(0).tolist()
        acc.append(d);return len(acc)-1
    nodes=[dict(name='Root',children=[])];meshes=[]
    for i,a in enumerate(B.ad):nodes.append(dict(name=a,translation=B.k[a].tolist()))
    skin=dict(joints=list(range(1,len(B.ad)+1)))
    skin['inverseBindMatrices']=koy(B.ib.astype('<f4').reshape(-1,16),5126,'MAT4',hedef=None);nodes[0]['children']=list(range(1,len(nodes)))
    for ad,g in parcalar.items():
        o=np.argsort(-g['W'],axis=1)[:,:4];w=np.take_along_axis(g['W'],o,1);w[w<.01]=0;w/=w.sum(1,keepdims=True);wi=np.rint(w*255).astype(int);wi[:,0]+=255-wi.sum(1);o[wi==0]=0
        c=np.c_[g['c'][:,0]*32,np.clip(g['c'][:,1:],0,1)*255];n4=np.c_[np.rint(g['n']*127),np.zeros(len(g['n']))]
        A=dict(POSITION=koy(g['p'].astype('<f4'),5126,'VEC3',mm=True),NORMAL=koy(n4.astype('i1'),5120,'VEC4',True),TEXCOORD_0=koy(g['uv'].astype('<f4'),5126,'VEC2'),COLOR_0=koy(np.rint(c).astype('u1'),5121,'VEC4',True),JOINTS_0=koy(o.astype('u1'),5121,'VEC4'),WEIGHTS_0=koy(wi.astype('u1'),5121,'VEC4',True))
        acc[A['NORMAL']]['type']='VEC3';views[acc[A['NORMAL']]['bufferView']]['byteStride']=4
        meshes.append(dict(name=ad,primitives=[dict(attributes=A,indices=koy(g['t'].ravel().astype('<u2' if len(g['p'])<65535 else '<u4'),5123 if len(g['p'])<65535 else 5125,'SCALAR',hedef=34963))]));nodes.append(dict(name=ad,mesh=len(meshes)-1,skin=0))
    j=dict(asset=dict(version='2.0',generator='kul-mahzeni zirh 689'),scene=0,scenes=[dict(nodes=[0]+list(range(len(B.ad)+1,len(nodes))))],nodes=nodes,meshes=meshes,skins=[skin],accessors=acc,bufferViews=views,buffers=[dict(byteLength=len(bin))])
    while len(bin)%4:bin.append(0)
    j['buffers'][0]['byteLength']=len(bin);t=json.dumps(j,separators=(',',':')).encode();t+=b' '*(-len(t)%4)
    Path(yol).write_bytes(struct.pack('<4sII',b'glTF',2,28+len(t)+len(bin))+struct.pack('<I4s',len(t),b'JSON')+t+struct.pack('<I4s',len(bin),b'BIN\0')+bytes(bin))
