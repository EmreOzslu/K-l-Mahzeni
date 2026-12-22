import sys,json,struct,io,math,re,numpy as np,bpy
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from hedef import *
from PIL import Image
OUT=__import__('os').path.join(__import__('os').environ.get('KM_OUT','qa_out/taban'),'');WHO,HD=sys.argv[1:3];D=bpy.data
bpy.ops.wm.open_mainfile(filepath=OUT+'u_%s.blend'%WHO);BN=json.load(open(OUT+'l_%s.json'%WHO))['BN'];j0,bn=oku('assets/hero/%s.glb'%WHO);sk=j0['skins'][0];jn=[j0['nodes'][i]['name'] for i in sk['joints']];mp=np.array([jn.index(b) for b in BN])
buf=bytearray();bv=[];ac=[]
def koy(b,t=None):
    while len(buf)%4:buf.append(0)
    v=dict(buffer=0,byteOffset=len(buf),byteLength=len(b));buf.extend(b);
    if t:v['target']=t
    bv.append(v);return len(bv)-1
def acc(a,ct,ty,t=34962,norm=False,mm=False):
    q=dict(bufferView=koy(a.tobytes(),t),componentType=ct,count=len(a),type=ty)
    if norm:q['normalized']=True
    if mm:q['min']=a.min(0).tolist();q['max']=a.max(0).tolist()
    ac.append(q);return len(ac)-1
def al(o,n,k):
    d=o.data.attributes[n].data;a=np.empty(len(d)*k,'f');d.foreach_get('vector' if k==3 else 'color',a);return a.reshape(-1,k)
