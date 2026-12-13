#!/usr/bin/env python3
"""Fırtına Cadısı yürüyüş ve koşu klipleri (432). Yalnız NumPy (tools/rot427.py).

ACCAD / The Ohio State University Open Motion Project, CC BY 3.0:
Female1_B03_Walk1 (iki adım döngüsü, kare 58-103) ve Female1_C03_Run (bir döngü, kare 4-18).
Kaynak: atölyedeki editor/mocap örnekleri (ham BVH oyuna girmez).
Yöntem 379'un şövalye koşusu gibi: düz çizgiye çevrilir, yerinde oynatılır, dikiş kapatılır,
cadi.glb iskeletine bacak boyuyla ölçeklenir; ayaklar dar (elbise), bacaklar IK ile.
Çalışma anında evre kat edilen yoldan ilerler (span), hız değişmez.
"""
import argparse,base64,hashlib,json,re,zlib
from pathlib import Path
import numpy as np
from rot427 import R,gauss1d
from mocap_cadi427 import BONES,UP,unit,between,axes,skeleton

ROOT=Path(__file__).resolve().parents[1]
MODULE=ROOT/'src/js/x/432_cadi_yuruyus.js'
CLIPS={
 'W':dict(id='Female1_B03_Walk1',n=139,s=58,e=103,N=48,seam=6,sha='12db26521ad7b13bf3727ff1ccf9b9eda5d7d7beb00b801b01e5da9a14269bf2'),
 'R':dict(id='Female1_C03_Run',n=22,s=4,e=18,N=44,seam=3,sha='f0bfb1e5cf817c660aa5591922710d69b3404e0c8768ebecdd4eb088f4b71059'),
}
def raw(c):
    from mocap_kasaba348 import decode
    src=ROOT/'editor/mocap'
    m=next(k for k in json.loads((src/'index.json').read_text())['motions'] if k['id']==c['id'])
    assert m['n']==c['n']
    data=zlib.decompress((src/f"part-{m['part']:02}.bin").read_bytes())[m['a']:m['a']+m['l']]
    h=hashlib.sha256(data).hexdigest()
    assert h==c['sha'],(c['id'],h)
    return decode(data,m['n'])*.01
def straighten(a,c):
    s,e=c['s'],c['e'];T=np.arange(len(a))
    low=np.minimum(a[:,16,1],a[:,20,1])
    k=low<=np.percentile(low[s:e+1],45)
    k[:s]=k[e+1:]=False
    g=np.polyval(np.polyfit(T[k],low[k],1),T)  # eğimli zemin
    a=a.copy();a[:,:,1]-=g[:,None]
    a=a[s:e+1]
    travel=a[-1,0]-a[0,0];travel[1]=0
    z=unit(travel);x=np.cross(UP,z)
    p=(a-a[0,0]*[1,0,1])@np.column_stack((x,UP,z))
    p[:,:,1]-=np.percentile(p[:,[16,20],1],6)
    return p
