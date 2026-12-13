#!/usr/bin/env python3
"""Two one-shot transitions from real ACCAD workshop bytes, not procedural accents.
OSU Open Motion Project, CC BY 3.0. Use --archive Male1.zip to verify the raw
source against both workshop samples. No raw archive is included in the game.
"""
import argparse,base64,hashlib,json,re,zipfile,zlib
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation as R
from mocap_durus375 import BONES,UP,ROOT,axes,between,skeleton,unit
from mocap_kasaba348 import decode
from editor_mocap347 import parse
MODULE=ROOT/'src/js/x/381_sovalye_gecis.js'
# First and last **workshop** key, both included. Index 0 is the first key.
CLIPS={
 'walk_start':('Male1_B1_StandToWalk',48,66,286,
    '564c536e0510f3d68c3c71ebda779489c30f3e941dcdf597d0129d735b48663e',
    '6841f6e6182068dda2df766998fbeecd6fdc441fa997531455ac8f9f3ec5e9a4'),
 'walk_stop':('Male1_B2_WalkToStand',89,108,227,
    'a2532a63dc1d400e7f352aaeb9393a5e95912deab84efd9ee386a05ddff2db81',
    '8a96ee08904cb1c97da4054d0bc08aabfd70d1cb3d4c52710241f49ef4cc84e6')
}
def points(tag,archive=None):
    mid,start,end,count,packed,rawsha=CLIPS[tag]
    folder=ROOT/'editor/mocap'
    desc=next(m for m in json.loads((folder/'index.json').read_text())['motions'] if m['id']==mid)
    data=zlib.decompress((folder/f"part-{desc['part']:02}.bin").read_bytes())[desc['a']:desc['a']+desc['l']]
    assert hashlib.sha256(data).hexdigest()==packed
    if archive:
        with zipfile.ZipFile(archive) as z:raw=z.read(desc['original'])
        assert hashlib.sha256(raw).hexdigest()==rawsha and parse(raw)[0]==data
    src=decode(data,desc['n'])*.01
    z=src[-1,0]-src[0,0];z[1]=0;z=unit(z)
    q=src[start:end+1]@np.column_stack((np.cross(UP,z),UP,z))
    frames=np.rint(np.linspace(0,count-1,len(src))).astype(int)[start:end+1]
    assert np.mean(q[:,14,0]-q[:,18,0])>.18
    return gaussian_filter1d(q,.74,axis=0,mode='nearest'),frames

def ease(a):
    x=np.clip(a,0,1)
    return x*x*(3-2*x)

