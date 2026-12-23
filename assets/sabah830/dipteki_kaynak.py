"""Dipteki (839): mahzeni sırtında taşıyan kül devi. Özgün yontu; dış kaynak yok.
Kullanım: python3 dipteki_kaynak.py ÇIKTI_KLASÖRÜ [bas|el] [--onizle]   (bpy, numpy, scikit-image)
İşaretli uzaklık alanı -> yürüyen küpler -> Blender ile sadeleştirme -> köşe rengi (rgb = malzeme*örtülme, a = kor) -> GLB."""
import sys, numpy as np
from skimage import measure
F=np.float32
def perm(seed):
    r=np.random.RandomState(seed);return r.rand(64,64,64).astype(F)
PN={s:perm(s) for s in(1,2,3)}
def gur(P,f,s=1):
    q=P*f;i=np.floor(q).astype(np.int32);u=(q-i).astype(F);u=u*u*(3-2*u);G=PN[s];a=i&63;b=(i+1)&63
    def g(x,y,z):return G[x[...,0],y[...,1],z[...,2]]
    X,Y,Z=u[...,0],u[...,1],u[...,2]
    c0=(g(a,a,a)*(1-X)+g(b,a,a)*X)*(1-Y)+(g(a,b,a)*(1-X)+g(b,b,a)*X)*Y;c1=(g(a,a,b)*(1-X)+g(b,a,b)*X)*(1-Y)+(g(a,b,b)*(1-X)+g(b,b,b)*X)*Y
    return c0*(1-Z)+c1*Z
def fbm(P,f,o=3,s=1):
    v=0;a=.5
    for k in range(o):v=v+a*gur(P+k*7.3,f*2**k,s);a*=.5
    return v/(1-.5**o)
L=lambda p:np.sqrt((p*p).sum(-1))
A=lambda *v:np.array(v,F)
def elips(P,c,r):q=(P-A(*c))/A(*r);k=L(q);return (k-1)*min(r)*np.where(k<1,1,1)
def kap(P,a,b,r0,r1=None):
    r1=r0 if r1 is None else r1;a,b=A(*a),A(*b);d=b-a;t=np.clip(((P-a)@d)/(d@d),0,1);return L(P-a-t[...,None]*d)-(r0+(r1-r0)*t)
def kutu(P,c,h,r=.02,R=None):
    q=P-A(*c)
    if R is not None:q=q@R
    q=np.abs(q)-A(*h);return L(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k):return -smin(-a,-b,k)
def rot(ax,t):
    c,s=np.cos(t),np.sin(t);i,j=[(1,2),(2,0),(0,1)][ax];M=np.eye(3,dtype=F);M[i,i]=c;M[j,j]=c;M[i,j]=-s;M[j,i]=s;return M
def boru(P,pts,r0,r1):
    d=1e9;n=len(pts)-1
    for i in range(n):d=np.minimum(d,kap(P,pts[i],pts[i+1],r0+(r1-r0)*i/n,r0+(r1-r0)*(i+1)/n))
    return d