def loop(p,c):
    """Yürüyüş çizgisini çıkar, dikişi kapat, periyodik olarak N kareye yeniden örnekle."""
    n=len(p)-1;stride=p[-1,0,2]
    a=p.copy();a[:,:,2]-=np.linspace(0,stride,n+1)[:,None]
    diff=a[-1]-a[0];m=c['seam']
    for j in range(m+1):
        bias=.25*(1+np.cos(j*np.pi/m))*diff
        a[j]+=bias;a[-j-1]-=bias
    a=a[:-1]
    F=np.fft.rfft(a,axis=0);N=c['N']
    G=np.zeros((N//2+1,)+a.shape[1:],complex);k=min(len(F),len(G))
    G[:k]=F[:k]
    if n%2==0 and k==len(F):G[k-1]*=.5  # Nyquist terimi ikiye bölünür
    b=np.fft.irfft(G,n=N,axis=0)*N/n
    b=gauss1d(np.concatenate([b[-4:],b,b[:4]]),.6)[4:-4]
    return b,stride
def bake(p,stride,c,pos,bind,parent):
    N=len(p)
    l1=np.linalg.norm(pos['thigh_l']-pos['calf_l']);l2=np.linalg.norm(pos['calf_l']-pos['foot_l'])
    src=np.mean(np.linalg.norm(p[:,14]-p[:,15],axis=1)+np.linalg.norm(p[:,15]-p[:,16],axis=1))
    scale=(l1+l2)/src
    ankY=pos['foot_l'][1]
    floor=np.percentile(p[:,[16,20],1],10)
    width=np.mean(np.abs(p[:,[16,20],0]))
    toe=p[:,[17,21]]-p[:,[16,20]]
    flat=np.median(np.arctan2(-toe[...,1],np.hypot(toe[...,0],toe[...,2])))
    hipy=p[:,0,1].mean()
    collar={}
    for arm in (7,11):
        collar[arm]=np.array([axes(q[7]-q[11],q[4]-q[0]).inv().apply(q[arm]-q[arm-1]) for q in p])
    out=[]
    for i,q in enumerate(p):
        span=q[14]-q[18];pelvis=axes(span,UP)
        torso=axes(q[7]-q[11],q[4]-q[0])
        pv=np.array([q[0,0]*scale*.6,pos['pelvis'][1]-.012+(q[0,1]-hipy)*scale,q[0,2]*scale])
        W={parent['pelvis']:bind[parent['pelvis']],'pelvis':pelvis*bind['pelvis']}
        aim=lambda n,ch,v:between(pos[ch]-pos[n],v)*bind[n]
        for n,k in [('spine_01',.32),('spine_02',.67),('spine_03',1.)]:
            W[n]=pelvis*R.from_rotvec((pelvis.inv()*torso).as_rotvec()*k)*bind[n]
        W['neck_01']=between(pos['head']-pos['neck_01'],q[5]-q[4])*bind['neck_01']
        W['head']=axes(q[7]-q[11],(q[5]-q[4])+UP*.12)*bind['head']
        legs=[]
        for side,sign,arm,knee,foot_i in [('l',1,7,15,16),('r',-1,11,19,20)]:
            clav,upper,fore,hand,leg,calf,foot=[k+'_'+side for k in ('clavicle','upperarm','lowerarm','hand','thigh','calf','foot')]
            ride=between(collar[arm].mean(axis=0),collar[arm][i])
            W[clav]=torso*R.from_rotvec(.5*ride.as_rotvec())*bind[clav]
            x=q[arm+1]-q[arm];y=q[arm+2]-q[arm+1]
            # Elbise etekleri: kol ve önkol eteğe gömülmesin
            W[upper]=aim(upper,fore,x+np.array([sign*.03,0.,0.]))
            # Önkol üst kolu izler, sonra en kısa yayla hedefe döner (kol gövdeyi geçerken burulma sıçramaz)
            G=W[upper]*bind[upper].inv()
            W[fore]=between(G.apply(pos[hand]-pos[fore]),y+np.array([sign*.036,0.,.014]))*G*bind[fore]
            W[hand]=W[fore]*bind[fore].inv()*bind[hand]
            f=q[foot_i]*scale
            f[0]=sign*(.082+.45*(abs(q[foot_i,0])-width)*scale)
            f[1]=ankY+max(0.,(q[foot_i,1]-floor)*scale)
            t=toe[i,0 if side=='l' else 1]
            pitch=float(np.clip(np.arctan2(-t[1],np.hypot(t[0],t[2]))-flat,-.2,.85))
            f[1]=max(f[1],ankY*np.cos(pitch)+.2*np.sin(pitch))
            thigh=pelvis.apply(pos[leg]-pos['pelvis'])
            delta=f-thigh-pv
            reach=np.sqrt(max(1e-6,(l1+l2-.01)**2-delta[0]**2-delta[2]**2))
            ymax=f[1]+reach-thigh[1];pv[1]=.5*(pv[1]+ymax-np.hypot(pv[1]-ymax,.014))
            legs.append((leg,calf,foot,thigh,f,knee,pitch,sign))
        for leg,calf,foot,thigh,f,knee,pitch,sign in legs:
            u=thigh+pv;axis=unit(f-u);d=min(np.linalg.norm(f-u),l1+l2-1e-4)
            m=(l1*l1-l2*l2+d*d)/(2*d)
            pole=q[knee]-(q[knee-1]+q[knee+1])*.5
            pole=pole-axis*(axis@pole)
            if np.linalg.norm(pole)<1e-4:pole=np.array([0.,0.,1.])-axis*axis[2]
            pole=unit(pole)
            joint=u+m*axis+np.sqrt(max(0.,l1*l1-m*m))*pole
            f=joint+unit(f-joint)*l2
            W[leg]=aim(leg,calf,joint-u);W[calf]=aim(calf,foot,f-joint)
            W[foot]=R.from_rotvec(UP*.07*sign)*R.from_rotvec(np.array([1.,0,0])*pitch)*bind[foot]
        rot=np.array([(W[parent[n]].inv()*W[n]).as_quat() for n in BONES])
        out.append(np.r_[pv-pos['pelvis'],rot.ravel()])
    data=np.array(out)
    qq=data[:,3:].reshape(N,len(BONES),4)
    qq*=np.sign((qq*qq[0]).sum(axis=2,keepdims=True))
    data[:,3:]=qq.reshape(N,-1)
    smooth=np.min((qq*np.roll(qq,-1,axis=0)).sum(axis=2))
    assert smooth>.94,smooth
    assert np.max(np.abs(data))<1
    return data,stride*scale
def generate():
    pos,bind,parent=skeleton();res={}
    for k,c in CLIPS.items():
        p,stride=loop(straighten(raw(c),c),c)
        data,span=bake(p,stride,c,pos,bind,parent)
        res[k]=json.dumps(dict(n=len(data),span=round(float(span),5),names=BONES,
            raw=base64.b64encode(np.rint(data*32767).astype('<i2').tobytes()).decode()),separators=(',',':'))
    return res
if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__);ap.add_argument('--write',action='store_true')
    o=ap.parse_args()
    res=generate();before=MODULE.read_text();after=before
    for k,v in res.items():
        after,n=re.subn(r'/\*CLIP432%s\*/.*?/\*END432%s\*/'%(k,k),lambda _:'/*CLIP432%s*/%s/*END432%s*/'%(k,v,k),after,flags=re.S)
        assert n==1,k
    if o.write:MODULE.write_text(after)
    else:assert before==after,'Run --write and review'
    for k,v in res.items():print(CLIPS[k]['id'],json.loads(v)['n'],'span',json.loads(v)['span'],hashlib.sha256(v.encode()).hexdigest()[:16])
