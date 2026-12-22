"""yüksek model → düşük parça grupları + kemik ağırlığı + oyun iskeletinin dinlenme pozu (l_WHO.blend, l_WHO.npz)"""
import sys,os,json,math,re,numpy as np,bpy,bmesh,random
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from hedef import *
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
OUT=__import__('os').path.join(__import__('os').environ.get('KM_OUT','qa_out/taban'),'');WHO=sys.argv[1];KN=WHO=='sovalye'
bpy.ops.wm.open_mainfile(filepath=OUT+'r_%s_tam.blend'%WHO);C=bpy.context;D=bpy.data
KJ=json.load(open(OUT+'k_%s.json'%WHO));K=KJ['k'];e=KJ['e'];nz=KJ['nz'];hy=KJ['hy']
S,_,_=iskelet('assets/hero/%s.glb'%WHO)
def sst(a,b,x):
    t=np.clip((np.asarray(x,float)-a)/(b-a),0,1);return t*t*(3-2*t)
def ad(o):return re.sub(r'\.\d+$','',o.name)
def aktif(o):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);C.view_layer.objects.active=o
def tri(o):o.data.calc_loop_triangles();return len(o.data.loop_triangles)
def azalt(o,n,yum=True):
    if tri(o)>n:
        bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.00025);bm.to_mesh(o.data);bm.free()
        for k in range(4):
            t=tri(o)
            if t<=n*1.05:break
            m=o.modifiers.new('d','DECIMATE');m.ratio=n/t;m.use_collapse_triangulate=True;aktif(o);bpy.ops.object.modifier_apply(modifier='d')
            t2=tri(o)
            if t2>n*1.3:  # saçak kırıntıları: küçük adaları at, inatçı kenarları kaynaştır
                bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0012*(k+1));bmesh.ops.dissolve_degenerate(bm,edges=bm.edges,dist=.0005);bm.to_mesh(o.data);bm.free()
        t=tri(o)
        if t>n*1.6:print('ÇOK',o.name,t,n)
    return o
_Y=[o for o in D.objects if ad(o)=='Hero' and o.type=='MESH'];_Y=min(_Y,key=lambda o:len(o.data.vertices));_Y.data.calc_loop_triangles();_YB=BVHTree.FromPolygons([v.co for v in _Y.data.vertices],[tuple(t.vertices) for t in _Y.data.loop_triangles])
def disyuz(o,az=400):
    """astarı at: yalnız dışarı bakan yüz"""
    bm=bmesh.new();bm.from_mesh(o.data);bm.normal_update();L=[f for f in bm.faces if f.normal.dot(_YB.find_nearest(f.calc_center_median())[1])<.05];bmesh.ops.delete(bm,geom=L,context='FACES')
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0003);bm.verts.ensure_lookup_table();seen=set();DEL=[]
    for v0 in bm.verts:
        if v0 in seen:continue
        st=[v0];seen.add(v0);cc=[]
        while st:
            x=st.pop();cc.append(x)
            for ed in x.link_edges:
                y=ed.other_vert(x)
                if y not in seen:seen.add(y);st.append(y)
        if len(cc)<az:DEL+=cc
    bmesh.ops.delete(bm,geom=DEL,context='VERTS');bmesh.ops.holes_fill(bm,edges=[q for q in bm.edges if q.is_boundary],sides=60);bm.to_mesh(o.data);bm.free();return o
def kopya(o,nm):
    q=o.copy();q.data=o.data.copy();C.scene.collection.objects.link(q);q.hide_render=False;q.name=nm;q.modifiers.clear()
    q.data.transform(q.matrix_world);q.matrix_world.identity();return q
# --- saç: tellerden hacim
def egri(o):
    c=o.data;p=np.empty(len(c.points)*3,'f');c.points.foreach_get('position',p);p=p.reshape(-1,3);of=np.array([x.first_point_index for x in c.curves]+[len(c.points)]);return p,of
