#!/usr/bin/env python3
"""Bake Fırtına Cadısı additive gaze and bend tracks from ACCAD Female1 original archive.
ACCAD Open Motion Project / The Ohio State University, CC BY 3.0:
https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
https://creativecommons.org/licenses/by/3.0/
Use: python tools/mocap_cadi566.py path/to/Female1.zip [--write].
"""
from pathlib import Path
import sys, json, zipfile, hashlib, base64
import numpy as np
from scipy.spatial.transform import Rotation

def sample(name,sha,first,last):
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
    front=sum(world[s+'ToeBase'][first,:3,3]-world[s+'Foot'][first,:3,3] for s in ('Left','Right'))
    front[1]=0;front/=np.linalg.norm(front)
    align=np.stack([np.cross([0,1,0],front),[0,1,0],front])
    def delta(n):
        src=world[n][:,:3,:3]
        return align@src@src[first].T@align.T
    spine=delta('Spine1')
    rel=spine.transpose(0,2,1)@delta('Head')
    def rv(x): return Rotation.from_matrix(x).as_rotvec()
    tracks=np.column_stack([rv(spine),rv(rel)])
    # Lower body is owned by the game. Scale world trunk delta and head relative
    # to trunk separately, without adding the actor's chest turn twice.
    gain=[.78,.84,.70,.36,.32,.12] if name.endswith('_Look') else [.27,.48,.48,.34,.42,.35]
    track=np.rint(tracks[first:last+1:2]*gain*16384)
    assert abs(track).max()<32768 and not track[0].any()
    return base64.b64encode(track.astype('<i2').tobytes()).decode()

tracks=[sample('Female1_A04_Look','615c8f53eebd89f12b3ca30fcbb0c5c472679383f92a58405f7b1ad1fb7f5bbf',390,612),
        sample('Female1_A05_PickUpBox','f1f8d3415d9540f2e0137064a963068b7fcf4fc53475f60f2abbfd6552fd3026',30,138)]
module=Path(__file__).resolve().parents[1]/'src/js/x/566_cadi_bakis.js'
src=module.read_text()
start=src.index('/* begin 566 */')+len('/* begin 566 */')
end=src.index('/* end 566 */',start)
packed=json.dumps(tracks,separators=(',',':'))
if '--write' in sys.argv: module.write_text(src[:start]+packed+src[end:])
else: assert src[start:end]==packed,'Run with --write to regenerate'
print('OK 566 · 112 + 55 samples · '+str(len(packed))+' bytes (base64)')
