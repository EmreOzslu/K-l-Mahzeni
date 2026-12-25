"""Boss yontu araçları: sık örgülü kumaş, süs, zincir, perçin, anahtar, kurukafa çoğaltma. Temel takım ../canavar içinde."""
import sys,pathlib
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent.parent/'canavar'))
import bpy
from uzuv import *
import boya
PI=np.pi
def cogalt(m,yer,yon=None,olc=1.,ust=(0,0,1)):
    """Aynı ağı çok yere koyar. yon: her birinin +z'si (n,3) ya da (n,3,3) matris."""
    v,f=np.asarray(m[0],float),m[1];P=np.atleast_2d(yer).astype(float);n=len(P);o=np.broadcast_to(np.asarray(olc,float).reshape(-1,1) if np.ndim(olc) else np.full((n,1),olc),(n,1))
    if yon is None:M=np.broadcast_to(np.eye(3),(n,3,3))
    elif np.ndim(yon)==3:M=np.asarray(yon)
    else:
        z=birim(np.broadcast_to(np.atleast_2d(yon),(n,3)));u=np.cross(np.broadcast_to(V(*ust),(n,3)),z);k=np.linalg.norm(u,axis=1)<.05;u[k]=np.cross([1.,.1,0],z[k]);u=birim(u);M=np.stack([u,np.cross(z,u),z],-1)
    W=np.einsum('nij,vj->nvi',M,v)*o[:,None]+P[:,None];nv=len(v);L=[tuple(int(i)+k*nv for i in q) for k in range(n) for q in f];return W.reshape(-1,3),L
def mat3(y,z):
    """y ve z eksenlerinden dik matris (x=y×z)."""
    z=birim(V(*z));y=birim(V(*y)-z*(V(*y)@z));return np.column_stack([np.cross(y,z),y,z])
def koy(m,p=(0,0,0),R=None,o=1.):v=np.asarray(m[0],float)*o;return (v@(np.eye(3) if R is None else np.asarray(R)).T+V(*p),m[1])
def egik(m,fn):return (fn(np.asarray(m[0],float)),m[1])
def ag2(P,nu,nv,sil=None):
    """(nu,nv,3) ızgara → ağ. sil: (nu-1,nv-1) maske."""
    i,j=np.meshgrid(np.arange(nu-1),np.arange(nv-1),indexing='ij');k=np.ones(i.shape,bool) if sil is None else ~sil;i,j=i[k],j[k];F=np.stack([i*nv+j,(i+1)*nv+j,(i+1)*nv+j+1,i*nv+j+1],-1);return P.reshape(-1,3),[tuple(q) for q in F.tolist()]
def kenar(u,toh,taban=.82,oy=.18,sik=14):
    """Yırtık etek ucu: basamaksız, sivri dilli kenar."""
    a=gur(np.stack([u*sik,0*u+toh,0*u],-1),1,4)*1.3;b=np.abs(((u*sik*2.3+gur(np.stack([u*9,0*u+toh+5,0*u],-1),1,2))%1)*2-1);return np.clip(taban+oy*(a*.8+(b-.5)*.75),.15,1.25)
def kumas(fn,nu,nv,toh=0,taban=.86,oy=.16,sik=14,delik=0.,burus=.010,ince=70):
    """fn(u,v)->(..,3). Ucu yırtık, ince kırışıklı kumaş."""
    u,v=np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv),indexing='ij');w=v*kenar(u,toh,taban,oy,sik) if oy else v;P=np.asarray(fn(u,w),float);du=np.gradient(P,axis=0);dv=np.gradient(P,axis=1);N=birim(np.cross(du,dv))
    k=gur(P*V(1,1,.45),13,4)*burus+(1-2*np.abs(gur(P*V(1,1,.3),34,3)))*burus*.35;P=P+N*k[...,None];s=None
    if delik:g=gur(np.stack([u*sik*.8,w*8,0*u+toh],-1),1,3)[:-1,:-1];s=(g>1-delik)&(w[:-1,:-1]>.35)
    return ag2(P,nu,nv,s)
def cuppe(C,r0,r1,z0,z1,kat=16,gen=.13,a0=0,a1=360,toh=0,on=1.,us=1.3,nu=620,nv=170,yay=None,**k):
    """Belden sarkan ağır kumaş; iki ölçekli kat, aşağıda derinleşir."""
    F=rs(toh).uniform(0,6.28,5)
    def fn(u,v):
        a=np.radians(a0+(a1-a0)*u);R=r0+(r1-r0)*np.maximum(v,0)**us;s=np.sin(a*kat+F[0]+1.7*np.sin(a*3+F[1])+v*.8);q=np.sign(s)*np.abs(s)**.75*.62+np.sin(a*kat*2.1+F[2]+v*2)*.22+np.sin(a*kat*.47+F[3])*.4;R=R*(1+gen*q*np.minimum(1,v*1.7+.10));z=z0+(z1-z0)*v
        P=np.stack([C[0]+np.cos(a)*R,C[1]+np.sin(a)*R*on,z],-1);return yay(P,u,v) if yay else P
    return kumas(fn,nu,nv,toh,**k)
