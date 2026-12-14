#!/usr/bin/env python3
"""Original Ashbelow UI and dungeon Foley. No sampling or external content."""
import argparse,hashlib,json,math,subprocess,wave
from pathlib import Path
import numpy as np
from scipy import signal

SR=24000
TAKES=7
# Action, semantic palette, onset/direction, material bed, duration, design notes.
GROUPS={
 'decision':[
  ('ui_accept','silk',(520,782),'paper',.30,'ascending ivory-on-brass pair'),
  ('ui_reject','wood',(330,221),'leather',.29,'two dry descending oak taps, never an alarm'),
  ('ui_locked','iron',(364,246),'latch',.38,'stalled metallic key with heavy end stop'),
  ('ui_no_resource','glass',(610,426,312),'sand',.39,'thin drained-glass gesture'),
  ('ui_cooldown','silk',(525,466),'air',.26,'short muted tick, not a failed input thud'),
  ('ui_inventory_full','wood',(270,358,192),'leather',.39,'weighted taut satchel'),
  ('ui_error','glass',(480,288,244),'paper',.40,'uneven ceramic warning, separate from reject'),
  ('ui_potion_empty','glass',(980,726),'sand',.34,'hollow empty-vial tap, no liquid'),
  ('ui_notify','silk',(466,587),'air',.45,'small readable bell and no sharp tail'),
  ('ui_low_health','wood',(161,156),'leather',.54,'faint dry heartbeat pair, distinct from a hit'),
  ('ui_skill_ready','glass',(469,712),'air',.39,'quick crystal upward shimmer'),
  ('ui_heal','silk',(398,530,683),'liquid',.61,'warm breath rising from one short liquid pull'),
 ],
 'interface':[
  ('ui_equip','iron',(288,463),'latch',.39,'strap set plus short buckle snap'),
  ('ui_unequip','wood',(299,235),'leather',.35,'release, cloth, quiet lower tap'),
  ('ui_loot_common','wood',(375,482),'leather',.33,'subdued cloth and wood pickup'),
  ('ui_loot_rare','glass',(440,664,876),'paper',.68,'short resonant three-note rarity mark'),
  ('ui_gold','iron',(842,1060,705),'coin',.41,'three small weighty coins'),
  ('ui_sell','iron',(600,784,955),'coin',.36,'coins settle away with raised finish'),
  ('ui_buy','iron',(790,626,507),'coin',.39,'coins cross hand toward the counter'),
  ('ui_quest_update','silk',(368,527),'paper',.46,'parchment flick, rising two-note stamp'),
  ('ui_quest_complete','silk',(294,440,587),'paper',.75,'warm open-octave completion'),
  ('ui_panel_open','wood',(233,315),'paper',.32,'short folio open'),
  ('ui_panel_close','wood',(316,220),'paper',.30,'short downward leather folio close'),
  ('ui_tab','wood',(595,456),'paper',.22,'single narrow page edge'),
  ('ui_toggle','glass',(550,660),'latch',.23,'small finger-operated detent'),
  ('ui_level','silk',(294,441,588,785),'air',.97,'low-to-high four-part glass harmony'),
 ],
 'dungeon':[
  ('dg_door_stone','stone',(137,207,149),'grind',1.27,'rough basalt plate then stone stop'),
  ('dg_gate_iron','iron',(183,367,154),'chain',1.14,'heavy chain lift and bottom catch'),
  ('dg_chest_latch','wood',(196,413,551),'latch',.65,'pick against iron latch on wooden chest'),
  ('dg_portal','silk',(121,186,277,371),'air',1.44,'breathy rising cavity and blue harmonic'),
  ('dg_checkpoint','glass',(277,416,553),'stone',.89,'rune wakes within solid stone'),
  ('dg_trap_arm','iron',(451,319),'spring',.48,'loaded spring before its release'),
  ('dg_trap_disarm','iron',(375,497,696),'spring',.64,'slack spring falls into soft safe latch'),
  ('dg_floor_clear','silk',(196,294,392,589),'air',1.25,'slow wider dark cadence'),
  ('dg_elevator','stone',(107,165,142),'chain',1.48,'rack pulls stone, weight settling'),
  ('dg_ambush','stone',(138,216,121),'grind',.81,'short anxious wall rumble; preserve warnings'),
 ]}
