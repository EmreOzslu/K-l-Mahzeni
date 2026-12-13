#!/usr/bin/env python3
"""Kül Şövalyesi: verify the four ACCAD workshop turns and bake 11 local tracks.
The Ohio State University, Open Motion Project. Retargeted under CC BY 3.0.
The original image, raw BVHs and translational channels are not distributed here.
"""
import argparse,base64,hashlib,json,re,zipfile,zlib
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation as R
from mocap_durus375 import BONES,UP,ROOT,skeleton,unit,between,axes
from mocap_kasaba348 import decode
from editor_mocap347 import parse
MODULE=ROOT/'src/js/x/417_sovalye_kosu_donus.js'
# Inclusive zero-based workshop keys. No mirrors, procedural delays or shared captures.
CLIPS={
 'L45':('Male1_C12_RunTurnLeft45',10,28,62,396,
        '3585036dcb1c3c97237d99d3c1fd4ab0c80fefb6bc904e292dd7c9c0a44b69a8',
        'ca392a39e1c859a596827ee5c93915e95a788083ffc1589da70e99d31ac9276b'),
 'R45':('Male1_C15_RunTurnRight45',6,24,52,408,
        'b25a1b54d688650f6f4cfcdeb65ef3943a5986e594908d8c49c1013f34e9ea82',
        'c5478e7b4d94531f7d08a5b8eacfbeb5b7e012aae27692a0722dfa8a28c363b2'),
 'L90':('Male1_C11_RunTurnLeft90',11,31,67,502,
        'cc71e9638928652ce3c35ca5134d57f6949616d5992a1d1e95cc1801d0119b53',
        '6d376fb649e99ca7c19240edd41182b5d79f6e514c47eb12fe163d93aa81fcdf'),
 'R90':('Male1_C14_RunTurnRight90',10,28,70,462,
        'abf44511d550ed3c85f6fa8eff0c8fa40de9259f685b8aa56854c930cc037ca2',
        '61617fc4741b329b918eab61fe42d93976a95f53a994bb1da57b5c35cb159120')
}
TRACKS=[1,2,3,4,5,18,19,12,13,14,15]
def points(tag,archive=None):
    name,start,end,count,span,packed,original=CLIPS[tag]
    folder=ROOT/'editor/mocap'
    m=next(x for x in json.loads((folder/'index.json').read_text())['motions'] if x['id']==name)
    assert m['original']==name+'.bvh' and abs(30*m['duration']-count+1)<.01
    tile=zlib.decompress((folder/f"part-{m['part']:02}.bin").read_bytes())
    data=tile[m['a']:m['a']+m['l']]
    assert hashlib.sha256(data).hexdigest()==packed
    if archive:
        with zipfile.ZipFile(archive) as z:raw=z.read(m['original'])
        assert hashlib.sha256(raw).hexdigest()==original and parse(raw)[0]==data
    src=decode(data,m['n'])*.01
    # Subtract the smooth change of travel direction only. This preserves
    # shoulder lead and the sideward transfer without touching the game root.
    v=gaussian_filter1d(np.gradient(src[:,0],axis=0),2.,axis=0)
    v[:,1]=0
    z=v/np.linalg.norm(v,axis=1,keepdims=True)
    basis=np.stack((np.cross(UP,z),np.tile(UP,(len(z),1)),z),axis=2)
    q=gaussian_filter1d((src-src[:,0:1,:]*[1.,0.,1.])@basis,.92,axis=0,mode='nearest')
    angle=np.unwrap(np.arctan2(z[:,0],z[:,2]))
    signed=np.degrees(angle[end]-angle[start])*(1 if tag[0]=='L' else -1)
    assert (30<signed<62) if tag[1:]=='45' else (70<signed<111)
    return q[start:end+1]
def chest(p):
    # Conserve the actual neck-to-hips vector even when one shoulder rises.
    hip=(p[14]+p[18])*.5
    y=unit(p[4]-hip)
    z=unit(np.cross(p[7]-p[11],y))
    return R.from_matrix(np.column_stack((np.cross(y,z),y,z)))
def bake(tag,archive=None):
    clip=points(tag,archive)
    pos,bind,parent=skeleton()
    basis=[chest(p) for p in clip]
    collar={k:np.array([b.inv().apply(p[k]-p[k-1]) for p,b in zip(clip,basis)]) for k in (7,11)}
    result=[]
    for i,(p,torso) in enumerate(zip(clip,basis)):
        # A running curve banks the captured hips too. RUN379 owns the actual
        # pelvis, so preserve the bank relative to the travel plane instead
        # of subtracting it twice by pasting local BVH shoulder channels.
        hip=R.identity()
        rel=(hip.inv()*torso).as_rotvec()
        W={'pelvis':hip*bind['pelvis']}
        for name,k in [('spine_01',.47),('spine_02',.79),('spine_03',1.)]:
            W[name]=hip*R.from_rotvec(k*rel)*bind[name]
        W['neck_01']=between(pos['head']-pos['neck_01'],p[5]-p[4])*bind['neck_01']
        W['head']=axes(p[7]-p[11],p[5]-p[4]+UP*.1)*bind['head']
        for side,arm,sign in [('l',7,1),('r',11,-1)]:
            clav,upper,fore,hand=[s+'_'+side for s in ('clavicle','upperarm','lowerarm','hand')]
            ride=between(collar[arm].mean(axis=0),collar[arm][i])
            W[clav]=torso*R.from_rotvec(.64*ride.as_rotvec())*bind[clav]
            W[upper]=between(pos[fore]-pos[upper],p[arm+1]-p[arm]+[.025*sign,0.,0.])*bind[upper]
            W[fore]=between(pos[hand]-pos[fore],p[arm+2]-p[arm+1]+[.012*sign,0.,0.])*bind[fore]
        result.append([(W[parent[n]].inv()*W[n]).as_quat() for n in (BONES[j] for j in TRACKS)])
    rows=np.asarray(result)
    rows*=np.sign((rows*rows[0]).sum(axis=-1,keepdims=True))
    assert np.isfinite(rows).all() and np.min((rows[1:]*rows[:-1]).sum(axis=-1))>.92
    raw=base64.b64encode(np.rint(rows*32767).astype('<i2').tobytes()).decode()
    return dict(name=tag,n=len(rows),span=CLIPS[tag][4],raw=raw)
def generate(archive=None):
    return json.dumps({tag:bake(tag,archive) for tag in CLIPS},separators=(',',':'))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--archive',type=Path)
    p.add_argument('--write',action='store_true')
    opts=p.parse_args()
    payload=generate(opts.archive)
    before=MODULE.read_text()
    after,n=re.subn(r'/\*CLIP417\*/.*?/\*END417\*/','/*CLIP417*/'+payload+'/*END417*/',before)
    assert n==1
    if opts.write:MODULE.write_text(after)
    else:assert before==after,'Run --write and review'
    print('417 workshop:',list(CLIPS),hashlib.sha256(payload.encode()).hexdigest())
