"""Blender (bpy) yanı: ağ kurma, malzeme, gölge pişirme, çekim. Eksen: GLB'nin Y-yukarı uzayı Blender'a (x,-z,y) olarak taşınır."""
import math,sys
from pathlib import Path
import numpy as np
import bpy
from mathutils import Vector
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'taban'/'zirh'))
from ortak import Glb,KOK
def bos():
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.preferences.addon_enable(module='cycles');s=bpy.context.scene;s.render.engine='CYCLES';return s
def xyz(p):p=np.asarray(p,float);return np.stack([p[...,0],-p[...,2],p[...,1]],-1)
def lin(h):c=[((h>>k)&255)/255 for k in(16,8,0)];return tuple(((x+.055)/1.055)**2.4 if x>.04045 else x/12.92 for x in c)
def ag(ad,p,t,uv=None,n=None,kol=None):
    m=bpy.data.meshes.new(ad);m.from_pydata(xyz(p).tolist(),[],np.asarray(t).tolist());m.update()
    li=np.zeros(len(m.loops),int);m.loops.foreach_get('vertex_index',li)
    if uv is not None:m.uv_layers.new(name='UVMap').data.foreach_set('uv',np.asarray(uv,'f4')[li].ravel())
    m.polygons.foreach_set('use_smooth',np.ones(len(m.polygons),bool))
    if n is not None:m.normals_split_custom_set_from_vertices(xyz(n).tolist())
    o=bpy.data.objects.new(ad,m);(kol or bpy.context.scene.collection).objects.link(o);return o
def govde(cls,gizle=(),kol=None):
    """oyundaki bedeni kendi dokusuyla getirir (yalnız çekim ve gölge için)"""
    g=Glb(KOK/f'assets/hero/{cls}_yeni.glb');T={};out={}
    def resim(i,renk):
        t=g.j['textures'][i];k=t.get('source',t.get('extensions',{}).get('EXT_texture_webp',{}).get('source'))
        if k not in T:
            im=g.j['images'][k];v=g.j['bufferViews'][im['bufferView']];o=v.get('byteOffset',0);f=Path(f'/tmp/bl/out/{cls}_{k}.'+im['mimeType'].split('/')[1]);f.write_bytes(g.b[o:o+v['byteLength']]);T[k]=bpy.data.images.load(str(f));T[k].colorspace_settings.name='sRGB' if renk else 'Non-Color'
        return T[k]
    for nd in g.j['nodes']:
        if 'mesh' not in nd or nd['name'] in gizle:continue
        q=g.j['meshes'][nd['mesh']]['primitives'][0];A=q['attributes'];uv=g.acc(A['TEXCOORD_0']).astype(float);uv[:,1]=1-uv[:,1];o=ag(nd['name'],g.acc(A['POSITION']),g.acc(q['indices']).reshape(-1,3),uv,g.acc(A['NORMAL'])[:,:3],kol);out[nd['name']]=o
        mt=g.j['materials'][q['material']];m=bpy.data.materials.new('b_'+nd['name']);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];pb=mt.get('pbrMetallicRoughness',{})
        def im(tx,renk):n=nt.nodes.new('ShaderNodeTexImage');n.image=resim(tx['index'],renk);return n
        if 'baseColorTexture' in pb:nt.links.new(im(pb['baseColorTexture'],1).outputs[0],b.inputs['Base Color'])
        if 'metallicRoughnessTexture' in pb:
            s=nt.nodes.new('ShaderNodeSeparateColor');nt.links.new(im(pb['metallicRoughnessTexture'],0).outputs[0],s.inputs[0]);nt.links.new(s.outputs[1],b.inputs['Roughness']);nt.links.new(s.outputs[2],b.inputs['Metallic'])
        if 'normalTexture' in mt:nm=nt.nodes.new('ShaderNodeNormalMap');nt.links.new(im(mt['normalTexture'],0).outputs[0],nm.inputs['Color']);nt.links.new(nm.outputs[0],b.inputs['Normal'])
        o.data.materials.append(m)
    return out
def isik(s,zemin=(.045,.043,.042),guc=1.):
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes['Background']
    # yumuşak stüdyo: yukarısı açık, altı koyu; metal bunu yansıtır
    tc=nt.nodes.new('ShaderNodeTexCoord');sp=nt.nodes.new('ShaderNodeSeparateXYZ');r=nt.nodes.new('ShaderNodeValToRGB');nt.links.new(tc.outputs['Generated'],sp.inputs[0]);mr=nt.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=-1;nt.links.new(sp.outputs[2],mr.inputs[0]);nt.links.new(mr.outputs[0],r.inputs[0])
    e=r.color_ramp.elements;e[0].position=.30;e[0].color=(.07,.066,.062,1);e[1].position=.85;e[1].color=(1.,1.,1.,1);x=e.new(.52);x.color=(.34,.33,.32,1);nt.links.new(r.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.9*guc
    lp=nt.nodes.new('ShaderNodeLightPath');b2=nt.nodes.new('ShaderNodeBackground');b2.inputs[0].default_value=(*zemin,1);mx=nt.nodes.new('ShaderNodeMixShader');nt.links.new(lp.outputs['Is Camera Ray'],mx.inputs[0]);nt.links.new(bg.outputs[0],mx.inputs[1]);nt.links.new(b2.outputs[0],mx.inputs[2]);nt.links.new(mx.outputs[0],nt.nodes['World Output'].inputs[0])
    L=[]
    for k,(yer,boy,g,c) in enumerate([((-1.9,-2.6,2.9),1.3,150,(1,.95,.88)),((2.4,-1.6,1.7),1.6,48,(.82,.9,1)),((1.7,2.6,2.6),1.1,120,(.9,.95,1)),((-2.2,2.0,2.0),1.1,80,(1,.9,.8))]):
        d=bpy.data.lights.new(f'i{k}','AREA');d.size=boy;d.energy=g*guc;d.color=c;o=bpy.data.objects.new(f'i{k}',d);s.collection.objects.link(o);o.location=yer;o.rotation_euler=(Vector((0,0,1.15))-Vector(yer)).to_track_quat('-Z','Y').to_euler();L.append(o)
    return L
def cek(s,yol,hedef,uz,aci,en,boy,orn=40,yuk=0.,lens=85):
    """aci: 0 ön, 90 karakterin solu, 180 arka · hedef: (x,y,z) GLB uzayı"""
    c=s.camera
    if not c:cd=bpy.data.cameras.new('c');c=bpy.data.objects.new('c',cd);s.collection.objects.link(c);s.camera=c
    c.data.lens=lens;h=Vector(xyz(hedef));a=math.radians(aci);y=math.radians(yuk);v=Vector((math.sin(a)*math.cos(y),-math.cos(a)*math.cos(y),math.sin(y)));c.location=h+v*uz;c.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler()
    r=s.render;r.resolution_x,r.resolution_y=en,boy;r.resolution_percentage=100;r.filepath=str(yol);r.image_settings.file_format='PNG';s.cycles.samples=orn;s.cycles.use_denoising=True;s.cycles.max_bounces=5;s.view_settings.view_transform="AgX";s.view_settings.look="AgX - Medium High Contrast";s.view_settings.exposure=.45;bpy.ops.render.render(write_still=True)
