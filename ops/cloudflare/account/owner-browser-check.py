"""Exercise owner recovery screens using mocked Firebase and no real emails."""
import json, os, ssl, subprocess, tempfile, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

here=Path(__file__).resolve().parent
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox']) as b:
 class Handler(BaseHTTPRequestHandler):
  def log_message(self,*args): pass
  def do_POST(self):
   if urlsplit(self.path).path!='/api/session/finish' or self.headers.get('Origin')!=base: self.send_error(403);return
   form=parse_qs(self.rfile.read(int(self.headers['Content-Length'])).decode())
   if form.get('ticket')!=['mock']: self.send_error(400);return
   intent=form['intent'][0]
   calls.append(('/api/session/finish',intent));state['signed']=True
   self.send_response(303);self.send_header('Location','/yonetim' if intent=='owner' else '/?giris=1')
   self.send_header('Set-Cookie','__Host-kmbeta=fixture; Path=/; Max-Age=900; HttpOnly; Secure; SameSite=Lax');self.end_headers()
  def do_GET(self):
   path=urlsplit(self.path).path
   if path in ('/','/yonetim') and '__Host-kmbeta=fixture' not in self.headers.get('Cookie',''):
    self.send_error(401);return
   if path in ('/signin.html','/signin.mjs','/signin.css','/yonetim'):
    f=here/('signin.html' if path=='/yonetim' else path[1:])
    body=f.read_bytes();typ={'.html':'text/html','.mjs':'text/javascript','.css':'text/css'}[f.suffix]
   elif path=='/':
    body=b'<h1>Tester game</h1>';typ='text/html'
   elif path.startswith('/api/'):
    data={'items':[]}
    if path=='/api/account':
     if not state['signed']: self.send_error(401);return
     data={'isAdmin':state['admin'],'email':'owner@example.test'}
    if path=='/api/auth/config': data={'googleEnabled':False,'apiKey':'fake'}
    body=json.dumps(data).encode();typ='application/json'
   else: self.send_error(404);return
   self.send_response(200);self.send_header('Content-Type',typ);self.send_header('Content-Length',str(len(body)));self.end_headers();self.wfile.write(body)
 with tempfile.TemporaryDirectory() as tmp:
  cert=Path(tmp)/'cert';key=Path(tmp)/'key'
  subprocess.run(['openssl','req','-x509','-newkey','rsa:2048','-nodes','-keyout',str(key),'-out',str(cert),'-days','1','-subj','/CN=localhost'],check=True,capture_output=True)
  server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
  base='https://localhost:'+str(server.server_port)
  tls=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER);tls.load_cert_chain(cert,key);server.socket=tls.wrap_socket(server.socket,server_side=True)
 threading.Thread(target=server.serve_forever,daemon=True).start()
 p=b.new_page(ignore_https_errors=True,viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 calls=[]
 state={'signed':False,'mode':'wrong','admin':True}
 def mock(r):
  u=urlsplit(r.request.url); k=u.path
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
 p.route('https://identitytoolkit.googleapis.com/**',mock)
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
 assert calls[-1]==('/api/session/finish','owner')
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
 assert calls[-1]==('/api/session/finish','game')
 print('Owner UI recovery, privacy-preserving reset, login intent, studio link and tester registration passed')