MATS={
 'wood':([1,2.31,3.67,5.13],[.83,.35,.18,.08],[.066,.027,.018,.013]),
 'silk':([1,2.01,3.01,4.98],[.78,.30,.15,.035],[.19,.08,.045,.023]),
 'glass':([1,2.49,3.71,6.93],[.75,.34,.16,.075],[.19,.114,.07,.042]),
 'iron':([1,2.57,4.12,7.19],[.7,.41,.18,.08],[.15,.083,.047,.02]),
 'stone':([1,1.39,2.06,3.56],[.76,.40,.22,.08],[.18,.07,.045,.025]),
}
TEXT={
 # Hz, width, roughness, event duration/amplitude by material
 'paper':(1640,1200,.56,.082,.16),'leather':(530,480,.78,.085,.25),
 'latch':(2690,1580,.58,.026,.26),'sand':(791,688,.76,.080,.20),
 'air':(961,750,.28,.21,.15),'liquid':(767,542,.42,.15,.21),
 'coin':(2850,1600,.63,.036,.18),'grind':(436,421,.83,.29,.32),
 'chain':(1950,1650,.90,.041,.33),'spring':(2180,1260,.49,.076,.28),
 'stone':(645,606,.74,.12,.35),
}
PREVIEW=['ui_accept','ui_reject','ui_locked','ui_no_resource','ui_cooldown','ui_inventory_full',
         'ui_equip','ui_loot_rare','ui_quest_complete','ui_low_health','dg_door_stone','dg_gate_iron',
         'dg_chest_latch','dg_portal','dg_checkpoint','dg_trap_arm','dg_floor_clear','dg_elevator','dg_ambush']

def wavewrite(path,data):
 with wave.open(str(path),'wb') as w:
  w.setparams((1,2,SR,0,'NONE','not compressed'))
  w.writeframes((np.clip(data,-.999,.999)*32767).round().astype('<i2').tobytes())

def filter_noise(r,L,cent,width):
 low=max(70,cent-width/2);hi=min(SR/2-250,cent+width/2)
 sos=signal.butter(2,[low,hi],fs=SR,btype='bandpass',output='sos')
 n=signal.sosfilt(sos,r.normal(size=L))
 return n/(np.std(n)+1e-7)

def place(x,p,a):
 i=max(0,int(p*SR)); j=min(len(x)-i,len(a))
 if j>0:x[i:i+j]+=a[:j]

def modal(r,f,mat,dur,variant):
 t=np.arange(max(1,int(SR*dur)))/SR
 h,a,q=MATS[mat]; attack=1-np.exp(-t/r.uniform(.0015,.0042))
 out=np.zeros_like(t)
 for i,(m,b,fall) in enumerate(zip(h,a,q)):
  fq=f*m*r.uniform(.983,1.019)
  sweep=r.uniform(-.046,.026)*fq*(variant+.4)/7
  phase=2*np.pi*(fq*t+sweep*.025*(1-np.exp(-t/.025))) + r.uniform(-.25,.25)
  out+=b*r.uniform(.78,1.20)*np.sin(phase)*np.exp(-t/(fall*r.uniform(.80,1.25)))
 return out*attack

def texture(r,mat,arc,variant):
 c,w,rough,base,g=TEXT[mat]; dur=base*r.uniform(.72,1.39)
 L=int(dur*SR); t=np.arange(L)/SR
 env=np.sin(np.pi*np.clip(t/dur,0,1))**r.uniform(.54,1.32)
 n=filter_noise(r,L,c*r.uniform(.75,1.25),w)
 var=.65+.35*np.sin(2*np.pi*r.uniform(12,55)*t+r.uniform(0,6.2))**2
 if mat in ('spring','liquid'):
  f=r.uniform(210,450) if mat=='liquid' else r.uniform(1100,2300)
  n=.59*n+.41*np.sin(2*np.pi*(f*t+arc*r.uniform(3200,9600)*t*t))
 if mat in ('air','grind'):
  n=.6*n+.4*filter_noise(r,L,r.uniform(160,390),220)
 return n*env*var*g*(.75+.4*rough)

