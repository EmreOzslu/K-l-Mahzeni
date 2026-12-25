"""python orgu.py KOD… : /tmp/bl/oyun/<kod>.npz → sade ağ + tek doku + kemik/ağırlık/parça → /tmp/bl/oyun/<kod>_s.npz, assets/kulsoy1135/<kod>.webp.
Uzay three.js: x aynı, y yukarı, z = -y. Üçgen: canavar ~5.200, boss ~13.000 (760 bütçesi: dış hatla birlikte iki katı çizilir)."""
import sys,json,time,pathlib
K=pathlib.Path(__file__).resolve().parent;sys.path[:0]=[str(K.parent/'canavar'),str(K.parent/'boss')]
import numpy as np,fast_simplification as fs,xatlas
from scipy.spatial import cKDTree
from scipy import ndimage as nd
from PIL import Image
import fizik
ARA=pathlib.Path('/tmp/bl/oyun');CIK=K.parents[2]/'assets/kulsoy1135';CIK.mkdir(parents=True,exist_ok=True)
IC=dict(et=((92,16,14),(150,42,34),(222,205,176)),kemik=((120,104,80),(176,160,130),(228,214,186)),mum=((176,140,84),(206,176,120),(236,216,168)),odun=((74,48,28),(126,88,52),(186,146,96)),tas=((52,50,50),(92,90,88),(140,136,130)),kor=((70,14,6),(214,70,16),(255,178,70)),cam=((70,110,120),(130,176,180),(214,236,230)),mantar=((150,128,100),(196,176,146),(236,222,196)),toz=((88,80,72),(132,122,108),(178,168,150)))
TY=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1)
def normal(V,F):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);N=np.zeros_like(V)
    for i in range(3):np.add.at(N,F[:,i],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
class Y_:pass
def agirlik(Y,V,g,M):
    """Köşe başına en çok 4 kemik: ata() zincir konumu, eklemlerde yumuşak geçiş, uzuv kökünde ana kemiğe karışma."""
    z,ko,_,kb=fizik.ata(Y,V,g);n=len(V);B=Y.B;ix={b['ad']:i for i,b in enumerate(B)};I=np.zeros((n,4),int);W=np.zeros((n,4));tek=ko>90
    zs={}
    for i,b in enumerate(B):zs.setdefault(b['z'],[]).append(i)
    for i,b in enumerate(B):
        m=np.where(kb==i)[0]
        if not len(m):continue
        L=zs[b['z']];s=b['s'];t=np.where(tek[m],.5,ko[m]-s);I[m]=i;w=np.zeros((len(m),4));w[:,0]=1
        son=next((q for q in L if B[q]['s']==s+1),None);on=next((q for q in L if B[q]['s']==s-1),None)
        r=.22
        if son is not None:a=np.clip((t-(1-r))/(2*r),0,.5);w[:,0]-=a;w[:,1]=a;I[m,1]=son
        if on is not None:a=np.clip((r-t)/(2*r),0,.5);w[:,0]-=a;w[:,2]=a;I[m,2]=on
        elif b['ust'] in ix and b['ust']!=b['ad']:a=np.clip((.30-t)/.30,0,1)*.5;a=np.where(tek[m],0,a);w[:,0]-=a;w[:,3]=a;I[m,3]=ix[b['ust']]
        W[m]=w
    p=fizik.parca(Y,z,ko);return I,W,p,z,ko
def ayikla(k,Y,v,f,g,ad,I,W,P):
    """Tek parça nesne (kılıç, kalkan, körük) yakınından geçtiği yabancı kemiğe bağlanmasın: iskelette birbirine komşu en büyük kemik kümesi kalır, öbür köşeler ağ üzerinde en yakınını izler.
    ayar.json 'kok': {nesne adı: kemik} kümeyi elle seçer."""
    from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components
    n=len(v);_,et=connected_components(coo_matrix((np.ones(len(f)*3),(f.ravel(),f[:,[1,2,0]].ravel())),shape=(n,n)),directed=False);B=Y.B;ix={b['ad']:i for i,b in enumerate(B)};on={}
    for i,b in enumerate(B):
        o=[j for j,q in enumerate(B) if q['z']==b['z'] and q['s']==b['s']-1]
        if not o and b['ust'] in ix and b['ust']!=b['ad']:o=[ix[b['ust']]]
        for j in o:on.setdefault(i,set()).add(j);on.setdefault(j,set()).add(i)
    bas=I[np.arange(n),W.argmax(1)];KOK=AYAR.get(k,{}).get('kok',{})
    for c in np.unique(et):
        m=np.where(et==c)[0];u,say=np.unique(bas[m],return_counts=True);adi=ad[g[m[0]]];is_=next((q for a,q in KOK.items() if a in adi),None)
        if len(u)<2 and is_ is None or adi in AYAR.get(k,{}).get('atla',[]):continue
        U=set(u.tolist());kum=[];sy=dict(zip(u.tolist(),say.tolist()))
        while U:
            q=[U.pop()];y=set(q)
            while q:
                for j in on.get(q.pop(),()):
                    if j in U:U.discard(j);y.add(j);q.append(j)
            kum.append(y)
        if is_:
            sec=next((y for y in kum if any(B[i]['ad']==is_ for i in y)),None)
            if sec is None:   # bu parça köke hiç değmiyor: bütünüyle onun olur
                b=ix[is_];h=np.where(bas==b)[0]
                if len(h):I[m]=0;W[m]=0;I[m,0]=b;W[m,0]=1;P[m]=np.bincount(P[h]).argmax()
                continue
            sec={i for i in sec if B[i]['ad']==is_} if is_.startswith(('hand','elb')) else sec
        else:sec=max(kum,key=lambda y:sum(sy[i] for i in y))
        iyi=np.isin(bas[m],list(sec))
        if iyi.all() or not iyi.any():continue
        if '--dok' in sys.argv or not is_ and len(m)>25:print(k,adi,len(m),'kaldı',{B[i]['ad']:sy[i] for i in sec},'gitti',{B[i]['ad']:sy[i] for i in u if i not in sec},flush=True)
        q=cKDTree(v[m[iyi]]).query(v[m[~iyi]])[1];kay=m[iyi][q];he=m[~iyi]
        if is_ or len(sec)<3 and iyi.sum()<len(m)*.5:   # sert nesne: tek kemik, karışım yok
            I[he]=0;W[he]=0;I[he,0]=bas[kay];W[he,0]=1
        else:I[he]=I[kay];W[he]=W[kay]
        P[he]=P[kay]
def yama(k,Y,v,f,g,ad,I,W,P):
    """Aynı ağ içinde yabancı kemik adacığı (önlüğe değen elin izi): iskelette uzak iki kemiği birleştiren kenarlar sökülür, ana yamadan kopan adacık komşusunu izler."""
    from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components,shortest_path
    B=Y.B;ix={b['ad']:i for i,b in enumerate(B)};m=len(B);A=np.zeros((m,m));n=len(v)
    for i,b in enumerate(B):
        o=[j for j,q in enumerate(B) if q['z']==b['z'] and q['s']==b['s']-1] or ([ix[b['ust']]] if b['ust'] in ix and b['ust']!=b['ad'] else [])
        for j in o:A[i,j]=A[j,i]=1
    U=shortest_path(A,unweighted=True);e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]])
    for _ in range(3):
        bas=I[np.arange(n),W.argmax(1)];kot=U[bas[e[:,0]],bas[e[:,1]]]>2
        if not kot.any():break
        tum=connected_components(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(n,n)),directed=False)[1];q=e[~kot];par=connected_components(coo_matrix((np.ones(len(q)),(q[:,0],q[:,1])),shape=(n,n)),directed=False)[1];boy=np.bincount(par);don=0
        for c in np.unique(tum[e[kot].ravel()]):
            h=np.where(tum==c)[0];u=np.unique(par[h]);ana=u[boy[u].argmax()];d=h[par[h]!=ana];t=h[par[h]==ana]
            if not len(d) or len(d)>len(h)*.45:continue
            y=t[cKDTree(v[t]).query(v[d])[1]];I[d]=I[y];W[d]=W[y];P[d]=P[y];don+=len(d)
        if not don:break
    bas=I[np.arange(n),W.argmax(1)];kot=U[bas[e[:,0]],bas[e[:,1]]]>2
    if kot.any():
        import collections;print(k,'kalan uzak kenar',int(kot.sum()),collections.Counter((ad[g[a]],B[bas[a]]['ad'],B[bas[b]]['ad']) for a,b in e[kot]).most_common(4),flush=True)
