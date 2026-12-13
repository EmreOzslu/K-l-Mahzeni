#!/usr/bin/env python3
"""ACCAD Female1_A07 → Kül Mahzeni Kül Şövalyesi. Headless offline bake, CC BY 3.0."""
from pathlib import Path
import sys, json, zipfile, struct, hashlib, base64
import numpy as np
from scipy.spatial.transform import Rotation as R,Slerp

arg=sys.argv[1:]
glb=Path(arg[0] if arg else 'assets/hero/sovalye.glb')
archive=Path(arg[1] if len(arg)>1 else '../km-mocap-cmu/Male1.zip')
raw=zipfile.ZipFile(archive).read('Male1_A5_PickUpBox.bvh')
assert hashlib.sha256(raw).hexdigest()=='7df4b39eef1e003a85c2cca2cbb3fe9c508af31e22d59bb3fafee6b8b4f3764c'
h,m=raw.decode().split('MOTION')
N=[]; S=[]; off=0
for q in map(str.split,h.splitlines()):
 if not q:continue
 if q[0] in ('ROOT','JOINT','End'):n=q[1] if q[0]!='End' else N[S[-1]][0]+'End'
 if q[0]=='{':N.append([n,S[-1] if S else -1,(),[],0]);S.append(len(N)-1)
 if q[0]=='}':S.pop()
 if q[0]=='OFFSET':N[S[-1]][2]=np.array(list(map(float,q[1:])))
 if q[0]=='CHANNELS':N[S[-1]][3]=q[2:];N[S[-1]][4]=off;off+=int(q[1])
lines=[line.strip() for line in m.splitlines() if line.strip()]
dt=float(lines[1].split()[-1])
wave=np.array([[float(k) for k in q.split()]for q in lines[2:]])
sr={}
for n,p,v,ch,a in N:
 g=np.repeat(np.eye(4)[None],len(wave),axis=0);g[:,:3,3]=v
 for i,c in enumerate(ch,a):
  if c.endswith('position'):g[:,'XYZ'.index(c[0]),3]+=wave[:,i]
  else:
   rot=np.repeat(np.eye(4)[None],len(wave),axis=0);rot[:,:3,:3]=R.from_rotvec(np.eye(3)['XYZ'.index(c[0])][None,:]*np.radians(wave[:,i])[:,None]).as_matrix();g=g@rot
 sr[n]=g if p<0 else sr[N[p][0]]@g
seq=list(range(26,99))
i0=seq[0]
def spos(n,f):return sr[n][f,:3,3]
def norm(v):return v/max(1e-12,float(np.linalg.norm(v)))
fwd0=(spos('LeftToeBase',i0)-spos('LeftFoot',i0)+spos('RightToeBase',i0)-spos('RightFoot',i0))*.5
fwd0[1]=0
fwd=norm(fwd0); side=np.cross([0,1,0],fwd)
align=np.stack([side,[0,1,0],fwd])
def source_rot(name,frame):return align @ sr[name][frame,:3,:3] @ sr[name][i0,:3,:3].T @ align.T
view={n:align @ sr[n][i0,:3,3] for n in sr}

d=glb.read_bytes(); l=struct.unpack_from('<I',d,12)[0]
doc=json.loads(d[20:20+l]); bin=d[28+l:]
pos={}; bindq={}; scl={}; parent={}; order=[]
def tree(i,p):
 n=doc['nodes'][i]; k=n['name']; order.append(k)
 pos[k]=np.array(n.get('translation',[0,0,0]),dtype=float)
 bindq[k]=R.from_quat(n.get('rotation',[0,0,0,1])).as_matrix()
 scl[k]=np.diag(n.get('scale',[1,1,1]));parent[k]=p
 for j in n.get('children',[]):tree(j,k)
for i in doc['scenes'][0]['nodes']:tree(i,None)
def matrices():
 w={}
 for n in order:
  a=np.eye(4);a[:3,:3]=q[n]@scl[n];a[:3,3]=p[n]
  w[n]=w[parent[n]]@a if parent[n] else a
 return w
