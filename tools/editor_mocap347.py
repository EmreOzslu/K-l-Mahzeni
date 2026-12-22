#!/usr/bin/env python3
"""Build small, lazy-loaded visual previews from the curated ACCAD BVH ZIP.
Requires NumPy; never copies raw BVHs into the web release.
python tools/editor_mocap347.py /path/to/kul-mahzeni-213-gercek-mocap.zip
"""
from pathlib import Path
import argparse,csv,hashlib,io,json,math,re,zipfile,zlib
import numpy as np

BONES=['Hips','ToSpine','Spine','Spine1','Neck','Head',
 'LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand',
 'LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase']
PARENT=[-1,0,1,2,3,4,3,6,7,8,3,10,11,12,0,14,15,16,0,18,19,20]
APPROVED=re.compile(r'^(Female1|Male1|Male2)/([ABC])/(\1_\2\d{1,2}_[\w -]+\.bvh)$',re.I)
BLOCK=re.compile(r'gun|pistol|shoot|sword|slash|punch|hit|kick|combat|fight|attack|weapon|rifle|knife|spear|martial|archer|bow',re.I)
HZ=18
TITLES={'stand':'Dik duruş','sway':'Ağırlığı iki yana ver','crouch':'Çömelme','standtowalk':'Duruştan yürüyüşe','walktostand':'Yürüyüşten duruşa','walktocrouch':'Yürürken çömelme','crouchtowalk':'Çömelmeden yürüyüşe','runtocrouch':'Koşudan çömelmeye','crouchtorun':'Çömelmeden koşuya','runtostand':'Koşudan duruşa','standtorun':'Duruştan koşuya','walk':'Yürüyüş','run':'Koşu','crouchtolie':'Çömelmeden yere uzanma','lietocrouch':'Yerden çömelmeye','standtoskip':'Duruştan sekmeye','skiptostand':'Sekmeden duruşa'}
def parse(raw):
 source=raw.decode('ascii');hier,motion=source.split('MOTION',1); nodes=[];stack=[];cursor=0;name=''
 for q in map(str.split,hier.splitlines()):
  if not q:continue
  tag=q[0]
  if tag in ('ROOT','JOINT','End'):name=q[1] if tag!='End' else nodes[stack[-1]][0]+'End'
  elif tag=='{':nodes.append([name,stack[-1] if stack else -1,None,[],0]);stack.append(len(nodes)-1)
  elif tag=='}':stack.pop()
  elif tag=='OFFSET':nodes[stack[-1]][2]=np.array(list(map(float,q[1:4])))
  elif tag=='CHANNELS':n=nodes[stack[-1]];n[3]=q[2:];n[4]=cursor;cursor+=int(q[1])
 lines=[l.strip() for l in motion.splitlines() if l.strip()]
 dt=float(lines[1].split()[-1]);n=int(lines[0].split()[-1]);v=np.array([np.fromstring(l,sep=' ') for l in lines[2:]],dtype=np.float64)
 assert n==len(v) and v.shape==(n,cursor) and np.all(np.isfinite(v))
 duration=(n-1)*dt;frames=math.ceil(duration*HZ)+1
 sample=np.unique(np.round(np.linspace(0,n-1,frames)).astype(int))
 v=v[sample];sn=np.sin(np.radians(v));cs=np.cos(np.radians(v));M=[];L=len(v)
 for name,parent,offset,channels,pos in nodes:
  g=np.tile(np.eye(4),(L,1,1));g[:,:3,3]=offset
  for i,c in enumerate(channels,pos):
   if c.endswith('position'):g[:,'XYZ'.index(c[0]),3]+=v[:,i]
   else:
    ax='XYZ'.index(c[0]);x=(ax+1)%3;y=(ax+2)%3;rot=np.tile(np.eye(4),(L,1,1));rot[:,x,x]=rot[:,y,y]=cs[:,i];rot[:,x,y]=-sn[:,i];rot[:,y,x]=sn[:,i];g=g@rot
  M.append(g if parent<0 else M[parent]@g)
 ni={node[0]:i for i,node in enumerate(nodes)};P=np.stack([M[ni[k]][:,:3,3] if k in ni else (M[ni["Hips"]][:,:3,3]+M[ni["Spine"]][:,:3,3])*.5 for k in BONES],axis=1)
 toe_pos=[ni[k] for k in ni if k.endswith('ToeBaseEnd')];floor=min(float(M[i][0,1,3]) for i in toe_pos) if toe_pos else min(P[0,17,1],P[0,21,1])
 P[:,:,1]-=floor
 for axis in [0,2]:P[:,:,axis]-=(P[0,16,axis]+P[0,20,axis])/2
 Q=np.round(P*2).astype(np.int64) # one quantum is 0.5 cm
 d=np.diff(Q,axis=0,prepend=np.zeros_like(Q[:1])).reshape(-1)
 bytes_=bytearray()
 for v in d.tolist():
  v=2*v if v>=0 else -2*v-1
  while v>=128:bytes_.append((v&127)|128);v>>=7
  bytes_.append(v)
 lo=P.min(axis=(0,1));hi=P.max(axis=(0,1))
 # Bounds are included for full locomotion path and settled close framing.
 return bytes_,len(Q),[round(float(t),1) for t in [*lo,*hi]],round(duration,4)

def build(archive,dest):
 dest.mkdir(parents=True,exist_ok=True)
 groups=[];buf=bytearray();index=[]
 with zipfile.ZipFile(archive)as z:
  for row in csv.DictReader(io.StringIO(z.read('ENVANTER.csv').decode('utf-8-sig'))):
   f=row['path'];m=APPROVED.fullmatch(f)
   assert m and not BLOCK.search(m[3])
   raw=z.read(f);assert hashlib.sha256(raw).hexdigest()==row['sha256']
   b,n,bounds,duration=parse(raw)
   if len(buf)>83000:groups.append(buf);buf=bytearray()
   name=m[3][len(m[1])+1:-4];key=re.sub(r'^.\d{1,2}_','',name)
   stripped=re.sub(r'(?:T\d+|_?Take_?\d+|\d+)$','',key).rstrip('_ -')
   label=TITLES.get(stripped.casefold())
   hint=re.sub(r'([a-z])([A-Z])',r'\1 \2',key).replace('_',' ')
   index.append({'id':m[3][:-4],'set':m[1],'group':m[2],'name':label or hint,'original':m[3],'fps':float(row['fps']),'duration':duration,'n':n,'box':bounds,'part':len(groups),'a':len(buf),'l':len(b)})
   buf.extend(b)
 if buf:groups.append(buf)
 assert len(index)==213 and len({i['id']for i in index})==213
 for f in dest.glob('part-*.bin'):f.unlink()
 for i,b in enumerate(groups):
  (dest/f'part-{i:02}.bin').write_bytes(zlib.compress(b,9))
 (dest/'index.json').write_text(json.dumps({'v':1,'joints':BONES,'parents':PARENT,'motions':index},ensure_ascii=False,separators=(',',':'))+'\n')
 print(len(index),'clips;',len(groups),'packs;',sum(f.stat().st_size for f in dest.glob('*')),'bytes')
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('archive',type=Path);p.add_argument('--out',type=Path,default=Path('editor/mocap'));a=p.parse_args();build(a.archive,a.out)
