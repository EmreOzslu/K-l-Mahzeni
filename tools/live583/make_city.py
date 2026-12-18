"""Original synthesized Kül Mahzeni town audio. No external samples or words."""
from pathlib import Path
import numpy as np, hashlib, json, subprocess, sys
from scipy.signal import butter,sosfilt
SR=24000; TAU=2*np.pi
# seconds, family acoustic recipe (sound source, material rings, tap timings, loudness).
FOLEY={
'city_chain':(.62,(880,1430,2540,3600),(0,.046,.112,.212),.39),
'city_wheel':(.75,(150,282,417,670),(0,.105,.244,.42),.27),
'city_bell':(1.25,(433,860,1130,1430,1894),(0,),.36),
'city_door':(.72,(110,183,275,522),(.03,.37,.5),.42),
'city_gate':(.92,(78,152,231,520,1000),(.012,.16,.427,.598),.38),
'city_forge':(.57,(522,791,1147,1831,2510),(.019,.259),.45),
'city_cart':(.88,(89,135,242,530),(.022,.114,.224,.411,.550),.30),
'city_hoof':(.64,(112,213,424,690),(.04,.173,.32,.42),.39),
'city_footstone':(.40,(109,209,338,740),(.018,.097),.34),
'city_footwood':(.39,(77,151,203,430),(.018,.100),.32),
'city_crate':(.58,(78,129,220,383),(.016,.082,.177),.42),
'city_barrel':(.69,(89,187,229,491),(.03,.18,.314),.42),
'city_cloth':(.51,(180,720,1130,1860),(.035,.10,.248),.24),
'city_paper':(.43,(360,810,1800,2910),(.017,.093,.198,.219),.24),
'city_coin':(.61,(865,1350,2138,3205),(.04,.105,.135,.211),.36),
'city_trade':(.66,(401,676,1119,1574),(.034,.183,.271),.36),
'city_glass':(.65,(640,1170,1728,2377),(.018,.158,.24),.36),
'city_ceramic':(.49,(361,632,1140,1630),(.026,.126),.36),
'city_shop_open':(.83,(507,761,1013,1502),(.034,.201,.412),.30),
'city_chest':(.75,(80,167,286,610,1540),(.04,.19,.418),.43),
'city_rope':(.61,(143,390,650,1230),(.033,.153,.245,.42),.26),
'city_latch':(.44,(448,848,1570,2640),(.023,.114),.37),
}
ENV={
'city_wind':(1.86,560,.24),'city_rain':(1.77,2200,.29),'city_fire':(1.50,1040,.27),
'city_water':(1.63,1000,.27),'city_well':(1.42,740,.30),'city_camp':(1.60,1340,.26),
}
VOICE={
'crowd_murmur':(1.60,5,.25),'market_call':(1.05,3,.27),'npc_greet':(.76,2,.31),
'npc_reply':(.92,3,.30),'npc_question':(.86,3,.29),'npc_refuse':(.67,2,.30),
'npc_approve':(.61,2,.28),'npc_effort':(.54,1,.30),
}
TAKES=7

def band(x,l,h):
 return sosfilt(butter(2,(l,h),btype='bandpass',fs=SR,output='sos'),x)
def low(x,h):return sosfilt(butter(2,h,fs=SR,output='sos'),x)
def timing(n):return np.arange(n)/SR
def tap(rg,n,hz,tones,width=.13,noise=.30,thud=.24):
 t=timing(n)
 hit=band(rg.normal(size=n),max(55,hz*.32),min(11000,hz*2.6))
 hit*=np.exp(-t/(.009+width*.10))*np.minimum(t/.002,1)
 body=thud*np.sin(TAU*((tones[0]*t)*.90+tones[0]*.055*np.minimum(.13,t)))*np.exp(-t/(width*.26))*np.minimum(1,t/.004)
 for j,f in enumerate(tones):
  dr=rg.uniform(.87,1.17);env=np.exp(-t/(width*dr/(1+j*.29)))*np.minimum(t/.004,1)
  body+=.46/(1+j*.66)*np.sin(TAU*f*t)*env
 return body+noise*hit
def place(out,v,at,gain=1):
 i=max(0,round(at*SR));n=min(len(out)-i,len(v))
 if n>0:out[i:i+n]+=v[:n]*gain

