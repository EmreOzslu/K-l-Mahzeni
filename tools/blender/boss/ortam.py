"""Boss sahnesi: diyar mekânı (3B), ışık, çekim, derinlik ve figür maskesi (EXR)."""
import math,json,time
from arac import *
from boya import alan,dunya,lin
from mathutils import Vector
CIK=pathlib.Path('/tmp/bl/boss');CIK.mkdir(exist_ok=True)
# ana ışık, sol kenar, sağ kenar, dolgu, sis rengi
ISIK={1:(0xFFD2A6,0xE8431E,0xD8542A,0x3E3230),2:(0xCFE8E4,0x1FB8AE,0x4FA8C0,0x1A3436),3:(0xE4EBC8,0xA8C24E,0x8FB8A0,0x2A3428),4:(0xFFD8A8,0xFF5A14,0xFF7A2A,0x3A2018),5:(0xFFE6C4,0x9A6AE0,0xD8A84E,0x342E3E),6:(0xF4DCC0,0xF0561E,0x2E8C96,0x2A2A2E)}
def ortam(d,R,toh=0,H=6.):
    """R: figür yarıçapı. Zemin, sütunlar, kemerler; arkaya doğru tekrar eder."""
    g=rs(d*31+toh);O=[];Y=Boss()
    TS=mlz('ozs','tas',{1:0x3A322E,2:0x2E3A3A,3:0x34382E,4:0x34281F,5:0x3E3A42,6:0x34322F}[d],0x14110F,0x6A5E52,ruf=.8);T2=mlz('ozd','tas',{1:0x322A26,2:0x24302F,3:0x2C3026,4:0x2C211A,5:0x34313A,6:0x2C2A28}[d],0x120F0E,0x5A5046,ruf=.62);L=[];o=.78
    for i in range(-11,12):
        for j in range(-7,26):
            x,y=i*o*1.02+(j%2)*o*.5,j*o*.72
            if g.random()<.02:continue
            v,f=cubuk((0,0,0),(o*.485,o*.335,.07));v=v@don(g.uniform(-1.6,1.6),g.uniform(-1.6,1.6),g.uniform(-1.2,1.2)).T;L.append((v+V(x,y,-.075+g.uniform(-.022,.0)),f))
    O.append(Y.ekle(birles(L),T2,'zemin',False,pah=.018));O.append(Y.ekle(([(-40,-20,-.12),(40,-20,-.12),(40,60,-.12),(-40,60,-.12)],[(0,1,2,3)]),T2,'zemin',False))
    K=[]
    for i in range(120):a=g.uniform(0,2*PI);q=R*g.uniform(.95,2.6);r=(.012+.075*g.random()**2.2)*(1.5 if g.random()<.06 else 1);K.append(tas((np.cos(a)*q,np.sin(a)*q+.2,r*.35),(r,r*g.uniform(.7,1.3),r*g.uniform(.5,.9)),i))
    O.append(Y.ekle(birles(K),TS,'zemin',False,pah=.006))
    def sutun(x,y,h,r):
        a=[(r*1.7,0),(r*1.7,.16),(r*1.5,.20),(r*1.55,.30),(r*1.28,.38),(r*1.32,.46),(r*1.02,.54),(r,.6),(r*.97,h*.5),(r*.95,h-.55),(r*1.15,h-.5),(r*1.12,h-.42),(r*1.5,h-.12),(r*1.65,h-.08),(r*1.65,h)];return torna(a,72,(x,y,0),kes=lambda a,t:1+np.where((t>.36)&(t<.70),.085*np.sign(np.sin(a*8))*np.abs(np.sin(a*8))**.4,0),n=5)
    def kemer(x0,x1,y,z,k=.24,yk=1.25):
        c=(x0+x1)/2;w=(x1-x0)/2;P=[]
        for s in(-1,1):P.append([[c+s*w*np.cos(t),y,z+w*yk*np.sin(t)*1.] for t in np.linspace(0,1.45,18)])
        P=np.array(P[0]+P[1][::-1]);M=[]
        for r,dy in((k,0),(k*.55,-k*.8),(k*.35,-k*1.25)):M.append(tup(np.column_stack([P+V(0,dy,0),np.full(len(P),r)]),None,14,1))
        return M
    if d in(1,2,5,6):
        S=[];h=H*.62;gx=R*1.55+1.1
        for j,y in enumerate((R*1.4+1.2,R*1.4+4.6,R*1.4+8.4)):
            for i in(-2,-1,1,2):x=np.sign(i)*(gx+(abs(i)-1)*gx*1.5);S.append(sutun(x,y,h,.34));S+=[sutun(x+q,y-.30,h,.11) for q in(-.34,.34)]
            S+=kemer(-gx,gx,y,h,.26)+kemer(gx,gx*2.5,y,h,.22)+kemer(-gx*2.5,-gx,y,h,.22)
        O.append(Y.ekle(birles(S),TS,'mekan'));q=R*1.4+12.;w=[]
        if d==5:   # gül pencere
            PN=mlz('gp','',0,parla=0xB890E0,guc=2.2);c=(0,q-.3,H*.78);r=H*.30;O.append(Y.ekle(torna([(.001,0),(r,0)],64,c,(90,0,0)),PN,'pencere'));w=[halka(c,r*k,.09,(90,0,0),90,10) for k in(.25,.62,1.)]+[tup([[c[0]+np.cos(a)*r*.25,c[1]-.05,c[2]+np.sin(a)*r*.25,.06],[c[0]+np.cos(a)*r,c[1]-.05,c[2]+np.sin(a)*r,.05]],None,8,0) for a in np.arange(16)*PI/8]
        w.append(([(-30,q,-1),(30,q,-1),(30,q,30),(-30,q,30)],[(0,1,2,3)]));O.append(Y.ekle(birles(w),TS,'mekan',False))
    if d==3:
        AG=mlz('oag','kabuk',0x2E2A22,0x120F0C,0x5A5446,esn=.25);S=[]
        for i in range(34):
            y=R*1.3+g.uniform(.6,15);x=g.uniform(-1,1)*(R*1.2+y*.62)
            if abs(x)<R*.75+.2 and y<R*1.3+4:x=np.sign(x)*(R*.9+g.uniform(.2,1.4))
            r=g.uniform(.12,.42);e=g.uniform(-.8,.8);S.append(tup([[x,y,-.1,r*1.9],[x+.05*e,y,.5,r*1.15],[x+.3*e,y,H*.5,r*.9],[x+.7*e,y,H*1.0,r*.72],[x+e,y,H*1.7,r*.4]],None,22,9,lambda a,t:1+.10*np.sin(a*5+t*7)+.05*np.sin(a*11-t*13)))
            for _ in range(5):z=g.uniform(H*.35,H*1.2);u=V(g.uniform(-1,1),g.uniform(-.5,.3),g.uniform(-.1,.7));p=V(x+.4*e,y,z);q_=p+birim(u)*g.uniform(.6,1.4);S.append(tup([[*p,r*.35],[*q_,r*.18],[*(q_+birim(u+V(g.normal()*.6,0,g.normal()*.6))*.9),r*.03]],None,9,6))
            for _ in range(4):a=g.uniform(0,6.28);S.append(tup([[x,y,.25,r*.7],[x+np.cos(a)*r*2.2,y+np.sin(a)*r*2.2,.10,r*.35],[x+np.cos(a)*r*4.2,y+np.sin(a)*r*4.2,-.06,r*.1]],None,10,6))
        O.append(Y.ekle(birles(S),AG,'mekan'))
    if d==4:
        DM=mlz('odm','demir',0x2A2623,0x100D0C,0x5E5248);KR=mlz('okr','',0,parla=0xFF5A14,guc=5,lav=1);S=[];Q=[]
        for i in(-1,1):
            for j,y in enumerate((R*1.4+1.4,R*1.4+5.,R*1.4+9)):x=i*(R*1.5+1.3+j*.5);S+=[cubuk((x,y,H*.6),(.30,.30,H*.6)),cubuk((x,y,H*.5),(.38,.38,.10)),cubuk((x,y,.2),(.45,.45,.2)),cubuk((x*.5,y,H*.98),(abs(x)*.55,.18,.16))]
        for x in(-R*1.6,-R*.7,R*.9,R*1.8):S.append(agir_zincir([(x,R*1.4+2.4+x*.2,H*1.4),(x+.05,R*1.4+2.4+x*.2,H*g.uniform(.45,.7))],.10,.03));p=V(x+.05,R*1.4+2.4+x*.2,H*.45);
        O.append(Y.ekle(birles(S),DM,'mekan',False,pah=.02));y=R*1.4+9.5
        for x in(-H*.55,H*.1,H*.75):Q.append(tup([[x,y,H*1.5,.16],[x+.1,y,H*.7,.13],[x,y-.1,.0,.20]],None,16,8,lambda a,t:1+.15*np.sin(a*3+t*30)))
        Q.append(([(-14,y-2.2,-.02),(14,y-2.2,-.02),(14,y+3,-.02),(-14,y+3,-.02)],[(0,1,2,3)]));O.append(Y.ekle(birles(Q),KR,'mekan'))
    for q in O:q.pass_index=0
    return O
