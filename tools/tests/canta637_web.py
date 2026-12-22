"""Real touch selection and equip, comparison numbers, ring slots and opaque items."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text()
i=html.rfind('})();')
html=html[:i]+"window.bagQA637=s=>eval(s);"+html[i:]
url='http://127.0.0.1:37637/?lang=tr'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
setup="""(()=>{
 for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer('sovalye','QA');Z=TOWN;ITAB='all';PANEL=null;P.eq={};P.inv=[];
 const gear=(id,name,slot,def,mods=[],more={})=>({id,kind:'gear',name,slot,base:'Demir',rar:2,mods,imp:{},def,il:9,...more});
 P.eq.armor=gear(9,'Önceki Zırh','armor',{armor:19,eva:64},[{k:'life',v:20}]);
 P.inv=[gear(11,'Köz Dokumalı Uzun Zırhı','armor',{armor:88,eva:1,es:18},[{k:'life',v:38}]),
   gear(12,'Çift Yuva Yüzüğü','ring',{},[{k:'life',v:30}]),
   gear(13,'Gizli Eşya Adı','armor',{armor:61},[],{unid:true}),
   gear(14,'Başka Sınıf','armor',{armor:69},[],{cls:'cadi'})];
 calcStats();window.items637=[...P.inv];window.eq637=P.eq.armor;
 P.hp=Math.min(P.hp,ST.maxHp-2);window.health637=[P.hp,P.mp,P.es];
 openPanel('inv');return true;
})()"""
def position(loc,p):
 b=loc.bounding_box()
 assert b and b['height']>=44,b
 x,y=b['x']+b['width']/2,b['y']+b['height']/2
 assert loc.evaluate('(e,pt)=>e.contains(document.elementFromPoint(...pt))',[x,y]),(b,p.evaluate('(pt)=>[document.elementFromPoint(...pt)?.outerHTML.slice(0,240),...Array.from(document.querySelectorAll(".inv5>.tipw,#tip,.read637,.act637")).map(e=>[e.className,getComputedStyle(e).position,getComputedStyle(e).height,e.getBoundingClientRect().toJSON()])]',[x,y]))
 return x,y

with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for W,H in [(568,320),(640,360),(851,393),(1024,768)]:
  with b.new_context(viewport={'width':W,'height':H},is_mobile=True,has_touch=True,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();p.set_default_timeout(30000);err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
     const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   p.goto(url,wait_until='domcontentloaded',timeout=50000);p.wait_for_function("typeof bagQA637==='function'")
   ev=lambda s:p.evaluate('s=>bagQA637(s)',s)
   assert ev(setup)
   p.locator('#panel').evaluate("e=>Promise.all(e.getAnimations().filter(a=>a.effect.getTiming().iterations===1).map(a=>a.finished))")
   tip=p.locator('.inv5 #tip')
   p.locator('.bag5 [data-i="0"]').tap()
   assert ev('SEL.it===items637[0]&&P.eq.armor===eq637&&JSON.stringify([P.hp,P.mp,P.es])===JSON.stringify(health637)')
   values=tip.locator('.delta637 li').all_text_contents()
   all_values=tip.locator('.cmpStats>div').all_text_contents()
   assert 2<=len(values)<=3 and tip.locator('.delta637 .loss637').count()>0,(values,all_values)
   for row in values:assert row.strip() and any(row.endswith(s) for s in tip.locator('.cmpStats>div>b').all_text_contents())
   equip=tip.locator('[data-act="eq:armor"]')
   read=tip.locator('.read637')
   p.add_style_tag(content=".tipw{animation:none!important;transition:none!important}")
   p.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
   before=position(equip,p)
   read.evaluate('e=>e.scrollTop=e.scrollHeight')
   after=position(equip,p)
   assert max(abs(a-d) for a,d in zip(before,after))<2,(before,after)
   p.touchscreen.tap(*before)
   assert ev('P.eq.armor===items637[0]&&P.inv.includes(eq637)&&!P.inv.includes(items637[0])')
   # Select alternate items via the existing app controls after clearing the overlay.
   ev("SEL=null;renderPanel()")
   p.locator('.bag5 [data-i="0"]').tap()
   assert tip.locator('.act637 [data-act^="eq:ring"]').count()==2
   assert tip.locator('.ringDiff09 thead th').count()==3
   ev("SEL=null;renderPanel()")
   # Avoid automatic identification altering this intentionally unknown test item.
   ev("Object.defineProperty(items637[2],'unid',{get:()=>true,set(){},configurable:true});renderPanel()")
   p.locator('.bag5 [data-i="1"]').tap()
   assert tip.locator('.rule637').count()==1 and tip.locator('.act637').count()==0
   assert 'Gizli Eşya Adı' not in tip.inner_text()
   ev("SEL=null;renderPanel()")
   p.locator('.bag5 [data-i="2"]').tap()
   assert tip.locator('.rule637').count()==1 and tip.locator('.act637').count()==0
   assert not err,err
   print(f'{W}×{H}: exact comparison, real equip, dual rings, requirement names',flush=True)
