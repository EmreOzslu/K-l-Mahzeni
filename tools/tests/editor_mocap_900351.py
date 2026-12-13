"""Validate the real shipped 900-motion catalog, byte packs, and licensed provenance."""
import json,zlib,collections
from pathlib import Path
root=Path(__file__).resolve().parents[2]/'editor'
parts=collections.Counter();records={};total=0
for directory,expect in (('mocap',213),('mocap-style',687)):
 folder=root/directory;d=json.loads((folder/'index.json').read_text())
 assert d['v']==1 and len(d['joints'])==22 and len(d['parents'])==22
 assert len(d['motions'])==expect
 buffers={}
 for r in d['motions']:
  k=r['part']
  if k not in buffers:buffers[k]=zlib.decompress((folder/f'part-{k:02}.bin').read_bytes())
  data=buffers[k]; start=r['a'];end=start+r['l']
  assert 0<=start<end<=len(data) and r['duration']>0
  v=x=n=0
  for b in data[start:end]:
   assert x<=21
   v|=(b&127)<<x
   if b&128:x+=7;continue
   n+=1;v=x=0
  assert x==0 and n==r['n']*66,(r['id'],n)
  total+=r['n']
  assert r['id'] not in records;records[r['id']]=r
  provider=r.get('provider','accad');parts[provider]+=1
  if provider=='100style':
   assert r['previewStart']>=0 and r['previewStart']+r['duration']<=(r['sourceFrames']-1)/r['fps']+.025
assert len(records)==900 and parts=={'accad':215,'100style':685}
assert len({r['style'] for r in records.values()if r.get('provider')=='100style'})==93
assert total==68534
print(len(records),'recordings /',total,'decoded preview frames /',dict(parts))