def bas(P):
    """yüz +z, tepe +y; kafa yarıçapı ~1. Döner: uzaklık, malzeme (0 kemik,1 kül deri,2 demir,3 taş)"""
    M=P.copy();M[...,0]=np.abs(M[...,0])                       # ayna
    k=elips(M,(0,.22,-.08),(.80,.86,.86))                       # kafatası
    k=smin(k,elips(M,(0,-.30,.30),(.50,.62,.52)),.22)           # yüz
    k=smin(k,kap(M,(.10,.36,.74),(.62,.24,.42),.135,.12),.10)   # kaş kemeri
    k=smin(k,kap(M,(.36,-.12,.66),(.70,.02,.20),.13,.10),.10)   # elmacık
    k=smin(k,kap(M,(.52,-.62,.06),(.20,-.98,.60),.16,.14),.14)  # çene
    k=smin(k,kap(M,(0,-.98,.62),(.20,-.98,.60),.15,.14),.10)
    k=smin(k,kap(M,(0,.16,.80),(0,-.16,.86),.07,.085),.07)      # burun sırtı
    k=smax(k,-elips(M,(.33,.10,.76),(.215,.165,.34)),.07)       # göz çukuru
    k=smax(k,-elips(M,(.075,-.25,.90),(.065,.115,.16)),.04)     # burun boşluğu
    k=smax(k,-elips(M,(.62,-.24,.36),(.16,.26,.26)),.12)        # yanak çöküğü
    k=smax(k,-elips(M,(.80,.24,.06),(.10,.30,.30)),.14)         # şakak
    # dişler: ağız yarığı ve diş sırası
    ag=kutu(M,(0,-.60,.74),(.33,.028,.30),.02);k=smax(k,-ag,.03)
    for i in range(6):
        x=.05+.095*i
        if x<.45:k=smin(k,kap(M,(x,-.44,.80-.55*x*x-.1*x),(x,-.585,.83-.55*x*x-.1*x),.045,.032),.02);k=smin(k,kap(M,(x,-.74,.80-.55*x*x-.1*x),(x,-.625,.82-.55*x*x-.1*x),.045,.032),.02)
    k+= .05*(fbm(P,2.2,3)-.5)+.022*np.abs(gur(P,7.,2)-.5)
    cat=np.abs(fbm(P,1.7,3,3)-.5);k+=.05*np.clip(1-cat/.035,0,1)*(P[...,1]>-.5)   # çatlaklar
    ko=k
    # boyun ve omuz: liflı kül deri
    b=kap(M,(0,-.65,-.30),(0,-2.0,-.55),.52,.80)
    for x,z in((.30,.10),(.52,-.2),(.12,.22)):b=smin(b,kap(M,(x*.7,-.8,z),(x*1.9,-2.2,z-.05),.12,.17),.12)
    b=smin(b,kap(M,(0,-2.25,-.62),(2.35,-2.32,-.55),.86,.80),.5)
    b=smin(b,elips(M,(2.55,-2.45,-.45),(1.02,.98,1.02)),.45);b=smin(b,elips(M,(.95,-2.85,.10),(1.25,.75,.72)),.5)
    b=smin(b,kap(M,(.16,-2.02,.38),(1.95,-1.86,.18),.17,.14),.14)                 # köprücük
    for i in range(3):b=smin(b,boru(M,[(.12,-2.42-.30*i,.80),(.9,-2.36-.30*i,.86),(1.65,-2.62-.30*i,.42)],.10,.08),.09)
    s=np.sin(M[...,1]*9+4*gur(P,1.3,2)*3+M[...,0]*3);b+=.035*s*np.clip(1.4-np.abs(M[...,0])*.35,0,1)+.16*(fbm(P,1.4,4)-.5);b+=.06*np.clip(1-cat/.035,0,1)-.05*np.clip(gur(P,3.1,2)*2-1.1,0,1)
    # kök sakal
    for i,(x,z,l) in enumerate(((.05,.62,.95),(.20,.58,.75),(.36,.46,1.05),(.50,.28,.8))):
        b=np.minimum(b,smin(b,boru(M,[(x,-1.0,z),(x*1.25,-1.0-l*.4,z+.10),(x*1.15+.05*i,-1.0-l*.75,z+.02),(x*1.4,-1.0-l,z+.10)],.085,.018),.05))
    # taş taç: başa saplanmış mahzen sütunları (ayna değil, düzensiz)
    t=np.full(P.shape[:-1],1e9,F);rs=np.random.RandomState(5)
    for i in range(9):
        a=-2.35+i*4.7/8;h=.62+.55*rs.rand()+(.35 if i in(3,5) else 0);R=rot(1,-a)@rot(0,-.20-.12*rs.rand())
        c=A(np.sin(a)*.70,.72-.10*np.cos(a),-.08-np.cos(a)*-.58*1.0);q=(P-c)@R
        g=kutu(q,(0,h*.5,0),(.115,h*.5,.115),.012);g=np.minimum(g,kutu(q,(0,.10,0),(.165,.07,.165),.012))
        ust=q[...,1]-h*(.92+.35*(gur(q,6.,3)-.5))+.55*(q[...,0]*np.sin(i*2.1)+q[...,2]*np.cos(i*1.7));g=np.maximum(g,ust)
        if i%3==0:g=np.minimum(g,np.maximum(kutu(q,(0,h*.80,0),(.17,.055,.17),.012),ust))
        for e in(-1,1):g=np.maximum(g,-(np.sqrt((q[...,0]-e*.127)**2+(q[...,2]-.127)**2)-.045))
        t=np.minimum(t,g)
    t+=.02*(gur(P,5.,2)-.5)
    # demir: ağızdaki mühür, çene kayışı, alın çemberi
    q=P-A(0,-.60,.98);rr=np.sqrt(q[...,0]**2+q[...,1]**2);d=np.maximum(rr-.30,np.abs(q[...,2])-.055)-.015
    d=np.minimum(d,np.sqrt((rr-.29)**2+q[...,2]**2)-.05);an=np.arctan2(q[...,1],q[...,0])
    yil=np.maximum(np.abs(np.cos(an*3))*rr-.055,rr-.27);d=np.minimum(d,np.maximum(yil,np.abs(q[...,2]-.07)-.03)-.01);d=np.minimum(d,np.sqrt(q[...,0]**2+q[...,1]**2+(q[...,2]-.09)**2)-.085)
    for y0,y1 in((-.60,-.10),(-.66,-.86)):
        for i in range(9):
            t0=i/8.;x=.28+.56*t0;z=.98-1.05*t0*t0-.12*t0;y=y0+(y1-y0)*t0;c=(x,y,z)
            R=rot(0,(i%2)*1.57)@rot(1,.9*t0);qq=(M-A(*c))@R;d=np.minimum(d,np.sqrt((np.sqrt((qq[...,0]/1.25)**2+qq[...,1]**2)-.055)**2+qq[...,2]**2)-.022)
    al=np.abs(L((P-A(0,.62,-.08))*A(1,.0,1)/A(1,1,1))-0);ce=np.sqrt((np.sqrt((P[...,0]/.80)**2+((P[...,2]+.08)/.86)**2)-.98)**2*.7+((P[...,1]-.60)*.8)**2)-.055;d=np.minimum(d,ce)
    d+=.012*(gur(P,9.,1)-.5)
    D=np.stack([ko,b,d,t],-1);m=D.argmin(-1);v=smin(ko,b,.10);v=np.minimum(np.minimum(v,d),t);return v,m,np.clip(1-cat/.05,0,1)*(m<=1)
