"""Real game boot in Chromium: system/app locale, device graphics, saved preferences."""
import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright

html=(Path(__file__).resolve().parents[2]/'index.html').read_text()
end=html.rfind('})();')
html=html[:end]+"window.deviceQA489=s=>eval(s);"+html[end:]
ANDROID='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
NATIVE=ANDROID+' KulMahzeniAndroid/1'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
url='http://device.test/'
# 1112: çözünürlük kipi tektir; cihaz seçimi ölçümle yapılır, eski Android otomatiği kapalıdır.
cases=[
 (NATIVE,'en-US','tr-TR,en-US',8,{},'',('tr','auto','auto','mid','dengeli',False)),
 (ANDROID,'tr-TR','',2,{},'',('tr','auto','auto','low','dengeli',False)),
 (ANDROID,'en-US','',8,{},'',('en','auto','auto','mid','dengeli',False)),
 (NATIVE,'tr-TR','en-GB',2,{'lang':'tr','q':'high','netlik':'ultra'},'',('tr','tr','high','high','dengeli',False)),
 (ANDROID,'de-DE','',8,{'lang':'auto','q':'low'},'',('en','auto','low','low','dengeli',False)),
 (NATIVE,'tr-TR','tr-TR',8,{'lang':'tr'},'?lang=en',('en','tr','auto','mid','dengeli',False)),
]
with sync_playwright() as pw:
 with pw.chromium.launch(**opts) as b:
  for agent,locale,os_locales,mem,saved,query,expected in cases:
   with b.new_context(viewport={'width':851,'height':393},device_scale_factor=3,has_touch=True,is_mobile=True,user_agent=agent,locale=locale,service_workers='block') as c:
    c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.is_navigation_request() else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.add_init_script("""const x="""+json.dumps([os_locales,mem,saved])+""";
     Object.defineProperty(navigator,'deviceMemory',{value:x[1]});
     if(x[0])window.KMAndroid={systemLocales(){return x[0]},vibrate(){},setOrientation(){}};
     if(!localStorage.getItem('km2set'))localStorage.setItem('km2set',JSON.stringify(x[2]));
     """)
    p.goto(url+query,wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof deviceQA489==='function'")
    def state():
     return tuple(p.evaluate("""()=>deviceQA489('[LANG12,langMode489(),SET.q,QL,mode132(),auto474()]')"""))
    assert state()==expected,(state(),expected)
    assert p.locator('html').get_attribute('lang')==expected[0]
    assert p.evaluate("()=>deviceQA489('landscapeText87()')")== (expected[0]=='tr')
    assert p.evaluate("""()=>deviceQA489(`setHTML().includes('data-lang12="auto"')`)""")
    if query:
     with p.expect_navigation():
      p.evaluate("""()=>{const b=document.createElement('button');b.dataset.lang12='auto';document.body.append(b);b.click()}""")
     p.wait_for_function("()=>typeof deviceQA489==='function'")
     assert state()[:2]==('tr','auto') and not p.url.endswith(query)
    assert not errors,errors
    print('PASS',expected,flush=True)
