#!/usr/bin/env python3
"""ACCAD Open Motion Project Male1 noncombat motions -> exact Knight GLB bridge packets.
Source data: https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
CC BY 3.0 https://creativecommons.org/licenses/by/3.0/; retargeted, trimmed and contact-corrected.
Usage: retarget.py Male1.zip sovalye.glb compact-index.json [all|town|report|clip-row-index|proof]
"""
import sys, json, zipfile, hashlib, base64, struct, math, re
from pathlib import Path
from io import BytesIO
import numpy as np
from scipy.spatial.transform import Rotation as R
from scipy.ndimage import gaussian_filter1d
ZPATH,GLB,INDEX=map(Path,sys.argv[1:4])
MODE=sys.argv[4] if len(sys.argv)>4 else 'all'
PRIMARY=[
('A3','Omuz ve kol gevşetme'),('A4','Çevreyi gözetleme'),('A7','Derin dinlenme çömelmesi'),
('A8','Çömelmeden sırt üstü yatış'),('A10','Yerden çömelmeye kalkış'),('A11','Yerde ileri sürünme'),
('A14','Duruştan sekmeye geçiş'),('A15','Sekerek durma'),
('B1','Duruştan ilk adımlar'),('B2','Yürüyüşü bitirme'),('B4','Geriye adım başlatma'),
('B5','Geri yürüyüşü durdurma'),('B6','Geriye yürüyüş'),('B7','Geri adımı dönüşle öne bağlama'),
('B9','Yürüyüşte 90 derece köşe'),('B15','Yürüyüşte yarım daire dönüş'),
('B16','Yürüyüşte açılı rota değişimi'),('B17','Yürüyüşte kısa sıçrama'),
('B18','Yürüyüşte uzun sıçrama'),('B19','Adımla kutuya eğilme'),
('B20','Kutuyla yürüme'),('B21','Kutuyu bırakıp ilerleme'),('B22','Yanal yürüme'),
('B24','Adımdan çömelmeye geçiş'),('B25','Çömelmeden adıma geçiş'),
('C06','Geri koşuya kalkış'),('C08','Geri koşudan duruş'),
('C19','Koşudan kısa sıçramaya ve adıma'),('C20','Koşudan yüksek sıçramaya ve adıma'),
('C26','Koşudan çömelmeye geçiş'),('C27','Çömelmeden koşuya geçiş')
]
RESERVE=[('C01','Duruştan koşuya ivmelenme'),('A6','Yerdeki kutuyu kaldırma'),('A13','Kesintisiz sekerek ilerleme'),
 ('B8','Geri yürüyüşte durup öne geçme'),('B26','Yürüyüşten sekmeye geçiş'),('B27','Sekmeden yürüme'),
 ('C04','Koşudan yürüyüşe geçiş'),('C05','Yürüyüşten koşuya geçiş'),('C07','Geriye koşu'),
 ('C10','Geri koşuda durup öne koşma'),('C22','Kutuyla koşu'),('C23','Kutuyu bırakıp koşma')
]
CASES=RESERVE if MODE=='reserve' else PRIMARY+RESERVE
catalog={x['id']:x for x in json.loads(INDEX.read_text())['motions']}
z=zipfile.ZipFile(ZPATH)
files={re.match(r'Male1_([ABC]\d+)_',s)[1]:s for s in z.namelist() if re.match(r'Male1_([ABC]\d+)_',s)}
def norm(v):return v/max(1e-12,np.linalg.norm(v))
def arc(a,b):
 a,b=norm(a),norm(b);x=np.cross(a,b);d=np.clip(a@b,-1,1)
 if np.linalg.norm(x)<1e-8 and d<0:x=np.cross(a,[1,.02,.03])
 return R.from_rotvec(norm(x)*np.arctan2(np.linalg.norm(np.cross(a,b)),d)).as_matrix()
def frame(right,up):
 y=norm(up);x=norm(right-y*(right@y));return np.column_stack((x,y,np.cross(x,y)))
