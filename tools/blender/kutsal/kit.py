"""Mitik + ilahi kuşam kiti. taban/zirh/ortak.py'nin (gövde yüzeyi, ağırlık, GLB) üstüne konsept dilini ekler:
yaprak plaka, tüy, pul, rozet, dantel kıvrımı, kumaş panel, zincir, boynuz, kukuleta.
Köşe rengi: R malzeme·32, G işleme payı, B gölge (Blender'da pişer), A kumaş serbestliği."""
import sys
from pathlib import Path
import numpy as np
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'taban'/'zirh'))
from ortak import *
KUMAS2,METAL2=6,7
rad=np.radians;SV={}
def g2(x,m,s):return np.exp(-((np.asarray(x,float)-m)/s)**2)
class Yuzey:
    """sınıfın gövde yüzeyleri: T gövde, Q kalça, O omuz, U üst kol, F önkol, Y uyluk, C baldır, A ayak, H baş, N boyun"""
    def __new__(c,cls):
        if cls in SV:return SV[cls]
        s=SV[cls]=super().__new__(c);s.cls=cls;B=s.B=Beden(cls);K=s.K=B.k;e=s.e=cls=='sovalye';o=B.ornek;b=['yg_base'];ky=K['upperarm_l'][1]
        s.T=Silindir(o(b,['pelvis','spine_01','spine_02','spine_03','clavicle_l','clavicle_r'],sec=lambda c:(c[:,1]<ky-.10)&(np.abs(c[:,0])<.24)|(np.abs(c[:,0])<.12)&(c[:,1]<ky-.02)),(0,ky-.486,0.),(0,ky+.014,0.),(0,0,1),yay=(3.,4) if e else(1.4,4),sis=(2,3) if e else(1,2))
        s.Q=Silindir(o(b,['pelvis','thigh_l','thigh_r','spine_01'],sec=lambda c:c[:,1]>K['pelvis'][1]-.29),(0,K['pelvis'][1]-.275,0.),(0,K['pelvis'][1]+.125,0.),(0,0,1),yay=(2,5),sis=(1,5))
        s.OM=K['upperarm_l']+np.array([-.02,-.035,0]);s.O=Kure(o(b,['clavicle_l','upperarm_l','spine_03'],sec=lambda c:np.linalg.norm(c-K['upperarm_l'],axis=1)<(.17 if e else .14)),s.OM,ust=(.62,.78,0),on=(0,0,1),yay=(4,8),sis=(2,4))
        s.U=Silindir(o(b,['upperarm_l','lowerarm_l']),K['lowerarm_l'],K['upperarm_l'],(1,.6,0),yay=(1.5,4),sis=(1,3))
        s.F=Silindir(o(b+['yg_eldiven'],['lowerarm_l','hand_l']),K['hand_l'],K['lowerarm_l'],(1,.3,-.4),yay=(1.8,4),sis=(1,3))
        s.C=Silindir(o(b+['yg_cizme'],['calf_l','foot_l']),K['foot_l'],K['calf_l'],(.08,0,1),yay=(1.8,4),sis=(1,3))
        s.Y=Silindir(o(b,['thigh_l','calf_l']),K['calf_l'],K['thigh_l'],(.12,0,1),yay=(2,4),sis=(1,3))
        s.A=Silindir(o(['yg_cizme'],['foot_l','ball_l'],sec=lambda c:c[:,1]<.2),K['foot_l']*[1,0,1]+[0,.035,-.03],K['ball_l']*[1,0,1]+[.0,.035,0],(0,1,0),yay=(1.5,4),sis=(1,3))
        s.BAS=K['head']+np.array([0,.045,.012] if e else [0,.035,.0]);kf=o(b,['head'],sec=lambda c:c[:,1]>s.BAS[1]-.095)
        s.H=Kure(kf if e else np.concatenate([kf,o(['yg_sac'],['head'],sec=lambda c:c[:,1]>1.60)]),s.BAS,yay=(3,5),sis=(2,4))
        s.N=Silindir(o(b,['neck_01','spine_03','head'],sec=lambda c:(np.hypot(c[:,0],c[:,2]-.01)<.10)&(c[:,1]>ky+.03)&(c[:,1]<ky+.13)),(0,ky+.02,.005),(0,ky+.14,.02),(0,0,1),yay=(3,6),sis=(1,3))
        return s
