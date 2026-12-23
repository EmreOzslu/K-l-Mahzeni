"""Native Combat Atlas / Forge Appraisal polish, isolated synthetic characters."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os
root=Path(__file__).resolve().parents[2]
html=Path(os.getenv('KM_PANEL46_HTML',root/'index.html')).read_text()
i=html.rfind('})();');assert i>0
html=html[:i]+"window.qa46=s=>eval(s);"+html[i:]
url='http://127.0.0.1:37646/?lang=tr'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
baseline=os.getenv('KM_PANEL46_BASE')=='1'
setup="""(()=>{
 for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer('rahip','QA46');Z=TOWN;P.lvl=16;ITAB='all';PANEL=null;SEL=null;P.eq={};P.inv=[];
 const gear=(id,name,more={})=>({id,kind:'gear',name,slot:'armor',base:'Demir',rar:2,mods:[{k:'life',v:14},{k:'fireRes',v:6}],imp:{},def:{armor:80,eva:45,es:18},il:9,...more});
 P.inv=[gear(1,'QA Zırh'),gear(2,'QA Alternatif'),gear(3,'GİZLİ QA',{unid:true})];
 Object.defineProperty(P.inv[2],'unid',{get:()=>true,set(){},enumerable:true,configurable:true});
 calcStats();RAHIP711.S.ruh=50;window.h46=P;window.items46=[...P.inv];
 openPanel('skills');return {cls:P.cls,load:P.load,life:ST.maxHp};
})()"""
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for W,H,mob in [(1152,700,False),(568,320,True)]:
  if os.getenv('KM_PANEL46_WIDTH') not in (None,str(W)):continue
  with b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,service_workers='block',device_scale_factor=1) as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();p.set_default_timeout(30000);err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
    const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('fixture');""")
   p.goto(url,wait_until='domcontentloaded',timeout=60000);p.wait_for_function("typeof qa46==='function'")
   ev=lambda s:p.evaluate('s=>qa46(s)',s)
   setup_result=ev(setup);assert setup_result['cls']=='rahip' and 'r_kanmizrak' in setup_result['load'],setup_result
   p.add_style_tag(content='#panel,.tipw{animation:none!important;transition:none!important}')
   p.wait_for_function("!!document.querySelector('.atlas787')")
   actual=ev("""(()=>{const si=skillInst('r_kanmizrak'),a=JSON.stringify([P.hp,P.mp,RAHIP711.S]),shown=ATLAS787.snapshot(si);
    return {shown:shown.cost,expected:RAHIP711.pct(si.cost),same:JSON.stringify([P.hp,P.mp,RAHIP711.S])===a,resource:shown.resource}})()""")
   assert actual['same'],actual
   exact=abs(actual['shown']-actual['expected'])<1e-8 and actual['resource']=='Can'
   free=ev("""(()=>{RAHIP711.S.ruh=100;const si=skillInst('r_kanmizrak'),s=ATLAS787.snapshot(si),same=RAHIP711.S.ruh===100;renderPanel();return {free:!!s.free&&s.cost===0,same};})()""")
   assert free['same']
   # Native immediate redraw after opening the details: toggle's async event must
   # not be the only place preserving the user's actual current open state.
   ev("document.querySelector('.atlas787').open=true;renderPanel()")
   open_kept=p.locator('.atlas787').evaluate('e=>e.open')
   ev("document.querySelector('.atlas787').open=true")
   if not baseline:assert 'Sıradaki bedelsiz' in p.locator('[data-atlas-skill787="r_kanmizrak"]').inner_text()
   ev("RAHIP711.S.ruh=50;renderPanel();document.querySelector('.atlas787').open=true")
   grid=p.locator('.atlasGrid787');filt=p.locator('[data-filter787=state]')
   grid.evaluate('e=>e.scrollTop=Math.min(90,e.scrollHeight-e.clientHeight)')
   old_scroll=grid.evaluate('e=>e.scrollTop');assert old_scroll>0,old_scroll
   filt.evaluate('e=>e.focus({preventScroll:true})')
   ev('renderPanel()')
   new_scroll=grid.evaluate('e=>e.scrollTop')
   scroll_kept=abs(old_scroll-new_scroll)<2
   focus_kept=filt.evaluate('e=>document.activeElement===e')
   # Native selection filter remains selected, returns to top for a new list,
   # and no skill can move from locked into available.
   ev("""(()=>{const e=document.querySelector('[data-filter787=state]');e.value='available';e.dispatchEvent(new Event('change',{bubbles:true}));})()""")
   filtered_top=grid.evaluate('e=>e.scrollTop')==0
   no_locked=p.locator('.atlasGrid787 .locked787').count()==0
   ev('renderPanel()')
   filter_kept=filt.evaluate('e=>e.value')=='available'
   keyboard_scroll=grid.evaluate("e=>e.tabIndex===0&&e.getAttribute('role')==='region'&&!!e.getAttribute('aria-label')")
   # Restore all cards, then actual keyboard PageDown must enter the focusable list.
   ev("(()=>{const f=document.querySelector('[data-filter787=state]');f.value='all';f.dispatchEvent(new Event('change',{bubbles:true}));})()")
   grid.evaluate('e=>{e.scrollTop=0;e.focus({preventScroll:true})}')
   p.keyboard.press('PageDown');p.wait_for_timeout(250)
   keyboard_moves=grid.evaluate('e=>e.scrollTop')>0
   # Corrupt/legacy loadout: occupied slot above player's level is visible as
   # explicitly locked and cannot expose a Use action, without auto-unequip.
   locked_badge=ev("""(()=>{
    const level=P.lvl,copy=[...P.load],key=CLASSES[P.cls].sk.find(k=>SKILLS[k].lvl>1);
    P.lvl=1;P.load[3]=key;renderPanel();document.querySelector('.atlas787').open=true;
    const a=document.querySelector('[data-atlas-skill787="'+key+'"]'),res=!!a&&a.classList.contains('locked787')&&a.querySelector('.badge787').textContent.includes('KİLİTLİ')&&!a.querySelector('.pick787')&&P.load[3]===key;
    P.lvl=level;P.load=copy;renderPanel();document.querySelector('.atlas787').open=true;return res;
   })()""")
   zoom=ev("parseFloat(getComputedStyle($('#panel')).zoom)||1")
   def font(loc):
    return loc.evaluate('e=>parseFloat(getComputedStyle(e).fontSize)')*zoom
   a_font=font(p.locator('.atlasFoot787'))
   a_height=filt.bounding_box()['height']
   print('atlas',W,H,actual,free,open_kept,old_scroll,new_scroll,focus_kept,a_font,a_height,flush=True)
   ev("closePanel();openPanel('inv')")
   item=p.locator('.bag5 [data-i="0"]')
   if mob:item.tap()
   else:item.click()
   assert ev("SEL.it===items46[0]")
   app=p.locator('.forge786');app.wait_for()
   before=ev("JSON.stringify({inv:P.inv,eq:P.eq,hp:P.hp,mp:P.mp,es:P.es,load:P.load})")
   app.evaluate('e=>{e.open=true;e.querySelector("summary").focus({preventScroll:true})}')
   ev('renderPanel()');p.wait_for_timeout(60)
   forge_open=app.evaluate('e=>e.open')
   forge_focus=app.locator('summary').evaluate('e=>document.activeElement===e')
   f_font=font(app.locator('.forgeNote786'))
   f_height=app.locator('summary').bounding_box()['height']
   assert before==ev("JSON.stringify({inv:P.inv,eq:P.eq,hp:P.hp,mp:P.mp,es:P.es,load:P.load})"),'inspect changed state'
   ev("SEL=null;renderPanel()")
   item2=p.locator('.bag5 [data-i="1"]')
   if mob:item2.tap()
   else:item2.click()
   assert ev("SEL.it===items46[1]")
   new_closed=not p.locator('.forge786').evaluate('e=>e.open')
   ev("SEL=null;renderPanel()")
   hidden=p.locator('.bag5 [data-i="2"]')
   if mob:hidden.tap()
   else:hidden.click()
   secret=p.locator('.forge786').count()==0 and 'GİZLİ QA' not in p.locator('#tip').inner_text()
   results=dict(priest_cost=exact,priest_free=free['free'],atlas_open=open_kept,atlas_scroll=scroll_kept,atlas_focus=focus_kept,
    filter_top=filtered_top,filter_kept=filter_kept,locked_hidden=no_locked,keyboard_grid=keyboard_scroll,keyboard_moves=keyboard_moves,locked_badge=locked_badge,
    forge_open=forge_open,forge_focus=forge_focus,other_item_closed=new_closed,secret=secret)
   if mob:results['atlas_legible']=a_font>=11.9 and a_height>=43.9;results['forge_legible']=f_font>=11.9 and f_height>=43.9
   print(W,H,json.dumps(results),dict(actual=actual,atlas_scroll=[old_scroll,new_scroll],atlas_font=a_font,atlas_touch=a_height,forge_font=f_font,forge_touch=f_height),flush=True)
   assert not err,err
   if not baseline:assert all(results.values()),results
