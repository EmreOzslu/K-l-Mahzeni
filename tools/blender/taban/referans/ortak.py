# kıyafet araçları: her parça referans pikselinden gövdeye izdüşürülür
YB=hi(BASE,1);YB.hide_render=True;FULL=body;body=YB;exec(PLATE)
dgn=lambda:C.evaluated_depsgraph_get()
_YV=BVHTree.FromObject(YB,dgn())
def bvh(o,ham=False):
    """yalnız dışa bakan yüzler: iç astar yüzeyi kayışları içeri çekmesin"""
    if ham or o.name[:5] in('Serit','Etek','Etek.'):return BVHTree.FromObject(o,dgn())
    me=o.data;v=[x.co.copy() for x in me.vertices];pl=[]
    for p in me.polygons:
        h=_YV.find_nearest(p.center)
        if h[1].dot(p.normal)>.15:pl.append(tuple(p.vertices))
    return BVHTree.FromPolygons(v,pl)
def pis(L,H,view='f',st=2.5):
    """piksel yolunu sıklaştırıp her noktayı ayrı izdüşür"""
    q=[Vector((a,b,0)) for a,b in L];q=smo(ornek(q,st),3);return [at(p.x,p.y,H,view)[0] for p in q]
def botkur(sh,s,m,zust=.095):
    """ayağı dışbükey kalıpla kapat, koncla tek parça yap"""
    pts=[v.co.copy() for v in sh.data.vertices if v.co.z<zust];bm=bmesh.new();[bm.verts.new(p) for p in pts];r=bmesh.ops.convex_hull(bm,input=bm.verts);bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');me=bpy.data.meshes.new('k');bm.to_mesh(me);bm.free();k=link(bpy.data.objects.new('k',me))
    sel(k,sh,act=sh);bpy.ops.object.join();r=sh.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=.0028;w=sh.modifiers.new('w','SMOOTH');w.iterations=14;w.factor=.5;apply_mods(sh);sh.data.materials.clear();sh.data.materials.append(m);return smooth(sh)
def pw(px,py,view='f'):
    return ((px-CX)/KP if view=='f' else -(px-CXB)/KP,(GY-py)/KP)
def at(px,py,H,view='f'):
    """piksel → yüzey noktası, normal"""
    x,z=pw(px,py,view);s=-1 if view=='f' else 1
    for k in range(14):
        h=H.ray_cast(V(x,s*.9,z),V(0,-s,0))
        if h[0]:return h[0],h[1]
        x*=.985
    h=H.find_nearest(V(x,s*.05,z));return h[0],h[1]
def smo(ps,n,cyc=False):
    P=np.array([tuple(p) for p in ps],'f')
    for _ in range(n):
        Q=P.copy()
        if cyc:Q=(np.roll(P,1,0)+np.roll(P,-1,0)+2*P)/4
        else:Q[1:-1]=(P[:-2]+P[2:]+2*P[1:-1])/4
        P=Q
    return [Vector(p) for p in P]
def ornek(ps,st,cyc=False):
    """eşit aralıklı yeniden örnekle"""
    P=[Vector(p) for p in ps]+([Vector(ps[0])] if cyc else []);L=[0]
    for a,b in zip(P,P[1:]):L.append(L[-1]+(b-a).length)
    n=max(4,int(L[-1]/st));T=np.linspace(0,L[-1],n+1)[:n+(0 if cyc else 1)];A=np.array([tuple(p) for p in P]);return [Vector(q) for q in np.stack([np.interp(T,L,A[:,i]) for i in range(3)],1)]
def temiz(o,th,mat,bev=None,sub=1,off=1):
    s=o.modifiers.new('s','SOLIDIFY');s.thickness=th;s.offset=off;s.use_even_offset=False
    b=o.modifiers.new('b','BEVEL');b.width=bev or th*.38;b.segments=3;b.limit_method='ANGLE';b.angle_limit=math.radians(48)
    apply_mods(o)
    if mat and not o.data.materials:o.data.materials.append(mat)
    return smooth(o)
