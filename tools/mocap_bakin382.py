#!/usr/bin/env python3
"""Bake the ACCAD Male1_A4_LookAround one-shot for the starter Knight."""
from pathlib import Path
import argparse,base64,hashlib,json,re,zipfile
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation as R
from editor_mocap347 import parse
from mocap_kasaba348 import decode
from mocap_durus375 import BONES,UP,axes,between,skeleton,unit
N=60
SHA='0b758b20f06f9fe34e285edfb7f631913e1131941ced51e577e21a1cfc7b2d0f'
RPATH=Path(__file__).resolve().parents[1]
MODULE=RPATH/'src/js/x/382_sovalye_bakin.js'

def gaze(raw):
    h,m=raw.decode().split('MOTION')
    M=np.array([np.fromstring(x,sep=' ')for x in m.strip().splitlines()[2:]])
    stack=[];pos={};rot={};offset=None;c=0
    for line in h.splitlines():
     v=line.split()
     if not v: continue
     if v[0] in ('ROOT','JOINT','End'):name=v[1] if v[0]!='End' else None
     elif v[0]=='{':stack.append(name)
     elif v[0]=='}':stack.pop()
     elif v[0]=='OFFSET':offset=np.array(v[1:4],float)
     elif v[0]=='CHANNELS':
      n=int(v[1]); r=v[2:]; o=M[:,c:c+n];c+=n
      xp=offset.copy(); begin=0
      if r[0]=='Xposition':xp=o[:,:3]+offset; begin=3
      local=R.from_euler(''.join(k[0] for k in r[begin:]),o[:,begin:],degrees=True)
      if len(stack)==1:pos[name]=xp;rot[name]=local
      else:
       parent=stack[-2]
       pos[name]=pos[parent]+rot[parent].apply(xp);rot[name]=rot[parent]*local
    H=rot['Head'];ch=rot['Spine1'];a=pos['LeftUpLeg']-pos['RightUpLeg']
    ax=a[:20].mean(axis=0);ax[1]=0;ax/=np.linalg.norm(ax);up=np.array([0.,1.,0.]);f=np.cross(ax,up)
    frame=R.from_matrix(np.column_stack((ax,up,f)))
    D=(ch*ch[0].inv()).inv()*(H*H[0].inv())
    return (frame.inv()*D*frame).as_rotvec()*180/np.pi

