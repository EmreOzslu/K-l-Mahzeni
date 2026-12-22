"""Compare reference HUD centers, hit zones and pre-existing saved offsets."""
import os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
def stripped(path):
 return re.sub(r'<script\b[^>]*>.*?</script>','',Path(path).read_text(),flags=re.S|re.I)
new=stripped(root/'index.html')
opts={'args':['--no-sandbox','--disable-crash-reporter','--no-zygote']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
place=(root/'src/js/x/146_kuyu.js').read_text().split('function visRect146(',1)[1].split('function syncCtx146(',1)[0]
init="window.KUY146={obs:['sR','s0','s1','s2','s3','s4','sT']};function visRect146("+place
def geometry(p,which,mobile):
 return p.evaluate("""([which,mobile])=>{document.body.className=mobile?'mob hud-mob mh9 land':'hud-pc';
 document.querySelector('#hud').classList.remove('hide');
 const c=document.getElementById('ctx');c.style.display='block';placeCtx146();
 const a=document.getElementById(which);a.textContent='Kül Şövalyesi';const box=id=>{const r=document.getElementById(id).getBoundingClientRect();return [r.x,r.y,r.right,r.bottom,r.width,r.height]};
 const ids=['ctx','sR','s0','s1','s2','s3','s4','sT'];
 return {p:Object.fromEntries(ids.map(id=>[id,box(id)])),f:parseFloat(getComputedStyle(a).fontSize),placed:c.classList.contains('ctx474')};
 }""", [which,mobile])
def overlap(a,b):
 return max(0,min(a[2],b[2])-max(a[0],b[0]))*max(0,min(a[3],b[3])-max(a[1],b[1]))
with sync_playwright() as w:
 with w.chromium.launch(**opts) as b:
  for W,H,mob in [(568,320,True),(640,295,True),(851,393,True),(932,430,True),(1024,768,False)]:
   p=b.new_page(viewport={'width':W,'height':H},has_touch=mob)
   p.set_content(new,wait_until='domcontentloaded')
   p.add_script_tag(content=init)
   if mob:p.evaluate("document.documentElement.classList.add('android296');")
   a=geometry(p,'lvC',mob);d=a['p']
   print(W,H,d,'class font',a['f'],flush=True)
   if mob:
    assert abs(a['f']-10.8)<.01 and a['placed'],a
    assert d['ctx'][4]>=48 and d['ctx'][5]>=48
    assert all(not overlap(d['ctx'],d[k]) for k in d if k!='ctx'),d
    cx=(d['ctx'][0]+d['ctx'][2])/2
    cy=(d['ctx'][1]+d['ctx'][3])/2
    if W/H>=1.9:
     assert abs(cx/W-.798)<.09 and 0<=.649-cy/H<.14,(cx/W,cy/H)
     for id,x,y in [('s0',.94,.865),('s1',.825,.912),('s2',.853,.757),('s3',.895,.66),('s4',.962,.63),('sR',.7635,.8),('sT',.963,.475)]:
      r=d[id];assert abs((r[0]+r[2])/2/W-x)<.014 and abs((r[1]+r[3])/2/H-y)<.014,(id,r)
     # A manually moved dash can sit on the preferred point; context moves away.
     r=d['sR'];p.locator('#sR').evaluate('(el,v)=>el.style.translate=v',f"{cx-(r[0]+r[2])/2}px {cy-(r[1]+r[3])/2}px")
     e=geometry(p,'lvC',True)
     assert not overlap(e['p']['ctx'],e['p']['sR']) and e['p']['ctx']!=d['ctx'],e
   else:assert not a['placed']
   p.close()