def el(P):
    """sağ el: avuç aşağı (-y), parmaklar +z, kol -z. Boy ~3.4"""
    b=elips(P,(0,0,0),(.62,.30,.66));b=smin(b,kap(P,(-.42,.02,.40),(.42,.02,.42),.24,.24),.18);b=smin(b,kap(P,(0,.02,-.45),(.04,.10,-2.6),.36,.46),.25)
    for x in(-.16,.10,.26):b=smin(b,kap(P,(x*.8,.24,-.5),(x*1.4,.40,-2.5),.10,.14),.12)
    ko=np.full(P.shape[:-1],1e9,F)
    for i,(x,l,yay) in enumerate(((-.47,.80,-.16),(-.17,.98,-.05),(.14,.95,.06),(.43,.76,.18))):
        a=(x,.06,.50);c=(x+yay*.45,.24,.50+l*.62);e=(x+yay*.85,-.02,.50+l*1.12);f=(x+yay,-.46,.50+l*1.30)
        g=smin(smin(kap(P,a,c,.155,.125),kap(P,c,e,.125,.105),.05),kap(P,e,f,.105,.03),.04)
        for q,r in((a,.185),(c,.165),(e,.14)):g=smin(g,elips(P,q,(r,r*.95,r)),.06)
        b=smin(b,g,.09);ko=np.minimum(ko,kap(P,e,f,.11,.035)-.004)
        b=smin(b,kap(P,(x*.7,.20,-.25),(x,.22,.48),.05,.06),.07)
    a,c,e,f=(-.50,-.02,-.05),(-.98,.02,.30),(-1.20,-.18,.66),(-1.18,-.55,.84);g=smin(smin(kap(P,a,c,.19,.14),kap(P,c,e,.14,.115),.05),kap(P,e,f,.115,.03),.04);b=smin(b,g,.12);b=smin(b,elips(P,c,(.18,.18,.18)),.06);ko=np.minimum(ko,kap(P,e,f,.119,.035))
    cat=np.abs(fbm(P,1.9,3,3)-.5);n=.09*(fbm(P,1.8,3)-.5)+.03*np.sin(P[...,2]*11+5*gur(P,1.6,2))*(P[...,2]<.2);b+=n+.045*np.clip(1-cat/.035,0,1);ko+=n
    q=P-A(.0,.05,-1.15);r=np.sqrt((q[...,0]/1.06)**2+q[...,1]**2);d=np.maximum(np.abs(r-.56)-.055,np.abs(q[...,2])-.20)-.012
    for z in(-.19,.19):d=np.minimum(d,np.sqrt((r-.60)**2+(q[...,2]-z)**2)-.05)
    for i in range(8):t=i*np.pi/4+.2;d=np.minimum(d,L(q-A(np.cos(t)*.64,np.sin(t)*.61,0))-.065)
    for i in range(7):
        c=A(.62+.13*i*.55,-.10-.20*i*.62,-1.15+.03*i);R=rot(0,(i%2)*1.57)@rot(2,.95);qq=(P-c)@R;d=np.minimum(d,np.sqrt((np.sqrt((qq[...,0]/1.3)**2+qq[...,1]**2)-.10)**2+qq[...,2]**2)-.035)
    d+=.014*(gur(P,8.,1)-.5);D=np.stack([ko,b,d],-1);m=D.argmin(-1);return np.minimum(np.minimum(b,ko),d),m,np.clip(1-cat/.05,0,1)*(m==1)