def hacim(objs,nm,n,r=.0042,vx=.0026,adim=4,sec=None):
    P=[]
    for o in objs:
        p,of=egri(o);k=np.concatenate([np.arange(a,b,adim) for a,b in zip(of[:-1][::2],of[1:][::2])]);P.append(p[k])
    P=np.concatenate(P)
    if sec is not None:P=P[sec(P)]
    # tek başına uçan teller hacim yapmasın
    q=np.unique(np.round(P/.0016).astype(int),axis=0)*.0016
    kd=KDTree(len(q));[kd.insert(v,i) for i,v in enumerate(q.tolist())];kd.balance();
    me=D.meshes.new(nm);me.from_pydata(q.tolist(),[],[]);o=D.objects.new(nm,me);C.scene.collection.objects.link(o)
    g=D.node_groups.new('hac','GeometryNodeTree');g.interface.new_socket('G',in_out='INPUT',socket_type='NodeSocketGeometry');g.interface.new_socket('G',in_out='OUTPUT',socket_type='NodeSocketGeometry')
    a=g.nodes.new('NodeGroupInput');b=g.nodes.new('NodeGroupOutput');m=g.nodes.new('GeometryNodeMeshToPoints');v=g.nodes.new('GeometryNodePointsToVolume');w=g.nodes.new('GeometryNodeVolumeToMesh')
    m.inputs['Radius'].default_value=r
    try:v.resolution_mode='VOXEL_SIZE'
    except Exception:v.inputs['Resolution Mode'].default_value='Size'
    v.inputs['Voxel Size'].default_value=vx;v.inputs['Radius'].default_value=r;v.inputs['Density'].default_value=1
    g.links.new(a.outputs[0],m.inputs[0]);g.links.new(m.outputs[0],v.inputs[0]);g.links.new(v.outputs[0],w.inputs[0]);g.links.new(w.outputs[0],b.inputs[0])
    M=o.modifiers.new('h','NODES');M.node_group=g;aktif(o);bpy.ops.object.modifier_apply(modifier='h')
    s=o.modifiers.new('s','SMOOTH');s.iterations=7;s.factor=.5;bpy.ops.object.modifier_apply(modifier='s')
    # içte kalan kabukları at: en büyük bileşenler
    bm=bmesh.new();bm.from_mesh(o.data);bm.verts.ensure_lookup_table();seen=set();L=[]
    for v0 in bm.verts:
        if v0 in seen:continue
        st=[v0];seen.add(v0);cc=[]
        while st:
            x=st.pop();cc.append(x)
            for ed in x.link_edges:
                y=ed.other_vert(x)
                if y not in seen:seen.add(y);st.append(y)
        L.append(cc)
    L.sort(key=len,reverse=True)
    for cc in L:
        vol=sum((x.co.dot(x.normal)) for x in cc)
        if len(cc)<150:bmesh.ops.delete(bm,geom=cc,context='VERTS')
    bm.to_mesh(o.data);bm.free();print(nm,'hacim',tri(o));return azalt(o,n)
G={'bas':[],'goz':[],'el':[],'tuy':[],'kiyafet':[],'govde':[],'etek':[],'eldiven':[],'cizme':[],'sac':[]}
RIJ={}  # sert parçalar
AT={'Dikis','Percin','Isin','Dil','Torus','Simsek','T','Toka','rim'} # yalnız dokuya işlenir
HI={}
def grup(o):
    n=ad(o);b=np.array([list(q) for q in o.bound_box]);c=b.mean(0);m=o.data.materials[0].name if len(o.data.materials) and o.data.materials[0] else ''
    if n in('Beden','Goz') or m.startswith('Goz'):return 'bas'
    if m in('IzTen',):return 'bas'
    if n in('Gomlek','Pantol','Pantolon','Kapitone'):return 'kiyafet'
    if n in('Bilezik',) or m=='Gumus':return 'sac'
    if n=='Etek' or n in('Canta','Kapak','Ust','Dil2','Sarkan'):return 'etek'
    if m=='Simsek':return 'etek' if c[2]<1.05 else('kiyafet')
    if n in('Eldiven','Kolluk'):return 'eldiven'
    if n in('Bot','Cizme','Taban','Mans'):return 'cizme'
    if n=='Dizlik':return 'cizme'
    ex=.31 if not KN else .40
    if abs(c[0])>ex:return 'eldiven'
    if c[2]<(.55 if not KN else .73):return 'cizme'
    if c[2]<(1.135 if not KN else 1.245) and n not in('Korse',):return 'etek'
    return 'govde'
