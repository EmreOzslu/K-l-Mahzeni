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
MODULE=ROOT/'src/js/x/384_sovalye_yon_gecisi.js'
# First and last **workshop** key, both included. Index 0 is the first key.
CLIPS={
 'walk_turn_l45':('Male1_B10_WalkTurnLeft45',54,96,223,
    '80a1405de04e1a12bc140d6a1338e633b2d5d663b6fb2308c402b9b398e4ce01',
    '6185cec7ffd99e5c1e7ab8f7a4c9bfdd2d4eb6795d86c686436ae99faf49b9aa'),
 'walk_turn_r45':('Male1_B13_WalkTurnRight45',40,83,235,
    '6866649820e528927fea242fb9561daed35f28bec187f8a4d618aea02cc02d40',
    '05a0f3ad47cbb40ece73e1b77873bb9297a695de5f59c6c7ed9115b558732bdf')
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
    # Subtract a smooth travel direction, not the pelvis yaw. The latter
    # would erase the turn preparation while gameplay supplies the world yaw.
    vel=gaussian_filter1d(np.gradient(src[:,0],axis=0),3.,axis=0)
    vel[:,1]=0
    z=vel/np.linalg.norm(vel,axis=1,keepdims=True)
    view=np.stack((np.cross(UP,z),np.tile(UP,(len(z),1)),z),axis=2)
    q=(src-src[:,0:1,:]*[1.,0.,1.])@view
    q=q[start:end+1]
    frames=np.rint(np.linspace(0,count-1,len(src))).astype(int)[start:end+1]
    assert np.mean(q[:,14,0]-q[:,18,0])>.18
    return gaussian_filter1d(q,.74,axis=0,mode='nearest'),frames

def ease(a):
    x=np.clip(a,0,1)
    return x*x*(3-2*x)

def bake(tag,a,frames):
    pos,bind,parent=skeleton()
    # Travel lives on the gameplay root, not in these local keys.
    n=len(a)
    c=(a[:,14]+a[:,18])*.5
    home=np.median(c,axis=0)
    legscale=.955/home[1];ank=pos['foot_l'][1]
    l1,l2=[np.linalg.norm(pos[u]-pos[v]) for u,v in [('thigh_l','calf_l'),('calf_l','foot_l')]]
    basis=[axes(p[7]-p[11],p[4]-h) for p,h in zip(a,c)]
    collar={k:np.array([b.inv().apply(p[k]-p[k-1]) for p,b in zip(a,basis)]) for k in (7,11)}
    # Ground offsets differ across these two real captures.
    floor=np.percentile(a[:,[16,20],1],12,axis=0)
    poses=[]
    for i,(p,hip,torso,f) in enumerate(zip(a,c,basis,frames)):
        pelvis=axes(p[14]-p[18],UP)
        pv=np.array([.40*(hip[0]-home[0]),1.003+.70*legscale*(hip[1]-home[1]),0.])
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
            toe=p[knee+1]-hip
            z=np.clip(legscale*toe[2],-.36,.35)
            roll=np.arctan2(-(p[knee+2,1]-p[knee+1,1]),p[knee+2,2]-p[knee+1,2])
            pitch=np.clip(roll-.69,-.075,.58)*ease(h/.055)
            foot_y=max(ank+h,ank*np.cos(pitch)+.225*np.sin(pitch))
            target=np.array([.090*sign+np.clip(.68*(toe[0]-.09*sign),-.057,.057),foot_y,z])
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
    return dict(n=n,first=CLIPS[tag][1],raw=base64.b64encode(np.rint(table*32767).astype('<i2').tobytes()).decode())

def generate(archive=None):
    return json.dumps({tag:bake(tag,*points(tag,archive)) for tag in CLIPS},separators=(',',':'))
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive',type=Path)
    parser.add_argument('--write',action='store_true')
    opts=parser.parse_args()
    payload=generate(opts.archive)
    before=MODULE.read_text()
    after,n=re.subn(r'/\*CLIP384\*/.*?/\*END384\*/','/*CLIP384*/'+payload+'/*END384*/',before)
    assert n==1
    if opts.write:MODULE.write_text(after)
    else:assert before==after,'Run --write and review'
    print('384 workshop:',list(CLIPS),hashlib.sha256(payload.encode()).hexdigest())
