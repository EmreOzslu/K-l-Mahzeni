#!/usr/bin/env python3
"""Compare actual HUD CSS geometry without requiring a GPU context."""
import os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
paths=[Path(sys.argv[1]),Path(__file__).resolve().parents[2]/'index.html']
html=[re.sub(r'<script\b[^>]*>.*?</script>', '', f.read_text(), flags=re.S|re.I) for f in paths]
opts={'args':['--no-sandbox','--disable-crash-reporter','--no-zygote']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w:
 b=w.chromium.launch(**opts)
 for mob,W,H in [(True,568,320),(True,667,375),(True,851,393),(True,932,430),(False,1024,768),(False,1440,900)]:
  p=b.new_page(viewport={'width':W,'height':H})
  rows=[]
  for data in html:
   p.set_content(data,wait_until='domcontentloaded')
   st=p.evaluate("""mob=>{document.body.className=mob?'mob hud-mob mh9':'hud-pc';
    document.querySelector('#hud').classList.remove('hide');
    const ids=mob?['mbH','mbM','f0','f1']:['oH','oM','f0','f1','f2','f3'];
    const rect=id=>{const r=document.getElementById(id).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom,r.width,r.height]};
    return [ids.map(rect),rect('s0'),rect('bInv'),rect('hgm')];}""",mob)
   rows.append(st)
  before,after=rows
  if mob:
   assert abs(after[3][5]-1.15*before[3][5])<.25,(W,before,after)
   assert abs((after[3][4]-31)-1.15*(before[3][4]-31))<.25,(W,before,after)
  for prev,new in zip(before[0][2:] if mob else before[0],after[0][2:] if mob else after[0]):
   assert all(abs(new[i]-1.15*prev[i])<.25 for i in (4,5)),(mob,W,prev,new)
   assert new[0]>=0 and new[1]>=0 and new[2]<=W+1 and new[3]<=H+1,new
  controls=[after[3],*after[0][2:]] if mob else after[0]
  overlaps=lambda a,c:max(0,min(a[2],c[2])-max(a[0],c[0]))*max(0,min(a[3],c[3])-max(a[1],c[1]))
  assert all(overlaps(x,y)<1 for i,x in enumerate(controls) for y in controls[i+1:]),(W,after)
  assert sum(overlaps(x,after[1]) for x in controls)<=sum(overlaps(x,before[1]) for x in ([before[3],*before[0][2:]] if mob else before[0]))+1,(W,before,after)
  if not mob:assert after[2][4:]==before[2][4:]
  print('mobile' if mob else 'desktop',W,H,'health, mana, flasks: +15%, in bounds; skill clear',flush=True)
  p.close()
 b.close()
