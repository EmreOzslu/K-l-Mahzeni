#!/usr/bin/env python3
"""Direct, stride-calibrated 100STYLE Neutral_FR run for the starter Knight.
Mason, Starke & Komura, CC BY 4.0; https://doi.org/10.5281/zenodo.8127870
Pass --archive /path/100STYLE.zip for full raw FK verification or regeneration.
"""
import argparse,base64,hashlib,json,re,zipfile
from pathlib import Path
import numpy as np
from scipy.spatial.transform import Rotation as R
from scipy.ndimage import gaussian_filter1d
from mocap_durus375 import BONES,UP,between,axes,skeleton,unit
from editor_mocap_style351 import STYLE
ROOT=Path(__file__).resolve().parents[1]
MODULE=ROOT/'src/js/x/379_sovalye_tam_kosu.js'
START,END=490,537
N=END-START
SHA='f46ca526027a3654c8939a0123413f6008906fb32125d5e885eafcaa830831cb'
# Independent measured L/R knee and elbow forward positions, relative to hips (mm).
REFERENCE=[[139,-95,-85,134],[126,-98,-91,134],[116,-96,-97,133],[112,-91,-104,131],[112,-81,-110,126],[114,-69,-114,120],[120,-53,-116,113],[129,-36,-116,104],[136,-15,-112,95],[142,7,-104,86],[146,32,-91,77],[146,57,-77,68],[139,80,-62,56],[128,104,-46,44],[113,126,-29,32],[95,146,-14,20],[72,164,1,9],[49,179,14,-3],[25,190,25,-14],[0,199,34,-25],[-22,202,41,-36],[-38,200,44,-45],[-50,194,45,-53],[-60,186,44,-60],[-66,177,40,-66],[-69,166,35,-71],[-69,157,29,-74],[-64,151,21,-77],[-57,148,11,-79],[-47,147,2,-79],[-36,149,-9,-78],[-22,153,-20,-75],[-7,155,-30,-68],[11,154,-37,-57],[30,152,-43,-43],[50,148,-48,-28],[72,142,-54,-12],[93,134,-60,3],[113,124,-66,19],[131,108,-72,33],[147,90,-78,46],[161,71,-84,58],[172,52,-89,70],[181,32,-94,79],[185,15,-98,87],[183,0,-102,93],[177,-13,-105,98]]
def points(archive):
    with zipfile.ZipFile(archive) as z:
        raw=z.read('100STYLE/Neutral/Neutral_FR.bvh')
    assert hashlib.sha256(raw).hexdigest()==SHA
    # The workshop's 18 Hz turn is too curved to run straight. Use the original
    # 60 Hz straight stride 490:537 of the same licensed capture (inside 357:4227).
    hier,body=raw.decode('ascii').split('MOTION')
    rows=body.strip().splitlines()[2:]
    sample=np.array([np.fromstring(row,sep=' ') for row in rows[START:END+1]])
    assert sample.shape==(N+1,72)
    stack=[];pos={};rot={};parent=None;c=3
    for line in hier.splitlines():
        v=line.split()
        if not v:continue
        if v[0] in ('ROOT','JOINT','End'):name=v[1] if v[0]!='End' else None
        elif v[0]=='{':stack.append(name)
        elif v[0]=='}':stack.pop()
        elif v[0]=='OFFSET':offset=np.array(v[1:4],float)
        elif v[0]=='CHANNELS':
            assert v[-3:]==['Yrotation','Xrotation','Zrotation']
            orient=R.from_euler('YXZ',sample[:,c:c+3],degrees=True);c+=3
            if len(stack)==1:pos[name]=sample[:,:3]+offset;rot[name]=orient
            else:
                parent=stack[-2]
                pos[name]=pos[parent]+rot[parent].apply(offset)
                rot[name]=rot[parent]*orient
    a=np.stack([pos[k] for k in STYLE],axis=1)*.01
    assert c==72 and a.shape==(48,22,3)
    a[:,:,1]-=np.percentile(a[:,[17,21],1],8)
    travel=a[-1,0]-a[0,0];travel[1]=0
    z=unit(travel);x=np.cross(UP,z)
    p=(a-a[0,0]*[1,0,1])@np.column_stack((x,UP,z))
    return p

def bake(raw):
    pos,bind,parent=skeleton()
    length=lambda a,b:np.linalg.norm(pos[a]-pos[b])
    l1=length('thigh_l','calf_l');l2=length('calf_l','foot_l')
    scale=(l1+l2)/(np.linalg.norm(raw[0,14]-raw[0,15])+np.linalg.norm(raw[0,15]-raw[0,16]))
    stride=raw[-1,0,2]*scale
    v=np.linalg.norm(np.gradient(raw[:,[16,20]],axis=0),axis=-1)*60
    contact=(v<.58)&(raw[:,[16,20],1]<.125)
    assert np.all(contact.sum(axis=0)>=8)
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
        pelvis=axes(p[14]-p[18],UP)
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
                y=np.array([-.010+.18*(y[0]-.135),-.170+.34*y[1],.103+.16*y[2]])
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
            pitch=np.clip(np.arctan2(-toe[1],toe[2])-.46,-.12,.72)*swing
            f=p[mid].copy()
            f[0]=sign*(.075+.42*(abs(f[0])-.066))
            f[1]=ankY+max(0,f[1]-.102*scale)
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
            f[1]=max(f[1],ankY*np.cos(pitch)+.226*np.sin(pitch))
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
            W[foot]=R.from_euler('YX',[.065*sign,pitch])*bind[foot]
        q=np.array([(W[parent[n]].inv()*W[n]).as_quat() for n in BONES])
        poses.append(np.r_[pv-pos['pelvis'],q.ravel()])
    data=np.array(poses)
    q=data[:,3:].reshape(N,len(BONES),4)
    q*=np.sign((q*q[0]).sum(axis=2,keepdims=True))
    assert np.min((q*np.roll(q,-1,axis=0)).sum(axis=2))>.98
    # Source relative Z for independently testing real-game limb phase.
    ref=(raw[:-1,[15,19,8,12],2]-raw[:-1,0:1,2])*1000
    assert np.rint(ref).astype(int).tolist()==REFERENCE
    payload=base64.b64encode(np.rint(data*32767).astype('<i2').tobytes()).decode()
    return {'n':N,'span':round(float(stride),6),'pins':contact[:-1].astype(int).tolist(),
            'raw':payload}
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive',type=Path);parser.add_argument('--write',action='store_true')
    args=parser.parse_args()
    original=MODULE.read_text()
    key=r'/\*CLIP379\*/(.*?)/\*END379\*/'
    match=re.search(key,original)
    assert match
    if args.archive:
        data=bake(points(args.archive));val=json.dumps(data,separators=(',',':'))
        if args.write:MODULE.write_text(original[:match.start(1)]+val+original[match.end(1):])
        else:assert val==match[1]
    else:
        assert not args.write,'Raw archive required to bake'
        val=match[1]
    c=json.loads(val)
    assert c['n']==N and len(base64.b64decode(c['raw']))==N*(3+len(BONES)*4)*2
    assert len(c['pins'])==len(REFERENCE)==N
    print('Neutral_FR',START,END,'raw',SHA,'clip',hashlib.sha256(val.encode()).hexdigest())