BUD=dict(Bot=1000,Cizme=1000,Bros=120,Canta=110,Kapak=90,Ust=30,DisYaka=320,IcYaka=160,Eldiven=620,Gomlek=1900,Kapitone=2300,Kolluk=360,Korse=800,Pantol=1800,Pantolon=1700,Taban=110,Etek=560,Bilezik=70,Dizlik=170,Atki=560,AtkiUc=420,Lame=150,Omuzluk=420,Omuz=110,Mans=230,Sarkan=60,Yama=130,Dil2=24)
for o in list(D.objects):
    if o.hide_render or o.type!='MESH':continue
    g='tuy' if ad(o)=='Tuyler' else 'goz' if (o.data.materials and o.data.materials[0] and o.data.materials[0].name.startswith('Goz')) else grup(o);n=ad(o)
    if not(n=='Simsek' and g=='kiyafet' and abs(sum(q[0] for q in o.bound_box)/8)>.13):HI.setdefault(g,[]).append(o.name)
    m=o.data.materials[0].name if o.data.materials and o.data.materials[0] else ''
    if n=='Beden':
        q=kopya(o,'L_ten');bm=bmesh.new();bm.from_mesh(q.data);hx=abs(K['hand_l']['h'][0])-.035
        zb=nz-.055 if not KN else nz-.03
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<zb or(abs(v.co.x)>.16 and abs(v.co.x)<hx)] if False else [v for v in bm.verts if not((v.co.z>zb and abs(v.co.x)<.12) or abs(v.co.x)>hx)],context='VERTS')
        el=bmesh.new();bm.to_mesh(q.data);bm.free();el.free()
        # yüz daha sık: göz-ağız çevresi 3 kat
        bas=kopya(q,'L_bas');bm=bmesh.new();bm.from_mesh(bas.data);bmesh.ops.delete(bm,geom=[v for v in bm.verts if abs(v.co.x)>.13],context='VERTS');bm.to_mesh(bas.data);bm.free()
        # ağız içi ve göz çukuru: önden bakınca arkada kalan yüzler
        bm=bmesh.new();bm.from_mesh(bas.data);bm.faces.ensure_lookup_table();T_=BVHTree.FromBMesh(bm);DL=[]
        for f in bm.faces:
            c=f.calc_center_median()
            if abs(c.x)<.060 and e[2]-.105<c.z<e[2]+.028 and c.y<hy+.01:
                h=T_.ray_cast(Vector((c.x,-1,c.z)),Vector((0,1,0)),2)
                if h[0] and c.y-h[0].y>.0045:
                    k_=T_.ray_cast(c+Vector((0,0,-.0015)),Vector((0,0,-1)),.075);k2=T_.ray_cast(c+Vector((0,0,.0015)),Vector((0,0,1)),.075)
                    if k_[0] and (k2[0] or c.z>e[2]-.02):DL.append(f)
        print('iç yüz',len(DL),len(bm.faces));bmesh.ops.delete(bm,geom=DL,context='FACES');bm.verts.ensure_lookup_table();seen=set();sil=[]
        for v0 in bm.verts:
            if v0 in seen:continue
            st=[v0];seen.add(v0);cc=[]
            while st:
                x=st.pop();cc.append(x)
                for ed in x.link_edges:
                    y=ed.other_vert(x)
                    if y not in seen:seen.add(y);st.append(y)
            if len(cc)<len(bm.verts)*.2:sil+=cc
        bmesh.ops.delete(bm,geom=sil,context='VERTS');bm.to_mesh(bas.data);bm.free()
        vg=bas.vertex_groups.new(name='y')
        for v in bas.data.vertices:
            x,y,z=v.co;w=float((1-sst(.045,.075,math.hypot(x,z-(e[2]-.03))))*(y<hy-.02));vg.add([v.index],1-.88*w,'REPLACE')
        t=tri(bas);M=bas.modifiers.new('d','DECIMATE');M.ratio=5200/t;M.vertex_group='y';M.vertex_group_factor=1.;M.use_collapse_triangulate=True;aktif(bas);bpy.ops.object.modifier_apply(modifier='d');print('baş',tri(bas));bas.vertex_groups.clear();G['bas'].append(bas)
        bm=bmesh.new();bm.from_mesh(q.data);bmesh.ops.delete(bm,geom=[v for v in bm.verts if abs(v.co.x)<.13],context='VERTS');bm.to_mesh(q.data);bm.free();q.name='L_el';azalt(q,1500);G['el'].append(q);RIJ[q.name]='ten';HI['el']=[o.name];continue
    if m.startswith('Goz'):
        q=kopya(o,'L_goz');c=sum((v.co for v in q.data.vertices),Vector())/len(q.data.vertices);bm=bmesh.new();bm.from_mesh(q.data);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.y>c.y-.002],context='VERTS');bm.to_mesh(q.data);bm.free();G['goz'].append(azalt(q,260));RIJ[q.name]='bas';continue
    if n in AT or m in('IzTen','Simsek','Yarik','Iplik'):
        if not(n=='T' and m in('Kemer','KoyuC','DeriKoyu') and g=='etek'):
            if not(n=='rim' and g=='govde'):continue
    if n=='Tuyler':
        # her tüy: sap boyunca 6 kesit, üç nokta (sol, sırt, sağ)
        co=np.empty(len(o.data.vertices)*3,'f');o.data.vertices.foreach_get('co',co);co=co.reshape(-1,3);VS=[];FS=[]
        gk=np.array([0,0,nz-.01])
        from scipy.sparse import coo_matrix
        from scipy.sparse.csgraph import connected_components
        ed_=np.empty(len(o.data.edges)*2,'i');o.data.edges.foreach_get('vertices',ed_);ed_=ed_.reshape(-1,2);_n,lab=connected_components(coo_matrix((np.ones(len(ed_)),(ed_[:,0],ed_[:,1])),shape=(len(co),)*2),directed=False)
        for i0 in range(_n):
            c=co[lab==i0];m=c.mean(0);_,_,vt=np.linalg.svd(c-m,full_matrices=False);a=vt[0]
            if np.dot(m+a-gk,m+a-gk)<np.dot(m-a-gk,m-a-gk):a=-a
            b=vt[1];n_=np.cross(a,b);pt=_YB.find_nearest(Vector(m));
            if np.dot(n_,np.array(pt[1]))<0:n_=-n_;b=-b
            t=(c-m)@a;lo,hi=t.min(),t.max();k=len(VS)
            for q_ in(.0,.13,.32,.55,.78,.93):
                d_=np.abs(t-(lo+(hi-lo)*q_));z=c[d_<max((hi-lo)*.045,np.partition(d_,40)[40]+1e-6)];y=(z-m)@b;h=(z-m)@n_
                il,ir=y.argmin(),y.argmax();md=np.abs(y-(y.min()+y.max())/2)<max(.002,(y.max()-y.min())*.2);top=h[md].max() if md.any() else h.max();tt=lo+(hi-lo)*q_
                for yy,hh in((y[il],h[il]),((y.min()+y.max())/2,top),(y[ir],h[ir])):VS.append(tuple(m+a*tt+b*yy+n_*hh))
            z=c[t.argmax()];VS.append(tuple(z))
            for r_ in range(5):
                for e_ in range(2):p0=k+r_*3+e_;FS+= [(p0,p0+1,p0+4),(p0,p0+4,p0+3)]
            FS+=[(k+15,k+16,k+18),(k+16,k+17,k+18)]
        me=D.meshes.new('L_tuy');me.from_pydata(VS,[],FS);me.update();q=D.objects.new('L_tuy',me);C.scene.collection.objects.link(q)
        # yüz yönü dışa
        f0=me.polygons[0];
        bm=bmesh.new();bm.from_mesh(me);bm.normal_update();L_=[f for f in bm.faces if f.normal.dot(_YB.find_nearest(f.calc_center_median())[1])<0]
        if len(L_)>len(bm.faces)/2:bmesh.ops.reverse_faces(bm,faces=bm.faces)
        bm.to_mesh(me);bm.free();print('tüy',tri(q))
        G['tuy'].append(q);RIJ[q.name]='ada';continue
    if n=='Sphere' and m!='Safir' :
        if tri(o)<1:continue
    b=BUD.get(n)
    if b is None:
        dm=max(o.dimensions);b=int(np.clip(dm*(620 if g=='govde' else 330),30,340 if g=='govde' else 200))
        if n=='Serit':
            b=int(np.clip(dm*(900 if g=='eldiven' else 620),70,300));t0=tri(q:=kopya(o,'L_'+n));disyuz(q,60)
            if tri(q)>t0*.2:G[g].append(azalt(q,b));continue
            D.objects.remove(q)
    if n in('Pantol','Pantolon','Gomlek','Kapitone'):
        alt=n[0]=='P';wx=abs(K['hand_l']['h'][0])-.02;q=kopya(_Y,'L_'+n);bz=K['pelvis']['h'][2]+(.055 if KN else .03)
        bm=bmesh.new();bm.from_mesh(q.data);bv_=[v for v in bm.verts if (not(.078<v.co.z<bz+.015) if alt else not(bz-.015<v.co.z<nz+(-.012 if KN else .012) and abs(v.co.x)<wx))];bmesh.ops.delete(bm,geom=bv_,context='VERTS')
        if bm.faces and tri(q)>9000:pass
        bm.to_mesh(q.data);bm.free();o.data.calc_loop_triangles();T_=BVHTree.FromPolygons([v.co for v in o.data.vertices],[tuple(t.vertices) for t in o.data.loop_triangles])
        q.data.update();azalt(q,b);q.data.update();nn=[v.normal.copy() for v in q.data.vertices];dd=[]
        for v,nr in zip(q.data.vertices,nn):
            d=.004;p=v.co+nr*.035;h=T_.ray_cast(p,-nr,.034)
            if h[0]:d=(h[0]-v.co).dot(nr)
            if alt and v.co.z>bz-.03:d=min(d,.0015)
            elif not alt and v.co.z<bz+.05:d+=.004
            dd.append(min(.026,max(.0015 if alt else .003,d)))
        for v,nr,d in zip(q.data.vertices,nn,dd):v.co+=nr*(d+.0008)
        G[g].append(q);continue
    q=kopya(o,'L_'+n)
    if n in('Korse','Bot','Cizme','Eldiven','Kolluk'):disyuz(q)
    q=azalt(q,b);G[g].append(q)
    if n in('Bros','Sphere','Canta','Kapak','Ust','Dil2','Dizlik','Omuzluk','Lame','Bilezik') or(n=='T'):RIJ[q.name]='sert'
