"""Built-game smith discovery and read-only catalog, tested with actual pointer/touch."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_SMITH_ROOT',Path(__file__).resolve().parents[2]))
base=(root/'index.html').read_text()
assert 'const KMEQUIP200=' in base and 'const KMI541=' in base
live=True
i=base.rfind('})();');assert i>0
html=base[:i]+'window.smithQA530=s=>eval(s);'+base[i:]
args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
with sync_playwright() as w,w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=args) as b:
 for kind,lang,width,height in [('phone','tr',667,320),('desktop','en',1440,900)]:
  phone=kind=='phone'
  url=f'http://127.0.0.1:37302/?lang={lang}'
  ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36 KulMahzeniAndroid/1' if phone else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36'
  with b.new_context(viewport={'width':width,'height':height},has_touch=phone,is_mobile=phone,user_agent=ua,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   if phone:p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
   p.goto(url,wait_until='domcontentloaded',timeout=45000)
   p.wait_for_function("typeof smithQA530==='function'")
   ev=lambda s:p.evaluate('s=>smithQA530(s)',s)
   ev("""for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7'))if(!['panel','rcO'].includes(e.id))e.style.setProperty('display','none','important');
     MODE='play';PANEL=null;P=newPlayer('sovalye','QA');Z=TOWN;const smith=Z.inter.find(k=>k.npc==='smith');
     P.x=smith.x;P.z=smith.z; document.querySelector('#hud').classList.remove('hide');
     if(MOBILE)document.body.classList.add('mob','hud-mob');
     const ctx=document.querySelector('#ctx');ctx.style.display='block';ctx.textContent='Demirci';true""")
   before=ev('JSON.stringify([P.gold,P.inv,P.eq,P.mats])')
   hit=lambda loc:loc.tap(timeout=6000) if phone else loc.click(timeout=6000)
   if phone:hit(p.locator('#ctx'))
   else:p.keyboard.press('KeyF')
   assert ev("PANEL==='npc'&&NPCK==='smith'")
   entry=p.locator('[data-smith530]')
   assert ('Ekipman Kataloğu' if phone else 'Equipment Catalogue')==entry.inner_text()
   p.wait_for_function("!smithQA530(\"gBlocked(document.querySelector('[data-smith530]'))\")")
   hit(entry)
   box=p.locator('#rcO .smith530');box.wait_for()
   p.wait_for_function("!smithQA530(\"gBlocked(document.querySelector('.smith530'))\")")
   q=box.bounding_box()
   assert q['x']>=0 and q['y']>=0 and q['x']+q['width']<=width+1 and q['y']+q['height']<=height+1,q
   assert box.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
   def state(kind='prototype'):
    return ev(f"SMITH530.items('sovalye','weapon','{kind}',false).length")
   assert state()==40
   assert box.locator('.tile530').count()==15
   assert box.locator('.tile530 .gear541').count()==15
   assert box.locator('.tile530 .gear541').first.bounding_box()['width']==21
   assert '40' in box.locator('output').inner_text()
   hit(box.locator('[data-s530="next"]'))
   assert '2/3' in box.locator('output').inner_text()
   box.locator('[data-s530="sort"]').select_option('down')
   assert box.locator('.tile530').first.locator('small').inner_text().endswith('5')
   model=box.locator('[data-model530]').first
   hit(model)
   assert model.get_attribute('aria-pressed')=='true'
   assert box.locator('.preview530').locator('*').count()>0
   if live: assert box.locator('.preview530 canvas').count()==1
   box.locator('[data-s530="class"]').select_option('cadi')
   box.locator('[data-s530="slot"]').select_option('helm')
   assert '30' in box.locator('output').inner_text()
   box.locator('[data-s530="tab"]').select_option('live')
   assert '50' in box.locator('output').inner_text()
   assert box.locator('.tile530').first.locator('small').inner_text().startswith('Eşya seviyesi 100' if phone else 'Item level 100')
   if live:
    assert box.locator('[data-model530]').count()==15
    hit(box.locator('[data-model530]').first)
    assert box.locator('.preview530 canvas').count()==1
   hit(box.locator('.bar530 button:visible').last)
   assert p.locator('#rcO.hide').count() and ev("PANEL==='npc'&&NPCK==='smith'")
   assert ev('JSON.stringify([P.gold,P.inv,P.eq,P.mats])')==before
   ev("""P.inv.push({id:99123,kind:'gear',slot:'armor',name:'QA zırh',base:'Bronz Zırh',rar:1,mods:[],imp:{},il:1,cls:'sovalye'}); openPanel('inv');true""")
   assert p.locator('.inv5 .gear541').count()>=1
   gear=p.locator('.inv5 .gear541').last
   assert gear.bounding_box()['width']>=14
   assert gear.get_attribute('aria-hidden')=='true'
   assert ev("""(()=>{const a={kind:'gear',slot:'armor',base:'QA',name:'A',unid:true};
      const b={...a,name:'B'};
      return iconSVG(a)===iconSVG(b)&&!iconSVG({kind:'waystone'}).includes('gear541')&&
       KMI541.pick({id:'knight-armor-0-0'},'sovalye','','armor')!==KMI541.pick({id:'knight-armor-1-0'},'sovalye','','armor')&&
       KMI541.pick({id:'knight-armor-0-0'},'sovalye','','armor')!==KMI541.pick({id:'witch-armor-1-1'},'cadi','','armor')})()""")
   assert not errors,errors
   print(kind,lang,'actual renderer' if live else 'contract fixture',': smith entry, fit, counts, sort, preview, close and no item writes',flush=True)
