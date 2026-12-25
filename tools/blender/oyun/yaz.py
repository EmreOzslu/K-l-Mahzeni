"""python yaz.py KOD… : <kod>_s.npz + <kod>.json + fizik verisi → ham akışlar (/tmp/bl/oyun/<kod>_h/) → node paket.mjs sıkıştırır → assets/kulsoy1135/<kod>.bin
Kemik düzeni oyunun insan iskeletine indirilir: spine+chest → chest, neck+head → head. Kesiği kemiğin içinden geçen kemik ikiye bölünür ("armL" gövdede kalır, "armL+" kopan parçayla gider)."""
import sys,json,pathlib,subprocess,glob
import numpy as np
K=pathlib.Path(__file__).resolve().parent;ARA=pathlib.Path('/tmp/bl/oyun');T=lambda p:[round(float(p[0]),4),round(float(p[2]),4),round(float(-p[1]),4)]
def fizik_oku(k):
    n=int(k[1:]);f=K.parents[2]/f'docs/tasarim/canavar18/blender/{n:02d}_ragdoll.json' if k[0]=='c' else pathlib.Path(f'/tmp/bl/boss/{n:02d}_fizik.json')
    if not f.exists():f=K.parents[2]/f'docs/tasarim/boss9/blender/{n:02d}_ragdoll.json'
    return {b['ad']:b for b in json.load(open(f))['kemik']}
def kemikler(k,M,U):
    B=M['B'];FZ=fizik_oku(k);var={b['ad']:i for i,b in enumerate(B)};birles={}
    if 'spine' in var and 'chest' in var:birles['spine']='chest'
    if 'neck' in var and 'head' in var:birles['neck']='head'
    KS=M['K'];zinc={}
    for i,b in enumerate(B):zinc.setdefault(b['z'],[]).append(i)
    def parca(z,ko):
        p=0
        for j,q in enumerate(KS):
            if q['z']==z and ko>=q['s']+q['o']-1e-6:p=j+1
        return p
    Y=[];ad2={};esle=[None]*len(B)   # eski kemik → [(alt sınır oranı, yeni ad)]
    for z,L in zinc.items():
        son=None
        for i in L:
            b=B[i];ad=birles.get(b['ad'],b['ad']);f=FZ.get(b['ad'],{});r=f.get('kapsul',{}).get('r',.05);m=f.get('kutle',2.);ust=b['ust'] if b['s']==0 or not son else None
            kes=[(j+1,q) for j,q in enumerate(KS) if q['z']==z and q['s']==b['s']];ic=[(j,q) for j,q in kes if q['o']>.03];bas=[(j,q) for j,q in kes if q['o']<=.03];a=np.array(b['a']);u=np.array(b['b'])
            p=parca(z,b['s'])
            if ad in ad2:   # birleşen ikinci yarı (chest, head)
                y=ad2[ad]
                if p!=y['part']:   # baş kesiği: boyun gövdede, kafa ayrı
                    n=dict(ad=ad+'+',ust=ad,a=a,b=u,part=p,r=r,m=m,tip=b['tip']);Y.append(n);ad2[ad+'+']=n;esle[i]=[(0.,ad+'+')];son=ad+'+'
                else:y['b']=u;y['r']=max(y['r'],r);y['m']+=m;esle[i]=[(0.,ad)];son=ad
            else:
                n=dict(ad=ad,ust=son if son else ust,kok=None if son else ust,a=a,b=u,part=p,r=r,m=m,tip=b['tip'],z=z);Y.append(n);ad2[ad]=n;esle[i]=[(0.,ad)];son=ad
            for j,q in ic:
                c=a+(u-a)*q['o'];y=ad2[son];y['b']=c;n=dict(ad=son+'+',ust=son,a=c,b=u,part=j,r=r,m=m*(1-q['o']),tip=b['tip']);y['m']=max(.3,y['m']-m*(1-q['o']));Y.append(n);ad2[n['ad']]=n;esle[i].append((q['o'],n['ad']));son=n['ad']
    for y in Y:   # başka zincire bağlananlar: bağlandığı kemiğin hangi yarısı
        u=y['ust']
        if y.get('kok'):
            i=var.get(y['kok'])
            if i is None:y['ust']=None;continue
            b=B[i];a,c=np.array(b['a']),np.array(b['b']);t=float(np.clip((y['a']-a)@(c-a)/max((c-a)@(c-a),1e-9),0,1));e=[n for o,n in esle[i] if t>=o-.001 or o==0.];y['ust']=e[-1]
        elif u is not None and u not in ad2:y['ust']=birles.get(u,u)
    # sıralama: üst önce
    S=[];kal=Y[:]
    while kal:
        n=len(kal)
        for y in kal[:]:
            if y['ust'] is None or any(q['ad']==y['ust'] for q in S):S.append(y);kal.remove(y)
        assert len(kal)<n,'döngü '+str([(y['ad'],y['ust']) for y in kal])
    return S,esle