def bvh(raw):
 text=raw.decode('ascii'); hier,mot=text.split('MOTION',1);nodes=[];stack=[];cursor=0;name=''
 for q in map(str.split,hier.splitlines()):
  if not q:continue
  if q[0] in ('ROOT','JOINT','End'):name=q[1] if q[0]!='End' else nodes[stack[-1]][0]+'End'
  if q[0]=='{':nodes.append([name,stack[-1] if stack else -1,None,[],0]);stack.append(len(nodes)-1)
  if q[0]=='}':stack.pop()
  if q[0]=='OFFSET':nodes[stack[-1]][2]=np.asarray(q[1:],float)
  if q[0]=='CHANNELS':n=nodes[stack[-1]];n[3]=q[2:];n[4]=cursor;cursor+=int(q[1])
 lines=mot.strip().splitlines();v=np.array([np.fromstring(l,sep=' ') for l in lines[2:]])
 assert v.shape==(int(lines[0].split()[-1]),cursor)
 dt=float(lines[1].split()[-1]);M=[]
 for name,par,off,ch,i in nodes:
  a=np.tile(np.eye(4),(len(v),1,1));a[:,:3,3]=off
  for c,x in zip(ch,v[:,i:].T):
   k='XYZ'.index(c[0])
   if c.endswith('position'):a[:,k,3]+=x
   else:
    r=np.tile(np.eye(4),(len(v),1,1));r[:,:3,:3]=R.from_rotvec(np.radians(x)[:,None]*np.eye(3)[k]).as_matrix()
    a=a@r
  M.append(a if par<0 else M[par]@a)
 return {k[0]:m for k,m in zip(nodes,M)},dt
def align(raw):
 legs=['Left','Right']
 s=np.median(raw['LeftUpLeg'][:7,:3,3]-raw['RightUpLeg'][:7,:3,3],axis=0);s[1]=0;s=norm(s)
 y=np.array([0,1,0]);f=np.cross(s,y)
 # Handedness must agree with ankle/toe orientation in the recording.
 if (sum(np.median(raw[t+'ToeBase'][:7,:3,3]-raw[t+'Foot'][:7,:3,3],axis=0) for t in legs)@f)<0:
  f=-f;s=-s
 A=np.stack([s,y,f])
 return {n:(m[:,:3,3]@A.T,A@m[:,:3,:3]@A.T) for n,m in raw.items()}
d=GLB.read_bytes();L=struct.unpack_from('<I',d,12)[0];doc=json.loads(d[20:20+L]);binary=d[28+L:]
pos={};local={};sc={};parent={};order=[]
def tree(i,par):
 n=doc['nodes'][i];k=n['name'];order.append(k);parent[k]=par
 pos[k]=np.array(n.get('translation',[0,0,0]));local[k]=R.from_quat(n.get('rotation',[0,0,0,1])).as_matrix();sc[k]=np.diag(n.get('scale',[1,1,1]))
 for j in n.get('children',[]):tree(j,k)
for i in doc['scenes'][0]['nodes']:tree(i,None)
def matrix(q,p):
 out={}
 for n in order:
  a=np.eye(4);a[:3,:3]=q[n]@sc[n];a[:3,3]=p[n]
  out[n]=out[parent[n]]@a if parent[n] else a
 return out