def bant(P,en,yon,toh=0,nu=40,nv=220,dalga=.03,**k):
    """Yol boyunca bez/kayış."""
    Q=egri(P,12);n=len(Q);E=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(np.atleast_1d(en))),np.atleast_1d(en)) if np.ndim(en) else np.full(n,en);Y=np.broadcast_to(np.asarray(yon,float),(n,3)) if np.ndim(yon)==1 else egri(yon,12)[:n];T=birim(np.gradient(Q,axis=0));Y=birim(Y-T*np.sum(Y*T,1)[:,None]);N=np.cross(T,Y)
    def al(A,i):a=np.floor(i).astype(int).clip(0,n-2);f=(i-a)[...,None];return A[a]*(1-f)+A[a+1]*f
    def fn(u,v):
        i=np.clip(v,0,1)*(n-1);x=(u-.5)*2;w=al(E[:,None],i)[...,0];return al(Q,i)+al(Y,i)*(x*w)[...,None]+al(N,i)*(dalga*np.sin(x*4.4+toh+v*6)*(.25+v))[...,None]
    return kumas(fn,nu,nv,toh,**k)
def percin(P,N,r=.02):
    m=torna([(r*1.25,-.3*r),(r*1.25,.12*r),(r,.18*r),(r*.92,.5*r),(r*.55,.82*r),(.0005,.92*r)],12);return cogalt(m,P,N)
def yol_boyu(P,adim):
    """Yolu eşit aralıkla böler → noktalar, teğetler."""
    P=np.asarray(P,float);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];s=np.linspace(0,d[-1],max(2,int(d[-1]/adim)+1));Q=np.stack([np.interp(s,d,P[:,k]) for k in range(3)],-1);return Q,birim(np.gradient(Q,axis=0))
def agir_zincir(P,R=.05,r=.016,n=10):
    """Dövme kalın zincir (oval halka, sık kesit)."""
    Q=egri(P,n*4);q,T=yol_boyu(Q,R*2.45);a=np.linspace(0,2*PI,28,endpoint=False);h=tup(np.column_stack([np.cos(a)*R*.72,0*a,np.sin(a)*R*.72+np.sign(np.sin(a))*R*.62,np.full(28,r)]),None,10,0,uc=False);h[1].extend([(27*10+j,27*10+(j+1)%10,(j+1)%10,j) for j in range(10)]);M=[]
    for i,t in enumerate(T):
        u=np.cross(t,[0,1.,.2]);u=birim(u if np.linalg.norm(u)>.1 else np.cross(t,[1.,0,0]));w=np.cross(t,u);u,w=(u,w) if i%2 else (w,-u);M.append(np.column_stack([u,w,t]))
    return cogalt(h,q,np.array(M))
def halat(P,r,n=10,kat=3,bur=26,seg=20):return tup(np.column_stack([np.asarray(P,float)[:,:3],np.full(len(P),r)]) if np.asarray(P).shape[1]==3 else P,None,seg,n,lambda a,t:1+.20*np.sin(a*kat+t*bur*2*PI))
_KK={}
def kurukafa(h=.0065,cene=.4):
    """Bir kez yontulan tek kurukafa (boy ~.22 m); çoğaltmak için."""
    k=(h,cene)
    if k not in _KK:
        A=Alan((-.13,-.17,-.17),(.13,.15,.18),h);T=kafatasi(A,(0,0,0),1.,(0,0,0),cene);v,f=A.ag(.0012,.0016,20);_KK[k]=birles([(v,[tuple(q) for q in f]),T])
    return _KK[k]
