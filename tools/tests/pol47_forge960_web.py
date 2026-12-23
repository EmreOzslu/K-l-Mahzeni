"""Real native forge tab and preview, isolated synthetic player; no production saves."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os
root=Path(__file__).resolve().parents[2]
html=Path(os.getenv('KM_FORGE47_HTML',root/'index.html')).read_text()
i=html.rfind('})();');assert i>0
html=html[:i]+"window.qa47=s=>eval(s);"+html[i:]
url='http://127.0.0.1:37647/?lang=tr'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
baseline=os.getenv('KM_FORGE47_BASE')=='1'
setup="""(()=>{
 for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer('sovalye','QA Forge');Z=TOWN;P.lvl=16;P.maxFloor=11;ITAB='all';PANEL=null;SEL=null;P.eq={};P.inv=[];
 const gear=(id,name,more={})=>({id,kind:'gear',name,slot:'armor',base:'Demir',rar:2,mods:[{k:'life',v:14}],imp:{},def:{armor:100,eva:25,es:8},il:9,...more});
 const a=gear(9001,'QA Zırh'),b=gear(9002,'QA Eksi',{up:3,upF:-200,def:{armor:100,eva:-10}}),
  secret=gear(9003,'QA SECRET GEAR',{unid:true,up:7,slot:'weapon',imp:{physFlat:15}});
 Object.defineProperty(secret,'unid',{get:()=>true,set(){},enumerable:true,configurable:true});
 P.eq={armor:a,weapon:secret};P.inv=[b];P.gold=150;P.mats={demir:1,ruh:20,kor:9};calcStats();window.items47={a,b,secret};
 UG160.id=a.id;openX('tezgah');return 1;
})()"""
def interact(loc,p,mob):
 loc.evaluate("e=>e.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})")
 p.wait_for_timeout(450)
 if mob:loc.tap()
 else:loc.click()
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for W,H,mob in [(1152,700,False),(568,320,True)]:
  if os.getenv('KM_FORGE47_WIDTH') not in (None,str(W)):continue
  with b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,service_workers='block',device_scale_factor=1) as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();p.set_default_timeout(30000);err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
    const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('fixture');""")
   p.goto(url,wait_until='domcontentloaded',timeout=60000);p.wait_for_function("typeof qa47==='function'")
   ev=lambda s:p.evaluate('s=>qa47(s)',s)
   assert ev(setup)
   p.add_style_tag(content='#panel{animation:none!important;transition:none!important}')
   interact(p.locator('#pTabs [data-tab="u"]'),p,mob)
   assert ev("PANEL==='x'&&XK==='tezgah'&&PTAB==='u'")
   wrap=p.locator('.ug160');prev=p.locator('.prev960');prev.wait_for()
   initial=prev.inner_text()
   insufficient='Eksik: 50 G' in initial and 'Eksik: 1' in initial and 'Başarıda kalan: -' not in initial
   clearly_labeled='Eldeki / Gereken' in initial and prev.locator('.prevGrid960 strong[aria-label]').count()==2
   guaranteed='Başarısızlık net bedeli' not in initial and 'Deneme başarısız olursa' not in initial
   disabled=p.locator('[data-ugo]').is_disabled()
   no_secret='QA SECRET GEAR' not in wrap.evaluate('e=>e.outerHTML')
   hidden_badge=ev("!cellHTML(items47.secret).includes('up160')")
   # Invalid material balance must remain invalid (not silently displayed as 0).
   ev("P.gold=9000;P.mats.demir=NaN;renderPanel()")
   prev.wait_for()
   invalid='Bakiye okunamadı' in prev.inner_text() and '— / 2' in prev.inner_text() and '— demir' in wrap.locator('.ugn').inner_text() and p.locator('[data-ugo]').is_disabled()
   # Real selected negative legacy chance: effective probability is zero and
   # negative stat deltas do not get a false positive prefix.
   ev("P.mats.demir=40;renderPanel()")
   interact(wrap.locator('[data-ug="9002"]'),p,mob)
   assert ev("UG160.id===9002")
   prev.wait_for()
   low=prev.inner_text();native=wrap.locator('.ugn').inner_text()
   effective='Başarı %0' in low and 'Başarı %0' in native and '%-110' not in low+native
   signed=prev.locator('.prevGrid960 em.loss960').count()>0 and '+-' not in low and '+−' not in low
   conditional='Denemenin net bedeli: 16 A' in low and 'Bu deneme başarılı olamaz' in low and 'Bu deneme başarılı olamaz' in native and 'Başarıda kalan' not in low
   check=ev("""(()=>{const a=JSON.stringify([P.gold,P.mats,P.inv,P.eq]),r=ONIZ960.preview(items47.b,P);return {same:a===JSON.stringify([P.gold,P.mats,P.inv,P.eq]),chance:r.chance,cost:r.costs[0].need,refund:r.costs[0].refund}})()""")
   assert check['same'] and check['cost']==3200 and check['refund']==1600,check
   # Hidden equipped malformed legacy item stays selectable for inspection only.
   interact(wrap.locator('[data-ug="9003"]'),p,mob)
   assert ev("UG160.id===9003")
   hidden_selection=p.locator('.prev960').count()==0 and p.locator('[data-ugo]').count()==0 and 'QA SECRET GEAR' not in wrap.evaluate('e=>e.outerHTML')
   # Healthy actual native upgrade, exact payment; zero chance failure keeps item
   # at +3 and refunds exactly half. No actual player account is involved.
   ev("P.gold=9000;P.mats={demir:40,ruh:20,kor:9};renderPanel()")
   interact(wrap.locator('[data-ug="9001"]'),p,mob)
   prev.wait_for()
   assert '90 A / 2 A' in prev.inner_text()
   interact(wrap.locator('[data-ugo]'),p,mob)
   success=ev("items47.a.up===1&&P.gold===8800&&P.mats.demir===38")
   ev("P.gold=9000;P.mats={demir:40,ruh:20,kor:9};renderPanel()")
   interact(wrap.locator('[data-ug="9002"]'),p,mob)
   interact(wrap.locator('[data-ugo]'),p,mob)
   failed=ev("items47.b.up===3&&P.gold===7400&&P.mats.demir===36&&P.mats.ruh===19")
   results=dict(insufficient=insufficient,labels=clearly_labeled,guaranteed=guaranteed,disabled=disabled,
    no_secret=no_secret,hidden_badge=hidden_badge,invalid=invalid,effective=effective,signed=signed,
    conditional=conditional,hidden_selection=hidden_selection,success=success,refund=failed)
   print(W,H,json.dumps(results),{'initial':initial,'zero_chance':low,'native':native,'check':check},flush=True)
   assert not err,err
   if not baseline:assert all(results.values()),results