CV=[o for o in D.objects if o.type=='CURVES']
sac=[o for o in CV if ad(o) in('Sac','SacAk')]
zb_=nz+.02
if KN:G['sac'].append(hacim(sac,'L_sac',4200,.0030,.0021,2))
else:
    G['sac'].append(hacim(sac,'L_sac',5200,.0029,.0021,2,lambda P:P[:,2]>e[2]-.105));G['sac'].append(hacim(sac,'L_orgu',1500,.0036,.0028,3,lambda P:(P[:,2]<e[2]-.10)&(P[:,1]>hy+.055)))
# --- ağırlıklar
YB=[o for o in D.objects if ad(o)=='Hero' and o.type=='MESH'];YB=min(YB,key=lambda o:len(o.data.vertices));gn=[g.name for g in YB.vertex_groups];BN=list(S);bi={b:i for i,b in enumerate(BN)}
nv=len(YB.data.vertices);W=np.zeros((nv,len(BN)),'f');bc=np.array([tuple(v.co) for v in YB.data.vertices])
for v in YB.data.vertices:
    for q in v.groups:
        if gn[q.group] in bi:W[v.index,bi[gn[q.group]]]=q.weight
W/=np.maximum(W.sum(1,keepdims=True),1e-6)
YB.data.calc_loop_triangles();bvh=BVHTree.FromPolygons([v.co for v in YB.data.vertices],[tuple(t.vertices) for t in YB.data.loop_triangles]);TR=[tuple(t.vertices) for t in YB.data.loop_triangles]
kd=KDTree(nv);[kd.insert(v.co,v.index) for v in YB.data.vertices];kd.balance()
def ag(p,yum=10,rad=1.):
    """yakın gövde noktalarının mesafe ağırlıklı ortalaması"""
    c,n,i,d=bvh.find_nearest(p);L=kd.find_n(c,yum);w=np.array([1/(q[2]+.004) for q in L]);return (W[[q[1] for q in L]]*w[:,None]).sum(0)/w.sum()
