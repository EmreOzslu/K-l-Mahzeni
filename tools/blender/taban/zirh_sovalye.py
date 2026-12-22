import sys,os
exec(open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'lib2.py')).read())
import time;T0=time.time()
def lap(s):print('::',s,round(time.time()-T0,1),flush=True)
CURL=[42,56]
body,ARM,J,EYES,B,remap=mh_build(muscle=1.,height=.85,boy=1.86,extra=[('torso/measure-shoulder-dist-incr.target.gz',1.),('torso/measure-bust-circ-incr.target.gz',.6),('neck/neck-scale-horiz-incr.target.gz',.4)])
rig_curl(ARM,[body])
def ps(a):
    for s,x in(('l',1),('r',-1)):
        aim(a,'upperarm_'+s,(x*.34,.05,-1),26);aim(a,'lowerarm_'+s,(x*.12,-.5,-1),24)
    aim(a,'thigh_r',(-.3,-.25,-1),9);aim(a,'calf_r',(-.1,.12,-1),9);aim(a,'foot_r',(-.35,-1,-.45),16)
pose(ARM,body,J,ps)
BASE=body;body=hi(BASE,1);exec(PLATE)
ST=steel('Celik',0x68676a,.3);DS=steel('KoyuCelik',0x3c3b3e,.36);CU=steel('Goguslük',0x5a595c,.3,ember=(.05,-.16,1.33));BR=gold('Pirinc',0x9c7434);LE=leather('Deri',0x2e1c12);DK=steel('Zincir',0x35353a,.45)
g=G('Orgu');v=g.N.new('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=170;v.inputs['Randomness'].default_value=.12;g.L.new(g.scale((1,1,1.25)),v.inputs['Vector']);r_=g.ramp(g.math('ABSOLUTE',g.math('SUBTRACT',v.outputs[0],.34)),.05,.17,(1,1,1,1),(0,0,0,1));CH=g.end(g.mix((.006,.006,.006,1),lin(0x6a6a70),r_),.4,.9,g.bump(r_,1.,.004))
VOID=G('Bos').end((.002,.002,.002,1),1.,0.);EYEG=glow('KorGoz',(1,.33,.04),26)
z0=EYES['l'].z;top=max(v.co.z for v in body.data.vertices);hh,ht=J['head'];cy=(hh.y+ht.y)/2+.004;pz=J['pelvis'][0].z;nz=J['neck_01'][0].z;print('z',z0,top,cy,pz,nz)
CORE=['spine_01','spine_02','spine_03','clavicle','neck_01','upperarm','pelvis']
# alt katman
P(plate(CORE+['thigh','calf'],.012,CH,th=.003,sm=2,name='Mail'));P(plate(['upperarm','lowerarm'],.011,CH,th=.003,sm=2,name='MailK'))
fing=['hand']+['%s_0%d'%(f,i) for f in('thumb','index','middle','ring','pinky') for i in(1,2,3)]
P(plate(fing,.005,LE,th=.003,sm=1,name='Eldiven'))
# göğüslük: sırt çizgisi + gotik oluklar
def shape(o,f):
    for v in o.data.vertices:
        d=f(v.co);v.co+=d
    o.data.update();return o
w0=pz+.165
cu=plate(CORE,.036,CU,th=.007,sm=14,name='Goguslük',cuts=[(V(0,0,nz-.075),V(0,-.35,-1)),(V(0,0,w0-.01),V(0,.12,1)),(V(.172,0,1.35),V(-1,0,-.16)),(V(-.172,0,1.35),V(1,0,-.16))])
LP={cu.name:LOOPS[cu.name]}
def cf(c):
    if c.y>.0:return V(0,-.0,0)
    k=sst(w0-.02,w0+.1,c.z)*(1-sst(nz-.13,nz-.05,c.z));rg=math.exp(-(c.x/.042)**2)*.03*k
    fi=math.atan2(c.x,c.z-(w0-.09));fl=abs(math.cos(fi*13))**.6*.0045*k*sst(.02,.05,abs(c.x))*(1-sst(.12,.17,abs(c.x)))
    return V(0,-rg-fl,-.0)
shape(cu,cf);P(cu)
for L in LOOPS[cu.name]:
    for i,(p,n) in enumerate(L):L[i]=(p+cf(p),n)
P(rim(cu,.0062,BR));P(rivets(cu,BR,r=.0055,step=.045,inset=.018))
# karın levhası (plackart) üst üste
pk=plate(['spine_01','spine_02','spine_03','pelvis'],.047,ST,th=.006,sm=14,name='Plackart',keep=lambda c:c.y<.02 and c.z<w0+.13-1.15*abs(c.x)+.02,cuts=[(V(0,0,w0-.02),V(0,.1,1))]);shape(pk,cf)
for L in LOOPS[pk.name]:
    for i,(p,n) in enumerate(L):L[i]=(p+cf(p),n)
P(pk);P(rim(pk,.005,BR));P(rivets(pk,BR,r=.0045,step=.04))
# etek lameleri: elips halkalar
def ell(z,ex=0.):
    q=[v.co for v in body.data.vertices if abs(v.co.z-z)<.02 and abs(v.co.x)<.24];x=max(abs(p.x) for p in q);a=min(p.y for p in q);b=max(p.y for p in q);return x+ex,(b-a)/2+ex,(a+b)/2
def hoop(z1,z2,e1,e2,m,a0=0,a1=1,ridge=.012,n=72,th=.005,wave=0.,name='Halka'):
    A=ell(z1,e1);Q=ell(max(z2,pz-.03),e2)
    def f(u,t):
        a=(a0+(a1-a0)*u)*2*math.pi-math.pi/2;rx,ry,c=[mix3(A[k],Q[k],t) for k in range(3)];fr=math.exp(-((math.sin(a)+1)/.02))
        bl=math.sin(t*math.pi)*.004;return(math.cos(a)*(rx+bl),c+math.sin(a)*(ry+bl)-fr*ridge,mix3(z1,z2,t)-fr*wave*t+wave*.5*abs(math.cos(a*3))*t)
    o=grid(n,5,f,m,name,cyc=(a1-a0)>=1);solid(o,th,1,.0015);P(o)
    P(tube([Vector(f(i/48,1))+V(0,0,0) for i in range(48+(0 if (a1-a0)>=1 else 1))],.0035,BR if m is ST else DS,3,cyc=(a1-a0)>=1));return f
for i in range(4):
    zz=w0+.005-i*.041;hoop(zz,zz-.052,.047+i*.012,.057+i*.012,ST if i%2==0 else DS,wave=.012)
    f=None
lap('gövde')
# boyunluk
for k in range(3):
    zz=nz-.055+k*.034;r1=.128-k*.017;r2=.116-k*.017;c=J['neck_01'][0].y-.012-k*.004
    def f(u,t,zz=zz,r1=r1,r2=r2,c=c):
        a=u*2*math.pi-math.pi/2;r=mix3(r1,r2,t);fr=math.exp(-(math.sin(a)+1)/.03);return(math.cos(a)*r*1.04,c+math.sin(a)*r*1.0-fr*.018,zz+.05*t-.03*(1-t)*max(0,-math.sin(a)))
    o=grid(64,4,f,DS if k%2 else ST,'Boyunluk',cyc=True);solid(o,.005,1,.0015);P(o);P(tube([f(i/40,1) for i in range(40)],.0042,BR,3,cyc=True))
# miğfer: tek parça çan + öne sivrilen vizör
def hr(a,z):
    """çan yarıçapı; a=0 ön"""
    t=(z-(z0-.02))/(top+.028-(z0-.02));k=math.sqrt(max(0,1-max(0,t)**2.6)) if t>0 else 1+(-t)*.12
    return k
HX,HF,HB=.108,.138,.142
def hp(a,z,ex=0.,sn=0.):
    k=hr(a,z);f=math.cos(a);ry=HF if f>0 else HB;x=math.sin(a)*(HX+ex)*k;y=-f*(ry+ex)*k
    y-=sn*math.exp(-(a/.42)**2);x*=1-.10*(sn/.06)*math.exp(-(a/.6)**2) if sn else 1
    return V(x,cy+y,z)
zt=top+.0275
def bell(u,t):
    a=(u-.5)*2*math.pi;zb=z0+.021+.004*math.cos(a) if abs(a)<1.75 else mix3(z0+.02,nz+.03,sst(1.75,2.2,abs(a)));zz=zt-(zt-zb)*(math.sin(t*math.pi/2)**1.25 if t<1 else 1);p=hp(a,zz)
    rg=.011*math.exp(-(p.x/.012)**2)*sst(z0+.02,z0+.07,zz);p.z+=rg*.8 if zz>top-.02 else 0;p.y-=rg*(1 if p.y<cy else -1)*(1-sst(top-.02,top+.02,zz));
    fl=.0028*max(0,math.cos(a*11))**.5*sst(z0+.05,z0+.09,zz)*(1-sst(top-.01,top+.02,zz));p+=(p-V(0,cy,zz)).normalized()*fl if abs(p.x)>.004 else V(0,0,0);return p
o=grid(132,34,bell,ST,'Can',cyc=True);solid(o,.005,1,.0012);P(o)
def ense(u,t):
    a=math.pi+(u-.5)*2.5;zz=z0-.02-t*.105;p=hp(a,zz,.006+.035*t*t);p.z-=.02*math.cos((u-.5)*math.pi)*t;return p
for k in range(3):
    o=grid(40,5,lambda u,t,k=k:ense(u,(k+t*1.25)/3)+V(0,.004*k,0),DS if k%2 else ST,'Ense');solid(o,.004,1,.001);P(o);P(tube([ense(i/24,(k+1.25)/3)+V(0,.004*k+.002,0) for i in range(25)],.0028,BR,3))
zv0,zv1=z0+.0035,nz+.018
def viz(u,t):
    a=(u-.5)*2*1.72;zb=zv1+.012*abs(a);zz=mix3(zv0+.010*sst(.5,1.7,abs(a)),zb,t);nose=math.exp(-((t-.30)/.30)**2);p=hp(a,zz,.007,.088*nose+.016*(1-nose));p.x*=1-.16*sst(.4,1,t);p.y+=.026*sst(.5,1,t)*math.cos(a/2);return p
def vk(u,t):
    a=(u-.5)*2*1.72;aa=abs(a)
    if .22<aa<.92 and .34<t<.80:
        q=(aa-.22)/.70*7;fr=q-math.floor(q)
        if .30<fr<.62 and .36+.02*q<t<.78-.045*q:return False
    return True
o=clean(grid(210,60,viz,ST,'Vizor',keep=vk));solid(o,.0055,1,.0012);P(o)
P(tube([viz(i/60,0)+V(0,-.002,.001) for i in range(61)],.0045,BR,3));P(tube([viz(i/60,1)+V(0,-.003,0) for i in range(61)],.0055,BR,3))
P(tube([viz(.5,t/20)+V(0,-.006,0) for t in range(21)],.0048,BR,3))
# kaş bandı, taç dikenleri
P(tube([bell(.5+(i/50-.5)*.56,1)+V(0,-.003,0) for i in range(51)],.0062,BR,3))
for i in range(-4,5):
    a=i*.27;p=hp(a,z0+.03,.004);n=(p-V(0,cy,p.z)).normalized();hgt=.092-.013*abs(i)-(.03 if i in(2,-3) else 0)
    q=grid(6,8,lambda u,t:p+n*(.004+.024*t*t)+V(math.cos(a),math.sin(a),0)*(u-.5)*.0165*(1-t)**.8+V(0,0,1)*hgt*t+n*(-.004*abs(u-.5)*2),BR,'Tac');solid(q,.004,1);P(q)
for s in(1,-1):
    p=hp(s*1.5,z0+.0,.012);P(prim('cylinder',p,(.019,.019,.006),rot=(0,math.pi/2,0),m=BR,vertices=32));P(prim('uv_sphere',p+V(s*.006,0,0),(.007,.01,.01),m=ST,segments=16,ring_count=10))
# iç karanlık, kor gözler
q=prim('uv_sphere',(0,cy,z0-.02),(.092,.118,.125),m=VOID,segments=32,ring_count=20);P(q)
for s in(1,-1):
    a=s*.33;p=hp(a,z0+.012,-.022);P(prim('uv_sphere',p,(.019,.006,.0042),rot=(0,s*-.16,s*.33),m=EYEG,segments=20,ring_count=10))
lap('miğfer')
# eklem kabukları (parametrik)
def shell(h,d,u,a,b,prof,arc,m,n=40,k=8,th=.006,rimm=None,riv=0,skew=0.,name='Kabuk',fl=0.):
    d=d.normalized();u=(u-d*u.dot(d)).normalized();w=d.cross(u)
    def f(x,t):
        ph=(x-.5)*2*arc;r=prof(t)*(1+fl*abs(math.cos(ph*7))**.5*math.sin(t*math.pi));return h+d*(mix3(a,b,t)+skew*(abs(ph)/arc)**2)+(u*math.cos(ph)+w*math.sin(ph)*.94)*r
    o=grid(n,k,f,m,name);solid(o,th,1,.0015);P(o)
    if rimm:P(tube([f(i/40,1) for i in range(41)],.0045,rimm,3))
    if riv:
        for i in range(riv):
            p=f((i+.5)/riv,.86);nn=(p-(h+d*(p-h).dot(d))).normalized();P(prim('uv_sphere',p+nn*th,(.0052,)*3,m=BR,segments=10,ring_count=6))
    return f
for s,sg in(('l',1),('r',-1)):
    h,t=J['upperarm_'+s];d=(t-h).normalized();out=V(sg*1.,.0,.62)
    dd=(d*.8+V(sg*.55,0,-.25)).normalized();big=1.1 if s=='l' else 1.
    cc=h+V(-sg*.012,.004,.012)
    for k in(3,2,1):
        shell(cc,dd,out,.03+k*.030,.092+k*.030,lambda t,k=k:(.101-k*.0065)*big*(1+.10*t*t),1.75,DS if k%2 else ST,rimm=DS,riv=5,skew=-.012)
    f=shell(cc,dd,out,-.095,.066,lambda t:(.034+.082*math.sin(min(1,t*1.12)*math.pi/2)**.8+.012*sst(.8,1,t))*big,1.95,ST,n=72,k=22,th=.007,rimm=BR,riv=9,skew=-.018,name='Omuzluk',fl=.045)
    # boyun koruyucu kanat
    if 1:
        hg=.075 if s=='l' else .04
        def kn(u,t):
            a=(u-.5)*2.1;return cc+V(-sg*(.022+.012*t),math.sin(a)*.112,.088+math.cos(a)*.022+hg*t*(1-.5*abs(u-.5)*2))+V(-sg*.0,0,0)
        o=grid(30,7,kn,ST,'Kanat');solid(o,.005,0,.0015);P(o);P(tube([kn(i/30,1) for i in range(31)],.0048,BR,3))
    # dirsek, kol, el
    eh=J['lowerarm_'+s][0];ld=(J['lowerarm_'+s][1]-eh).normalized();el=(d-ld);el=el.normalized() if el.length>.05 else V(sg,.6,0).normalized();el=(el+V(sg*.5,.25,0)).normalized();md=(d+ld).normalized()
    shell(h,d,out,.165,.255,lambda t:.066-.006*t,2.7,DS,th=.005,rimm=BR)
    shell(eh,md,el,-.062,.062,lambda t:.034+.034*math.sin(t*math.pi)**.6,1.5,ST,k=14,rimm=None,name='Dirsek')
    fn=lambda u,t:eh+el*(.066+.0*t)+md*((t-.5)*.13*(1-(2*u-1)**2*.55))+(md.cross(el)).normalized()*(u-.5)*.15+el*(-.035*(2*u-1)**2)
    o=grid(16,10,fn,ST,'Fan');solid(o,.005,1,.0015);P(o);P(prim('uv_sphere',eh+el*.072,(.012,)*3,m=BR,segments=16,ring_count=10))
    vb=P(plate(['lowerarm'],.02,ST,th=.006,sm=8,name='Kolluk'+s,cuts=ax('lowerarm_'+s,.22,.93)));P(rim(vb,.0042,BR));P(rivets(vb,BR,r=.0042,step=.045))
    hw=J['hand_'+s][0];hd=ld;sidev=V(sg*1,-.1,.35)
    shell(hw,hd,sidev,-.075,.012,lambda t:.062-.018*t,3.0,DS,th=.005,rimm=None);P(tube([hw-hd*.075+(sidev-hd*sidev.dot(hd)).normalized()*0+q for q in [((sidev-hd*sidev.dot(hd)).normalized()*math.cos(a)+hd.cross(sidev).normalized()*math.sin(a))*.066 for a in(i/24*6.283 for i in range(24))]],.0045,BR,3,cyc=True))
    P(plate(['hand'],.013,ST,th=.004,sm=5,name='ElUstu',cuts=ax('hand_'+s,-.3,9)[:1]))
    for fgr in('index','middle','ring','pinky'):P(plate(['%s_01_%s'%(fgr,s)[:-2]],.0085,DS,th=.003,sm=2,name='Parmak') if 0 else None)
    # bacak
    th_,tt=J['thigh_'+s];cd=(J['calf_'+s][1]-tt).normalized();td=(tt-th_).normalized()
    cz=P(plate(['thigh'],.024,DS,th=.006,sm=10,name='Baldir'+s,cuts=ax('thigh_'+s,.2,.88)+[(V(0,th_.y+.045,0),V(0,-1,0))]));P(rim(cz,.004,BR));P(rivets(cz,BR,r=.0045,step=.05))
    kb=tt+V(0,-.012,0);fr=V(sg*.12,-1,0)
    shell(kb,(td+cd),fr,-.105,-.035,lambda t:.082-.004*t,1.5,DS,rimm=DS);shell(kb,(td+cd),fr,.035,.105,lambda t:.078-.005*t,1.5,DS,rimm=DS)
    shell(kb,(td+cd),fr,-.062,.062,lambda t:.05+.043*math.sin(t*math.pi)**.55,1.65,ST,k=16,n=48,name='Dizlik',fl=.03);P(tube([kb+(td+cd).normalized()*q+fr.normalized()*(.054+.043*max(0,math.sin((q+.062)/.124*math.pi))**.55) for q in[(-.06+.12*i/12) for i in range(13)]],.005,BR,3))
    gv=plate(['calf'],.02,ST,th=.006,sm=10,name='Incik'+s,cuts=ax('calf_'+s,.16,.9));cx_=(tt.x+J['calf_'+s][1].x)/2
    def rf(c,cx=tt.x,cb=J['calf_'+s][1]):
        k=max(0,min(1,(tt.z-c.z)/(tt.z-cb.z)));x=mix3(tt.x,cb.x,k);return V(0,-.016*math.exp(-((c.x-x)/.016)**2),0) if c.y<mix3(tt.y,cb.y,k) else V(0,0,0)
    shape(gv,rf);P(gv);P(rim(gv,.0045,BR));P(rivets(gv,BR,r=.0045,step=.06))
    # ayak: lameli sabaton
    fh=J['foot_'+s][0];ft=J['ball_'+s][0];tp=J['ball_'+s][1];fd=(V(tp.x,tp.y,0)-V(fh.x,fh.y,0)).normalized();fw=V(-fd.y,fd.x,0)
    for k in range(7):
        def sb(u,t,k=k):
            q=(k+t*1.35)/7;y=-.045+q*.262;ph=(u-.5)*2*1.62;w=.052+.006*math.sin(q*3.1)-.040*sst(.72,1.05,q);hgt=mix3(.118,.046,sst(0,.75,q))-.02*sst(.75,1.,q);b=V(fh.x,fh.y,0)+fd*y
            return b+fw*math.sin(ph)*w*(1+.03*(k%2))+V(0,0,1)*(.006+max(0,math.cos(ph))**.75*hgt+.0018*(7-k)*.5)
        o=grid(32,4,sb,ST if k%2==0 else DS,'Sabaton');solid(o,.004,1,.001);P(o)
    P(prim('uv_sphere',V(fh.x,fh.y,.03)+fd*.0,(.048,.055,.035),m=LE,segments=20,ring_count=12));P(prim('uv_sphere',V(fh.x,fh.y,.016)+fd*.1,(.044,.115,.018),rot=(0,0,math.atan2(-fd.x,-fd.y)*-1),m=LE,segments=24,ring_count=12))
    # uyluk kalkanı (tasset)
    tc=V(sg*.105,ell(pz-.02)[2],0)
    for k in range(3):
        shell(V(th_.x*1.02,th_.y+.006,pz-.045-k*.045),td,V(sg*.55,-1,0),0,.062,lambda t,k=k:.126+.004*k+.008*t,1.05,ST if k%2==0 else DS,rimm=BR if k==2 else DS,riv=4,name='Tasset')
lap('uzuv')
# kemer, toka, kese, zincir
bz=pz+.022;a_=ell(bz,.098);P(grid(72,3,lambda u,t:(math.cos(u*6.283)*a_[0],a_[2]+math.sin(u*6.283)*a_[1],bz+.03-.044*t),LE,'Kemer',cyc=True));solid(PARTS[-1],.006,1,.002)
by=a_[2]-a_[1];P(prim('torus',(0,by-.008,bz+.008),(.034,.03,.03),rot=(math.pi/2,0,0),m=BR,major_radius=1,minor_radius=.16,major_segments=40));P(prim('uv_sphere',(0,by-.01,bz+.008),(.014,.009,.014),m=gem('KorTas',(.9,.16,.02),2.2),segments=24,ring_count=14))
for s in(-1,1):
    pt=[V(s*(.05+.12*i/14),by+.03*(i/14)**2*2.2+.0,bz-.01-.055*math.sin(i/14*math.pi)) for i in range(15)]
    for i,p in enumerate(pt):P(prim('torus',p+V(0,-.012,0),(.0085,)*3,rot=(math.pi/2*(i%2),.4*s,0),m=BR,major_radius=1,minor_radius=.24,major_segments=16,minor_segments=6))
# çapraz mühür (oyundaki Kafes Mührü kalır)
# kumaşlar
OB=[o for o in PARTS if o and o.type=='MESH'];sel(*OB,act=OB[0]);bpy.ops.object.join();ZIRH=C.object;ZIRH.name='ZIRH';lap('birleşti %d'%len(ZIRH.data.polygons))
def trimS(g,U,T):
    e=g.math('MINIMUM',U,g.math('SUBTRACT',1.,U));a=g.math('MULTIPLY',g.math('GREATER_THAN',e,.045),g.math('LESS_THAN',e,.075));return a
trimS.c=0xa07a36
def arma(g,U,T):
    e=g.math('MINIMUM',U,g.math('SUBTRACT',1.,U));a=g.math('MULTIPLY',g.math('GREATER_THAN',e,.06),g.math('LESS_THAN',e,.095))
    x=g.math('MULTIPLY',g.math('SUBTRACT',U,.5),.24);y=g.math('MULTIPLY',g.math('SUBTRACT',T,.42),.72);L=g.math('SQRT',g.math('ADD',g.math('MULTIPLY',x,x),g.math('MULTIPLY',y,y)))
    def bn(v,c,w):return g.math('LESS_THAN',g.math('ABSOLUTE',g.math('SUBTRACT',v,c)),w)
    ring=bn(L,.062,.0055);bl=g.math('MULTIPLY',bn(x,0,.0052),bn(y,.01,.105));gd=g.math('MULTIPLY',bn(x,0,.034),bn(y,-.05,.0052));an=g.math('ARCTAN2',x,y);ry=g.math('MULTIPLY',g.math('GREATER_THAN',g.math('COSINE',g.math('MULTIPLY',an,12.)),.72),bn(L,.08,.010))
    for q in(ring,bl,gd,ry):a=g.math('MAXIMUM',a,q)
    return a
arma.c=0xb88a3c
CAP=cloth('Pelerin',0x5c1410,trimS,.3,0x0c0908);TAB=cloth('Onluk',0x6e1812,arma,.3,0x0c0908)
collide(ZIRH,.006)
nx=26;ny=64
tb=grid(nx,ny,lambda u,t:((u-.5)*.235*(1+.15*t),by-.016-.02*t-.004*math.sin(u*18.8),bz-.012-t*.70),TAB,'Onluk')
sim(tb,list(range(nx+1)),26,.4,1.5,wind=((.35,-.35,0),60));lap('önlük')
nx=110;ny=100;sy=J['spine_03'][1].y
def pel(u,t):
    a=(u-.5)*2*1.62;rx=.225+.30*t;ry=.12+.42*t;g_=.014*(math.sin(u*6.283*5.5)+.5*math.sin(u*6.283*13+1))*(.5+t);return(math.sin(a)*(rx+g_),.045+math.cos(a)*(ry+g_)+.05,nz-.045-.035*abs(math.sin(a))-t*1.34)
cp=grid(nx,ny,pel,CAP,'Pelerin');sim(cp,list(range((nx+1)*2)),40,.3,.8,wind=((-.8,.75,.12),520));lap('pelerin')
ragged(cp,.20,6,1.,.55);ragged(tb,.17,4,5.,.3)
for o in(cp,tb):solid(o,.0035,0);u=o.modifiers.new('u','SUBSURF');u.levels=1;u.render_levels=1
# kurt kürkü yaka
dg=C.evaluated_depsgraph_get();fp=[]
for i in range(5200):
    a=random.uniform(-2.35,2.35);w=random.random();rx=.135+.10*w;ry=.115+.055*w;p=V(math.sin(a)*rx,.012+math.cos(a)*ry,nz+.018-.075*w-.02*abs(math.sin(a))+.035*math.exp(-((w-.35)/.3)**2));n=V(math.sin(a)*.7,math.cos(a)*.7,.75).normalized();fp.append((p,n,V(math.sin(a)*.8,math.cos(a)*.8,-.55*w)))
fur('Kurk',fp[:3900],.062,hairmat('KurkK',lin(0x3a332c),.4),9,1.,.0005);fur('Kurk2',fp[3900:],.074,hairmat('KurkA',lin(0xa79c8e),.4),7,1.,.0005)
P_=grid(60,6,lambda u,t:(math.sin((u-.5)*4.7)*(.13+.10*t),.012+math.cos((u-.5)*4.7)*(.11+.055*t),nz+.012-.075*t+.03*math.exp(-((t-.35)/.3)**2)),LE,'KurkTaban')
# at kılı sorguç: arkaya dökülür
cs=[]
for i in range(5200):
    t=random.random();y=cy-.075+t*.17;b=V(random.gauss(0,.0045),y,top+.030-.35*((y-cy)**2)*3.2);L=random.uniform(.24,.42)*(.75+.35*t);q=[];d=V(random.gauss(0,.10),.55+.35*t,1.05-.75*t).normalized();p=b.copy();sw=random.gauss(-.10,.10)
    for k in range(18):
        q.append(tuple(p));d=(d+V(sw*.12,.075,-.17-.006*k)).normalized();p=p+d*L/17
        r=math.hypot(p.x/.125,(p.y-cy)/.155)
        if p.z<top+.02 and r<1.12:p.y=cy+(p.y-cy)*1.12/r if r>.01 else p.y
    cs.append(q)
strands('Sorguc',cs,.00062,hairmat('KilK',lin(0x5e0a06),.38),.3);P_2=tube([(0,cy-.085+.19*i/12,top+.034-3.2*.35*((cy-.085+.19*i/12-cy)**2)) for i in range(13)],.0085,BR)
for o in(BASE,body):o.hide_render=True
lap('kıl')
studio()
if __name__=='__main__' and 'kaydet' in sys.argv:bpy.ops.wm.save_as_mainfile(filepath=OUT+'sovalye.blend')