def foley(name,recipe,k,rg):
 d,f,times,_=recipe
 d*=rg.uniform(.93,1.06); out=np.zeros(round(d*SR));T=timing(len(out))
 f=np.array(f)*rg.uniform(.885,1.12)*rg.uniform(.96,1.045,len(f))
 metal=name in {'city_chain','city_bell','city_forge','city_coin','city_glass','city_latch','city_shop_open'}
 wood=name in {'city_wheel','city_door','city_cart','city_footwood','city_crate','city_barrel','city_chest'}
 fabric=name in {'city_cloth','city_paper','city_rope'}
 for j,a in enumerate(times):
  at=max(.005,a+rg.uniform(-.012,.019)); hz=rg.uniform(.65,1.22)*(1900 if metal else 880 if wood else 1450)
  if fabric:
   n=round(SR*rg.uniform(.07,.18));t=timing(n)
   v=band(rg.normal(size=n),150,min(7300,hz*4))*(np.maximum(0,np.sin(np.pi*t/t[-1]))**rg.uniform(1.4,2.6))
   v*=.6+np.sin(TAU*t*rg.uniform(18,41))*.25
  else:
   w=.47 if name=='city_bell' else .22 if name in {'city_glass','city_forge','city_shop_open'} else .10 if metal else .07
   tune=f*(1+(0.19*j if name=='city_shop_open' else rg.uniform(-.065,.065)))
   v=tap(rg,max(1,len(out)-int(at*SR)),hz,tune,width=w,noise=.41 if metal else .67,thud=.48 if wood else .22)
  place(out,v,at,rg.uniform(.75,1.1)/(1+j*.28))
 if name in {'city_wheel','city_door','city_gate','city_cart','city_rope'}:
  m=band(rg.normal(size=len(out)),120,1100)
  freq=f[0]*1.5+(55 if name=='city_rope' else 120)
  slide=np.sin(TAU*(freq*T+32*np.sin(T*3.3)))+np.sin(TAU*(1.37*freq*T+23*np.sin(T*3.9)))
  out+=(m*.15+slide*.055)*np.sin(np.pi*T/d)**2
 return out

def ambient(name,rec,k,rg):
 d,h,_=rec; d*=rg.uniform(.95,1.06)
 n=int(d*SR);t=timing(n);u=t/t[-1]
 noise=rg.normal(size=n)
 if name=='city_wind':
  mod=.56+.20*np.sin(TAU*t*rg.uniform(.49,.90))+.21*np.sin(TAU*t*rg.uniform(1.6,3.3)+k)
  return (.88*band(noise,95,510)+.20*band(noise,300,1050))*mod
 if name in {'city_water','city_well'}:
  out=(.31*band(noise,300,2600)+.12*band(noise,100,530))*(.5+.18*np.sin(TAU*t*(3+k*.3)))
  for a in np.sort(rg.uniform(.03,d*.92,12 if name=='city_water' else 7)):
   dur=rg.uniform(.04,.12);tl=timing(round(dur*SR));f=rg.uniform(480,1430)
   v=np.sin(TAU*f*(tl-.50*tl**2/dur))*np.exp(-tl/(.012 if name=='city_water' else .027))*np.minimum(1,tl/.003)
   place(out,v,a,rg.uniform(.09,.26))
  return out
 if name=='city_rain':
  out=.58*band(noise,340,4600)+.20*band(noise,110,880)
  for a in np.sort(rg.uniform(.015,d-.025,52)):
   nn=rg.integers(100,310); v=band(rg.normal(size=nn),800,4700)*np.exp(-timing(nn)/.004)
   place(out,v,a,rg.uniform(.04,.16))
  return out
 out=.62*band(noise,180,970)+.24*band(noise,630,2250)
 for a in np.sort(rg.uniform(.04,d-.03,14 if name=='city_fire' else 32)):
  nn=rg.integers(88,640)
  v=band(rg.normal(size=nn),rg.uniform(380,850),rg.uniform(2200,4500))*np.exp(-timing(nn)/.007)
  place(out,v,a,rg.uniform(.07,.48))
 return out

FORMANTS=[(372,1190,2470),(502,1750,2600),(468,1110,2130),(317,920,2210),(658,1345,2490),(305,2070,2920),(540,850,2390)]
def syllable(n,f0,vowel,turn,breath,rg):
 t=timing(n);u=t/max(t[-1],.01)
 p=f0*(1+turn*u+.019*np.sin(TAU*t*5.1+rg.uniform(0,6))+rg.uniform(-.04,.03)*np.sin(np.pi*u))
 ph=TAU*np.cumsum(p)/SR
 glot=np.sin(ph)+.36*np.sin(ph*2+.53)+.24*np.sin(ph*3+.26)+.20*np.sin(ph*4+1.6)
 frac=(ph/TAU)%1
 glot=.55*glot+.65*np.maximum(0,frac-.36)*np.sin(np.pi*frac)**.65
 ns=rg.normal(size=n)
 exc=.78*glot+.31*ns*breath
 # Harmonic envelope creates the formant peaks without a sampled voice.
 out=np.zeros(n)
 Fs=FORMANTS[vowel]; widths=(83,130,210)
 for j in range(1,31):
  X=f0*j
  res=sum(w*np.exp(-.5*((X-F)/B)**2) for w,F,B in zip((1.,.79,.48),Fs,widths))
  out+=(.14/(1+j*.44)+res/(.8+j*.11))*np.sin(ph*j+rg.uniform(-.24,.24))
 asp=band(ns,240,3440)*(.039+.16*breath)
 onset=band(ns,1200,4400)*np.exp(-u*12)*breath
 env=np.minimum(1,u/rg.uniform(.13,.26))*np.maximum(0,1-u)**rg.uniform(.59,1.05)
 return (.68*out+.18*low(exc,780)+asp+onset)*env