PR=dict(yg_base=('A',['bas','goz','el','kiyafet']),yg_sac=('A',['sac']),yg_topuz=('A',['sac']),yg_eldiven=('A',['eldiven']),yg_cizme=('A',['cizme']),yg_govde=('B',['govde','tuy']),yg_etek=('B',['etek']))
ms=[];nd=[];tt=0
for nm,(at,gs) in PR.items():
    VV=[];II=[];of=0
    for g in gs:
        o=D.objects.get('LG_'+g)
        if not o:continue
        me=o.data;me.calc_loop_triangles();h=al(o,'hedef',3).astype(float);ix=al(o,'kix',4).round().astype(int);w=al(o,'kwt',4);u=np.empty(len(me.loops)*2,'f');me.uv_layers['uv'].data.foreach_get('uv',u);u=u.reshape(-1,2);tv=np.array([t.vertices for t in me.loop_triangles]);tl=np.array([t.loops for t in me.loop_triangles])
        fn=np.cross(h[tv[:,1]]-h[tv[:,0]],h[tv[:,2]]-h[tv[:,0]]);tv=tv[np.linalg.norm(fn,axis=1)>1e-10];tl=tl[np.linalg.norm(fn,axis=1)>1e-10];fn=fn[np.linalg.norm(fn,axis=1)>1e-10]
        n=np.zeros_like(h);hep=(tv,tl,fn)
        # açı ağırlıklı normal
        fu=fn/np.linalg.norm(fn,axis=1,keepdims=True)
        for a in range(3):
            p=h[tv[:,a]];q=h[tv[:,(a+1)%3]]-p;r=h[tv[:,(a+2)%3]]-p;an=np.arccos(np.clip((q*r).sum(1)/np.maximum(np.linalg.norm(q,axis=1)*np.linalg.norm(r,axis=1),1e-12),-1,1));np.add.at(n,tv[:,a],fu*an[:,None])
        n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
        if g=='sac':
            KJ=json.load(open(OUT+'k_%s.json'%WHO));t0=np.array([tuple(v.co) for v in me.vertices])[tv].mean(1);tz=(t0[:,2]>KJ['e'][2]+.114)|(t0[:,1]>KJ['hy']+.092)|(t0[:,2]<KJ['nz']+.02);tz=tz if WHO=='cadi' else np.zeros(len(tv),bool);m_=tz if nm=='yg_topuz' else ~tz;tv=tv[m_];tl=tl[m_]
            if not len(tv):continue
        key=np.column_stack((tv.ravel(),np.round(u[tl.ravel()]*65535).astype(int)));un,first,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);vi=un[:,0];uu=u[tl.ravel()[first]]
        VV.append((h[vi],n[vi],uu,mp[ix[vi]],w[vi]));II.append(inv.reshape(-1)+of);of+=len(vi)
    if not VV:continue
    p,n,u,jx,w=[np.concatenate(q) for q in zip(*VV)];I=np.concatenate(II);tt+=len(I)//3
    p=np.column_stack((p[:,0],p[:,2],-p[:,1])).astype('<f4');n=np.column_stack((n[:,0],n[:,2],-n[:,1])).astype('<f4');u=np.column_stack((u[:,0],1-u[:,1])).astype('<f4')
    wi=np.floor(w*255+.5).astype(int);wi[:,0]+=255-wi.sum(1);jx=np.where(wi>0,jx,0)
    at_=dict(POSITION=acc(p,5126,'VEC3',mm=True),NORMAL=acc(n,5126,'VEC3'),TEXCOORD_0=acc(u,5126,'VEC2'),JOINTS_0=acc(jx.astype('u1'),5121,'VEC4'),WEIGHTS_0=acc(wi.astype('u1'),5121,'VEC4',norm=True))
    ms.append(dict(name=nm,primitives=[dict(attributes=at_,indices=acc(I.astype('<u2' if of<65536 else '<u4'),5123 if of<65536 else 5125,'SCALAR',34963),material=0 if at=='A' else 1)]));print(nm,len(p),len(I)//3,p.min(0).round(3),p.max(0).round(3))
im=[];tx=[]
def resim(f,q,boy=None):
    m=Image.open(OUT+f).convert('RGB')
    if boy:m=m.resize((boy,boy),Image.LANCZOS)
    b=io.BytesIO();m.save(b,'WEBP',quality=q,method=6);im.append(dict(bufferView=koy(b.getvalue()),mimeType='image/webp',name=f[2:-4]));tx.append(dict(sampler=0,extensions=dict(EXT_texture_webp=dict(source=len(im)-1))));print(f,len(b.getvalue())//1024,'KB');return len(tx)-1
mt=[]
for k in'AB':
    a=resim('f_%s_%s_renk.png'%(WHO,k),84);b=resim('f_%s_%s_norm.png'%(WHO,k),70);c=resim('f_%s_%s_orm.png'%(WHO,k),76,1024)
    mt.append(dict(name='Yeni'+k,doubleSided=k=='B',pbrMetallicRoughness=dict(baseColorTexture=dict(index=a),metallicRoughnessTexture=dict(index=c),metallicFactor=1,roughnessFactor=1),normalTexture=dict(index=b),occlusionTexture=dict(index=c)))
a=j0['accessors'][sk['inverseBindMatrices']];v=j0['bufferViews'][a['bufferView']];s=v.get('byteOffset',0)+a.get('byteOffset',0);ibm=np.frombuffer(bn[s:s+64*a['count']],'<f4').reshape(-1,16)
ib=acc(ibm,5126,'MAT4',None)
# iskelet düğümleri aynen; eski ağ düğümleri çıkar
eski=j0['nodes'];tut=[i for i,x in enumerate(eski) if 'mesh' not in x];yn={i:k for k,i in enumerate(tut)};nodes=[]
for i in tut:
    x=dict(eski[i]);c=[yn[q] for q in x.get('children',[]) if q in yn];x.pop('children',None);x.pop('extras',None)
    if c:x['children']=c
    nodes.append(x)
par=next((i for i,x in enumerate(eski) if any('mesh' in eski[c] and 'skin' in eski[c] for c in x.get('children',[]))),None);base=len(nodes)
nodes+=[dict(name=m['name'],mesh=i,skin=0) for i,m in enumerate(ms)];yeni=list(range(base,len(nodes)));sc=[yn[i] for i in j0['scenes'][0]['nodes'] if i in yn]
if par is not None:nodes[yn[par]]['children']=nodes[yn[par]].get('children',[])+yeni
else:sc+=yeni
G=dict(asset=dict(version='2.0',generator='kul-mahzeni referans.py'),scene=0,scenes=[dict(nodes=sc)],nodes=nodes,meshes=ms,skins=[dict(joints=[yn[i] for i in sk['joints']],inverseBindMatrices=ib,**({'skeleton':yn[sk['skeleton']]} if sk.get('skeleton') in yn else {}))],materials=mt,textures=tx,images=im,samplers=[dict(magFilter=9729,minFilter=9987,wrapS=33071,wrapT=33071)],accessors=ac,bufferViews=bv,buffers=[dict(byteLength=0)],extensionsUsed=['EXT_texture_webp'],extensionsRequired=['EXT_texture_webp'])
while len(buf)%4:buf.append(0)
G['buffers'][0]['byteLength']=len(buf);js=json.dumps(G,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
open(HD,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(js)+len(buf))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+bytes(buf));print('GLB',tt,'üçgen',(28+len(js)+len(buf))//1024,'KB')
