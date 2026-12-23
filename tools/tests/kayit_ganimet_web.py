"""Chromium: unreadable primary slot never eclipses another save; exact-centre gold pickup."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

page=(Path(__file__).resolve().parents[2]/'index.html').read_text()
i=page.rfind('})();')
page=page[:i]+"window.slotLootQA=s=>eval(s);"+page[i:]
url='http://127.0.0.1:37296/?lang=tr'
ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36 KulMahzeniAndroid/1'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 with b.new_context(viewport={'width':800,'height':370},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
  c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
  p.add_init_script("""window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}};
    localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
    localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));
    const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function("typeof slotLootQA==='function'")
  ev=lambda s:p.evaluate('s=>slotLootQA(s)',s)
  ev("""{const k=slotKey(0),a=JSON.stringify({cls:'sovalye',name:'Bozuk',lvl:4,charms:{}}),
             b=JSON.stringify({cls:'cadi',name:'Sağlam',lvl:7});
   localStorage.setItem(k,a);localStorage.setItem(slotKey(4),b);setSlot(0);showTitle();} true""")
  assert ev("SLOT===4&&SAVEK===slotKey(4)&&loadSave().name==='Sağlam'")
  assert p.locator('#bCont').is_visible() and 'Sağlam' in p.locator('#bCont').inner_text()
  p.locator('#bSlots').tap()
  p.locator('#slotO [data-sl=s0]').tap()
  assert p.locator('#slotO [data-sl=s0]').get_attribute('aria-pressed')=='true'
  assert ev("SLOT===4&&localStorage.getItem(SAVE_SLOT_PICK)==='4'")
  p.locator('#slotO .slotArchivePlay[data-sl=p0]').tap()
  assert ev("SLOT===4&&localStorage.getItem(SAVE_SLOT_PICK)==='4'&&slotMeta(0).name==='Bozuk'")
  assert 'okunamadı' in p.locator('#slotO [role=status]').inner_text()
  p.locator('[data-sl=x]').tap()
  assert ev("""(()=>{MODE='play';P=newPlayer('sovalye','QA');Z=newZone('dungeon',{floor:1,act:0,alvl:1});
    P.x=3;P.z=3;const old=P.gold;dropGold(17,3,3);const o=Z.ground[0],amount=o.n;o.t=.4;o.vy=null;
    updatePickups(1/60);return Z.ground.length===0&&P.gold===old+amount&&o.x===3&&o.z===3;})()""")
  assert not err,err
  print('Unreadable save preserved, valid slot selected without switching backward; centred gold collected once without NaN.',flush=True)