def vocal(name,rec,k,rg):
 d,q,_=rec; d*=rg.uniform(.90,1.11);n=int(d*SR);out=np.zeros(n);pitch=[112,172,139,201,118,157,191][k]
 pace=[.95,1.04,1.10,.87,1.03,.92,1.08][k]
 if name=='crowd_murmur':qs=2;density=3; pitch=122+k*7
 else:qs=q;density=1
 for layer in range(density):
  cur=.016+layer*.097; f=pitch*(1+layer*.15)*rg.uniform(.91,1.12)
  for j in range(qs):
   dur=(d*.78/qs)*rg.uniform(.73,1.2)*pace if density==1 else rg.uniform(.22,.51)
   if name=='npc_question':turn=.25 if j==qs-1 else rg.uniform(-.16,.10)
   elif name=='npc_refuse':turn=-.27 if j==qs-1 else .04
   elif name=='npc_effort':turn=-.36
   elif name=='market_call':turn=.30 if j==0 else -.14
   else:turn=rg.uniform(-.21,.19)
   vowel=(k+2*j+int(rg.integers(0,6)))%len(FORMANTS)
   v=syllable(round(dur*SR),f*rg.uniform(.91,1.09),vowel,turn,.88 if name in {'npc_effort','crowd_murmur'} else rg.uniform(.25,.66),rg)
   place(out,v,cur,rg.uniform(.67,1.08)/(1+layer*.33))
   if name in {'market_call','crowd_murmur'}:place(out,v,cur+.034,.055)
   cur+=dur+rg.uniform(.013,.048)
 if name=='crowd_murmur':out=low(out,1180)
 if name=='npc_effort':out+=band(rg.normal(size=n),250,1800)*np.exp(-timing(n)*9)*.12
 return out

def normalize(v,peak):
 t=timing(len(v))
 v=v*np.minimum(t/.012,1)*np.minimum((t[-1]-t)/.035,1)
 v-=v.mean()
 # Normalize to the designed peak, preserving all internal dynamics.
 v*=peak/max(.00001,np.max(abs(v)))
 return v

def render(out,design):
 out=Path(out);out.mkdir(parents=True,exist_ok=True)
 data=[]; families={}; hashes=set(); at=0; gap=round(SR*.060)
 for recipes,fn in design:
  for name,rec in recipes.items():
   rows=[]
   for k in range(TAKES):
    seed=int.from_bytes(hashlib.sha256(('ash-city-v1/'+name+'/'+str(k)).encode()).digest()[:8],'little')
    rg=np.random.default_rng(seed)
    v=normalize(fn(name,rec,k,rg),rec[-1]*rg.uniform(.89,1.08))
    a=np.round(np.clip(v,-1,1)*32767).astype('<i2');raw=a.tobytes();h=hashlib.sha256(raw).hexdigest()
    assert h not in hashes and np.sqrt(np.mean(v*v))>.007;hashes.add(h)
    rows.append(dict(start=round(at/SR,6),duration=round(len(v)/SR,6),peak=round(float(np.max(abs(v))),5),rms=round(float(np.sqrt(np.mean(v*v))),5),sha256=h))
    data.extend([raw,b'\x00'*(gap*2)]);at+=len(v)+gap
   families[name]=rows
 raw=b''.join(data)
 for fmt,args in [('ogg',['-c:a','libvorbis','-q:a','3']),('mp3',['-c:a','libmp3lame','-b:a','48k','-write_xing','1'])]:
  subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','pipe:0',*args,str(out/f'city.{fmt}')],input=raw,check=True)
 meta=dict(version=1,sampleRate=SR,sprites={k:'city.'+k for k in ('ogg','mp3')},families=families)
 (out/'manifest.json').write_text(json.dumps(meta,separators=(',',':'))+'\n')
 print(len(families),sum(map(len,families.values())),round(at/SR,2),{p.name:p.stat().st_size for p in out.iterdir()})
if __name__=='__main__':
 out=Path(sys.argv[1] if len(sys.argv)>1 else 'out')
 start=0
 for name,dict_,fun,a,b in [('city_foley',FOLEY,foley,0,7),('city_foley2',FOLEY,foley,7,15),('city_foley3',FOLEY,foley,15,22),
                           ('city_env',ENV,ambient,0,3),('city_env2',ENV,ambient,3,6),
                           ('city_voice',VOICE,vocal,0,4),('city_voice2',VOICE,vocal,4,8)]:
  render(out/name,[(dict(list(dict_.items())[a:b]),fun)])
