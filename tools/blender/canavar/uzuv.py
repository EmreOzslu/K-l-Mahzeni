"""Ortak uzuvlar: el, ayak, kafatası, gövde, bacak-kol, mum, kemik, tüy."""
from boya import *
rs=np.random.default_rng
def el(A,b,yon,ol=1.,k=.02,ac=1.,parmak=4,rot=0.,uz=1.):
    """Pençeli el: alana kemikli parmaklar; tırnak ağları döner. b bilek, yon el yönü."""
    y=birim(V(*yon));u=np.cross(y,[0,1,0.]);u=birim(u if np.linalg.norm(u)>.2 else np.cross(y,[1.,0,0]));w=np.cross(u,y);c,s=np.cos(np.radians(rot)),np.sin(np.radians(rot));u,w=c*u+s*w,c*w-s*u;b=V(*b);T=[]
    A.boru([[*b,.030*ol],[*(b+y*.055*ol),.042*ol],[*(b+y*.095*ol),.038*ol]],k=k)
    for i in range(parmak):
        t=(i/(parmak-1)-.5) if parmak>1 else 0;p0=b+y*.10*ol+u*t*.075*ol;d=birim(y+u*t*.75*ac+w*.12);p1=p0+d*.060*ol*uz;p2=p1+birim(d+w*-.35)*.050*ol*uz;p3=p2+birim(d+w*-.95)*.038*ol*uz
        A.boru([[*p0,.016*ol],[*p1,.0145*ol],[*p2,.0125*ol],[*p3,.009*ol]],k=.010*ol)
        for q in(p1,p2):A.el(q,.0165*ol,k=.008*ol)
        T.append(koni(p3-birim(p3-p2)*.012*ol,p3+birim(d*.6-w*1.)*.050*ol*uz,.0085*ol,7,-w*.003+d*.006*ol))
    p0=b+y*.045*ol+u*.038*ol;d=birim(y*.55+u*.8+w*.1);p1=p0+d*.05*ol;p2=p1+birim(d+y*.7)*.042*ol;A.boru([[*p0,.018*ol],[*p1,.015*ol],[*p2,.010*ol]],k=.012*ol);T.append(koni(p2,p2+birim(d*.3+y)*.045*ol,.0085*ol,7))
    return birles(T)
def kafatasi(A,c,o=1.,rot=(0,0,0),cene=.0,k=.02,oyuk=1.):
    """Alana kafatası; diş ağı döner. Yüz -y."""
    R=don(*rot);c=V(*c);P=lambda x,y,z:c+R@(V(x,y,z)*o)
    A.el(P(0,.012,.045),V(.075,.092,.080)*o,R,k*o);A.el(P(0,-.045,-.005),V(.055,.050,.055)*o,R,k*o)
    A.el(P(.045,-.060,-.012),V(.024,.026,.016)*o,R,.02*o);A.el(P(-.045,-.060,-.012),V(.024,.026,.016)*o,R,.02*o);A.el(P(0,-.075,-.045),V(.033,.026,.024)*o,R,.02*o)
    A.boru([P(-.052,-.074,.032),P(-.02,-.092,.026),P(.02,-.092,.026),P(.052,-.074,.032)],.012*o,k=.014*o)
    for x in(-1,1):A.el(P(.029*x,-.098,.004),V(.0215,.034,.0205)*o*oyuk,R,.008*o,'-');A.el(P(.074*x,-.02,.02),V(.012,.034,.034)*o,R,.02*o,'-')
    A.el(P(.006,-.106,-.028),V(.008,.022,.016)*o,R,.004*o,'-');A.el(P(-.006,-.106,-.028),V(.008,.022,.016)*o,R,.004*o,'-')
    J=lambda x,y,z:P(x,y+cene*.02,z-cene*.055)
    A.boru([J(-.056,-.012,-.035),J(-.050,-.030,-.078),J(-.022,-.082,-.098),J(.022,-.082,-.098),J(.050,-.030,-.078),J(.056,-.012,-.035)],.0125*o,k=.012*o);T=[]
    for i in range(9):
        a=(i-4)*.0068;y=-.100+abs(i-4)**2*.0012;T.append(koni(P(a,y+.004,-.052),P(a*1.02,y-.002,-.071),.0042*o,6,uc=.0022*o));T.append(koni(J(a,y+.008,-.092),J(a,y+.004,-.073),.0040*o,6,uc=.002*o))
    return birles(T)
