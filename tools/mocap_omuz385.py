#!/usr/bin/env python3
"""Bake the exact Atelier swagger.bvh 250–374 walk cycle for Kül Şövalyesi."""
from pathlib import Path
import argparse,base64,hashlib,json,re,zipfile
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation as R
from mocap_durus375 import BONES,UP,between,axes,skeleton,unit
from editor_mocap_style351 import FLIP
SHA='a6d71b2bb754a5dce869dd1e47b2eb370afa135a4ed6a2b2e671603781027cf0'
N=62
MODULE=Path(__file__).resolve().parents[1]/'src/js/x/385_sovalye_omuz_yuruyus.js'

def points(archive):
    with zipfile.ZipFile(archive) as z:
        raw=z.read('swagger.bvh')
    assert hashlib.sha256(raw).hexdigest()==SHA
    h,body=raw.decode('ascii').split('MOTION')
    A=np.array([np.fromstring(x,sep=' ')for x in body.strip().splitlines()[2:]])
    stack=[];pos={};rot={};c=0
    for line in h.splitlines():
     v=line.split()
     if not v:continue
     if v[0] in ('ROOT','JOINT','End'):name=v[1] if v[0]!='End' else None
     elif v[0]=='{':stack.append(name)
     elif v[0]=='}':stack.pop()
     elif v[0]=='OFFSET':offset=np.array(v[1:4],float)
     elif v[0]=='CHANNELS':
      n=int(v[1]); axes=v[2:];o=A[:,c:c+n];c+=n
      orient=R.from_euler(''.join(k[0] for k in axes[-3:]),o[:,-3:],degrees=True)
      if len(stack)==1:pos[name]=o[:,:3]+offset;rot[name]=orient
      else:
       parent=stack[-2];pos[name]=pos[parent]+rot[parent].apply(offset);rot[name]=rot[parent]*orient
    rawpos=np.stack([pos[k] for k in FLIP],axis=1)*.01
    a=rawpos[250:375].copy()
    travel=a[-1,0]-a[0,0];travel[1]=0
    z=unit(travel);x=np.cross(UP,z)
    p=(a-a[0,0]*[1,0,1])@np.column_stack((x,UP,z))
    p[:,:,1]-=np.percentile(p[:,[17,21],1],8)
    p=p[::2].copy()
    assert p.shape==(N+1,22,3)
    p[:,:,0]-=.30*(p[:,0,0]-np.mean(p[:,0,0]))[:,None]
    return p