def anahtar(boy=1.,tip=0,seg=12):
    """Süslü anahtar: diş +z ucunda, halka aşağıda. Boy metre."""
    L=[torna([(.030,0),(.032,.02),(.050,.03),(.052,.05),(.034,.06),(.026,.09),(.024,.40),(.027,.62),(.038,.64),(.038,.66),(.026,.68),(.024,.96),(.030,.97),(.030,1.),(.012,1.02),(.0005,1.02)],seg*2,n=3)]
    d=[[(.0,.80,.15,.055),(.10,.86,.05,.075),(.13,.76,.06,.03)],[(.0,.78,.19,.028),(.0,.88,.19,.028),(.15,.83,.034,.075),(.07,.83,.02,.05)],[(.0,.76,.12,.03),(.0,.85,.17,.03),(.0,.94,.10,.022),(.12,.80,.03,.07)]][tip%3]
    for x,z,w,h in d:L.append(cubuk((x+w/2+.01,0,z),(w/2,.016,h/2)))
    if tip%3==0:   # yonca halka
        for a in(90,210,330):L.append(halka((np.cos(np.radians(a))*.095,0,-.135+np.sin(np.radians(a))*.095),.088,.024,(90,0,0),40,12))
    elif tip%3==1:   # gül pencere halka
        L+=[halka((0,0,-.15),.17,.026,(90,0,0),56,12),halka((0,0,-.15),.055,.015,(90,0,0),28,10)]+[tup([[np.cos(a)*.055,0,-.15+np.sin(a)*.055,.011],[np.cos(a+.25)*.11,0,-.15+np.sin(a+.25)*.11,.014],[np.cos(a)*.165,0,-.15+np.sin(a)*.165,.012]],None,8,5) for a in np.arange(8)*PI/4]
    else:   # sivri kemerli halka
        for s in(-1,1):L.append(tup([[0,0,0,.022],[s*.14,0,-.08,.026],[s*.15,0,-.20,.026],[0,0,-.36,.018]],None,12,8))
        L+=[halka((0,0,-.16),.05,.014,(90,0,0),28,10),koni((0,0,-.34),(0,0,-.46),.022,8)]
    v,f=birles(L);return v*boy,f
def lamba_isik(Y,p,renk,g,r=.06):Y.isikla(p,renk,g,r)
class Boss(Yaratik):
    """Yaratik + hızlı ağ aktarımı (milyonluk ağlar)."""
    def ekle(s,m,mal,grup,yumus=True,kal=0.,alt=0,pah=0.,duz=False):
        v,f=m;v=np.asarray(v,np.float32);me=bpy.data.meshes.new('m')
        if isinstance(f,np.ndarray):
            a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]]
            if np.einsum('ij,ij->i',a-v.mean(0),np.cross(b-a,c-a)).sum()<0:f=f[:,::-1]
            ln=np.full(len(f),f.shape[1],np.int32);fl=f.astype(np.int32).ravel()
        else:ln=np.fromiter(map(len,f),np.int32,len(f));fl=np.fromiter((i for q in f for i in q),np.int32,int(ln.sum()))
        me.vertices.add(len(v));me.vertices.foreach_set('co',v.ravel());me.loops.add(len(fl));me.loops.foreach_set('vertex_index',fl);me.polygons.add(len(ln));me.polygons.foreach_set('loop_start',np.r_[0,np.cumsum(ln)[:-1]].astype(np.int32));me.update(calc_edges=True);me.validate();me.polygons.foreach_set('use_smooth',np.full(len(me.polygons),bool(yumus)));o=bpy.data.objects.new(grup,me);bpy.context.scene.collection.objects.link(o);me.materials.append(mal)
        if not isinstance(f,np.ndarray):
            import bmesh
            b=bmesh.new();b.from_mesh(me);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free()
        if grup not in s.gr:s.gr.append(grup)
        if kal:x=o.modifiers.new('k','SOLIDIFY');x.thickness=kal;x.offset=0
        if pah:x=o.modifiers.new('b','BEVEL');x.width=pah;x.segments=2;x.limit_method='ANGLE'
        if alt:x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=alt
        o.pass_index=1;s.L.append(o);return o
def adele(A,a,b,c,r,k=.04,ters=1,ay=False,lif=0):
    """uzuv + tendonlar: bilek ve dirsekte ip gibi kaslar."""
    uzuv(A,a,b,c,r,k=k,kas=1.,ters=ters,ay=ay);a,b,c=V(*a),V(*b),V(*c);g=rs(int(abs(a[0]*999)+abs(c[2]*77)))
    for p,q in((a,b),(b,c)):
        d=birim(q-p);u=birim(np.cross(d,[.3,1,.2]));w=np.cross(d,u);ra=r*(1. if p is a else .75)
        for i in range(7):t=i*2*PI/7+g.uniform(-.2,.2);n=u*np.cos(t)+w*np.sin(t);A.boru([[*(p+(q-p)*.10+n*ra*.72),r*.10],[*(p+(q-p)*.45+n*ra*(.92+.1*g.random())),r*.17],[*(p+(q-p)*.92+n*ra*.42),r*.07]],k=r*.13,n=5,ay=ay)
def cizik(v,n,s=1.,g=.004):
    """Eskimiş yüzey: çukur, çizik, vuruk."""
    a=gur(v,9*s,4);b=gur(v*V(1,1,.25),40*s,3);return g*(np.minimum(a,0)*1.6+.35*b)-g*2.2*(gur(v,3.1*s,3)>.42)*.5