def bake(tag,a,frames):
    pos,bind,parent=skeleton()
    # Travel lives on the gameplay root, not in these local keys.
    start=tag=='walk_start';n=len(a)
    c=(a[:,14]+a[:,18])*.5
    home=c[0 if start else -1]
    legscale=.955/home[1];ank=pos['foot_l'][1]
    l1,l2=[np.linalg.norm(pos[u]-pos[v]) for u,v in [('thigh_l','calf_l'),('calf_l','foot_l')]]
    basis=[axes(p[7]-p[11],p[4]-h) for p,h in zip(a,c)]
    collar={k:np.array([b.inv().apply(p[k]-p[k-1]) for p,b in zip(a,basis)]) for k in (7,11)}
    # Balance the different stride and stagger of the starter suit. Its left
    # shoe starts behind the right. Keep the performer's release/apex/landing
    # and knee plane. During stop the hero has already stopped translating.
    floor=np.min(a[:,[16,20],1],axis=0)
    poses=[]
    for i,(p,hip,torso,f) in enumerate(zip(a,c,basis,frames)):
        pelvis=axes(p[14]-p[18],UP)
        t=i/(n-1)
        pv=np.array([.80*legscale*(hip[0]-home[0]),1.004+legscale*(hip[1]-home[1]),.0])
        if start:pv[2]=-.012*np.sin(np.pi*t)
        else:pv[2]=-.047*(1-ease((f-151)/18))
        W={parent['pelvis']:bind[parent['pelvis']],'pelvis':pelvis*bind['pelvis']}
        def aim(j,ch,v):return between(pos[ch]-pos[j],v)*bind[j]
        for name,k in [('spine_01',.32),('spine_02',.67),('spine_03',1.)]:
            W[name]=pelvis*R.from_rotvec((pelvis.inv()*torso).as_rotvec()*k)*bind[name]
        W['neck_01']=between(pos['head']-pos['neck_01'],p[5]-p[4])*bind['neck_01']
        W['head']=axes(p[7]-p[11],p[5]-p[4]+UP*.10)*bind['head']
        targets=[]
        for j,(side,sign,arm,knee) in enumerate([('l',1,7,15),('r',-1,11,19)]):
            clav,upper,fore,hand,leg,calf,foot=[k+'_'+side for k in ('clavicle','upperarm','lowerarm','hand','thigh','calf','foot')]
            ride=between(collar[arm].mean(axis=0),collar[arm][i])
            W[clav]=torso*R.from_rotvec(.54*ride.as_rotvec())*bind[clav]
            v=p[arm+1]-p[arm];w=p[arm+2]-p[arm+1]
            # Shield socket and collision clearance on the existing armor.
            if side=='r':
                w=.28*w+.72*np.array([-.014,-.222,.134])
            W[upper]=aim(upper,fore,v+np.array([sign*.022,0.,0.]))
            W[fore]=aim(fore,hand,w+np.array([sign*.011,0.,0.]))
            W[hand]=between(-UP,w)*bind[hand]
            h=max(0,p[knee+1,1]-floor[j])*legscale
            if start:
                # Calibrated to 1.806 world units/s and 1.304 world units/m.
                travel=.705*t
                if j==0:
                    u=ease((f-82)/16)
                    z=-.1825+.845*u-travel
                    h=(h+.033)*ease((f-81)/4)*ease((100-f)/5)
                else:
                    u=ease((f-98)/13)
                    z=.1825-travel+.355*u
                    h=(h+.018)*ease((f-98)/4)
            else:
                if j==0:
                    z=-.1825-.126*(1-ease((f-151)/14))
                    h*=ease((f-149)/3)*ease((167-f)/4)
                else:
                    z=.1825;h=0
            roll=np.arctan2(-(p[knee+2,1]-p[knee+1,1]),p[knee+2,2]-p[knee+1,2])
            pitch=np.clip(roll-.69,-.075,.58)*ease(h/.055)
            foot_y=max(ank+h,ank*np.cos(pitch)+.225*np.sin(pitch))
            target=np.array([.092*sign,foot_y,z])
            thigh=pelvis.apply(pos[leg]-pos['pelvis'])
            d=target-thigh-pv
            ymax=target[1]+np.sqrt((l1+l2-.010)**2-d[0]**2-d[2]**2)-thigh[1]
            pv[1]=.5*(pv[1]+ymax-np.hypot(pv[1]-ymax,.012))
            targets.append((leg,calf,foot,thigh,target,knee,pitch,sign))
        for leg,calf,foot,thigh,target,knee,pitch,sign in targets:
            u=thigh+pv;axis=unit(target-u);d=np.linalg.norm(target-u)
            m=(l1*l1-l2*l2+d*d)/(2*d)
            pole=p[knee]-(p[knee-1]+p[knee+1])*.5
            pole=unit(pole-axis*(pole@axis))
            joint=u+m*axis+np.sqrt(l1*l1-m*m)*pole
            assert np.isclose(np.linalg.norm(joint-target),l2)
            W[leg]=aim(leg,calf,joint-u);W[calf]=aim(calf,foot,target-joint)
            W[foot]=R.from_euler('YX',[.11*sign,pitch])*bind[foot]
        rot=np.array([(W[parent[k]].inv()*W[k]).as_quat() for k in BONES])
        poses.append(np.r_[pv-pos['pelvis'],rot.ravel()])
    table=np.array(poses)
    q=table[:,3:].reshape(n,len(BONES),4)
    q*=np.sign((q*q[0]).sum(axis=2,keepdims=True))
    assert np.isfinite(table).all() and np.min((q[1:]*q[:-1]).sum(axis=2))>.965
    return dict(n=n,raw=base64.b64encode(np.rint(table*32767).astype('<i2').tobytes()).decode())

def generate(archive=None):
    return json.dumps({tag:bake(tag,*points(tag,archive)) for tag in CLIPS},separators=(',',':'))
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive',type=Path)
    parser.add_argument('--write',action='store_true')
    opts=parser.parse_args()
    payload=generate(opts.archive)
    before=MODULE.read_text()
    after,n=re.subn(r'/\*CLIP381\*/.*?/\*END381\*/','/*CLIP381*/'+payload+'/*END381*/',before)
    assert n==1
    if opts.write:MODULE.write_text(after)
    else:assert before==after,'Run --write and review'
    print('381 workshop:',list(CLIPS),hashlib.sha256(payload.encode()).hexdigest())
