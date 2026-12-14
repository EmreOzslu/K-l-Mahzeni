"""Escape closes only the top Rest Stone layer, through real Chromium keyboard input."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_ESC_ROOT',str(Path(__file__).resolve().parents[2])))
page=Path(os.getenv('KM_ESC_HTML',str(root/'index.html'))).read_text()
base=page
patch=os.getenv('KM_ESC_PATCH')
variants=[(False,base),(True,base.replace((root/'src/js/cekirdek/10_main.js').read_text(),Path(patch).read_text(),1))] if patch else [(True,base)]
for fixed,page in variants:
 i=page.rfind('})();')
 assert i>0
 page=page[:i]+"window.restEscapeQA=s=>eval(s);"+page[i:]
 url='http://127.0.0.1:37280/'
 opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
 if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 with sync_playwright() as w,w.chromium.launch(**opts) as b:
  for kind,language in (('web','tr'),('apk-bridge','en')):
   url='http://127.0.0.1:37280/?lang='+language
   native=kind!='web'
   ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if native else '')
   with b.new_context(viewport={'width':851,'height':393},has_touch=native,is_mobile=native,user_agent=ua if native else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36',service_workers='block') as c:
    c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page()
    if kind=='apk-bridge':p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
    p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
    errors=[];p.on('pageerror',lambda e:errors.append(e.stack or str(e)))
    p.goto(url,wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("typeof restEscapeQA==='function'",timeout=12000)
    ev=lambda s:p.evaluate('s=>restEscapeQA(s)',s)

    p.wait_for_function("()=>typeof restEscapeQA==='function'")
    ev("""for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');
     MODE='play';PANEL=null;P=newPlayer(PROBECLASS,'QA');
     P.x=3;P.z=3;Z={kind:'dungeon',floor:2,ff:2,enemies:[],safe268:{r:{x:1,y:1,w:4,h:4},x:3,y:3}};
     document.body.classList.toggle('mob',MOBILE);
     document.querySelector('#hud').classList.remove('hide');
     DIN457.toggle();DIN457.tick(4);true""".replace('PROBECLASS',repr('cadi' if language=='en' else 'sovalye')).replace('MOBILE',str(native).lower()))
    rest=p.locator('#rest457.on')
    rest.wait_for()
    assert rest.evaluate("element=>getComputedStyle(element).display")==('grid' if native else 'flex')
    p.wait_for_function("getComputedStyle(document.querySelector('#hud')).opacity==='0'")
    ev("""openPanel('inv');OVC={t:performance.now()+3000,el:DIN457.ui};true""")
    assert ev("PANEL==='inv'&&DIN457.st===2")
    p.keyboard.press('Escape')
    assert ev("!PANEL")
    assert ev('DIN457.st')==(2 if fixed else 3)
    if fixed:
     assert rest.count()==1
     # Next independent keypress can stand as before.
     p.keyboard.press('Escape')
     assert ev('DIN457.st')==3
    assert not errors,errors
    print(kind,'fixed: Escape consumed once' if fixed else 'baseline: one Escape closes two layers',flush=True)
