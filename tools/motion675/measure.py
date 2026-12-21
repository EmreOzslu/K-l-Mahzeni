import cv2,numpy as np, json,os,hashlib,subprocess,concurrent.futures as cf
from pathlib import Path
cv2.setNumThreads(1)
def job(row):
 f,k=row
 cap=cv2.VideoCapture(str(f));fps=cap.get(5); out=[];samples=[];prev=None;sha=hashlib.sha256()
 while True:
  ok,x=cap.read()
  if not ok:break
  t=round(cap.get(0),2);h,w=x.shape[:2];s=cv2.resize(x,(160,90),interpolation=cv2.INTER_AREA);sha.update(s.tobytes())
  g=cv2.cvtColor(s,cv2.COLOR_BGR2GRAY);c=g[22:68,40:120]
  if prev is None:prev=g
  d=cv2.absdiff(g,prev)
  out.append([t,round(float(d.mean()),3),round(float(d[22:68,40:120].mean()),3),round(float((c>215).mean()),5)])
  prev=g
  if (len(out)-1)%max(1,round(fps/3))==0 and len(samples)<120:samples.append(s)
 cap.release()
 if not out:return
 Path('frames/'+k+'.json').write_text(json.dumps(out))
 frames=[samples[i] for i in np.linspace(0,len(samples)-1,6).astype(int)]
 cv2.imwrite('panels/'+k+'.jpg',np.hstack(frames))
 x=np.array(out);t=x[:,0]; dur=float(t[-1]+1000/fps);audio=None
 if k.startswith('P'):
  z=subprocess.run(['ffmpeg','-loglevel','error','-i',str(f),'-vn','-f','f32le','-ac','1','-ar','8000','-'],capture_output=True)
  a=np.frombuffer(z.stdout,dtype=np.float32);n=len(a)//160
  if n:audio=round(float(np.argmax(np.mean(a[:160*n].reshape(-1,160)**2,axis=1))*20))
 return [k,str(f),len(out),w,h,round(fps,3),round(dur,1),int(np.argmax(x[:,2])),round(np.max(x[:,2]),3),round(100*np.max(x[:,3]),2),int((x[1:,1]==0).sum()),audio,sha.hexdigest()]
if __name__=='__main__':
 import sys,csv
 Path('frames').mkdir(exist_ok=True)
 Path('panels').mkdir(exist_ok=True)
 rows=[(Path(r['file']),r['id']) for r in csv.DictReader(open(sys.argv[1]))]
 with cf.ProcessPoolExecutor(3) as pool,open('measure.jsonl','w') as out:
  for v in pool.map(job,rows):
   if v:print(json.dumps(v),file=out,flush=True)
