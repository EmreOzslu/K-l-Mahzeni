"""UV atlası + yüksekten düşüğe pişirme: pisir.py WHO uv | pisir.py WHO renk|orm|norm"""
import sys,json,math,numpy as np,bpy,bmesh,time
OUT=__import__('os').path.join(__import__('os').environ.get('KM_OUT','qa_out/taban'),'');WHO,IS=sys.argv[1:3];C=bpy.context;D=bpy.data;T0=time.time()
AT=dict(A=dict(bas=1.6,goz=3.,el=1.1,kiyafet=.55,sac=.85,eldiven=.75,cizme=.75),B=dict(govde=1.,tuy=.75,etek=.85))
SM=(sys.argv[3] if len(sys.argv)>3 else 'CONCAVE');MG=.0014
bpy.ops.wm.open_mainfile(filepath=OUT+('l_%s.blend' if IS=='uv' else 'u_%s.blend')%WHO);S=C.scene
def aktif(L):
    bpy.ops.object.select_all(action='DESELECT');[o.select_set(True) for o in L];C.view_layer.objects.active=L[-1]
if IS=='uv':
    for a,gr in AT.items():
        L=[D.objects['LG_'+g] for g in gr if 'LG_'+g in D.objects]
        for o in L:
            g=o.name[3:];o.data.uv_layers.new(name='uv');aktif([o])
            if g in('bas','kiyafet','el'):
                bm=bmesh.new();bm.from_mesh(o.data);yc=np.mean([v.co.y for v in bm.verts])
                # dikiş: arka orta hat, kol/bacak içi
                for ed in bm.edges:
                    p,q=ed.verts[0].co,ed.verts[1].co;m=(p+q)/2
                    if g=='bas':ed.seam=bool((p.x<=0)!=(q.x<=0) and m.y>yc)
                    elif g=='kiyafet':ed.seam=bool(((p.x<=0)!=(q.x<=0)) or (abs(m.x)>.17 and m.z>1.1 and (p.y<=-.02)!=(q.y<=-.02) and len(ed.link_faces)>0 and ed.link_faces[0].normal.z<0) or (m.z<1.02 and ((abs(p.x)<=.10)!=(abs(q.x)<=.10)) and m.y>0))
                    else:ed.seam=bool((ed.verts[0].normal.z>0)!=(ed.verts[1].normal.z>0))
                bm.to_mesh(o.data);bm.free();bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.unwrap(method='ANGLE_BASED',margin=.002)
            else:
                bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(80),island_margin=.0)
            if g in('govde','tuy','etek','eldiven','cizme'):bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.seams_from_islands();bpy.ops.uv.unwrap(method='ANGLE_BASED',margin=.0)
            bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.average_islands_scale();bpy.ops.object.mode_set(mode='OBJECT')
            if g=='bas':
                # yüze geniş yer veren silindir açılımı: ön ±75° genişliğin %72'si, çene-alın arası yüksekliğin %70'i
                K_=json.load(open(OUT+'k_%s.json'%WHO));ez=K_['e'][2];me=o.data;co=np.array([tuple(v.co) for v in me.vertices]);y0,y1=co[:,1].min(),co[:,1].max();yc=y0*.40+y1*.60;an=np.arctan2(co[:,0],-(co[:,1]-yc))
                fa=np.radians([-180,-75,75,180]);fu=np.array([0,.14,.86,1.])*.30;z0,z1=co[:,2].min(),co[:,2].max();fz=np.array([z0,ez-.125,ez+.055,z1]);fv=np.array([0,.14,.86,1.])*.27
                r_=np.hypot(co[:,0],co[:,1]-yc);zz=co[:,2]-np.where(co[:,2]<ez-.08,np.clip(.075-r_,0,.05)*.5,0)
                u=np.empty((len(me.loops),2));lv=np.array([l.vertex_index for l in me.loops])
                for p in me.polygons:
                    li=list(p.loop_indices);a_=an[lv[li]].copy()
                    if a_.max()-a_.min()>math.pi:a_[a_<0]+=2*math.pi
                    ex=np.where(a_>math.pi,(a_-math.pi)*fu[1]/np.radians(105),0);u[li,0]=np.interp(np.minimum(a_,math.pi),fa,fu)+ex;u[li,1]=np.interp(zz[lv[li]],fz,fv)
                me.uv_layers['uv'].data.foreach_set('uv',u.astype('f').ravel())
            # gerçek ölçü: uv alanı = yüzey alanı × ağırlık²
            me=o.data;me.calc_loop_triangles();u=np.empty(len(me.loops)*2,'f');me.uv_layers['uv'].data.foreach_get('uv',u);u=u.reshape(-1,2);tl=np.array([t.loops for t in me.loop_triangles]);a3=sum(t.area for t in me.loop_triangles)
            q=u[tl];d1=q[:,1]-q[:,0];d2=q[:,2]-q[:,0];a2=np.abs(d1[:,0]*d2[:,1]-d1[:,1]*d2[:,0]).sum()/2;u=u*math.sqrt(a3/a2)*gr[g]
            me.uv_layers['uv'].data.foreach_set('uv',u.ravel())
        aktif(L);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.pack_islands(rotate=True,margin_method='FRACTION',margin=MG,shape_method=SM);bpy.ops.object.mode_set(mode='OBJECT')
        ar=0
        for o in L:
            me=o.data;u=np.empty(len(me.loops)*2,'f');me.uv_layers['uv'].data.foreach_get('uv',u);q=u.reshape(-1,2)[np.array([t.loops for t in me.loop_triangles])];d1=q[:,1]-q[:,0];d2=q[:,2]-q[:,0];k=np.abs(d1[:,0]*d2[:,1]-d1[:,1]*d2[:,0]).sum()/2;ar+=k;print(a,o.name,'%.1f%%'%(k*100),'px/m',round(2048*math.sqrt(k/sum(t.area for t in me.loop_triangles))))
        print(a,'doluluk',round(ar,3))
    bpy.ops.wm.save_as_mainfile(filepath=OUT+'u_%s.blend'%WHO);print('UV',time.time()-T0);sys.exit()