def design(spec,variant):
 name,mat,notes,tex,dur,desc=spec
 seed=int.from_bytes(hashlib.blake2s(f'Ashbelow582/{name}/{variant}'.encode(),digest_size=8).digest(),'little')
 r=np.random.default_rng(seed)
 x=np.zeros(round(SR*(dur*r.uniform(.90,1.09))),dtype='float64')
 long=name.startswith('dg_')
 pulse=np.linspace(.015,.29 if long else .087,max(2,len(notes)))
 if name in ('ui_cooldown','ui_panel_open','ui_panel_close','ui_tab','ui_toggle'):
  pulse=pulse*.51
 if name=='ui_low_health':pulse=np.array([.009,.19])
 width=r.choice([.80,.88,.94,1.,1.055,1.14,1.24])
 amp=r.uniform(.86,1.15)
 for k,f in enumerate(notes):
  when=max(.004,pulse[k]*width+r.uniform(-.008,.011))
  program=modal(r,f*r.uniform(.92,1.085),mat,min(len(x)/SR,.81),variant)
  place(x,when,program*(.31 if long else .44)*r.uniform(.7,1.15)/(1.+.14*k))
  if k<3:place(x,when*.76,texture(r,tex,1 if notes[-1]>notes[0] else -1,variant)*r.uniform(.65,1.1))
 if long:
  events={'dg_door_stone':5,'dg_gate_iron':7,'dg_chest_latch':2,'dg_portal':3,'dg_checkpoint':3,
          'dg_trap_arm':2,'dg_trap_disarm':2,'dg_floor_clear':3,'dg_elevator':7,'dg_ambush':4}[name]
  for k in range(events):
   p=.05+k*(dur*.70/events)+r.uniform(-.02,.035)
   place(x,p,texture(r,tex,1-2*(k%2),variant)*(.76 if k<events-1 else .60))
  if tex in ('grind','chain'):
   t=np.arange(len(x))/SR
   env=np.sin(np.pi*t/t[-1])**2
   x+=.12*filter_noise(r,len(x),280,390)*env*(.8+.2*np.sin(2*np.pi*(15+r.random()*9)*t))
  if name in ('dg_door_stone','dg_gate_iron','dg_elevator','dg_ambush'):
   end=modal(r,notes[-1]*r.uniform(.72,.89),'stone',.36,variant)
   place(x,dur*r.uniform(.64,.75),.32*end)
 if name in ('ui_quest_complete','ui_level','dg_portal','dg_checkpoint','dg_floor_clear'):
  # Short hand-tuned reflection, rather than recycling the same event on repeat.
  dry=x.copy(); decay=.75 if long else .46
  for k,delay in enumerate((.040,.073,.119,.179,.263)):
   place(x,delay*r.uniform(.94,1.12),dry*decay*(.54**k))
 if name=='ui_low_health':
  t=np.arange(len(x))/SR
  for k,p in enumerate((.013,.20)):
   attack=np.maximum(0,t-p)
   x+=np.where(t>p,.12/(k+1)*np.sin(2*np.pi*(118*attack+.12*np.sin(90*attack)))*np.exp(-11*attack)*(1-np.exp(-attack*550)),0)
 # Audible on a phone without sub-only signal. Gentle clean soft limiter; broadly
 # no surprise in volume across takes, warning level intentionally restrained.
 sos=signal.butter(2,90 if mat in ('stone','wood') else 150,fs=SR,btype='highpass',output='sos')
 x=signal.sosfilt(sos,x)
 x=np.tanh(x*amp*1.30)
 target=({'decision':.33,'interface':.35,'dungeon':.48}['dungeon' if long else 'decision' if any(name==a[0] for a in GROUPS['decision']) else 'interface'])
 if name in ('ui_notify','ui_tab','ui_toggle','ui_cooldown'):target*=.70
 x*=target*r.uniform(.86,1.07)/(np.max(np.abs(x))+1e-7)
 m=min(int(.058*SR),len(x)//5)
 x[:24]*=np.linspace(0,1,24);x[-m:]*=np.cos(np.linspace(0,math.pi/2,m))**2
 return x.astype('float32')

def encode(source,target,args):
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(source),*args,str(target)],check=True)

def main():
 parser=argparse.ArgumentParser()
 parser.add_argument('--out',type=Path,required=True)
 args=parser.parse_args();out=args.out;out.mkdir(parents=True,exist_ok=True)
 singles=out/'masters';singles.mkdir(exist_ok=True)
 listing={}; flat={}
 for group,rows in GROUPS.items():
  sprites={'ogg':f'{group}.ogg','mp3':f'{group}.mp3'}
  bank={'version':1,'sampleRate':SR,'sprites':sprites,'families':{}}
  offset=0; frames=[]
  pad=np.zeros(round(.095*SR),dtype='float32')
  head=np.zeros(round(.115*SR),dtype='float32')
  frames.append(head);offset+=len(head)
  for spec in rows:
   name=spec[0];takes=[];checks=set()
   for v in range(1,TAKES+1):
    x=design(spec,v); path=singles/f'{name}_{v:02d}.wav';wavewrite(path,x)
    checks.add(hashlib.sha256(path.read_bytes()).hexdigest())
    frames.extend([x,pad])
    takes.append({'start':round(offset/SR,7),'duration':round(len(x)/SR,7),
                  'peak':round(float(np.max(np.abs(x))),5),'rms':round(float(np.sqrt(np.mean(x*x))),5)})
    offset+=len(x)+len(pad)
    if v==1:flat[name]=x
   assert len(checks)==TAKES
   listing[name]={'group':group,'variants':TAKES,'design':spec[-1]}
   bank['families'][name]=takes
  wav=out/f'{group}.wav';wavewrite(wav,np.concatenate(frames))
  encode(wav,out/sprites['ogg'],['-c:a','libvorbis','-q:a','3','-map_metadata','-1'])
  encode(wav,out/sprites['mp3'],['-c:a','libmp3lame','-b:a','48k','-map_metadata','-1'])
  (out/f'{group}.json').write_text(json.dumps(bank,separators=(',',':'))+'\n')
 (out/'inventory.json').write_text(json.dumps(listing,indent=2)+'\n')
 preview_frames=[]
 for n in PREVIEW:
  preview_frames.extend([flat[n],np.zeros(int(SR*.31),dtype='float32')])
 wavewrite(out/'preview.wav',np.concatenate(preview_frames))
 encode(out/'preview.wav',out/'Ashbelow-Arayuz-Mahzen-ONIZLEME.mp3',['-c:a','libmp3lame','-b:a','96k','-map_metadata','-1'])
 print(len(listing),len(listing)*TAKES,'variants',flush=True)

if __name__=='__main__': main()
