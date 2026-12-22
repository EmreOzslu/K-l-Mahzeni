import sys,os
exec(open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'lib.py')).read())
_s=open(R0+'sovalye.py').read();PLATE=_s[_s.index("VG = {g.index"):_s.index("# ---------------- kabuk")]+_s[_s.index("PARTS = []; SLOT"):_s.index("def cloth(")]
PLATE=PLATE.replace("return out[:60]","return out[:140]")
def aim(arm,b,to,deg):
    """kemiği hedef yöne en çok deg kadar çevirir (duruş)"""
    pb=arm.pose.bones[b];d=(pb.tail-pb.head).normalized();to=Vector(to).normalized();a=min(math.radians(deg),d.angle(to));ax_=d.cross(to).normalized();h=pb.head.copy()
    pb.matrix=Matrix.Translation(h)@Matrix.Rotation(a,4,ax_)@Matrix.Translation(-h)@pb.matrix;C.view_layer.update()
def twist(arm,b,deg):
    pb=arm.pose.bones[b];h=pb.head.copy();d=(pb.tail-pb.head).normalized();pb.matrix=Matrix.Translation(h)@Matrix.Rotation(math.radians(deg),4,d)@Matrix.Translation(-h)@pb.matrix;C.view_layer.update()
def pose(arm,ob,J,f):
    sel(arm);bpy.ops.object.mode_set(mode='POSE');f(arm);bpy.ops.object.mode_set(mode='OBJECT')
    sel(ob);bpy.ops.object.modifier_apply(modifier='arm');sel(arm);bpy.ops.object.mode_set(mode='POSE');bpy.ops.pose.armature_apply(selected=False);bpy.ops.object.mode_set(mode='OBJECT')
    q=ob.modifiers.new('arm','ARMATURE');q.object=arm
    for b in arm.data.bones:J[b.name]=(b.head_local.copy(),b.tail_local.copy())
def grid(nx,ny,f,m,name='Gr',keep=None,cyc=False):
    vs=[];uv=[];fs=[]
    for j in range(ny+1):
        for i in range(nx+(0 if cyc else 1)):vs.append(f(i/nx,j/ny));uv.append((i/nx,j/ny))
    w=nx if cyc else nx+1
    for j in range(ny):
        for i in range(nx):
            if keep and not keep((i+.5)/nx,(j+.5)/ny):continue
            a=j*w+i;b=j*w+(i+1)%w;fs.append((a,b,b+w,a+w))
    return meshob(name,vs,fs,m,uv)
def clean(o):
    bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(o.data);bm.free();return o
def collide(o,out=.009):
    m=o.modifiers.new('col','COLLISION');o.collision.thickness_outer=out;o.collision.thickness_inner=.02;o.collision.cloth_friction=8;return o
def sim(o,pin,fr=34,mass=.35,bend=.6,wind=None,q=6,grav=1.):
    vg=o.vertex_groups.new(name='pin');vg.add(pin,1.,'REPLACE');m=o.modifiers.new('cl','CLOTH');s=m.settings;s.quality=q;s.mass=mass;s.vertex_group_mass='pin';s.bending_stiffness=bend;s.tension_stiffness=s.compression_stiffness=18;s.shear_stiffness=6;s.air_damping=2.;s.effector_weights.gravity=grav
    m.collision_settings.distance_min=.006;m.collision_settings.collision_quality=3;m.point_cache.frame_end=fr+5
    fo=None
    if wind:
        bpy.ops.object.effector_add(type='WIND',location=(0,0,1));fo=C.object;fo.rotation_euler=Vector(wind[0]).to_track_quat('Z','Y').to_euler();fo.field.strength=wind[1];fo.field.noise=2.;fo.field.flow=0
    S.frame_set(1)
    for f in range(2,fr+1):S.frame_set(f)
    dg=C.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
    if fo:bpy.data.objects.remove(fo)
    S.frame_set(1);return smooth(o)
def ragged(o,rag,sc=7,seed=0.,holes=0.):
    """etek ucunu gürültüyle yırt"""
    bm=bmesh.new();bm.from_mesh(o.data);l=bm.loops.layers.uv['k'];D=[]
    for f in bm.faces:
        u=sum(x[l].uv.x for x in f.loops)/len(f.loops);t=sum(x[l].uv.y for x in f.loops)/len(f.loops)
        n=.5+.5*MN.noise(V(u*sc,seed,0))+.35*MN.noise(V(u*sc*4.3,seed,3))+.2*MN.noise(V(u*sc*11,seed,8))
        if t>1-rag*max(0.05,n) or(holes and t>.6 and MN.noise(V(u*sc*2.4,t*13,seed+20))>1-holes*(t-.4)):D.append(f)
    bmesh.ops.delete(bm,geom=D,context='FACES')
    for _ in range(3):bmesh.ops.smooth_vert(bm,verts=[v for v in bm.verts if v.is_boundary],factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
    bm.to_mesh(o.data);bm.free();return o
def strands(name,cs,rad,m,tip=.15):
    hc=bpy.data.hair_curves.new(name);hc.add_curves([len(c) for c in cs]);P=np.concatenate([np.array(c,'f') for c in cs]);hc.attributes['position'].data.foreach_set('vector',P.ravel())
    ra=hc.attributes.get('radius') or hc.attributes.new('radius','FLOAT','POINT');ra.data.foreach_set('value',np.concatenate([rad*(1-(1-tip)*np.linspace(0,1,len(c))**1.5) for c in cs]).astype('f'))
    hc.materials.append(m);return link(bpy.data.objects.new(name,hc))
def hairmat(name,c,rough=.28,rnd=.25):
    m=bpy.data.materials.new(name);m.use_nodes=True;N=m.node_tree.nodes;N.clear();h=N.new('ShaderNodeBsdfHairPrincipled');o=N.new('ShaderNodeOutputMaterial');m.node_tree.links.new(h.outputs[0],o.inputs[0]);h.parametrization='COLOR';h.inputs['Color'].default_value=c;h.inputs['Roughness'].default_value=rough;h.inputs['Radial Roughness'].default_value=.4;h.inputs['Random Roughness'].default_value=rnd
    return m
def mix3(a,b,t):return a+(b-a)*t
def sst(a,b,x):t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
def hi(o,n=2):
    """gövdenin sık örgülü kopyası (levhalar pürüzsüz çıksın)"""
    q=o.copy();q.data=o.data.copy();link(q);q.modifiers.clear();u=q.modifiers.new('u','SUBSURF');u.levels=n;apply_mods(q);return q
def fur(name,pts,L,m,per=9,down=1.,rad=.00045):
    cs=[]
    for p,n,fl in pts:
        cl=(n*.55+fl+V(random.gauss(0,.3),random.gauss(0,.3),random.gauss(0,.25))).normalized();l=L*random.uniform(.65,1.25)
        for _ in range(per):
            o=V(*(random.gauss(0,.0045) for _ in range(3)));d=(cl+V(*(random.gauss(0,.16) for _ in range(3)))).normalized();q=[]
            for k in range(7):
                t=k/6;q.append(tuple(p+o*(1-.6*t)+d*l*t+V(0,0,-1)*l*down*.55*t*t))
            cs.append(q)
    return strands(name,cs,rad,m,.1)
def final(obs=()):
    pass