def kavra(A,C,eks,bil,ol=1.,rs_=.03,k=.012):
    """Sapı saran yumruk. C sapın ortası, eks sap yönü, bil bilek. Tırnak ağı döner."""
    C,b=V(*C),V(*bil);e=birim(V(*eks));d=C-b;d=birim(d-e*(d@e));s=np.cross(e,d);R=rs_+.017*ol;T=[];av=C-d*(rs_+.034*ol)
    A.el(av,V(.030,.052,.056)*ol,np.column_stack([d,s,e]),k=.03*ol);A.boru([[*b,.034*ol],[*(b+(av-b)*.55),.040*ol],[*av,.045*ol]],k=.03*ol)
    for i in range(4):
        h=(i-1.5)*.031*ol;r=(.0165-.0014*abs(i-1.2))*ol;P=[]
        for j,f in enumerate((205,160,115,60,10,-35)):t=np.radians(f);P.append([*(C+e*(h*(1-.03*j))+(d*-np.cos(np.pi-t)*1.+s*np.sin(t))*(R+.004*ol*(j%2))),r*(1-.055*j)])
        A.boru(P,k=.007*ol,n=4)
        for q in(P[1],P[3]):A.el(q[:3],r*1.18,k=.007*ol)
        a,c=V(*P[-1][:3]),V(*P[-2][:3]);u=birim(a-c);T.append(koni(a-u*.006*ol,a+u*.030*ol,r*.62,10,-d*.002))
    P=[]
    for j,f in enumerate((-160,-120,-75,-30)):t=np.radians(f);P.append([*(C+e*(.050-.012*j)*ol+(d*np.cos(t)+s*np.sin(t))*(R+.006*ol)),.019*ol*(1-.08*j)])
    A.boru(P,k=.010*ol,n=4);a,c=V(*P[-1][:3]),V(*P[-2][:3]);u=birim(a-c);T.append(koni(a-u*.006*ol,a+u*.030*ol,.011*ol,10));return birles(T)
def cer(d,yan=(1,0,0)):
    """z'si d olan dik matris."""
    z=birim(V(*d));x=V(*yan)-z*(V(*yan)@z);x=birim(x);return np.column_stack([x,np.cross(z,x),z])
def oyma(u,w,k=1.):
    """0..1 kabartma süs: kıvrık dal örgüsü."""
    a=np.sin(u*k+1.3*np.sin(w*k*.9));b=np.sin(w*k*1.1+1.5*np.sin(u*k*.8));c=1-np.abs(np.abs(a+b)-.55)/.22;return np.clip(c,0,1)**.7
def levha(prof,ac=100,seg=140,kal=.012,sus=.0,n=8,sk=26.,kes=None):
    """Döner levha (omuzluk katı, dizlik…): sırt dikişi, kenar silmesi ve oyma süs. prof (r,z)."""
    v,f=torna(prof,seg,a0=-ac-90,a1=ac-90,n=n,kes=kes)
    if sus:
        a=np.arctan2(v[:,1],v[:,0]);r=np.hypot(v[:,0],v[:,1]);z=v[:,2];m=len(v)//seg;t=np.repeat(np.linspace(0,1,m),seg);o=oyma(a*r.max()*sk*.9,z*sk+3)*np.clip(np.minimum(t-.12,.86-t)*14,0,1);g=1+sus*o/np.maximum(r,.02);v=v*np.stack([g,g,1+0*g],-1)
    L=[(v,f)];m=len(v)//seg
    return v,f,m
def omuzluk(yer,yan,r=.2,kat=4,ters=1,sus=.004,diken=0,yay=1.,ac=112):
    """Katlı omuzluk: (levha, silme, perçin). yan: dışarı-aşağı yönü."""
    yer=V(*yer);d=birim(V(*yan));G,S,B=[],[],[]
    for k in range(kat):
        o=1-.085*k;M=cer(birim(d+V(0,0,-.34*k)),(0,1,0));p=yer+V(d[0]*.20*k,d[1]*.1*k,-.24*k)*r*yay;v,f,m=levha([(.03*r,.62*r),(.42*r,.56*r),(.80*r,.33*r),(1.0*r,.02*r),(1.06*r,-.20*r)] if k==0 else [(.80*r,.36*r),(.97*r,.14*r),(1.06*r,-.10*r),(1.10*r,-.22*r)],180 if k==0 else ac,200,sus=sus,n=10)
        v=v*o;w=v@M.T+p;G.append((w,f));R=w.reshape(m,-1,3);kn=R[-1];kn=np.vstack([kn,kn[:1]]) if k==0 else kn;S.append(tup(np.column_stack([kn,np.full(len(kn),.036*r)]),None,10,0));q,_=yol_boyu(R[-5 if m>5 else -2],.20*r);n=birim(q-p-M[:,2]*0);B.append(percin(q,n,.040*r))
    if diken:
        M=cer(d,(0,1,0));g=rs(int(r*1000));
        for i in range(diken):a=i*2*PI/diken+.3;c=np.cos(a)*M[:,0]+np.sin(a)*M[:,1];p=yer+c*r*.52+d*r*.50;S.append(koni(p-d*r*.1,p+birim(d+c*.55+V(0,0,.5))*r*g.uniform(.55,.95),.075*r,14,V(0,0,-.05*r)))
        S.append(koni(yer+d*r*.55,yer+birim(d+V(0,0,.55))*r*1.75,.11*r,16,V(0,0,-.10*r)))
    return birles(G),birles(S),birles(B)
