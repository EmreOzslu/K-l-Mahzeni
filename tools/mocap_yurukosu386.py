#!/usr/bin/env python3
"""C05, ACCAD Open Motion Project, The Ohio State University, CC BY 3.0.
Use --archive Male1.zip to validate the 30 Hz BVH. No raw redistributable
archive or other ACCAD C clips are loaded into the game.
"""
import argparse,base64,hashlib,json,re,zipfile
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation as R
from mocap_durus375 import BONES,UP,ROOT,axes,between,skeleton,unit
from mocap_kasaba348 import decode
import editor_mocap347 as parser
MODULE=ROOT/'src/js/x/386_sovalye_yurukosu.js'
SHA='91eeb473862d4eb1fb02a545b32fac14b422bfabb56abf1d6509b2f449f01cb4'

def points(archive,reverse=False):
    with zipfile.ZipFile(archive)as z:
        raw=z.read('Male1_C05_WalkToRun.bvh')
    assert hashlib.sha256(raw).hexdigest()==SHA
    rate=parser.HZ
    try:
        parser.HZ=30
        pack,n,_,_=parser.parse(raw)
    finally:parser.HZ=rate
    assert n==81
    p=decode(pack,n)[27:57]*.01
    v=p[-1,0]-p[0,0];v[1]=0
    d=unit(v)
    p=(p-p[0,0]*[1,0,1])@np.column_stack((np.cross(UP,d),UP,d))
    if reverse:
        p=p[:,[0,1,2,3,4,5,10,11,12,13,6,7,8,9,18,19,20,21,14,15,16,17]].copy()
        p[:,:,0]*=-1
    return p

def ease(a):
    x=np.clip(a,0,1)
    return x*x*(3-2*x)

def bake(a):
    pos,bind,parent=skeleton()
    # Travel lives on the gameplay root, not in these local keys.
    n=len(a)
    c=(a[:,14]+a[:,18])*.5
    home=np.median(c,axis=0)
    legscale=.955/home[1];ank=pos['foot_l'][1]
    l1,l2=[np.linalg.norm(pos[u]-pos[v]) for u,v in [('thigh_l','calf_l'),('calf_l','foot_l')]]
    basis=[axes(p[7]-p[11],p[4]-h) for p,h in zip(a,c)]
    collar={k:np.array([b.inv().apply(p[k]-p[k-1]) for p,b in zip(a,basis)]) for k in (7,11)}
    # Ground offsets are fitted per anatomical foot.
    floor=np.percentile(a[:,[16,20],1],12,axis=0)
    poses=[]
    for i,(p,hip,torso) in enumerate(zip(a,c,basis)):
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
            z=np.clip(legscale*toe[2],-.43,.45)
            roll=np.arctan2(-(p[knee+2,1]-p[knee+1,1]),p[knee+2,2]-p[knee+1,2])
            pitch=np.clip(roll-.69,-.075,.58)*ease(h/.055)
            foot_y=max(ank+h,ank*np.cos(pitch)+.225*np.sin(pitch))
            target=np.array([.090*sign+np.clip(.68*(toe[0]-.09*sign),-.057,.057),foot_y,z])
            thigh=pelvis.apply(pos[leg]-pos['pelvis'])
            d=target-thigh-pv
            ymax=target[1]+np.sqrt((l1+l2-.013)**2-d[0]**2-d[2]**2)-thigh[1]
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
    return base64.b64encode(np.rint(table*32767).astype('<i2').tobytes()).decode()

def generate(archive):
    a=points(archive)
    # Contact tags use toe speed and floor proximity in capture space.
    sm=gaussian_filter1d(a,1.,axis=0,mode='nearest')
    low=np.minimum(sm[:,[16,20],1]-.05,sm[:,[17,21],1])
    h=low-np.percentile(low,14,axis=0)
    dx=np.linalg.norm(np.gradient(sm[:,[17,21]][:,:,[0,2]],axis=0),axis=2)*30
    pins=(h<.066)&(dx<.54)
    data=[]
    for mirror in (False,True):
        p=gaussian_filter1d(points(archive,mirror),1.1,axis=0,mode='nearest')
        end=int(np.flatnonzero(~pins[:,0])[0]-1)
        plant=np.flatnonzero(pins[:,1])
        assert (end,plant[0],plant[-1])==(11,11,18)
        data.append(dict(n=len(p),lift=end,down=int(plant[0]),off=int(plant[-1]),raw=bake(p)))
    return json.dumps(data,separators=(',',':'))

if __name__=='__main__':
    parser0=argparse.ArgumentParser(description=__doc__)
    parser0.add_argument('--archive',required=True)
    parser0.add_argument('--write',action='store_true')
    args=parser0.parse_args()
    payload=generate(args.archive)
    before=MODULE.read_text()
    after,n=re.subn(r'/\*CLIP386\*/.*?/\*END386\*/','/*CLIP386*/'+payload+'/*END386*/',before)
    assert n==1
    if args.write:MODULE.write_text(after)
    else:assert before==after,'Run --write and review'
    print('C05 left and right support via same source',hashlib.sha256(payload.encode()).hexdigest())
