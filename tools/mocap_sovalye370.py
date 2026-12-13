#!/usr/bin/env python3
"""Extract neutral natural walking arm curves, without importing root, legs or assets.
100STYLE – Ian Mason, Sebastian Starke and Taku Komura; CC BY 4.0.
Recomputing from publisher BVH is optional: pass --archive 100STYLE.zip.
"""
import argparse, hashlib, json, re
from pathlib import Path
import zlib, zipfile
import numpy as np
from mocap_kasaba348 import decode
from mocap_oyuncu363 import angles, loop
from editor_mocap_style351 import readposes, STYLE
ROOT=Path(__file__).resolve().parents[1]
BANK=ROOT/'editor/mocap-style'
MODULE=ROOT/'src/js/x/370_sovalye_yuruyus.js'
DIGEST='c4fa6c472fad9c68055523c3e633bc0080bda2411e1c28bb2bd8eb406f8b8629'
SPANS=((0,25),(25,51))
def pose(archive=None):
    m=next(x for x in json.loads((BANK/'index.json').read_text())['motions'] if x['id']=='style_Neutral_FW')
    buf=zlib.decompress((BANK/f"part-{m['part']:02}.bin").read_bytes())[m['a']:m['a']+m['l']]
    assert m['n']==67 and m['original']=='Neutral_FW.bvh' and hashlib.sha256(buf).hexdigest()==DIGEST
    if archive:
        with zipfile.ZipFile(archive) as z:
            raw=z.read('100STYLE/Neutral/Neutral_FW.bvh')
        start=round(m['previewStart']*m['fps'])
        assert readposes(raw,STYLE,start,start+219)[0]==buf
    return angles(decode(buf,m['n']))
def curve(archive=None):
    a,k=pose(archive)
    clipped=a.copy()
    # Very straight arms make axial forearm twist underdetermined.
    # Keep the captured plane around neutral without letting 180° branch wraps twist the hand.
    clipped[:,6:]=np.clip(clipped[:,6:],-.48,.48) * np.clip(clipped[:,[2,5]]/.26,0,1)
    return np.rint(np.mean([loop(clipped,i,j) for i,j in SPANS],axis=0).ravel()*1000).astype(int).tolist()
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--archive',type=Path);p.add_argument('--write',action='store_true')
    a=p.parse_args();s=json.dumps(curve(a.archive),separators=(',',':'));old=MODULE.read_text()
    new,count=re.subn(r'/\*SOURCE370\*/.*?/\*END370\*/','/*SOURCE370*/'+s+'/*END370*/',old,flags=re.S)
    assert count==1
    if a.write: MODULE.write_text(new)
    else: assert old==new
    print('Neutral_FW, 32 samples and two walking strides:',hashlib.sha256(s.encode()).hexdigest())
