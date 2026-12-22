#!/usr/bin/env python3
"""Extract additive upper-body curves from original ACCAD data for the town layer.

Usage: python tools/mocap_kasaba348.py /path/to/Female1_bvh.zip [--write]
Source: Open Motion Project, ACCAD / The Ohio State University (CC BY 3.0).
Uses the existing workshop BVH forward kinematics; does not modify raw capture files.
"""
from pathlib import Path
import argparse,hashlib,json,re,zipfile
import numpy as np
from editor_mocap347 import parse

NAMES={'idle':'Female1_A02_Sway.bvh','walk':'Female1_B03_Walk1.bvh','run':'Female1_C03_Run.bvh'}
N=32
BONES={'Hips':0,'pelvisbar_l':14,'pelvisbar_r':18,'clav_l':7,'clav_r':11,'spine':3,'neck':4,'head':5,'left':16,'lefttoe':17,'right':20,'righttoe':21}
def decode(d,n):
 x=np.zeros(n*66,dtype=np.float64);i=val=shift=0
 for b in d:
  val|=(b&127)<<shift
  if b&128:shift+=7;continue
  x[i]=(val>>1)^-(val&1);i+=1;val=shift=0
 assert i==len(x)
 return np.cumsum(x.reshape((n,22,3))*.5,axis=0)
def angle(v,f):
 fr=np.sum(v[:,[0,2]]*f,axis=1)
 lat=np.sum(v[:,[0,2]]*np.array([f[1],-f[0]]),axis=1)
 return np.column_stack((np.arctan2(fr,v[:,1]),np.arctan2(lat,v[:,1])))
def yawbar(v,f):
 fr=np.sum(v*f,axis=1);lat=np.sum(v*np.array([f[1],-f[0]]),axis=1)
 return np.unwrap(np.arctan2(fr,lat))
def tables(path):
 o={};meta={}
 with zipfile.ZipFile(path)as z:
  for label,file in NAMES.items():
   raw=z.read(file);b,n,_,sn=parse(raw);points=decode(b,n)
   B=lambda k:points[:,BONES[k],:]
   dy=(B('lefttoe')+B('righttoe')-B('left')-B('right'))*.5
   f=np.mean(dy[int(n*.16):int(n*.72),:][:,[0,2]],axis=0);f/=np.linalg.norm(f)
   spi=angle(B('spine')-B('Hips'),f)
   cap=angle(B('head')-B('neck'),f)
   bar=yawbar((B('clav_r')-B('clav_l'))[:,[0,2]],f)-yawbar((B('pelvisbar_r')-B('pelvisbar_l'))[:,[0,2]],f)
   rows=np.column_stack((spi[:,0],bar,spi[:,1],cap[:,0]-spi[:,0],cap[:,1]-spi[:,1]))
   if label=='idle':
    start=round(n*.17);end=round(n*.68)
   else:
    foot=B('right')[:,1]
    peaks=[i for i in range(max(2,int(n*.18)),min(n-2,int(n*.88)))if foot[i-1]<foot[i]>=foot[i+1] and foot[i]>np.percentile(foot,63)]
    pairs=[(a,b)for a,b in zip(peaks,peaks[1:])if (0.52 if label=='walk' else .31)<(b-a)*sn/(n-1)<(2.0 if label=='walk' else 1.40)]
    start,end=min(pairs,key=lambda p:abs((p[0]+p[1])/2-n*.53)) if pairs else (int(n*.34),int(n*.58))
   window=rows[start:end+1];xx=np.linspace(0,len(window)-1,N+1)
   values=np.column_stack([np.interp(xx,np.arange(len(window)),v) for v in window.T])
   values-=np.outer(np.linspace(0,1,N+1),values[-1]-values[0])  # cyclic endpoints
   values=values[:-1]-values[:-1].mean(axis=0)
   cap=[.175,.20,.17,.18,.16]
   values=np.clip(values,-np.array(cap),cap)
   q=np.rint(values*1000).astype(int)
   # An in-game stride starts at foot support. The source loop starts at swing high,
   # so a quarter-period shift makes the shoulder accent accompany the footfall.
   if label!='idle':q=np.roll(q,8,axis=0)
   assert q.shape==(32,5) and np.max(np.abs(q))<=200 and np.max(np.ptp(q,axis=0))>14
   o[label]=q.flatten().tolist();meta[label]=(file,round(start*sn/(n-1),2),round(end*sn/(n-1),2),hashlib.sha256(raw).hexdigest())
 return o,meta
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('archive',type=Path);p.add_argument('--write',action='store_true');a=p.parse_args()
 d,m=tables(a.archive)
 print(json.dumps(m,ensure_ascii=False))
 if a.write:
  f=Path('src/js/x/348_mocap_kasaba.js');s=f.read_text()
  s=re.sub(r'/\*CAPTURE_START\*/.*?/\*CAPTURE_END\*/','/*CAPTURE_START*/'+json.dumps(d,separators=(',',':'))+'/*CAPTURE_END*/',s,flags=re.S)
  f.write_text(s)
