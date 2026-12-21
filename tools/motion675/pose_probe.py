"""Offline research. Run from the measurement folder with licensed model files."""
import mediapipe as mp,cv2,json,numpy as np,torch,os
from pathlib import Path
from vp import TemporalModel
from smplx import SMPLX
torch.set_num_threads(2)
model=TemporalModel(17,2,17,[3,3,3,3,3],channels=1024)
if os.getenv('VP3D'):
 weights=torch.load('vpwt',map_location='cpu',weights_only=True)
 model.load_state_dict(weights['model_pos'])
model.eval()
v=mp.tasks.vision
options=v.PoseLandmarkerOptions(base_options=mp.tasks.BaseOptions(model_asset_path='mp.task'),min_pose_detection_confidence=.45)
rows=[json.loads(x) for x in open('measure.jsonl')]
with v.PoseLandmarker.create_from_options(options) as detector:
 for k,path,*_ in rows:
  if k not in ['P019','P013','P024','P028','D011','D014','D018','D009']:continue
  cap=cv2.VideoCapture(path);run=[];best=[];n=det=0
  while n<90:
   ok,fr=cap.read()
   if not ok:break
   n+=1;h,w=fr.shape[:2];sz=int(h*.33)
   roi=cv2.resize(fr[h//2-sz:h//2+sz,w//2-sz:w//2+sz],(384,384))
   result=detector.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(roi,cv2.COLOR_BGR2RGB)))
   if not result.pose_landmarks:run=[];continue
   det+=1
   pts=[result.pose_landmarks[0][j] for j in (0,2,5,7,8,11,12,13,14,15,16,23,24,25,26,27,28)]
   if min(p.visibility for p in pts[5:])<.65:run=[];continue
   run.append([[p.x*2-1,p.y*2-1] for p in pts])
   if len(run)>len(best):best=run[:]
  cap.release()
  print(k,n,det,len(best),flush=True)
  if len(best)>=20 and os.getenv('VP3D'):
   x=np.pad(np.float32(best),((121,121),(0,0),(0,0)),mode='edge')
   with torch.no_grad():y=model(torch.from_numpy(x[None]))
   print('3D candidate only',y.shape,torch.isfinite(y).all().item())
print('SMPL-X weights supplied',bool(os.getenv('SMPLX_MODEL')))
