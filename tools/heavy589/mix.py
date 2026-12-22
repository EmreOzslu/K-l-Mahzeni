#!/usr/bin/env python3
"""Ashbelow heavy hits. Edited/mixed CC0 public preview recordings; no synth impacts."""
from pathlib import Path
from functools import lru_cache
import argparse,json,re,subprocess,wave,math,hashlib
import numpy as np
from scipy import signal,ndimage
SR=48000
# id, palette, near transient anchors (seconds), bands and relative gains.
EVENTS={
 'd03':('bone_snap', [('snap',[.40,.40,.40],1.,105,7500),('tear',[3.69,5.93,9.26],.46,170,5000),('stone',[.47,2.67,4.56],.22,65,510)]),
 'd04':('heavy_crush',[('stone',[.47,2.67,4.56],.92,53,2900),('snap',[.40],.64,165,7000),('tear',[20.42,26.03,27.39],.63,125,5100),('door',[1.05],.30,52,830)]),
 'd05':('splintered_stone',[('stone',[.47,4.56,6.79],.98,49,4500),('rubble',[.15,.67,1.48],.63,135,6000)]),
 'd06':('plate_contact',[('steel',[.08,2.54,4.78],1.,145,6800),('stone',[8.66,2.67,6.79],.47,58,1000)]),
 'd08':('ground_break',[('stone',[6.79,4.56,8.66],.97,47,3000),('rubble',[.15,.67,.15],.68,160,6200),('door',[1.05],.38,52,1100)]),
 'd09':('mass_impact',[('stone',[8.66,.47,6.79],.94,49,4200),('rubble',[.15,.67,.15],.66,105,5800),('boss',[.02],.25,63,470)]),
 'e01':('knight_finisher',[('steel',[.08,2.96,3.34,5.53,10.83],.87,135,7000),('stone',[.47,2.67,4.56,6.79,8.66],.72,54,1100),('tear',[3.69,5.93,9.26,25.36,26.03],.27,145,5100)]),
 'e02':('breached_plate',[('steel',[3.34,4.78,8.1,10.83,13.15],1.,116,6800),('door',[1.05],.66,53,920),('rubble',[.67,.15,.15,.67,.15],.36,220,6400)]),
 'e03':('bone_crush',[('snap',[.40],1.,110,6800),('stone',[8.66,.47,4.56,6.79,2.67],.84,54,2100),('tear',[20.42,27.39,5.93,31.71,1.92],.67,110,5200)]),
 'e04':('execution_crush',[('stone',[4.56,6.79,8.66,.47,2.67],1.,56,2900),('tear',[20.42,27.39,5.93,26.03,31.71],.74,120,6100),('snap',[.40],.58,135,6400)]),
 'e05':('masonry_collapse',[('rubble',[.15,.15,.67,.15,.67],.96,90,7000),('stone',[.47,2.67,4.56,6.79,8.66],.81,47,2900),('steel',[2.96,4.78,8.1,10.83,13.15],.23,460,4700)]),
 'e06':('boss_quake',[('stone',[6.79,8.66,4.56,.47,2.67],.86,46,3300),('door',[1.05],.48,47,1450),('boss',[.02],.53,57,1800),('rubble',[.15,.67,.15,.67,.15],.48,185,5500)]),
 'e07':('shield_shatter',[('steel',[5.53,8.10,.08,13.15,15.26],1.,152,7500),('door',[1.05],.58,55,1390),('rubble',[.67,.15,.67,.15,.67],.40,340,6100)]),
}
def ff(args,**kw):return subprocess.run(['ffmpeg','-hide_banner','-loglevel','error',*map(str,args)],check=True,**kw)
def eq(x,lo,hi):
 return signal.sosfilt(signal.butter(2,[lo,hi],btype='bandpass',fs=SR,output='sos'),x)
@lru_cache(None)
def get(root,name):
 return np.frombuffer(ff(['-i',root/(name+'.mp3'),'-f','f32le','-ar',SR,'-ac',1,'-'],stdout=subprocess.PIPE).stdout,'<f4').astype(float)
def align(x,peak):
 # Detect the first strong onset in the 120 ms preceding the documented transient.
 lo=max(0,round((peak-.12)*SR)); hi=min(len(x),round((peak+.016)*SR)); y=x[lo:hi]
 if not len(y):return lo
 p=np.sqrt(np.maximum(0,ndimage.uniform_filter1d(y*y,160))); ring=np.where(p>.11*np.max(p))[0]
 return max(0,lo+(ring[0] if len(ring) else 0)-round(.009*SR))
