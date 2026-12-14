"""Verify the real loading screen receives the right bundled art in browser/APK profiles."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
assert i>0
page=page[:i]+'window.qa514=s=>eval(s);'+page[i:]
url='http://127.0.0.1:37282/'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for kind,floor,art in [('web',7,'muhur-02.webp'),('apk',24,'muhur-05.webp'),('web',27,'muhur-06.webp'),('apk',44,'muhur-09.webp'),('apk',48,'g-03.webp'),('web',50,'g-03.webp')]:
  ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if kind=='apk' else '')
  with b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
   def route(r):
    target=r.request.url
    if target==url:return r.fulfill(body=page,content_type='text/html; charset=utf-8')
    if target==url+'assets/artbook/'+art:return r.fulfill(path=root/'assets/artbook'/art,content_type='image/webp')
    return r.abort()
   c.route('**/*',route)
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
    const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   if kind=='apk':p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
   p.goto(url,wait_until='domcontentloaded',timeout=45000);p.wait_for_function("typeof qa514==='function'")
   p.evaluate('s=>qa514(s)',f"P=newPlayer('sovalye','QA');MODE='play';Z={{kind:'dungeon',floor:1}};enterFloor({floor});true")
   sel=f'#kmWellLoad297[data-destination="floor-{floor}"]'
   assert p.locator(sel).is_visible(),(kind,errors)
   p.wait_for_function("([sel,art])=>document.querySelector(sel)?.style.getPropertyValue('--load-art297').includes(art)",arg=[sel,art],timeout=2200)
   assert p.locator(sel+' cite').inner_text()
   assert not errors,errors
   print(kind,floor,art,'decoded by actual loading overlay')
