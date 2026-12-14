#!/usr/bin/env python3
"""Bake Fırtına Cadısı five additive locomotion transition tracks from ACCAD Female1 original archive.
ACCAD Open Motion Project / The Ohio State University, CC BY 3.0:
https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
https://creativecommons.org/licenses/by/3.0/
Use: python tools/mocap_cadi576.py path/to/Female1.zip [--write].
"""
from pathlib import Path
import sys, json, zipfile, hashlib, base64
import numpy as np
from scipy.spatial.transform import Rotation

def sample(name,sha):
    raw=zipfile.ZipFile(sys.argv[1]).read(name+'.bvh')
    assert hashlib.sha256(raw).hexdigest()==sha, 'Unexpected BVH: '+name
    hierarchy,motion=raw.decode().split('MOTION')
    joints=[]; stack=[]; count=0
    for line in map(str.split,hierarchy.splitlines()):
        if not line: continue
        if line[0] in ('ROOT','JOINT','End'):
            joint=line[1] if line[0]!='End' else joints[stack[-1]][0]+'End'
        elif line[0]=='{':
            joints.append([joint,stack[-1] if stack else -1,(),[],0])
            stack.append(len(joints)-1)
        elif line[0]=='}': stack.pop()
        elif line[0]=='OFFSET': joints[stack[-1]][2]=np.array(line[1:],float)
        elif line[0]=='CHANNELS':
            joints[stack[-1]][3:]=[line[2:],count]
            count+=int(line[1])
    lines=[line for line in motion.splitlines() if line.strip()]
    assert abs(float(lines[1].split()[-1])-1/30)<1e-6
    data=np.array([line.split() for line in lines[2:]],float)
    world={}
    for key,parent,offset,channels,start in joints:
        g=np.repeat(np.eye(4)[None],len(data),axis=0);g[:,:3,3]=offset
        for col,c in enumerate(channels,start):
            axis='XYZ'.index(c[0])
            if c.endswith('position'): g[:,axis,3]+=data[:,col]
            else: g[:,:3,:3]=g[:,:3,:3]@Rotation.from_euler(c[0],data[:,col:col+1],degrees=True).as_matrix()
        world[key]=g if parent<0 else world[joints[parent][0]]@g
    def pos(n):return world[n][:,:3,3]
    def unit(x):return x/np.maximum(np.linalg.norm(x,axis=1,keepdims=True),.0001)
    def heading(a):return np.unwrap(np.arctan2(a[:,0],a[:,2]))
    side=pos('LeftUpLeg')-pos('RightUpLeg')
    fwd=unit(np.cross(side,np.array([0,1,0])))
    # Remove the actor's heading at the hips: the player already turns via live input.
    local=Rotation.from_rotvec(np.array([0,-1,0])*heading(fwd)[:,None]).as_matrix()
    chest=local@world['Spine1'][:,:3,:3]
    head=local@world['Head'][:,:3,:3]
    return chest,head

def rv(x):return Rotation.from_matrix(x).as_rotvec()
def derive(name,sha,a,b):
    chest,head=sample(name,sha)
    trunk=rv(chest@ref.T)
    relative=rv(ref@chest.transpose(0,2,1)@head@ref_head.T)
    return np.column_stack([trunk,relative])[a:b+1]

items=[
    ('Female1_B01_StandToWalk','457380654d973564439a1fb356d0d9b3b40b7fef050e9acee7335c5a6fe9ca99',26,68),
    ('Female1_C02_RunToStand','471db4d65fe7f4c2015be84f79d360a32ecce657c4e1ebe321b94949affe72cd',22,64),
    ('Female1_C11_RunTurnLeft90','3d57b622a5818875ecf40d99e1a16a828da3c89e1208cf4d0075dc18f05770f1',16,54),
    ('Female1_C14_RunTurnRight90','da6a1baef22bd07eeb4232ae54047dfb42a99daccfbb68998f24f765a17a6d34',70,106),
    ('Female1_C17_RunTurnAround','69afa1856a16b2bfc850663dfab8a9f60da83d95346354c0130bc60e4b561e3c',48,110),
]
rest=sample(*items[0][:2])
ref,ref_head=rest[0][22],rest[1][22]

# Keep the load on the actor's original side. Limit the deep cone-touch in
# C17 so the staff and robe can follow the existing gameplay stride.
gains=[
    [1.05,.64,.88, .60,.54,.53],  # first step
    [.83,.29,.75, .42,.35,.52],   # brake
    [.64,.31,.98, .38,.37,.48],   # left
    [.64,.31,.98, .38,.37,.48],   # right, an independent take
    [.198,.30,.48, .24,.42,.44],  # reversal
]
tracks=[]
for item,gain in zip(items,gains,strict=True):
    src=derive(*item)
    # Symmetric 7-frame low pass before reducing 30 Hz to 15 Hz.
    ext=np.pad(src,((3,3),(0,0)),mode='edge')
    filt=sum(w*ext[i:i+len(src)] for i,w in enumerate([1,3,6,8,6,3,1]))/28
    packed=np.rint(filt[::2]*gain*16384)
    assert np.isfinite(packed).all() and abs(packed).max()<6400
    tracks.append(base64.b64encode(packed.astype('<i2').tobytes()).decode())
    print(item[0],item[2],item[3],len(packed),'peak degrees',np.round(np.degrees(abs(packed/16384).max(axis=0)),1))

module=Path(__file__).resolve().parents[1]/'src/js/x/576_cadi_gecis.js'
src=module.read_text()
start=src.index('/* begin 576 */')+len('/* begin 576 */')
end=src.index('/* end 576 */',start)
payload=json.dumps(tracks,separators=(',',':'))
if '--write' in sys.argv: module.write_text(src[:start]+payload+src[end:])
else: assert src[start:end]==payload,'Run with --write to regenerate'
print('OK 576 ·',len(payload),'bytes (base64)')
