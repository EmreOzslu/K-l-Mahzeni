"""Generate NPC additive samples from official ACCAD Female1_bvh.zip, CC BY 3.0."""
import hashlib,io,json,re,sys,urllib.request,zipfile
from pathlib import Path
import numpy as np
from editor_mocap347 import parse
from mocap_kasaba348 import decode
rows=[
 ('Bodil','stir','Female1_A03_Swing'),
 ('Hrefna','work','Female1_A06_LiftBox'),
 ('Isolf','read','Female1_A02_SwayT2'),
 ('Bram','carry','Male1_B20_WalkWithBox'),
 ('Corvin','move-in','Male2_B1_StandToWalk'),
 ('Bryn','move-out','Female1_B02_WalkToStand'),
]
def generate(folder):
 with __import__('contextlib').ExitStack() as manager:
  def get(name):
   p=Path(folder)/(name+'_bvh.zip')
   raw=p.read_bytes() if p.exists() else urllib.request.urlopen('https://accad.osu.edu/sites/accad.osu.edu/files/'+p.name,timeout=60).read()
   return name,raw
  with __import__('concurrent.futures',fromlist=['ThreadPoolExecutor']).ThreadPoolExecutor(3) as pool:
   files={name:manager.enter_context(zipfile.ZipFile(io.BytesIO(raw))) for name,raw in pool.map(get,['Female1','Male1','Male2'])}
  data=[]
  for npc,mode,id in rows:
   raw=files[id.split('_')[0]].read(id+'.bvh'); motion=raw.split(b'MOTION',1)[1]
   N=int(re.search(rb'Frames:\s*(\d+)',motion)[1])
   dt=float(re.search(rb'Frame Time:\s*([.\d]+)',motion)[1])
   blob,n,_,dur=parse(raw); P=decode(blob,n)
   D=P[:,[17,21]]-P[:,[16,20]]
   f=D[:max(2,n//5),:,:].mean(axis=(0,1))[[0,2]];f/=np.linalg.norm(f)
   side=np.array([f[1],-f[0]])
   ang=lambda v,axis:np.unwrap(np.arctan2(v[:,[0,2]]@axis,v[:,1]))
   yaw=lambda v:np.unwrap(np.arctan2(v[:,[0,2]]@f,v[:,[0,2]]@side))
   spine=P[:,3]-P[:,0];head=P[:,5]-P[:,4]
   cross=yaw(P[:,11]-P[:,7])-yaw(P[:,18]-P[:,14])
   arms=[P[:,i]-P[:,i+1] for i in (7,11)]
   W=np.column_stack([ang(spine,f),cross,ang(spine,side),ang(head,f)-ang(spine,f),ang(head,side)-ang(spine,side),ang(arms[0],f),ang(arms[1],f)])
   W-=W[:max(2,n//12)].mean(axis=0)
   gains=np.array([.57,.37,.49,.47,.43,.48,.48])
   cap=np.array([.22,.19,.18,.23,.17,.38,.38])
   xx=np.linspace(0,n-1,25)
   q=np.rint(1000*np.clip(np.column_stack([np.interp(xx,np.arange(n),v) for v in W.T])*gains,-cap,cap)).astype(int)
   assert np.max(np.ptp(q,axis=0))>18
   data.append(dict(npc=npc,mode=mode,id=id,frames=[0,N-1],hz=round(1/dt,3),dur=round(dur,3),
      sha=hashlib.sha256(raw).hexdigest(),q=q.flatten().tolist()))
 return data
if __name__=='__main__':
 out=generate(sys.argv[1]);Path('clips578.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
 for c in out:print(c['npc'],c['id'],c['frames'],c['hz'],c['dur'],c['sha'])