def isikla(mn,mx,d,k=1.,aci=0.):
    ana,sol,sag,dol=ISIK[d];b=mx[2]-mn[2];u=b;h=(0,(mn[1]+mx[1])/2,mn[2]+b*.62);r=don(0,0,aci);T=lambda x,y,z:tuple(V(*h)*V(1,1,0)+r@V(x*u,y*u,0)+V(0,0,z*u));g=u*u*k
    A=[alan(T(-.95,-1.35,1.75),h,.42*u,92*g,lin(ana)),alan(T(-1.15,1.05,1.05),h,.38*u,115*g,lin(sol)),alan(T(1.2,1.0,1.25),h,.38*u,120*g,lin(sag)),alan(T(1.1,-1.5,.15),h,1.3*u,11*g,lin(dol)),alan(T(.0,1.3,1.9),h,.5*u,55*g,lin(sag))]
    f=bpy.data.collections.get('figur') or bpy.data.collections.new('figur')
    for o in bpy.context.scene.objects:
        if o.type=='MESH' and o.pass_index==1 and o.name not in f.objects:f.objects.link(o)
    for L in A:L.light_linking.receiver_collection=f
    return A
def mekan_isik(O,mn,mx,d,k=1.):
    """Mekânın kendi loş ışığı; figürün kenar ışıkları mekâna düşmez."""
    m=bpy.data.collections.new('mekan');[m.objects.link(o) for o in O];ana,sol,sag,_=ISIK[d];b=mx[2]-mn[2];g=b*b*k
    A=[alan((-.9*b,-1.2*b,2.0*b),(0,.3*b,0),.6*b,30*g,lin(ana)),alan((-1.6*b,2.6*b,1.4*b),(.3*b,1.5*b,.3*b),.8*b,46*g,lin(sol)),alan((1.7*b,2.2*b,1.5*b),(-.2*b,1.2*b,.2*b),.8*b,34*g,lin(sag)),alan((0,3.6*b,1.1*b),(0,1.2*b,.4*b),1.2*b,60*g,lin(sol))]
    for L in A:L.light_linking.receiver_collection=m
    return A