def boru_zirh(a,b,ra,rb,bom=.08,sus=.003,kat=1,yan=(1,0,0)):
    """Kolluk / baldırlık: iki ucu silmeli, oymalı kovan. (levha, silme, perçin)"""
    a,b=V(*a),V(*b);d=b-a;L=np.linalg.norm(d);M=cer(d,yan);z=np.linspace(0,1,7);r=ra+(rb-ra)*z+bom*max(ra,rb)*np.sin(z*PI);v,f,m=levha(np.column_stack([r,z*L]),180,180,sus=sus,n=9,sk=30);T=lambda q:q@M.T+a;S=[];B=[]
    for t,k in((0,1.),(.10,.6),(.90,.6),(1.,1.)):q=np.interp(t,z,r);h=halka((0,0,t*L),q,.10*max(ra,rb)*k,(0,0,0),64,10);S.append((T(h[0]),h[1]))
    for t in(.05,.95):q=np.interp(t,z,r);w=np.arange(14)*2*PI/14;c=np.column_stack([np.cos(w)*q,np.sin(w)*q,0*w+t*L]);B.append(percin(T(c),np.column_stack([np.cos(w),np.sin(w),0*w])@M.T,.055*max(ra,rb)))
    return (T(v),f),birles(S),birles(B)
def zirhla(Y,L,m1,m2,m3,gr):
    """(levha, silme, perçin) üçlülerini malzemeleriyle ekler."""
    Y.ekle(birles([a[0] for a in L]),m1,gr,kal=.012);Y.ekle(birles([a[1] for a in L]),m2,gr);Y.ekle(birles([a[2] for a in L]),m3,gr)
def ay3(m,s):return ayna(m) if s<0 else m
def et_yuzu(sik=1.,g=.004):
    """Yaşlı deri: kırışık + gözenek + damar kabartısı."""
    def f(v,n):r=1-2*np.abs(gur(v*V(1,1,1.6),16*sik,3));p=gur(v,95*sik,2);d=np.clip(1-np.abs(gur(v,7*sik,2))*9,0,1);return g*(.55*r+.28*p+.5*d*(gur(v,2.2*sik,2)>.0))
    return f
def yuzu(A,c,o=1.,rot=(0,0,0),kapali=True,k=1.,uzun=1.,agiz=0.):
    """İnsan yüzü (boy ~.24·o). -y'ye bakar. Göz konumlarını döner."""
    R=don(*rot) if np.ndim(rot)==1 else rot;c=V(*c);P=lambda x,y,z:c+R@(V(x,y,z*uzun)*o);B=lambda L,kk,op='+':A.boru([[*P(*q[:3]),q[3]*o] for q in L],k=kk*o,n=4,op=op);E=lambda p,r,kk,op='+':A.el(P(*p),V(*np.broadcast_to(r,3))*o,R,kk*o,op)
    E((0,.015,.045),(.073,.092,.080),.03);E((0,-.028,-.018),(.057,.058,.080),.03);B([(-.057,-.004,-.028,.013),(-.047,-.030,-.074,.013),(-.015,-.071,-.102,.014),(.015,-.071,-.102,.014),(.047,-.030,-.074,.013),(.057,-.004,-.028,.013)],.022);E((0,-.079,-.102),(.017,.013,.013),.012)
    for x in(-1,1):
        E((.040*x,-.062,-.014),(.021,.018,.014),.028);E((.0305*x,-.101,.012),(.0205,.0165,.0125),.012,'-');E((.0305*x,-.0775,.0105),(.0158,.0145,.0122),.0025);B([(.010*x,-.089,.028,.0045),(.026*x,-.090,.0335,.0050),(.047*x,-.074,.028,.0035)],.010)
        if kapali:B([(.0165*x,-.0905,.0065,.0012),(.0305*x,-.0935,.0035,.0014),(.0455*x,-.0855,.0065,.0012)],.002,'-');B([(.0165*x,-.090,.0085,.0016),(.0305*x,-.0935,.0060,.0021),(.0455*x,-.0850,.0085,.0016)],.002)
        else:B([(.0150*x,-.089,.0115,.0016),(.0305*x,-.0930,.0180,.0022),(.0465*x,-.0840,.0125,.0016)],.002);B([(.0150*x,-.089,.0085,.0012),(.0305*x,-.0910,.0030,.0016),(.0465*x,-.0835,.0085,.0012)],.002)
        E((.0085*x,-.100,-.0195),(.0065,.0085,.0060),.006);E((.074*x,.010,.0),(.008,.017,.028),.006)
    B([(0,-.0865,.029,.0060),(0,-.0975,.010,.0062),(0,-.1085,-.0125,.0085)],.010)
    for x in(-1,1):E((.0052*x,-.1065,-.0245),(.0030,.0050,.0032),.003,'-')
    q=agiz*.012;B([(-.0235,-.0850,-.0510,.0026),(-.0085,-.0965,-.0470,.0048),(0,-.0970,-.0485,.0042),(.0085,-.0965,-.0470,.0048),(.0235,-.0850,-.0510,.0026)],.005);B([(-.0220,-.0845,-.0530-q,.0026),(-.0080,-.0950,-.0580-q,.0058),(.0080,-.0950,-.0580-q,.0058),(.0220,-.0845,-.0530-q,.0026)],.005);B([(-.0225,-.089,-.0520-q*.5,.0012+agiz*.003),(0,-.102,-.0528-q*.5,.0016+agiz*.0065),(.0225,-.089,-.0520-q*.5,.0012+agiz*.003)],.002,'-')
    return [P(.0305*x,-.0775,.0105) for x in(-1,1)]
