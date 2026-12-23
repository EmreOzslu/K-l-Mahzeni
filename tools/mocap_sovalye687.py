#!/usr/bin/env python3
"""Kül Şövalyesi kasaba yürüyüşü (687): W tam yürüyüş, J rahat tempo.

ACCAD / The Ohio State University Open Motion Project, CC BY 3.0: Male1_B3_Walk ve Male2_C3_Run
(atölyedeki editor/mocap örnekleri; ham BVH oyuna girmez; NumPy ve SciPy ister). J, iki kaydın aynı adım evresindeki karışımıdır:
bacak yarı koşu, gövde ve baş yürüyüş kadar dik. Düzleştirme ve dikiş 432 ile aynı; ayaklar IK.
"""
import argparse,base64,hashlib,json,re,zlib
from pathlib import Path
import numpy as np
from scipy.spatial.transform import Rotation as R
from mocap_durus375 import BONES,UP,unit,between,axes,skeleton
from mocap_cadi432 import straighten,loop

ROOT=Path(__file__).resolve().parents[1]
MODULE=ROOT/'src/js/x/687_sovalye_yuruyus.js'
SRC={'yuru':dict(id='Male1_B3_Walk',n=111,s=29,e=49,N=48,seam=3),'kos':dict(id='Male2_C3_Run',n=36,s=16,e=31,N=48,seam=3)}
def raw(c):
    from mocap_kasaba348 import decode
    src=ROOT/'editor/mocap'
    m=next(k for k in json.loads((src/'index.json').read_text())['motions'] if k['id']==c['id'])
    assert m['n']==c['n']
    return decode(zlib.decompress((src/f"part-{m['part']:02}.bin").read_bytes())[m['a']:m['a']+m['l']],m['n'])*.01
def bake(p,stride,kol,dirsek,nefes):
    """kol: omuz salınımı çarpanı · dirsek: ek dirsek bükümü (rad) · nefes: gövde burulması çarpanı"""
    pos,bind,parent=skeleton();N=len(p)
    l1=np.linalg.norm(pos['thigh_l']-pos['calf_l']);l2=np.linalg.norm(pos['calf_l']-pos['foot_l'])
    src=np.mean(np.linalg.norm(p[:,14]-p[:,15],axis=1)+np.linalg.norm(p[:,15]-p[:,16],axis=1))
    scale=(l1+l2)/src;ankY=pos['foot_l'][1]
    floor=np.percentile(p[:,[16,20],1],10);width=np.mean(np.abs(p[:,[16,20],0]))
    toe=p[:,[17,21]]-p[:,[16,20]]
    flat=np.median(np.arctan2(-toe[...,1],np.hypot(toe[...,0],toe[...,2])))
    hipy=p[:,0,1].mean();out=[]
    ort={a:(p[:,a+1]-p[:,a]).mean(axis=0) for a in(7,11)}
    for i,q in enumerate(p):
        span=q[14]-q[18];pelvis=axes(span,UP)
        torso=axes(q[7]-q[11],q[4]-q[0])
        pv=np.array([q[0,0]*scale*.7,pos['pelvis'][1]-.016+(q[0,1]-hipy)*scale,q[0,2]*scale])
        W={parent['pelvis']:bind[parent['pelvis']],'pelvis':pelvis*bind['pelvis']}
        aim=lambda n,ch,v:between(pos[ch]-pos[n],v)*bind[n]
        burul=(pelvis.inv()*torso).as_rotvec()*nefes
        gov=pelvis*R.from_rotvec(burul)
        for n,k in [('spine_01',.32),('spine_02',.67),('spine_03',1.)]:
            W[n]=pelvis*R.from_rotvec(burul*k)*bind[n]
        W['neck_01']=between(pos['head']-pos['neck_01'],unit(q[5]-q[4])+UP*.6)*bind['neck_01']
        # baş ufka bakar: gövde burulmasının üçte biri kalır
        W['head']=R.from_rotvec(gov.as_rotvec()*.3)*bind['head']
        legs=[]
        for side,sign,arm,knee,foot_i in [('l',1,7,15,16),('r',-1,11,19,20)]:
            clav,upper,fore,hand,leg,calf,foot=[k+'_'+side for k in ('clavicle','upperarm','lowerarm','hand','thigh','calf','foot')]
            W[clav]=gov*bind[clav]
            x=unit(ort[arm]+(q[arm+1]-q[arm]-ort[arm])*kol)+np.array([sign*.115,0,-.015])  # plaka omuzluk payı
            W[upper]=aim(upper,fore,x)
            G=W[upper]*bind[upper].inv();y=unit(q[arm+2]-q[arm+1])
            y=unit(y+np.array([sign*.02,dirsek*.35,dirsek]))
            W[fore]=between(G.apply(pos[hand]-pos[fore]),y)*G*bind[fore]
            W[hand]=W[fore]*bind[fore].inv()*bind[hand]
            f=q[foot_i]*scale
            f[0]=sign*(.105+.5*(abs(q[foot_i,0])-width)*scale)
            f[1]=ankY+max(0.,(q[foot_i,1]-floor)*scale)
            t=toe[i,0 if side=='l' else 1]
            pitch=float(np.clip(np.arctan2(-t[1],np.hypot(t[0],t[2]))-flat,-.3,.95))
            f[1]=max(f[1],ankY*np.cos(pitch)+.2*np.sin(pitch))
            thigh=pelvis.apply(pos[leg]-pos['pelvis']);delta=f-thigh-pv
            reach=np.sqrt(max(1e-6,(l1+l2-.012)**2-delta[0]**2-delta[2]**2))
            ymax=f[1]+reach-thigh[1];pv[1]=.5*(pv[1]+ymax-np.hypot(pv[1]-ymax,.02))
            legs.append((leg,calf,foot,thigh,f,knee,pitch,sign))
        for leg,calf,foot,thigh,f,knee,pitch,sign in legs:
            u=thigh+pv;axis=unit(f-u);d=min(np.linalg.norm(f-u),l1+l2-1e-4)
            m=(l1*l1-l2*l2+d*d)/(2*d)
            pole=q[knee]-(q[knee-1]+q[knee+1])*.5
            pole=pole-axis*(axis@pole)+(np.array([sign*.1,0.,1.])-axis*axis[2])*.06
            pole=unit(pole-axis*(axis@pole))
            joint=u+m*axis+np.sqrt(max(0.,l1*l1-m*m))*pole
            f=joint+unit(f-joint)*l2
            W[leg]=aim(leg,calf,joint-u);W[calf]=aim(calf,foot,f-joint)
            W[foot]=R.from_rotvec(UP*.12*sign)*R.from_rotvec(np.array([1.,0,0])*pitch)*bind[foot]
        out.append(np.r_[pv-pos['pelvis'],np.array([(W[parent[n]].inv()*W[n]).as_quat() for n in BONES]).ravel()])
    data=np.array(out);qq=data[:,3:].reshape(N,len(BONES),4)
    qq*=np.sign((qq*qq[0]).sum(axis=2,keepdims=True))
    data[:,3:]=qq.reshape(N,-1)
    m=np.min((qq*np.roll(qq,-1,axis=0)).sum(axis=2));assert m>.93,m
    assert np.max(np.abs(data))<=1.0001
    return np.clip(data,-1,1),stride*scale
