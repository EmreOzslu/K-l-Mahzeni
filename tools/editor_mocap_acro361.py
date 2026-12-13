#!/usr/bin/env python3
"""Build normalized previews from three verified original ACCAD archives."""
import hashlib,json,sys,zipfile,zlib
from pathlib import Path
from editor_mocap347 import BONES,PARENT
from editor_mocap_style351 import FLIP,readposes,make
src=Path(sys.argv[1]);dest=Path(sys.argv[2] if len(sys.argv)>2 else 'editor/akrobatik361')
dest.mkdir(parents=True,exist_ok=True)
rows=[
 ('quickwalk','eric1.bvh','5d6093360ace16d873f96c43be822bd88ea09e8a7f65b3e9df78b9f4be174e3c','Seri yürüyüş','B',585,860),
 ('sprint','ericrun.bvh','2fcc04de3856e22009b40e1ef8b15096a7a7b2ca18045823b9208a19633b180c','Sprint kalkışı','C',12,216),
 ('swagger','swagger.bvh','9d146f39745d320e1ed881c09daa4d31aed4fb06547f6869bb57fdfddc87e951','Omuzlu yürüyüş','B',133,445)
]
blob=bytearray();motions=[]
for name,file,digest,label,group,start,end in rows:
 p=src/(name+'_BVH.ZIP')
 assert hashlib.sha256(p.read_bytes()).hexdigest()==digest,p
 with zipfile.ZipFile(p) as z:
  raw=z.read(file);assert z.testzip() is None
  axes=readposes(raw,FLIP,start,end)
  m,b=make('accad361_'+name,label,file,'ACCAD · bağımsız lokomosyon',group,axes,'accad')
  assert m['n']>=30 and m['duration']>=1.6,(name,m)
  m.update(part=0,a=len(blob),l=len(b),archiveSha256=digest,sourceSha256=hashlib.sha256(raw).hexdigest())
  motions.append(m);blob.extend(b)
(dest/'index.json').write_text(json.dumps(dict(v=1,joints=BONES,parents=PARENT,motions=motions),ensure_ascii=False,separators=(',',':'))+'\n')
(dest/'part-00.bin').write_bytes(zlib.compress(blob,9))
print([(x['id'],x['n'],x['duration']) for x in motions])
