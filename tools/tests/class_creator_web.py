"""Class card/preview and small viewport fit on the built creator, without save writes."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_CREATOR_ROOT',Path(__file__).resolve().parents[2]))
# Current explicit release roster includes x710 Shadow Hunter and x711 Blood Priest.
PLAYABLE=('sovalye','cadi','avci','rahip')
html=(root/'index.html').read_text()
d=os.getenv('KM_CREATOR_PATCH')
if d:
 for f in ['src/js/cekirdek/10_main.js','src/js/x/489_slop2.js','src/js/x/178_yolcu_kaydi.js','src/css/489_slop2.css','src/css/99_zz174_secim.css']:
  f=Path(f);old=(root/f).read_text();new=(Path(d)/f.name).read_text()
  if old in html:html=html.replace(old,new,1)
  else:assert new in html,f
i=html.rfind('})();')
html=html[:i]+"window.creatorQA=s=>eval(s);"+html[i:]
with sync_playwright() as w,w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 for profile,width,height,language in [('apk',667,320,'tr'),('mobile',851,393,'en'),('desktop',1440,900,'tr')]:
  native=profile!='desktop'
  url='http://127.0.0.1:37285/?lang='+language
  ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if profile=='apk' else '') if native else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36'
  with b.new_context(viewport={'width':width,'height':height},has_touch=native,is_mobile=native,user_agent=ua,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   if profile=='apk':p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
   p.goto(url,wait_until='domcontentloaded',timeout=40000)
   p.wait_for_function("typeof creatorQA==='function'")
   ev=lambda s:p.evaluate('s=>creatorQA(s)',s)
   p.locator('#bNew').click()
   p.locator('#createO:not(.hide)').wait_for()
   p.wait_for_function("""!creatorQA("gBlocked(document.querySelector('#clsCards button'))")""")
   assert p.locator('#clsCards button:visible').count()==8
   assert not p.locator('#soon489').count()
   assert p.locator('#clsCards .soon406').count()==8-len(PLAYABLE)
   assert p.locator('#clsCards .soon406:disabled').count()==0
   cards=p.locator('#clsCards button')
   keys=cards.evaluate_all('es=>es.map(e=>e.dataset.cls)')
   m=p.locator('#createO .cr').bounding_box()
   assert m['x']>=0 and m['y']>=0 and m['x']+m['width']<=width+1 and m['y']+m['height']<=height+1,m
   cell=p.locator('#clsCards').bounding_box()
   assert cell['width']>200 and cell['height']>35,cell
   p.locator('#cName').fill('Kül Provası')
   for k in keys:
    card=p.locator(f'#clsCards [data-cls="{k}"]')
    card.scroll_into_view_if_needed()
    if native: card.tap()
    else: card.click()
    assert card.get_attribute('aria-pressed')=='true',k
    assert (not p.locator('#cGo').is_disabled())==(k in PLAYABLE),k
    pane=p.locator('#createO .cr')
    pane.evaluate('e=>e.scrollTop=0')
    assert pane.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    detail=p.locator('#clsInfo > details')
    assert detail.evaluate('e=>e.open')
    assert detail.locator('.skill523:visible').count()==min(4,ev(f"CLASSES['{k}'].sk.length"))
    more=detail.locator('.moreSkills523 summary')
    if more.count():
     if native:more.tap()
     else:more.click()
    assert detail.locator('[role="meter"]').count()==4
    assert detail.locator('.skill523').count()==ev(f"CLASSES['{k}'].sk.length")
    assert detail.locator('.skill523').last.locator('b').inner_text()
    detail.locator('.skill523').last.scroll_into_view_if_needed()
    q=detail.locator('.skill523').last.bounding_box()
    assert q['y']+q['height']<=height+1,q
    if k not in PLAYABLE:
     p.locator('#cGo').evaluate('e=>e.onclick()')
     assert ev("MODE==='create'") and ev("classPlayable406(P?.cls)")
   assert p.locator('#cName').input_value()=='Kül Provası'
   assert not err,err
   print(profile,language,(width,height),'8 previews, 4 locked, all skill cards reachable, creator bounds',m,flush=True)
