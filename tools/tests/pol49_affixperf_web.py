"""Real inventory affix watcher A/B: one timer, one scan on change, actual same-ID Find."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os
root=Path(__file__).resolve().parents[2]
html=Path(os.getenv('KM_AFFIX49_HTML',root/'index.html')).read_text()
i=html.rfind('})();');assert i>0
html=html[:i]+'window.qa49=s=>eval(s);'+html[i:]
url='http://127.0.0.1:37949/?lang=tr'
baseline=os.getenv('KM_AFFIX49_BASE')=='1'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
init="""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
 const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
 Element.prototype.requestFullscreen=()=>Promise.reject('fixture');
 const Q=window.qaAffix49={active:new Set(),max:0,callbacks:0,inside:false,scans:0,current:0,maxScans:0};
 const set=window.setTimeout.bind(window),clear=window.clearTimeout.bind(window),query=Element.prototype.querySelectorAll;
 window.setTimeout=function(f,ms,...args){
  if(typeof f==='function'&&ms===500&&String(f).includes('#av964')&&String(f).includes('inventoryCells')){
   let id;id=set((...v)=>{Q.active.delete(id);Q.inside=true;Q.callbacks++;Q.current=0;try{return f(...v)}finally{Q.inside=false;Q.maxScans=Math.max(Q.maxScans,Q.current);}},ms,...args);
   Q.active.add(id);Q.max=Math.max(Q.max,Q.active.size);return id;
  }return set(f,ms,...args);
 };
 window.clearTimeout=id=>{Q.active.delete(id);return clear(id)};
 Element.prototype.querySelectorAll=function(s){if(Q.inside&&this.id==='pBody'&&s==='.bag5 [data-i]'){Q.scans++;Q.current++;}return query.apply(this,arguments);};
"""
setup="""(()=>{
 for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer('sovalye','QA49');Z=TOWN;P.lvl=20;P.maxFloor=10;P.eq={};P.inv=[];PANEL=null;SEL=null;ITAB='all';P.cur.wis=0;
 for(let i=0;i<48;i++){const it=makeGear(12,2,['helm','boots','armor','gloves'][i%4]);it.id=91000+i;it.unid=false;it.name='QA item '+i;it.nw=0;it.mods=i%4===0?[{k:'fireRes',v:18},{k:'life',v:25}]:[{k:'life',v:9}];P.inv.push(it);}
 window.qaUnlocked49=false;
 const hidden=P.inv[1];hidden.name='QA_SECRET_49';hidden.mods=[{k:'fireRes',v:9999},{k:'life',v:9999}];
 Object.defineProperty(hidden,'unid',{get:()=>window.qaUnlocked49?false:true,set(){},enumerable:true,configurable:true});
 calcStats();AVCI964.store({goals:[{k:'fireRes',v:15},{k:'life',v:25}],all:true});openPanel('inv');return 1;
})()"""
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for W,H,mob in [(1152,700,False),(568,320,True)]:
  if os.getenv('KM_AFFIX49_WIDTH') not in (None,str(W)):continue
  with b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,service_workers='block',device_scale_factor=1) as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();p.set_default_timeout(30000);err=[];p.on('pageerror',lambda e:err.append(str(e)));p.add_init_script(init)
   p.goto(url,wait_until='domcontentloaded',timeout=90000);p.wait_for_function("typeof qa49==='function'")
   ev=lambda s:p.evaluate('s=>qa49(s)',s)
   assert ev(setup)
   p.add_style_tag(content='#panel,.tipw{animation:none!important;transition:none!important}')
   p.locator('#av964 summary').wait_for();p.locator('#av964').evaluate('e=>e.open=true');p.wait_for_timeout(100)
   initial=p.locator('.bag5 [data-av964]').count()
   assert initial==12,initial
   hidden_ok='QA_SECRET_49' not in p.locator('#av964').inner_text() and p.locator('.bag5 [data-i="1"]').get_attribute('data-av964') is None
   assert p.evaluate('qaAffix49.active.size')==1
   # Real repeated renderPanel calls with native observer deliveries, one turn
   # per redraw. Old disconnected watchers pile up until their first tick.
   p.evaluate("""async()=>{qaAffix49.max=qaAffix49.active.size;for(let i=0;i<12;i++){qa49('renderPanel()');await Promise.resolve();await Promise.resolve();}}""")
   p.locator('#av964 summary').wait_for()
   rapidMax=p.evaluate('qaAffix49.max')
   p.wait_for_timeout(650)
   assert p.evaluate('qaAffix49.active.size')==1
   # Stable watcher preserves the existing detail node and display.
   p.evaluate("window.qaDetail49=document.querySelector('#av964');qaAffix49.scans=qaAffix49.callbacks=qaAffix49.maxScans=0")
   p.wait_for_timeout(1100)
   stable=p.evaluate("({scans:qaAffix49.scans,callbacks:qaAffix49.callbacks,maxScans:qaAffix49.maxScans,same:qaDetail49===document.querySelector('#av964')})")
   assert stable['callbacks']>=1 and stable['scans']==stable['callbacks'] and stable['same'],stable
   # Native hidden item identifies while the panel is paused; confirm marks and
   # shortlist immediately on the same 500ms cadence, not a second scan.
   p.evaluate("qaAffix49.maxScans=0;qaAffix49.scans=0;qaAffix49.callbacks=0;qaUnlocked49=true")
   p.wait_for_function("document.querySelector('.bag5 [data-i=\"1\"]')?.dataset.av964==='2'")
   changed=p.evaluate("({maxScans:qaAffix49.maxScans,scans:qaAffix49.scans,callbacks:qaAffix49.callbacks})")
   assert p.locator('.bag5 [data-av964]').count()==13
   identified_ok='QA_SECRET_49' in p.locator('#av964').inner_text()
   # Same ID and match count but actual object swapped. Old stamp is unchanged
   # and native Find refuses the stale reference. Updated watcher must rebuild.
   p.evaluate("window.qaBefore49=document.querySelector('#av964')")
   ev("P.inv[0]={...P.inv[0],name:'QA replacement same ID'}")
   p.wait_for_timeout(650)
   newDetail=p.evaluate("qaBefore49!==document.querySelector('#av964')")
   newName='QA replacement same ID' in p.locator('#av964').inner_text()
   p.locator('#av964').evaluate('e=>e.open=true')
   before=ev("JSON.stringify({inv:P.inv,eq:P.eq,hp:P.hp,mp:P.mp,es:P.es})")
   find=p.locator('.avList964 .avItem964 button').first
   find.scroll_into_view_if_needed();p.wait_for_timeout(150)
   if mob:find.tap()
   else:find.click()
   focus=p.evaluate("document.activeElement?.matches('.bag5 [data-i=\"0\"]')") and ev('SEL===null')
   stateSame=before==ev("JSON.stringify({inv:P.inv,eq:P.eq,hp:P.hp,mp:P.mp,es:P.es})")
   result=dict(hidden=hidden_ok,identified=identified_ok,rapidMax=rapidMax,stable=stable,changed=changed,newDetail=newDetail,newName=newName,focus=focus,stateSame=stateSame)
   print(W,H,json.dumps(result),flush=True)
   assert hidden_ok and identified_ok and stateSame and not err,(result,err)
   if not baseline:assert rapidMax==1 and changed['maxScans']==1 and newDetail and newName and focus,result