class Etek:
    """kalçadan aşağı açılan kumaş yüzeyi · h dünya yüksekliği, a açı"""
    def __init__(s,Y,ust,alt,ac,us=1.25,derin=.86):s.Y,s.ust,s.alt,s.ac,s.us,s.d=Y,ust,alt,ac,us,derin;s.o=np.array([0,0,Y.Q.o[2]]);s.y=np.array([0,1.,0])
    def r(s,h,a):q=s.Y.Q;return q.r(np.maximum(h-q.o[1],.13),a)+s.ac*np.clip((s.ust-h)/(s.ust-s.alt),0,1.3)**s.us
    def __call__(s,h,a,off=0.):
        h,a=np.broadcast_arrays(np.asarray(h,float),np.asarray(a,float));r=s.r(h,a)+off;return np.stack([r*np.sin(a),h,s.o[2]+r*np.cos(a)*np.where(np.abs(h)<9,1-(1-np.where(np.cos(a)<0,s.d+.16,s.d))*np.clip((s.ust-h)/(s.ust-s.alt),0,1),1)],-1)
def yerel(F,h0,a0):
    """yüzeyde (h0,a0) çevresinde metre cinsinden yerel düzlem: f(x sağ, y yukarı, off)"""
    R=float(F.r(np.array(h0),np.array(a0)))
    if isinstance(F,Kure):sn=max(.2,np.sin(h0));return lambda x,y,off=0.:F(h0-np.asarray(y)/R,a0+np.asarray(x)/(R*sn),off)
    return lambda x,y,off=0.:F(h0+np.asarray(y),a0+np.asarray(x)/R,off)
def nor(F,h,a,o=0.):return unit(F(h,a,o+.1)-F(h,a,o))
def sar2(R,tur=1.25,yon=1,a0=0.,n=22,ic=.10):
    """2B sarmal, dış ucu başlangıçta (0,0)"""
    t=np.linspace(0,1,n);r=R*((1-t)**1.1*(1-ic)+ic);a=a0+yon*t*tur*2*np.pi;x=r*np.cos(a);y=r*np.sin(a);return np.stack([x-x[0],y-y[0]],1)