def bake(a,look):
    pos,bind,parent=skeleton()
    ankle=np.array([.092,pos['foot_l'][1],-.1825])  # starter's native stagger
    span=a[:,14]-a[:,18];center=(a[:,14]+a[:,18])*.5
    legscale=.947/np.mean(center[:,1])
    lengths=[np.linalg.norm(pos[t]-pos[u]) for t,u in [('thigh_l','calf_l'),('calf_l','foot_l')]]
    l1,l2=lengths
    collar={}
    for arm in (7,11):
        collar[arm]=np.array([axes(p[7]-p[11],p[4]-hip).inv().apply(p[arm]-p[arm-1]) for p,hip in zip(a,center)])
    idle=[];hips=[]
    for i,p in enumerate(a):
        hip=center[i]
        torso=axes(p[7]-p[11],p[4]-hip)
        pelvis=axes(span[i],UP)
        # Preserve captured weight shift. The staggered feet are farther apart
        # in depth than the performer's so reserve a small bend in either knee.
        pv=np.array([hip[0]*legscale,1.004+(hip[1]-center[:,1].mean())*legscale,(hip[2]-center[:,2].mean())*legscale])
        feet,thigh={},{}
        for side,sign in [('l',1),('r',-1)]:
            feet[side]=ankle*[sign,1,sign]
            thigh[side]=pelvis.apply(pos['thigh_'+side]-pos['pelvis'])
            delta=feet[side]-thigh[side]-pv
            limit=np.sqrt((l1+l2-.009)**2-delta[0]**2-delta[2]**2)
            pv[1]=min(pv[1],feet[side][1]+limit-thigh[side][1])
        hips.append(pv-pos['pelvis'])
        W={parent['pelvis']:bind[parent['pelvis']],'pelvis':pelvis*bind['pelvis']}
        def aim(n,ch,v):
            return between(pos[ch]-pos[n],v)*bind[n]
        # Split captured trunk twist on all three joints and preserve the GLB's bind curve.
        for n,k in [('spine_01',.32),('spine_02',.67),('spine_03',1.)]:
            W[n]=pelvis*R.from_rotvec((pelvis.inv()*torso).as_rotvec()*k)*bind[n]
        neck=between(pos['head']-pos['neck_01'],p[5]-p[4])
        W['neck_01']=R.from_rotvec(UP*np.radians(.35*look[i]))*neck*bind['neck_01']
        W['head']=R.from_rotvec(UP*np.radians(look[i]))*axes(p[7]-p[11],(p[5]-p[4])+UP*.103)*bind['head']
        for side,sign,arm,knee in [('l',1,7,15),('r',-1,11,19)]:
            clav,upper,fore,hand,leg,calf,foot=[k+'_'+side for k in ('clavicle','upperarm','lowerarm','hand','thigh','calf','foot')]
            ride=between(collar[arm].mean(axis=0),collar[arm][i])
            W[clav]=torso*R.from_rotvec(.52*ride.as_rotvec())*bind[clav]
            # A small outward clearance for the starter cuirass; the rest of
            # the arm and forearm direction comes from captured joint positions.
            x=p[arm+1]-p[arm]
            y=p[arm+2]-p[arm+1]
            W[upper]=aim(upper,fore,x+np.array([sign*.020,0.,0.]))
            W[fore]=aim(fore,hand,y+np.array([sign*.010,0.,0.]))
            W[hand]=between(-UP,y)*bind[hand]
            # Two-bone IK for the old foot pins; use the original knee pole.
            u=thigh[side]+pv;f=feet[side];axis=unit(f-u);d=np.linalg.norm(f-u)
            m=(l1*l1-l2*l2+d*d)/(2*d)
            pole=p[knee]-(p[knee-1]+p[knee+1])*.5
            pole=unit(pole-axis*(axis@pole))
            joint=u+m*axis+np.sqrt(l1*l1-m*m)*pole
            assert np.isclose(np.linalg.norm(joint-f),l2)
            W[leg]=aim(leg,calf,joint-u);W[calf]=aim(calf,foot,f-joint)
            W[foot]=R.from_rotvec(UP*.11*sign)*bind[foot]
        idle.append([(W[parent[n]].inv()*W[n]).as_quat() for n in BONES])
    q=np.array(idle)
    for i in range(1,len(q)): q[i]*=np.where((q[i]*q[i-1]).sum(axis=1,keepdims=True)<0,-1,1)
    assert np.min((q[1:]*q[:-1]).sum(axis=2))>.989
    return np.column_stack([hips,q.reshape(N,-1)])

def generate(archive):
    from editor_mocap347 import __dict__ as parser
    parser['HZ']=30
    with zipfile.ZipFile(archive) as z:
        raw=z.read('Male1_A4_LookAround.bvh')
    assert hashlib.sha256(raw).hexdigest()==SHA
    buf,n,*_=parse(raw)
    a=decode(buf,n)[12:72]*.01
    y=gaze(raw)[12:72,1]
    look=gaussian_filter1d(np.clip(y-y[0],-38,38),1.4,mode='nearest')
    across=np.median(a[:,14]-a[:,18],axis=0);across[1]=0
    a=(a-.5*(a[:,16:17]+a[:,20:21]))@axes(across,UP).as_matrix()
    v=bake(gaussian_filter1d(a,1.3,axis=0,mode='nearest'),look)
    cols=[i for i,n in enumerate(BONES) if not n.startswith(('upperarm_','lowerarm_','hand_','clavicle_'))]
    v=np.column_stack([v[:,:3],v[:,3:].reshape(N,20,4)[:,cols,:].reshape(N,-1)])
    data=base64.b64encode(np.rint(v*32767).astype('<i2').tobytes()).decode()
    return json.dumps(dict(frames=N,span=2.05,names=[BONES[i]for i in cols],raw=data),separators=(',',':'))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--archive',required=True,type=Path)
    p.add_argument('--module',default=MODULE,type=Path)
    p.add_argument('--write',action='store_true')
    a=p.parse_args()
    q=generate(a.archive)
    source=a.module.read_text()
    patched,count=re.subn(r'/\*CLIP382\*/.*?/\*END382\*/','/*CLIP382*/'+q+'/*END382*/',source,flags=re.S)
    assert count==1
    if a.write:a.module.write_text(patched)
    else:assert patched==source
    print('382 source and 60 embedded poses match',SHA)
