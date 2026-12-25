"""Ragdoll ve kopma verisi: kemik zincirleri → kemik, eklem sınırı, kapsül, kütle, kesik; ağın kopan parçalara bölünmesi.
Adlar oyunun 760/860 düzeninde: arm·elb·hand, leg·kne·foot (04_rig: L = -x, R = +x). Pazu ve uyluk %40'tan kesilir (860 `kes`)."""
import numpy as np
from yont import *
TIP={'omurga':('hips','spine','chest','neck','head'),'kol':('arm','elb','hand'),'bacak':('leg','kne','foot')}
# eklem: tür, koni/menteşe sınırı (derece), burulma
EK={'hips':('kök',0,0),'spine':('koni',18,10),'chest':('koni',16,12),'neck':('koni',28,25),'head':('koni',35,40),'arm':('koni',75,45),'elb':('menteşe',(-5,140),0),'hand':('koni',40,20),'leg':('koni',55,25),'kne':('menteşe',(-140,5),0),'foot':('menteşe',(-35,30),0)}
def tur(ad):
    for k,v in(('kol','kol'),('bacak','bacak'),('omurga','omurga'),('gövde','omurga'),('kıskaç','kol')):
        if k in ad:return v
def kur(Y,V_=None):
    """V_: tüm köşeler (örnek). Kemik listesi döner."""
    B=[];C=[];say={};omur=[c for c in Y.kem if tur(c[0])=='omurga'][0];ana=np.array(omur[1],float)
    for ci,(ad,P) in enumerate(Y.kem):
        P=np.array(P,float);t=tur(ad);n=len(P)-1;x=P[:,0].mean();y='' if abs(x)<.03 or t=='omurga' else('L' if x<0 else 'R')
        if t=='omurga':
            s=list(TIP['omurga']);N=(s if n>=5 else {4:['hips','spine','chest','head'],3:['hips','chest','head'],2:['chest','head'],1:['hips']}[n]);N=N+[f'head{i}' for i in range(2,n-3)] if n>5 else N
        elif t:N=[TIP[t][min(i,2)]+(str(i-1) if i>2 else '') for i in range(n)]
        else:
            k=ad.split()[0].translate(str.maketrans('çğıöşüâ','cgiosua')).replace('+','_');N=[f'{k}{i or ""}' for i in range(n)]
        a=(t or ad,y);say[a]=say.get(a,0)+1;e=y+('' if say[a]==1 else '_'+str(say[a])) if t!='omurga' else('' if say[a]==1 else str(say[a]))
        C.append((ad,t,[x_+e for x_ in N],P))
        for i in range(n):B.append(dict(ad=N[i]+e,tip=N[i].rstrip('0123456789'),z=ci,s=i,a=P[i],b=P[i+1]))
    def enyakin(p,hepsi):
        b=None
        for q in hepsi:
            v=q['b']-q['a'];t=np.clip((p-q['a'])@v/max(v@v,1e-9),0,1);d=np.linalg.norm(p-q['a']-t*v)
            if b is None or d<b[0]:b=(d,q['ad'])
        return b[1]
    oz=[b for b in B if Y.kem[b['z']] is omur]
    for b in B:
        o=[q for q in B if q['z']==b['z'] and q['s']==b['s']-1];b['ust']=o[0]['ad'] if o else(None if b in oz else enyakin(b['a'],[q for q in B if Y.kem[q['z']][0]==getattr(Y,'baba',{}).get(Y.kem[b['z']][0])] or oz))
        b['boy']=float(np.linalg.norm(b['b']-b['a']));k=EK.get(b['tip'],('koni',40,20));b['ek'],b['sinir'],b['burul']=getattr(Y,'eklem',{}).get(b['tip'],k)
    # kesikler: zincir içi konum (kemik, oran)
    K=[]
    for ci,(ad,t,N,P) in enumerate(C):
        ozel=getattr(Y,'kes',{}).get(ad)
        if ozel is not None:L=ozel
        elif t=='omurga':L=[(len(N)-1,.0)]
        elif t in('kol','bacak'):L=[(0,.40),(1,.0)] if len(N)>1 else [(0,.3)]
        else:L=[(0,.10)]
        for s,o in L:K.append(dict(z=ci,s=s,o=o,kemik=N[s],yer=P[s]+(P[s+1]-P[s])*o,yon=birim(P[s+1]-P[s])))
    Y.B,Y.K,Y.C=B,sorted(K,key=lambda k:(k['z'],k['s']+k['o'])),C;return Y
def ata(Y,v,grup=None):
    """Köşe → (zincir, zincir konumu, uzaklık). Y.bag {grup: zincir adı}: süs yalnız o zincire bağlanır; ad "!" ile biterse bölünmez, zincirin son parçasıyla gider."""
    bg=getattr(Y,"bag",{}).get(grup);tek=bool(bg) and bg.endswith("!");bg=bg.rstrip("!") if bg else None
    v=np.asarray(v,float);en=np.full(len(v),9e9);zi=np.zeros(len(v),int);ko=np.zeros(len(v));kb=np.zeros(len(v),int)
    for i,b in enumerate(Y.B):
        if bg and Y.kem[b['z']][0]!=bg:continue
        d=b['b']-b['a'];t=np.clip((v-b['a'])@d/max(d@d,1e-9),0,1);u=np.linalg.norm(v-b['a']-t[:,None]*d,axis=1);r=getattr(Y,'agirlik',{}).get(Y.kem[b['z']][0],1. if tur(Y.kem[b['z']][0])!='omurga' else .72);u=u*r;k=u<en;en[k]=u[k];zi[k]=b['z'];ko[k]=b['s']+t[k];kb[k]=i
    if tek:ko[:]=99.
    return zi,ko,en,kb
