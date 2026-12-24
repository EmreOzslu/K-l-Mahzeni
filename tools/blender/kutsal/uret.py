#!/usr/bin/env python3
"""Kutsal kuşam üretimi: python uret.py KOD [KOD…] [--cek] [--glb] [--blend] [--simge] [--hizli] [--say]
Kod → parça ağları (NumPy) → Blender'da gölge pişirme → assets/hero/kutsal/<KOD>.glb, <çıktı>/<KOD>.blend, çekimler."""
import importlib,json,math,os,sys,time
from pathlib import Path
from sahne import *
from kit import *
CIK=Path(os.environ.get('KM_OUT','/tmp/kutsal'));CIK.mkdir(parents=True,exist_ok=True);HED=KOK/'assets/hero/kutsal'
PAL=json.loads((Path(__file__).parent/'palet.json').read_text());MOD={'KA':'sovalye_z','WA':'cadi_z','KH':'sovalye_m','WH':'cadi_m'}
def rk(h):return lin(int(h,16))
def malzemeler(P):
    """oyundaki gölgelendiricinin (kutsal kuşam modülü) Blender karşılığı: 8 malzeme"""
    im={}
    for a,y in(('d',KOK/'assets/hero/zirh_doku.webp'),('o',HED/'oyma.webp')):im[a]=bpy.data.images.load(str(y),check_existing=True);im[a].colorspace_settings.name='Non-Color'
    M=[];ky=rk(P['kenar'])
    def yeni(ad,renk,met,pur,oy=0.,dolgu=None,isi=0.,isr=None,dk='G',kab=.35,sk=4.1):
        m=bpy.data.materials.new(ad);m.use_nodes=True;nt=m.node_tree;N_=nt.nodes;b=N_['Principled BSDF'];L=nt.links.new
        vc=N_.new('ShaderNodeVertexColor');vc.layer_name='renk';sp=N_.new('ShaderNodeSeparateColor');L(vc.outputs[0],sp.inputs[0]);uv=N_.new('ShaderNodeUVMap')
        def dok(a,o):mp=N_.new('ShaderNodeVectorMath');mp.operation='SCALE';mp.inputs[3].default_value=o;L(uv.outputs[0],mp.inputs[0]);t=N_.new('ShaderNodeTexImage');t.image=im[a];L(mp.outputs[0],t.inputs[0]);c=N_.new('ShaderNodeSeparateColor');L(t.outputs[0],c.inputs[0]);return c
        def mat(op,x,y,k=False):
            n=N_.new('ShaderNodeMath');n.operation=op;n.use_clamp=k
            for i,v in enumerate((x,y)):
                if isinstance(v,(int,float)):n.inputs[i].default_value=v
                else:L(v,n.inputs[i])
            return n.outputs[0]
        d=dok('d',sk);iz=None;kr=P.get('kir',1.);kir=mat('ADD',1-.28*kr,mat('MULTIPLY',d.outputs[1],.5*kr))
        cr=N_.new('ShaderNodeMix');cr.data_type='RGBA';cr.inputs[6].default_value=(*renk,1);cr.inputs[7].default_value=(*(dolgu or rk(P.get('oyma',P['kenar']))),1);cr.inputs[0].default_value=0
        if oy:
            o=dok('o',P.get('oy',3.4));iz=mat('MULTIPLY',mat('SUBTRACT',mat('MULTIPLY',o.outputs[P.get('desen',0)],2.2),.35,True),mat('MULTIPLY',sp.outputs[1],oy),True);L(iz,cr.inputs[0])
        gl=mat('ADD',.12,mat('MULTIPLY',sp.outputs[2],.88));mu=N_.new('ShaderNodeVectorMath');mu.operation='SCALE';L(cr.outputs[2],mu.inputs[0]);L(mat('MULTIPLY',gl,kir),mu.inputs[3]);L(mu.outputs[0],b.inputs['Base Color'])
        b.inputs['Metallic'].default_value=met;L(mat('ADD',pur-.12,mat('MULTIPLY',d.outputs[1],.24)),b.inputs['Roughness'])
        h=mat('MULTIPLY',d.outputs[2 if dk=='B' else 1],kab);h=mat('ADD',h,mat('MULTIPLY',iz,1.4)) if iz else h;bp=N_.new('ShaderNodeBump');bp.inputs['Distance'].default_value=.0016;bp.inputs['Strength'].default_value=.7;L(h,bp.inputs['Height']);L(bp.outputs[0],b.inputs['Normal'])
        if isi:b.inputs['Emission Color'].default_value=(*(isr or renk),1);b.inputs['Emission Strength'].default_value=isi
        m.use_backface_culling=False;M.append(m);return b
    p=P.get('pur',.34);yeni('plaka',rk(P['plaka']),P.get('met',1.),p,1.);yeni('kenar',ky,1.,.26);yeni('kumas',rk(P['kumas']),0,.86,1.,dk='B',sk=9.,kab=1.);yeni('deri',rk(P.get('deri','17130f')),0,.62,sk=7.)
    for ad,r,e in(('tas',P['tas'],P.get('tisi',.5)),('kor',P['kor'],P.get('kisi',2.5))):
        b=yeni(ad,rk(r),0,.10,isi=e,isr=rk(r),kab=0.);b.inputs['Roughness'].links and M[-1].node_tree.links.remove(b.inputs['Roughness'].links[0]);b.inputs['Roughness'].default_value=.06;b.inputs['Coat Weight'].default_value=1.
    yeni('kumas2',rk(P['kumas2']),0,.88,dk='B',sk=9.,kab=1.);yeni('emaye',rk(P['plaka2']),P.get('met2',1.),P.get('pur2',.30),.8)
    return M