def generate():
    K={k:loop(straighten(raw(c),c),c) for k,c in SRC.items()}
    (w,sw),(r,sr)=K['yuru'],K['kos']
    # koşuyu yürüyüşün evresine oturt: bilekler arası açıklık en iyi örtüşsün
    f=lambda a:a[:,16,2]-a[:,20,2]
    kay=max(range(len(r)),key=lambda k:float(np.dot(f(w),np.roll(f(r),k))));r=np.roll(r,kay,axis=0)
    # omurga ve baş koşuda öne yatık: gövdeyi kalça çevresinde dikleştir
    w0,r0=w-w[:,:1],r-r[:,:1]
    j=w0*.42+r0*.58
    ust=list(range(1,14));j[:,ust]=w0[:,ust]*.66+r0[:,ust]*.34
    j+=w[:,:1]*.42+r[:,:1]*.58
    res={}
    for k,(p,s,a) in {'W':(w,sw,(1.0,.10,.85)),'J':(j,sw*.42+sr*.58,(1.25,.42,.95))}.items():
        d,span=bake(p,s,*a)
        res[k]=json.dumps(dict(n=len(d),span=round(float(span),5),names=BONES,raw=base64.b64encode(np.rint(d*32767).astype('<i2').tobytes()).decode()),separators=(',',':'))
    return res
if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__);ap.add_argument('--write',action='store_true');o=ap.parse_args()
    res=generate();before=MODULE.read_text();after=before
    for k,v in res.items():
        after,n=re.subn(r'/\*CLIP687%s\*/.*?/\*END687%s\*/'%(k,k),lambda _:'/*CLIP687%s*/%s/*END687%s*/'%(k,v,k),after,flags=re.S);assert n==1,k
    if o.write:MODULE.write_text(after)
    else:assert before==after,'--write ile çalıştır ve gözden geçir'
    for k,v in res.items():print(k,'span',json.loads(v)['span'],hashlib.sha256(v.encode()).hexdigest()[:16])
