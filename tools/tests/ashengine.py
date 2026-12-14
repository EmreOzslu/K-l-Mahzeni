"""AshEngine real WebGL controls, persistence and mobile layout."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, threading, json

root=Path(__file__).resolve().parents[2]
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{server.server_port}/editor/'
 b=w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1280,'height':780},reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base.split('editor/')[0]) else r.abort())
 p.goto(base+'ashengine.html')
 def ready():
  p.wait_for_selector('#load',state='hidden',timeout=18000)
  p.wait_for_function("document.querySelector('#time').textContent.length>0")
  assert not errors,errors
 ready()
 def shot(name):
  if os.getenv('ASH_PROOF'):p.screenshot(path=f'/tmp/ash-{name}.png')
 shot('knight')
 assert p.locator('#a option').count()==30
 p.click('#join');p.click('#next')
 p.wait_for_function("document.querySelector('#motion').textContent.includes('→')")
 mix=p.locator('canvas').screenshot()
 p.click('#compare')
 p.wait_for_function("document.querySelector('#motion').textContent.startsWith('B')")
 assert mix!=p.locator('canvas').screenshot()
 p.click('#compare')
 p.select_option('#hero','cadi')
 p.wait_for_function("document.querySelector('#heroName').textContent.includes('Cadı')")
 ready()
 p.select_option('#mask','all');p.select_option('#a','walk')
 p.click('#join');p.click('#next')
 shot('witch')
 with p.expect_download() as dl:p.click('#export')
 data=json.loads(dl.value.path().read_text())
 assert data['hero']=='cadi' and data['a']=='walk' and data['mask']=='all'
 p.click('#swap');p.set_input_files('#file',dl.value.path())
 p.wait_for_function("document.querySelector('#a').value==='walk'")
 p.reload();ready()
 assert p.input_value('#hero')=='cadi' and p.input_value('#a')=='walk'
 p.set_viewport_size({'width':390,'height':844});shot('mobile')
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
 p.click('#menu');assert p.locator('nav button').count()==11
 p.get_by_role('button',name='Poz',exact=False).first.click(timeout=4000)
 p.frame_locator('#frame').locator('body').wait_for()
 assert p.locator('#frame').get_attribute('src')=='poz.html?sinif=cadi&klip=heavy'
 p.on('dialog',lambda d:d.accept())
 p.click('#menu');p.locator('nav button').first.click()
 assert p.is_visible('#studio') and not errors,errors
 print('PASS • 2 models, 30 clips, blend vs cut, JSON, mobile, workshop switch')
 b.close()
