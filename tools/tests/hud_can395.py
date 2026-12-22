#!/usr/bin/env python3
"""The built touch HUD places the XP bar below the readable health group."""
import os,re
from pathlib import Path
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parents[2]
html=re.sub(r'<script\b[^>]*>.*?</script>', '', (r/'index.html').read_text(), flags=re.S|re.I)
opts={'args':['--no-sandbox','--disable-crash-reporter','--no-zygote']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w:
 b=w.chromium.launch(**opts)
 for W,H in [(568,320),(667,375),(851,393),(932,430)]:
  p=b.new_page(viewport={'width':W,'height':H})
  p.set_content(html,wait_until='domcontentloaded')
  p.evaluate("""()=>{
   document.body.className='mob hud-mob mh9';document.querySelector('#hud').classList.remove('hide');document.querySelector('#startO').classList.add('hide');
   for(const [id,f] of [['mbH',.28],['mbM',.73]]){
    const el=document.getElementById(id);el.style.setProperty('--hg-lv',f);
    el.querySelector('em').textContent=id==='mbH'?'CAN AZ':'MANA';
    el.querySelector('span').textContent=id==='mbH'?'28%':'73';
    if(id==='mbH')el.classList.add('uyari395');
   }
   const xp=document.getElementById('xpb');
   xp.style.cssText='position:fixed;left:30vw;width:34vw;bottom:3px;top:auto;right:auto';
   xp.querySelector('i').style.width='42%';
  }""")
  p.wait_for_timeout(180)
  result=p.evaluate("""()=>{
   const box=id=>{const r=document.querySelector(id).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom,r.width,r.height]};
   return Object.fromEntries(['#hgm','#mbH','#mbM','#f0','#f1','#xpb','#xpF','#s0','#mbH i','#mbM i'].map(s=>[s,box(s)]));
  }""")
  h,m,xp=map(result.get,['#mbH','#mbM','#xpb'])
  assert h[3]<m[1]<m[3]<xp[1] and abs(h[0]-m[0])<1 and abs(h[0]-xp[0])<1,result
  assert xp[5]>=4 and xp[3]<=H and abs(result['#xpF'][4]/xp[4]-.42)<.02,result
  assert abs(result['#mbH i'][4]/h[4]-.28)<.02 and abs(result['#mbM i'][4]/m[4]-.73)<.02,result
  assert result['#f0'][2]<h[0] and result['#f1'][0]>h[2] and result['#f1'][2]<=W,result
  assert p.locator('#mbH span').text_content()=='28%'
  if W==851 and os.getenv('KM_HUD_SCREEN'):
   p.screenshot(path=os.environ['KM_HUD_SCREEN'],clip={'x':h[0]-60,'y':h[1]-6,'width':h[4]+120,'height':H-h[1]+6})
  print(W,H,'stacking, variable fill, potions, and XP geometry OK',flush=True)
  p.close()
 b.close()
