#!/usr/bin/env python3
"""Four upper-body ACCAD excerpts for Knight interactions, not full-body replacements.
Run python3 tools/mocap_gecit577.py /path/to/downloaded/ACCAD [--write].
Male1 and Male2 archives are inputs only, not shipped with the retarget.
The Ohio State University / ACCAD, Open Motion Project, CC BY 3.0.
"""
import argparse, base64, hashlib, json, re, zipfile, zlib
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation as R
import editor_mocap347 as parser
from mocap_bakin382 import gaze, axes, UP, decode, between

ROOT=Path(__file__).resolve().parents[1]
# Action, source ID, first and last raw BVH frames (inclusive), source Hz,
# spine, gaze and left/right shoulder gains after plate-fitting, input SHA-256.
CASES=[
 ('chest','Male2_A5_PickUpBox',60,540,120,.409,.47,.22,'fca7415d3ab684423a911e855fc0990683621bcafc04ce84230082ba5473611f'),
 ('shrine','Male2_A6_BoxLift',146,386,120,.90,.73,.117,'b4a7831185986c68b97beb1e0b0afe2eb68568c8a069c5505a07011d29eccb1c'),
 ('back','Male2_A3_SwingArms',664,960,120,.72,.80,.25,'dbf142b4062bb5af4137e02c1c0767421068e1b73ac456c0f73872b2cb5dd8ce'),
 ('home','Male1_A7_Crouch',10,84,30,.346,.29,.22,'f0e269e53fb931394f915b4c555f0695bc708aada4aebfb7794181b250f9490f')
]
def fit(a,k):
    axis=np.median(a[:,14]-a[:,18],axis=0);axis[1]=0
    a=(a-.5*(a[:,14:15]+a[:,18:19]))@axes(axis,UP).as_matrix()
    a=gaussian_filter1d(a,k,axis=0,mode='nearest')
    chest=R.from_matrix(np.array([axes(p[7]-p[11],p[4]).as_matrix() for p in a]))
    # Collar vectors are measured relative to the chest so that spine motion
    # is not accidentally added twice. Preserve each shoulder's own timing.
    shoulders=[]
    for j in (7,11):
        offset=chest.inv().apply(a[:,j]-a[:,j-1])
        shoulders.append(np.stack([between(offset[0],v).as_rotvec() for v in offset]))
    return (chest*chest[0].inv()).as_rotvec(),np.column_stack(shoulders)

def bake(folder,workshop):
    index={m['id']:m for m in json.loads((workshop/'index.json').read_text())['motions']}
    out={}
    for key,name,lo,hi,fps,bg,hg,sg,digest in CASES:
        m=index[name]
        with zipfile.ZipFile(folder/(m['set']+'.zip')) as z:
            raw=z.read(name+'.bvh')
        assert hashlib.sha256(raw).hexdigest()==digest and m['fps']==fps
        p=zlib.decompress((workshop/f"part-{m['part']:02}.bin").read_bytes())
        assert bytes(parser.parse(raw)[0])==p[m['a']:m['a']+m['l']]
        old=parser.HZ
        try:
            parser.HZ=fps*2
            xyz,n,*_=parser.parse(raw)
        finally:parser.HZ=old
        head=gaze(raw)
        assert n==len(head) and hi<n
        window=slice(lo,hi+1)
        torso,clav=fit(decode(xyz,n)[window]*.01,fps*.035)
        head=gaussian_filter1d(np.radians(head[window]),fps*.03,axis=0,mode='nearest')
        v=np.column_stack([bg*torso,hg*(head-head[0]),sg*clav])
        peaks=np.degrees(np.linalg.norm(v.reshape(-1,4,3),axis=2).max(axis=0))
        # Limit all four effects in angular rather than per-axis units.
        print(name,lo,hi,'peak deg',peaks.round(2))
        assert np.all(peaks<[21,32,9,9])
        pos=np.arange(0,hi-lo+1,fps//15)
        assert pos[-1]==hi-lo
        samples=np.rint(v[pos]*32767).astype('<i2')
        recon=np.stack([np.interp(np.arange(len(v)),pos,c) for c in (samples/32767.).T],axis=1)
        err=np.degrees(np.max(np.linalg.norm((recon-v).reshape(-1,4,3),axis=2)))
        print(key,len(samples),'max interpolation error',round(err,4),'deg')
        assert err<1.
        out[key]={'n':len(samples),'raw':base64.b64encode(samples.tobytes()).decode()}
    return json.dumps(out,separators=(',',':'))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('archives',type=Path)
    p.add_argument('--module',type=Path,default=ROOT/'src/js/x/577_sovalye_gecit.js')
    p.add_argument('--workshop',type=Path,default=ROOT/'editor/mocap')
    p.add_argument('--write',action='store_true')
    o=p.parse_args()
    a=o.module.read_text()
    b,n=re.subn(r'/\*GECIT577\*/.*?/\*END577\*/','/*GECIT577*/'+bake(o.archives,o.workshop)+'/*END577*/',a)
    assert n==1
    if o.write:o.module.write_text(b)
    else:assert a==b,'run the baker with --write and review the generated change'