G0=matrix(local,pos)
def mw(n):return G0[n][:3,:3]
def pw(n):return G0[n][:3,3]
def acc(i):
 a=doc['accessors'][i];v=doc['bufferViews'][a['bufferView']]
 width={'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16,'SCALAR':1}[a['type']]
 dt=np.dtype({5126:'<f4',5123:'<u2',5121:'u1',5125:'<u4'}[a['componentType']])
 return np.ndarray((a['count'],width),dt,binary,v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',dt.itemsize*width),dt.itemsize)).copy()
sk=doc['skins'][0];jn=[doc['nodes'][i]['name']for i in sk['joints']];ib=acc(sk['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
def mesh(k):
 n=next(n for n in doc['nodes'] if n['name']==k);p=doc['meshes'][n['mesh']]['primitives'][0];a=p['attributes']
 x=acc(a['POSITION']); return np.c_[x,np.ones(len(x))],acc(a['JOINTS_0']),acc(a['WEIGHTS_0']),acc(p['indices']).ravel().reshape(-1,3)
def skin(x,world):
 v,j,w,_=x;return np.einsum('nkil,nl,nk->ni',(np.array([world[n]for n in jn])@ib)[j],v,w)[:,:3]
boot=mesh('kg_boots')
starter=mesh('kg_start_boots')
boot0=np.concatenate([skin(boot,G0),skin(starter,G0)])
sole={}
for k,sign in [('l',1),('r',-1)]:
 xf=boot0[(boot0[:,0]*sign>0)&(boot0[:,1]<.024)]
 sole[k]=(np.c_[xf,np.ones(len(xf))]@np.linalg.inv(G0['foot_'+k]).T)[:,:3]
base=align(bvh(z.read(files['A1']))[0])
baseFloor=min(base[k+'ToeBaseEnd'][0][:20,1].min() for k in ('Left','Right'))
srcleg=np.mean([sum(np.linalg.norm(base[s+a][0][0]-base[s+b][0][0])for a,b in [('UpLeg','Leg'),('Leg','Foot')])for s in ('Left','Right')])
leglen=np.mean([sum(np.linalg.norm(pw(a+'_'+s)-pw(b+'_'+s))for a,b in [('thigh','calf'),('calf','foot')])for s in 'lr'])
scale=leglen/srcleg
torso={'pelvis':'Hips','spine_01':'ToSpine','spine_02':'Spine','spine_03':'Spine1','neck_01':'Neck','head':'Head',
 'clavicle_l':'LeftShoulder','clavicle_r':'RightShoulder','hand_l':'LeftHand','hand_r':'RightHand'}
sides=[('Left','l'),('Right','r')]
tracks=list(torso)+[n+'_'+k for _,k in sides for n in ['upperarm','lowerarm','thigh','calf','foot','ball']]
assert len(tracks)==22 and all(n in order for n in tracks)
def pack(xs,s):
 a=np.rint(np.asarray(xs)*s)
 if not np.isfinite(a).all() or np.max(np.abs(a))>32767:raise ValueError('packed pose outside range')
 return base64.b64encode(a.astype('<i2').tobytes()).decode()
def trim(a,code):
 if code=='A4':
  # A complete turn-and-return movement, not the second head scan in the same take.
  return 14,200
 root=a['Hips'][0];moving=np.linalg.norm(np.gradient(root,axis=0),axis=1)
 torso=np.linalg.norm(np.gradient(a['Head'][0],axis=0),axis=1)
 hand=np.maximum(*[np.linalg.norm(np.gradient(a[k+'Hand'][0],axis=0),axis=1) for k in ('Left','Right')])
 s=gaussian_filter1d(np.maximum.reduce([moving,torso,hand]),2)
 good=np.flatnonzero(s>max(.75,np.percentile(s,88)*.24))
 if len(good)==0:raise ValueError('stationary')
 i,j=max(0,int(good[0])-7),min(len(s)-1,int(good[-1])+9)
 # Trim unbounded approach/recovery sections around the most distinctive phase only.
 if j-i>220:
  h=int(np.argmax(gaussian_filter1d(s,12)));i=max(i,h-105);j=min(j,max(i+150,h+95))
 return i,j
def renderclip(code,title,collect=False):
 name=files[code];catalogid=name[:-4];assert catalogid in catalog
 raw=z.read(name);src,dt=bvh(raw);A=align(src);start,stop=trim(A,code)
 if stop-start<19:raise ValueError('short motion')
 step=1 if stop-start<=239 else 2
 ix=np.unique(np.rint(np.linspace(start,stop,math.ceil((stop-start)/step)+1)).astype(int))
 N=len(ix);pose={n:x[ix].copy()for n,(x,r)in A.items()};rot={n:r[ix].copy()for n,(x,r)in A.items()}
 origin=(pose['Hips'].max(axis=0)+pose['Hips'].min(axis=0))*.5
 srcFloor=min(pose[s+'ToeBaseEnd'][:,1].min()for s,_ in sides)
 # Force small numeric baseline error out of the real source floor, not generic feet-on-floor.
 rawH=(pose['Hips']-origin)*scale;rawH[:,1]=(pose['Hips'][:,1]-(baseFloor+np.median(base['Hips'][0][:25,1]-baseFloor)))*scale+pw('pelvis')[1]
 rawH[:,1]+=(baseFloor-srcFloor)*scale
 rawH[:,1]=np.maximum(rawH[:,1],.18)
 feet={};touch={};footQ={};footLow={}
 for side,k in sides:
  s=pose[side+'Foot'];toe=pose[side+'ToeBase'];end=pose[side+'ToeBaseEnd']
  # Measured floor-relative ankle/roll. Smooth only the contact confidence, not the source roll.
  delta=np.maximum(0,np.minimum(toe[:,1],end[:,1])-srcFloor)*scale
  anatomical=np.maximum(0,(s[:,1]-srcFloor)*scale)
  touch[k]=(delta<.036)&(anatomical<.20)
  feet[k]=(s-origin)*scale;feet[k][:,1]=anatomical
  # Target width correction reflects the different Knight hip and boot proportions.
  ref=base[side+'Foot'][0][:25,:]-base['Hips'][0][:25,:]
  feet[k][:,0]+=(pw('foot_'+k)[0]-pw('pelvis')[0]-np.median(ref[:,0])*scale)*.58
  neutral=pw('ball_'+k)-pw('foot_'+k)
  footQ[k]=np.array([arc(neutral,b-a)@mw('foot_'+k)for a,b in zip(s,toe)])
  ymin=(footQ[k]@sole[k].T)[:,1,:].min(axis=1);footLow[k]=ymin
  proximity=np.clip((.06-delta)/.04,0,1)*np.clip((.25-anatomical)/.10,0,1)
  weights=gaussian_filter1d(proximity,.68)
  feet[k][:,1]=np.maximum(feet[k][:,1]*(1-weights)+(-ymin+.006+delta*.15)*weights,-ymin+.004)
 qseries={n:[]for n in tracks};pseries=[];roots=[];
 course=rawH[:,[0,2]]
 travel=np.max(np.linalg.norm(course,axis=1))
 visible=course-gaussian_filter1d(course,8/step,axis=0,mode='nearest')
 visible*=np.minimum(1,.28/np.maximum(1e-9,np.linalg.norm(visible,axis=1)))[:,None]
 envelope=np.max(np.linalg.norm(visible,axis=1))
 poses=[];floorErr=[];actualFloor=[];ratios=[];armBend=[];legBend=[];toeErr=[]
 torsoState=[]
 for f in range(N):
  q,p=dict(local),dict(pos)
  srcX=pose['LeftArm'][f]-pose['RightArm'][f]
  hv=pose['LeftUpLeg'][f]-pose['RightUpLeg'][f]
  refX=pw('upperarm_l')-pw('upperarm_r')
  refHip=pw('thigh_l')-pw('thigh_r')
  def drive(n,a,b,u,v,right=srcX,r0=refX):
   return frame(right,pose[b][f]-pose[a][f])@frame(r0,pw(v)-pw(u)).T@mw(n)
  body={
   'pelvis':drive('pelvis','Hips','ToSpine','pelvis','spine_01',hv,refHip),
   'spine_01':drive('spine_01','ToSpine','Spine','spine_01','spine_02'),
   'spine_02':drive('spine_02','Spine','Spine1','spine_02','spine_03'),
   'spine_03':drive('spine_03','Spine1','Neck','spine_03','neck_01'),
   'neck_01':drive('neck_01','Neck','Head','neck_01','head'),
  }
  body['head']=body['neck_01']@mw('neck_01').T@mw('head')
  if code=='A4':
   body['head']=rot['Head'][f]@rot['Head'][0].T@mw('head')
  # Skeleton local conventions are read from actual GLB, never guessed from BVH channels.
  G={}
  for n in order:
   par=G[parent[n]] if parent[n] else np.eye(4)
   pp=p[n]
   if n=='Root':
    pp=p[n]=pos[n].copy();pp[[0,2]]+=.5*rawH[f,[0,2]]
   if n=='pelvis':
    hip=rawH[f].copy();lim=np.linalg.norm(pos['calf_l'])+np.linalg.norm(pos['foot_l'])-.009
    # Continuous vertical projection keeps every sourced support target anatomically reachable.
    for side,k in sides:
     off=body['pelvis']@pos['thigh_'+k];df=hip+off-feet[k][f];xz=df[[0,2]]@df[[0,2]]
     hi=feet[k][f,1]-off[1]+math.sqrt(max(.05,lim*lim-xz))
     hip[1]=min(hip[1],hi)
    pp=p[n]=np.linalg.solve(par[:3,:3],hip-par[:3,3])
   if n in body:q[n]=par[:3,:3].T@body[n]
   a=np.eye(4);a[:3,:3]=q[n]@sc[n];a[:3,3]=pp
   G[n]=par@a
  def get(n):return G[n][:3,3]
  def assign(n,M):
   q[n]=G[parent[n]][:3,:3].T@M
  # Solve two fixed-length legs to actual local contact targets, then recompute hierarchy.
  for side,k in sides:
   u,v,w,ball=map(lambda x:x+'_'+k,('thigh','calf','foot','ball'))
   H=get(u);target=feet[k][f];delta=target-H;D=np.linalg.norm(delta);a=np.linalg.norm(pos[v]);b=np.linalg.norm(pos[w]);axis=norm(delta);d=np.clip(D,abs(a-b)+.015,a+b-.004)
   ratios.append(abs(D-d));pole=pose[side+'Leg'][f]-pose[side+'UpLeg'][f];pole-=axis*(axis@pole)
   if np.linalg.norm(pole)<1.e-4:pole=np.cross(axis,[1,0,0])
   c=(a*a-b*b+d*d)/(2*d);bend=np.sqrt(max(0,a*a-c*c))
   knee=axis*c+norm(pole)*bend
   src=body['pelvis']@mw('pelvis').T@mw(u)
   sw=arc(src@pos[v],knee)@src;assign(u,sw)
   kw=body['pelvis']@mw('pelvis').T@mw(v)
   kw=arc(kw@pos[w],axis*d-knee)@kw;q[v]=sw.T@kw
   q[w]=kw.T@footQ[k][f]
   legBend.append(np.degrees(np.arccos(np.clip(norm(knee)@norm(axis*d-knee),-1,1))))
  G=matrix(q,p)
  for side,k in sides:
   ua,la,h=map(lambda x:x+'_'+k,('upperarm','lowerarm','hand'))
   first=pose[side+'ForeArm'][f]-pose[side+'Arm'][f];last=pose[side+'Hand'][f]-pose[side+'ForeArm'][f]
   armBend.append(np.degrees(np.arccos(np.clip(norm(first)@norm(last),-1,1))))
   m=body['spine_03']@mw('spine_03').T@mw(ua);uw=arc(m@pos[la],first)@m;assign(ua,uw)
   m=body['spine_03']@mw('spine_03').T@mw(la);lw=arc(m@pos[h],last)@m;q[la]=uw.T@lw
   q[h]=local[h]
  G=matrix(q,p)
  posture=G['head'][:3,3]-get('pelvis')
  torsoState.append([float(posture[1]),float(np.degrees(np.arccos(np.clip(norm(posture)[1],-1,1))))])
  for side,k in sides:
   hit=(sole[k]@G['foot_'+k][:3,:3].T+get('foot_'+k))[:,1].min()
   floorErr.append(hit);toeErr.append(float(np.linalg.norm(get('foot_'+k)-feet[k][f])))
  actualFloor.append(min(skin(boot,G)[:,1].min(),skin(starter,G)[:,1].min()))
  if collect:poses.append((G,p))
  for n in tracks:
   x=R.from_matrix(q[n]).as_quat()
   if qseries[n] and qseries[n][-1]@x<0:x=-x
   qseries[n].append(x)
  if MODE=='town':
   # Fixed-camera training treadmill. Translation subtracts only net travel; same
   # real limb poses/tempo are retained. Root relative sway stays within 28 cm.
   change=visible[f]-course[f];offset=np.array([change[0],0,change[1]])*.5
   newRoot=p['Root']+offset
   newPelvis=p['pelvis']+np.linalg.solve(G[parent['pelvis']][:3,:3],offset)
   pseries.append(newPelvis);roots.append(newRoot)
  else:
   pseries.append(p['pelvis']);roots.append(p['Root'])
 angles={n:float(np.degrees(2*np.arccos(np.clip(np.min(np.abs(np.einsum('ij,ij->i',v[1:],v[:-1]))),0,1))))for n,v in qseries.items()}
 maxstep=max(angles,key=angles.get)
 drift=[]
 for side,k in sides:
  m=touch[k][:-1]&touch[k][1:]
  if np.any(m):drift.extend(np.linalg.norm(np.diff(feet[k],axis=0)[m][:,[0,2]],axis=1))
 metrics=dict(maxJointStep=round(angles[maxstep],3),joint=maxstep,minSoleY=round(float(min(floorErr)),4),minSkinnedBootY=round(float(min(actualFloor)),4),
              maxAnkleError=round(float(max(toeErr)),4),maxReachCorrection=round(float(max(ratios)),4),
              maxTorsoLean=round(max(x[1]for x in torsoState),2),minHeadAbovePelvis=round(min(x[0]for x in torsoState),3),
              maxKneeFlex=round(float(max(legBend)),2),maxElbowFlex=round(float(max(armBend)),2),
              p95ContactStep=round(float(np.percentile(drift,95)) if drift else 0,4), plantedSamples=len(drift))
 status=min(x[0]for x in torsoState)>.15 and max(x[1]for x in torsoState)<76 and angles[maxstep]<=46 and min(floorErr)>-.012 and min(actualFloor)>-.018 and max(toeErr)<.035 and max(legBend)<156 and max(armBend)<161
 kemik=tracks+['Root']
 source={'kind':'retargeted-mocap','clip':catalogid,'original':name,'reference':catalogid,'institution':'ACCAD / The Ohio State University Open Motion Project',
  'url':'https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data','license':'CC-BY-3.0','licenseUrl':'https://creativecommons.org/licenses/by/3.0/',
  'sourceSha256':hashlib.sha256(raw).hexdigest(),'frames':[start,stop],'sourceFps':round(1/dt,4),'retargetRigSha256':hashlib.sha256(d).hexdigest(),
  'credit':'ACCAD / The Ohio State University · '+name+' · CC BY 3.0 · adapted to Kül Mahzeni Knight; trimmed, contact-corrected and resampled',
  'stage':'training','activeGame':False,'qa':metrics,
  'pathMode':'town-in-place' if MODE=='town' else 'source-travel',
  'captureExcursionM':round(float(travel),4),'townExcursionM':round(float(envelope),4),
  'qaCoordinateSpace':'world-travel retarget; XYZ treadmill applied afterward for Town'}
 if not status:raise ValueError(json.dumps(metrics))
 t=[[0,3,pack(pseries,12000)],[len(tracks),3,pack(roots,12000)]]+[[i,4,pack(qseries[n],32767)]for i,n in enumerate(tracks)]
 return {'id':'accad419_'+code.lower(),'name':title,'kemik':kemik,'clip':{'ad':title,'n':N,'sn':round((stop-start)*dt,6),'loop':False,'t':t},'source':source},poses
bank=[];fail={}
for code,title in (CASES if MODE!='proof' else []):
 try:
  result,_=renderclip(code,title);bank.append(result)
  if len(bank)==26 and MODE!='reserve':break
 except ValueError as e:fail[code]=str(e)
if MODE in ('report','reserve'):
 for q in bank:print(q['id'],q['clip']['n'],q['source']['qa'])
 print('accepted',len(bank),'rejected',fail)
elif MODE in ('all','town'):print(json.dumps({'accad419':bank},ensure_ascii=False,separators=(',',':')))
elif MODE.isdigit():print(json.dumps({'accad419':bank[int(MODE):int(MODE)+1]},ensure_ascii=False,separators=(',',':')))

if MODE=='proof':
 from PIL import Image, ImageDraw
 # Geometry proof, not the live game renderer. Starter armor, gloves and boots.
 parts=[('kg_base',(101,105,124)),('kg_start_armor',(120,119,132)),('kg_helm',(144,123,97)),
        ('kg_start_boots',(72,67,80)),('kg_start_gloves',(79,71,82)),('kg_belt',(160,108,58))]
 geo=[(mesh(n),c)for n,c in parts]
 rows=['A3','A7','B9','B18','B22','C20']
 W,H=660,126; img=Image.new('RGB',(W,len(rows)*H),(18,19,24));dr=ImageDraw.Draw(img)
 cam=norm(np.array([.88,.28,1.6]));cx=norm(np.cross([0,1,0],cam));cy=np.cross(cam,cx);light=norm(np.array([-.3,.78,.69]))
 for row,k in enumerate(rows):
  item,seq=renderclip(k,dict(CASES)[k],collect=True)
  dr.text((6,row*H+6),k+' | '+item['source']['original'].split('_',2)[-1][:-4],fill=(235,196,130))
  for j,phase in enumerate([.09,.29,.47,.66,.88]):
   G,p=seq[min(len(seq)-1,round(phase*(len(seq)-1)))]
   center=G['pelvis'][:3,3].copy();center[1]=1.
   tris=[]
   for M,col in geo:
    v=skin(M,G)-center;ix=M[-1];p2=np.stack([v@cx,-v@cy],axis=1)*48+[68+j*130,row*H+74]
    N=np.cross(v[ix[:,1]]-v[ix[:,0]],v[ix[:,2]]-v[ix[:,0]])
    nn=np.linalg.norm(N,axis=1);lighting=np.clip(.52+.44*(N@light/np.maximum(nn,1e-8)),.2,1)
    for ti,(a,b,c) in enumerate(ix):
     pts=p2[[a,b,c]];d=(v[a]+v[b]+v[c])@cam
     if nn[ti]>1.e-8:tris.append((d,pts,tuple(int(q*lighting[ti]) for q in col)))
   dr.line((29+j*130,row*H+115,108+j*130,row*H+115),fill=(78,69,49))
   for d,p2,c in sorted(tris,key=lambda x:x[0]):dr.polygon([tuple(x)for x in p2],fill=c)
 buf=BytesIO();img.save(buf,format='JPEG',quality=79,optimize=True);print(base64.b64encode(buf.getvalue()).decode())