def parca(Y,zi,ko):
    """Kopan parça numarası: 0 gövde, i+1 = Y.K[i]'den sonrası."""
    p=np.zeros(len(zi),int)
    for i,k in enumerate(Y.K):p[(zi==k['z'])&(ko>=k['s']+k['o'])]=i+1
    return p
YUM=('etek','Etek','Peştamal','Peçe','pelerin','Pelerin','Cüppe','Tüy pelerin','Kumaş')
def bol(Y,noktalar):
    """noktalar: [(grup, köşe dizisi)] → kapsül yarıçapı, kütle, denetim."""
    tum=[];kk=[]
    for g,v in noktalar:
        if any(q in g for q in YUM) or g in getattr(Y,'sabit',{}):continue
        z,k,d,b=ata(Y,v,g);tum.append(v);kk.append(b)
    v=np.vstack(tum);b=np.concatenate(kk)
    for i,q in enumerate(Y.B):
        w=v[b==i];d=q['b']-q['a'];L=max(q['boy'],1e-6);r=.03
        if len(w)>8:t=(w-q['a'])@d/L**2;m=(t>.1)&(t<.9);w_=w[m] if m.sum()>8 else w;r=np.median(np.linalg.norm(w_-q['a']-np.clip(((w_-q['a'])@d/L**2),0,1)[:,None]*d,axis=1))
        q['r']=float(np.clip(r,.015,min(.42,.55*L+.04)));q['kutle']=float(getattr(Y,'oz',1050)*getattr(Y,'yogun',{}).get(Y.kem[q['z']][0],1.)*np.pi*q['r']**2*(L+q['r']*1.33))
    # komşu kütle oranı 1:5'i geçmesin (çözücü kararlılığı)
    A={q['ad']:q for q in Y.B}
    for q in Y.B:   # uzuvda uç, köke göre ağırlaşmasın
        if tur(Y.kem[q['z']][0]) in('kol','bacak') and q['s']:q['kutle']=min(q['kutle'],A[q['ust']]['kutle'])
    for _ in range(8):
        for q in Y.B:
            u=A.get(q['ust'])
            if u:q['kutle']=max(q['kutle'],u['kutle']/(3 if tur(Y.kem[q['z']][0]) in('kol','bacak') and q['s'] else 5));u['kutle']=max(u['kutle'],q['kutle']/5)
    # atalet tabanı: çocuk eklem kola uzaksa küçük gövde savrulup titremesin
    for q in Y.B:
        m=(q['a']+q['b'])/2;u=max([np.linalg.norm(c['a']-m) for c in Y.B if c['ust']==q['ad']]+[np.linalg.norm(q['a']-m)]);q['atalet']=float(q['kutle']*max(q['boy']**2/12+.4*q['r']**2,.8*u*u))
    for k in Y.K:
        w=v[np.abs((v-k['yer'])@k['yon'])<.03];w=w[np.linalg.norm(w-k['yer'],axis=1)<A[k['kemik']]['r']*2.2+.02];h=w-k['yer'];h=h-(h@k['yon'])[:,None]*k['yon'];k['r']=float(np.clip(np.percentile(np.linalg.norm(h,axis=1),45) if len(w)>8 else A[k['kemik']]['r'],.012,.40))
def disa(Y,ad,boy):
    """three.js uzayı: x aynı, y yukarı, z = -y (canavar +z'ye bakar)."""
    T=lambda p:[round(float(p[0]),4),round(float(p[2]),4),round(float(-p[1]),4)]
    return dict(ad=ad,boy=round(boy,3),uzay='three.js: y yukarı, +z ön, metre',sonum=getattr(Y,'sonum',[.12,1.2]),kemik=[dict(ad=b['ad'],ust=b['ust'],bas=T(b['a']),son=T(b['b']),kapsul=dict(r=round(b['r'],4),boy=round(b['boy'],4)),kutle=round(b['kutle'],2),atalet=round(b['atalet'],4),eklem=b['ek'],sinir=b['sinir'],burulma=b['burul']) for b in Y.B],
        kesik=[dict(kemik=k['kemik'],kes=round(float(k['o']),2),yer=T(k['yer']),yon=T(k['yon']),r=round(k['r'],4)) for k in Y.K],ic=getattr(Y,'ic','et'),zayif=getattr(Y,'zayif',[]))
def denetle(Y):
    H=[];A={b['ad']:b for b in Y.B}
    if len(A)!=len(Y.B):H.append('aynı adlı kemik')
    if sum(b['ust'] is None for b in Y.B)!=1:H.append('kök sayısı')
    for b in Y.B:
        if b['boy']<.02:H.append('kısa '+b['ad'])
        u=A.get(b['ust'])
        if u and max(u['kutle']/b['kutle'],b['kutle']/u['kutle'])> 5.6:H.append('kütle '+b['ad'])
        s=b['ad'];n=0
        while s and n<40:s=A[s]['ust'];n+=1
        if n>=40:H.append('döngü '+b['ad'])
    return H
