#!/usr/bin/env python3
"""Indexed workshop excerpts from verified 100STYLE and ACCAD sources; original BVHs stay out of Git."""
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
import argparse,csv,io,json,re,struct,zipfile,zlib,math,os
import numpy as np
from editor_mocap347 import BONES,PARENT

STYLE=['Hips','Chest','Chest2','Chest3','Neck','Head','LeftCollar','LeftShoulder','LeftElbow','LeftWrist','RightCollar','RightShoulder','RightElbow','RightWrist','LeftHip','LeftKnee','LeftAnkle','LeftToe','RightHip','RightKnee','RightAnkle','RightToe']
FLIP=['root','lowerback','upperback','thorax','neck','head','lshoulderjoint','lhumerus','lradius','lhand','rshoulderjoint','rhumerus','rradius','rhand','lfemur','ltibia','lfoot','ltoes','rfemur','rtibia','rfoot','rtoes']
GROUP={'FW':'B','BW':'B','FR':'C','BR':'C','SW':'B','SR':'C','ID':'A','TR1':'B','TR2':'B','TR3':'B'}
MOVE={'FW':'İleri yürüyüş','BW':'Geri yürüyüş','FR':'İleri koşu','BR':'Geri koşu','SW':'Yana adım','SR':'Yana koşu','ID':'Duruş','TR1':'Geçiş I','TR2':'Geçiş II','TR3':'Geçiş III'}
TITLE={'Neutral':'Doğal','Crouched':'Çömelmiş','Heavyset':'Ağır adım','GracefulArms':'Akıcı kollar','Balance':'Denge','TwoFootJump':'Çift ayak sıçrama','Hopping':'Sekme','Skipping':'Sekerek ilerleme'}
BLOCK=re.compile(r'kick|punch|fist|karate|knif|gun|sword|spear|shoot|weapon|combat|defen[cs]e|attack|archer|bow|shield|sweep|swat',re.I)
def readposes(raw,which,start,end):
 hier,motion=raw.split(b'MOTION',1);nodes=[];stack=[];cursor=0;n=''
 for q in map(str.split,hier.decode().splitlines()):
  if not q:continue
  tag=q[0]
  if tag in ('ROOT','JOINT','End'):n=q[1] if tag!='End' else nodes[stack[-1]][0]+'End'
  elif tag=='{':nodes.append([n,stack[-1] if stack else -1,None,[],0]);stack.append(len(nodes)-1)
  elif tag=='}':stack.pop()
  elif tag=='OFFSET':nodes[stack[-1]][2]=np.array(list(map(float,q[1:4])))
  elif tag=='CHANNELS':node=nodes[stack[-1]];node[3]=q[2:];node[4]=cursor;cursor+=int(q[1])
 lines=motion.lstrip().splitlines()
 dt=float(lines[1].split()[-1]);n=int(lines[0].split()[-1]);assert len(lines)>=n+2
 if start is None:start=0
 if end is None:end=n-1
 if not 0<=start<end<n:raise ValueError((start,end,n))
 dur=(end-start)*dt
 idx=np.unique(np.round(np.linspace(start,end,math.ceil(dur*18)+1)).astype(int))
 v=np.array([np.fromstring(lines[j+2].decode('ascii'),sep=' ')for j in idx]);assert v.shape==(len(idx),cursor)
 sn=np.sin(np.radians(v));cs=np.cos(np.radians(v));M=[];L=len(v)
 for name,parent,offset,channels,pos in nodes:
  g=np.tile(np.eye(4),(L,1,1));g[:,:3,3]=offset
  for i,c in enumerate(channels,pos):
   if c.endswith('position'):g[:,'XYZ'.index(c[0]),3]+=v[:,i]
   else:
    ax='XYZ'.index(c[0]);x=(ax+1)%3;y=(ax+2)%3;r=np.tile(np.eye(4),(L,1,1));r[:,x,x]=r[:,y,y]=cs[:,i];r[:,x,y]=-sn[:,i];r[:,y,x]=sn[:,i];g=g@r
  M.append(g if parent<0 else M[parent]@g)
 names={e[0]:i for i,e in enumerate(nodes)}
 assert all(k in names for k in which)
 P=np.stack([M[names[k]][:,:3,3]for k in which],axis=1)
 # The standalone flip rig uses different source units. Keep angles/relative motion,
 # normalize scale only to the walking-set body height for the preview.
 if which==FLIP:
  h=np.percentile(np.linalg.norm(P[:,5,:]-P[:,0,:],axis=1),50)
  assert h>0;P*=59/h
 floor=float(np.percentile(P[:,[16,17,20,21],1],6))
 P[:,:,1]-=floor
 for axis in (0,2):P[:,:,axis]-=(P[0,16,axis]+P[0,20,axis])/2
 vals=np.round(P*2).astype(np.int64); ds=np.diff(vals,axis=0,prepend=np.zeros_like(vals[:1])).reshape(-1)
 out=bytearray()
 for q in ds.tolist():
  q=2*q if q>=0 else -2*q-1
  while q>=128:out.append((q&127)|128);q>>=7
  out.append(q)
 box=[round(float(z),1)for z in [*P.min(axis=(0,1)),*P.max(axis=(0,1))]]
 return out,len(vals),round(dur,4),round(1/dt,2),box,n,round(start*dt,3)