def cekexr(s,ad,cam,hedef,lens,en,boy,orn,orto=None,saydam=False,gurul=.04):
    c=s.camera
    if not c:cd=bpy.data.cameras.new('c');c=bpy.data.objects.new('c',cd);s.collection.objects.link(c);s.camera=c
    c.data.type='ORTHO' if orto else 'PERSP';c.data.lens=lens;c.data.clip_end=200
    if orto:c.data.ortho_scale=orto
    c.location=cam;c.rotation_euler=(Vector(hedef)-Vector(cam)).to_track_quat('-Z','Y').to_euler();r=s.render;r.resolution_x,r.resolution_y=en,boy;r.resolution_percentage=100;r.film_transparent=saydam;y=s.cycles;y.samples=orn;y.use_adaptive_sampling=True;y.adaptive_threshold=gurul;y.use_denoising=True;y.max_bounces=4;y.diffuse_bounces=2;y.transparent_max_bounces=24;y.caustics_reflective=y.caustics_refractive=False;y.sample_clamp_indirect=4
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';vl=s.view_layers[0];im=r.image_settings;r.filepath=f'{CIK}/{ad}'
    if saydam:
        try:im.media_type='IMAGE'
        except Exception:pass
        im.file_format='PNG';im.color_mode='RGBA';vl.use_pass_z=vl.use_pass_object_index=False
    else:
        vl.use_pass_z=vl.use_pass_object_index=True
        try:im.media_type='MULTI_LAYER_IMAGE'
        except Exception:pass
        im.file_format='OPEN_EXR_MULTILAYER';im.color_depth='16'
    bpy.ops.render.render(write_still=True)
    if saydam:
        try:im.media_type='IMAGE'
        except Exception:pass
