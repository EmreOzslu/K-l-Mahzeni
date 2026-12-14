"""Exercise owner recovery screens using mocked Firebase and no real emails."""
import json, os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
base='http://beta.test'
here=Path(__file__).resolve().parent
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox']) as b:
 p=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 calls=[]
 state={'signed':False,'mode':'wrong','admin':True}
 def mock(r):
  u=urlsplit(r.request.url); k=u.path
  if k=='/':
   r.fulfill(body='<h1>Tester game</h1>',content_type='text/html');return
  if k=='/yonetim':
   r.fulfill(path=here/'signin.html');return
  if k.startswith('/signin.'):
   r.fulfill(path=here/k.lstrip('/'));return
  if k in ('/api/account','/api/auth/config','/api/session','/api/admin/access','/api/admin/requests'):
   if k=='/api/account': code,data=(200,{'isAdmin':state['admin'],'email':'owner@example.test'}) if state['signed'] else (401,{'error':'unauthenticated'})
   elif k=='/api/auth/config': code,data=200,{'googleEnabled':False,'apiKey':'fake'}
   elif k=='/api/session':
    calls.append((k,r.request.headers.get('x-km-owner-login')));state['signed']=True;code,data=200,{'isAdmin':state['admin'],'expiresIn':900,'landing':'/yonetim' if state['admin'] else '/'}
   else: code,data=200,{'items':[]}
   r.fulfill(status=code,json=data);return
  if u.hostname=='identitytoolkit.googleapis.com':
   body=r.request.post_data_json
   action=k.split(':')[-1]
   if action=='sendOobCode': calls.append((action,body));code,data=(400,{'error':{'message':'EMAIL_NOT_FOUND'}}) if body['email']=='absent@example.test' else (200,{})
   elif action=='signInWithPassword': code,data=(400,{'error':{'message':'INVALID_LOGIN_CREDENTIALS'}}) if state['mode']=='wrong' else (200,{'localId':'owner-fake','idToken':'mock'})
   elif action=='signUp':code,data=400,{'error':{'message':'EMAIL_EXISTS'}}
   elif action=='lookup':code,data=200,{'users':[{'emailVerified':True}]}
   else:raise AssertionError(action)
   r.fulfill(status=code,json=data,headers={'access-control-allow-origin':'*'});return
  r.fulfill(status=404,body='')
 p.route('**/*',mock)
 p.goto(base+'/signin.html?mode=owner')
 expect(p.locator('h1')).to_have_text('Oyun sahibi girişi')
 expect(p.locator('#register')).to_be_hidden()
 p.locator('#email').fill('owner@example.test')
 p.locator('#password').fill('dummy-password')
 p.locator('#enter').click()
 expect(p.locator('#status')).to_contain_text('Şifremi unuttum')
 p.locator('#password').fill('')
 p.locator('#reset').click()
 expect(p.locator('#status')).to_contain_text('bir hesap varsa')
 assert calls[-1]==('sendOobCode',{'requestType':'PASSWORD_RESET','email':'owner@example.test'})
 p.locator('#email').fill('absent@example.test')
 p.locator('#reset').click()
 expect(p.locator('#status')).to_contain_text('bir hesap varsa')
 p.locator('#email').fill('owner@example.test')
 p.locator('#password').fill('new-fake-password')
 state['mode']='success';p.locator('#enter').click()
 p.wait_for_url(base+'/yonetim');expect(p.locator('#admin')).to_be_visible()
 assert p.get_by_text('Hareket Atölyesi’ni aç').get_attribute('href')=='/editor/animasyon.html'
 assert calls[-1]==('/api/session','1')
 state['signed']=False;p.goto(base+'/signin.html')
 expect(p.locator('#register')).to_be_visible()
 p.locator('#email').fill('tester@example.test')
 p.locator('#password').fill('dummy-password')
 p.locator('#register').click()
 expect(p.locator('#status')).to_contain_text('Yeni hesap oluşturulamadı')
 state.update({'signed':False,'admin':False});p.goto(base+'/signin.html')
 p.locator('#email').fill('tester@example.test');p.locator('#password').fill('fake-password')
 p.locator('#enter').click();p.wait_for_url(base+'/?giris=1')
 expect(p.locator('h1')).to_have_text('Tester game')
 assert calls[-1]==('/api/session',None)
 print('Owner UI recovery, privacy-preserving reset, login intent, studio link and tester registration passed')
