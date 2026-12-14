"""Mobile Chromium regression for automatic hints and the actual Rest Stone notebook."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
page=Path(os.getenv('KM_TIP500_HTML',str(root/'index.html'))).read_text()
i=page.rfind('})();')
assert i>0
page=page[:i]+"window.tipQA500=s=>eval(s);"+page[i:]
url='http://127.0.0.1:37280/'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for kind in ('desktop','apk-bridge','apk-no-bridge'):
  native=kind!='desktop'
  ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if native else '')
  with b.new_context(viewport={'width':851,'height':393},has_touch=native,is_mobile=native,user_agent=ua if native else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36',service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page()
   if kind=='apk-bridge':p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
   p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
   errors=[];p.on('pageerror',lambda e:errors.append(e.stack or str(e)))
   p.goto(url,wait_until='domcontentloaded',timeout=45000)
   p.wait_for_function("typeof tipQA500==='function'",timeout=12000)
   ev=lambda s:p.evaluate('s=>tipQA500(s)',s)
   shown=ev("""P=newPlayer('sovalye','QA');PANEL=null;Z={kind:'town'};
    document.body.classList.remove('pnlo10');tip('tip500town','town proof');!!document.querySelector('#xtip.on')""")
   assert shown is (not native),(kind,errors)
   v=ev("""Z={kind:'dungeon',floor:1};
    XTICK.find(f=>f.toString().includes('tipZone472'))();
    document.body.classList.add('dun60');
    tip('tip500floor','dungeon probe');rehBox96('tip500','Guide','Probe',null);
    DIN457.dom();DIN457.ui.classList.add('on');
    [!!document.getElementById('xtip'),!!P.tips?.tip500floor,getComputedStyle(document.getElementById('reh96')).display]""")
   assert v==[False,False,'none'],(kind,v)
   p.locator('#rest457 [data-t="tip"]').count() or ev("DIN457.render();true")
   p.locator('#rest457 [data-t="tip"]').evaluate('el=>el.click()')
   assert p.locator('#rest457 .restBody457 .cd').count()>0
   if os.getenv('KM_TIP500_TACTIC'):assert p.locator('#rest457 .restBody457').get_by_text('İlk temas',exact=True).count() or p.locator('#rest457 .restBody457').get_by_text('First contact',exact=True).count()
   if os.getenv('KM_ROUTE507'):
    expected=ev("Z.ff=1;Z.floor=2;DIN457.render(true);restRoute507(Z)")
    card=p.locator('[data-route507]')
    assert card.count()==1 and '2/50' in card.inner_text()
    assert str(expected['warden']) in card.inner_text() and str(expected['refuge']) in card.inner_text()
    assert '25' in card.inner_text()
    ev("Z.kuyu=true;DIN457.render(true);true")
    assert not card.count()
    ev("Z.kuyu=false;true")
   if os.getenv('KM_TIP505'):
    assert p.locator('#rest457 [data-t="tip"]').get_attribute('aria-pressed')=='true'
    ev("MODE='play';for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');OVC.t=-1000;true")
    p.wait_for_function("tipQA500(\"padOverlay()?.id==='rest457'\")",timeout=7000)
    btn=p.locator('#rest457 [data-t="cb"]')
    ev("DIN457.ui.querySelector('.restBody457').style.overflow='scroll';true")
    btn.focus()
    btn.press('Enter')
    assert btn.get_attribute('aria-pressed')=='true'
    assert btn.evaluate('e=>document.activeElement===e')
    assert p.locator('#rest457 .restBody457').evaluate('e=>e.scrollTop')==0
    ev("DIN457.panel(true);DIN457.panel(false);true")
    p.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
    assert not p.locator('#rest457.on').count()
   ev("""MODE='play';for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');
    DIN457.st=1;DIN457.ui.classList.add('on');document.body.classList.add('rest457');OVC.t=-1000;
    window.qaPad={connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:18},()=>({pressed:false,value:0}))};
    navigator.getGamepads=()=>[window.qaPad];PAD.active=true;PAD.prev=[];
    padMark(DIN457.ui.querySelector('button'));
    if(padOverlay()?.id!=='rest457')throw Error('rest overlay missing');
    window.qaPad.buttons[1].pressed=true;updatePad(.016);
    if(DIN457.st!==3||DIN457.ui.classList.contains('hide')||document.body.classList.contains('rest457')||PFE)throw Error('Back did not clean rest');
    if(padOverlay()?.id==='rest457')throw Error('stale rest overlay');
    true""")
   ev("""DIN457.st=1;DIN457.ui.classList.add('on');document.body.classList.add('rest457');OVC.t=-1000;
    if(padOverlay()?.id!=='rest457')throw Error('rest overlay missing again');
    PANEL='inv';
    window.qaPad.buttons[1].pressed=false;updatePad(.016);
    window.qaPad.buttons[1].pressed=true;updatePad(.016);
    if(PANEL||DIN457.st!==1||!document.body.classList.contains('rest457'))throw Error('nested panel should close first');
    true""")
   ev("""const rest=DIN457.ui,tabs=[...rest.querySelectorAll('.restTabs457 button')],body=rest.querySelector('.restBody457');
    DIN457.tab=tabs[0].dataset.t;DIN457.render(true);
    const press=i=>{window.qaPad.buttons.forEach(b=>b.pressed=false);updatePad(.016);window.qaPad.buttons[i].pressed=true;updatePad(.016);};
    press(4);
    if(DIN457.tab!==tabs.at(-1).dataset.t||PFE!==tabs.at(-1)||tabs.at(-1).getAttribute('aria-pressed')!=='true')throw Error('LB wrap/focus/aria');
    updatePad(.016);if(DIN457.tab!==tabs.at(-1).dataset.t)throw Error('held repeat');
    press(5);if(DIN457.tab!==tabs[0].dataset.t||PFE!==tabs[0]||body.scrollTop)throw Error('RB wrap/focus/reset');
    body.innerHTML='<div style="height:1800px"></div>';
    window.qaPad.axes[3]=1;updatePad(.016);window.qaPad.axes[3]=0;
    if(body.scrollTop<10)throw Error('notebook scroll did not move');
    P.inv=[];PANEL='inv';press(5);
    if(DIN457.tab!==tabs[0].dataset.t)throw Error('nested panel should not change rest tab');
    true""")
   assert not errors,errors
   print(kind,': gamepad Back, nested panel, rest and tips pass',flush=True)