def etekw(p,o):
    """bacakları izleyen etek: önde uyluk-diz, arkada baldır"""
    wz=1.10 if not KN else 1.21;r=(p[2])/wz
    x=p[0];ft=float(sst(-.07,.10,-p[1]));mx=float(sst(.985,.88,r));w=np.zeros(len(BN));w0=o
    width=.07+.12*(1-r);left=float(np.clip(.5+.5*x/width,0,1));hip=float(.72*(1-sst(.95,.62,r))+.14);cf=float(sst(.56,.36,r))*(1-.55*ft)
    w[bi['pelvis']]=hip
    for s,q in(('_l',left),('_r',1-left)):w[bi['thigh'+s]]=(1-hip)*q*(1-cf);w[bi['calf'+s]]=(1-hip)*q*cf
    return w0*(1-mx)+w*mx
def adalar(o):
    bm=bmesh.new();bm.from_mesh(o.data);bm.verts.ensure_lookup_table();se=[-1]*len(bm.verts);k=0
    for v0 in bm.verts:
        if se[v0.index]>=0:continue
        st=[v0];se[v0.index]=k
        while st:
            x=st.pop()
            for ed in x.link_edges:
                y=ed.other_vert(x)
                if se[y.index]<0:se[y.index]=k;st.append(y)
        k+=1
    bm.free();return np.array(se),k