def yaz(k):
    D=np.load(ARA/f'{k}_s.npz');M=json.load(open(ARA/f'{k}.json'));U=json.load(open(ARA/f'{k}_ust.json'))['ust'];F=D['F'];P=D['P'];tp=P[F[:,0]];s=np.argsort(tp,kind='stable');F=F[s];tp=tp[s];S,esle=kemikler(k,M,U);ix={y['ad']:i for i,y in enumerate(S)}
    # köşe ağırlığı yeni kemiklere: bölünen kemikte köşenin parçası belirler
    I=D['I'];W=D['W'];W=W/W.sum(1,keepdims=True);VB=np.zeros((len(P),len(S)))
    parS=np.array([y['part'] for y in S])
    def alt(p):   # p parçasının altında mı
        return p
    for i,L in enumerate(esle):
        m=[(I[:,c]==i)*W[:,c] for c in range(4)];w=sum(m)
        if not w.any():continue
        if len(L)==1:VB[:,ix[L[0][1]]]+=w
        else:
            hed=np.full(len(P),ix[L[0][1]])
            for o,n in L[1:]:
                j=S[ix[n]]['part'];ic=np.zeros(len(P),bool)
                for p in np.unique(P):
                    q=int(p)
                    while q>0:
                        if q==j:ic|=P==p;break
                        q=U[q-1]
                hed[ic]=ix[n]
            VB[np.arange(len(P)),hed]+=w
    I=np.argsort(-VB,axis=1,kind='stable')[:,:4];W=np.take_along_axis(VB,I,1)
    if I.shape[1]<4:q=4-I.shape[1];I=np.pad(I,((0,0),(0,q)));W=np.pad(W,((0,0),(0,q)))
    W/=W.sum(1,keepdims=True);w=np.round(W*255).astype(int);w[:,0]+=255-w.sum(1);V=D['V'];ol=float(np.abs(V).max());V=V/ol
    d=ARA/f'{k}_h';d.mkdir(exist_ok=True)
    np.concatenate([np.round(V*32767),np.round(D['M'][:,None]*255)],1).astype(np.int16).tofile(d/'p');n=np.round(D['N']*127).astype(np.int8);np.concatenate([n,np.zeros((len(n),1),np.int8)],1).tofile(d/'n')
    np.round(np.clip(D['U'],0,1)*65535).astype(np.uint16).tofile(d/'u');I.astype(np.uint8).tofile(d/'i');w.astype(np.uint8).tofile(d/'w');F.astype(np.uint32).tofile(d/'f')
    say=[int((tp==i).sum())*3 for i in range(len(M['K'])+1)]
    json.dump(dict(v=1,kod=k,n=len(V),ol=ol,boy=round(M['boy'],3),ic=M['ic'],kem=[[y['ad'],ix[y['ust']] if y['ust'] else -1,T(y['a']),T(y['b']),y['part'],round(y['r'],3),round(y['m'],1)] for y in S],par=[['',-1,say[0]]]+[[q['kemik'],U[i],say[i+1]] for i,q in enumerate(M['K'])]),open(d/'m.json','w'),ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':
    for k in sys.argv[1:]:yaz(k)
    subprocess.run(['node',str(K/'paket.mjs')]+sys.argv[1:],check=True)