def serit(ps,w,th,m,H,off=.002,cyc=False,st=.004,n=8,taper=None,sm=6,dik=None,name='Serit',kiv=0.,nh=None):
    """yüzeyi izleyen kayış. ps: 3B noktalar; w: genişlik; dik: dikiş malzemesi. (nesne, [(p,n,t)]) döner"""
    P=ornek(ps,st,cyc);P=[H.find_nearest(p)[0] for p in P];P=smo(P,sm,cyc);K=len(P);N=[H.find_nearest(p)[1] for p in P];N=[Vector(v).normalized() for v in smo(N,8,cyc)]
    F=[];vs=[];uv=[];ed=[[],[]]
    for i,p in enumerate(P):
        t=(P[(i+1)%K]-P[i-1] if cyc else P[min(i+1,K-1)]-P[max(i-1,0)]).normalized();d=N[i].cross(t).normalized();F.append((p+N[i]*(off+th),N[i],t));u=i/(K-1 if not cyc else K);ww=w*(taper(u) if taper else 1)
        for j in range(n+1):
            s_=j/n-.5;q=p+d*ww*s_;h,hn,_,ds=H.find_nearest(q);out=(h-p).dot(N[i]);q=q+N[i]*max(out,-.004)*(1-abs(s_)*0)+N[i]*(off+kiv*MN.noise(V(u*60,s_*3,p.x*9)));vs.append(q);uv.append((u,j/n))
            if j in(1,n-1):ed[j>1].append(q+N[i]*(th+.0004))
    fs=[(i*(n+1)+j,i*(n+1)+j+1,((i+1)%K)*(n+1)+j+1,((i+1)%K)*(n+1)+j) for i in range(K if cyc else K-1) for j in range(n)]
    o=meshob(name,vs,fs,m,uv);bm=bmesh.new();bm.from_mesh(o.data);bm.normal_update();f=bm.faces[len(bm.faces)//2] if bm.faces.ensure_lookup_table() is None else None
    if f.normal.dot(N[min(K-1,K//2)])<0:bmesh.ops.reverse_faces(bm,faces=bm.faces)
    bm.to_mesh(o.data);bm.free();P_(temiz(o,th,m))
    if dik:
        for e_ in ed:dikis(e_,dik,cyc)
    return o,F
def P_(o):P(o);return o
def dikis(ps,m,cyc=False,L=.0045,gap=.0028,r=.00062):
    Q=ornek(ps,.0012,cyc);a=int(L/.0012);b=int((L+gap)/.0012)+1;vs=[];fs=[]
    for i in range(0,len(Q)-a,b):
        p0,p1=Q[i],Q[i+a];d=(p1-p0);t=d.normalized();x=t.orthogonal().normalized();y=t.cross(x);k=len(vs)
        for u,rr in((0,.35),(.2,1),(.8,1),(1,.35)):
            for q in range(6):
                an=q/6*6.283;vs.append(p0+d*u+(x*math.cos(an)+y*math.sin(an))*r*rr)
        for j in range(3):
            for q in range(6):fs.append((k+j*6+q,k+j*6+(q+1)%6,k+j*6+6+(q+1)%6,k+j*6+6+q))
    if vs:P(meshob('Dikis',vs,fs,m))
PC={}
def percin(pts,m,r=.0045,h=.55):
    """perçinler tek nesnede"""
    vs=[];fs=[];nr,ns=5,14
    for p,n in pts:
        n=Vector(n).normalized();x=n.orthogonal().normalized();y=n.cross(x);k=len(vs);vs.append(p+n*r*h)
        for i in range(1,nr+1):
            a=i/nr*math.pi/2
            for j in range(ns):
                b=j/ns*6.283;vs.append(p+n*r*h*math.cos(a)+(x*math.cos(b)+y*math.sin(b))*r*math.sin(a))
        for j in range(ns):
            fs.append((k,k+1+j,k+1+(j+1)%ns))
            for i in range(nr-1):fs.append((k+1+i*ns+j,k+1+(i+1)*ns+j,k+1+(i+1)*ns+(j+1)%ns,k+1+i*ns+(j+1)%ns))
    if vs:P(meshob('Percin',vs,fs,m))
def yuvarla(pg,k=2):
    for _ in range(k):
        q=[]
        for a,b in zip(pg,pg[1:]+pg[:1]):q+=[(a[0]*.85+b[0]*.15,a[1]*.85+b[1]*.15),(a[0]*.15+b[0]*.85,a[1]*.15+b[1]*.85)]
        pg=q
    return pg
def yama(pg,H,m,th=.005,off=.002,view='f',st=.0055,kose=2,sm=5,rm=None,dik=None,per=None,pr=.0042,pst=.045,pin=.011,fn=None,name='Yama'):
    """piksel çokgeni → gövdeye oturan plaka"""
    W=[pw(*p,view) for p in (yuvarla(pg,kose) if kose else pg)];bm=bmesh.new();vv=[bm.verts.new((x,0,z)) for x,z in W];bm.faces.new(vv)
    for i_,no in((0,V(1,0,0)),(1,V(0,0,1))):
        lo,hi_=min(p[i_] for p in W),max(p[i_] for p in W);k=int((hi_-lo)/st)
        for j in range(1,k+1):
            c=lo+(hi_-lo)*j/(k+1);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=no*c,plane_no=no)
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0006);s=-1 if view=='f' else 1;nm={}
    for v in bm.verts:
        x,z=v.co.x,v.co.z;h=H.ray_cast(V(x,s*.9,z),V(0,-s,0));uv=(x,z)
        if not h[0]:
            h=H.find_nearest(V(x,s*.03,z))
        v.co=h[0].copy();nm[v]=h[1].copy()
    for _ in range(sm):bmesh.ops.smooth_vert(bm,verts=[v for v in bm.verts],factor=.35,use_axis_x=False,use_axis_y=True,use_axis_z=False)
    bm.normal_update();fl=sum(f.normal.y*s*f.calc_area() for f in bm.faces)<0
    if fl:bmesh.ops.reverse_faces(bm,faces=bm.faces)
    bm.normal_update()
    nn={v:v.normal.copy() for v in bm.verts}
    for _ in range(4):nn={v:(nn[v]+sum((nn[e.other_vert(v)] for e in v.link_edges),Vector())/max(1,len(v.link_edges))).normalized() for v in bm.verts}
    for v in bm.verts:
        d=off
        if fn:d+=fn(v.co.x*KP+CX if view=='f' else CXB-v.co.x*KP,GY-v.co.z*KP)
        v.co+=nn[v]*d
    be=[e for e in bm.edges if e.is_boundary];lp=[]
    if be:
        st_=be[0].verts[0];cur=st_;prev=None
        while True:
            lp.append(cur);nx=[e for e in cur.link_edges if e.is_boundary and e is not prev]
            if not nx:break
            prev=nx[0];cur=prev.other_vert(cur)
            if cur is st_ or len(lp)>9000:break
    B_=[(v.co.copy(),nn[v].copy()) for v in lp];me=bpy.data.meshes.new(name);bm.to_mesh(me);bm.free();o=link(bpy.data.objects.new(name,me));me.materials.append(m);P_(temiz(o,th,m))
    if B_:
        L=smo([p+n*th*.75 for p,n in B_],2,True);NN=[n for p,n in B_];K=len(L)
        def ic(d,h=1.):
            Q=[]
            for i in range(K):
                t=(L[(i+3)%K]-L[i-3]).normalized();c=NN[i].cross(t).normalized();Q.append((c,L[i],NN[i]))
            A=sum(L[i].cross(L[(i+1)%K]).dot(NN[i]) for i in range(K));sg=1 if A>0 else -1;return smo([p+c*sg*d+n*th*.27*h for c,p,n in Q],5,True)
        if rm:P(tube(ornek(ic(.0005),.006,True),.0016,rm,2,cyc=True))
        if dik:dikis(ic(.0065),dik,True)
        if per:
            q=ornek(ic(pin),pst,True);percin([(p,H.find_nearest(p)[1]) for p in q],per,pr)
    return o
def toka(p,n,t,w,h,m,r=.0032,dil=True):
    """dikdörtgen kayış tokası: w kayış boyunca, h kayış enine"""
    n=n.normalized();t=(t-n*t.dot(n)).normalized();d=n.cross(t);Q=[]
    for cx_,cy_ in((1,1),(-1,1),(-1,-1),(1,-1)):
        a0=math.atan2(cy_,cx_)
        for k in(-.6,0,.6):Q.append(p+n*r*1.1+t*(cx_*(w/2-.007)+.007*math.cos(a0+k))+d*(cy_*(h/2-.007)+.007*math.sin(a0+k)))
    o=tube([q+n*0 for q in Q],r,m,5,cyc=True,name='Toka');P(o)
    if dil:P(tube([p-t*w*.5+n*r*2.0,p-t*w*.1+n*r*2.9,p+t*w*.3+n*r*2.6,p+t*w*.56+n*r*2.2],r*.68,m,5,taper=lambda u:1-.35*u,name='Dil'))
def halka(H,c,ax_,R,st=72,a0=0.):
    """eksen çevresinde dıştan içe ışınla kapalı halka"""
    ax_=ax_.normalized();x=V(0,-1,0)-ax_*V(0,-1,0).dot(ax_);x.normalize();y=ax_.cross(x);Q=[]
    for i in range(st):
        a=a0+i/st*6.283;d=x*math.cos(a)+y*math.sin(a);h=H.ray_cast(c+d*R,-d)
        if h[0]:Q.append(h[0])
    return Q
def hdis(o,f,sub=1):
    """örgüyü sıklaştırıp normal boyunca f(co,n) kadar oynat"""
    if sub:u=o.modifiers.new('u','SUBSURF');u.levels=sub;apply_mods(o)
    N=len(o.data.vertices);c=np.empty(N*3,'f');n=c.copy();o.data.vertices.foreach_get('co',c);o.data.vertices.foreach_get('normal',n);c=c.reshape(-1,3);n=n.reshape(-1,3)
    d=np.array([f(V(*a),V(*b)) for a,b in zip(c.tolist(),n.tolist())],'f');o.data.vertices.foreach_set('co',(c+n*d[:,None]).ravel());o.data.update();return smooth(o)
def nz3(c,s):return MN.noise(c*s)
def deri(name,base,asin=.55,cat=.5,rough=.52):
    """eskimiş deri: gözenek, çatlak, kenarda açılmış renk, çukurda kir"""
    g=G(name);n=g.noise(11,8,rough=.68);n2=g.noise(3.2,4);col=g.mix(lin(base,.42),lin(base,1.45),g.ramp(n,.28,.74));col=g.mix(col,lin(base,.38),g.math('MULTIPLY',g.ramp(n2,.5,.72),.5))
    vo=g.N.new('ShaderNodeTexVoronoi');vo.feature='DISTANCE_TO_EDGE';vo.inputs['Scale'].default_value=210;g.L.new(g.mix(g.o,g.noise(40,3),.02),vo.inputs['Vector']);cr=g.ramp(vo.outputs[0],.0,.10,(1,1,1,1),(0,0,0,1))
    c2=g.ramp(g.math('ABSOLUTE',g.math('SUBTRACT',g.noise(17,6,dist=1.4,rough=.6),.5)),0,.012,(1,1,1,1),(0,0,0,1));c2=g.math('MULTIPLY',c2,g.ramp(g.noise(5,3),.45,.62))
    ed=g.math('MULTIPLY',g.edge(.005,.004,.06),g.ramp(g.noise(48,6,rough=.7),.30,.60));w=g.math('MAXIMUM',g.math('MULTIPLY',ed,asin),g.math('MULTIPLY',g.math('MULTIPLY',g.ramp(g.noise(26,8,rough=.75),.58,.70),.45),asin))
    col=g.mix(col,lin(base,3.0),w);col=g.mix(col,lin(base,.16),g.math('MULTIPLY',c2,.75*cat));col=g.mix(lin(0x070504),col,g.ramp(g.ao(.016),.25,.92))
    h=g.math('SUBTRACT',g.math('ADD',g.math('MULTIPLY',n,1.8),g.math('MULTIPLY',g.noise(60,5),.5)),g.math('ADD',g.math('MULTIPLY',cr,.22),g.math('MULTIPLY',c2,1.1*cat)))
    return g.end(col,g.math('ADD',rough-.14,g.math('MULTIPLY',n,.34)),0.,g.bump(h,.42,.0016),Specular_IOR_Level=.45)
def kumas(name,base,kir=None,weave=520,sheen=.25,ton=1.35,z0=None,yip=.0):
    """kaba dokuma; z0 altında çamur ve solma"""
    g=G(name);n=g.noise(6,7,rough=.62);col=g.mix(lin(base,.55),lin(base,ton),g.ramp(n,.3,.72));fi=g.noise(weave,2,g.scale((1,1,.22)));fj=g.noise(weave,2,g.scale((.22,.22,1)));wv=g.math('ADD',g.math('MULTIPLY',fi,.5),g.math('MULTIPLY',fj,.5));col=g.mix(col,lin(base,2.2),g.math('MULTIPLY',g.ramp(wv,.52,.66),.30))
    col=g.mix(col,lin(base,2.1),g.math('MULTIPLY',g.math('MULTIPLY',g.edge(.006,.004,.06),g.ramp(g.noise(60,5),.35,.6)),.5))
    if kir is not None:
        s=g.N.new('ShaderNodeSeparateXYZ');g.L.new(g.o,s.inputs[0]);q=g.math('ADD',s.outputs[2],g.math('MULTIPLY',g.math('SUBTRACT',g.noise(9,7,rough=.7),.5),.34));col=g.mix(col,lin(kir),g.math('MULTIPLY',g.math('SUBTRACT',1.,g.ramp(q,z0-.05,z0+.09)),.62))
    col=g.mix(lin(base,.14),col,g.ramp(g.ao(.035),.2,.9));return g.end(col,.86,0.,g.bump(g.math('ADD',g.math('MULTIPLY',wv,1.0),g.math('MULTIPLY',g.noise(45,5),.5)),.45,.0013),Sheen_Weight=sheen,Sheen_Roughness=.45,Specular_IOR_Level=.25)
def celik(name,base,rough=.36,pas=.5,koyu=.75):
    g=G(name);n=g.noise(8,7);col=g.mix(lin(base,.55),lin(base,1.25),n);col=g.mix(col,g.mix(lin(0x2c1a10),lin(0x5a3a22),g.noise(40,5)),g.math('MULTIPLY',g.ramp(g.noise(9,8,rough=.75),.53,.70),pas));col=g.mix(col,lin(0xc9c0b2),g.math('MULTIPLY',g.edge(.005,.004,.05),g.ramp(g.noise(50,6),.35,.55)))
    sc=g.math('ABSOLUTE',g.math('SUBTRACT',g.noise(24,3,g.scale((1,.2,.35)),dist=1.),.5));sr=g.math('MULTIPLY',g.ramp(sc,0,.006,(1,1,1,1),(0,0,0,1)),g.ramp(g.noise(7,3),.48,.6));col=g.mix(col,lin(0xb0a89c),g.math('MULTIPLY',sr,.7));ca=g.ramp(g.ao(.02),.3,.95);col=g.mix(lin(0x090807),col,g.math('ADD',g.math('MULTIPLY',ca,koyu),1-koyu))
    h=g.math('SUBTRACT',g.math('ADD',g.math('MULTIPLY',g.noise(15,4),1.8),g.math('MULTIPLY',g.noise(150,3),.12)),g.math('MULTIPLY',sr,.5));return g.end(col,g.math('ADD',rough-.12,g.math('MULTIPLY',g.ramp(g.noise(13,7,rough=.7),.3,.75),.34)),.94,g.bump(h,.24,.0018))
def yirtik(o,f,seed=0.,sc=60,am=.03):
    """UV'ye göre alt kenarı f(u) hattından lif lif yırt"""
    bm=bmesh.new();bm.from_mesh(o.data);l=bm.loops.layers.uv['k'];D=[]
    for fa in bm.faces:
        u=sum(x[l].uv.x for x in fa.loops)/len(fa.loops);t=sum(x[l].uv.y for x in fa.loops)/len(fa.loops);n=abs(MN.noise(V(u*sc,seed,0)))*1.2+.6*abs(MN.noise(V(u*sc*3.1,seed,4)))
        if t>f(u)-am*n:D.append(fa)
    bmesh.ops.delete(bm,geom=D,context='FACES')
    for _ in range(2):bmesh.ops.smooth_vert(bm,verts=[v for v in bm.verts if v.is_boundary],factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
    bm.to_mesh(o.data);bm.free();return clean(o)
def studyo():
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(.80,.79,.78,1);b.inputs[1].default_value=.32
    def L(c,e_,s,p,t=(0,0,1.2)):
        d=bpy.data.lights.new('l','AREA');d.color=c;d.energy=e_;d.size=s;o=link(bpy.data.objects.new('l',d));o.location=p;o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();o['stud']=1;return o
    L((1,.95,.88),165,1.3,(-2.0,-2.8,3.0));L((.86,.92,1),55,2.2,(2.8,-2.2,1.6));L((1,.97,.93),130,1.0,(1.6,2.6,3.0));L((.9,.95,1),80,1.0,(-2.3,2.0,2.4))
    c=bpy.data.cameras.new('c');co=link(bpy.data.objects.new('c',c));S.camera=co
    S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.cycles.use_denoising=True;S.cycles.denoiser='OPENIMAGEDENOISE';S.cycles.denoising_prefilter='ACCURATE';S.cycles.max_bounces=7;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.015;S.render.film_transparent=True
def ucgen():
    n=0
    for o in S.objects:
        if o.type=='MESH' and not o.hide_render:o.data.calc_loop_triangles();n+=len(o.data.loop_triangles)
    return n
def canta(c,out,W_,H_,D_,m,bk):
    """gövdesi yastıklı, kapaklı kemer çantası"""
    out=out.normalized();t=V(0,0,1).cross(out).normalized();M=lambda x,y,z:c+t*x+out*y+V(0,0,z)
    def ku(w,h,d,cx_,cz,rr=.012,puf=.007,nm='Canta'):
        bpy.ops.mesh.primitive_cube_add(size=1);o=C.object;o.name=nm;o.scale=(w,d,h);bpy.ops.object.transform_apply(scale=True);b=o.modifiers.new('b','BEVEL');b.width=rr;b.segments=5;u=o.modifiers.new('u','SUBSURF');u.subdivision_type='SIMPLE';u.levels=4;apply_mods(o)
        for v in o.data.vertices:
            p=v.co.copy();fx=1-(2*p.x/w)**2;fz=1-(2*p.z/h)**2;y=p.y*(1+puf/d*2*max(0,fx*fz)) ;v.co=M(p.x*(1+.05*(-p.z/h))+cx_,y+cz[0]+.0018*nz3(p,40),p.z+cz[1]+.0015*nz3(p+V(3,1,1),30))
        o.data.materials.append(m);bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free();P(smooth(o));return o
    ku(W_,H_,D_,0,(D_/2,0));ku(W_*1.06,H_*.46,D_*.34,0,(D_*.93,H_*.26),.009,.008,'Kapak');ku(W_*1.06,.014,D_*1.0,0,(D_*.55,H_*.5),.006,.002,'Ust')
    fy=D_*1.10+.012
    vs=[];
    o=grid(4,30,lambda u,v:M((u-.5)*.019,fy+.003-.008*max(0,v-.62)/.38,H_*.46-H_*.72*v),DKo,'Dil2');P_(temiz(o,.004,DKo,off=0));toka(M(0,fy+.004,H_*.02),out,V(0,0,-1),.028,.032,bk,.0026)

def askilar(cc,n,H_,dxs,m,r=.0052):
    """çantayı gerçekten kemere asar: askı kemerin üstünden döner"""
    C.view_layer.update();T_=[]
    for o in bpy.data.objects:
        if o.name.startswith('Serit') and len(o.data.vertices)>200:
            b=[V(*q) for q in o.bound_box];zz=[q.z for q in b];xx=[q.x for q in b]
            if .95<min(zz) and max(zz)<1.30 and max(xx)-min(xx)>.2:T_.append(BVHTree.FromObject(o,dgn()))
    t=V(0,0,1).cross(n).normalized();n=V(n.x,n.y,0).normalized()
    for dx in dxs:
        p=cc+t*dx+n*.020+V(0,0,H_*.5-.004);hit=[]
        for k in range(90):
            z=p.z+k*.002;q=V(p.x,p.y,z)
            hs_=[h for h in(B_.ray_cast(q+n*.30,-n,.5) for B_ in T_) if h[0]]
            if hs_:hit.append(max((h[0] for h in hs_),key=lambda h:h.dot(n)))
            elif hit:break
        if not hit:print('ASKI YOK',dx);continue
        a,b=hit[0],hit[-1];P(tube(spl_yol([p-V(0,0,.012),p+n*.004,(p+a)/2+n*.004,a+n*.006,(a+b)/2+n*.0075,b+n*.005,b-n*.004+V(0,0,.004)]),r,m,4))
def spl_yol(L):
    q=ornek(L,.004);return smo(q,2)