class Kit(Ag):
    def __init__(s,Y):super().__init__(Y.B);s.Y=Y
    # ---- yaprak plaka: konseptteki her omuz katı, etek yaprağı, tüy ve taç dişi
    def yaprak(s,k,d,n,L,W,w,curl=0.,yan=0.,kub=.22,sirt=.10,r=.0028,mal=METAL,kmal=KENAR,isle=1.,nv=9,bas=.72,doruk=.34,uc=1.5,dis=0,serbest=0.,ince=False,geri=.0):
        d=unit(d);n=unit(np.asarray(n,float)-d*np.dot(n,d));x=np.cross(n,d);t=np.linspace(0,1,nv)**.92;k=np.asarray(k,float)-n*geri
        y=k+d*(L*t)[:,None]+n*(curl*L*t**2)[:,None]+x*(yan*L*t**2)[:,None];T=unit(np.gradient(y,axis=0));Nn=unit(n-T*(T@n)[:,None]);X=np.cross(Nn,T)
        e=np.where(t<doruk,bas+(1-bas)*np.sin(np.pi/2*np.minimum(1,t/doruk)),1-np.clip((t-doruk)/(1-doruk),0,1)**uc);e=W*np.maximum(e,.03)
        if dis:e=e*(1-.16*((t*dis)%1)*(t>.25)*(t<.95))
        u=np.array([-1,-.3,0,.3,1.]) if ince else np.array([-1,-.55,-.13,0,.13,.55,1]);pr=kub*(1-u**2)+sirt*g2(u,0,.14)
        P=y[:,None]+X[:,None]*(u[None]*e[:,None])[...,None]+Nn[:,None]*(pr[None]*e[:,None]*(1-.35*t[:,None]))[...,None]
        iz=np.minimum(yum(1,.6,np.abs(u))[None],np.minimum(yum(0,.12,t),yum(1,.8,t))[:,None])*isle
        uv=np.stack([u[None]*e[:,None],np.broadcast_to((L*t)[:,None],(nv,len(u)))],-1)+(np.asarray(k)[:2]*3.1);s.izgara(P,mal,w,iz,ters=True,uv=uv,serbest=serbest)
        if r:q=np.concatenate([P[:,0],P[-2::-1,-1]]);rr=r*np.r_[.8+.2*t,(.8+.2*t)[-2::-1]];rr[nv-1]*=.7;s.boru(q,rr,w,kmal,n=3)
        return y,Nn
    def kabuk(s,F,h0,h1,a0,a1,off,w,nu=14,nv=8,r=.004,mal=METAL,isle=1.,kabar=.006,kapali=False,kmal=KENAR,ust=True,sirt=0.,yan=True):
        """F üstünde serbest kenarlı kat; h0/h1 u∈[-1,1] işlevi olabilir, off f(h,a) ya da f sayısı"""
        u=np.linspace(-1,1,nu);v=np.linspace(0,1,nv);U,V=np.meshgrid(u,v);f=lambda g,x:g(x) if callable(g) else np.full_like(x,g,dtype=float);H=f(h0,U)*(1-V)+f(h1,U)*V;A=a0+(a1-a0)*(U+1)/2
        P=F(H,A,(off(H,A) if callable(off) else off)+kabar*np.sin(np.pi*V)*(1 if kapali else 1-np.abs(U)**3)+sirt*g2(U,0,.12));iz=isle*yum(1,.75,np.abs(2*V-1))*(1 if kapali else yum(1,.8,np.abs(U)))
        s.izgara(P,mal,w,iz,ters=not isinstance(F,Kure))
        if r:
            if kapali:s.boru(P[-1],r,w,kmal,n=4);ust and s.boru(P[0],r,w,kmal,n=4)
            elif ust and yan:s.boru(np.concatenate([P[0,:-1],P[:-1,-1],P[-1,:0:-1],P[:0:-1,0]]),r,w,kmal,kapali=True,n=4)
            elif yan:s.boru(np.concatenate([P[:-1,0],P[-1],P[-2::-1,-1]]),r,w,kmal,n=4)
            else:s.boru(P[-1],r,w,kmal,n=4)
        return P
    # ---- süs
    def rozet(s,q,n,w,r=.016,uz=1.4,isin=8,L=1.4,mal=TAS,yukari=(0,1,0),halka=True,en=.30,kmal=KENAR):
        """taş + yuva + ışın yaprakları"""
        q=np.asarray(q,float);n=unit(n);s.tas(q+n*.002,n,w,r=r,uz=uz,mal=mal,yukari=yukari);y=unit(np.asarray(yukari,float)-n*np.dot(yukari,n));x=np.cross(y,n)
        for i in range(isin):
            a=2*np.pi*i/isin+np.pi/2;e=np.array([np.cos(a),uz*np.sin(a)]);dd=x*e[0]+y*e[1];l=r*L*(1.25 if i%2==0 else .8);s.yaprak(q+dd*r*1.02,dd,n,l,r*en,w,curl=-.12,r=0,mal=kmal,isle=0,nv=5,ince=True,kub=.35,sirt=.3,bas=.8,doruk=.2)
        if halka:a=np.arange(18)*np.pi/9;s.boru(q+np.stack([x*np.cos(b)*r*1.42+y*np.sin(b)*r*1.42*uz for b in a])-n*.001,r*.11,w,kmal,kapali=True,n=3)
    def damla(s,q,L,r,w,mal=TAS,basl=True):
        """sarkan taş: uzun sekizyüzlü"""
        q=np.asarray(q,float);a=np.arange(6)*np.pi/3;m=q-[0,L*.38,0];h=np.stack([m+r*np.array([np.cos(b),0,np.sin(b)]) for b in a]);p=np.r_[[q],h,[q-[0,L,0]]];t=[]
        for i in range(6):j=(i+1)%6;t+=[[0,1+j,1+i],[7,1+i,1+j]]
        s.ekle(np.asarray(p)[np.asarray(t).ravel()],np.arange(36).reshape(-1,3),np.zeros((36,2)),mal,w if not callable(w) else w)
        if basl:s.boncuk(q+[0,r*.35,0],r*.75,w)
    def boncuk(s,q,r,w,mal=KENAR):
        q=np.asarray(q,float);p=q+r*np.array([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]);s.ekle(p,[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],p[:,:2]*0,mal,w)
    def zincir(s,yol,w,r=.0016,ara=.011,bon=.0032,mal=KENAR,bmal=KENAR):
        y=np.asarray(yol,float);s.boru(y,r,w,mal,n=3);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(y,axis=0),axis=1))];m=int(L[-1]/ara)
        for i in range(1,m):q=np.array([np.interp(L[-1]*i/m,L,y[:,j]) for j in range(3)]);s.boncuk(q,bon,w,bmal)
    def kivrim(s,f,yol,r,w,off=.0,mal=KENAR,kal=1.,n=4):
        """yerel düzlemde 2B yol → yüzeye yapışan, ucu incelen kabartma"""
        y=np.asarray(yol,float);m=len(y);t=np.linspace(0,1,m);s.boru(f(y[:,0],y[:,1],off),r*(.28+.72*np.sin(np.pi*np.clip(t*.80+.16,0,1))),w,mal,n=n,ez=kal)
    def akant(s,F,h0,a0,b,w,off=.0,r=.0028,mal=KENAR,yon=1,don=0.,kat=2,iki=True):
        """akantus dalı: ana sap + ters yönde sarmallar + yaprak uçları; b boy (m), don radyan. iki: sağ-sol simetrik"""
        f=yerel(F,h0,a0);c,sn=np.cos(don),np.sin(don);R=np.array([[c,-sn],[sn,c]])
        for g in((1,-1) if iki else(yon,)):
            t=np.linspace(0,1,16);sap=np.stack([b*.30*np.sin(t*np.pi*.95)*(1+.2*t),b*t],1)
            def ko(p):p=p@R.T;return p*[g,1]
            s.kivrim(f,ko(sap),r,w,off,mal)
            for i in range(kat):
                q=sap[int(4+i*5)];s.kivrim(f,ko(q+sar2(b*(.23-.05*i),1.15,-1 if i%2==0 else 1,np.pi*(1. if i%2==0 else 0.)+.3,18)),r*.8,w,off,mal)
                z=np.linspace(0,1,7);s.kivrim(f,ko(q+np.stack([b*.22*z*(1 if i%2 else -.6),b*(.10*z+.16*z**2)],1)),r*.95,w,off,mal)
    def kemer(s,F,h0,a0,en,boy,w,off=0.,r=.0022,mal=KENAR,ic=True):
        """gotik sivri kemer"""
        f=yerel(F,h0,a0);t=np.linspace(0,1,8)
        for g in(1,-1):
            q=np.r_[np.stack([0*t[:4]+g*en/2,boy*.62*t[:4]/t[3]],1),np.stack([g*en/2*np.cos(t[1:]*np.pi/2)**.8,boy*(.62+.38*np.sin(t[1:]*np.pi/2)**1.15)],1)];s.boru(f(q[:,0],q[:,1],off),r,w,mal,n=3)
            if ic:q=q*[.62,.80];s.boru(f(q[:,0],q[:,1],off),r*.6,w,mal,n=3)
    def simsek(s,F,h0,a0,b,en,w,off,don=0.,mal=KOR,kmal=KENAR,g=1):
        """şimşek biçimli kakma"""
        f=yerel(F,h0,a0);p=np.array([[0,1],[-.34,.42],[-.06,.46],[-.30,-.12],[-.02,-.05],[-.20,-1],[.34,.08],[.06,.06],[.30,.55],[.10,.52]])*[en,b/2];c,sn=np.cos(don),np.sin(don);p=p@np.array([[c,sn],[-sn,c]])*[g,1]
        P=f(p[:,0],p[:,1],off+.002);m=f(p[:,0]*.0,p[:,1],off+.006);s.boru(P,r:=.0016,w,kmal,kapali=True,n=3);q=np.r_[P,m];t=[]
        for i in range(10):j=(i+1)%10;t+=[[i,j,10+i],[j,10+j,10+i]]
        s.ekle(q,t,q[:,:2],mal,w)
    def yarik(s,F,h0,h1,a,en,w,off,mal=DERI,egim=0.,n=6,cer=0.):
        """solunum yarığı: iki ucu sivri koyu (ya da ışıyan) şerit"""
        t=np.linspace(0,1,n);h=h0+(h1-h0)*t;e=en*np.sin(np.pi*np.clip(t*.86+.07,0,1))**.5;P=np.stack([F(h,a+egim*t+g*e,off) for g in(-1,0,1)],1);s.izgara(P,mal,w,0,ters=isinstance(F,Kure) is False)
        if cer:s.boru(np.concatenate([P[:,0],P[::-1,2]]),cer,w,kapali=True,n=3)
    def boynuz(s,yol,r0,w,mal=METAL2,n=6,bog=0,uc=.08,us=.8):
        y=np.asarray(yol,float);t=np.linspace(0,1,len(y));r=r0*(uc+(1-uc)*(1-t)**us)
        if bog:r=r*(1+.10*np.sin(t*bog*2*np.pi))
        s.boru(y,r,w,mal,n=n)
    def pullar(s,F,h0,h1,a0,a1,sat,sut,w,off,mal=METAL2,kat=.004,uz=1.7,r=0,kmal=KENAR,dar=0.,isle=.0):
        """üst üste binen balık/yılan pulu sıraları (h0 üstten h1 alta)"""
        for i in range(sat):
            v=i/max(1,sat-1);h=h0+(h1-h0)*v;am=(a0+a1)/2;ge=(a1-a0)*(1-dar*v);k=sut-(i%2)
            for j in range(k):
                a=am+ge*((j+.5)/k-.5)*(k/sut);q=F(h,a,off+kat*.2);n=nor(F,h,a);d=unit(F(h+(h1-h0)*.05,a,off)-F(h,a,off));en=ge/sut*float(F.r(np.array(h),np.array(a)))*(np.sin(h) if isinstance(F,Kure) else 1)
                s.yaprak(q,d,n,abs(en)*uz*.62,abs(en)*.56,w,curl=.14,r=r,mal=mal,kmal=kmal,isle=isle,nv=5,ince=True,kub=.30,sirt=.22,bas=.85,doruk=.35,uc=1.9)
    # ---- kumaş
    def panel(s,E,a0,en,y0,y1,w,off=.0,uc=.0,mal=KUMAS,astar=None,kiv=.007,sik=9.,nu=9,nv=13,serit=.0032,isle=1.,yirtik=0.,ac=.25,tohum=1,ic=True,cat=False,bos=1.,dal=0.):
        """E yüzeyinde dikey kumaş; en radyan yarı genişlik, uc: orta ucun sarkması (m), yirtik: tırtık (m), cat: kırlangıç kuyruk"""
        u=np.linspace(-1,1,nu);v=np.linspace(0,1,nv)**.95;U,V=np.meshgrid(u,v);rng=np.random.default_rng(tohum);yt=y1-uc*(np.abs(u) if cat else 1-np.abs(u))
        if yirtik:yt=yt+yirtik*np.where(np.arange(nu)%2,1,-.4)*(.5+.5*rng.random(nu))
        H=y0+(yt[None]-y0)*V;A=a0+en*U*(1+ac*V);ph=rng.random()*6;of=off*(.30+.70*yum(0,.22,V)) if isinstance(E,Etek) and s.Y.cls=='cadi' else off;P=E(H,A,of+kiv*np.sin(U*sik*en*4+ph+V*1.1)*(.2+V)+dal*np.sin(V*np.pi*1.6)*V)
        gg=.62+.38*(.5+.5*np.sin(U*sik*en*4+ph+V*1.1));sb=bos*V**1.4*np.ones_like(U);iz=isle*np.maximum(yum(.55,.95,np.abs(U)),yum(.62,.95,V));s.izgara(P,mal,w,iz,golge=gg,serbest=sb,ters=True)
        if astar is not None:Z=E(H-.010*V,A*1.0,of-.006+kiv*np.sin(U*sik*en*4+ph+V*1.1)*(.2+V)+dal*np.sin(V*np.pi*1.6)*V);s.izgara(Z,astar,w,0,golge=gg*.8,serbest=sb,ters=True)
        if serit:
            s.boru(np.concatenate([P[:-1,0],P[-1],P[-2::-1,-1]]),serit,w,KENAR,n=3,serbest=np.r_[sb[:-1,0],sb[-1],sb[-2::-1,-1]])
            if ic:
                j=1;q=np.concatenate([P[1:-2,j],P[-2,j:-j],P[-3:0:-1,-1-j]]);n=unit(q-np.stack([0*q[:,0],q[:,1],0*q[:,0]+E.o[2]],1));s.boru(q+n*.0016,serit*.45,w,KENAR,n=3,serbest=np.r_[sb[1:-2,j],sb[-2,j:-j],sb[-3:0:-1,-1-j]])
        return P
    def tup(s,F,h0,h1,off0,off1,w,mal=KUMAS,nu=14,nv=7,kiv=.0,r=0,uc=None,isle=0.,serbest=0.,sark=0.):
        """kol/bacak çevresinde kapalı kumaş ya da deri kılıf; sark: uçta aşağı sarkma"""
        a=np.linspace(-np.pi,np.pi,nu+1)[:-1];v=np.linspace(0,1,nv);V,A=np.meshgrid(v,a,indexing='ij');P=F(h0+(h1-h0)*V,A,off0+(off1-off0)*V**1.6+kiv*np.sin(A*5+V*2)*(.3+V));P=P-np.array([0,1,0])*(sark*V**2.2*(.5-.5*np.cos(2*A) if False else 1)*yum(.3,-1,(P[...,1]-P[...,1].mean(1,keepdims=True))/(P[...,1].std(1,keepdims=True)+1e-6)))[...,None]
        s.izgara(P,mal,w,isle*yum(.6,1,V),golge=.7+.3*(.5+.5*np.sin(A*5+V*2)) if kiv else None,kapali=True,serbest=serbest*V**1.5,ters=True)
        if r:s.boru(P[-1],r,w,KENAR,kapali=True,n=3,serbest=serbest)
        return P
    def yosun(s,yer,n,w,b=.018,mal=KUMAS2,tohum=3):
        """yosun: yer(rng)->(nokta, yön) çağrılır, küçük üçlü yaprak öbekleri"""
        rng=np.random.default_rng(tohum)
        for _ in range(n):
            q,d=yer(rng);x=unit(np.cross(d,rng.normal(size=3)));z=np.cross(d,x);p=[];t=[];m=5
            for i in range(m):
                a=2*np.pi*i/m+rng.random();e=x*np.cos(a)+z*np.sin(a);l=b*(.6+.8*rng.random());f=np.cross(d,e);i0=len(p);p+=[q+f*l*.32,q-f*l*.32,q+e*l*.75+d*l*(.35+.5*rng.random())+f*l*.05];t+=[[i0,i0+1,i0+2]]
            s.ekle(p,t,np.asarray(p)[:,:2]*2,mal,w,golge=.55+.45*rng.random())
    def coz(s):
        """boş parçayı atar, gölge payı 1'e yakınsa pişirmeye bırakır"""
        return s.cozul(48)