def one(args):
 root,sel,cuts,idx,path=args;off,csize,crc,size=idx
 with open(root,'rb')as f:
  f.seek(off);h=struct.unpack('<4s5H3I2H',f.read(30));assert h[0]==b'PK\x03\x04';f.read(h[-1]+h[-2]);raw=zlib.decompress(f.read(csize),-15)
 assert zlib.crc32(raw)==crc and len(raw)==size==int(sel['original_bytes']) and f'{crc:08x}'==sel['crc32']
 sty=sel['locomotion_style'];name=Path(path).stem;code=name.rsplit('_',1)[-1]
 assert not BLOCK.search(sty)
 first,last=cuts[sty][code+'_START'],cuts[sty][code+'_STOP'];first,last=int(first),int(last)
 # Use a bounded excerpt inside the creator's valid capture segment, skipping T-pose/lead-in.
 window=min(219,last-first-6)
 assert window>20,(path,first,last)
 start=first+max(3,int((last-first-window)*(.20 if code.startswith('TR') else .47)))
 stamp=readposes(raw,STYLE,start,start+window)
 return make('style_'+name,TITLE.get(sty,sty)+' · '+MOVE[code],name+'.bvh','100STYLE',GROUP[code],stamp,'100style',sty)
def make(id,name,orig,set,group,pack,provider,style=''):
 b,n,d,fps,box,frames,start=pack
 return ({'id':id,'name':name,'original':orig,'set':set,'group':group,'fps':fps,'duration':d,'n':n,'box':box,'provider':provider,'style':style,'previewStart':start,'sourceFrames':frames},b)
def build(a):
 archive=Path(a.archive);base=Path(a.accad); dest=Path(a.out)
 with zipfile.ZipFile(archive)as full:
  cuts={x['STYLE_NAME']:x for x in csv.DictReader(io.StringIO(full.read('100STYLE/Frame_Cuts.csv').decode('utf-8-sig')))}
  rows=list(csv.DictReader(open(a.catalog)))
  tasks=[]
  for row in rows:
   if row['source']!='100STYLE':continue
   path=row['archive_entry'];info=full.getinfo(path)
   tasks.append((str(archive),row,cuts, (info.header_offset,info.compress_size,info.CRC,info.file_size),path))
 with ProcessPoolExecutor(max_workers=a.workers) as pool:
  # Executor.map returns catalogue order; reproducible byte layout.
  packed=[]
  for i,item in enumerate(pool.map(one,tasks,chunksize=3),1):
   packed.append(item)
   if i%100==0: print('parsed',i,flush=True)
 with zipfile.ZipFile(base/'Female1.zip')as z:
  r=z.read('Female1_D6_CartWheel.bvh')
  assert f'{zlib.crc32(r):08x}'==next(x['crc32']for x in rows if x['source']=='ACCAD-Female1')
  packed.append(make('accad_cartwheel','Çember dönüşü','Female1_D6_CartWheel.bvh','Female1','A',readposes(r,BONES,None,None),'accad'))
 with zipfile.ZipFile(a.handspring)as z:
  r=z.read('flip.bvh')
  assert f'{zlib.crc32(r):08x}'==next(x['crc32']for x in rows if x['source']=='ACCAD-handspring')
  packed.append(make('accad_handspring','El üstü akrobatik geçiş','flip.bvh','ACCAD','A',readposes(r,FLIP,0,343),'accad'))
 assert len(packed)==687 and len({x[0]['id']for x in packed})==687
 dest.mkdir(parents=True,exist_ok=True);parts=[];data=bytearray()
 for m,blob in packed:
  if len(data)>79000:parts.append(data);data=bytearray()
  m.update(part=len(parts),a=len(data),l=len(blob));data.extend(blob)
 if data:parts.append(data)
 for p in dest.glob('part-*.bin'):p.unlink()
 for i,b in enumerate(parts):(dest/f'part-{i:02}.bin').write_bytes(zlib.compress(b,9))
 (dest/'index.json').write_text(json.dumps({'v':1,'joints':BONES,'parents':PARENT,'motions':[m for m,_ in packed]},ensure_ascii=False,separators=(',',':'))+'\n')
 print('added',len(packed),'parts',len(parts),'bytes',sum(p.stat().st_size for p in dest.glob('*')))
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('archive');p.add_argument('accad');p.add_argument('handspring');p.add_argument('catalog');p.add_argument('--out',default='editor/mocap-style');p.add_argument('--workers',type=int,default=7);build(p.parse_args())