def mum(c,r,h,toh=0,egim=(0,0)):
    """Eriyen mum: akıntılı gövde + fitil. (mum ağı, fitil ağı, alev tepesi)"""
    g=rs(toh);F=g.uniform(0,6.28,3);z=np.array([0,.12,.3,.55,.8,.96,1.,.985,.95]);R=np.array([1.35,1.12,1.02,.98,.96,1.0,.90,.6,.02])
    m=torna(np.column_stack([R*r,z*h]),22,kes=lambda a,t:1+.10*np.sin(a*3+F[0])+.07*np.sin(a*5+F[1]+t*2)+.05*np.sin(a*8+F[2]),n=3)
    L=[m]
    for _ in range(g.integers(2,5)):
        a=g.uniform(0,6.28);l=h*g.uniform(.3,.8);d=V(np.cos(a),np.sin(a),0)*r*1.0;L.append(tup([[*(d+V(0,0,h*.985)),r*.10],[*(d*1.05+V(0,0,h*.9)),r*.15],[*(d*1.06+V(0,0,h-l)),r*.20],[*(d*1.07+V(0,0,h-l-r*.25)),r*.10]],None,7,4))
    v,f=birles(L);v=v+np.column_stack([v[:,2]*egim[0],v[:,2]*egim[1],0*v[:,2]]);t=V(*c)+V(h*egim[0],h*egim[1],h);return (v+V(*c),f),tup([[*(t-V(0,0,.01)),.0022],[*(t+V(.002,0,.012)),.0018],[*(t+V(.005,0,.022)),.0012]],None,5,3),t+V(.003,0,.02)
def alev(p,o=1.):return torna(np.array([[.0,0],[.007,.006],[.0085,.014],[.0055,.028],[.002,.042],[.0003,.052]])*o,10,p,n=3)
def kemikli(A,a,b,r,k=.015,bas=1.55):
    a,b=V(*a),V(*b);A.boru([[*a,r*bas],[*(a+(b-a)*.14),r],[*(a+(b-a)*.5),r*.82],[*(b-(b-a)*.14),r],[*b,r*bas]],k=k)
def ayak(A,b,yon=(0,-1,0),ol=1.,k=.02,parmak=5,pence=0.):
    y=birim(V(yon[0],yon[1],0));u=V(-y[1],y[0],0);b=V(*b);T=[]
    A.boru([[*b,.045*ol],[*(b+y*.03*ol+V(0,0,-.05*ol)),.046*ol],[*(b-y*.045*ol+V(0,0,-.068*ol)),.034*ol]],k=k);A.boru([[*(b+V(0,0,-.03*ol)),.044*ol],[*(b+y*.10*ol+V(0,0,-.060*ol)),.042*ol],[*(b+y*.15*ol+V(0,0,-.075*ol)),.036*ol]],k=k)
    for i in range(parmak):
        t=i/(parmak-1)-.5;p=b+y*(.155-.03*abs(t))*ol+u*t*.085*ol+V(0,0,-.080*ol);q=p+birim(y+u*t*.8)*(.055+.02*pence)*ol+V(0,0,-.006*ol);A.boru([[*p,.019*ol],[*((p+q)/2+V(0,0,.008*ol)),.016*ol],[*q,.012*ol]],k=.012*ol);T.append(koni(q-V(0,0,-.004*ol),q+birim(y+u*t*.8)*(.022+.05*pence)*ol+V(0,0,-.010*ol),.008*ol,6,V(0,0,.006*ol)))
    return birles(T)
