#!/usr/bin/env python3
"""Retarget three actual ACCAD workshop motions to the armored dungeon idle.
Run python3 tools/mocap_nobet572.py /path/to/archives [--write]
Male1.zip and Male2.zip are external originals. Do not redistribute the archives.
ACCAD, The Ohio State University, CC BY 3.0; see the corresponding module.
"""
from pathlib import Path
import argparse, base64, hashlib, json, re, zipfile, zlib
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation as R
import editor_mocap347 as parser
from mocap_bakin382 import gaze,axes,UP,decode

ROOT=Path(__file__).resolve().parents[1]
CASES=[
 ('look','Male2_A4_LookAround',36,564,120,'021e24b0006ea1ecaf94f1c9450d31c68cb2779339a14b94e321707293b17efd'),
 ('ease','Male2_A2_Sway',20,252,120,'1e33b5fab47db37d88f2c79a3e0fcae58aec2bb431932ee8b04af941b8197f86'),
 ('weary','Male1_A1_Stand',142,186,30,'0f820d765d21e9748accbadfdd967e13b0ce71e182d03dc3129fc4d60b9271e2'),
]
def bake(archives,workshop):
    records={m['id']:m for m in json.loads((workshop/'index.json').read_text())['motions']}
    out={}
    for label,src,first,last,fps,digest in CASES:
        meta=records[src]
        with zipfile.ZipFile(archives/(meta['set']+'.zip')) as z:raw=z.read(src+'.bvh')
        assert hashlib.sha256(raw).hexdigest()==digest and meta['fps']==fps
        buf=zlib.decompress((workshop/f"part-{meta['part']:02}.bin").read_bytes())
        assert bytes(parser.parse(raw)[0])==buf[meta['a']:meta['a']+meta['l']]
        # The workshop packs XYZ only. Read the original matching BVH for
        # axial neck rotation; no guesswork from a single tip position.
        old=parser.HZ
        try:
            parser.HZ=fps*2
            xyz,n,*_=parser.parse(raw)
        finally:parser.HZ=old
        head=gaze(raw)
        assert n==len(head) and last<n
        span=slice(first,last+1)
        xyz=decode(xyz,n)[span]*.01
        side=np.median(xyz[:,14]-xyz[:,18],axis=0);side[1]=0.
        a=(xyz-.5*(xyz[:,16:17]+xyz[:,20:21]))@axes(side,UP).as_matrix()
        a=gaussian_filter1d(a,fps*.038,axis=0,mode='nearest')
        # Map the shifting shoulder centre to the existing, fixed hip in
        # this guard. Source pelvis translation never moves a gameplay root.
        center=(a[:,14]+a[:,18])*.5
        hip0=center[0]
        # Keep the original lean on the weary bow; compensating lateral
        # transfer is useful only for the separate weight-release gesture.
        anchor=hip0 if label=='ease' else center
        chest=R.from_matrix(np.array([axes(r-l,v).as_matrix() for r,l,v in zip(a[:,7],a[:,11],a[:,4]-anchor)]))
        tilt=(chest*chest[0].inv()).as_rotvec()
        cap=gaussian_filter1d(np.radians(head[span]),fps*.03,axis=0,mode='nearest')
        # Anatomical ranges are narrower in a closed helmet. Preserve
        # timing, shoulders leading and the actor's counter-tilt.
        gain={'look':(.98,.57),'ease':(.68,.85),'weary':(.74,.59)}[label]
        v=np.column_stack([tilt*gain[0],(cap-cap[0])*gain[1]])
        assert np.max(np.linalg.norm(v[:,:3],axis=1))<.32
        assert np.max(np.linalg.norm(v[:,3:],axis=1))<.75
        # Since all clips are trimmed, non-looping and smooth, 15 Hz
        # signed rotation vectors retain the source shape in <1.6 KiB.
        k=np.arange(0,last-first+1,fps//15)
        assert k[-1]==last-first
        samples=np.rint(v[k]*32767).astype('<i2')
        fit=np.stack([np.interp(np.arange(len(v)),k,w) for w in (samples/32767.).T],axis=1)
        err=np.max(np.linalg.norm(fit-v,axis=1))*180/np.pi
        assert err<2.0
        print(label,src,first,last,len(samples),'fit error degrees',round(err,4),'peak degrees',np.round(np.degrees(np.abs(v).max(axis=0)),2))
        out[label]=dict(n=len(k),raw=base64.b64encode(samples.tobytes()).decode())
    return json.dumps(out,separators=(',',':'))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('archives',type=Path);p.add_argument('--write',action='store_true')
    p.add_argument('--workshop',type=Path,default=ROOT/'editor/mocap')
    p.add_argument('--module',type=Path,default=ROOT/'src/js/x/572_sovalye_nobet.js')
    opts=p.parse_args()
    s=opts.module.read_text()
    content=bake(opts.archives,opts.workshop)
    new,n=re.subn(r'/\*NOBET572\*/.*?/\*END572\*/','/*NOBET572*/'+content+'/*END572*/',s)
    assert n==1
    if opts.write:opts.module.write_text(new)
    else:assert new==s,'refresh with --write and review'