RENK=np.array([[.56,.49,.39],[.20,.18,.17],[.21,.145,.10],[.36,.32,.275]],F)
def yontu(fn,lo,hi,n):
    lo,hi=A(*lo),A(*hi);h=float((hi-lo).max())/n;N=np.ceil((hi-lo)/h).astype(int)+1;ax=[lo[i]+h*np.arange(N[i],dtype=F) for i in range(3)];V=np.empty(tuple(N),F)
    for i in range(0,N[0],12):
        P=np.stack(np.meshgrid(ax[0][i:i+12],ax[1],ax[2],indexing='ij'),-1).astype(F);V[i:i+12]=fn(P)[0]
    v,f,_,_=measure.marching_cubes(V,0,spacing=(h,)*3,allow_degenerate=False);return v.astype(F)+lo,f
def boya(fn,V,N):
    d,m,c=fn(V[:,None,:]);m=m[:,0];c=c[:,0]
    o=np.zeros(len(V),F);t=0
    for s,w in((.05,.30),(.12,.26),(.28,.24),(.60,.20)):o+=w*np.clip(fn((V+N*s)[:,None,:])[0][:,0]/s,0,1);t+=w
    o=(o/t)**1.35;C=RENK[m].copy();g=fbm(V,2.4,3,2)[:,None];C*=.62+.75*g
    ust=np.clip((N[:,1]-.35)/.5,0,1)[:,None]*np.clip(fbm(V,1.6,2,1)*2.2-.6,0,1)[:,None]*(m!=2)[:,None];C=C*(1-ust*.7)+np.array([.40,.375,.345],F)*ust*.7   # üst yüzeylerde kül
    pas=np.clip(fbm(V,4,2,3)*2.6-1.1,0,1)[:,None]*(m==2)[:,None];C=C*(1-pas)+np.array([.34,.13,.05],F)*pas
    C*=(.16+.84*o)[:,None];kor=np.clip(c,0,1)*np.clip(1.15-o,0,1)*1.3;return C,np.clip(kor,0,1)