def uzuv(A,a,b,c,r,k=.03,kas=1.,ince=.62,ay=False,ters=1):
    """Kol/bacak: a omuz-kalça, b dirsek-diz, c bilek. kas: şişkinlik."""
    a,b,c=V(*a),V(*b),V(*c);u=birim(b-a);v=birim(c-b);n=birim(np.cross(np.cross(u,v)+1e-6,u))*ters
    A.boru([[*a,r*1.05],[*(a+(b-a)*.3),r*(.80+.25*kas)],[*(a+(b-a)*.75),r*(.62+.08*kas)],[*b,r*.70]],k=k,n=3,ay=ay);A.boru([[*b,r*.70],[*(b+(c-b)*.25),r*(.60+.18*kas)],[*(b+(c-b)*.7),r*.50],[*c,r*ince*.78]],k=k*.7,n=3,ay=ay)
    A.boru([[*(a+(b-a)*.12+n*r*.35),r*.42],[*(a+(b-a)*.42+n*r*(.45+.2*kas)),r*(.40+.22*kas)],[*(a+(b-a)*.82+n*r*.25),r*.26]],k=k*.6,n=3,ay=ay);A.boru([[*(b+(c-b)*.04-n*r*.35),r*.30],[*(b+(c-b)*.30-n*r*(.35+.15*kas)),r*(.30+.18*kas)],[*(b+(c-b)*.85-n*r*.1),r*.16]],k=k*.5,n=3,ay=ay)
    A.el(b-n*r*.35,r*.42,k=k*.5,ay=ay)
def govde(A,pel,gog,boy,om,r=1.,zayif=.6,kab=9,kk=.05,on=(0,-1,0)):
    """İnsansı gövde: leğen, göğüs kafesi, omuz, köprücük, kaburga izi. om: omuz (x,y,z)."""
    P,G,B=V(*pel),V(*gog),V(*boy);x=abs(om[0]);zf=1-zayif
    A.el(P,V(.155,.105,.10)*r,k=kk);A.boru([[*P,.10*r*(.8+zf*.5)],[*((P+G)/2),.082*r*(.8+zf*.8)],[*G,.12*r]],k=kk*1.5,n=4);A.el(G,V(.175,.125,.185)*r,k=kk);A.el(G+V(0,-.02,.10)*r,V(.165,.10,.08)*r,k=kk)
    A.boru([[*G,.08*r],[*B,.062*r]],k=kk)
    A.boru([[om[0],om[1],om[2],.055*r],[x*.5,om[1]-.035*r,om[2]+.01*r,.030*r],[.02,B[1]-.06*r,B[2]-.05*r,.024*r]],k=.03,ay=True);A.el(om,V(.075,.075,.075)*r,k=kk,ay=True);A.boru([[om[0],om[1]+.02*r,om[2],.05*r],[x*.35,B[1]+.03*r,B[2]+.01*r,.045*r]],k=kk,ay=True)
    A.el(G+V(.075*r,-.095*r,.055*r),V(.085,.045,.065)*r*(.7+zf*.6),(0,0,14),.04,ay=True);A.el(G+V(.09*r,.09*r,.05*r),V(.075,.035,.11)*r,(0,12,0),.03,ay=True)
    for i in range(kab):
        t=i/(kab-1);z=G[2]+(.12-.30*t)*r;w=(.178-.055*(2*t-1)**2-.02*t)*r;d=.130*r*(1-.25*t);c=G+(P-G)*max(0,t-.4)*.5;A.boru([[c[0]+w*.55,c[1]+d*.85,z+.05*r],[c[0]+w*1.02,c[1]+d*.05,z+.015*r],[c[0]+w*.62,c[1]-d*.88,z-.03*r],[c[0]+w*.14,c[1]-d*1.04,z+(.012-.03*t)*r]],.0105*r*(.4+zayif),k=.018*r,n=4,ay=True)
    if zayif<.5:
        for i in range(3):A.el(P+(G-P)*(.32+.2*i)+V(.038*r,-.098*r,0),V(.036,.026,.034)*r,k=.022,ay=True)