def bake(raw):
    pos,bind,parent=skeleton()
    length=lambda a,b:np.linalg.norm(pos[a]-pos[b])
    l1=length('thigh_l','calf_l');l2=length('calf_l','foot_l')
    scale=(l1+l2)/(np.linalg.norm(raw[0,14]-raw[0,15])+np.linalg.norm(raw[0,15]-raw[0,16]))
    stride=raw[-1,0,2]*scale
    v=np.linalg.norm(np.gradient(raw[:,[16,20]],axis=0),axis=-1)*60
    contact=(v<.48)&(raw[:,[16,20],1]<.165)
    assert np.all(contact.sum(axis=0)>=13)
    # Follow the measured forward line, preserving the relative pelvis, spine
    # and extremity motion. A short cosine seam closes the original 47 frames.
    a=raw.copy()*scale
    a[:,:,2]-=np.linspace(0,stride,N+1)[:,None]
    diff=a[-1]-a[0]
    for j in range(7):
        bias=.25*(1+np.cos(j*np.pi/6))*diff
        a[j]+=bias;a[-j-1]-=bias
    a=gaussian_filter1d(a[:-1],.68,axis=0,mode='wrap')
    groups={}
    for arm in (7,11):
        groups[arm]=np.array([axes(p[7]-p[11],p[4]-p[0]).inv().apply(p[arm]-p[arm-1]) for p in a])
    poses=[];ankY=pos['foot_l'][1]
    for i,p in enumerate(a):
        side=(p[14]-p[18])*np.array([1.,.72,1.]);pelvis=axes(side,UP)
        torso=axes(p[7]-p[11],p[4]-p[0])
        pv=p[0].copy();pv[1]+=ankY-.102*scale-.012
        W={parent['pelvis']:bind[parent['pelvis']],'pelvis':pelvis*bind['pelvis']}
        aim=lambda n,ch,v:between(pos[ch]-pos[n],v)*bind[n]
        for n,k in [('spine_01',.32),('spine_02',.67),('spine_03',1.)]:
            W[n]=pelvis*R.from_rotvec((pelvis.inv()*torso).as_rotvec()*k)*bind[n]
        neck=between(pos['head']-pos['neck_01'],p[5]-p[4])
        W['neck_01']=neck*bind['neck_01']
        W['head']=axes(p[7]-p[11],p[5]-p[4]+UP*.15)*bind['head']
        targets=[]
        for side,sign,arm,knee,ix in [('l',1,7,15,0),('r',-1,11,19,1)]:
            clav,upper,fore,hand,leg,calf,foot=[k+'_'+side for k in ('clavicle','upperarm','lowerarm','hand','thigh','calf','foot')]
            ride=between(groups[arm].mean(axis=0),groups[arm][i])
            W[clav]=torso*R.from_rotvec(.55*ride.as_rotvec())*bind[clav]
            x=p[arm+1]-p[arm];y=p[arm+2]-p[arm+1]
            if side=='r':
                # The original jog is unladen. Keep the captured elbow path, but
                # adapt the forearm to the starter's native shield envelope.
                y=np.array([-.022+.10*(y[0]-.135),-.180+.28*y[1],.087+.12*y[2]])
            W[upper]=aim(upper,fore,x+np.array([sign*.028,0.,0.]))
            W[fore]=aim(fore,hand,y+np.array([sign*.012,0.,0.]))
            W[hand]=between(-UP,y)*bind[hand]
            mid=knee+1
            # The shoe rolls off the toe. Retain the measured swing, not the
            # source rig's ankle height. Lock just the low-speed support zone.
            core=np.nonzero(contact[:,ix])[0]
            step=i-round((i-core.mean())/N)*N
            fall=np.clip((np.min(np.abs(core-step))-1)/6,0,1)
            swing=fall*fall*(3-2*fall)
            pin=np.array([.078*sign,ankY,np.mean(raw[core,mid,2])*scale-step*stride/N])
            toe=p[mid+1]-p[mid]
            pitch=np.clip(np.arctan2(-toe[1],toe[2])-.46,-.12,.61)*swing
            f=p[mid].copy()
            f[0]=sign*(.075+.46*(abs(f[0])-.066))
            f[1]=ankY+.78*max(0,f[1]-.102*scale)
            f=pin+(f-pin)*swing
            # Match the measured support endpoints at a constant gameplay
            # velocity. The ankle advances during the unloaded middle of swing
            # and decelerates before the sole becomes the supporting foot.
            end=core[-1]+1;duration=N-(core[-1]-core[0]+2)
            elapsed=(i-end)%N
            if elapsed<duration:
                u=np.clip((elapsed/duration-.04)/.92,0,1)
                progress=u**3*(10+u*(-15+6*u))
                line=np.mean(raw[core,mid,2])*scale-stride*((end+elapsed)/N-progress)
                f[2]=.21*f[2]+.79*line
            f[1]=max(f[1],ankY*np.cos(pitch)+.186*np.sin(pitch))
            thigh=pelvis.apply(pos[leg]-pos['pelvis'])
            delta=f-thigh-pv
            reach=np.sqrt((l1+l2-.012)**2-delta[0]**2-delta[2]**2)
            ymax=f[1]+reach-thigh[1];pv[1]=.5*(pv[1]+ymax-np.hypot(pv[1]-ymax,.016))
            targets.append((leg,calf,foot,thigh,f,knee,pitch,sign))
        for leg,calf,foot,thigh,f,knee,pitch,sign in targets:
            u=thigh+pv;axis=unit(f-u);d=np.linalg.norm(f-u)
            m=(l1*l1-l2*l2+d*d)/(2*d)
            pole=p[knee]-(p[knee-1]+p[knee+1])*.5
            pole=unit(pole-axis*(axis@pole))
            joint=u+m*axis+np.sqrt(l1*l1-m*m)*pole
            assert np.isclose(np.linalg.norm(joint-f),l2)
            W[leg]=aim(leg,calf,joint-u);W[calf]=aim(calf,foot,f-joint)
            toe=p[knee+2]-p[knee+1];rot=np.clip(np.arctan2(toe[0],toe[2]),-.21,.21);W[foot]=R.from_euler('YX',[rot*.65,pitch])*bind[foot]
        q=np.array([(W[parent[n]].inv()*W[n]).as_quat() for n in BONES])
        poses.append(np.r_[pv-pos['pelvis'],q.ravel()])
    data=np.array(poses)
    q=data[:,3:].reshape(N,len(BONES),4)
    q*=np.sign((q*q[0]).sum(axis=2,keepdims=True))
    assert np.min((q*np.roll(q,-1,axis=0)).sum(axis=2))>.973
    # Source relative Z for independently testing real-game limb phase.
    ref=(raw[:-1,[15,19,8,12],2]-raw[:-1,0:1,2])*1000
    assert np.isfinite(ref).all()
    payload=base64.b64encode(np.rint(data*32767).astype('<i2').tobytes()).decode()
    return {'n':N,'span':round(float(stride),6),'pins':contact[:-1].astype(int).tolist(),
            'raw':payload}

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--archive',type=Path,required=True)
    ap.add_argument('--module',type=Path,default=MODULE)
    ap.add_argument('--write',action='store_true')
    a=ap.parse_args()
    q=json.dumps(bake(points(a.archive)),separators=(',',':'))
    source=a.module.read_text()
    out,n=re.subn(r'/\*CLIP385\*/.*?/\*END385\*/','/*CLIP385*/'+q+'/*END385*/',source,flags=re.S)
    assert n==1
    if a.write:a.module.write_text(out)
    else:assert out==source
    print('Exact ACCAD source and 62 gait poses match',SHA)