def seyrek(v,f,h):
    """Yüzlerce küçük parçalı nesne (midye, tüy, boncuk): en iri parçalar kalır, her biri ayrı sadeleşir, kalanlar biraz büyür ki örtü seyrelmesin."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components as cc
    n=len(v);_,l=cc(coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),(n,n)),False);lf=l[f[:,0]];ar=np.zeros(l.max()+1);np.add.at(ar,lf,np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1)/2)
    o=np.argsort(-ar);o=o[ar[o]>0];m=min(len(o),max(1,h//10));o=o[:m];pay=ar[o]**.5;pay=np.maximum(8,h*pay/pay.sum());buy=min(1.35,(ar.sum()/max(ar[o].sum(),1e-9))**.35);A=[];B=[];b=0
    for c,t in zip(o,pay):
        q=f[lf==c];u,i=np.unique(q,return_inverse=True);w=v[u];q=i.reshape(-1,3);t=int(t)
        if len(q)>t:
            w2,q2=fs.simplify(w.astype(np.float32),q.astype(np.int32),target_count=t,agg=8)
            if len(q2):w,q=w2.astype(float),q2
        w=w.mean(0)+(w-w.mean(0))*buy;A.append(w);B.append(q+b);b+=len(w)
    return np.vstack(A),np.vstack(B)
def cokert(v,f,h):
    """Kenarı açık yüzlerce kart (pul, yaprak): hızlı sadeleştirici açık kenarı korur, Blender'ın çökertmesi korumaz."""
    import bpy
    me=bpy.data.meshes.new('c');me.from_pydata(v.tolist(),[],f.tolist());o=bpy.data.objects.new('c',me);bpy.context.scene.collection.objects.link(o);m=o.modifiers.new('d','DECIMATE');m.ratio=h/len(f);m.use_collapse_triangulate=True
    q=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();q.calc_loop_triangles();V=np.zeros(len(q.vertices)*3);q.vertices.foreach_get('co',V);T=np.zeros(len(q.loop_triangles)*3,int);q.loop_triangles.foreach_get('vertices',T);bpy.data.objects.remove(o);bpy.data.meshes.remove(me);return V.reshape(-1,3),T.reshape(-1,3)
