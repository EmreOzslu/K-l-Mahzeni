import json,cv2,sys,numpy as np
rows=[json.loads(x) for x in open('measure.jsonl')]
for val in sys.argv[1:]:
 key,x=val.split(':');start=int(x);name=next(v[1] for v in rows if v[0]==key)
 c=cv2.VideoCapture(name);out=[]
 for n in range(start+16):
  ok,im=c.read()
  if not ok:break
  if n>=start:
   h,w=im.shape[:2];a=int(h*.28)
   im=cv2.resize(im[h//2-a:h//2+a,w//2-a:w//2+a],(140,140))
   im=cv2.convertScaleAbs(im,alpha=1.55)
   cv2.putText(im,str(n),(3,14),0,.43,(255,255,255),1)
   out.append(im)
 c.release()
 if len(out)==16:cv2.imwrite('/tmp/'+key+'.jpg',np.vstack([np.hstack(out[i:i+4]) for i in range(0,16,4)]))