def main():
    import bpy
    out=sys.argv[1];ne=sys.argv[2] if len(sys.argv)>2 else 'bas';on='--onizle' in sys.argv
    fn,lo,hi,n,uc=((bas,(-3.7,-3.5,-1.9),(3.7,2.3,1.6),250,15000) if ne=='bas' else (el,(-1.6,-1.6,-2.9),(1.6,1.0,2.1),190,5200))
    v,f=yontu(fn,lo,hi,n);print('ham',len(v),len(f),flush=True)
    bpy.ops.wm.read_factory_settings(use_empty=True);me=bpy.data.meshes.new(ne);B=np.stack([v[:,0],-v[:,2],v[:,1]],1);me.from_pydata(B.tolist(),[],f[:,::-1].tolist());o=bpy.data.objects.new(ne,me);bpy.context.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True)
    d=o.modifiers.new('d','DECIMATE');d.ratio=uc/len(f);bpy.ops.object.modifier_apply(modifier='d');me=o.data
    for p in me.polygons:p.use_smooth=True
    n0=len(me.vertices);a=np.empty(n0*3,F);me.vertices.foreach_get('co',a);a=a.reshape(-1,3);q=np.empty(n0*3,F);me.vertices.foreach_get('normal',q);q=q.reshape(-1,3);V=np.stack([a[:,0],a[:,2],-a[:,1]],1);N=np.stack([q[:,0],q[:,2],-q[:,1]],1)
    if (N*(V-V.mean(0))).sum()<0:N=-N
    C,K=boya(fn,V,N);ca=me.color_attributes.new('Color','FLOAT_COLOR','POINT');ca.data.foreach_set('color',np.concatenate([C,K[:,None]],1).astype(F).ravel());me.color_attributes.active_color=ca
    m=bpy.data.materials.new('kul');m.use_nodes=True;nt=m.node_tree;vc=nt.nodes.new('ShaderNodeVertexColor');vc.layer_name='Color';bs=nt.nodes.get('Principled BSDF');nt.links.new(vc.outputs['Color'],bs.inputs['Base Color']);nt.links.new(vc.outputs['Alpha'],bs.inputs['Emission Strength']);bs.inputs['Emission Color'].default_value=(1,.3,.05,1);bs.inputs['Roughness'].default_value=.85;me.materials.append(m)
    np.savez_compressed(f'{out}/{ne}.npz',v=V,n=N,c=C,k=K,f=np.array([p.vertices[:] for p in me.polygons],np.int32));print('son',n0,len(me.polygons),flush=True)
    # oyunun okuduğu sıkı biçim: u32 köşe, u32 üçgen, f32 alt[3], f32 ölçek[3], i16 konum×4, i8 normal×4, u8 renk×4, u16 dizin
    T=np.array([p.vertices[:3] for p in me.polygons],np.int64);a0=V.min(0);sc=(V.max(0)-a0);nn=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]])
    if (nn*N[T[:,0]]).sum()<0:T=T[:,::-1]
    q=np.zeros((n0,4),np.uint16);q[:,:3]=np.round((V-a0)/sc*65535);nq=np.zeros((n0,4),np.int8);nq[:,:3]=np.round(N*127);cq=np.round(np.clip(np.concatenate([np.sqrt(np.clip(C,0,1)),K[:,None]],1),0,1)*255).astype(np.uint8)
    open(f'{out}/dipteki_{ne}.bin','wb').write(np.array([n0,len(T)],np.uint32).tobytes()+np.concatenate([a0,sc]).astype(np.float32).tobytes()+q.tobytes()+nq.tobytes()+cq.tobytes()+T.astype(np.uint16).tobytes())
    if on:
        s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=24;s.cycles.use_denoising=False;s.render.resolution_x=620;s.render.resolution_y=560;w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.10,.11,.13,1)
        import math;from mathutils import Vector
        for nm,co,e,cl in(('a',(4,-5,6),900,(1,.72,.45)),('b',(-5,2,3),350,(.4,.7,1)),('c',(0,-3,-6),500,(1,.35,.08))):
            l=bpy.data.lights.new(nm,'AREA');l.energy=e;l.size=3;l.color=cl;lo=bpy.data.objects.new(nm,l);lo.location=co;lo.rotation_euler=(Vector((0,0,0))-Vector(co)).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(lo)
        c=bpy.data.cameras.new('c');c.lens=50;k=bpy.data.objects.new('c',c);s.collection.objects.link(k);s.camera=k
        for i,(p,t) in enumerate(((((0,-9.5,1.2),(0,0,-.6)),((4.5,-6.5,5.5),(0,0,-.6))) if ne=='bas' else (((3.2,-6.5,3.4),(0,.2,-.1)),((-3.5,-3.5,6),(0,.3,0))))):
            k.location=p;k.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();s.render.filepath=f'{out}/{ne}{i}.png';bpy.ops.render.render(write_still=True)
main()
