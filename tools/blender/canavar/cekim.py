"""python cekim.py NO… [--taslak] → /tmp/bl/can/NO_*.png (kahraman, ön, yan, arka, parça, ayrıntı)"""
import sys,json,time,importlib,pathlib
from boya import *
import fizik
CIK=pathlib.Path('/tmp/bl/can');CIK.mkdir(exist_ok=True)
# diyar ışığı: ana, sol kenar, sağ kenar, sis
DIYAR={1:(0xFFD9B0,0xD8452A,0x8FA3B0,0x3A2A26),2:(0xCFE6E2,0x2E9C98,0x6FA8B8,0x16302F),3:(0xE6EBD2,0x8FB07A,0xB9C7C0,0x2C3A30),4:(0xFFE2C4,0xF0682E,0xA88E80,0x3A2620),5:(0xFFE9C4,0xB89AD0,0xE0C890,0x3A3340),6:(0xF2E2C8,0x3E9A96,0xC25A3A,0x24302F)}
SIRA={i:(i-1)//3+1 for i in range(1,19)}
def bul(n):
    m=importlib.import_module('yaratik_'+'abc'[(n-1)//6]);return getattr(m,f'c{n:02d}')
ADLAR={1:('Mum Anası','Mother of Wax'),2:('Urna Yengeci','Urn Crab'),3:('Tabut Taşıyan','Coffinbearer'),4:('Kuyu Fenercisi','Well Lanternmaw'),5:('Kabuklu Nöbetçi','Shellbound Sentinel'),6:('Islak Dua','The Drowned Prayer'),7:('Puhu','The Horned Owl'),8:('Mantar Ebe','Sporewife'),9:('Kütük Ağzı','Stumpmaw'),10:('Körük Karın','Bellowsgut'),11:('Pota Başlı','Cruciblehead'),12:('Zincir Kırkayak','Chain Centipede'),13:('Org Göğüs','Organ Colossus'),14:('Vitray Güve','Stained Glass Moth'),15:('Yüz Toplayan','Collector of Faces'),16:('Terazi Yargıcı','Judge of Scales'),17:('Kuyu Gözü','Eye of the Well'),18:('Derisiz Süvari','The Skinless Rider')}
def sahne_isik(s,mn,mx,d):
    a,sol,sag,sis=DIYAR[d];b=mx[2]-mn[2];u=max(b,(mx-mn).max()*.8);h=((mn[0]+mx[0])/2,(mn[1]+mx[1])/2,mn[2]+b*.6);g=u*u
    return [alan((-1.5*u,-1.9*u,2.0*u),h,.55*u,92*g,lin(a)),alan((-1.35*u,1.9*u,1.0*u),h,.5*u,150*g,lin(sol)),alan((1.5*u,1.8*u,1.4*u),h,.5*u,150*g,lin(sag)),alan((1.6*u,-1.7*u,.6*u),h,1.4*u,9*g,lin(sis))]
def solg(m,R):
    """Zemin merkezden uzaklaştıkça lekeli biçimde yok olur."""
    nt=m.node_tree;N=nt.nodes;L=nt.links;tc=N.new('ShaderNodeTexCoord');le=N.new('ShaderNodeVectorMath');le.operation='LENGTH';no=N.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=2.2;no.inputs['Detail'].default_value=6;ma=N.new('ShaderNodeMath');ma.operation='MULTIPLY_ADD';mr=N.new('ShaderNodeMapRange');tr=N.new('ShaderNodeBsdfTransparent');mx=N.new('ShaderNodeMixShader')
    L.new(tc.outputs['Object'],le.inputs[0]);L.new(tc.outputs['Object'],no.inputs['Vector']);L.new(no.outputs[0],ma.inputs[0]);ma.inputs[1].default_value=R*.9;L.new(le.outputs['Value'],ma.inputs[2]);L.new(ma.outputs[0],mr.inputs[0]);mr.inputs[1].default_value=R*1.05;mr.inputs[2].default_value=R*1.75;L.new(mr.outputs[0],mx.inputs[0]);o=[n for n in N if n.type=='OUTPUT_MATERIAL'][0];L.new(N['Principled BSDF'].outputs[0],mx.inputs[1]);L.new(tr.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],o.inputs[0])
def zemin(s,mn,mx,d):
    """Döşeme taşları ve moloz; yalnız kahraman karesinde."""
    g=np.random.default_rng(d*11);R=max(mx[0]-mn[0],mx[1]-mn[1])*.75+.25;L=[];K=[];o=.42
    for i in range(-7,8):
        for j in range(-7,8):
            x,y=i*o+(j%2)*.2,j*o
            if x*x+y*y>(R*1.8)**2:continue
            v,f=tup([[x,y,-.09,.2],[x,y,-.012,.2],[x,y,-.002,.188]],None,4,0);w=v-V(x,y,0);w=w@don(g.uniform(-2,2),g.uniform(-2,2),45+g.uniform(-3,3)).T;w[:,:2]*=1.36;L.append((w+V(x,y,g.uniform(-.018,.0)),f))
    for i in range(46):
        a=g.uniform(0,6.28);q=R*g.uniform(.75,1.25);r=g.uniform(.012,.055);K.append(tas((np.cos(a)*q,np.sin(a)*q,r*.3),(r,r*g.uniform(.7,1.2),r*.7),i))
    m=mlz('zem','tas',[0,0x2A2523,0x222C2B,0x2A2F27,0x2A201C,0x35312C,0x292B2C][d],0x1C1917,0x5A524A,ruf=.75);solg(m,R);Y=Yaratik();z=[Y.ekle(birles(L),m,'z',False),Y.ekle(birles(K),m,'z',False)]
    for q in z:x=q.modifiers.new('b','BEVEL');x.width=.008;x.segments=2
    return z
IC={'et':((0x7A2420,0x3E0F0E,0xB0483C),(0xC8B898,0x8A7656,0xE4D8BE)),'mum':((0xC8A070,0x8A6238,0xE8CC9C),(0x7A2420,0x3E0F0E,0xB0483C)),'mantar':((0xC4B08C,0x8A744E,0xE4D6B8),(0x9A8E5A,0x5E5430,0xC4B880)),'odun':((0xA87C4C,0x6A4626,0xD0A870),(0x7A5430,0x442A16,0xA87C4C)),'kemik':((0xA89470,0x5E4C34,0xD0C0A0),(0x4A2A20,0x241210,0x6E4434)),'toz':((0x6E5A58,0x382C30,0xA08C84),(0xC0B49C,0x8A7C66,0xE0D6C0)),'cam':((0x4A3A52,0x241A2C,0x7A6884),(0xC8B898,0x8A7656,0xE4D8BE)),'tas':((0x6E3230,0x34120F,0x9A5448),(0x5E6462,0x2A2E2E,0x949A92)),'kor':((0x3A1A12,0x180A08,0x6A2E1C),None)}
def kopma(Y,s,mn,mx,ol):
    """Ağları kesiklerden ayırır, parçaları kemik yönünde açar, iki yüze kapak koyar. Kaynak ağ değişmez."""
    im=IC[getattr(Y,'ic','et')];kor=im[1] is None;m1=mlz('ic1','et',*im[0],ruf=.3,bump=.9,cat=.05,**(dict(kor=0xFF5A14,korg=6,korol=9) if kor else {}));m2=mlz('ic2','',0,parla=0xFF7A20,guc=4,lav=1) if kor else mlz('ic2','kemik',*im[1]);yeni=[]
    of=np.zeros((len(Y.K)+1,3));me=(mn+mx)/2;yol={}
    for i,k in enumerate(Y.K):
        d=np.array(k['yon'])*1.;x=k['yer'][0]-me[0];d=d+V(np.sign(x)*(.75 if abs(x)>.04 else 0),0,0);d[1]*=.45;d=birim(d);o_=of[yol[k['z']]] if k['z'] in yol else 0
        if fizik.tur(Y.kem[k['z']][0])=='omurga' and k['z']==[q[0] for q in Y.kem].index([q[0] for q in Y.kem if fizik.tur(q[0])=='omurga'][0]):d=V(0,0,1) if d[2]>.2 else d
        of[i+1]=o_+d*.095*ol;yol[k['z']]=i+1
    kum=lambda g:any(q in g for q in fizik.YUM) or g in getattr(Y,'sabit',{})
    for o in list(Y.L):
        n=len(o.data.vertices);v=np.zeros(n*3,np.float32);o.data.vertices.foreach_get('co',v);v=v.reshape(-1,3);z,k,_,_=fizik.ata(Y,v,o.name.split('.')[0]);p=np.zeros(n,int) if kum(o.name.split('.')[0]) else fizik.parca(Y,z,k);nl=len(o.data.loops);lv=np.zeros(nl,np.int32);o.data.loops.foreach_get('vertex_index',lv);np_=len(o.data.polygons);ls=np.zeros(np_,np.int32);lt=np.zeros(np_,np.int32);o.data.polygons.foreach_get('loop_start',ls);o.data.polygons.foreach_get('loop_total',lt);fp=p[lv[ls]];lf=np.repeat(np.arange(np_),lt);u=np.unique(fp)
        if len(u)==1:o.location=V(*o.location)+of[u[0]];continue
        for q in u:
            fs=fp==q;ll=fs[lf];w=lv[ll];uv,iv=np.unique(w,return_inverse=True);t=lt[fs];e=bpy.data.meshes.new('p');e.vertices.add(len(uv));e.vertices.foreach_set('co',(v[uv]+of[q]).ravel());e.loops.add(len(iv));e.loops.foreach_set('vertex_index',iv.astype(np.int32));e.polygons.add(len(t));e.polygons.foreach_set('loop_start',np.r_[0,np.cumsum(t)[:-1]].astype(np.int32));e.update(calc_edges=True);e.validate();e.polygons.foreach_set('use_smooth',np.full(len(e.polygons),True));r=bpy.data.objects.new(o.name.split('.')[0],e);s.collection.objects.link(r);e.materials.append(o.data.materials[0])
            if any(x.type=='SOLIDIFY' for x in o.modifiers):x=r.modifiers.new('k','SOLIDIFY');x.thickness=o.modifiers[0].thickness;x.offset=0
            yeni.append(r)
        o.hide_render=True
    for i,k in enumerate(Y.K):   # kapaklar: et halkası, kemik ucu
        d=np.array(k['yon']);a=np.cross(d,[0,1,.2]);a=birim(a);b=np.cross(d,a);M=np.column_stack([a,b,d]);r=k['r'];on=of[Y.K.index(k)] if (i and Y.K[i-1]['z']==k['z']) else of[0]
        for yer,yn,dd in((k['yer']+on,1,.0),(k['yer']+of[i+1],-1,.0)):
            v,f=torna([(r*1.05,-.006),(r*1.0,.004),(r*.82,.012),(r*.5,.006),(r*.3,.010),(.001,.012)],36,kes=lambda a_,t:1+.07*np.sin(a_*7+i)+.05*np.sin(a_*13),n=3);v=v*V(1,1,yn);yeni.append(Y.ekle((v@M.T+yer,f),m1,'kapak'));kr=min(r*.34,.045)
            for q in((0,),) if r<.2 else((-.3,),(.3,)):v,f=torna([(kr,-.02),(kr*1.05,.018),(kr*.7,.022),(kr*.5,.010),(.001,.008)],16,n=2);v=(v+V(q[0]*r,0,0))*V(1,1,yn);yeni.append(Y.ekle((v@M.T+yer,f),m2,'kapak'))
    return of
def is_(n,taslak=False,yalniz=None):
    t=time.time();s=bos();Y=bul(n)();bpy.context.view_layer.update();mn,mx=Y.sinir();fizik.kur(Y);ps=[]
    for o in Y.L:v=np.zeros(len(o.data.vertices)*3,np.float32);o.data.vertices.foreach_get('co',v);ps.append((o.name.split('.')[0],v.reshape(-1,3)[::3]))
    fizik.bol(Y,ps);uy=fizik.denetle(Y);print(n,'fizik',uy or 'temiz',len(Y.B),'kemik',len(Y.K),'kesik',flush=True);d=SIRA[n];me=(mn+mx)/2;b=mx-mn;ol=max(b[2],b[0],b[1])*1.12;p=CIK/f'{n:02d}';print(n,'kuruldu %.0f sn'%(time.time()-t),'boy',np.round(b,2),'uc',sum(len(o.data.polygons) for o in Y.L),flush=True)
    N=2 if taslak else 1;isk=sahne_isik(s,mn,mx,d);dunya(s,0x55524E,0x14110F,.16);hd=V(me[0],me[1],mn[2]+b[2]*.5)
    ka=getattr(Y,'kam',{});ha,hy,hu=ka.get('aci',-32),ka.get('yuk',7),ka.get('uz',1.)
    var=lambda k:yalniz is None or k in yalniz
    if var('hero'):
        z=zemin(s,mn,mx,d);cek(s,f'{p}_hero.png',hd+V(0,0,b[2]*ka.get('dz',0.)),ol*2.32*hu,ha,(650 if taslak else 1040),(875 if taslak else 1400),24 if taslak else 16,hy,68)
        for q in z:q.hide_render=True
    # teknik görünüşler: düz ışık, orto, aynı ölçek
    if not taslak or (yalniz and 'on' in yalniz):
        for L,g in zip(isk,(.9,.35,.45,2.2)):L.data.energy*=g;L.data.color=tuple(.55+.45*x for x in L.data.color)
        dunya(s,0xA8A49C,0x4A4742,.55)
        for ad,a in(('on',0),('yan',90),('arka',180)):
            if not var(ad):continue
            for L in isk:L.matrix_world=L.matrix_world
            e=bpy.data.objects.new('don',None);s.collection.objects.link(e)
            for L in isk:
                w=L.location.copy();r=math.radians(a);c_,s_=math.cos(r),math.sin(r);x,y=w.x-me[0],w.y-me[1];L['w']=tuple(w);L.location=(me[0]+c_*x-s_*y,me[1]+s_*x+c_*y,w.z);L.rotation_euler=(Vector(hd)-L.location).to_track_quat('-Z','Y').to_euler()
            cek(s,f'{p}_{ad}.png',hd,8,a,1000//N,1000//N,16,0,orto=ol)
            for L in isk:L.location=L['w'];L.rotation_euler=(Vector(hd)-L.location).to_track_quat('-Z','Y').to_euler()
        for i,(h,uz,a,y) in enumerate(getattr(Y,'ayr',[])):
            if var('ayr'):cek(s,f'{p}_ayr{i}.png',h,uz,a,560,560,20,y,70)
        if yalniz and 'parca' in yalniz:
            m=bpy.data.materials.new('ov');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();oi=nt.nodes.new('ShaderNodeObjectInfo');ao=nt.nodes.new('ShaderNodeAmbientOcclusion');ao.inputs['Distance'].default_value=.12*ol;em=nt.nodes.new('ShaderNodeEmission');mu=nt.nodes.new('ShaderNodeMix');mu.data_type='RGBA';mu.blend_type='MULTIPLY';mu.inputs[0].default_value=.85;nt.links.new(oi.outputs['Color'],mu.inputs[6]);nt.links.new(ao.outputs[0],mu.inputs[7]);nt.links.new(mu.outputs[2],em.inputs[0]);out=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(em.outputs[0],out.inputs[0]);bpy.context.view_layer.material_override=m
            cek(s,f'{p}_parca.png',hd,8,0,1000//N,1000//N,16,0,orto=ol);bpy.context.view_layer.material_override=None
        if var('kopma'):
            ko=getattr(Y,'kopaci',-28);of=kopma(Y,s,mn,mx,ol);cek(s,f'{p}_kopma.png',hd,8,ko,1000//N,1000//N,16,6,orto=ol*1.36);json.dump(dict(aci=ko,yuk=6,orto=ol*1.36,of=of.tolist()),open(f'{p}_kopma.json','w'))
    json.dump(fizik.disa(Y,ADLAR[n][0],b[2]),open(f'{p}_fizik.json','w'),ensure_ascii=False,indent=0)
    json.dump(dict(uy=uy,uc=int(sum(len(o.data.polygons) for o in Y.L)),mn=mn.tolist(),mx=mx.tolist(),ol=float(ol),hd=hd.tolist(),gr=Y.gr,kem=[(a,[list(map(float,q)) for q in b]) for a,b in getattr(Y,'kem',[])]),open(f'{p}.json','w'));print(n,'bitti %.0f sn'%(time.time()-t),flush=True)
if __name__=='__main__':
    a=sys.argv[1:];y=[x[2:] for x in a if x.startswith('--') and x!='--taslak']
    for n in(int(x) for x in a if x.isdigit()):is_(n,'--taslak' in a,y or None)