def kose(L,r=.012,seg=8):return birles([tup([[*a,r],[*b,r]],None,seg,0) for a,b in L])
def cubuk(c,b,rot=(0,0,0)):
    c=V(*c);b=V(*b);v=np.array([[x,y,z] for x in(-1,1) for y in(-1,1) for z in(-1,1)],float)*b;return v@(don(*rot).T if np.ndim(rot)==1 else np.asarray(rot).T)+c,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
def kemik(a,b,r,seg=10):
    """Uzun kemik ağı: iki ucu boğumlu."""
    a,b=V(*a),V(*b);d=birim(b-a);L=np.linalg.norm(b-a);u=birim(np.cross(d,[0,1,.1]));M=[tup([[*a,r*1.2],[*(a+d*L*.10),r*1.15],[*(a+d*L*.22),r*.8],[*(a+d*L*.5),r*.66],[*(b-d*L*.22),r*.8],[*(b-d*L*.10),r*1.15],[*b,r*1.2]],None,seg,4)]
    for p in(a,b):
        for s in(-1,1):M.append(kure(p+u*s*r*.75,r*.95))
    return birles(M)
def kure(c,r,seg=16,rot=(0,0,0)):
    t=np.linspace(0,np.pi,seg//2+1);r=np.broadcast_to(r,3);v,f=torna(np.column_stack([np.maximum(np.sin(t),1e-3),-np.cos(t)]),seg);return (v*r)@don(*rot).T+V(*c),f
def tuy(p,yon,nor,L,w,kiv=.25,nu=7,toh=0):
    """Tek tüy: orta damarlı, ucu sivri, geriye kıvrık."""
    p=V(*p);d=birim(V(*yon));n=birim(V(*nor)-d*(V(*nor)@d));u=np.cross(d,n);v=[];f=[]
    for i in range(nu):
        t=i/(nu-1);W=w*np.sin(np.pi*min(1,t*.86+.12))**.7*(1-.15*(i%2));c=p+d*L*t+n*(-kiv*L*t*t+.012*np.sin(t*3));v+=[c-u*W-n*W*.35,c+n*W*.10,c+u*W-n*W*.35]
        if i:k=3*i;f+=[(k-3,k-2,k+1,k),(k-2,k-1,k+2,k+1)]
    return np.array(v),f
def midye(P,n,o,seed=0,ol=1.):
    """Kaya midyesi kümesi: yüzey noktalarına küçük kraterler."""
    g=rs(seed);L=[]
    for p,d in zip(P,n):
        d=birim(d);u=birim(np.cross(d,[.3,1,.2]));w=np.cross(d,u);h=o*g.uniform(.6,1.5)*ol;m=torna(np.array([[1.,-.25],[.92,.25],[.62,.85],[.5,.92],[.42,.80],[.30,.35],[.0,.3]])*h,12,kes=lambda a,t:1+.13*np.sin(a*6));L.append((m[0]@np.column_stack([u,w,d]).T+p,m[1]))
    return birles(L)
def yuzeyden(m,n,seed=0,kos=None):
    """SDF ağından rastgele nokta + normal. m=(v,f)."""
    v,f=m;g=rs(seed);c=v[f].mean(1);N=birim(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]));mm=v.mean(0)
    if np.einsum('ij,ij->i',v[f[:,0]],np.cross(v[f[:,1]],v[f[:,2]])).sum()<0:N=-N
    k=np.flatnonzero(kos(c,N)) if kos else np.arange(len(c));k=g.choice(k,n,replace=len(k)<n);return c[k],N[k]
