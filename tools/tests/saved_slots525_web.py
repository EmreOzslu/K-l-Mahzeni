"""Saved-character shelf: mobile safe box, independent vertical scrolling and safe actions."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('KM_SLOT_ROOT') or Path(__file__).resolve().parents[2])
page=(root/'index.html').read_text()
if os.getenv('KM_SLOT_CSS'):
 page=page.replace('</head>','<style>'+Path(os.environ['KM_SLOT_CSS']).read_text()+'</style></head>',1)
i=page.rfind('})();');assert i>0
page=page[:i]+'window.slotQA=x=>eval(x);'+page[i:]
url='http://127.0.0.1:37289/?lang=tr'
args={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):args['executable_path']=os.environ['KM_CHROMIUM']
ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
with sync_playwright() as pw,pw.chromium.launch(**args) as b:
 for w,h in [(851,393),(640,320),(568,255),(390,844),(1440,900)]:
  phone=w<1000
  with b.new_context(viewport={'width':w,'height':h},is_mobile=phone,has_touch=phone,user_agent=ua if phone else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36',service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
    const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   p.goto(url,wait_until='domcontentloaded',timeout=45000);p.wait_for_function("typeof slotQA==='function'",timeout=35000)
   ev=lambda s:p.evaluate('s=>slotQA(s)',s)
   ev("""{for(let k=0;k<15;k++)localStorage.setItem(slotKey(k),JSON.stringify({
    name:'UzunAdÇokUzunKayıtAdı'+k,cls:k===6?'arbalet':k%2?'sovalye':'cadi',lvl:100,floor:50,ilah:k%4===0?99:0,t:Date.now()
   }));} showTitle();true""")
   if w==851:
    p.wait_for_timeout(650)
    p.locator('#bSlots').tap(timeout=14000)
   else:ev("showSlots('');true")
   panel=p.locator('#slotO .slw');grid=p.locator('#slotO .slg');cl=panel.bounding_box();g=grid.bounding_box()
   assert cl and g and 0<=cl['x']<w and 0<=cl['y']<h and cl['x']+cl['width']<=w+1 and cl['y']+cl['height']<=h+1,(w,h,cl)
   assert g['height']>=120 and g['y']+g['height']<=h+1,(w,h,g)
   assert grid.evaluate('e=>e.scrollWidth<=e.clientWidth+1'),(w,h)
   assert grid.locator('.slc').count()==16 and grid.locator('[data-sl="p6"]').is_disabled()
   assert all(x<=w+1 for x in grid.locator('.slc').evaluate_all('es=>es.map(e=>e.getBoundingClientRect().right)'))
   if phone:assert p.locator('[data-sl=d0]').bounding_box()['height']>=44
   grid.locator('[data-sl=n15]').scroll_into_view_if_needed()
   n=grid.locator('[data-sl=n15]').bounding_box()
   assert n and n['y']>=g['y']-1 and n['y']+n['height']<=g['y']+g['height']+1,(w,h,n,g)
   assert ev("!!slotMeta(0)&&!!slotMeta(6)&&!slotMeta(15)")
   if w>=h:
    btn=p.locator('#slotO [data-sl=x]')
    btn.tap(timeout=12000) if phone else btn.click(timeout=12000)
    assert not panel.is_visible()
   assert not errors,errors
   print(w,h,'16 slots fit or scroll inside; locked slot remains inaccessible; saves unchanged',flush=True)
