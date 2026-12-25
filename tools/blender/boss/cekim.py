"""python cekim.py NO [--bak] [--hero --on --yan --arka --ayr --kopma --fizik] → /tmp/bl/boss/NN_*. Canavar çekiminin 14 kat pikselli hâli."""
import sys,json,time,math,importlib
from ortam import *
import boya,fizik
import cekim_ad as AD
sys.modules.setdefault('cekim_ad',AD)
BOY=dict(hero=(3840,5376),orto=3744,ayr=2096)   # canavar: 1040x1400, 1000², 560² → her biri ×14 piksel
def oto(Y,mn,mx,aci,lens,en,boy,doluluk,alcak=.36):
    """Figürü kareye sığdıran kamera."""
    P=[]
    for o in Y.L:
        n=len(o.data.vertices);v=np.zeros(n*3,np.float32);o.data.vertices.foreach_get('co',v);P.append(v.reshape(-1,3)[::max(1,n//400)])
    P=np.vstack(P);b=mx-mn;h=V((mn[0]+mx[0])/2,(mn[1]+mx[1])/2,mn[2]+b[2]*.5);a=math.radians(aci);fy=36/lens;fx=fy*en/boy;D=b.max()*1.2
    for _ in range(14):
        c=h+V(math.sin(a)*D,-math.cos(a)*D,0);c[2]=mn[2]+b[2]*alcak;z=birim(h-c);x=birim(np.cross(z,[0,0,1.]));y=np.cross(x,z);q=P-c;d=q@z;X=(q@x)/d;Yy=(q@y)/d;h=h+x*((X.min()+X.max())/2*D)+y*((Yy.min()+Yy.max())/2*D);D*=max((X.max()-X.min())/fx,(Yy.max()-Yy.min())/fy)/doluluk
    bos=1-(Yy.max()-Yy.min())/fy;h=h+y*(max(bos,0)*fy*.17*D);c=c+y*0+V(0,0,0)
    c=c+V(0,0,max(bos,0)*fy*.17*D)
    return c,h
def is_(n,bak,yalniz):
    t=time.time();s=boya.bos();s.render.threads=TH;Y=AD.bul(n)();bpy.context.view_layer.update();mn,mx=Y.sinir();mn[2]=0;b=mx-mn;p=CIK/f'{n:02d}';var=lambda k:not yalniz or k in yalniz
    fizik.kur(Y);ps=[]
    for o in Y.L:v=np.zeros(len(o.data.vertices)*3,np.float32);o.data.vertices.foreach_get('co',v);v=v.reshape(-1,3);ps.append((o.name.split('.')[0],v[::max(1,len(v)//60000)]))
    fizik.bol(Y,ps);uy=fizik.denetle(Y);uc=int(sum(np.sum([len(q.vertices)-2 for q in o.data.polygons]) if len(o.data.polygons)<2000 else (len(o.data.loops)-2*len(o.data.polygons)) for o in Y.L));me=(mn+mx)/2;ol=float(max(b)*1.10);d=AD.DIYAR[n]
    print(n,'kuruldu %.0f sn'%(time.time()-t),'ölçü',np.round(b,2),'üçgen %.2f M'%(uc/1e6),'fizik',uy or 'temiz',len(Y.B),'kemik',len(Y.K),'kesik',flush=True)
    json.dump(fizik.disa(Y,AD.ADLAR[n][0],float(b[2])),open(f'{p}_fizik.json','w'),ensure_ascii=False,indent=0);hd=V(me[0],me[1],b[2]*.5);json.dump(dict(uc=uc,mn=mn.tolist(),mx=mx.tolist(),ol=ol,hd=hd.tolist(),kem=[(a,[list(map(float,q)) for q in c]) for a,c in Y.kem]),open(f'{p}.json','w'))
    ka=getattr(Y,'kam',{})
    for m in bpy.data.materials:
        for q in(m.node_tree.nodes if m.node_tree else ()):
            if q.type=='AMBIENT_OCCLUSION':q.samples=2
    if var('hero'):
        dunya(s,0x4A4A50,0x120F0E,.10);isk=isikla(mn,mx,d,ka.get('isik',1.)*1.15,ka.get('aci',-24)*.6);O=ortam(d,max(b[0],b[1])*.5,n,max(5.,b[2]*1.75));isk+=mekan_isik(O,mn,mx,d,ka.get('mekan',1.));en,boy=(720,1008) if bak else BOY['hero'];lens=ka.get('lens',58);c,h=oto(Y,mn,mx,ka.get('aci',-24),lens,en,boy,ka.get('dolu',.95),ka.get('alcak',.34));cekexr(s,f'{n:02d}_hero.exr',c,h,lens,en,boy,12 if bak else 7,gurul=.05 if bak else .045);json.dump(dict(c=list(c),h=list(h),uz=float(np.linalg.norm(h-c)),b=b.tolist()),open(f'{p}_kam.json','w'))
        for o in O+isk:bpy.data.objects.remove(o)
        print(n,'hero %.0f sn'%(time.time()-t),flush=True)
    if any(var(k) for k in('on','yan','arka','ayr','kopma')):
        dunya(s,0xA8A49C,0x4A4742,.55);N=(480 if bak else BOY['orto']);kor=1/3
        for ad,a in(('on',0),('yan',90),('arka',180)):
            if not var(ad):continue
            isk=isikla(mn,mx,d,.52,a)
            for L,g in zip(isk,(1.5,.35,.45,3.,.6)):L.data.energy*=g;L.data.color=tuple(.6+.4*x for x in L.data.color)
            r=math.radians(a);v=V(math.sin(r),-math.cos(r),0);cekexr(s,f'{n:02d}_{ad}.png',hd+v*12,hd,50,N,N,8 if bak else 5,ol,True,.06)
            for o in isk:bpy.data.objects.remove(o)
        isk=isikla(mn,mx,d,.62,-20)
        for L,g in zip(isk,(1.3,.6,.6,2.4,.7)):L.data.energy*=g
        for i,(h,uz,a,y) in enumerate(Y.ayr):
            if var('ayr'):r,q=math.radians(a),math.radians(y);k=300 if bak else BOY['ayr'];cekexr(s,f'{n:02d}_ayr{i}.png',V(*h)+V(math.sin(r)*math.cos(q),-math.cos(r)*math.cos(q),math.sin(q))*uz,h,75,k,k,10 if bak else 6,None,True,.05)
        if var('kopma'):
            import cekim_k as K
            ko=getattr(Y,'kopaci',-28);of=K.kopma(Y,s,mn,mx,ol);f_=bpy.data.collections['figur'];[f_.objects.link(o) for o in s.objects if o.type=='MESH' and not o.hide_render and o.name not in f_.objects];r=math.radians(ko);q=math.radians(6);k=ol*1.36;cekexr(s,f'{n:02d}_kopma.png',hd+V(math.sin(r)*math.cos(q),-math.cos(r)*math.cos(q),math.sin(q))*12,hd,50,N,N,8 if bak else 5,k,True,.06);json.dump(dict(aci=ko,yuk=6,orto=k,of=of.tolist()),open(f'{p}_kopma.json','w'))
    print(n,'bitti %.0f sn'%(time.time()-t),flush=True)
if __name__=='__main__':
    a=sys.argv[1:];TH=next((int(x[4:]) for x in a if x.startswith('--t=')),2);y=[x[2:] for x in a if x.startswith('--') and x!='--bak' and '=' not in x]
    for n in(int(x) for x in a if x.isdigit()):is_(n,'--bak' in a,y)
