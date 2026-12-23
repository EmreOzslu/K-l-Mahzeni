from pathlib import Path
import os
from hashlib import sha256
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright,expect
root=Path(os.environ.get('KM_BETA_PACKAGE',Path(__file__).resolve().parents[1]/'out-beta')).resolve()
origin='https://beta-game.test'
scope=sha256(b'fixture-owner').hexdigest()
html=(root/'index.html').read_text().replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->',f'<meta name="km-beta-save-scope" content="{scope}"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>')
assert 'km-beta-save-scope' in html
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 for label,width,height,mobile in [('iphone',844,390,True),('desktop',1366,768,False)]:
  context=b.new_context(viewport={'width':width,'height':height},has_touch=mobile,is_mobile=mobile,user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1' if mobile else None,service_workers='block')
  seen=set();writes=[]
  def route(r):
   u=urlsplit(r.request.url);p=unquote(u.path)
   if u.hostname!='beta-game.test': r.abort();return
   if p=='/': r.fulfill(body=html,content_type='text/html');return
   if p=='/api/account':r.fulfill(json={'accountId':'fixture-owner','email':'owner@example.test','isAdmin':True});return
   if p.startswith('/api/saves/'):
    if r.request.method!='GET':writes.append(r.request.method);r.fulfill(status=405,body='');return
    if r.request.headers.get('x-km-save-account')!='fixture-owner':r.fulfill(status=409,body='');return
    seen.add(p);r.fulfill(json={'rev':0,'data':None},headers={'X-KM-Save-Account':'fixture-owner'});return
   t=(root/p.lstrip('/')).resolve()
   if t.is_relative_to(root) and t.is_file():r.fulfill(path=t);return
   if p in ['/signin.html','/yonetim']:r.fulfill(body='<h1>Redirected to sign in</h1>',content_type='text/html');return
   r.fulfill(status=404,body='')
  context.route('**/*',route);context.route_web_socket('**/*',lambda _:None)
  p=context.new_page(); e=[];p.on('pageerror',lambda a:e.append(str(a)))
  p.goto(origin+'/?giris=1',wait_until='domcontentloaded',timeout=35000)
  try:
   expect(p.locator('#startO')).to_be_visible(timeout=25000)
  except:
   print('BODY',p.locator('body').inner_text()[:1200],flush=True);print('ERRORS',e,flush=True);raise
  expect(p.locator('#ashCloud145Status')).to_contain_text('Karakterler Brorest bulutundan gelir.',timeout=25000)
  expect(p.locator('#bNew')).to_be_enabled();expect(p.locator('#bSlots')).to_be_enabled()
  p.locator('#bNew').click()
  expect(p.locator('#createO')).to_be_visible();assert not e,e
  assert seen=={f'/api/saves/{i}' for i in range(16)},seen
  assert not writes,writes
  print(label,'url',p.url, 'scope',p.evaluate('Boolean(window.__kmVerifiedSaveScope)'), 'title',p.title(),'errors',e,'play',p.locator('#startO button:visible').all_text_contents()[:18],flush=True)
  context.close()
