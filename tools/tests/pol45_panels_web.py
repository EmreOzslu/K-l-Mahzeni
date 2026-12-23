"""Native mobile bag/tooltip polish, baseline audit via KM_PANEL_HTML/KM_PANEL_BASELINE=1."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[2]
html=Path(os.getenv('KM_PANEL_HTML',root/'index.html')).read_text()
i=html.rfind('})();');assert i>0
html=html[:i]+"window.qaPol45=s=>eval(s);"+html[i:]
origin='http://127.0.0.1:37638/?lang=tr'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
baseline=os.getenv('KM_PANEL_BASELINE')=='1'
setup="""(()=>{
 for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#s1intro'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer('sovalye','QA1');Z=TOWN;ITAB='all';PANEL=null;P.eq={};P.inv=[];
 const gear=(id,name,def,mods)=>({id,kind:'gear',name,slot:'armor',base:'Demir',rar:2,mods,imp:{},def,il:9});
 P.eq.armor=gear(999,'Önceki', {armor:10,eva:80},[{k:'life',v:10}]);
 P.inv=Array.from({length:72},(_,i)=>gear(i+1,'Köz Dokumalı Zırh '+i,{armor:88,eva:1,es:18},[{k:'life',v:38},{k:'resfire',v:11},{k:'rescold',v:12}]));
 calcStats();window.heroQA=P;window.itemQA=P.inv[0];
 openPanel('inv');return true;
})()"""
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for W,H in [(390,844),(568,320)]:
  if os.getenv('KM_PANEL_WIDTH') not in (None,str(W)):continue
  with b.new_context(viewport={'width':W,'height':H},is_mobile=True,has_touch=True,service_workers='block',device_scale_factor=1) as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==origin else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();p.set_default_timeout(30000);err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
     const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   p.goto(origin,wait_until='domcontentloaded',timeout=60000);p.wait_for_function("typeof qaPol45==='function'")
   ev=lambda s:p.evaluate('s=>qaPol45(s)',s)
   assert ev(setup)
   p.locator('#panel').evaluate("e=>Promise.all(e.getAnimations().filter(a=>a.effect.getTiming().iterations===1).map(a=>a.finished))")
   p.locator('.bag5 [data-i="0"]').tap()
   assert ev('SEL.it===itemQA&&P===heroQA')
   p.wait_for_function("!!document.querySelector('.read637')")
   p.add_style_tag(content=".tipw{animation:none!important;transition:none!important}")
   snap=lambda:ev("JSON.stringify({inv:P.inv,eq:P.eq,hp:P.hp,mp:P.mp,es:P.es})")
   before=snap()
   equip=p.locator('#tip [data-act="eq:armor"]')
   read=p.locator('.read637')
   fold=p.locator('.fold637')
   fold.evaluate('e=>e.open=true')
   p.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
   def box():
    return equip.evaluate("""e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return {x,y,height:r.height,visible:x>=0&&y>=0&&x<innerWidth&&y<innerHeight&&e.contains(document.elementFromPoint(x,y))}}""")
   pos=box()
   read.evaluate('e=>e.scrollTop=e.scrollHeight')
   pos2=box()
   pin=pos['visible'] and pos2['visible'] and pos['height']>=44 and abs(pos['y']-pos2['y'])<2
   # Summary keyboard focus and read position survive a redraw of exactly the same item.
   read.evaluate('e=>{e.scrollTop=Math.min(140,e.scrollHeight-e.clientHeight);e.focus({preventScroll:true})}')
   prior=read.evaluate('e=>e.scrollTop')
   ev("renderPanel()")
   focus=read.evaluate('e=>document.activeElement===e')
   saved=read.evaluate('e=>e.scrollTop')
   folded=fold.evaluate('e=>e.open')
   assert before==snap(), 'item state changed by reading'
   # Bag panel must discard last-owner scroll when native player changes or panel reopens.
   scroll=p.locator('#pBody' if H>W else '.bag5')
   ev("SEL=null;renderPanel()")
   scroll.evaluate('e=>e.scrollTop=Math.min(100,e.scrollHeight-e.clientHeight)')
   old_scroll=scroll.evaluate('e=>e.scrollTop')
   assert old_scroll>0,old_scroll
   ev('renderPanel()')
   retained_scroll=scroll.evaluate('e=>e.scrollTop')
   grid_retained=abs(retained_scroll-old_scroll)<2
   ev("(()=>{const old=P;P=newPlayer('sovalye','QA2');Z=TOWN;P.eq={};P.inv=old.inv.map(it=>({...it,id:it.id+1000}));SEL=null;calcStats();renderPanel()})()")
   owner_reset=scroll.evaluate('e=>e.scrollTop')==0
   scroll.evaluate('e=>e.scrollTop=e.scrollHeight')
   ev("closePanel();openPanel('inv')")
   reopen_reset=scroll.evaluate('e=>e.scrollTop')==0
   print('bag',W,H,pin,focus,folded,prior,saved,old_scroll,owner_reset,reopen_reset,flush=True)
   # Use real existing button and touch event path. Slight finger jitter should not cancel
   # hint; a deliberate swipe must cancel. Tap after hint is suppressed.
   ev("openPanel('set')")
   ev("(()=>{const f=$('#pBody .sq26 input');f.value='kamera';f.dispatchEvent(new Event('input',{bubbles:true}));})()")
   p.wait_for_function("[...document.querySelectorAll('#panel [data-tp129]')].some(e=>e.getClientRects().length)")
   label=p.locator('#panel [data-tp129]:visible').first
   label.scroll_into_view_if_needed()
   label.evaluate("""el=>{window.qaTipButton=el;window.qaTipClick=0;
    qaTipButton.addEventListener('click',()=>window.qaTipClick++);
    window.qaTouch=(kind,dx=0)=>{const b=qaTipButton,r=b.getBoundingClientRect(),t=new Touch({identifier:1,target:b,clientX:r.left+r.width/2+dx,clientY:r.top+r.height/2});
    b.dispatchEvent(new TouchEvent(kind,{bubbles:true,cancelable:true,touches:kind==='touchend'||kind==='touchcancel'?[]:[t],changedTouches:[t]}));};}""")
   p.evaluate("qaTouch('touchstart');qaTouch('touchmove',3)")
   p.wait_for_timeout(550)
   jitter=p.locator('#tp129.on').count()==1
   p.evaluate("qaTouch('touchend');qaTipButton.click()")
   suppressed=p.evaluate("qaTipClick===0")
   p.evaluate("qaTouch('touchstart');qaTouch('touchmove',18)")
   p.wait_for_timeout(550)
   swipe=p.locator('#tp129.on').count()==0
   p.evaluate("qaTouch('touchcancel')")
   # Actual mobile visual viewport reduced by page zoom, tooltip remains inside it.
   session=c.new_cdp_session(p);session.send('Emulation.setPageScaleFactor',{'pageScaleFactor':2})
   p.wait_for_timeout(150)
   p.evaluate("qaTouch('touchstart')");p.wait_for_timeout(550)
   inset=p.evaluate("""()=>{const t=document.querySelector('#tp129.on');if(!t)return false;const r=t.getBoundingClientRect(),v=visualViewport;return r.left>=v.offsetLeft+7&&r.top>=v.offsetTop+7&&r.right<=v.offsetLeft+v.width-7&&r.bottom<=v.offsetTop+v.height-7}""")
   p.evaluate("visualViewport.dispatchEvent(new Event('resize'))")
   zoom_clears=p.locator('#tp129.on').count()==0
   results=dict(pinned=pin,focus=focus,fold=folded,read_position=prior>0 and abs(saved-prior)<2,scroll_retained=grid_retained,owner_reset=owner_reset,reopen_reset=reopen_reset,jitter=jitter,suppressed=suppressed,swipe=swipe,viewport=inset,zoom_clears=zoom_clears)
   print(W,H,json.dumps(results),{'old_scroll':old_scroll,'retained_scroll':retained_scroll,'read_before':prior,'read_after':saved,'btn_before':pos,'btn_after':pos2},flush=True)
   assert not err,err
   if not baseline:assert all(results.values()),results
