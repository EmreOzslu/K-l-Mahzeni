"""python aktar.py KOD… → assets/kulsoy1135/<kod>.{bin,webp} + <kod>.json parçası. KOD: c01…c18 (canavar), b1…b9 (boss).
Yüksek ağ → köşe rengi (Cycles, taban renk × AO + ışıma) → sadeleştirme → xatlas → tek doku. Işıma dokunun alfa kanalında: 255 kapalı, 0 tam.
Kemik adları 760/860 düzeninde; parça sınırı üçgen üçgendir, her kesiğe iki yandan kapak konur."""
import sys,json,time,math,pathlib
K=pathlib.Path(__file__).resolve().parent;sys.path[:0]=[str(K.parent/'canavar'),str(K.parent/'boss')]
import numpy as np,bpy
import boya,fizik
import os
from yont import *
ARA=pathlib.Path(os.environ.get('ARA','/tmp/bl/oyun'));ARA.mkdir(exist_ok=True)
def bul(k):
    if k[0]=='c':
        n=int(k[1:]);M=__import__('yaratik_'+'abc'[(n-1)//6]);return getattr(M,f'c{n:02d}'),n
    n=int(k[1:]);return __import__(f'b{n}').kur,n
def cek_ao(bo,az=False):
    """Her malzeme: taban rengi × yumuşak AO, ışıma ayrı. İki pişirme için iki çıkış."""
    R=[]
    for m in bpy.data.materials:
        if not m.use_nodes:continue
        nt=m.node_tree;L=nt.links;b=nt.nodes.get('Principled BSDF');out=[q for q in nt.nodes if q.type=='OUTPUT_MATERIAL']
        if not b or not out:continue
        for q in nt.nodes:
            if q.type=='AMBIENT_OCCLUSION':q.samples=2 if az else 4
        e=nt.nodes.new('ShaderNodeEmission');ao=nt.nodes.new('ShaderNodeAmbientOcclusion');ao.samples=5 if az else 10;ao.inputs['Distance'].default_value=bo*.10;mx=nt.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=.82
        s=b.inputs['Base Color']
        if s.is_linked:L.new(s.links[0].from_socket,mx.inputs[6])
        else:mx.inputs[6].default_value=s.default_value[:]
        L.new(ao.outputs['AO'],mx.inputs[7]);L.new(mx.outputs[2],e.inputs[0])
        e2=nt.nodes.new('ShaderNodeEmission');g=b.inputs['Emission Strength'];c=b.inputs['Emission Color'];var=g.is_linked or g.default_value>0
        if c.is_linked:L.new(c.links[0].from_socket,e2.inputs[0])
        else:e2.inputs[0].default_value=c.default_value[:]
        if g.is_linked:L.new(g.links[0].from_socket,e2.inputs[1])
        else:e2.inputs[1].default_value=g.default_value
        R.append((m,nt,out[0],e,e2,var))
    return R
def pisir(s,obs,ad):
    for o in s.objects:o.select_set(False)
    for o in obs:
        a=o.data.color_attributes.get(ad) or o.data.color_attributes.new(ad,'FLOAT_COLOR','POINT');o.data.color_attributes.active_color=a;o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.bake(type='EMIT',target='VERTEX_COLORS')
def oku(o,ad):
    n=len(o.data.vertices);c=np.zeros(n*4,np.float32);o.data.color_attributes[ad].data.foreach_get('color',c);return c.reshape(-1,4)[:,:3]
def ag(o):
    me=o.data;n=len(me.vertices);v=np.zeros(n*3,np.float32);me.vertices.foreach_get('co',v);me.calc_loop_triangles();t=np.zeros(len(me.loop_triangles)*3,np.int32);me.loop_triangles.foreach_get('vertices',t);return v.reshape(-1,3),t.reshape(-1,3)
def metal(L):
    r=[]
    for o in L:
        q=o.data.materials[0].node_tree.nodes.get('Principled BSDF') if len(o.data.materials) and o.data.materials[0].use_nodes else None;r.append((float(q.inputs['Metallic'].default_value),float(q.inputs['Roughness'].default_value),float(q.inputs['Transmission Weight'].default_value)) if q else (0,.8,0))
    return r
def kur(k):
    t0=time.time();f,n=bul(k);s=boya.bos();s.render.threads=int(next((a[4:] for a in sys.argv if a.startswith('--t=')),3));Y=f();bpy.context.view_layer.update()
    fizik.kur(Y);mn,mx=Y.sinir();bo=float(mx[2]-max(mn[2],0));dg=bpy.context.evaluated_depsgraph_get()
    for o in list(Y.L):
        if o.modifiers:
            me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
    Y.L=[o for o in Y.L if len(o.data.polygons)]
    s.cycles.samples=1;s.render.bake.margin=0;R=cek_ao(bo,k[0]=='b')
    for m,nt,out,e,e2,var in R:nt.links.new(e.outputs[0],out.inputs[0])
    # tek ağ: Cycles her nesne için sahneyi baştan eşliyordu, bin nesnede süre buradan gidiyordu
    m0=[o.data.materials[0].name if len(o.data.materials) else '' for o in Y.L];ad=[o.name.split('.')[0] for o in Y.L];met=metal(Y.L);isili=any(var and m in o.data.materials[:] for o in Y.L for m,_,_,_,_,var in R)
    for o in s.objects:o.select_set(False)
    for i,o in enumerate(Y.L):
        if o.data.users>1:o.data=o.data.copy()
        n=len(o.data.vertices);q=o.data.attributes.new('sira','INT','POINT');q.data.foreach_set('value',np.full(n,i,np.int32));o.select_set(True)
    J=Y.L[0];bpy.context.view_layer.objects.active=J;bpy.ops.object.join();me=J.data
    pisir(s,[J],'C')
    for m,nt,out,e,e2,var in R:nt.links.new(e2.outputs[0],out.inputs[0])
    if isili:pisir(s,[J],'E')
    v,t=ag(J);b=len(v);g=np.zeros(b,np.int32);me.attributes['sira'].data.foreach_get('value',g);c=oku(J,'C');e=oku(J,'E') if isili else np.zeros((b,3),np.float32)
    w=np.argsort(g,kind='stable');ters=np.empty(b,np.int64);ters[w]=np.arange(b);t=ters[t];t=t[np.argsort(g[w][t[:,0]],kind='stable')];V,F,C,E,G=v[w],t,c[w],e[w],g[w]
    np.savez(ARA/f'{k}.npz',V=V,F=F,C=C,E=E,G=G)
    json.dump(dict(ad=ad,mal=m0,met=met,boy=bo,ic=getattr(Y,'ic','et'),B=[dict(ad=q['ad'],ust=q['ust'],tip=q['tip'],z=q['z'],s=q['s'],a=list(map(float,q['a'])),b=list(map(float,q['b']))) for q in Y.B],K=[dict(z=q['z'],s=int(q['s']),o=float(q['o']),kemik=q['kemik'],yer=list(map(float,q['yer'])),yon=list(map(float,q['yon']))) for q in Y.K],kem=[a for a,_ in Y.kem],bag=getattr(Y,'bag',{}),agirlik=getattr(Y,'agirlik',{}),sabit=list(getattr(Y,'sabit',{}))),open(ARA/f'{k}.json','w'),ensure_ascii=False)
    print(k,'pişti %.0f sn'%(time.time()-t0),'köşe %.2f M'%(b/1e6),'boy %.2f'%bo,sorted(set(ad)),flush=True)
if __name__=='__main__':
    for k in sys.argv[1:]:
        if not k.startswith('--'):kur(k)