# --- pişirme
HI=json.load(open(OUT+'l_%s.json'%WHO))['HI'];S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=2;S.cycles.use_denoising=False;S.render.bake.margin=0
def hafif(nt):
    for n in nt.nodes:
        if n.type=='BEVEL':n.samples=2
        elif n.type=='AMBIENT_OCCLUSION':n.samples=3
        elif n.type=='GROUP' and n.node_tree:hafif(n.node_tree)
for o in list(D.objects):
    if o.type=='CURVES':D.objects.remove(o)
def kaynak(m):
    hafif(m.node_tree)
    nt=m.node_tree;out=next((n for n in nt.nodes if n.type=='OUTPUT_MATERIAL' and n.is_active_output),None);bs=next((n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not bs or not out:print('PRINCIPLED YOK',m.name);return
    em=nt.nodes.new('ShaderNodeEmission');L=nt.links
    def al(nm):
        s=bs.inputs[nm]
        return (s.links[0].from_socket,None) if s.is_linked else (None,s.default_value)
    if IS=='renk':
        s,v=al('Base Color')
        if s:L.new(s,em.inputs[0])
        else:em.inputs[0].default_value=tuple(v)
    else:
        c=nt.nodes.new('ShaderNodeCombineColor');ao=nt.nodes.new('ShaderNodeAmbientOcclusion');ao.samples=8;ao.inputs['Distance'].default_value=.05;L.new(ao.outputs['AO'],c.inputs[0])
        for i,nm in((1,'Roughness'),(2,'Metallic')):
            s,v=al(nm)
            if s:L.new(s,c.inputs[i])
            else:c.inputs[i].default_value=v
        L.new(c.outputs[0],em.inputs[0])
    L.new(em.outputs[0],out.inputs[0])
if IS!='norm':
    for m in D.materials:
        if m.node_tree:kaynak(m)
for o in D.objects:o.hide_render=True
EX=dict(bas=.006,goz=.0006,el=.006,kiyafet=.022,govde=.015,tuy=.004,etek=.013,eldiven=.018,cizme=.018)
import os
for a,gr in AT.items():
    if a not in os.environ.get('YALNIZ','AB'):continue
    im=D.images.new('at'+a,2048,2048,alpha=True,float_buffer=False);im.colorspace_settings.name='sRGB' if IS=='renk' else 'Non-Color';im.generated_color=(0,0,0,0);
    mt=D.materials.new('hedefm'+a);mt.use_nodes=True;tn=mt.node_tree.nodes.new('ShaderNodeTexImage');tn.image=im;mt.node_tree.nodes.active=tn
    for g in gr:
        o=D.objects.get('LG_'+g)
        if not o or g=='sac':continue
        o.data.materials.clear();o.data.materials.append(mt);o.hide_render=False;hs=[D.objects[n] for n in HI.get(g,[]) if n in D.objects]
        if len(hs)>1:
            if g=='el' or any(h.name in HI.get('el',[]) for h in hs):pass
            else:
                for h in hs:h.hide_render=False;h.hide_set(False);h.modifiers.clear()
                aktif(hs);bpy.ops.object.convert(target='MESH');bpy.ops.object.join();hs=[C.object]
        for h in hs:h.hide_render=False;h.hide_set(False)
        aktif(hs+[o]);k=dict(type='NORMAL' if IS=='norm' else 'EMIT',use_selected_to_active=True,cage_extrusion=EX[g],max_ray_distance=EX[g]*2+.006,use_clear=False,margin=0)
        try:bpy.ops.object.bake(**k)
        except RuntimeError as er:print('HATA',g,str(er)[:200])
        for h in hs:h.hide_render=True
        o.hide_render=True;print(WHO,IS,g,round(time.time()-T0,1),flush=True)
    im.filepath_raw=OUT+'b_%s_%s_%s.png'%(WHO,a,IS);im.file_format='PNG';im.save()
print('BİTTİ',time.time()-T0)