q=bindq.copy();p=pos.copy();G=matrices()
def accessor(i):
 a=doc['accessors'][i];v=doc['bufferViews'][a['bufferView']]
 shape={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
 dtype=np.dtype({5126:'<f4',5121:'u1',5123:'<u2',5125:'<u4'}[a['componentType']])
 return np.ndarray((a['count'],shape),dtype,bin,v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',dtype.itemsize*shape),dtype.itemsize)).copy()
skin=doc['skins'][0]
jn=[doc['nodes'][i]['name'] for i in skin['joints']]
ibm=accessor(skin['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1).copy()
def mesh(n):
 a=next(x for x in doc['nodes']if x['name']==n)
 prim=doc['meshes'][a['mesh']]['primitives'][0]
 po=accessor(prim['attributes']['POSITION'])
 return (np.column_stack([po,np.ones(len(po))]),accessor(prim['attributes']['JOINTS_0']),
         accessor(prim['attributes']['WEIGHTS_0']),accessor(prim['indices']).reshape(-1,3))
def verts(obj):
 po,ix,we,_=obj
 palette=np.array([G[n]for n in jn])@ibm
 return np.einsum('nkjl,nl,nk->nj',palette[ix],po,we)[:,:3]
boots=mesh('kg_boots')
bind_boot=verts(boots)
sole_mask=bind_boot[:,1]<.018
assert sole_mask.sum()>20
sole0=bind_boot[sole_mask]; sole_eval=[]
ids=['Left','Right']; legs=['l','r']
def gpos(n):return G[n][:3,3].copy()
def wor(n):return R.from_matrix(G[n][:3,:3]).as_matrix()
def set_rotation(n,r):
 global G
 q[n]=wor(parent[n]).T@r if parent[n] else r
 G=matrices()
def mdir(a,b):return norm(gpos(b)-gpos(a))
def turn(a,b):
 a=norm(a);b=norm(b);v=np.cross(a,b); s=np.linalg.norm(v); c=np.clip(a@b,-1,1)
 if s<1e-9:
  return np.eye(3) if c>0 else R.from_rotvec(norm(np.cross(a,[1,.02,.01]))*np.pi).as_matrix()
 return R.from_rotvec(v/s*np.arctan2(s,c)).as_matrix()
def aim(n,child,want):
 set_rotation(n,turn(mdir(n,child),want)@wor(n))
restg={n:wor(n)for n in order}
stance={s:gpos('foot_'+s)for s in legs}; hip0=gpos('pelvis')
source_leg=np.mean([np.linalg.norm(spos(i+'UpLeg',i0)-spos(i+'Leg',i0))+np.linalg.norm(spos(i+'Leg',i0)-spos(i+'Foot',i0))for i in ids])
game_leg=np.mean([np.linalg.norm(gpos('thigh_'+s)-gpos('calf_'+s))+np.linalg.norm(gpos('calf_'+s)-gpos('foot_'+s))for s in legs])
ratio=game_leg/source_leg
main={'pelvis':'Hips','spine_01':'Spine','spine_02':'Spine1','spine_03':'Spine1','neck_01':'Neck','head':'Head'}
M=['pelvis','spine_01','spine_02','spine_03','neck_01','head','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r']
# Feet are locked to the character's bind sole positions for this measured contact segment.
# Knee planes and upper-body rotation are taken from the real source, not keyframed by hand.
values={n:[] for n in M}; hips=[]; audit=[]
for frame in seq:
 q=bindq.copy();p=pos.copy();G=matrices()
 dlt=align@(spos('Hips',frame)-spos('Hips',i0))*ratio
 # Preserve the motion's lateral/forward hip travel, constrain vertical depth to a
 # proportional character-safe 86% of the captured travel for this different rig.
 dlt[1]*=.86
 p['pelvis']=np.linalg.solve(G[parent['pelvis']][:3,:3],hip0+dlt-G[parent['pelvis']][:3,3]); G=matrices()
 for n,src in main.items():
  set_rotation(n,source_rot(src,frame)@restg[n])
 for side, s in zip(ids,legs):
  u='thigh_'+s; k='calf_'+s; a='foot_'+s
  h0=gpos(u);k0=gpos(k);a0=gpos(a);target=stance[s]
  rr=np.linalg.norm(k0-h0);ss=np.linalg.norm(a0-k0); delta=target-h0
  rawdist=np.linalg.norm(delta);dist=np.clip(rawdist,abs(rr-ss)+.003,rr+ss-.002)
  d=norm(delta);x=(rr*rr-ss*ss+dist*dist)/(2*dist)
  v=align@(spos(side+'Leg',frame)-spos(side+'UpLeg',frame))
  pole=v-d*(v@d)
  if np.linalg.norm(pole)<1e-3:pole=np.array([0,0,1])-d*d[2]
  knee=h0+d*x+norm(pole)*np.sqrt(max(0,rr*rr-x*x))
  aim(u,k,knee-h0);aim(k,a,h0+d*dist-gpos(k));set_rotation(a,restg[a])
  for n,sn in [('upperarm_'+s,side+'Arm'),('lowerarm_'+s,side+'ForeArm'),('hand_'+s,side+'Hand')]:
   set_rotation(n,source_rot(sn,frame)@restg[n])
 drift=max(np.linalg.norm(gpos('foot_'+s)-stance[s])for s in legs)
 knee_angle=min(np.degrees(np.arccos(np.clip(mdir('calf_'+s,'thigh_'+s)@mdir('calf_'+s,'foot_'+s),-1,1)))for s in legs)
 boot=verts(boots);vs=boot[sole_mask]
 sole_eval.append((float(np.max(np.linalg.norm(vs-sole0,axis=1))),float(vs[:,1].min()),float(vs[:,1].max()),
   float(boot[:,1].min())))
 audit.append((int(frame),float(gpos('pelvis')[1]),float(drift),float(knee_angle)))
 for n in M:
  v=R.from_matrix(q[n]).as_quat()
  if values[n] and np.dot(values[n][-1],v)<0:v=-v
  values[n].append(v)
 hips.append(p['pelvis'])
def packed(rows,scale):return base64.b64encode(np.round(np.array(rows)*scale).clip(-32767,32767).astype('<i2').tobytes()).decode()
for i in [0,16,35,-1]:print(audit[i],file=sys.stderr)
print('maxdrift',max(r[2] for r in audit),'minKnee',min(r[3] for r in audit),'hipDrop',audit[0][1]-min(r[1] for r in audit),file=sys.stderr)
print('mesh sole vertices',len(sole0),'max displacement',max(z[0]for z in sole_eval),'ground span',min(z[1]for z in sole_eval),max(z[2]for z in sole_eval),'all boot min',min(z[3]for z in sole_eval),file=sys.stderr)
assert max(z[0]for z in sole_eval)<.012 and min(z[3]for z in sole_eval)>-.004
assert max(r[2] for r in audit)<.006 and min(r[3] for r in audit)>22 and audit[0][1]-min(r[1] for r in audit)>.12
out={'v':1,'id':'accad_male1_a5_sovalye','ad':'Gerçek mocap · Yerden alma (Kül Şövalyesi)','source':'Open Motion Project, ACCAD / The Ohio State University • Male1_A5_PickUpBox.bvh • CC BY 3.0','sn':round((len(seq)-1)*dt,6),'loop':False,'frames':len(seq),'t':[[k,4,packed(v,32767)]for k,v in values.items()]+[['pelvis',3,packed(hips,12000)]]}
# Sample exact packed/decoded runtime interpolation on the 120 Hz presentation clock.
from scipy.spatial.transform import Slerp
ts=np.linspace(0,out['sn'],out['frames']);new=np.linspace(0,out['sn'],4*(out['frames']-1)+1)
curve={};hipframes=None
for n,w,data in out['t']:
 raw=np.frombuffer(base64.b64decode(data),dtype='<i2').astype(float).reshape(-1,w)/(32767 if w==4 else 12000)
 if w==4:curve[n]=Slerp(ts,R.from_quat(raw))(new).as_matrix()
 else:hipframes=np.column_stack([np.interp(new,ts,raw[:,i])for i in range(w)])
checks=[]
for i in range(len(new)):
 q=bindq.copy();p=pos.copy();p['pelvis']=hipframes[i]
 for n,track in curve.items():q[n]=track[i]
 G=matrices();vs=verts(boots)[sole_mask];checks.append((float(np.max(np.linalg.norm(vs-sole0,axis=1))),float(vs[:,1].min())))
print('runtime interpolation',len(new),'frames, mesh sole drift / min Y',max(x[0]for x in checks),min(x[1]for x in checks),file=sys.stderr)
assert max(x[0]for x in checks)<.003 and min(x[1]for x in checks)>-.001
print(json.dumps(out,ensure_ascii=False,separators=(',',':')))

