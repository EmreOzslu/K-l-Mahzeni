#!/usr/bin/env python3
"""100STYLE Neutral_FW → all 11 Knight locomotion driver joints.
Capture: I. Mason, S. Starke, T. Komura, CC BY 4.0.
No imported translation or timing. Native contacts solve the rendered feet.
"""
import argparse, hashlib, json, re
from pathlib import Path
import zipfile, zlib
import numpy as np
from scipy.spatial.transform import Rotation
from mocap_sovalye370 import BANK, DIGEST, SPANS
from mocap_kasaba348 import decode
from editor_mocap_style351 import readposes, STYLE
ROOT=Path(__file__).resolve().parents[1]
MODULE=ROOT/'src/js/x/377_sovalye_yuruyus_klip.js'
N=40
DOWN=np.array([0.,-1.,0.])
UP=np.array([0.,1.,0.])
def unit(v):
    return v/max(1e-10,float(np.linalg.norm(v)))
def arc(a,b):
    a,b=unit(a),unit(b); n=np.cross(a,b)
    return Rotation.from_rotvec(unit(n)*np.arctan2(np.linalg.norm(n),np.clip(a@b,-1.,1.)))
def frame(right,up):
    y=unit(up);x=unit(right-y*(right@y));z=unit(np.cross(x,y))
    return np.column_stack((x,y,z))
def extract(archive=None):
    m=next(x for x in json.loads((BANK/'index.json').read_text())['motions'] if x['id']=='style_Neutral_FW')
    buf=zlib.decompress((BANK/f"part-{m['part']:02}.bin").read_bytes())[m['a']:m['a']+m['l']]
    assert hashlib.sha256(buf).hexdigest()==DIGEST
    if archive:
        with zipfile.ZipFile(archive) as z: raw=z.read('100STYLE/Neutral/Neutral_FW.bvh')
        start=round(m['previewStart']*m['fps'])
        assert readposes(raw,STYLE,start,start+219)[0]==buf
    return decode(buf,m['n'])
def loop(v):
    out=[]
    for a,b in SPANS:
        steps=np.linspace(a,b,N+1)
        x=np.column_stack([np.interp(steps,np.arange(len(v)),col) for col in v.T])
        x-=np.outer(np.linspace(-.5,.5,N+1),x[-1]-x[0])
        out.append(x[:-1])
    x=np.mean(out,axis=0)
    return .25*np.roll(x,1,axis=0)+.5*x+.25*np.roll(x,-1,axis=0)
def build(raw):
    # Neutral_FW follows an arc. A single world-axis heading makes the
    # normalized character turn sideways despite straight game input.
    # Remove the capture path heading per frame; preserve shoulder and head
    # angles in pelvis space and independently classify contacts in raw world space.
    hip=raw[:,18]-raw[:,14]
    hip[:,1]=0
    hip/=np.linalg.norm(hip,axis=1)[:,None]
    z=np.cross(hip,UP)
    toes=raw[:,17]-raw[:,16]+raw[:,21]-raw[:,20]
    sign=1 if np.median(np.sum(z*toes,axis=1))>0 else -1
    origin=raw[:,0:1,:]
    pos=np.einsum('fbi,fij->fbj',raw-origin,np.stack((hip*sign,np.broadcast_to(UP,hip.shape),z*sign),axis=2))
    pos[:,:,1]+=raw[:,0:1,1]
    ordered=['hips','chest','head','armL','elbowL','armR','elbowR','legL','kneeL','legR','kneeR']
    arr={k:[] for k in ordered}
    signal=[];contact=[]
    vel=np.linalg.norm(np.gradient(raw[:,[16,20],:],axis=0),axis=2)
    floor=np.percentile(pos[:,[16,20],1],12)
    for fi,p in enumerate(pos):
        # This archive's left/right bone labels follow the original actor, not the game.
        left_src=0 if p[7,0]<p[11,0] else 1
        hands=[(7,8,9),(11,12,13)]
        legs=[(14,15,16),(18,19,20)]
        lr=legs[left_src][0]; rr=legs[1-left_src][0]
        ls=hands[left_src][0]; rs=hands[1-left_src][0]
        hips=Rotation.from_matrix(frame(p[rr]-p[lr],UP))
        chest=Rotation.from_matrix(frame(p[rs]-p[ls],p[3]-p[0]))
        head=arc(UP,p[5]-p[4])
        arr['hips'].append(hips.as_rotvec())
        arr['chest'].append((hips.inv()*chest).as_rotvec())
        arr['head'].append((chest.inv()*head).as_rotvec())
        for side,i in [('L',left_src),('R',1-left_src)]:
            for names,rawidx,parent,sign in [
                (('arm','elbow'),hands[i],chest,-1),
                (('leg','knee'),legs[i],hips,1),
            ]:
                root,mid,end=rawidx
                a,b=p[mid]-p[root],p[end]-p[mid]
                # Upper bone uses the source segment; game single-axis elbows and knees
                # retain their normal anatomical bend limits and held-item constraints.
                upper=arc(DOWN,a)
                theta=np.arccos(np.clip(unit(a)@unit(b),-1.,1.))
                arr[names[0]+side].append((parent.inv()*upper).as_rotvec())
                arr[names[1]+side].append(np.array([sign*theta,0.,0.]))
        signal.append(p[legs[left_src][1],2]-p[legs[1-left_src][1],2])
        contact.append([np.clip((12-vel[fi,i])/8,0,1)*np.clip((floor+7-p[legs[i][2],1])/5,0,1)
                        for i in (left_src,1-left_src)])
    vals={k:loop(np.array(v)) for k,v in arr.items()}
    phase=int(np.argmax(loop(np.array(signal)[:,None])[:,0]))
    raw={k:np.rint(Rotation.from_rotvec(v).as_quat().ravel()*32767).astype(int).tolist() for k,v in vals.items()}
    return dict(phase=phase/N,frames=N,tracks=raw,contact=np.rint(np.clip(loop(np.array(contact)),0,1)*1000).astype(int).tolist())
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive',type=Path);parser.add_argument('--write',action='store_true')
    opt=parser.parse_args(); data=build(extract(opt.archive)); val=json.dumps(data,separators=(',',':'))
    s=MODULE.read_text()
    out,num=re.subn(r'/\*CLIP377\*/.*?/\*END377\*/','/*CLIP377*/'+val+'/*END377*/',s,flags=re.S)
    assert num==1
    if opt.write:MODULE.write_text(out)
    else:assert out==s
    print('11 parts, 40 walking frames, source SHA:',DIGEST,'clip SHA:',hashlib.sha256(val.encode()).hexdigest())
