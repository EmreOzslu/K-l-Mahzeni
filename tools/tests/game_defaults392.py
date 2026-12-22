#!/usr/bin/env python3
"""Exercise actual built-game defaults, saved preferences and mobile toggle."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text()
i=html.rfind('})();')
html=html[:i]+'window.__trace392=s=>eval(s);'+html[i:]
origin='http://127.0.0.1:17892/'
opts={'args':['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w:
 b=w.chromium.launch(**opts)
 for pref in [None,True,False]:
  c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,user_agent='Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36',service_workers='block')
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page()
  p.route(origin,lambda r:r.fulfill(body=html,content_type='text/html'))
  setting={'q':'low','sound':False,'lang':'en'}
  if pref is not None:setting['aeq9']=pref
  p.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
   localStorage.setItem('km2set',JSON.stringify(%s));"""%json.dumps(setting))
  p.goto(origin,wait_until='domcontentloaded')
  ev=lambda s:p.evaluate('s=>__trace392(s)',s)
  assert ev("(()=>{const p=newPlayer('sovalye','Test',0);return [p.tier,p.floor,TIERS[p.tier].n,p.tiersOpen]})()")[:2]==[0,1]
  assert ev("""(()=>{const p=newPlayer('sovalye','Test',0);p.tier=2;p.floor=11;localStorage.setItem(SAVEK,JSON.stringify(p));const q=loadSave();return [q.tier,q.floor]})()""")==[2,11]
  assert ev("MOB9()&&autoEquipEnabled9()")==bool(pref)
  initial=ev("""(()=>{P=newPlayer('sovalye','Test',0);PANEL=null;const d=document.createElement('div');d.innerHTML=setHTML();const t=d.querySelector('[data-s9="aeq"]');if(!t)throw Error('missing toggle');document.body.appendChild(t);return t.textContent})()""")
  assert initial==('On' if pref else 'Off')
  for expected in [not bool(pref),bool(pref)]:
   p.locator('body > [data-s9="aeq"]').evaluate('el=>el.click()')
   assert ev("autoEquipEnabled9()")==expected
   assert ev("JSON.parse(localStorage.getItem('km2set')).aeq9")==expected
  if pref is None:
   low=ev("""(()=>{P=newPlayer('sovalye','Test',0);Z=newZone('town');ST.maxHp=100;ST.maxMp=80;
    P.hp=28;P.mp=31;P.xp=Math.floor(xpNeed(1)*.42);hud(0);hud(0);
    const q=document.querySelector('#mbH');
    const a=[q.querySelector('span').textContent,q.classList.contains('uyari395'),parseFloat(document.querySelector('#xpF').style.width)];
    P.hp=56;hud(0);hud(0);return [a,q.querySelector('span').textContent,q.classList.contains('uyari395')];})()""")
   assert low[0][0:2]==['28%',True] and 40<=low[0][2]<=43 and low[1:]==['56',False],low
  c.close()
  print('mobile loaded setting',pref,': first tier, saved tier, opt-in toggle OK',flush=True)
 b.close()