def yap(k):
    t0=time.time();M=json.load(open(ARA/f'{k}.json'));D=np.load(ARA/f'{k}.npz');V,F,C,E,G=D['V'].astype(np.float64),D['F'],D['C'],D['E'],D['G'];boss=k[0]=='b';HED=13000 if boss else 5200;TX=1024 if boss else 512
    Y=Y_();Y.kem=[(a,None) for a in M['kem']];Y.bag=dict(M['bag'],**AYAR.get(k,{}).get('bag',{}));M['bag']=Y.bag;Y.agirlik=M['agirlik'];Y.B=[dict(b,a=np.array(b['a']),b=np.array(b['b'])) for b in M['B']];Y.K=[dict(q,yer=np.array(q['yer']),yon=np.array(q['yon'])) for q in M['K']]
    ad=M['ad'];AT=AYAR.get(k,{}).get('at',());YERDE=('Yerdeki','Zemin','Kaya','Döküntü')+tuple(AT);no=G[F[:,0]]
    al=[i for i,a in enumerate(ad) if not any(a.startswith(q) for q in YERDE)]
    # nesne başına üçgen payı: yüzey^.5, uzunluk ve ayrıntıya göre
    nes=[];
    for i in al:
        f=F[no==i]
        if not len(f):continue
        u,inv=np.unique(f,return_inverse=True);v=V[u];f=inv.reshape(-1,3);ar=np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1).sum()/2;onem=AYAR.get(k,{}).get('onem',{}).get(ad[i],1.)
        nes.append((i,u,v,f,ar**.62*onem*(1.7 if ad[i] in('Beden','Baş','Yüz','Kafa') else 1)))
    top=sum(q[4] for q in nes);SV=[];SF=[];SG=[];b=0;kal=HED;sira=sorted(nes,key=lambda q:len(q[3])/q[4]);pay=top
    for i,u,v,f,a in sira:
        h=max(12,int(kal*a/pay));pay-=a
        if len(f)>h:
            # üst üste köşeleri kaynat
            q=np.round(v/(np.ptp(v,0).max()*2e-5+1e-9)).astype(np.int64);_,s,r=np.unique(q,axis=0,return_index=True,return_inverse=True);v=v[s];f=r.reshape(-1)[f];f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])]
            pr=v
            if len(f)>h:
                v2,f2=fs.simplify(v.astype(np.float32),f.astype(np.int32),target_count=h,agg=5)
                if len(f2)>h*1.25:v2,f2=seyrek(v,f,h)
                if len(f2)>h*1.25:v2,f2=cokert(v,f,h)
                v,f=v2.astype(float),f2
        kal-=len(f);SV.append(v);SF.append(f+b);SG.append(np.full(len(v),i));b+=len(v)
    if '--dok' in sys.argv:print([(ad[q[0]],len(q[3]),len(s)) for q,s in zip(sira,SF)])
    v=np.vstack(SV);f=np.vstack(SF);g=np.concatenate(SG)
    # ağırlık ve parça (nesne grubu bazında)
    I=np.zeros((len(v),4),int);W=np.zeros((len(v),4));P=np.zeros(len(v),int)
    for i in np.unique(g):
        m=np.where(g==i)[0];a,w,p,_,_=agirlik(Y,v[m],ad[i],M);I[m]=a;W[m]=w
        P[m]=0 if(any(q in ad[i] for q in fizik.YUM) or ad[i] in M['sabit']) and ad[i] not in M['bag'] else p
    ayikla(k,Y,v,f,g,ad,I,W,P);yama(k,Y,v,f,g,ad,I,W,P)
    # üçgenin parçası: çoğunluk; sınır köşeleri iki yana kopyalanır
    pt=P[f];fp=np.where(pt[:,1]==pt[:,2],pt[:,1],pt[:,0])
    N0=normal(v,f)
    key=np.stack([f.ravel(),np.repeat(fp,3)],1);u,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.reshape(-1);src=u[:,0];v,g,I,W,N0=v[src],g[src],I[src],W[src],N0[src];P=u[:,1];f=inv.reshape(-1,3)
    # normal: yüksek ağdan yumuşatılmış
    NH=normal(V,F);sub=np.isin(G,al);ids=np.where(sub)[0];tr=cKDTree(V[ids]);r=float(np.median(np.linalg.norm(v[f[:,0]]-v[f[:,1]],axis=1)))*.35
    dq,iq=tr.query(v,k=12,distance_upper_bound=max(r,.01));N=np.zeros_like(v)
    for j in range(12):
        ok=np.isfinite(dq[:,j]);h=ids[iq[ok,j]];w=(G[h]==g[ok])*(np.einsum('ij,ij->i',NH[h],N0[ok])>-.1);N[ok]+=NH[h]*w[:,None]
    N=N+N0*.6;N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    # kapaklar: her kesikte iki yan
    kU=[];kv=[];kf=[];kp=[];kI=[];kW=[];kN=[];b=len(v);
    ust={}
    for j,q in enumerate(Y.K):
        a=[(i,o) for i,o in enumerate(Y.K) if o['z']==q['z'] and (o['s']+o['o'])<(q['s']+q['o'])]
        ust[j+1]=max(a,key=lambda x:x[1]['s']+x[1]['o'])[0]+1 if a else None
    ix={q['ad']:q for q in Y.B};bix={q['ad']:i for i,q in enumerate(Y.B)}
    def parca_kem(ad):   # bir kemiğin başı hangi parçada
        q=ix[ad];p=0
        for i,o in enumerate(Y.K):
            if o['z']==q['z'] and q['s']+.02>=o['s']+o['o']:p=i+1
        return p
    # zincirin bağlı olduğu ana parça
    for j in ust:
        if ust[j] is None:
            z=Y.K[j-1]['z'];kk=next(q for q in Y.B if q['z']==z and q['s']==0);ust[j]=parca_kem(kk['ust']) if kk['ust'] in ix and ix[kk['ust']]['z']!=z else 0
    # gerçek kesik kenarı: iki parçanın üçgenleri arasındaki ortak kenarlar, kendi merkezine yelpaze
    ken={};fo=src[f];fpp=P[f[:,0]]
    for t in range(len(f)):
        for e in range(3):
            x,y=int(fo[t,e]),int(fo[t,(e+1)%3]);ken.setdefault((min(x,y),max(x,y)),[]).append((t,e))
    KS={}
    for (x,y),L in ken.items():
        if len(L)<2:continue
        p0=fpp[L[0][0]]
        for t,e in L[1:]:
            if fpp[t]!=p0:
                KS.setdefault((min(p0,fpp[t]),max(p0,fpp[t])),[]).append((L[0],(t,e)));break
    for (p0,p1),L in KS.items():
        j=p1 if p1 and ust.get(p1)==p0 else(p0 if p0 and ust.get(p0)==p1 else 0)
        if not j:continue
        q=Y.K[j-1];mer=np.array([(v[f[a[0],a[1]]]+v[f[a[0],(a[1]+1)%3]])/2 for a,_ in L]);h=mer-q['yer'];h=np.linalg.norm(h-(h@q['yon'])[:,None]*q['yon'],axis=1);md=np.percentile(h,40);ok=h<max(md*1.9,.02);c0=mer[ok].mean(0) if ok.any() else q['yer'];R=float(np.median(np.linalg.norm(mer[ok]-c0,axis=1))) if ok.any() else .02
        for yan in(0,1):
            pts=[];ff=[];nn_=[];uu=[];kk={};bi=[];bw=[]
            p=fpp[L[0][yan][0]] if False else None
            for z_,(A_,B_) in enumerate(L):
                if not ok[z_]:continue
                for t,e in(A_,B_):
                    pp=fpp[t];yn=-1. if pp==j else 1.
                    if (pp==j)!=(yan==0):continue
                    tri=[]
                    for q_ in((e+1)%3,e):   # ters sıra: kapak dışa bakar
                        i0=int(f[t,q_])
                        if i0 not in kk:
                            kk[i0]=len(pts);x=v[i0];pts.append(x);d_=x-c0;d_/=max(np.linalg.norm(d_),1e-9);nn_.append(q['yon']*yn*.85+d_*.35);aa=len(kk)*2.399;uu.append([.045+.024*np.cos(aa),.965+.024*np.sin(aa)]);bi.append(I[i0]);bw.append(W[i0])
                        tri.append(kk[i0])
                    ff.append((tri[0],tri[1],-1))
            if len(ff)<3:continue
            yn=-1. if yan==0 else 1.;m_=len(pts);pts.append(c0+q['yon']*yn*R*.18);nn_.append(q['yon']*yn);uu.append([.045,.965]);bi.append(bi[0]);bw.append(bw[0]);ff=np.array([(a_,b_,m_) for a_,b_,_ in ff]);pts=np.array(pts)
            kv.append(pts);kf.append(ff+b);b+=len(pts);kp.append(np.full(len(pts),j if yan==0 else ust[j]));kN.append(np.array(nn_));kU.append(np.array(uu));kI.append(np.array(bi));kW.append(np.array(bw))
    nk=len(v);nf=len(f)
    if kv:v=np.vstack([v]+kv);f=np.vstack([f]+kf);P=np.concatenate([P]+kp);N=np.vstack([N]+kN);I=np.vstack([I]+kI);W=np.vstack([W]+kW);g=np.concatenate([g,np.full(len(v)-nk,-1)])
    # ---- açılım: kapaklar ortak köşede
    at=xatlas.Atlas();at.add_mesh(v[:nk].astype(np.float32),f[:nf].astype(np.uint32),N[:nk].astype(np.float32));co=xatlas.ChartOptions();co.max_iterations=3;co.max_cost=9.;co.normal_deviation_weight=1.2;co.normal_seam_weight=.5;po=xatlas.PackOptions();po.padding=3;po.resolution=TX;po.bilinear=True;po.bruteForce=False;at.generate(co,po);vm,fi,uv=at[0]
    uv=uv.copy();SER=.93;uv[:,1]*=SER;kf2=f[nf:]
    if len(kf2):
        ku=np.vstack(kU)
    ay=len(vm);v2=v[vm];N2=N[vm];I2=I[vm];W2=W[vm];P2=P[vm];g2=g[vm];f2=fi.astype(int)
    if len(kf2):v2=np.vstack([v2,v[nk:]]);N2=np.vstack([N2,N[nk:]]);I2=np.vstack([I2,I[nk:]]);W2=np.vstack([W2,W[nk:]]);P2=np.concatenate([P2,P[nk:]]);uv=np.vstack([uv,ku]);f2=np.vstack([f2,kf2-nk+ay])
    # ---- doku: her teksel yüksek ağda aynı nesnenin en yakın köşelerinden
    pos=np.zeros((TX,TX,3));sah=np.zeros((TX,TX),bool);ng=np.zeros((TX,TX),int);nn=np.zeros((TX,TX,3))
    for a,b_,c in fi.astype(int):
        T=uv[[a,b_,c]]*TX;x0,y0=np.floor(T.min(0)-1).astype(int);x1,y1=np.ceil(T.max(0)+1).astype(int);x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,TX-1),min(y1,TX-1)
        if x1<x0 or y1<y0:continue
        X,Yy=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5);d=(T[1,1]-T[2,1])*(T[0,0]-T[2,0])+(T[2,0]-T[1,0])*(T[0,1]-T[2,1])
        if abs(d)<1e-9:continue
        l0=((T[1,1]-T[2,1])*(X-T[2,0])+(T[2,0]-T[1,0])*(Yy-T[2,1]))/d;l1=((T[2,1]-T[0,1])*(X-T[2,0])+(T[0,0]-T[2,0])*(Yy-T[2,1]))/d;l2=1-l0-l1;e=-.04;m=(l0>=e)&(l1>=e)&(l2>=e)
        if not m.any():continue
        q=l0[m][:,None]*v2[a]+l1[m][:,None]*v2[b_]+l2[m][:,None]*v2[c];yy,xx=np.where(m);pos[yy+y0,xx+x0]=q;nn[yy+y0,xx+x0]=np.cross(v2[b_]-v2[a],v2[c]-v2[a]);sah[yy+y0,xx+x0]=True;ng[yy+y0,xx+x0]=g2[a]
    R_=np.zeros((TX,TX,3));A=np.zeros((TX,TX));Er=np.zeros((TX,TX,3));nn/=np.maximum(np.linalg.norm(nn,axis=2,keepdims=True),1e-12)
    for i in np.unique(g):
        if i<0:continue
        m=sah&(ng==i)
        if not m.any():continue
        h=np.where(G==i)[0];KK=min(4 if len(h)>400 else 3,len(h));dq,iq=cKDTree(V[h]).query(pos[m],k=KK);dq=dq.reshape(-1,KK);iq=iq.reshape(-1,KK);w=1/(dq+1e-4);w*=(np.einsum('ijk,ik->ij',NH[h][iq],nn[m])>-.2)+.02;w/=w.sum(1,keepdims=True);c=(C[h][iq]*w[...,None]).sum(1);e=(E[h][iq]*w[...,None]).sum(1)
        # ince kabartı: yüksek ağın normali yukarıdan ışıkla köşeye işlenir
        nh=(NH[h][iq]*w[...,None]).sum(1);fark=np.einsum('ij,ij->i',nh-nn[m],np.tile([0,-.35,.94],(m.sum(),1)));met,ruf,gec=M['met'][i];c=c*(1+np.clip(fark,-.7,.7)*.55)[:,None]
        R_[m]=c;Er[m]=e
    L=Er.max(2);isi=np.clip(L/1.2,0,1)**.7;sa=isi>.02
    tm=1-np.exp(-Er*.55);c=np.where(isi[...,None]>.02,R_*(1-isi[...,None])+tm*isi[...,None],R_);c=np.clip(c,0,1);c=np.where(c<=.0031308,c*12.92,1.055*np.power(np.maximum(c,1e-6),1/2.4)-.055)
    # parlaklık: kahverengiye gömülmesin
    if sah.any():
        y=c[sah&~sa]@[.3,.59,.11];o=np.median(y);h=AYAR.get(k,{}).get('ton',.33);gm=np.clip(np.log(h)/np.log(max(o,.02)),.55,1.15);c=np.where(isi[...,None]>.3,c,np.power(c,gm))
    # kapak karosu
    rn=np.random.default_rng(5);yy,xx=np.mgrid[0:TX,0:TX];d=np.hypot((xx+.5)/TX-.045,(yy+.5)/TX-.965)/.026;kar=d<1.25;a,b_,cc=[np.array(q)/255 for q in IC.get(M['ic'],IC['et'])];g_=nd.gaussian_filter(rn.random((TX,TX)),1.5);g_=(g_-g_.min())/np.ptp(g_);ren=np.where((d<.34)[...,None],cc,np.where((d<.44)[...,None],a,b_*(.62+.75*g_[...,None])));ren=np.where((d>.9)[...,None],a*.8,ren);c=np.where(kar[...,None],ren,c);isi=np.where(kar,.75*(d<.9) if M['ic']=='kor' else 0,isi);dol=sah|kar
    ii=nd.distance_transform_edt(~dol,return_distances=False,return_indices=True);c=c[ii[0],ii[1]];isi=isi[ii[0],ii[1]]
    im=np.dstack([np.clip(c,0,1)*255,255-np.clip(isi,0,1)*215]).astype(np.uint8);Image.fromarray(im,'RGBA').save(CIK/f'{k}.webp',quality=82 if boss else 80,method=6,alpha_quality=70,exact=True)
    # parlaklık/metal köşede: aM
    me=np.array([ (0. if q<0 else M['met'][q][0]) for q in g2]+[0.]*(len(v2)-ay));
    np.savez(ARA/f'{k}_s.npz',V=TY(v2),N=TY(N2),U=uv,F=f2,I=I2,W=W2,P=P2,M=me)
    json.dump(dict(ust=[ust[j+1] for j in range(len(Y.K))]),open(ARA/f'{k}_ust.json','w'))
    print(k,'üçgen',len(f2),'köşe',len(v2),'doku %d KB'%((CIK/f'{k}.webp').stat().st_size//1024),'%.0f sn'%(time.time()-t0),'orta ton %.2f'%o,flush=True)
AYAR={}
if (K/'ayar.json').exists():AYAR=json.load(open(K/'ayar.json'))
if __name__=='__main__':
    for k in sys.argv[1:]:
        if k[0]!='-':yap(k)
