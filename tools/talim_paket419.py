#!/usr/bin/env python3
"""Append an independently baked Knight mocap catalog without replacing the 74 baseline entries."""
import argparse
import json
from pathlib import Path
import re
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('baked',type=Path)
p.add_argument('folder',type=Path)
args=p.parse_args()
out=args.folder
old=json.loads((out/'index.json').read_text())
base=[c for c in old['items'] if c['group']!='mocap']
assert len(base)==74
doc=json.loads(args.baked.read_text())
if isinstance(doc,dict):
 seq=doc.get('items') or doc.get('accad419') or doc.get('mocap') or doc.get('clips')
else:
 seq=doc
assert isinstance(seq,list) and 1<=len(seq)<=32
used={c['id'] for c in base}
def save(name,data):
 (out/name).write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
for i in range(0,len(seq),7):
 pack=f'p{10+i//7:02}.json'; entries=[]
 for x in seq[i:i+7]:
  assert re.fullmatch(r'[a-z_0-9]{1,82}',x['id'],re.I) and x['id'] not in used,x['id']
  used.add(x['id'])
  k=x['kemik'];c=x['clip'];s=x['source']
  assert len(k)<=64 and 2<=c['n']<=256 and 0<c['sn']<=10 and c['t']
  assert isinstance(s,dict) and s.get('reference'),s
  entries.append({z:x[z] for z in ('id','kemik','clip','source')})
  base.append(dict(pack=pack,group='mocap',id=x['id'],title=x['name'],kind=s.get('kind','retargeted-mocap'),reference=s['reference']))
 save(pack,dict(v=1,id='sovalye',items=entries))
save('index.json',dict(v=1,id='sovalye',items=base))
print(len(seq),'licensed mocap clips;',len(base),'total')