def ag_yap(ad,g,M,B,kol=None):
    c=g['c'];o=ag(ad,g['p'],g['t'],g['uv'],None,kol);m=o.data;a=m.color_attributes.new('renk','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[c[:,3],c[:,1],c[:,2],np.ones(len(c))].astype('f4').ravel())
    for x in M:m.materials.append(x)
    m.polygons.foreach_set('material_index',np.rint(c[g['t'][:,0],0]).astype(int));m.normals_split_custom_set_from_vertices(xyz(g['n']).tolist())
    for j,n in enumerate(B.ad):
        i=np.nonzero(g['W'][:,j]>.004)[0]
        if len(i):
            v=o.vertex_groups.new(name=n)
            for k in i:v.add([int(k)],float(g['W'][k,j]),'REPLACE')
    return o
def pisir(D,obj,gv,orn=28,uz=.13):
    """köşe gölgesi: BVH'ye ışın atılır; takımın kendisi ve gövde birbirini karartır, uzaktaki yüzey az etkiler. Yüzün iki yanından açık olanı sayılır."""
    from mathutils.bvhtree import BVHTree
    P=[];F=[];n=0
    for g in D.values():P.append(g['p']);F.append(g['t']+n);n+=len(g['p'])
    for o in gv.values():
        m=o.data;v=np.zeros(len(m.vertices)*3,'f4');m.vertices.foreach_get('co',v);v=v.reshape(-1,3);P.append(np.stack([v[:,0],v[:,2],-v[:,1]],1));t=np.zeros(len(m.loops),int);m.loops.foreach_get('vertex_index',t);F.append(t.reshape(-1,3)+n);n+=len(v)
    T=BVHTree.FromPolygons(np.concatenate(P).tolist(),np.concatenate(F).tolist());i=np.arange(orn)+.5;ph=np.pi*(1+5**.5)*i;z=1-i/orn;r=np.sqrt(1-z*z);Y_=np.stack([r*np.cos(ph),r*np.sin(ph),z],1);Y_=unit(Y_+[0,0,.35]);ag_=Y_[:,2]/Y_[:,2].sum();rc=T.ray_cast
    for y,g in D.items():
        anah=np.round(np.c_[g['p']*4000,g['n']*4]).astype(int);_,ilk,ters=np.unique(anah,axis=0,return_index=True,return_inverse=True);ters=ters.ravel();p=g['p'][ilk];nn=unit(g['n'][ilk]);x=unit(np.cross(nn,np.where(np.abs(nn[:,1:2])<.9,[[0,1.,0]],[[1.,0,0]])));q=np.cross(nn,x);v=np.zeros(len(p))
        yon=Y_[None,:,0:1]*x[:,None]+Y_[None,:,1:2]*q[:,None]+Y_[None,:,2:3]*nn[:,None]
        def ac(k,s):
            t=0.;o=Vector(p[k]+nn[k]*.0035*s)
            for d,w in zip((yon[k] if s>0 else yon[k]-2*nn[k]*(yon[k]@nn[k])[:,None]).tolist(),ag_):
                h=rc(o,d,uz)[3];t+=w*(1. if h is None else min(1.,(h/uz)**.7))
            return t
        for k in range(len(p)):
            t=ac(k,1);v[k]=t if t>.45 else max(t,ac(k,-1))
        v=v[ters];'--say' in sys.argv and print(y,'gölge',np.percentile(v,(5,25,50,75,95)).round(2));c=g['c'];c[:,2]=np.clip(c[:,2]*yum(.05,.92,v),0,1);obj[y].data.color_attributes['renk'].data.foreach_set('color',np.c_[c[:,3],c[:,1],c[:,2],np.ones(len(c))].astype('f4').ravel())
def iskelet(B,kol=None):
    """oyunun 53 kemiği (dinlenme duruşu): .blend içinde poz denemek için"""
    a=bpy.data.armatures.new('iskelet');o=bpy.data.objects.new('iskelet',a);(kol or bpy.context.scene.collection).objects.link(o);bpy.context.view_layer.objects.active=o;bpy.ops.object.mode_set(mode='EDIT')
    for n in B.ad:b=a.edit_bones.new(n);b.head=xyz(B.k[n]);b.tail=b.head+Vector((0,0,.05))
    bpy.ops.object.mode_set(mode='OBJECT');o.hide_render=True;return o
HIZ='--hizli' in sys.argv
def simge(s,kod,obj,gv,n=192):
    """çanta simgesi: yalnız eşyanın kendisi, saydam zemin; atlas.py bunları tek sayfada toplar"""
    from bpy_extras.object_utils import world_to_camera_view as wc
    gor=[o for y,o in obj.items() if y in('armor','belt','helm')]
    for o in[*obj.values(),*gv.values()]:o.hide_render=o not in gor
    s.render.film_transparent=True;p=np.concatenate([np.array([v.co for v in o.data.vertices]) for o in gor]);a,b=p.min(0),p.max(0);h=(a+b)/2;m='helm' in obj
    a=math.radians(30 if m else 22);yan=np.abs((p[:,0]-h[0])*math.cos(a)+(p[:,1]-h[1])*math.sin(a));r=max(np.percentile(yan,99.5)*(1. if m else .92),(p[:,2].max()-p[:,2].min())/2)*1.06;cek(s,CIK/f'{kod}_simge.png',(h[0],h[2],-h[1]),r*85/18,math.degrees(a),n,n,48,yuk=6);s.render.film_transparent=False
    for o in[*obj.values(),*gv.values()]:o.hide_render=False
def yap(kod,cekim=True,glb=True,blend=False,orn=28):
    if HIZ:orn=12
    t0=time.time();tur=kod[2:4];cls='sovalye' if tur[0]=='K' else 'cadi';mod=importlib.import_module(MOD[tur]);D={y:p.coz() for y,p in mod.kur(kod).items() if p.parca};B=mod.Y.B;P=PAL[kod]
    s=bos();giz={'KA':('yg_govde','yg_etek'),'WA':('yg_govde','yg_etek'),'KH':('yg_sac',),'WH':('yg_topuz',) if P.get('sacsiz') else()}[tur];gv=govde(cls,giz);M=malzemeler(P);obj={y:ag_yap(kod+'_'+y,g,M,B) for y,g in D.items()};pisir(D,obj,gv,orn);n={y:len(g['t']) for y,g in D.items()}
    if glb:HED.mkdir(exist_ok=True);yaz(HED/f'{kod}.glb',B,D);ek(HED/f'{kod}.glb',kod,P)
    if cekim:
        isik(s)
        if tur[1]=='A':
            for a in(0,180,90,28):cek(s,CIK/f'{kod}_{a}.png',(0,.97 if cls=='sovalye' else .89,0),5.3,a,*((420,650,14) if HIZ else(620,960,40)),yuk=4 if a==28 else 0)
        else:
            y=1.70 if cls=='sovalye' else 1.58
            for a in(0,90,180,32):cek(s,CIK/f'{kod}_{a}.png',(0,y,.03),1.75,a,*((420,474,14) if HIZ else(620,700,40)),yuk=4 if a==32 else 0)
    if '--simge' in sys.argv:isik(s) if not cekim else None;simge(s,kod,obj,gv)
    if blend:
        ar=iskelet(B)
        for o in obj.values():o.parent=ar;m=o.modifiers.new('iskelet','ARMATURE');m.object=ar
        gm=bpy.data.materials.new('manken');gm.diffuse_color=(.3,.27,.25,1)  # beden yalnız ölçü mankeni: doku taşımaz
        for o in gv.values():o.data.materials.clear();o.data.materials.append(gm);o.name='manken_'+o.name
        bpy.ops.outliner.orphans_purge(do_recursive=True);bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=str(CIK/f'{kod}.blend'),compress=True)
    print('BİTTİ',kod,n,sum(n.values()),f'{time.time()-t0:.0f} sn',flush=True)
def ek(yol,kod,P):
    """palet ve aura ayarı GLB'nin içinde gider: asset.extras"""
    import struct
    b=yol.read_bytes();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);j['asset']['generator']='kul-mahzeni kutsal kusam';j['asset']['extras']=dict(kod=kod,**P);t=json.dumps(j,separators=(',',':'),ensure_ascii=False).encode();t+=b' '*(-len(t)%4);g=b[20+n:]
    yol.write_bytes(struct.pack('<4sII',b'glTF',2,20+len(t)+len(g))+struct.pack('<I4s',len(t),b'JSON')+t+g)
if __name__=='__main__':
    a=[x for x in sys.argv[1:] if x[0]!='-'];o=[x for x in sys.argv if x[:2]=='--']
    for k in a or PAL:yap(k,'--cek' in o,'--glb' in o,'--blend' in o)
