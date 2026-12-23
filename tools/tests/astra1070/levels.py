"""Integrated loudness of the actual 736 layer sums, including the 0.5 master."""
import subprocess as sp,re
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[3]/'assets/muzik'
def decode(f):
    return np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-i',str(root/(f+'.mp3')),'-ss','0.5','-ac','2','-ar','48000','-f','f32le','-']),'<f4')
def lufs(x):
    log=sp.run(['ffmpeg','-nostats','-f','f32le','-ac','2','-ar','48000','-i','-','-af','ebur128','-f','null','-'],input=x.astype('<f4').tobytes(),stderr=sp.PIPE,check=True).stderr.decode()
    return float(re.findall(r'I:\s+(-?[0-9.]+) LUFS',log)[-1])
for k in 'mahzen buz bahce kor bosluk vorh muhafiz lord eski'.split():
    names=['kat603_'+str(i) for i in range(3)] if k=='mahzen' else ['p736_'+k] if k in ('vorh','muhafiz','lord') else ['kat603_3'] if k=='eski' else ['d736_'+k+'_'+str(i) for i in range(3)]
    a=list(map(decode,names))
    x=np.array([b[:min(map(len,a))] for b in a])
    result=[]
    for m,t in (zip([[1.35,0,0],[1,1,0],[.8,1,1]],[-32,-31.5,-30]) if len(a)>1 else [([1.15],-29.5)]):
        mix=np.dot(m,x)*.5
        before=lufs(mix)
        after=lufs(mix*10**(np.clip(t-before,-3,3)/20))
        result.append((before,after))
        assert abs(after-t)<.6
    print(k,result,flush=True)