def rms(x):return float(np.sqrt(np.mean(x*x)))
def layer(root,spec,i,j,n,aid):
 name,spots,gain,lo,hi=spec; array=get(root,name); p=align(array,spots[i%len(spots)])
 # Different source events are the primary variation. Modest pitches set size.
 # No synthesized transient: the attack and all body layers derive from the recordings.
 variants=[.978,.894,1.043,.917,1.017]
 speed=variants[i%5]*(.94 if name in ('stone','door') else 1.)
 wave=array[p:min(len(array),p+round((n/SR+.07)*SR/speed))]
 if len(wave)<20:return np.zeros(n)
 wave=np.interp(np.arange(round(len(wave)/speed))*speed,np.arange(len(wave)),wave)
 y=eq(wave,lo,hi)
 mode={'stone':.39,'door':.31,'snap':.31,'tear':.27,'rubble':.52,'steel':.47,'boss':.86}[name]
 if aid in ('e05','e06'):mode*=1.55
 if aid=='e07' and name=='steel':mode=.52
 out=np.zeros(n)
 delay=0 if j==0 else round(SR*({'snap':.008,'tear':.027,'door':.016,'rubble':.044,'steel':.009,'boss':.011,'stone':.012}[name]+(i%3)*.002))
 ln=min(n-delay,len(y)); a=y[:ln]
 if not len(a):return out
 t=np.arange(ln)/SR
 # Emphasise impact body in presence range for phone-sized speakers.
 peq=.29*eq(a,105,265)+.14*eq(a,295,675)
 a=(a+peq)*np.exp(-t/mode)
 a[:min(80,ln)]*=np.linspace(0,1,min(80,ln))
 k=min(round(SR*.082),ln//3);a[-k:]*=np.cos(np.linspace(0,np.pi/2,k))**2
 # Peak compression controlled by recorded transient envelope, not a global louder gain.
 typical=np.percentile(np.abs(a[:min(ln,round(SR*.23))]),94)
 a=np.tanh(1.1*a/max(.0001,typical))*gain
 out[delay:delay+ln]=a
 return out
def design(root,aid,i,n):
 _,items=EVENTS[aid]
 parts=[layer(root,item,i,j,n,aid) for j,item in enumerate(items)]
 sums=np.sum(parts,axis=0)
 if aid in ('e05','e06','d08','d09'):
  tail=eq(parts[0]+parts[-1],82,1500)
  for dt,k in [(.052,.16),(.091,-.10),(.154,.12),(.222,.062)]:
   sh=round(SR*dt)
   if sh<n:sums[sh:]+=tail[:-sh]*k
 a=eq(sums,43 if aid in ('e05','e06','d08','d09') else 56,8000)
 a=np.tanh(a*.82)
 target=[.705,.716,.697,.712,.705][i%5]
 a=a*(target/np.max(np.abs(a)))
 # Chamber decay is reserved for rubble, slam and boss; no loop.
 if aid not in ('e05','e06','d08','d09'):
  a*=np.exp(-np.arange(n)/SR*.51)
 w=min(2200,n//4);a[-w:]*=np.linspace(1,0,w)**2
 return a
def wav(path,x):
 with wave.open(str(path),'wb') as f:
  f.setparams((1,2,SR,0,'NONE','not compressed'))
  f.writeframes(np.round(np.clip(x,-.98,.98)*32767).astype('<i2').tobytes())
def main():
 ap=argparse.ArgumentParser()
 for k in ('source','runtime','out'):ap.add_argument('--'+k,type=Path,required=True)
 ap.add_argument('--baseline',type=Path)
 a=ap.parse_args();a.out.mkdir(exist_ok=True,parents=True)
 old=a.runtime.read_text(); p=re.compile(r'^\s*(d\d\d|e\d\d):\["([a-z_]+)","[^"]+",(\[[0-9,]+\])\]',re.M)
 groups={m[1]:(m[2],json.loads(m[3])) for m in p.finditer(old)}
 met={}; guard=np.zeros(2400); preview=[]
 for aid in EVENTS:
  stem,frames=groups[aid]
  takes=[design(a.source,aid,i,n) for i,n in enumerate(frames)]
  assert len({hashlib.sha256(x.tobytes()).hexdigest() for x in takes})==len(takes)
  sprite=np.concatenate([v for x in takes for v in (guard,x,guard)])
  src=a.out/(aid+'.wav');wav(src,sprite)
  for pass_ in range(3):
   peak=0
   for ext,args in [('ogg',['-c:a','libvorbis','-q:a',4]),('mp3',['-c:a','libmp3lame','-b:a','96k'])]:
    out=a.out/(aid+'_'+stem+'.'+ext)
    ff(['-y','-i',src,*args,'-map_metadata','-1',out])
    dec=np.frombuffer(ff(['-i',out,'-f','f32le','-ar',SR,'-ac',1,'-'],stdout=subprocess.PIPE).stdout,'<f4')
    assert abs(len(dec)-len(sprite))<300
    peak=max(peak,np.max(np.abs(dec)))
    for x,off in zip(takes,np.cumsum([0]+[n+4800 for n in frames[:-1]])):
     got=dec[off+2400:off+2400+len(x)]
     sim=np.corrcoef(x,got)[0,1]
     assert sim>.87 and rms(got)>.022,(aid,ext,sim,rms(got))
   if peak<.84:break
   scale=.785/peak
   takes=[x*scale for x in takes];sprite*=scale;wav(src,sprite)
  assert peak<.84,(aid,peak)
  met[aid]={'takes':len(takes),'rms_140ms':[round(20*math.log10(rms(x[:6720])),2) for x in takes],'encoding':'48kHz mono'}
  if aid in ('d04','e03','e07','e05','e06','e04'):
   if a.baseline:
    oldp=a.baseline/(aid+'_'+stem+'.ogg')
    oldx=np.frombuffer(ff(['-i',oldp,'-f','f32le','-ar',SR,'-ac',1,'-'],stdout=subprocess.PIPE).stdout,'<f4')[2400:2400+frames[0]]
    preview.extend([oldx*.82,np.zeros(int(.37*SR)),takes[0]*.82,np.zeros(SR//2)])
    met[aid]['old_rms_140ms_db']=round(20*math.log10(rms(oldx[:6720])),2)
   else:preview.extend([takes[0],np.zeros(SR//3)])
 wav(a.out/'comparison.wav',np.concatenate(preview))
 ff(['-y','-i',a.out/'comparison.wav','-c:a','libmp3lame','-b:a','128k','-map_metadata','-1',a.out/'Ashbelow-Agir-Darbe-A-B.mp3'])
 (a.out/'proof.json').write_text(json.dumps(met,indent=2)+'\n')
 print('families',len(met),'take count',sum(d['takes'] for d in met.values()))
if __name__=='__main__':main()