def saydam(m,a):
    """Malzemeyi yarı saydam tüle çevirir."""
    b=m.node_tree.nodes['Principled BSDF'];b.inputs['Alpha'].default_value=a;return m
def cicek(o=1.,yap=6,toh=0):
    """Kurumuş zambak: kıvrık yapraklar + ercikler."""
    g=rs(toh);L=[]
    for i in range(yap):
        a=i*2*PI/yap+.2*(i%2);M=don(0,0,np.degrees(a));w=.030 if i%2 else .022;c=g.uniform(.85,1.2)
        fn=lambda u,v:np.stack([.008+v*.10*c-.02*np.maximum(v-.7,0)*3,(u-.5)*2*w*np.sin(np.pi*np.minimum(1,v*.9+.08))**.8,.085*np.sin(v*1.9)*1.-.05*np.maximum(v-.55,0)**1.*2*c-.012*np.abs(u-.5)*2],-1);v,f=yuz(fn,9,16);L.append((v@M.T*o,f))
    L+=[tup([[0,0,0,.004*o],[np.cos(i)*.016*o,np.sin(i)*.016*o,.05*o,.0015*o],[np.cos(i)*.03*o,np.sin(i)*.03*o,.085*o,.003*o]],None,6,3) for i in range(6)];return birles(L)
def sac_demet(kok,uc,n,r=.006,toh=0,dal=.05,orta=None,kal=5):
    """Saç: kökten uca çok telli demet. kok/uc: (2,3) aralık."""
    g=rs(toh);L=[]
    for i in range(n):
        t=g.random(3);a=V(*kok[0])+(V(*kok[1])-V(*kok[0]))*t;b=V(*uc[0])+(V(*uc[1])-V(*uc[0]))*(t*.7+g.random(3)*.3);m=(a+b)/2+(V(*orta) if orta is not None else 0)+g.normal(size=3)*dal*.4;f=g.uniform(0,6);P=egri([a,a+(m-a)*.5+g.normal(size=3)*dal*.2,m,b],7);s=np.linspace(0,1,len(P));P=P+np.stack([np.sin(s*9+f),np.cos(s*7+f),0*s],-1)*(dal*.25*s)[:,None];L.append(tup(np.column_stack([P,r*(1.05-s)**.6*g.uniform(.6,1.3)]),None,kal,0))
    return birles(L)
def orgu(P,r,kol=4,bur=3.,toh=0,seg=9,ince=.55,n=10):
    """Burulmuş dal örgüsü: yol boyunca sarılan kollar. P: (x,y,z,k)."""
    Q=egri(P,n);T,U,W=cerceve(Q[:,:3]);t=np.linspace(0,1,len(Q));g=rs(toh);L=[]
    for i in range(kol):
        a=i*2*PI/kol+t*bur*2*PI+.5*np.sin(t*9+g.uniform(0,6));R=Q[:,3]*r*(.55+.12*np.sin(t*14+i));p=Q[:,:3]+(U*np.cos(a)[:,None]+W*np.sin(a)[:,None])*R[:,None];f=g.uniform(0,6);L.append(tup(np.column_stack([p,Q[:,3]*r*ince*g.uniform(.8,1.15)]),None,seg,0,lambda a_,t_:1+.12*np.sin(a_*3+t_*50+f)+.06*np.sin(a_*5-t_*90)))
    return birles(L)