def tek(*a):
    w=np.zeros(len(BN))
    for b,q in a:w[bi[b]]=q
    return w
def agirlik(o,g):
    co=[v.co.copy() for v in o.data.vertices];r=RIJ.get(o.name)
    A=np.array([ag(p,6 if g in('bas',) or r=='ten' else 22) for p in co])
    if g in('bas','goz'):
        if r=='bas':A[:]=tek(('head',1))
        else:
            for i,p in enumerate(co):
                k=float(sst(nz+.045,nz+.085,p.z));A[i]=A[i]*(1-k)+tek(('head',1))*k
    elif g=='sac':
        zc=wz_=nz+.03
        for i,p in enumerate(co):
            if KN or p.z>nz+.07 :A[i]=tek(('head',1))
            else:
                k=float(sst(nz+.09,nz-.05,p.z));k2=float(sst(nz-.10,nz-.38,p.z));A[i]=tek(('head',1-k),('spine_03',k*(1-k2)),('spine_02',k*k2*.6),('spine_01',k*k2*.4))
        if r=='sert':A[:]=A.mean(0)
    elif g=='etek':
        A=np.array([etekw(p,a) for p,a in zip(co,A)])
        if r=='sert':
            m=A.mean(0)
            c=sum(co,Vector())/len(co);s='_l' if c.x>0 else '_r';A[:]=tek(('pelvis',.75),('thigh'+s,.25))
    elif r=='sert':A[:]=A.mean(0)
    elif r=='ada':
        se,k=adalar(o)
        for j in range(k):
            ix=np.where(se==j)[0];q=np.array([tuple(co[i]) for i in ix]);kk=np.argsort(np.linalg.norm(q-np.array([0,0,nz-.01]),axis=1))[:max(2,len(ix)//3)];A[ix]=A[ix[kk]].mean(0)
    elif g=='govde':
        n=o.name
        if n.startswith('L_AtkiUc'):
            for i,p in enumerate(co):k=float(sst(1.30,1.62,p.z));A[i]=tek(('spine_03',.5+.5*k),('spine_02',.3*(1-k)),('spine_01',.2*(1-k)))
        elif 'Atki' in n or 'Yaka' in n:
            for i,p in enumerate(co):
                k=float(sst(nz-.02,nz+.07,p.z));a=A[i].copy();a[bi['head']]=0;a/=max(a.sum(),1e-6);A[i]=a*(1-k*.55)+tek(('neck_01',.35),('spine_03',.2))*k
                A[i]/=A[i].sum()
    # en çok 4 kemik
    ix=np.argsort(-A,1)[:,:4];w=np.take_along_axis(A,ix,1);w/=np.maximum(w.sum(1,keepdims=True),1e-9);return ix,w
# --- T-poz → oyunun dinlenme pozu
AF={}
for b in BN:
    Rs=np.array(K[b]['R']);Rd,hd=S[b];hs=np.array(K[b]['h']);dR=Rd@Rs.T;ch=[c for c in BN if K[c]['p']==b]
    M=dR.copy()
    if b[:6] in('upperar','lowera','thigh_','calf_l','calf_r','upperr') or b[:5] in('upper','lower','thigh','calf_') or re.match(r'(index|middle|ring|pinky|thumb)_0[12]',b) or b[:5]=='spine' or b[:4] in('clav','neck') or b[:5]=='hand_':
        cc=[c for c in ch if not c.startswith(('clav','thigh'))] or ch
        if b[:5]=='hand_':cc=[c for c in ch if c.startswith('middle')]
        c=cc[0];ds=np.array(K[c]['h'])-hs;dd=S[c][1]-hd;ls,ld=np.linalg.norm(ds),np.linalg.norm(dd);a=ds/ls;b2=dd/ld
        # yönü tam eşle
        a1=dR@a;v=np.cross(a1,b2);s_=np.linalg.norm(v);c_=a1@b2
        if s_>1e-6:vx=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);dR=(np.eye(3)+vx+vx@vx*((1-c_)/s_**2))@dR
        M=dR@(np.eye(3)+(ld/ls-1)*np.outer(a,a))
    AF[b]=(M,hs,hd)
for s in 'lr':
    M,hs,hd=AF['foot_'+s];sz=hd[2]/hs[2];M=np.diag([1,1,sz]);AF['foot_'+s]=(M,hs,hd);AF['ball_'+s]=(M,hs,hd)
SAY={};KAY={}
YG=dict(bas='yg_base',kiyafet='yg_base',govde='yg_govde',etek='yg_etek',eldiven='yg_eldiven',cizme='yg_cizme',sac='yg_sac')
for o in D.objects:o.select_set(False)
for g,L in G.items():
    print(g,sum(tri(o) for o in L),len(L))
    for o in L:
        o.data.materials.clear();o.data.materials.append(None) if False else None
        ix,w=agirlik(o,g);co=np.array([tuple(v.co) for v in o.data.vertices]);h=np.zeros_like(co)
        for j in range(4):
            for b in np.unique(ix[:,j]):
                m=ix[:,j]==b;M,hs,hd=AF[BN[b]];h[m]+=((co[m]-hs)@M.T+hd)*w[m,j][:,None]
        a=o.data.attributes.new('hedef','FLOAT_VECTOR','POINT');a.data.foreach_set('vector',h.astype('f').ravel())
        a=o.data.attributes.new('kix','FLOAT_COLOR','POINT');a.data.foreach_set('color',ix.astype('f').ravel());a=o.data.attributes.new('kwt','FLOAT_COLOR','POINT');a.data.foreach_set('color',w.astype('f').ravel())
        while o.data.uv_layers:o.data.uv_layers.remove(o.data.uv_layers[0])
for g,L in G.items():
    if not L:continue
    aktif(L[0]);[o.select_set(True) for o in L];bpy.ops.object.join();o=C.object;o.name='LG_'+g;[setattr(p,'use_smooth',True) for p in o.data.polygons]
    h=np.empty(len(o.data.vertices)*3,'f');o.data.attributes['hedef'].data.foreach_get('vector',h);h=h.reshape(-1,3);print(g,'hedef kutu',h.min(0).round(3),h.max(0).round(3),tri(o))
json.dump(dict(HI=HI,BN=BN),open(OUT+'l_%s.json'%WHO,'w'));bpy.ops.wm.save_as_mainfile(filepath=OUT+'l_%s.blend'%WHO)
