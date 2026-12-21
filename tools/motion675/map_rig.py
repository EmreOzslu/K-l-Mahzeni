"""Semantic map only. No model weights, vertex data or inferred pose."""
from smplx.joint_names import JOINT_NAMES
import csv,json,sys
rigs=json.load(open(sys.argv[1]))
mapping=dict(pelvis='pelvis',neck='neck_01',head='head',spine1='spine_01',spine2='spine_02',spine3='spine_03')
for side in ['left','right']:
 for name,b in dict(hip='thigh',knee='calf',ankle='foot',foot='ball',collar='clavicle',shoulder='upperarm',elbow='lowerarm',wrist='hand').items():
  mapping[side+'_'+name]=b+'_'+side[0]
out=csv.writer(sys.stdout)
out.writerow(['smplx','bone','parent',*rigs])
for key in JOINT_NAMES[:22]:
 b=mapping[key]
 assert len({r[b][0] for r in rigs.values()})==1
 out.writerow([key,b,rigs['sovalye'][b][0],*[v[b][1] for v in rigs.values()]])