def diken_yol(P,r,n,toh=0,boy=2.2,geri=.35,kal=.32,t0=.05):
    """Yol çevresinde kıvrık dikenler. P: (x,y,z,k)."""
    Q=egri(P,10);T,U,W=cerceve(Q[:,:3]);g=rs(toh);c=koni((0,0,-.25),(.0,.0,1.),kal,10,(-.16,0,0));p,M,o=[],[],[]
    for _ in range(n):
        i=int((t0+(1-t0)*g.random())*(len(Q)-1));a=g.uniform(0,2*PI);d=birim(U[i]*np.cos(a)+W[i]*np.sin(a)-T[i]*geri*g.uniform(-.6,1.4));p.append(Q[i,:3]+birim(U[i]*np.cos(a)+W[i]*np.sin(a))*Q[i,3]*r*.9);M.append(cer(d,T[i]));o.append(Q[i,3]*r*boy*g.uniform(.5,1.35))
    return cogalt(c,np.array(p),np.array(M),np.array(o))
def gul(n=30,ac=1.,nu=18,nv=16,toh=0):
    """Katmerli gül, yarıçap ~1, +z'ye açılır."""
    g=rs(toh);L=[]
    for i in range(n):
        t=(i+.5)/n;a=np.degrees(i*2.39996);M=don(0,0,a);R=.10+.80*t**.8;h=.80-.34*t;w=.30+.62*t;eg=ac*(.10+1.05*t**1.6);f=g.uniform(0,6)
        def fn(u,v):
            x=(u-.5)*2;e=1-np.abs(x)**2.6*.45;v=v*e;b=eg*v**1.5;r=R*(.35+.65*np.sin(np.minimum(v*1.4,1)*PI/2))+b*.42;th=x*w/(R*.55+.35)*np.sin(np.minimum(1,v*1.6+.22)*PI/2)*.95;z=h*v*(1-.28*b)-.16*np.maximum(v-.78,0)*eg*3+.030*np.sin(x*7+f)*v;return np.stack([np.cos(th)*r,np.sin(th)*r,z-.25*t],-1)
        v,q=yuz(fn,nu,nv);L.append((v@M.T,q))
    return birles(L)
def yaprak(nu=9,nv=14):
    """Tırtıklı yaprak, boy 1, +x yönünde; z normal."""
    fn=lambda u,v:np.stack([v,(u-.5)*2*(.30*np.sin(np.pi*v**.8)**.9*(1+.13*(np.abs((v*9)%1-.5)*2-.5)))*1.,.16*np.abs(u-.5)*2*.6*np.sin(v*3)-.26*v*v+.02*np.sin(v*30)*np.abs(u-.5)],-1);return yuz(fn,nu,nv*2)
def pul(kalin=.10):
    """Sivri uçlu, sırtlı pul. Boy 1, +x yönünde yatar; z normal."""
    fn=lambda u,v:(lambda x,w:np.stack([v,x*w,.05+kalin*(1-np.abs(x))**1.2*(1-v*.55)+.16*v-.10*v**3-.02*np.abs(x)],-1))((u-.5)*2,.42*np.sin(np.clip(v*.80+.22,0,1)*np.pi)**.62*(1-.0*v));return yuz(fn,9,9)
def dose(m,n,toh,yon,boy,kos=None,ay=.72,ek=None,egim=.0):
    """SDF ağına pul döşer: birbirine çok yakın düşenler elenir. yon(p)->akış yönü, boy(p)->pul boyu. (nokta, çerçeve, boy)"""
    from scipy.spatial import cKDTree
    p,N=yuzeyden(m,n,toh,kos);b=boy(p)*np.ones(len(p));k=np.ones(len(p),bool);T=cKDTree(p);sec=np.zeros(len(p),bool);yas=np.zeros(len(p),bool);R=b*ay*.62
    for i in range(len(p)):
        if yas[i]:continue
        sec[i]=True;yas[T.query_ball_point(p[i],R[i])]=True
    p,N,b=p[sec],N[sec],b[sec];d=np.broadcast_to(yon(p),p.shape);d=birim(d-N*np.sum(d*N,1)[:,None]+N*egim);z=birim(N-d*np.sum(N*d,1)[:,None]);return p,np.stack([d,np.cross(z,d),z],-1),b
def zar(F1,F2,toh=0,nu=90,nv=150,cukur=.20,sark=.10,delik=.06,bas=0.,yirt=.0):
    """İki parmak arasında gergin kanat zarı; ucu içbükey, damarlı."""
    a=np.linspace(0,1,len(F1));c=np.linspace(0,1,len(F2));al=lambda F,t,v:np.stack([np.interp(v,t,F[:,k]) for k in range(3)],-1);u,v=np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv),indexing='ij')
    s=np.sin(u*np.pi);w=bas+(1-bas)*v*(1-cukur*s**.8-yirt*np.clip(gur(np.stack([u*9,0*u+toh,0*u],-1),1,3),0,1)*2.2*s**.4);P=al(F1,a,w)*(1-u[...,None])+al(F2,c,w)*u[...,None];n=birim(np.cross(np.gradient(P,axis=0),np.gradient(P,axis=1)));P=P+n*(sark*s*np.sin(w*np.pi*.9)+.006*gur(P,9,3)+.010*np.clip(1-np.abs(np.sin(u*9+3*np.sin(w*4+toh)))*3,0,1)*s)[...,None];g=gur(np.stack([u*5,w*7,0*u+toh],-1),1,3)[:-1,:-1];return ag2(P,nu,nv,(g>1-delik*8)&(w[:-1,:-1]>.35) if delik else None)
def tuyler(nu=5,nv=22):
    """Ayrıntılı kanat tüyü: orta sap, yarık kenar. Boy 1, +x; z normal."""
    def fn(u,v):
        x=(u-.5)*2;w=.125*np.sin(np.pi*np.clip(v*.86+.10,0,1))**.45*(1-.55*np.maximum(v-.78,0)*4*.25);w=w*(1-.16*((np.abs(x)>.6)*(np.abs(((v*7.3)%1)-.5)<.10)));return np.stack([v-.05*np.abs(x)**1.5,x*w,.030*(1-np.abs(x)*3)*(np.abs(x)<.34)-.045*x*x-.10*v*v],-1)
    return yuz(fn,nu*2+1,nv)
def kanat_tuy(kemik,yon,n,boy,toh=0,kat=0.,yay=.25,nor=(0,-1,0)):
    """Kemik boyunca tüy sırası. yon(t)->tüy yönü, boy(t)->uzunluk."""
    Q=egri(kemik,14)[:,:3];g=rs(toh);t=np.linspace(0,1,n);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];d/=d[-1];P,M,o=[],[],[]
    for i,a in enumerate(t):
        p=np.array([np.interp(a,d,Q[:,k]) for k in range(3)]);u=birim(V(*yon(a))+g.normal(size=3)*.035);z=V(*nor);z=birim(z-u*(z@u));y=np.cross(z,u);r=g.normal()*.10;y,z=y*np.cos(r)+z*np.sin(r),z*np.cos(r)-y*np.sin(r);P.append(p+V(*nor)*(kat+.004*(i%2)));M.append(np.column_stack([u,y,z]));o.append(boy(a)*g.uniform(.93,1.06))
    return np.array(P),np.array(M),np.array(o)
def kilic(boy=1.,en=.05,kal=.010,kab=.24,kol=.22,sus=1,tip=0):
    """Kılıç: ucu -z, kabza yukarı. (çelik, kabza, deri) ağları; kabza dibi z=0."""
    z=np.linspace(0,1,120);w=en*(1-.32*z)*np.where(z>.90,np.maximum((1-z)/.10,.02),1)
    if tip==1:w=w*(1+.055*np.sin(z*31)*(z<.86)*(z>.12)-.10*(np.abs(((z*9)%1)-.5)<.07)*(z<.8)*(z>.2)*0)
    v=[];K=[(-1,0),(-.55,.55),(-.16,.85),(-.13,.42),(.13,.42),(.16,.85),(.55,.55),(1,0),(.55,-.55),(.16,-.85),(.13,-.42),(-.13,-.42),(-.16,-.85),(-.55,-.55)];m=len(K)
    for a,b in zip(z,w):v+=[[x*b,y*kal*(1 if a<.62 or abs(x)>.14 else 1.)*(1-.35*a)*min(1,b/en*3),-a*boy] for x,y in K]
    f=[(i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m,(i+1)*m+j) for i in range(119) for j in range(m)];S=(np.array(v),f);h=[]
    for s in(-1,1):h.append(tup([[0,0,.012,.020],[s*kab*.5,0,.0 if tip!=2 else .03,.016],[s*kab,0,-.022 if tip!=2 else .075,.013],[s*kab*1.08,0,-.045 if tip!=2 else .10,.004]],None,12,6));h.append(kure((s*kab,0,-.024 if tip!=2 else .075),.021,12))
    h+=[cubuk((0,0,.008),(en*1.05,.022,.022)),torna([(.0005,kol),(.022,kol+.006),(.036,kol+.03),(.034,kol+.052),(.018,kol+.070),(.0005,kol+.074)],22,n=3),halka((0,0,kol),.019,.006,(0,0,0),22,8)];D=halat([[0,0,.02],[0,0,kol*.5],[0,0,kol]],.0165,6,1,9,14);return S,birles(h),D
